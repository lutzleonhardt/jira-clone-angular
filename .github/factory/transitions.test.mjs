// Test of the transition decisions. Every expectation is spelled out here and never computed with
// the module under test. Needs no network, no git and no gh.
// Usage: node --test .github/factory/transitions.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { MAX_TASK_RUNS, decideEnd, decideStart, planProgress } from './transitions.mjs';

const COMMANDS = ['factory:plan', 'factory:implement'];
const RUNNING = 'factory-status:running';
const YOUR_TURN = 'factory-status:your-turn';
const BLOCKED = 'factory-status:blocked';
const REVIEW = 'factory-status:review';
const NOT_RUNNING = [null, YOUR_TURN, BLOCKED, REVIEW];

const PLAN_TEXT = [
  '# Plan: an example',
  '',
  '## Task 1: Add the model',
  '',
  'Text of the first task.',
  '',
  '## Task 2: Add the view',
  '',
  '## Task 3: Wire both',
  ''
].join('\n');
const TASK_1_DONE = ['docs: add the plan', 'task-1: add the model'];
const TASK_2_DONE = [...TASK_1_DONE, 'task-2: add the view'];
const ALL_DONE = [...TASK_2_DONE, 'task-3: wire both'];
const TASK_2 = { number: '2', title: 'Add the view' };

// The facts of an issue at each station of the table. The last row of the table has two causes.
// No comment is unread unless the name of a station says so.
const WORK = {
  'no open pull request': { pullRequestOpen: false, planText: null, commitSubjects: [] },
  'open task': { pullRequestOpen: true, planText: PLAN_TEXT, commitSubjects: TASK_1_DONE },
  'no plan': { pullRequestOpen: true, planText: null, commitSubjects: ['fix the issue title'] },
  'every task done': { pullRequestOpen: true, planText: PLAN_TEXT, commitSubjects: ALL_DONE }
};
const UNREAD = ', a comment unread';
const STATIONS = Object.fromEntries(
  Object.entries(WORK).flatMap(([station, work]) => [
    [station, { ...work, unreadComments: 0 }],
    [`${station}${UNREAD}`, { ...work, unreadComments: 1 }]
  ])
);

const PLAN_RUN = { action: 'run', kind: 'plan' };
const SINGLE_TASK_RUN = { action: 'run', kind: 'single-task' };
const TASK_RUN = { action: 'run', kind: 'task', task: TASK_2 };
const CLOSING_RUN = { action: 'run', kind: 'close' };
const FEEDBACK_RUN = { action: 'run', kind: 'feedback' };
const NO_TASK_HEADING = '# Plan\n\nNothing cut into tasks yet.\n';
const IGNORED = { action: 'ignore' };

// What a command label starts at each station; 'reject' stands for a rejection with a comment.
// An unread comment changes three cells: `factory:plan` on a plan whose tasks are all done, and
// `factory:implement` on every pull request with a plan.
const TABLE = [
  ['no open pull request', 'factory:plan', PLAN_RUN],
  ['no open pull request', 'factory:implement', SINGLE_TASK_RUN],
  ['open task', 'factory:plan', PLAN_RUN],
  ['open task', 'factory:implement', TASK_RUN],
  ['no plan', 'factory:plan', 'reject'],
  ['no plan', 'factory:implement', 'reject'],
  ['every task done', 'factory:plan', 'reject'],
  ['every task done', 'factory:implement', CLOSING_RUN],
  [`no open pull request${UNREAD}`, 'factory:plan', PLAN_RUN],
  [`no open pull request${UNREAD}`, 'factory:implement', SINGLE_TASK_RUN],
  [`open task${UNREAD}`, 'factory:plan', PLAN_RUN],
  [`open task${UNREAD}`, 'factory:implement', FEEDBACK_RUN],
  [`no plan${UNREAD}`, 'factory:plan', 'reject'],
  [`no plan${UNREAD}`, 'factory:implement', 'reject'],
  [`every task done${UNREAD}`, 'factory:plan', PLAN_RUN],
  [`every task done${UNREAD}`, 'factory:implement', FEEDBACK_RUN]
];

// Every combination of one value per key.
function combinations(options) {
  return Object.entries(options).reduce(
    (partial, [key, values]) =>
      partial.flatMap((facts) => values.map((value) => ({ ...facts, [key]: value }))),
    [{}]
  );
}

function assertRejected(decision, message) {
  assert.deepEqual(Object.keys(decision), ['action', 'comment'], message);
  assert.equal(decision.action, 'reject', message);
  assert.equal(typeof decision.comment, 'string', message);
  assert.notEqual(decision.comment, '', message);
}

describe('start decision for a command label', () => {
  for (const [station, command, expected] of TABLE) {
    const outcome = expected === 'reject' ? 'is rejected' : `starts a ${expected.kind} run`;
    test(`T9-AC-01: ${command} at "${station}" ${outcome}, with any status but running`, () => {
      for (const status of NOT_RUNNING) {
        const decision = decideStart({ trigger: 'label', command, status, ...STATIONS[station] });
        if (expected === 'reject') {
          assertRejected(decision, `status ${status}`);
        } else {
          assert.deepEqual(decision, expected, `status ${status}`);
        }
      }
    });
  }

  test('T9-AC-01: with factory-status:running every command is ignored at every station', () => {
    for (const { command, station } of combinations({
      command: COMMANDS,
      station: Object.keys(STATIONS)
    })) {
      const decision = decideStart({
        trigger: 'label',
        command,
        status: RUNNING,
        ...STATIONS[station]
      });
      assert.deepEqual(decision, IGNORED, `${command} at "${station}"`);
    }
  });

  test('without an open pull request a plan left on the work branch does not count', () => {
    const leftover = {
      pullRequestOpen: false,
      planText: PLAN_TEXT,
      commitSubjects: TASK_1_DONE,
      unreadComments: 0
    };
    assert.deepEqual(
      decideStart({ trigger: 'label', command: 'factory:plan', status: null, ...leftover }),
      PLAN_RUN
    );
    assert.deepEqual(
      decideStart({ trigger: 'label', command: 'factory:implement', status: null, ...leftover }),
      SINGLE_TASK_RUN
    );
  });

  test('a plan without a task heading has no open task and is rejected', () => {
    for (const command of COMMANDS) {
      const decision = decideStart({
        trigger: 'label',
        command,
        status: YOUR_TURN,
        pullRequestOpen: true,
        planText: NO_TASK_HEADING,
        commitSubjects: [],
        unreadComments: 0
      });
      assertRejected(decision, command);
    }
  });

  test('T31-AC-01: an unread comment lets factory:plan give such a plan its first tasks', () => {
    const noTask = {
      trigger: 'label',
      status: YOUR_TURN,
      pullRequestOpen: true,
      planText: NO_TASK_HEADING,
      commitSubjects: [],
      unreadComments: 1
    };
    assert.deepEqual(decideStart({ ...noTask, command: 'factory:plan' }), PLAN_RUN);
  });

  test('T33.1-AC-01: an unread comment starts the feedback run, with a task open or none', () => {
    for (const { station, unreadComments, status } of combinations({
      station: ['open task', 'every task done'],
      unreadComments: [1, 2, 150],
      status: NOT_RUNNING
    })) {
      const decision = decideStart({
        trigger: 'label',
        command: 'factory:implement',
        status,
        ...WORK[station],
        unreadComments
      });
      assert.deepEqual(decision, FEEDBACK_RUN, `${unreadComments} at "${station}", ${status}`);
    }
  });

  test('T33.1-AC-01: on a plan that names no task an unread comment starts it as well', () => {
    const decision = decideStart({
      trigger: 'label',
      command: 'factory:implement',
      status: YOUR_TURN,
      pullRequestOpen: true,
      planText: NO_TASK_HEADING,
      commitSubjects: [],
      unreadComments: 1
    });
    assert.deepEqual(decision, FEEDBACK_RUN);
  });

  test('T33.1-AC-01: without an unread comment factory:implement decides as before', () => {
    const implement = { trigger: 'label', command: 'factory:implement', status: REVIEW };
    assert.deepEqual(decideStart({ ...implement, ...STATIONS['open task'] }), TASK_RUN);
    assert.deepEqual(decideStart({ ...implement, ...STATIONS['every task done'] }), CLOSING_RUN);
  });

  test('XC-23: without a pull request or a plan an unread comment starts no feedback run', () => {
    const implement = { trigger: 'label', command: 'factory:implement', status: null };
    for (const unreadComments of [1, 150]) {
      assert.deepEqual(
        decideStart({ ...implement, ...WORK['no open pull request'], unreadComments }),
        SINGLE_TASK_RUN
      );
      const leftover = { pullRequestOpen: false, planText: PLAN_TEXT, commitSubjects: ALL_DONE };
      assert.deepEqual(decideStart({ ...implement, ...leftover, unreadComments }), SINGLE_TASK_RUN);
      const { comment } = decideStart({ ...implement, ...WORK['no plan'], unreadComments });
      assert.match(comment, /has no plan/);
    }
  });

  test('T31-AC-01: any number of unread comments starts the plan run, none does not', () => {
    const planCommand = { trigger: 'label', command: 'factory:plan', status: REVIEW };
    const finished = { ...planCommand, ...WORK['every task done'] };
    for (const unreadComments of [1, 2, 150]) {
      assert.deepEqual(decideStart({ ...finished, unreadComments }), PLAN_RUN);
    }
    assertRejected(decideStart({ ...finished, unreadComments: 0 }));
  });

  test('the comment of a rejection names the cause and what can be done', () => {
    const { comment } = decideStart({
      trigger: 'label',
      command: 'factory:implement',
      status: REVIEW,
      ...STATIONS['no plan']
    });
    assert.match(comment, /has no plan/);
    assert.match(comment, /`factory:plan` or `factory:implement`/);
  });

  test('T31-AC-02: factory:plan without an unread comment is told how to ask for a change', () => {
    const decision = decideStart({
      trigger: 'label',
      command: 'factory:plan',
      status: REVIEW,
      ...STATIONS['every task done']
    });
    assert.deepEqual(decision, {
      action: 'reject',
      comment:
        'The factory started no run: the plan of this issue has no open task, and no comment on ' +
        'this issue or on its pull request is unread. To ask for a change, comment on this ' +
        'issue or review the pull request and submit the review, then apply `factory:plan` to ' +
        'this issue again: a plan run appends tasks to the plan.'
    });
  });

  test('factory:implement on a plan that names no task is told to add a task', () => {
    const decision = decideStart({
      trigger: 'label',
      command: 'factory:implement',
      status: YOUR_TURN,
      pullRequestOpen: true,
      planText: NO_TASK_HEADING,
      commitSubjects: [],
      unreadComments: 0
    });
    assert.match(decision.comment, /no open task/);
    assert.match(decision.comment, /add a task to the plan and apply `factory:implement`/);
  });
});

describe('start decision for a dispatched run', () => {
  test('T9-AC-01: without factory-status:running it is ignored at every station', () => {
    for (const { command, status, station } of combinations({
      command: [...COMMANDS, null],
      status: NOT_RUNNING,
      station: Object.keys(STATIONS)
    })) {
      const decision = decideStart({ trigger: 'dispatch', command, status, ...STATIONS[station] });
      assert.deepEqual(decision, IGNORED, `${command}, status ${status}, at "${station}"`);
    }
  });

  test('T9-AC-01: with an open task it is the task run for that task, whatever the command', () => {
    for (const command of [...COMMANDS, null]) {
      const decision = decideStart({
        trigger: 'dispatch',
        command,
        status: RUNNING,
        ...STATIONS['open task']
      });
      assert.deepEqual(decision, TASK_RUN, `command ${command}`);
    }
  });

  test('T19.1-AC-02: with every task done it is the closing run, whatever the command', () => {
    for (const command of [...COMMANDS, null]) {
      const decision = decideStart({
        trigger: 'dispatch',
        command,
        status: RUNNING,
        ...STATIONS['every task done']
      });
      assert.deepEqual(decision, CLOSING_RUN, `command ${command}`);
    }
  });

  test('T33.1-AC-01: a dispatched run is never a feedback run, whatever is unread', () => {
    for (const unreadComments of [1, 150]) {
      const dispatched = { trigger: 'dispatch', command: null, status: RUNNING, unreadComments };
      assert.deepEqual(decideStart({ ...dispatched, ...WORK['open task'] }), TASK_RUN);
      assert.deepEqual(decideStart({ ...dispatched, ...WORK['every task done'] }), CLOSING_RUN);
    }
  });

  test('T9-AC-01: without a task in the plan it starts no agent and settles as review', () => {
    const withoutTask = [
      STATIONS['no plan'],
      { pullRequestOpen: true, planText: NO_TASK_HEADING, commitSubjects: [] }
    ];
    for (const facts of withoutTask) {
      const decision = decideStart({
        trigger: 'dispatch',
        command: 'factory:implement',
        status: RUNNING,
        ...facts
      });
      assert.deepEqual(Object.keys(decision), ['action', 'status', 'comment']);
      assert.equal(decision.action, 'settle');
      assert.equal(decision.status, REVIEW);
      assert.match(decision.comment, /chain ended.*no open task/);
    }
  });

  test('without an open pull request it starts no agent and settles the issue as blocked', () => {
    const withoutPullRequest = [
      STATIONS['no open pull request'],
      { pullRequestOpen: false, planText: PLAN_TEXT, commitSubjects: TASK_1_DONE },
      { pullRequestOpen: false, planText: PLAN_TEXT, commitSubjects: ALL_DONE }
    ];
    for (const facts of withoutPullRequest) {
      const decision = decideStart({
        trigger: 'dispatch',
        command: 'factory:implement',
        status: RUNNING,
        ...facts
      });
      assert.deepEqual(Object.keys(decision), ['action', 'status', 'comment']);
      assert.equal(decision.action, 'settle');
      assert.equal(decision.status, BLOCKED);
      assert.match(decision.comment, /chain stopped.*no open pull request/);
    }
  });
});

describe('vocabulary of the start decision', () => {
  test('T9-AC-05: a command outside the vocabulary is rejected at every station', () => {
    for (const { command, status, station } of combinations({
      command: ['factory:review', 'factory:implement ', 'implement', '', null, undefined],
      status: [null, RUNNING],
      station: Object.keys(STATIONS)
    })) {
      const decision = decideStart({ trigger: 'label', command, status, ...STATIONS[station] });
      assertRejected(decision, `command ${command}, status ${status}, at "${station}"`);
    }
  });

  test('T9-AC-05: a status label outside the vocabulary is rejected for both triggers', () => {
    for (const { trigger, status, station } of combinations({
      trigger: ['label', 'dispatch'],
      status: ['factory:blocked', 'factory:in-progress', 'factory-status:paused', '', undefined],
      station: Object.keys(STATIONS)
    })) {
      const decision = decideStart({
        trigger,
        command: 'factory:implement',
        status,
        ...STATIONS[station]
      });
      assertRejected(decision, `${trigger}, status ${status}, at "${station}"`);
    }
  });

  test('T9-AC-05: a trigger outside the vocabulary is rejected', () => {
    for (const { trigger, status } of combinations({
      trigger: ['issues', 'workflow_dispatch', 'schedule', '', null, undefined],
      status: [null, RUNNING]
    })) {
      const decision = decideStart({
        trigger,
        command: 'factory:implement',
        status,
        ...STATIONS['open task']
      });
      assertRejected(decision, `trigger ${trigger}, status ${status}`);
    }
  });
});

describe('open task', () => {
  test('T9-AC-02: the first heading without its commit is the next task', () => {
    assert.deepEqual(planProgress(PLAN_TEXT, TASK_1_DONE).nextTask, TASK_2);
    assert.deepEqual(planProgress(PLAN_TEXT, ['docs: add the plan']).nextTask, {
      number: '1',
      title: 'Add the model'
    });
    assert.equal(planProgress(PLAN_TEXT, ALL_DONE).nextTask, null);
  });

  test('T9-AC-02: a task that was skipped stays the next one', () => {
    const subjects = ['task-1: add the model', 'task-3: wire both'];
    assert.deepEqual(planProgress(PLAN_TEXT, subjects).nextTask, TASK_2);
  });

  test('T9-AC-02: a point number is a task of its own', () => {
    const plan = '## Task 3: Read\n## Task 3.5: Check\n## Task 4: Write\n';
    assert.equal(planProgress(plan, ['task-3: read']).nextTask.number, '3.5');
    assert.equal(planProgress(plan, ['task-3.5: check']).nextTask.number, '3');
    assert.equal(planProgress(plan, ['task-3: read', 'task-3.5: check']).nextTask.number, '4');
  });

  test('T9-AC-02: the subject of a task with a longer number does not finish a task', () => {
    const plan = '## Task 1: First\n## Task 10: Tenth\n';
    assert.equal(planProgress(plan, ['task-10: tenth']).nextTask.number, '1');
    assert.equal(planProgress(plan, ['task-1: first']).nextTask.number, '10');
    assert.equal(planProgress(plan, ['task-1.5: between']).nextTask.number, '1');
  });

  test('T9-AC-02: only a subject that starts with the prefix finishes a task', () => {
    const plan = '## Task 1: First\n';
    const subjects = [
      'Revert "task-1: first"',
      ' task-1: first',
      'Task-1: first',
      'task-1 first',
      'task 1: first',
      'fix after task-1: first'
    ];
    assert.equal(planProgress(plan, subjects).nextTask.number, '1');
    assert.equal(planProgress(plan, [...subjects, 'task-1:']).nextTask, null);
  });

  test('the next task follows the order of the headings, not of the numbers', () => {
    const plan = '## Task 1: First\n## Task 6.5: Inserted\n## Task 2: Second\n';
    assert.equal(planProgress(plan, ['task-1: first']).nextTask.number, '6.5');
  });

  test('the list holds every task with number and title, done or not', () => {
    assert.deepEqual(planProgress(PLAN_TEXT, TASK_1_DONE).tasks, [
      { number: '1', title: 'Add the model' },
      TASK_2,
      { number: '3', title: 'Wire both' }
    ]);
  });

  test('a heading may come without a title, and Windows line ends are accepted', () => {
    const plan = '## Task 1\r\n## Task 2:\r\n## Task 3:  Padded title  \r\n## Task 4 no colon\r\n';
    assert.deepEqual(planProgress(plan, []).tasks, [
      { number: '1', title: '' },
      { number: '2', title: '' },
      { number: '3', title: 'Padded title' },
      { number: '4', title: '' }
    ]);
  });

  test('lines that only resemble a task heading are no tasks', () => {
    const plan = [
      '### Task 1: one level deeper',
      '# Task 2: one level higher',
      ' ## Task 3: indented',
      '## Tasks 4: plural',
      '## Task: no number',
      '## Task A: a letter',
      '## Task 5x: letter after the number',
      '## Task 6.: point without digits',
      '## Task 7.1.2: two points',
      'See ## Task 8: inside a line',
      '##Task 9: no blank'
    ].join('\n');
    assert.deepEqual(planProgress(plan, []), { tasks: [], nextTask: null });
  });

  test('without a plan there is no task', () => {
    assert.deepEqual(planProgress(null, TASK_1_DONE), { tasks: [], nextTask: null });
    assert.deepEqual(planProgress('', []), { tasks: [], nextTask: null });
  });
});

function endOf(kind, facts) {
  return decideEnd({
    kind,
    task: null,
    taskRun: 1,
    pullRequestOpen: true,
    branchMoved: true,
    planText: PLAN_TEXT,
    commitSubjects: TASK_1_DONE,
    descriptionWritten: false,
    factoryDraft: false,
    unreadAtStart: 1,
    ...facts
  });
}

// A task run for Task 2; by default it reached its result and Task 3 is still open.
function endOfTaskRun(facts) {
  return endOf('task', { task: '2', commitSubjects: TASK_2_DONE, ...facts });
}

// A closing run after the last task; by default its description is on a pull request that is
// still a draft of the factory.
function endOfClosingRun(facts) {
  return endOf('close', {
    commitSubjects: ALL_DONE,
    descriptionWritten: true,
    factoryDraft: true,
    ...facts
  });
}

function settled(status) {
  return { status, nextRun: null, comment: null };
}

function nextTaskRun(taskRun) {
  return { status: RUNNING, nextRun: { kind: 'task', taskRun }, comment: null };
}

const CLOSING_RUN_NEXT = { status: RUNNING, nextRun: { kind: 'close' }, comment: null };

describe('end decision', () => {
  test('T9-AC-03: a plan run with the plan on the moved branch of an open pull request', () => {
    assert.deepEqual(endOf('plan', {}), settled(YOUR_TURN));
    assert.deepEqual(endOf('plan', { commitSubjects: [] }), settled(YOUR_TURN));
  });

  test('T9-AC-03: a plan run that misses one of the three conditions ends blocked', () => {
    assert.deepEqual(endOf('plan', { pullRequestOpen: false }), settled(BLOCKED));
    assert.deepEqual(endOf('plan', { planText: null }), settled(BLOCKED));
    assert.deepEqual(endOf('plan', { branchMoved: false }), settled(BLOCKED));
  });

  test('a plan run counts a plan without a task heading as a plan', () => {
    assert.deepEqual(endOf('plan', { planText: '# Plan\n' }), settled(YOUR_TURN));
  });

  test('T31-AC-04: a plan run with no comment to read that moved nothing says so', () => {
    const unchanged =
      'This plan run changed nothing: no comment on this issue or on its pull request was ' +
      'unread when it started, and the work branch has no new commit. To change the plan, ' +
      'comment on this issue or review the pull request and submit the review, then apply ' +
      '`factory:plan` to this issue.';
    const nothingToRead = { branchMoved: false, unreadAtStart: 0 };
    assert.deepEqual(endOf('plan', nothingToRead), {
      status: YOUR_TURN,
      nextRun: null,
      comment: `${unchanged} Apply \`factory:implement\` to start the open tasks.`
    });
    for (const planFacts of [{ commitSubjects: ALL_DONE }, { planText: '# Plan\n' }]) {
      assert.deepEqual(endOf('plan', { ...nothingToRead, ...planFacts }), {
        status: REVIEW,
        nextRun: null,
        comment: `${unchanged} Review the pull request.`
      });
    }
  });

  test('T31-AC-04: a plan run with a comment to read that moved nothing ends blocked', () => {
    for (const unreadAtStart of [1, 12, null, NaN, undefined, '0']) {
      const decision = endOf('plan', { branchMoved: false, unreadAtStart });
      assert.deepEqual(decision, settled(BLOCKED), `count ${unreadAtStart}`);
    }
  });

  test('T31-AC-04: without a pull request or a plan it ends blocked, whatever the count', () => {
    for (const missing of [{ pullRequestOpen: false }, { planText: null }]) {
      for (const branchMoved of [true, false]) {
        const decision = endOf('plan', { ...missing, branchMoved, unreadAtStart: 0 });
        assert.deepEqual(decision, settled(BLOCKED), JSON.stringify({ missing, branchMoved }));
      }
    }
  });

  test('a plan run that moved the branch ends as your-turn, whatever it had to read', () => {
    for (const { unreadAtStart, commitSubjects } of combinations({
      unreadAtStart: [0, 1, null],
      commitSubjects: [TASK_1_DONE, ALL_DONE]
    })) {
      const decision = endOf('plan', { unreadAtStart, commitSubjects });
      assert.deepEqual(decision, settled(YOUR_TURN), `count ${unreadAtStart}`);
    }
  });

  test('T9-AC-03: a single-task run ends by whether its pull request is open', () => {
    const noPlan = { planText: null, commitSubjects: ['fix the issue title'] };
    assert.deepEqual(endOf('single-task', noPlan), settled(REVIEW));
    assert.deepEqual(endOf('single-task', { ...noPlan, pullRequestOpen: false }), settled(BLOCKED));
    assert.deepEqual(endOf('single-task', { ...noPlan, branchMoved: false }), settled(REVIEW));
  });

  test('T9-AC-03: a task run with its task done and another open dispatches the next run', () => {
    assert.deepEqual(endOfTaskRun({}), nextTaskRun(2));
    assert.deepEqual(endOfTaskRun({ taskRun: 4 }), nextTaskRun(5));
  });

  test('T19.1-AC-01: a task run that did the last open task dispatches the closing run', () => {
    assert.deepEqual(endOf('task', { task: '3', commitSubjects: ALL_DONE }), CLOSING_RUN_NEXT);
    assert.deepEqual(
      endOf('task', { task: '3', taskRun: 4, commitSubjects: ALL_DONE }),
      CLOSING_RUN_NEXT
    );
  });

  test('T9-AC-03: a task run whose task is not done ends blocked', () => {
    assert.deepEqual(endOfTaskRun({ commitSubjects: TASK_1_DONE }), settled(BLOCKED));
    assert.deepEqual(
      endOfTaskRun({ commitSubjects: [...TASK_1_DONE, 'task-3: wire both'] }),
      settled(BLOCKED)
    );
    assert.deepEqual(
      endOfTaskRun({ commitSubjects: [...TASK_1_DONE, 'task-20: later'] }),
      settled(BLOCKED)
    );
    assert.deepEqual(endOfTaskRun({ task: null }), settled(BLOCKED));
  });

  test('T9-AC-03: a run that was ignored or rejected at its start changes nothing', () => {
    const unchanged = { status: null, nextRun: null, comment: null };
    assert.deepEqual(endOf('none', {}), unchanged);
    assert.deepEqual(endOf('none', { task: '2', commitSubjects: TASK_2_DONE }), unchanged);
    assert.deepEqual(endOf('none', { pullRequestOpen: false, planText: null }), unchanged);
  });

  test('T9-AC-05: a kind of run outside the vocabulary ends blocked and dispatches nothing', () => {
    for (const kind of ['review', 'Task', 'single task', '', null, undefined]) {
      assert.deepEqual(endOfTaskRun({ kind }), settled(BLOCKED), `kind ${kind}`);
    }
  });
});

describe('end decision of a closing run', () => {
  test('T19.1-AC-03: with its description on a draft of the factory it ends as review', () => {
    assert.deepEqual(endOfClosingRun({}), settled(REVIEW));
    assert.deepEqual(endOfClosingRun({ branchMoved: false, taskRun: NaN }), settled(REVIEW));
  });

  test('T19.1-AC-03: without its description on the pull request it ends blocked', () => {
    assert.deepEqual(endOfClosingRun({ descriptionWritten: false }), settled(BLOCKED));
    assert.deepEqual(endOfClosingRun({ pullRequestOpen: false }), settled(BLOCKED));
  });

  test('T19.1-AC-03: on a pull request that is no draft of the factory it ends blocked', () => {
    for (const descriptionWritten of [true, false]) {
      const decision = endOfClosingRun({ factoryDraft: false, descriptionWritten });
      assert.equal(decision.status, BLOCKED);
      assert.equal(decision.nextRun, null);
      assert.match(decision.comment, /no longer a draft against the default branch/);
      assert.match(decision.comment, /title starts with `\[factory\] `/);
      assert.match(decision.comment, /apply `factory:implement`/);
    }
  });
});

describe('end decision of a feedback run', () => {
  const PLAN_COMMITTED = ['docs: add the plan'];

  test('T33.1-AC-02: with a moved branch and an open task it starts the first task run', () => {
    for (const commitSubjects of [PLAN_COMMITTED, TASK_1_DONE, TASK_2_DONE]) {
      assert.deepEqual(endOf('feedback', { commitSubjects }), nextTaskRun(1));
    }
  });

  test('T33.1-AC-02: with a moved branch and no open task it starts the closing run', () => {
    assert.deepEqual(endOf('feedback', { commitSubjects: ALL_DONE }), CLOSING_RUN_NEXT);
  });

  test('T33.1-AC-03: without a moved branch it ends blocked and names no run', () => {
    for (const commitSubjects of [PLAN_COMMITTED, TASK_1_DONE, ALL_DONE]) {
      const decision = endOf('feedback', { branchMoved: false, commitSubjects });
      assert.deepEqual(decision, settled(BLOCKED), JSON.stringify(commitSubjects));
    }
  });

  test('T33.1-AC-03: without a pull request or a plan it ends blocked and names no run', () => {
    assert.deepEqual(endOf('feedback', { pullRequestOpen: false }), settled(BLOCKED));
    assert.deepEqual(endOf('feedback', { planText: null }), settled(BLOCKED));
  });

  test('T33.1-AC-05: the first task run counts as 1, whatever count the feedback run has', () => {
    for (const taskRun of [1, 9, 10, 11, NaN, undefined]) {
      assert.deepEqual(endOf('feedback', { taskRun }), nextTaskRun(1), `count ${taskRun}`);
      assert.deepEqual(
        endOf('feedback', { taskRun, commitSubjects: ALL_DONE }),
        CLOSING_RUN_NEXT,
        `count ${taskRun}, no open task`
      );
    }
  });

  test('T33.1-AC-05: after a feedback run a chain makes ten task runs', () => {
    const counts = [];
    let { nextRun } = endOf('feedback', {});
    while (nextRun?.kind === 'task') {
      counts.push(nextRun.taskRun);
      ({ nextRun } = endOfTaskRun({ taskRun: nextRun.taskRun }));
    }
    assert.deepEqual(counts, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.equal(nextRun, null);
  });

  test('on a plan that names no task it ends as review and starts no run', () => {
    assert.deepEqual(endOf('feedback', { planText: NO_TASK_HEADING, commitSubjects: [] }), {
      status: REVIEW,
      nextRun: null,
      comment: 'The chain ended: this issue has no open task left. Review the pull request.'
    });
  });
});

describe('cap of a chain', () => {
  test('the cap is ten task runs', () => {
    assert.equal(MAX_TASK_RUNS, 10);
  });

  test('T9-AC-04: the ninth task run still dispatches the tenth', () => {
    assert.deepEqual(endOfTaskRun({ taskRun: 9 }), nextTaskRun(10));
  });

  test('T9-AC-04: after the tenth task run with a task open nothing is dispatched', () => {
    const decision = endOfTaskRun({ taskRun: 10 });
    assert.equal(decision.status, YOUR_TURN);
    assert.equal(decision.nextRun, null);
    assert.match(decision.comment, /10 task runs/);
    assert.match(decision.comment, /Apply `factory:implement` to continue/);
  });

  test('T19.1-AC-01: the cap does not hold back the closing run', () => {
    for (const taskRun of [10, 11]) {
      assert.deepEqual(
        endOf('task', { task: '3', taskRun, commitSubjects: ALL_DONE }),
        CLOSING_RUN_NEXT,
        `count ${taskRun}`
      );
    }
  });

  test('the cap changes nothing when the task of the run is not done', () => {
    assert.deepEqual(endOfTaskRun({ taskRun: 10, commitSubjects: TASK_1_DONE }), settled(BLOCKED));
  });

  test('a count beyond the cap dispatches nothing either', () => {
    assert.equal(endOfTaskRun({ taskRun: 11 }).status, YOUR_TURN);
    assert.equal(endOfTaskRun({ taskRun: 11 }).nextRun, null);
  });

  test('a count that is no whole number from 1 on ends blocked instead of dispatching', () => {
    for (const taskRun of [0, -1, 1.5, NaN, Infinity, '3', null, undefined]) {
      assert.deepEqual(endOfTaskRun({ taskRun }), settled(BLOCKED), `count ${taskRun}`);
      assert.deepEqual(
        endOf('task', { task: '3', taskRun, commitSubjects: ALL_DONE }),
        settled(BLOCKED),
        `count ${taskRun}, last task`
      );
    }
  });
});

describe('status labels across every end decision', () => {
  const everyEnd = combinations({
    kind: ['none', 'plan', 'single-task', 'task', 'close', 'feedback', 'review'],
    task: ['2', '3', null],
    taskRun: [1, 9, 10, 11, NaN],
    pullRequestOpen: [true, false],
    branchMoved: [true, false],
    planText: [PLAN_TEXT, null],
    commitSubjects: [[], TASK_1_DONE, TASK_2_DONE, ALL_DONE],
    descriptionWritten: [true, false],
    factoryDraft: [true, false],
    unreadAtStart: [0, 2, null]
  });

  test('XC-05: every run that started ends with exactly one known status label', () => {
    for (const facts of everyEnd) {
      const { status } = decideEnd(facts);
      if (facts.kind === 'none') {
        assert.equal(status, null);
      } else {
        assert.ok([RUNNING, YOUR_TURN, BLOCKED, REVIEW].includes(status), JSON.stringify(facts));
      }
    }
  });

  test('XC-06: factory-status:running stays only together with a dispatched next run', () => {
    for (const facts of everyEnd) {
      const { status, nextRun } = decideEnd(facts);
      assert.equal(status === RUNNING, nextRun !== null, JSON.stringify(facts));
    }
  });

  test('T19.1-AC-03: only a task run and a feedback run dispatch, a closing run does not', () => {
    for (const facts of everyEnd) {
      if (facts.kind !== 'task' && facts.kind !== 'feedback') {
        assert.equal(decideEnd(facts).nextRun, null, JSON.stringify(facts));
      }
    }
  });

  test('XC-21: a plan run never leaves factory-status:running, whatever it changed', () => {
    for (const facts of everyEnd.filter(({ kind }) => kind === 'plan')) {
      const { status } = decideEnd(facts);
      assert.ok([YOUR_TURN, BLOCKED, REVIEW].includes(status), JSON.stringify(facts));
    }
  });

  test('XC-21: a feedback run leaves factory-status:running only with a run to start', () => {
    for (const facts of everyEnd.filter(({ kind }) => kind === 'feedback')) {
      const { status, nextRun } = decideEnd(facts);
      assert.equal(status === RUNNING, nextRun !== null, JSON.stringify(facts));
      if (!facts.branchMoved) {
        assert.equal(status, BLOCKED, JSON.stringify(facts));
      }
    }
  });

  test('XC-06: a start decision never names factory-status:running', () => {
    for (const { trigger, command, status, station } of combinations({
      trigger: ['label', 'dispatch'],
      command: COMMANDS,
      status: [RUNNING, ...NOT_RUNNING],
      station: Object.keys(STATIONS)
    })) {
      const decision = decideStart({ trigger, command, status, ...STATIONS[station] });
      assert.notEqual(decision.status, RUNNING);
    }
  });
});
