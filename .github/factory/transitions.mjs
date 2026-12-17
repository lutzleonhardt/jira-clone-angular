// Decides which run of the factory starts for an issue and which status label stands at its end.
// Pure functions without imports: the caller reads the facts from GitHub and the work branch and
// writes the labels and comments a decision names.
// Tested by: node --test .github/factory/transitions.test.mjs

/**
 * One `factory:implement` starts at most this many task runs, the labeled run included. A
 * feedback run is no task run.
 */
export const MAX_TASK_RUNS = 10;

const PLAN_COMMAND = 'factory:plan';
const IMPLEMENT_COMMAND = 'factory:implement';
export const COMMAND_LABELS = [PLAN_COMMAND, IMPLEMENT_COMMAND];

/** Every label with this prefix counts as a status label of an issue, known or not. */
export const STATUS_LABEL_PREFIX = 'factory-status:';
export const RUNNING = 'factory-status:running';
const YOUR_TURN = 'factory-status:your-turn';
export const BLOCKED = 'factory-status:blocked';
const REVIEW = 'factory-status:review';
export const STATUS_LABELS = [RUNNING, YOUR_TURN, BLOCKED, REVIEW];

const UNKNOWN_EVENT_COMMENT =
  'The factory started no run: the trigger or the command of this event is not one it knows. ' +
  'Its commands are `factory:plan` and `factory:implement`.';
const UNKNOWN_STATUS_COMMENT =
  'The factory started no run: the status label of this issue is not one it knows. ' +
  'Remove that label, then apply the command again.';
const NO_PLAN_COMMENT =
  'The factory started no run: the open pull request of this issue has no plan, ' +
  'so there is no task to implement and no plan to update. Review the pull request. ' +
  'To start over, close it and apply `factory:plan` or `factory:implement`.';
const NO_OPEN_TASK_COMMENT =
  'The factory started no run: the plan of this issue has no open task. Review the pull request. ' +
  'To continue, add a task to the plan and apply `factory:implement`. ' +
  'To start over, close the pull request and apply `factory:plan` or `factory:implement`.';
// Both say where feedback is written: a review counts once it is submitted, and the command is a
// label of the issue.
const NO_UNREAD_COMMENT_COMMENT =
  'The factory started no run: the plan of this issue has no open task, and no comment on this ' +
  'issue or on its pull request is unread. To ask for a change, comment on this issue or review ' +
  'the pull request and submit the review, then apply `factory:plan` to this issue again: a ' +
  'plan run appends tasks to the plan.';
const PLAN_UNCHANGED_COMMENT =
  'This plan run changed nothing: no comment on this issue or on its pull request was unread ' +
  'when it started, and the work branch has no new commit. To change the plan, comment on this ' +
  'issue or review the pull request and submit the review, then apply `factory:plan` to this ' +
  'issue.';
const UNCHANGED_WITH_OPEN_TASK_COMMENT =
  `${PLAN_UNCHANGED_COMMENT} Apply \`factory:implement\` to start the open tasks.`;
const UNCHANGED_WITHOUT_OPEN_TASK_COMMENT = `${PLAN_UNCHANGED_COMMENT} Review the pull request.`;
const NO_PULL_REQUEST_COMMENT =
  'The chain stopped: this issue has no open pull request any more, so a task run has nothing ' +
  'to add its commit to. Apply `factory:plan` or `factory:implement` to start over.';
const CHAIN_DONE_COMMENT =
  'The chain ended: this issue has no open task left. Review the pull request.';
// It claims no description: this check comes before the one for the footer of the run.
const NOT_A_FACTORY_DRAFT_COMMENT =
  'The closing run ended blocked: the pull request of this issue is no longer a draft against ' +
  'the default branch whose title starts with `[factory] `, so the factory writes to it no more. ' +
  'Restore the title, the draft state or the base by hand, then apply `factory:implement` to ' +
  'run the closing run again.';
const CAP_COMMENT =
  `The chain ended after ${MAX_TASK_RUNS} task runs, the most one \`factory:implement\` starts, ` +
  'and the plan still has an open task. Apply `factory:implement` to continue.';

/** @typedef {{ number: string, title: string }} Task */

/**
 * What the caller found when a run starts.
 * @typedef {object} StartFacts
 * @property {'label' | 'dispatch'} trigger started by a command label, or dispatched by the chain
 * @property {string | null} command the command label; not read for a dispatched run
 * @property {string | null} status the status label of the issue, null for none
 * @property {boolean} pullRequestOpen an open pull request from the work branch exists
 * @property {string | null} planText the plan on the work branch, null for none
 * @property {string[]} commitSubjects the subjects of the commits on the work branch
 * @property {number} unreadComments the comments of a human on the issue or on its pull request
 *   that the plan does not name
 */

/**
 * 'settle' starts no agent and still sets a status label; 'ignore' and 'reject' change no label.
 * Only 'ignore' carries no comment for the issue.
 * @typedef {{ action: 'run', kind: 'plan' | 'single-task' | 'close' | 'feedback' }
 *   | { action: 'run', kind: 'task', task: Task }
 *   | { action: 'ignore' }
 *   | { action: 'reject', comment: string }
 *   | { action: 'settle', status: string, comment: string }} StartDecision
 */

/**
 * What the caller found when a run has ended.
 * @typedef {object} EndFacts
 * @property {'plan' | 'single-task' | 'task' | 'close' | 'feedback' | 'none'} kind 'none' when
 *   the start ran no agent
 * @property {string | null} task the number of the task of a task run
 * @property {number} taskRun which task run of its command this is, counted from 1
 * @property {boolean} pullRequestOpen an open pull request from the work branch exists
 * @property {boolean} branchMoved the head of the work branch is another commit than before the run
 * @property {string | null} planText the plan on the work branch, null for none
 * @property {string[]} commitSubjects the subjects of the commits on the work branch
 * @property {boolean} descriptionWritten read for a closing run: the body of the pull request
 *   carries the footer of this run
 * @property {boolean} factoryDraft read for a closing run: the pull request is a draft against
 *   the default branch whose title has the prefix of the factory
 * @property {number | null} unreadAtStart read for a plan run: the unread comments its start
 *   counted, null when unknown
 */

/**
 * The run an end step dispatches, with the count a task run starts with. A closing run takes no
 * count: it is no task run.
 * @typedef {{ kind: 'task', taskRun: number } | { kind: 'close' }} NextRun
 */

/**
 * @typedef {object} EndDecision
 * @property {string | null} status the status label to set, null to leave the labels as they are
 * @property {NextRun | null} nextRun the run to dispatch, null for none
 * @property {string | null} comment a comment for the issue, null for none
 */

/** @returns {Task | null} */
function parseTaskHeading(line) {
  const heading = /^## Task (\d+(?:\.\d+)?)(.*)$/.exec(line);
  // The number ends at a colon, at white space or at the end of the line: "## Task 3.5.1" and
  // "## Task 10x" are no tasks.
  if (heading === null || !/^(?:[:\s]|$)/.test(heading[2])) {
    return null;
  }
  const rest = heading[2].trim();
  return { number: heading[1], title: rest.startsWith(':') ? rest.slice(1).trim() : '' };
}

/**
 * A task is done by a commit whose subject starts with `task-<number>:`.
 * @param {string} subject
 * @param {string} taskNumber
 */
export function isTaskCommit(subject, taskNumber) {
  // The colon closes the number, so "task-1:" does not finish Task 10 and "task-10:" not Task 1.
  return subject.startsWith(`task-${taskNumber}:`);
}

function isDone(taskNumber, commitSubjects) {
  return commitSubjects.some((subject) => isTaskCommit(subject, taskNumber));
}

/**
 * The tasks of a plan in the order of their headings, and the first one without its commit.
 * @param {string | null} planText
 * @param {string[]} commitSubjects
 * @returns {{ tasks: Task[], nextTask: Task | null }}
 */
export function planProgress(planText, commitSubjects) {
  const tasks = (planText ?? '')
    .split(/\r?\n/)
    .map(parseTaskHeading)
    .filter((task) => task !== null);
  const nextTask = tasks.find((task) => !isDone(task.number, commitSubjects)) ?? null;
  return { tasks, nextTask };
}

/** @returns {StartDecision} */
function reject(comment) {
  return { action: 'reject', comment };
}

// The station is read from the pull request and the plan, never from the status label.
/** @param {StartFacts} facts @returns {StartDecision} */
function decidePlanCommand({ pullRequestOpen, planText, commitSubjects, unreadComments }) {
  if (!pullRequestOpen || planProgress(planText, commitSubjects).nextTask !== null) {
    return { action: 'run', kind: 'plan' };
  }
  if (planText === null) {
    return reject(NO_PLAN_COMMENT);
  }
  // Feedback on finished work: the plan run appends tasks for what a comment asks for. Without
  // such a comment it would have nothing to plan from.
  return unreadComments > 0 ? { action: 'run', kind: 'plan' } : reject(NO_UNREAD_COMMENT_COMMENT);
}

/** @param {StartFacts} facts @returns {StartDecision} */
function decideImplementCommand({ pullRequestOpen, planText, commitSubjects, unreadComments }) {
  if (!pullRequestOpen) {
    return { action: 'run', kind: 'single-task' };
  }
  if (planText === null) {
    return reject(NO_PLAN_COMMENT);
  }
  // A comment reaches the plan before the chain goes on, with a task open or with none.
  if (unreadComments > 0) {
    return { action: 'run', kind: 'feedback' };
  }
  const { tasks, nextTask } = planProgress(planText, commitSubjects);
  if (nextTask !== null) {
    return { action: 'run', kind: 'task', task: nextTask };
  }
  // A plan that names no task has no last task a closing run could follow.
  return tasks.length > 0 ? { action: 'run', kind: 'close' } : reject(NO_OPEN_TASK_COMMENT);
}

// A chain keeps `factory-status:running` between two of its runs, so a dispatched run without that
// label continues nothing. It is never a feedback run: a comment written while a chain runs waits
// for the next command.
/** @param {StartFacts} facts @returns {StartDecision} */
function decideDispatchedStart({ status, pullRequestOpen, planText, commitSubjects }) {
  if (status !== RUNNING) {
    return { action: 'ignore' };
  }
  // Without its pull request a task run has nothing to add its commit to.
  if (!pullRequestOpen) {
    return { action: 'settle', status: BLOCKED, comment: NO_PULL_REQUEST_COMMENT };
  }
  const { tasks, nextTask } = planProgress(planText, commitSubjects);
  if (nextTask !== null) {
    return { action: 'run', kind: 'task', task: nextTask };
  }
  // Without a task in the plan there is no last task a closing run could follow.
  if (tasks.length === 0) {
    return { action: 'settle', status: REVIEW, comment: CHAIN_DONE_COMMENT };
  }
  return { action: 'run', kind: 'close' };
}

/**
 * @param {StartFacts} facts
 * @returns {StartDecision}
 */
export function decideStart(facts) {
  const { trigger, command, status } = facts;
  if (status !== null && !STATUS_LABELS.includes(status)) {
    return reject(UNKNOWN_STATUS_COMMENT);
  }
  if (trigger === 'dispatch') {
    return decideDispatchedStart(facts);
  }
  if (trigger !== 'label' || !COMMAND_LABELS.includes(command)) {
    return reject(UNKNOWN_EVENT_COMMENT);
  }
  if (status === RUNNING) {
    return { action: 'ignore' };
  }
  return command === PLAN_COMMAND ? decidePlanCommand(facts) : decideImplementCommand(facts);
}

/** @returns {EndDecision} */
function endWith(status, comment = null) {
  return { status, nextRun: null, comment };
}

/** @param {EndFacts} facts @returns {EndDecision} */
function decideTaskRunEnd({ task, taskRun, planText, commitSubjects }) {
  if (!isDone(task, commitSubjects)) {
    return endWith(BLOCKED);
  }
  // A count that is no whole number from 1 on would never reach the cap, and a run without it
  // has no context of its chain to dispatch with.
  if (!Number.isInteger(taskRun) || taskRun < 1) {
    return endWith(BLOCKED);
  }
  // The closing run is no task run, so the cap does not hold it back.
  if (planProgress(planText, commitSubjects).nextTask === null) {
    return { status: RUNNING, nextRun: { kind: 'close' }, comment: null };
  }
  if (taskRun >= MAX_TASK_RUNS) {
    return endWith(YOUR_TURN, CAP_COMMENT);
  }
  return { status: RUNNING, nextRun: { kind: 'task', taskRun: taskRun + 1 }, comment: null };
}

// A plan run that had a comment to read and wrote nothing did not reach its result. One that had
// none found nothing to change, and its issue goes back to where its plan stands.
/** @param {EndFacts} facts @returns {EndDecision} */
function decidePlanRunEnd(facts) {
  const { pullRequestOpen, branchMoved, planText, commitSubjects, unreadAtStart } = facts;
  if (!pullRequestOpen || planText === null) {
    return endWith(BLOCKED);
  }
  if (branchMoved) {
    return endWith(YOUR_TURN);
  }
  // A count that is unknown is no proof that the run had nothing to read.
  if (unreadAtStart !== 0) {
    return endWith(BLOCKED);
  }
  return planProgress(planText, commitSubjects).nextTask === null
    ? endWith(REVIEW, UNCHANGED_WITHOUT_OPEN_TASK_COMMENT)
    : endWith(YOUR_TURN, UNCHANGED_WITH_OPEN_TASK_COMMENT);
}

// A feedback run that worked moved the work branch: even a comment that asks for nothing gets its
// link into the plan. What follows is read from the plan as the run left it.
/** @param {EndFacts} facts @returns {EndDecision} */
function decideFeedbackRunEnd({ pullRequestOpen, branchMoved, planText, commitSubjects }) {
  if (!pullRequestOpen || planText === null || !branchMoved) {
    return endWith(BLOCKED);
  }
  const { tasks, nextTask } = planProgress(planText, commitSubjects);
  if (nextTask !== null) {
    // The feedback run is no task run, so its chain counts from 1.
    return { status: RUNNING, nextRun: { kind: 'task', taskRun: 1 }, comment: null };
  }
  // A plan that names no task has no last task a closing run could follow.
  if (tasks.length === 0) {
    return endWith(REVIEW, CHAIN_DONE_COMMENT);
  }
  return { status: RUNNING, nextRun: { kind: 'close' }, comment: null };
}

// The outcome is read from the pull request: the tool answers an agent "success" for an update
// that is skipped afterwards.
/** @param {EndFacts} facts @returns {EndDecision} */
function decideClosingRunEnd({ pullRequestOpen, factoryDraft, descriptionWritten }) {
  if (!pullRequestOpen) {
    return endWith(BLOCKED);
  }
  if (!factoryDraft) {
    return endWith(BLOCKED, NOT_A_FACTORY_DRAFT_COMMENT);
  }
  return endWith(descriptionWritten ? REVIEW : BLOCKED);
}

/**
 * The outcome of a run is read from the work branch and the pull request, not from a report of
 * the agent.
 * @param {EndFacts} facts
 * @returns {EndDecision}
 */
export function decideEnd(facts) {
  switch (facts.kind) {
    case 'none':
      return endWith(null);
    case 'plan':
      return decidePlanRunEnd(facts);
    case 'single-task':
      return endWith(facts.pullRequestOpen ? REVIEW : BLOCKED);
    case 'task':
      return decideTaskRunEnd(facts);
    case 'close':
      return decideClosingRunEnd(facts);
    case 'feedback':
      return decideFeedbackRunEnd(facts);
    default:
      // The run is over, so an unknown kind must not leave `factory-status:running` behind.
      return endWith(BLOCKED);
  }
}
