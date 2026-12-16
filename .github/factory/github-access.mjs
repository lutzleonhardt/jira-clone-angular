// Reads the facts of an issue, who commented on it and on its pull request, the page of that pull
// request and the bot's comments on either from GitHub, writes its labels and comments and starts
// the next run of a chain, all through `gh`. It also knows where the work of an issue lives: the
// work branch, the plan on it and the logs of its tasks.
// The repository is always passed explicitly: in the clone of a fork, gh may resolve to the
// upstream.

import { execFileSync } from 'node:child_process';

const DEFAULT_BRANCH = 'master';
// The compiled workflow every run of a chain is a run of.
const CHAIN_WORKFLOW = 'factory-implement.lock.yml';

const LABEL_NAMES = '[.labels[].name]';
// A pull request from a fork can carry the same branch name; it is not the work branch.
const OWN_PULL_REQUEST_NUMBERS = '[.[] | select(.isCrossRepository | not) | .number]';
const COMMITS = '[.commits[] | {sha, subject: (.commit.message | split("\\n")[0])}]';
const FILES = '[.files[] | select(.status != "removed") | .filename]';
const COMPARISON = `{commits: ${COMMITS}, files: ${FILES}}`;
// A run chooses the slug of its task log, and the name becomes a link in a comment that is
// posted with the token of the job.
const TASK_LOG_SLUG = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/;
// Anyone can comment on a pull request of a public repository; only the bot's text is trusted.
const BOT_COMMENT_BODIES = '[.[] | select(.user.login == "github-actions[bot]") | .body]';
// The text of a comment of a human stays in `gh`: outside an agent, only the link and the author
// of such a comment are read.
const COMMENT_AUTHORS =
  '[.[] | {url: .html_url, association: .author_association, ' +
  'userType: .user.type, login: .user.login}]';
// Of the text of a review only whether it has one leaves `gh`.
const REVIEW_AUTHORS =
  '[.[] | {url: .html_url, association: .author_association, ' +
  'userType: .user.type, login: .user.login, ' +
  'submitted: (.state != "PENDING"), hasText: ((.body // "") != "")}]';
// Whether a thread is resolved is no field of the REST API. A thread lists its first 100
// comments.
const REVIEW_THREADS_QUERY = `
  query($owner: String!, $name: String!, $number: Int!, $endCursor: String) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        reviewThreads(first: 100, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes {
            isResolved
            comments(first: 100) {
              nodes { url authorAssociation author { login __typename } }
            }
          }
        }
      }
    }
  }`;
const THREAD_COMMENT_AUTHOR =
  '{url, association: .authorAssociation, userType: .author.__typename, login: .author.login}';
const REVIEW_THREADS =
  '[.data.repository.pullRequest.reviewThreads.nodes[] | ' +
  `{resolved: .isResolved, comments: [.comments.nodes[] | ${THREAD_COMMENT_AUTHOR}]}]`;
const AGAINST_DEFAULT_BRANCH = `againstDefaultBranch: (.baseRefName == "${DEFAULT_BRANCH}")`;
const PULL_REQUEST_PAGE = `{title, body, draft: .isDraft, ${AGAINST_DEFAULT_BRANCH}}`;

// The pauses before the second to the fifth try of a read. The jobs that read have a timeout
// above their sum.
const READ_PAUSES_MS = [10_000, 30_000, 60_000, 90_000];
// gh names the status of a failed call in its error output, as `HTTP 504`.
const SERVER_ERROR = /HTTP 50[234]\b/;

/**
 * What GitHub knows about an issue and its work branch `factory/fq-<issue>`.
 * @typedef {object} IssueFacts
 * @property {string[]} labels the labels of the issue
 * @property {number | null} pullRequest the open pull request from the work branch, null for none
 * @property {string | null} planText the plan on the work branch, null for none
 * @property {{ sha: string, subject: string }[]} commits the commits the work branch has ahead
 *   of the default branch, oldest first
 * @property {string[]} files the paths of the files those commits added or changed
 */

/**
 * What a pull request shows of itself: the part a closing run rewrites, and what marks it as a
 * pull request the factory may write to.
 * @typedef {object} PullRequestPage
 * @property {string} title
 * @property {string} body
 * @property {boolean} draft
 * @property {boolean} againstDefaultBranch its base is the default branch
 */

/**
 * A comment by its link and its author, without its text.
 * @typedef {object} AuthoredComment
 * @property {string} url where a browser shows the comment
 * @property {string} association what GitHub calls the author's relation to the repository, as
 *   `OWNER`, `MEMBER`, `COLLABORATOR` or `NONE`
 * @property {string} userType the type of the author's account, `Bot` for an app
 * @property {string} login
 */

/**
 * A review by its link and its author. A review without a text is what GitHub makes for a reply
 * to a comment on a line.
 * @typedef {AuthoredComment & { submitted: boolean, hasText: boolean }} AuthoredReview
 */

/**
 * The comments on one line of a change: the first one and the replies to it.
 * @typedef {object} ReviewThread
 * @property {boolean} resolved a human closed the thread
 * @property {AuthoredComment[]} comments oldest first
 */

/**
 * Who wrote on a pull request, by the three places GitHub has for it.
 * @typedef {object} PullRequestComments
 * @property {AuthoredComment[]} conversation
 * @property {AuthoredReview[]} reviews
 * @property {ReviewThread[]} threads
 */

/** @param {string[]} args @returns {string} the standard output of `gh` */
function runGh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/** Blocks the process, as every call of `gh` does. @param {number} milliseconds */
function sleep(milliseconds) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

/**
 * @param {object} options
 * @param {string} options.repo owner/name
 * @param {string} options.issue the number of the issue
 * @param {(args: string[]) => string} [options.gh] runs `gh`; replaced in the test
 * @param {(milliseconds: number) => void} [options.pause] waits between two tries of a read;
 *   replaced in the test
 */
export function createGitHubAccess({ repo, issue, gh = runGh, pause = sleep }) {
  const workBranch = `factory/fq-${issue}`;
  const planPath = `docs/work/fq-${issue}/plan.md`;
  const taskLogDirectory = `docs/work/fq-${issue}/task-log/`;
  const inRepo = ['--repo', repo];
  const [owner, name] = repo.split('/');

  // Only a read is tried again after a server error: a write whose answer was lost would be
  // done twice. Each repetition is a line of the job log.
  function read(args) {
    for (const pauseMs of READ_PAUSES_MS) {
      try {
        return gh(args);
      } catch (error) {
        const status = SERVER_ERROR.exec(String(error.stderr))?.[0];
        if (status === undefined) {
          throw error;
        }
        const call = `gh ${args.slice(0, 2).join(' ')}`;
        console.error(`read repeated in ${pauseMs / 1000} s after ${status}: ${call}`);
        pause(pauseMs);
      }
    }
    return gh(args);
  }

  // A missing branch or file is a fact. Every other failure stays an error: read as "nothing
  // there", it would start a run on an issue that has a pull request or a plan.
  function apiOrNull(args) {
    try {
      return read(['api', ...args]);
    } catch (error) {
      if (String(error.stderr).includes('HTTP 404')) {
        return null;
      }
      throw error;
    }
  }

  function readLabels() {
    const labels = ['--json', 'labels', '--jq', LABEL_NAMES];
    return JSON.parse(read(['issue', 'view', issue, ...inRepo, ...labels]));
  }

  function readPullRequest() {
    const open = ['--head', workBranch, '--state', 'open'];
    const numbers = ['--json', 'number,isCrossRepository', '--jq', OWN_PULL_REQUEST_NUMBERS];
    return JSON.parse(read(['pr', 'list', ...inRepo, ...open, ...numbers]))[0] ?? null;
  }

  function readPlan() {
    const path = `repos/${repo}/contents/${planPath}?ref=${workBranch}`;
    return apiOrNull([path, '-H', 'Accept: application/vnd.github.raw+json']);
  }

  /** @returns {Pick<IssueFacts, 'commits' | 'files'>} */
  function readComparison() {
    // The comparison lists at most 250 commits and 300 files.
    const path = `repos/${repo}/compare/${DEFAULT_BRANCH}...${workBranch}`;
    const comparison = apiOrNull([path, '--jq', COMPARISON]);
    return comparison === null ? { commits: [], files: [] } : JSON.parse(comparison);
  }

  /**
   * Every page, because an unread comment is among the newest. `gh` prints the answer of the
   * filter once per page, each on a line of its own.
   * @param {string[]} target what `gh api` is asked for
   * @param {string} filter
   */
  function readPages(target, filter) {
    return read(['api', ...target, '--paginate', '--jq', filter])
      .split('\n')
      .filter((line) => line !== '')
      .flatMap((line) => JSON.parse(line));
  }

  /**
   * @param {number} number of the issue or of a pull request
   * @returns {AuthoredComment[]} every comment on the issue, or in the conversation of the pull
   *   request, oldest first
   */
  function readCommentAuthors(number) {
    return readPages([`repos/${repo}/issues/${number}/comments?per_page=100`], COMMENT_AUTHORS);
  }

  /** @param {number} pullRequest @returns {ReviewThread[]} */
  function readReviewThreads(pullRequest) {
    const query = ['-f', `query=${REVIEW_THREADS_QUERY}`];
    // -F sends the number as one; -f keeps a name that reads like a number or a boolean a string.
    const variables = ['-f', `owner=${owner}`, '-f', `name=${name}`, '-F', `number=${pullRequest}`];
    return readPages(['graphql', ...query, ...variables], REVIEW_THREADS);
  }

  // `task-<number>-<slug>.md`: the hyphen closes the number, so "task-1-" is no log of Task 10.
  function isTaskLog(path, task) {
    const start = `${taskLogDirectory}task-${task}-`;
    const slug = path.slice(start.length, -'.md'.length);
    return path.startsWith(start) && path.endsWith('.md') && TASK_LOG_SLUG.test(slug);
  }

  return {
    /** @returns {IssueFacts} */
    readFacts() {
      return {
        labels: readLabels(),
        pullRequest: readPullRequest(),
        planText: readPlan(),
        ...readComparison()
      };
    },

    /**
     * @param {string} serverUrl the address of GitHub, as `https://github.com`
     * @returns {string} where a browser shows the plan on the work branch
     */
    planUrl(serverUrl) {
      return `${serverUrl}/${repo}/blob/${workBranch}/${planPath}`;
    },

    /**
     * @param {string} serverUrl the address of GitHub, as `https://github.com`
     * @param {Pick<IssueFacts, 'commits' | 'files'>} facts
     * @param {string} task the number of a task
     * @returns {string | null} where a browser shows the log of that task as the head of the
     *   work branch holds it, null when the branch holds none
     */
    taskLogUrl(serverUrl, { commits, files }, task) {
      const head = commits.at(-1)?.sha;
      const path = files.find((file) => isTaskLog(file, task));
      if (head === undefined || path === undefined) {
        return null;
      }
      return `${serverUrl}/${repo}/blob/${head}/${path}`;
    },

    /**
     * @param {number} number of the issue or of a pull request
     * @returns {string[]} what the Actions bot commented on it
     */
    readBotComments(number) {
      // One page: its oldest 100 comments.
      const comments = `repos/${repo}/issues/${number}/comments?per_page=100`;
      return JSON.parse(read(['api', comments, '--jq', BOT_COMMENT_BODIES]));
    },

    readCommentAuthors,

    /** @param {number} pullRequest @returns {PullRequestComments} */
    readPullRequestComments(pullRequest) {
      const reviews = `repos/${repo}/pulls/${pullRequest}/reviews?per_page=100`;
      return {
        conversation: readCommentAuthors(pullRequest),
        reviews: readPages([reviews], REVIEW_AUTHORS),
        threads: readReviewThreads(pullRequest)
      };
    },

    /** @param {number} pullRequest @returns {PullRequestPage} */
    readPullRequestPage(pullRequest) {
      const fields = ['--json', 'title,body,isDraft,baseRefName', '--jq', PULL_REQUEST_PAGE];
      return JSON.parse(read(['pr', 'view', String(pullRequest), ...inRepo, ...fields]));
    },

    /** Adds and removes labels in one call. @param {{ add: string[], remove: string[] }} change */
    changeLabels({ add, remove }) {
      const added = add.flatMap((label) => ['--add-label', label]);
      const removed = remove.flatMap((label) => ['--remove-label', label]);
      gh(['issue', 'edit', issue, ...inRepo, ...added, ...removed]);
    },

    /** @param {string} body */
    comment(body) {
      gh(['issue', 'comment', issue, ...inRepo, '--body', body]);
    },

    /**
     * Starts the next run of the chain, a task run or the closing run: the start step of that
     * run decides which. Always on the default branch: a run takes the workflow and the factory
     * scripts from the ref it is dispatched on.
     * @param {Record<string, string>} context becomes the input `aw_context` of that run
     */
    dispatchRun(context) {
      const inputs = ['-f', `item_number=${issue}`, '-f', `aw_context=${JSON.stringify(context)}`];
      gh(['workflow', 'run', CHAIN_WORKFLOW, ...inRepo, '--ref', DEFAULT_BRANCH, ...inputs]);
    }
  };
}
