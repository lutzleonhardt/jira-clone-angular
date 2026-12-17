// The wording of the comments a run leaves on its issue. Pure functions: the start and the end
// step read the facts and post the text.
// Tested through the steps: node --test .github/factory/transition-run.test.mjs

import { planBlocks } from './plan-blocks.mjs';
import { BLOCKED, RUNNING, isTaskCommit, planProgress } from './transitions.mjs';

export const IGNORED_COMMENT =
  `The factory ignored this command: the issue carries \`${RUNNING}\`, so a run is active. ` +
  'If no run is active, remove that label and apply the command again.';
const NEXT_RUN_COMMENT = 'The next task run starts by itself.';
const CLOSING_RUN_NEXT_COMMENT =
  'The plan has no open task left. The closing run starts by itself and writes the description ' +
  'of the pull request.';
const NO_COUNT_COMMENT =
  'The chain stopped: this run cannot tell which task run of its command it is. ' +
  'Apply `factory:implement` to continue.';
export const DISPATCH_FAILED_COMMENT =
  'The chain stopped: its next run could not be started. Apply `factory:implement` to continue.';
// It names no command: the run may have reached its result before its end step failed.
const END_FAILED_COMMENT =
  'The end step of this run failed, so the factory does not know what the run reached, and the ' +
  `issue is now \`${BLOCKED}\`. Read the pull request and the work branch, then apply the ` +
  'command that fits: it need not be the command of this run.';
const APPROVE_PLAN_COMMENT =
  'Apply `factory:implement` to approve the plan and start its open tasks.';
const ANSWER_OR_ACCEPT_COMMENT =
  'Answer a question in a comment on this issue and apply `factory:plan`, or apply ' +
  '`factory:implement` to accept the proposals and start the open tasks.';

// A comment holds at most 65,536 characters. These bounds keep what a plan puts into one far
// below it: its tasks, and the entries of each of its two blocks.
const MAX_LISTED_TASKS = 50;
const MAX_TITLE_LENGTH = 120;
const MAX_LISTED_ENTRIES = 20;
const MAX_ENTRY_LENGTH = 400;

/** @typedef {import('./github-access.mjs').IssueFacts} IssueFacts */
/** @typedef {import('./plan-blocks.mjs').PlanDecision} PlanDecision */
/** @typedef {import('./plan-blocks.mjs').PlanQuestion} PlanQuestion */
/** @typedef {import('./transitions.mjs').EndDecision} EndDecision */
/** @typedef {import('./transitions.mjs').Task} Task */
/** @typedef {import('./transition-run.mjs').EndedRun} EndedRun */

/**
 * The first trace of a run on the issue, and the link to follow it while it runs.
 * @param {{ kind: string, task?: Task }} decision a decision that starts a run
 * @param {string} runLink
 */
export function startedComment(decision, runLink) {
  return `Started ${startedWhat(decision)}.\n\nRun: ${runLink}`;
}

/** @param {{ kind: string, task?: Task }} decision */
function startedWhat({ kind, task }) {
  if (kind === 'task') {
    return `task ${task.number}`;
  }
  if (kind === 'feedback') {
    return 'the feedback run, which works the unread comments into the plan';
  }
  return kind === 'close' ? 'the closing run' : `a ${kind} run`;
}

/** The comment of a run whose end step failed. @param {string} runLink */
export function endFailedComment(runLink) {
  return `${END_FAILED_COMMENT}\n\nRun: ${runLink}`;
}

function missingResult(kind, task) {
  if (kind === 'single-task') {
    return 'a pull request';
  }
  if (kind === 'plan') {
    return 'a new commit that holds the plan on the branch of an open pull request';
  }
  if (kind === 'close') {
    return 'its description on the open pull request of this issue';
  }
  if (kind === 'feedback') {
    return 'a new commit that changes the plan on the branch of an open pull request';
  }
  return kind === 'task' && task !== null ? `the commit of task ${task}` : 'its result';
}

function blockedText({ kind, task }) {
  const retry = kind === 'plan' ? 'factory:plan' : 'factory:implement';
  const run = kind === 'feedback' ? 'The feedback run' : 'This run';
  return (
    `${run} ended without ${missingResult(kind, task)}, so the issue is now \`${BLOCKED}\`. ` +
    `Apply \`${retry}\` to retry.`
  );
}

/** @param {EndDecision} decision @returns {string} what follows a run that continues a chain */
function whatFollows(decision) {
  if (decision.nextRun !== null) {
    return decision.nextRun.kind === 'close' ? CLOSING_RUN_NEXT_COMMENT : NEXT_RUN_COMMENT;
  }
  // An end without a next run names its cause, except the one without a count of task runs.
  return decision.comment ?? NO_COUNT_COMMENT;
}

/** @param {EndDecision} decision @param {EndedRun} run */
function feedbackRunText(decision, run) {
  // A blocked end that names no cause of its own is the run that did not change the plan.
  if (decision.status === BLOCKED && decision.comment === null) {
    return blockedText(run);
  }
  const changed = `The feedback run worked the unread comments into ${run.planLink}.`;
  return `${changed}\n\n${whatFollows(decision)}`;
}

/** @param {EndDecision} decision @param {EndedRun} run @param {IssueFacts} facts */
function closingRunText(decision, run, facts) {
  if (decision.status === BLOCKED) {
    return decision.comment ?? blockedText(run);
  }
  const written = `The closing run wrote the description of pull request #${facts.pullRequest}.`;
  return `${written} Review the pull request.`;
}

// Text of a plan is text of the work branch, and the comment that shows it is posted with the
// token of the job. As a code span the text mentions nobody and forms no link.
/** @param {string} text @param {number} maxLength */
function codeSpan(text, maxLength) {
  const plain = text.replaceAll('`', "'");
  const short = plain.length > maxLength ? `${plain.slice(0, maxLength)}…` : plain;
  return `\`${short}\``;
}

/**
 * @param {string[]} lines
 * @param {number} max
 * @returns {string[]} the first lines, and a line that says how many follow them
 */
function firstLines(lines, max) {
  const unlisted = lines.length - max;
  return unlisted > 0 ? [...lines.slice(0, max), `- … and ${unlisted} more`] : lines;
}

/** @param {Task} task */
function taskLine({ number, title }) {
  if (title === '') {
    return `- Task ${number}`;
  }
  return `- Task ${number}: ${codeSpan(title, MAX_TITLE_LENGTH)}`;
}

/** @param {PlanDecision} decision */
function decisionLine({ id, text, commentUrl }) {
  const line = `- ${id}: ${codeSpan(text, MAX_ENTRY_LENGTH)}`;
  return commentUrl === null ? line : `${line} ([comment](${commentUrl}))`;
}

/** @param {PlanQuestion} question */
function questionLine({ id, question, proposal }) {
  const line = `- ${id}: ${codeSpan(question, MAX_ENTRY_LENGTH)}`;
  return proposal === '' ? line : `${line}\n  Proposal: ${codeSpan(proposal, MAX_ENTRY_LENGTH)}`;
}

/** @param {string} heading @param {string[]} entries @returns {string[]} nothing for no entry */
function blockLines(heading, entries) {
  return entries.length === 0 ? [] : ['', heading, '', ...firstLines(entries, MAX_LISTED_ENTRIES)];
}

// The address ends with the name of the log, which the access to GitHub has checked.
/** @param {EndedRun} run */
function taskLogLine({ task, taskLogUrl }) {
  if (taskLogUrl === null) {
    return `The work branch holds no log \`task-${task}-<slug>.md\`.`;
  }
  return `Log: [${taskLogUrl.slice(taskLogUrl.lastIndexOf('/') + 1)}](${taskLogUrl})`;
}

/** @param {EndedRun} run @param {IssueFacts} facts */
function planReadyText(run, facts) {
  const { tasks } = planProgress(facts.planText, []);
  const where = `Read ${run.planLink} in pull request #${facts.pullRequest}.`;
  if (tasks.length === 0) {
    const nothing = 'The plan of this issue names no task, so `factory:implement` starts nothing.';
    return `${nothing}\n\n${where}`;
  }
  const count = tasks.length === 1 ? '1 task' : `${tasks.length} tasks`;
  const { decisions, questions } = planBlocks(facts.planText, run.repoUrl);
  const next = questions.length === 0 ? APPROVE_PLAN_COMMENT : ANSWER_OR_ACCEPT_COMMENT;
  return [
    `The plan of this issue has ${count}:`,
    '',
    ...firstLines(tasks.map(taskLine), MAX_LISTED_TASKS),
    ...blockLines('Decisions the plan records:', decisions.map(decisionLine)),
    ...blockLines(
      'Open questions, each with the proposal its tasks are written on:',
      questions.map(questionLine)
    ),
    '',
    `${where} ${next}`
  ].join('\n');
}

/** @returns {string | null} what the run reached, null for a run without an agent */
function outcomeText(decision, run, facts) {
  if (run.kind === 'plan' && decision.status !== BLOCKED) {
    // A plan run that changed nothing has no new plan to list; its decision brings the words.
    return decision.comment ?? planReadyText(run, facts);
  }
  if (run.kind === 'close') {
    return closingRunText(decision, run, facts);
  }
  if (run.kind === 'feedback') {
    return feedbackRunText(decision, run);
  }
  const commit =
    run.kind === 'task'
      ? facts.commits.findLast(({ subject }) => isTaskCommit(subject, run.task))
      : undefined;
  if (commit !== undefined) {
    const done = `Task ${run.task} is done: ${commit.sha}\n${taskLogLine(run)}`;
    return `${done}\n\n${whatFollows(decision)}`;
  }
  return decision.status === BLOCKED ? blockedText(run) : null;
}

/**
 * The comment at the end of a run: its outcome, its usage when known and the link to the run.
 * A single-task run that opened its pull request gets none, because gh-aw names that pull
 * request on the issue.
 * @param {EndDecision} decision
 * @param {EndedRun} run
 * @param {IssueFacts} facts
 * @returns {string | null}
 */
export function endComment(decision, run, facts) {
  const outcome = outcomeText(decision, run, facts);
  if (outcome === null) {
    return null;
  }
  const usage = run.usage === null ? '' : `Usage: ${run.usage}\n`;
  return `${outcome}\n\n${usage}Run: ${run.runLink}`;
}
