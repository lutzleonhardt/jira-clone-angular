// Test of the start and the end step. The facts are handed in and the writes are recorded, so it
// needs no network and no gh.
// Usage: node --test .github/factory/transition-run.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { endRun, startRun } from './transition-run.mjs';

const RUNNING = 'factory-status:running';
const YOUR_TURN = 'factory-status:your-turn';
const BLOCKED = 'factory-status:blocked';
const REVIEW = 'factory-status:review';

const LABELED = { trigger: 'label', command: 'factory:implement' };
const DISPATCHED = { trigger: 'dispatch', command: null };
const RUN_URL = 'https://github.com/owner/repo/actions/runs/1';

const PLAN_TEXT = '# Plan\n\n## Task 1: Add the model\n\n## Task 2: Add the view\n';
const TASK_1_DONE = ['docs: add the plan', 'task-1: add the model'];

function facts(overrides = {}) {
  return { labels: [], pullRequest: null, planText: null, commitSubjects: [], ...overrides };
}

// Stands in for the access to GitHub and keeps the writes in their order.
function recorder() {
  const writes = [];
  return {
    writes,
    changeLabels: (change) => writes.push({ labels: change }),
    comment: (body) => writes.push({ comment: body })
  };
}

function start(issueFacts, event = LABELED) {
  const writer = recorder();
  const { outputs } = startRun(issueFacts, event, writer);
  return { outputs, writes: writer.writes };
}

function end(issueFacts, run) {
  const writer = recorder();
  endRun(issueFacts, { task: null, runUrl: RUN_URL, ...run }, writer);
  return writer.writes;
}

describe('start step', () => {
  test('T10-AC-01: the command on an issue without a pull request starts a single-task run', () => {
    const { outputs, writes } = start(facts({ labels: ['bug'] }));
    assert.deepEqual(writes, [{ labels: { add: [RUNNING], remove: [] } }]);
    assert.deepEqual(outputs, { kind: 'single-task', task: '', pr_number: '' });
  });

  test('T10-AC-02: on a blocked issue without a pull request the command starts a new run', () => {
    const { outputs, writes } = start(facts({ labels: ['bug', BLOCKED] }));
    assert.deepEqual(writes, [{ labels: { add: [RUNNING], remove: [BLOCKED] } }]);
    assert.equal(outputs.kind, 'single-task');
  });

  test('T10-AC-03: a command on a running issue changes no label and gets a comment', () => {
    const { outputs, writes } = start(facts({ labels: [RUNNING] }));
    assert.equal(writes.length, 1);
    assert.match(writes[0].comment, /ignored this command.*`factory-status:running`/);
    assert.equal(outputs.kind, 'none');
  });

  test('T10-AC-04: an open pull request without a plan rejects the command with a comment', () => {
    const issueFacts = facts({ labels: [REVIEW], pullRequest: 11, commitSubjects: ['fix it'] });
    const { outputs, writes } = start(issueFacts);
    assert.equal(writes.length, 1);
    assert.match(writes[0].comment, /has no plan/);
    assert.deepEqual(outputs, { kind: 'none', task: '', pr_number: '11' });
  });

  test('XC-05: a run removes every other status label in the call that sets running', () => {
    const { writes } = start(facts({ labels: [YOUR_TURN, 'bug', BLOCKED] }));
    assert.deepEqual(writes, [{ labels: { add: [RUNNING], remove: [YOUR_TURN, BLOCKED] } }]);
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
    assert.deepEqual(writes, [{ labels: { add: [BLOCKED], remove: [RUNNING] } }]);
    assert.equal(outputs.kind, 'none');
  });

  test('a task run hands the number of its task and of the pull request to the later jobs', () => {
    const issueFacts = facts({
      labels: [YOUR_TURN],
      pullRequest: 14,
      planText: PLAN_TEXT,
      commitSubjects: TASK_1_DONE
    });
    const { outputs, writes } = start(issueFacts);
    assert.deepEqual(writes, [{ labels: { add: [RUNNING], remove: [YOUR_TURN] } }]);
    assert.deepEqual(outputs, { kind: 'task', task: '2', pr_number: '14' });
  });
});

describe('end step', () => {
  test('T10-AC-01: a single-task run with an open pull request ends as review, no comment', () => {
    const writes = end(facts({ labels: [RUNNING], pullRequest: 12 }), { kind: 'single-task' });
    assert.deepEqual(writes, [{ labels: { add: [REVIEW], remove: [RUNNING] } }]);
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
    const writes = end(facts({ labels, pullRequest: 12 }), { kind: 'single-task' });
    assert.deepEqual(writes, [
      { labels: { add: [REVIEW], remove: [RUNNING, 'factory:implement', 'factory:plan'] } }
    ]);
  });

  test('after a start without a run the status stays, and only command labels are removed', () => {
    const labels = [REVIEW, 'factory:implement'];
    assert.deepEqual(end(facts({ labels, pullRequest: 11 }), { kind: 'none' }), [
      { labels: { add: [], remove: ['factory:implement'] } }
    ]);
    assert.deepEqual(end(facts({ labels: [REVIEW], pullRequest: 11 }), { kind: 'none' }), []);
  });

  test('a task run whose task has no commit ends as blocked', () => {
    const issueFacts = facts({
      labels: [RUNNING],
      pullRequest: 14,
      planText: PLAN_TEXT,
      commitSubjects: TASK_1_DONE
    });
    const writes = end(issueFacts, { kind: 'task', task: '2' });
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
    assert.match(writes[1].comment, /without its result/);
  });

  test('XC-06: a finished task run with a task left ends as blocked, not as running', () => {
    const issueFacts = facts({
      labels: [RUNNING],
      pullRequest: 14,
      planText: PLAN_TEXT,
      commitSubjects: TASK_1_DONE
    });
    const writes = end(issueFacts, { kind: 'task', task: '1' });
    assert.deepEqual(writes[0], { labels: { add: [BLOCKED], remove: [RUNNING] } });
  });

  test('XC-06: no kind of run leaves factory-status:running on the issue', () => {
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
    assert.deepEqual(writes, []);
  });
});
