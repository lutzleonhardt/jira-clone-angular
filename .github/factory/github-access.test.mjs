// Test of the access to GitHub against a stand-in for `gh`: which calls are made and how their
// answers are read. Needs no network and no gh.
// Usage: node --test .github/factory/github-access.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { createGitHubAccess } from './github-access.mjs';

const PLAN_TEXT = '# Plan\n\n## Task 1: Add the model\n';
const COMMITS = [
  { sha: 'a1b2c3d', subject: 'docs: add the plan' },
  { sha: 'e4f5a6b', subject: 'task-1: add the model' }
];
const TASK_1_LOG = 'docs/work/fq-7/task-log/task-1-add-the-model.md';
const FILES = ['docs/work/fq-7/plan.md', TASK_1_LOG, 'src/app/model.ts'];

function failure(stderr) {
  return Object.assign(new Error('Command failed: gh'), { stderr });
}

const NOT_FOUND = failure('gh: Not Found (HTTP 404)\n');
// As `gh issue view` and as `gh api` word a server error.
const GATEWAY_TIMEOUT = failure('HTTP 504: 504 Gateway Timeout (https://api.github.com/graphql)\n');
const BAD_GATEWAY = failure('gh: Bad Gateway (HTTP 502)\n');
const UNAVAILABLE = failure('gh: Service Unavailable (HTTP 503)\n');

const LABELS = '["bug","factory-status:blocked"]\n';
const PAGE = {
  title: '[factory] Add the model',
  body: 'What the pull request holds.',
  draft: true,
  againstDefaultBranch: true
};
const ALL_PAUSES = [10_000, 30_000, 60_000, 90_000];

// Answers by the kind of call; an Error as answer is thrown, as a failed `gh` would. A list
// answers one call after the other. The pauses are recorded, not waited.
function access(answers = {}) {
  const calls = [];
  const pauses = [];
  const all = {
    labels: LABELS,
    pullRequests: '[11]\n',
    plan: PLAN_TEXT,
    comparison: `${JSON.stringify({ commits: COMMITS, files: FILES })}\n`,
    comments: '["Commit pushed: `e4f5a6b`"]\n',
    reviews: '[]\n',
    threads: '[]\n',
    page: `${JSON.stringify(PAGE)}\n`,
    write: '',
    ...answers
  };
  const kindOf = (args) => {
    if (args[0] === 'issue') return args[1] === 'view' ? 'labels' : 'write';
    if (args[0] === 'workflow') return 'write';
    if (args[0] === 'pr') return args[1] === 'view' ? 'page' : 'pullRequests';
    if (args[1] === 'graphql') return 'threads';
    if (args.some((arg) => arg.includes('/reviews'))) return 'reviews';
    if (args.some((arg) => arg.includes('/comments'))) return 'comments';
    return args.some((arg) => arg.includes('/contents/')) ? 'plan' : 'comparison';
  };
  const gh = (args) => {
    calls.push(args);
    const queued = all[kindOf(args)];
    const answer = Array.isArray(queued) ? queued.shift() : queued;
    if (answer instanceof Error) {
      throw answer;
    }
    return answer;
  };
  const pause = (milliseconds) => pauses.push(milliseconds);
  const github = createGitHubAccess({ repo: 'owner/repo', issue: '7', gh, pause });
  return { calls, pauses, github };
}

describe('facts of an issue', () => {
  test('the facts are read from the issue and its work branch', () => {
    const { calls, github } = access();
    assert.deepEqual(github.readFacts(), {
      labels: ['bug', 'factory-status:blocked'],
      pullRequest: 11,
      planText: PLAN_TEXT,
      commits: COMMITS,
      files: FILES
    });
    const [labels, pullRequests, plan, comparison] = calls;
    assert.deepEqual(labels.slice(0, 5), ['issue', 'view', '7', '--repo', 'owner/repo']);
    assert.deepEqual(pullRequests.slice(0, 6), [
      'pr',
      'list',
      '--repo',
      'owner/repo',
      '--head',
      'factory/fq-7'
    ]);
    assert.ok(plan.includes('repos/owner/repo/contents/docs/work/fq-7/plan.md?ref=factory/fq-7'));
    assert.equal(comparison[1], 'repos/owner/repo/compare/master...factory/fq-7');
    assert.match(comparison[3], /files: \[\.files\[\] \| select\(\.status != "removed"\)/);
  });

  test('an issue without a work branch has no pull request, no plan and no commits', () => {
    const { github } = access({ pullRequests: '[]\n', plan: NOT_FOUND, comparison: NOT_FOUND });
    assert.deepEqual(github.readFacts(), {
      labels: ['bug', 'factory-status:blocked'],
      pullRequest: null,
      planText: null,
      commits: [],
      files: []
    });
  });

  test('a failure other than "not found" is an error, not a missing plan or branch', () => {
    const denied = failure('gh: Bad credentials (HTTP 401)\n');
    assert.throws(() => access({ plan: denied }).github.readFacts(), denied);
    assert.throws(() => access({ comparison: denied }).github.readFacts(), denied);
    assert.throws(() => access({ pullRequests: denied }).github.readFacts(), denied);
  });
});

describe('reads during an outage of the API', () => {
  const FACTS = access().github.readFacts();

  test('T17-AC-01: a read that fails with a server error and then answers reads the same', () => {
    const once = access({ plan: [UNAVAILABLE, PLAN_TEXT] });
    assert.deepEqual(once.github.readFacts(), FACTS);
    assert.deepEqual(once.pauses, [10_000]);

    const twice = access({ labels: [GATEWAY_TIMEOUT, BAD_GATEWAY, LABELS] });
    assert.deepEqual(twice.github.readFacts(), FACTS);
    assert.deepEqual(twice.pauses, [10_000, 30_000]);
    assert.equal(twice.calls.filter((args) => args[0] === 'issue').length, 3);
  });

  test('every read is repeated, the comments of the pull request included', () => {
    const { github, pauses } = access({
      pullRequests: [BAD_GATEWAY, '[11]\n'],
      comparison: [GATEWAY_TIMEOUT, `${JSON.stringify({ commits: COMMITS, files: FILES })}\n`],
      comments: [UNAVAILABLE, '[]\n'],
      page: [BAD_GATEWAY, `${JSON.stringify(PAGE)}\n`]
    });
    assert.deepEqual(github.readFacts(), FACTS);
    assert.deepEqual(github.readBotComments(11), []);
    assert.deepEqual(github.readPullRequestPage(11), PAGE);
    assert.deepEqual(pauses, [10_000, 10_000, 10_000, 10_000]);
  });

  test('a read that keeps failing gives up after the last pause, with the error', () => {
    const { calls, github, pauses } = access({ labels: GATEWAY_TIMEOUT });
    assert.throws(() => github.readFacts(), GATEWAY_TIMEOUT);
    assert.equal(calls.length, 5);
    assert.deepEqual(pauses, ALL_PAUSES);
  });

  test('T17-AC-02: a read that fails with a client error is not repeated', () => {
    const errors = ['Bad credentials (HTTP 401)', 'Forbidden (HTTP 403)', 'Not Found (HTTP 404)'];
    for (const message of errors) {
      const clientError = failure(`gh: ${message}\n`);
      const { calls, github, pauses } = access({ labels: clientError });
      assert.throws(() => github.readFacts(), clientError, message);
      assert.equal(calls.length, 1, message);
      assert.deepEqual(pauses, [], message);
    }
  });

  test('a missing plan is a fact after one call', () => {
    const { calls, github, pauses } = access({ plan: NOT_FOUND });
    assert.equal(github.readFacts().planText, null);
    assert.equal(calls.length, 4);
    assert.deepEqual(pauses, []);
  });

  test('a write that fails with a server error is not repeated', () => {
    const writes = [
      (github) => github.changeLabels({ add: ['factory-status:review'], remove: [] }),
      (github) => github.comment('Task 1 is done.'),
      (github) => github.dispatchRun({ actor: 'octocat' })
    ];
    for (const write of writes) {
      const { calls, github, pauses } = access({ write: GATEWAY_TIMEOUT });
      assert.throws(() => write(github), GATEWAY_TIMEOUT);
      assert.equal(calls.length, 1);
      assert.deepEqual(pauses, []);
    }
  });
});

describe('plan of an issue', () => {
  test('T12.1-AC-01: its address names the work branch and makes no call', () => {
    const { calls, github } = access();
    assert.equal(
      github.planUrl('https://github.com'),
      'https://github.com/owner/repo/blob/factory/fq-7/docs/work/fq-7/plan.md'
    );
    assert.deepEqual(calls, []);
  });
});

describe('log of a task', () => {
  const SERVER = 'https://github.com';

  function logUrl(files, task = '1', commits = COMMITS) {
    return access().github.taskLogUrl(SERVER, { commits, files }, task);
  }

  test('T13.1-AC-06: its address names the head of the work branch and makes no call', () => {
    const { calls, github } = access();
    assert.equal(
      github.taskLogUrl(SERVER, { commits: COMMITS, files: FILES }, '1'),
      `https://github.com/owner/repo/blob/e4f5a6b/${TASK_1_LOG}`
    );
    assert.deepEqual(calls, []);
  });

  test('the number in the name ends at a hyphen', () => {
    const logs = ['task-10-add-the-view.md', 'task-1.1-split-the-model.md'].map(
      (name) => `docs/work/fq-7/task-log/${name}`
    );
    assert.equal(logUrl(logs), null);
    assert.equal(logUrl(logs, '10'), `https://github.com/owner/repo/blob/e4f5a6b/${logs[0]}`);
    assert.equal(logUrl(logs, '1.1'), `https://github.com/owner/repo/blob/e4f5a6b/${logs[1]}`);
  });

  test('only a log in the task log of this issue counts', () => {
    const elsewhere = [
      'docs/work/fq-70/task-log/task-1-add-the-model.md',
      'docs/work/fq-7/task-1-add-the-model.md',
      'docs/work/fq-7/task-log/docs-plan-creation.md',
      'docs/work/fq-7/task-log/archive/task-1-add-the-model.md'
    ];
    assert.equal(logUrl(elsewhere), null);
  });

  test('a slug with more than letters, digits and hyphens is no log', () => {
    const names = ['task-1-.md', 'task-1-a](https://example.test).md', 'task-1-@octocat.md'];
    for (const name of names) {
      assert.equal(logUrl([`docs/work/fq-7/task-log/${name}`]), null, name);
    }
  });

  test('a work branch without a commit has no log', () => {
    assert.equal(logUrl([TASK_1_LOG], '1', []), null);
  });
});

describe('comments on a pull request', () => {
  test('only the comments of the Actions bot are read', () => {
    const { calls, github } = access();
    assert.deepEqual(github.readBotComments(11), ['Commit pushed: `e4f5a6b`']);
    assert.deepEqual(calls, [
      [
        'api',
        'repos/owner/repo/issues/11/comments?per_page=100',
        '--jq',
        '[.[] | select(.user.login == "github-actions[bot]") | .body]'
      ]
    ]);
  });
});

describe('authors of the comments on an issue', () => {
  const OWNER = {
    url: 'https://github.com/owner/repo/issues/7#issuecomment-101',
    association: 'OWNER',
    userType: 'User',
    login: 'octocat'
  };
  const BOT = {
    url: 'https://github.com/owner/repo/issues/7#issuecomment-102',
    association: 'NONE',
    userType: 'Bot',
    login: 'github-actions[bot]'
  };
  const MEMBER = {
    url: 'https://github.com/owner/repo/issues/7#issuecomment-103',
    association: 'MEMBER',
    userType: 'User',
    login: 'hubot'
  };

  test('T31-AC-05: every page is read, and the filter of the call takes no text', () => {
    const { calls, github } = access({ comments: `${JSON.stringify([OWNER, BOT])}\n` });
    assert.deepEqual(github.readCommentAuthors(7), [OWNER, BOT]);
    assert.deepEqual(calls, [
      [
        'api',
        'repos/owner/repo/issues/7/comments?per_page=100',
        '--paginate',
        '--jq',
        '[.[] | {url: .html_url, association: .author_association, ' +
          'userType: .user.type, login: .user.login}]'
      ]
    ]);
    assert.ok(!calls[0].at(-1).includes('body'));
  });

  test('the pages of a long list are read as one list, oldest first', () => {
    const pages = [[OWNER, BOT], [MEMBER]].map((page) => JSON.stringify(page)).join('\n');
    const { github } = access({ comments: `${pages}\n` });
    assert.deepEqual(github.readCommentAuthors(7), [OWNER, BOT, MEMBER]);
  });

  test('an issue without a comment has no author', () => {
    const { github } = access({ comments: '[]\n' });
    assert.deepEqual(github.readCommentAuthors(7), []);
  });

  test('the read is repeated after a server error, and any other failure is an error', () => {
    const answered = access({ comments: [BAD_GATEWAY, `${JSON.stringify([OWNER])}\n`] });
    assert.deepEqual(answered.github.readCommentAuthors(7), [OWNER]);
    assert.deepEqual(answered.pauses, [10_000]);
    const denied = access({ comments: failure('gh: Bad credentials (HTTP 401)\n') });
    assert.throws(() => denied.github.readCommentAuthors(7), /Command failed/);
    assert.equal(denied.calls.length, 1);
  });
});

describe('who wrote on a pull request', () => {
  const PULL = 'https://github.com/owner/repo/pull/11';
  const OWNER = { association: 'OWNER', userType: 'User', login: 'octocat' };
  const IN_CONVERSATION = { url: `${PULL}#issuecomment-201`, ...OWNER };
  const REVIEW = { url: `${PULL}#pullrequestreview-301`, ...OWNER, submitted: true, hasText: true };
  const OF_A_REPLY = { ...REVIEW, url: `${PULL}#pullrequestreview-302`, hasText: false };
  const ON_A_LINE = { url: `${PULL}#discussion_r401`, ...OWNER };
  const REPLY = { url: `${PULL}#discussion_r402`, ...OWNER };
  const ON_ANOTHER_LINE = { url: `${PULL}#discussion_r403`, ...OWNER };
  const OPEN_THREAD = { resolved: false, comments: [ON_A_LINE, REPLY] };
  const RESOLVED_THREAD = { resolved: true, comments: [ON_ANOTHER_LINE] };

  function written(answers = {}) {
    return access({
      comments: `${JSON.stringify([IN_CONVERSATION])}\n`,
      reviews: `${JSON.stringify([REVIEW, OF_A_REPLY])}\n`,
      threads: `${JSON.stringify([OPEN_THREAD, RESOLVED_THREAD])}\n`,
      ...answers
    });
  }

  test('T32-AC-03: the conversation, the reviews and the threads on lines are read', () => {
    const { calls, github } = written();
    assert.deepEqual(github.readPullRequestComments(11), {
      conversation: [IN_CONVERSATION],
      reviews: [REVIEW, OF_A_REPLY],
      threads: [OPEN_THREAD, RESOLVED_THREAD]
    });
    assert.deepEqual(
      calls.map((args) => args.slice(0, 2)),
      [
        ['api', 'repos/owner/repo/issues/11/comments?per_page=100'],
        ['api', 'repos/owner/repo/pulls/11/reviews?per_page=100'],
        ['api', 'graphql']
      ]
    );
    for (const args of calls) {
      assert.ok(args.includes('--paginate'), args[1]);
    }
  });

  test('XC-16: of the text of a review only whether it has one leaves gh', () => {
    const { calls, github } = written();
    github.readPullRequestComments(11);
    assert.equal(
      calls[1].at(-1),
      '[.[] | {url: .html_url, association: .author_association, ' +
        'userType: .user.type, login: .user.login, ' +
        'submitted: (.state != "PENDING"), hasText: ((.body // "") != "")}]'
    );
  });

  test('XC-16: the threads are asked for with their state and without a text', () => {
    const { calls, github } = written();
    github.readPullRequestComments(11);
    const [, , flag, query, ...rest] = calls[2];
    assert.equal(flag, '-f');
    assert.match(query, /^query=\s*query\(/);
    assert.match(query, /reviewThreads\(first: 100, after: \$endCursor\)/);
    assert.match(query, /pageInfo \{ hasNextPage endCursor \}/);
    assert.match(query, /isResolved/);
    assert.ok(!query.includes('body'));
    assert.deepEqual(rest, [
      '-f',
      'owner=owner',
      '-f',
      'name=repo',
      '-F',
      'number=11',
      '--paginate',
      '--jq',
      '[.data.repository.pullRequest.reviewThreads.nodes[] | ' +
        '{resolved: .isResolved, comments: [.comments.nodes[] | {url, ' +
        'association: .authorAssociation, userType: .author.__typename, login: .author.login}]}]'
    ]);
  });

  test('the pages of each list are read as one list', () => {
    const { github } = written({
      reviews: `${JSON.stringify([REVIEW])}\n${JSON.stringify([OF_A_REPLY])}\n`,
      threads: `${JSON.stringify([OPEN_THREAD])}\n${JSON.stringify([RESOLVED_THREAD])}\n`
    });
    const { reviews, threads } = github.readPullRequestComments(11);
    assert.deepEqual(reviews, [REVIEW, OF_A_REPLY]);
    assert.deepEqual(threads, [OPEN_THREAD, RESOLVED_THREAD]);
  });

  test('a pull request nobody wrote on has three empty lists', () => {
    const { github } = written({ comments: '[]\n', reviews: '[]\n', threads: '[]\n' });
    assert.deepEqual(github.readPullRequestComments(11), {
      conversation: [],
      reviews: [],
      threads: []
    });
  });

  test('each read is repeated after a server error, and any other failure is an error', () => {
    const answered = written({
      reviews: [UNAVAILABLE, `${JSON.stringify([REVIEW])}\n`],
      threads: [GATEWAY_TIMEOUT, `${JSON.stringify([OPEN_THREAD])}\n`]
    });
    const { reviews, threads } = answered.github.readPullRequestComments(11);
    assert.deepEqual(reviews, [REVIEW]);
    assert.deepEqual(threads, [OPEN_THREAD]);
    assert.deepEqual(answered.pauses, [10_000, 10_000]);
    const denied = written({ threads: failure('gh: Resource not accessible (HTTP 403)\n') });
    assert.throws(() => denied.github.readPullRequestComments(11), /Command failed/);
    assert.equal(denied.calls.length, 3);
  });
});

describe('page of a pull request', () => {
  test('T19.1-AC-03: title, body, draft state and base are read by the number', () => {
    const { calls, github } = access();
    assert.deepEqual(github.readPullRequestPage(11), PAGE);
    assert.deepEqual(calls, [
      [
        'pr',
        'view',
        '11',
        '--repo',
        'owner/repo',
        '--json',
        'title,body,isDraft,baseRefName',
        '--jq',
        '{title, body, draft: .isDraft, againstDefaultBranch: (.baseRefName == "master")}'
      ]
    ]);
  });

  test('a pull request that cannot be read is an error', () => {
    const { github } = access({ page: NOT_FOUND });
    assert.throws(() => github.readPullRequestPage(11), NOT_FOUND);
  });
});

describe('writes to an issue', () => {
  test('labels are added and removed in one call', () => {
    const { calls, github } = access();
    github.changeLabels({
      add: ['factory-status:review'],
      remove: ['factory-status:running', 'factory:implement']
    });
    assert.deepEqual(calls, [
      [
        'issue',
        'edit',
        '7',
        '--repo',
        'owner/repo',
        '--add-label',
        'factory-status:review',
        '--remove-label',
        'factory-status:running',
        '--remove-label',
        'factory:implement'
      ]
    ]);
  });

  test('a comment is passed as one argument', () => {
    const { calls, github } = access();
    github.comment('first line\n\nRun log: https://example.test/1');
    assert.deepEqual(calls, [
      [
        'issue',
        'comment',
        '7',
        '--repo',
        'owner/repo',
        '--body',
        'first line\n\nRun log: https://example.test/1'
      ]
    ]);
  });
});

describe('next run of a chain', () => {
  test('T11-AC-05: it is dispatched on the default branch with the issue and the context', () => {
    const { calls, github } = access();
    github.dispatchRun({ actor: 'octocat', factory_task_run: '2' });
    assert.deepEqual(calls, [
      [
        'workflow',
        'run',
        'factory-implement.lock.yml',
        '--repo',
        'owner/repo',
        '--ref',
        'master',
        '-f',
        'item_number=7',
        '-f',
        'aw_context={"actor":"octocat","factory_task_run":"2"}'
      ]
    ]);
  });
});
