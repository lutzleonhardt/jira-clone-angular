// Reads the facts of an issue and the bot's comments on its pull request from GitHub, writes its
// labels and comments and starts the next run of a chain, all through `gh`. It also knows where
// the work of an issue lives: the work branch and the plan on it.
// The repository is always passed explicitly: in the clone of a fork, gh may resolve to the
// upstream.

import { execFileSync } from 'node:child_process';

const DEFAULT_BRANCH = 'master';
// The compiled workflow every task run of a chain is a run of.
const TASK_RUN_WORKFLOW = 'factory-implement.lock.yml';

const LABEL_NAMES = '[.labels[].name]';
// A pull request from a fork can carry the same branch name; it is not the work branch.
const OWN_PULL_REQUEST_NUMBERS = '[.[] | select(.isCrossRepository | not) | .number]';
const COMMITS = '[.commits[] | {sha, subject: (.commit.message | split("\\n")[0])}]';
// Anyone can comment on a pull request of a public repository; only the bot's text is trusted.
const BOT_COMMENT_BODIES = '[.[] | select(.user.login == "github-actions[bot]") | .body]';

/**
 * What GitHub knows about an issue and its work branch `factory/fq-<issue>`.
 * @typedef {object} IssueFacts
 * @property {string[]} labels the labels of the issue
 * @property {number | null} pullRequest the open pull request from the work branch, null for none
 * @property {string | null} planText the plan on the work branch, null for none
 * @property {{ sha: string, subject: string }[]} commits the commits the work branch has ahead
 *   of the default branch, oldest first
 */

/** @param {string[]} args @returns {string} the standard output of `gh` */
function runGh(args) {
  return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/**
 * @param {object} options
 * @param {string} options.repo owner/name
 * @param {string} options.issue the number of the issue
 * @param {(args: string[]) => string} [options.gh] runs `gh`; replaced in the test
 */
export function createGitHubAccess({ repo, issue, gh = runGh }) {
  const workBranch = `factory/fq-${issue}`;
  const planPath = `docs/work/fq-${issue}/plan.md`;
  const inRepo = ['--repo', repo];

  // A missing branch or file is a fact. Every other failure stays an error: read as "nothing
  // there", it would start a run on an issue that has a pull request or a plan.
  function apiOrNull(args) {
    try {
      return gh(['api', ...args]);
    } catch (error) {
      if (String(error.stderr).includes('HTTP 404')) {
        return null;
      }
      throw error;
    }
  }

  function readLabels() {
    const names = gh(['issue', 'view', issue, ...inRepo, '--json', 'labels', '--jq', LABEL_NAMES]);
    return JSON.parse(names);
  }

  function readPullRequest() {
    const open = ['--head', workBranch, '--state', 'open'];
    const numbers = ['--json', 'number,isCrossRepository', '--jq', OWN_PULL_REQUEST_NUMBERS];
    return JSON.parse(gh(['pr', 'list', ...inRepo, ...open, ...numbers]))[0] ?? null;
  }

  function readPlan() {
    const path = `repos/${repo}/contents/${planPath}?ref=${workBranch}`;
    return apiOrNull(['-H', 'Accept: application/vnd.github.raw+json', path]);
  }

  function readCommits() {
    // The comparison lists at most 250 commits.
    const comparison = `repos/${repo}/compare/${DEFAULT_BRANCH}...${workBranch}`;
    const commits = apiOrNull([comparison, '--jq', COMMITS]);
    return commits === null ? [] : JSON.parse(commits);
  }

  return {
    /** @returns {IssueFacts} */
    readFacts() {
      return {
        labels: readLabels(),
        pullRequest: readPullRequest(),
        planText: readPlan(),
        commits: readCommits()
      };
    },

    /**
     * @param {string} serverUrl the address of GitHub, as `https://github.com`
     * @returns {string} where a browser shows the plan on the work branch
     */
    planUrl(serverUrl) {
      return `${serverUrl}/${repo}/blob/${workBranch}/${planPath}`;
    },

    /** @param {number} pullRequest @returns {string[]} what the Actions bot commented on it */
    readBotComments(pullRequest) {
      // One page: the oldest 100 comments of the pull request.
      const comments = `repos/${repo}/issues/${pullRequest}/comments?per_page=100`;
      return JSON.parse(gh(['api', comments, '--jq', BOT_COMMENT_BODIES]));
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
     * Starts the next task run of the chain. Always on the default branch: a run takes the
     * workflow and the factory scripts from the ref it is dispatched on.
     * @param {Record<string, string>} context becomes the input `aw_context` of that run
     */
    dispatchTaskRun(context) {
      const inputs = ['-f', `item_number=${issue}`, '-f', `aw_context=${JSON.stringify(context)}`];
      gh(['workflow', 'run', TASK_RUN_WORKFLOW, ...inRepo, '--ref', DEFAULT_BRANCH, ...inputs]);
    }
  };
}
