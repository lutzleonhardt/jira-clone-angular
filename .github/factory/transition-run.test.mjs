// Test of the start and the end step. The facts are handed in and the writes are recorded, so it
// needs no network and no gh.
// Usage: node --test .github/factory/transition-run.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { chainContext, endRun, startRun } from './transition-run.mjs';

const RUNNING = 'factory-status:running';
const YOUR_TURN = 'factory-status:your-turn';
const BLOCKED = 'factory-status:blocked';
const REVIEW = 'factory-status:review';

const LABELED = { trigger: 'label', command: 'factory:implement' };
const DISPATCHED = { trigger: 'dispatch', command: null };
const RUN_URL = 'https://github.com/owner/repo/actions/runs/1';

const PLAN_TEXT = '# Plan\n\n## Task 1: Add the model\n\n## Task 2: Add the view\n';
const TASK_1_DONE = [
  { sha: 'a1b2c3d', subject: 'docs: add the plan' },
  { sha: 'e4f5a6b', subject: 'task-1: add the model' }
];
const TASK_2_DONE = [...TASK_1_DONE, { sha: 'c7d8e9f', subject: 'task-2: add the view' }];

// The context of a run started by a label, and of the ninth and the tenth run of its chain.
const FIRST_RUN = {
  run_id: '1',
  repo: 'owner/repo',
  workflow_id: 'owner/repo/.github/workflows/factory-implement.lock.yml@refs/heads/master',
  actor: 'octocat',
  event_type: 'issues',
  trigger_label: 'factory:implement',
  item_type: 'issue',
  item_number: '7',
  factory_task_run: '1'
};
const NINTH_RUN = { ...FIRST_RUN, factory_task_run: '9' };
const TENTH_RUN = { ...FIRST_RUN, factory_task_run: '10' };

function facts(overrides = {}) {
  return { labels: [], pullRequest: null, planText: null, commits: [], ...overrides };
}

// An issue in a chain: its pull request is open and its plan has two tasks.
function chainFacts(commits, labels = [RUNNING]) {
  return facts({ labels, pullRequest: 14, planText: PLAN_TEXT, commits });
}

// Stands in for the access to GitHub and keeps the writes in their order.
function recorder() {
  const writes = [];
  return {
    writes,
    changeLabels: (change) => writes.push({ labels: change }),
    comment: (body) => writes.push({ comment: body }),
    dispatchTaskRun: (context) => writes.push({ dispatch: context })
  };
}

function start(issueFacts, event = LABELED) {
  const writer = recorder();
  const { outputs } = startRun(issueFacts, { runUrl: RUN_URL, ...event }, writer);
  return { outputs, writes: writer.writes };
}

function end(issueFacts, run, writer = recorder()) {
  endRun(issueFacts, { task: null, runUrl: RUN_URL, context: FIRST_RUN, ...run }, writer);
  return writer.writes;
}

function commentsOf(writes) {
  return writes.filter((write) => 'comment' in write).map((write) => write.comment);
}

describe('start step', () => {
  test('T10-AC-01: the command on an issue without a pull request starts a single-task run', () => {
    const { outputs, writes } = start(facts({ labels: ['bug'] }));
    assert.deepEqual(writes, [
      { labels: { add: [RUNNING], remove: [] } },
      { comment: `Started a single-task run.\n\nRun log: ${RUN_URL}` }
    ]);
    assert.deepEqual(outputs, { kind: 'single-task', task: '', pr_number: '' });
  });

  test('T10-AC-02: on a blocked issue without a pull request the command starts a new run', () => {
    const { outputs, writes } = start(facts({ labels: ['bug', BLOCKED] }));
    assert.deepEqual(writes[0], { labels: { add: [RUNNING], remove: [BLOCKED] } });
    assert.equal(outputs.kind, 'single-task');
  });

  test('T10-AC-03: a command on a running issue changes no label and gets a comment', () => {
    const { outputs, writes } = start(facts({ labels: [RUNNING] }));
    assert.equal(writes.length, 1);
    assert.match(writes[0].comment, /ignored this command.*`factory-status:running`/);
    assert.equal(outputs.kind, 'none');
  });

  test('T10-AC-04: an open pull request without a plan rejects the command with a comment', () => {
    const commits = [{ sha: 'a1b2c3d', subject: 'fix it' }];
    const issueFacts = facts({ labels: [REVIEW], pullRequest: 11, commits });
    const { outputs, writes } = start(issueFacts);
    assert.equal(writes.length, 1);
    assert.match(writes[0].comment, /has no plan/);
    assert.deepEqual(outputs, { kind: 'none', task: '', pr_number: '11' });
  });

  test('XC-05: a run removes every other status label in the call that sets running', () => {
    const { writes } = start(facts({ labels: [YOUR_TURN, 'bug', BLOCKED] }));
    assert.deepEqual(writes[0], { labels: { add: [RUNNING], remove: [YOUR_TURN, BLOCKED] } });
  });

  test('with several status labels running wins, and the command is ignored', () => {
    const { outputs, writes } = start(facts({ labels: [REVIEW, RUNNING] }));
    assert.deepEqual(Object.keys(writes[0]), ['comment']);
    assert.equal(outputs.kind, 'none');
  });

  test('a status label outside the vocabulary rejects the command and stays', () => {
    const { outputs, writes } = start(facts({ labels: ['factory-status:paused'] }));
    assert.equal(writes.length, 1);
    assert.match(writes[0].comment, /status label of this issue is not one it knows/);
    assert.equal(outputs.kind, 'none');
  });

  test('a dispatched run that is ignored writes nothing', () => {
    const { outputs, writes } = start(facts({ labels: [BLOCKED] }), DISPATCHED);
    assert.deepEqual(writes, []);
    assert.equal(outputs.kind, 'none');
  });

  test('a dispatched run without its pull request is settled as blocked, without an agent', () => {
    const { outputs, writes } = start(facts({ labels: [RUNNING] }), DISPATCHED);
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
    assert.match(writes[1].comment, /chain stopped.*no open pull request/);
    assert.equal(outputs.kind, 'none');
  });

  test('a dispatched run without an open task is settled as review, without an agent', () => {
    const { outputs, writes } = start(chainFacts(TASK_2_DONE), DISPATCHED);
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [REVIEW], remove: [RUNNING] } });
    assert.match(writes[1].comment, /chain ended.*no open task/);
    assert.equal(outputs.kind, 'none');
  });

  test('T11-AC-01: a dispatched run of a chain starts the task run for the next open task', () => {
    const { outputs, writes } = start(chainFacts(TASK_1_DONE), DISPATCHED);
    assert.deepEqual(writes, [{ comment: `Started task 2.\n\nRun log: ${RUN_URL}` }]);
    assert.deepEqual(outputs, { kind: 'task', task: '2', pr_number: '14' });
  });

  test('a task run hands the number of its task and of the pull request to the later jobs', () => {
    const { outputs, writes } = start(chainFacts(TASK_1_DONE, [YOUR_TURN]));
    assert.deepEqual(writes[0], { labels: { add: [RUNNING], remove: [YOUR_TURN] } });
    assert.deepEqual(outputs, { kind: 'task', task: '2', pr_number: '14' });
  });
});

describe('end step', () => {
  test('T10-AC-01: a single-task run with an open pull request ends as review and names it', () => {
    const writes = end(facts({ labels: [RUNNING], pullRequest: 12 }), { kind: 'single-task' });
    assert.deepEqual(writes, [
      { labels: { add: [REVIEW], remove: [RUNNING] } },
      { comment: `Pull request #12 is open. Review it.\n\nRun log: ${RUN_URL}` }
    ]);
  });

  test('T10-AC-02: a single-task run without a pull request ends blocked with the run link', () => {
    const writes = end(facts({ labels: [RUNNING] }), { kind: 'single-task' });
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
    assert.match(writes[1].comment, /without a pull request.*`factory-status:blocked`/);
    assert.match(writes[1].comment, /Apply `factory:implement` to retry/);
    assert.ok(writes[1].comment.endsWith(`Run log: ${RUN_URL}`));
  });

  test('a command label that is still on the issue goes with the status change', () => {
    const labels = [RUNNING, 'factory:implement', 'bug', 'factory:plan'];
    const [first] = end(facts({ labels, pullRequest: 12 }), { kind: 'single-task' });
    assert.deepEqual(first, {
      labels: { add: [REVIEW], remove: [RUNNING, 'factory:implement', 'factory:plan'] }
    });
  });

  test('after a start without a run the status stays, and only command labels are removed', () => {
    const labels = [REVIEW, 'factory:implement'];
    assert.deepEqual(end(facts({ labels, pullRequest: 11 }), { kind: 'none' }), [
      { labels: { add: [], remove: ['factory:implement'] } }
    ]);
    assert.deepEqual(end(facts({ labels: [REVIEW], pullRequest: 11 }), { kind: 'none' }), []);
  });

  test('XC-06: a run that did not reach its result never leaves factory-status:running', () => {
    for (const kind of ['plan', 'single-task', 'task', 'no kind of the vocabulary']) {
      for (const pullRequest of [null, 12]) {
        const [first] = end(facts({ labels: [RUNNING], pullRequest }), { kind, task: '1' });
        const message = `${kind}, pull request ${pullRequest}`;
        assert.deepEqual(first.labels.remove, [RUNNING], message);
        assert.equal(first.labels.add.length, 1, message);
        assert.notEqual(first.labels.add[0], RUNNING, message);
      }
    }
  });

  test('a status label that already stands is not added again', () => {
    const writes = end(facts({ labels: [REVIEW], pullRequest: 12 }), { kind: 'single-task' });
    assert.deepEqual(writes.map(Object.keys), [['comment']]);
  });
});

describe('end step of a task run', () => {
  test('T11-AC-01: a finished task with a task left starts the next run and stays running', () => {
    const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '1' });
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { dispatch: { ...FIRST_RUN, factory_task_run: '2' } });
    const comment = 'Task 1 is done: e4f5a6b\n\nThe next task run starts by itself.';
    assert.equal(writes[1].comment, `${comment}\n\nRun log: ${RUN_URL}`);
  });

  test('T11-AC-01: the last task ends the chain as review and dispatches nothing', () => {
    const writes = end(chainFacts(TASK_2_DONE), { kind: 'task', task: '2' });
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [REVIEW], remove: [RUNNING] } });
    assert.match(writes[1].comment, /^Task 2 is done: c7d8e9f\n\nThe plan has no open task left/);
  });

  test('T11-AC-02: every outcome of a task run leaves one comment that links the run', () => {
    const outcomes = [
      { commits: TASK_1_DONE, run: { task: '1' } },
      { commits: TASK_1_DONE, run: { task: '1', context: TENTH_RUN } },
      { commits: TASK_1_DONE, run: { task: '1', context: {} } },
      { commits: TASK_1_DONE, run: { task: '2' } },
      { commits: TASK_2_DONE, run: { task: '2' } }
    ];
    for (const { commits, run } of outcomes) {
      const comments = commentsOf(end(chainFacts(commits), { kind: 'task', ...run }));
      assert.equal(comments.length, 1, JSON.stringify(run));
      assert.ok(comments[0].endsWith(`Run log: ${RUN_URL}`), JSON.stringify(run));
    }
  });

  test('T11-AC-03: a task run without its commit ends blocked and dispatches nothing', () => {
    const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '2' });
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
    assert.match(writes[1].comment, /without the commit of task 2.*`factory-status:blocked`/);
    assert.match(writes[1].comment, /Apply `factory:implement` to retry/);
    assert.ok(writes[1].comment.endsWith(`Run log: ${RUN_URL}`));
  });

  test('T11-AC-04: a command applied during a chain is removed, and the chain goes on', () => {
    const issueFacts = chainFacts(TASK_1_DONE, [RUNNING, 'factory:implement']);
    const writes = end(issueFacts, { kind: 'task', task: '1' });
    assert.deepEqual(Object.keys(writes[0]), ['dispatch']);
    assert.deepEqual(writes[1], { labels: { add: [], remove: ['factory:implement'] } });
  });

  test('T11-AC-05: a dispatched run passes on the context it received, with the next count', () => {
    const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '1', context: NINTH_RUN });
    assert.deepEqual(writes[0], { dispatch: { ...FIRST_RUN, factory_task_run: '10' } });
  });

  test('the tenth task run with a task left ends as your-turn and names the commit', () => {
    const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '1', context: TENTH_RUN });
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [YOUR_TURN], remove: [RUNNING] } });
    assert.match(writes[1].comment, /^Task 1 is done: e4f5a6b\n\nThe chain ended after 10 task/);
  });

  test('XC-06: a finished task without a readable count of task runs ends blocked', () => {
    for (const context of [{}, { ...FIRST_RUN, factory_task_run: 'two' }]) {
      const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '1', context });
      assert.equal(writes.length, 2);
      assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
      assert.match(writes[1].comment, /^Task 1 is done: e4f5a6b\n\nThe chain stopped/);
      assert.ok(writes[1].comment.endsWith(`Run log: ${RUN_URL}`));
    }
  });

  test('XC-06: a next run that cannot be started ends the chain as blocked', () => {
    const writer = recorder();
    writer.dispatchTaskRun = () => {
      throw new Error('HTTP 403');
    };
    const writes = end(chainFacts(TASK_1_DONE), { kind: 'task', task: '1' }, writer);
    assert.equal(writes.length, 2);
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
    assert.match(writes[1].comment, /Task 1 is done.*\n\n.*next task run could not be started/);
  });

  test('the commit named for a task is the latest one with its prefix', () => {
    const again = [...TASK_1_DONE, { sha: '0f1e2d3', subject: 'task-1: add the model again' }];
    const [, { comment }] = end(chainFacts(again), { kind: 'task', task: '1' });
    assert.match(comment, /^Task 1 is done: 0f1e2d3\n/);
  });
});

describe('context of a chain', () => {
  const labeled = {
    GITHUB_EVENT_NAME: 'issues',
    GITHUB_RUN_ID: '1',
    GITHUB_REPOSITORY: 'owner/repo',
    GITHUB_WORKFLOW_REF: FIRST_RUN.workflow_id,
    GITHUB_ACTOR: 'octocat',
    COMMAND: 'factory:implement',
    ISSUE: '7'
  };

  test('T11-AC-05: a run started by a label names the person who set it, as the first run', () => {
    assert.deepEqual(chainContext(labeled), FIRST_RUN);
  });

  test('T11-AC-05: a dispatched run takes the context it received and builds none', () => {
    const env = { ...labeled, GITHUB_EVENT_NAME: 'workflow_dispatch', GITHUB_ACTOR: 'a-bot' };
    assert.deepEqual(chainContext({ ...env, AW_CONTEXT: JSON.stringify(NINTH_RUN) }), NINTH_RUN);
  });

  test('a context that cannot carry a chain is an error', () => {
    const dispatched = { GITHUB_EVENT_NAME: 'workflow_dispatch' };
    assert.throws(() => chainContext({ ...labeled, GITHUB_ACTOR: '' }), /lacks actor/);
    assert.throws(() => chainContext(dispatched), SyntaxError);
    assert.throws(() => chainContext({ ...dispatched, AW_CONTEXT: '[]' }), /not an object/);
  });
});
