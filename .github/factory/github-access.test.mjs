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

function failure(stderr) {
  return Object.assign(new Error('Command failed: gh'), { stderr });
}

const NOT_FOUND = failure('gh: Not Found (HTTP 404)\n');

// Answers by the kind of call; an Error as answer is thrown, as a failed `gh` would.
function access(answers = {}) {
  const calls = [];
  const all = {
    labels: '["bug","factory-status:blocked"]\n',
    pullRequests: '[11]\n',
    plan: PLAN_TEXT,
    comparison: `${JSON.stringify(COMMITS)}\n`,
    comments: '["Commit pushed: `e4f5a6b`"]\n',
    ...answers
  };
  const kindOf = (args) => {
    if (args[0] === 'issue') return 'labels';
    if (args[0] === 'pr') return 'pullRequests';
    if (args.some((arg) => arg.includes('/comments'))) return 'comments';
    return args.some((arg) => arg.includes('/contents/')) ? 'plan' : 'comparison';
  };
  const gh = (args) => {
    calls.push(args);
    const answer = all[kindOf(args)];
    if (answer instanceof Error) {
      throw answer;
    }
    return answer;
  };
  return { calls, github: createGitHubAccess({ repo: 'owner/repo', issue: '7', gh }) };
}

describe('facts of an issue', () => {
  test('the four facts are read from the issue and its work branch', () => {
    const { calls, github } = access();
    assert.deepEqual(github.readFacts(), {
      labels: ['bug', 'factory-status:blocked'],
      pullRequest: 11,
      planText: PLAN_TEXT,
      commits: COMMITS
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
  });

  test('an issue without a work branch has no pull request, no plan and no commits', () => {
    const { github } = access({ pullRequests: '[]\n', plan: NOT_FOUND, comparison: NOT_FOUND });
    assert.deepEqual(github.readFacts(), {
      labels: ['bug', 'factory-status:blocked'],
      pullRequest: null,
      planText: null,
      commits: []
    });
  });

  test('a failure other than "not found" is an error, not a missing plan or branch', () => {
    const denied = failure('gh: Bad credentials (HTTP 401)\n');
    assert.throws(() => access({ plan: denied }).github.readFacts(), denied);
    assert.throws(() => access({ comparison: denied }).github.readFacts(), denied);
    assert.throws(() => access({ pullRequests: denied }).github.readFacts(), denied);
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
    github.dispatchTaskRun({ actor: 'octocat', factory_task_run: '2' });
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
