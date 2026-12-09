// Entry point of the start and the end job of a factory workflow. It reads the facts of the
// issue, asks transitions.mjs for the decision and writes the labels and comments it names; the
// end job also starts the next run of a chain.
// Usage: node transition-run.mjs <start|end>
// Environment: GITHUB_REPOSITORY, ISSUE, GITHUB_EVENT_NAME, RUN_URL and GH_TOKEN. start also
// reads COMMAND and GITHUB_OUTPUT. end reads KIND and TASK, the outputs of start; for the
// context of a chain it reads AW_CONTEXT in a dispatched run, and COMMAND, GITHUB_ACTOR,
// GITHUB_RUN_ID and GITHUB_WORKFLOW_REF in a run started by a label.
// Tested by: node --test .github/factory/transition-run.test.mjs

import { appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { createGitHubAccess } from './github-access.mjs';
import {
  BLOCKED,
  COMMAND_LABELS,
  RUNNING,
  STATUS_LABEL_PREFIX,
  decideEnd,
  decideStart,
  isTaskCommit
} from './transitions.mjs';

// The factory's own key in the context of a run: which task run of its command the run is,
// counted from 1.
const TASK_RUN_KEY = 'factory_task_run';

const IGNORED_COMMENT =
  `The factory ignored this command: the issue carries \`${RUNNING}\`, so a run is active. ` +
  'If no run is active, remove that label and apply the command again.';
const NEXT_RUN_COMMENT = 'The next task run starts by itself.';
const LAST_TASK_COMMENT = 'The plan has no open task left. Review the pull request.';
const NO_COUNT_COMMENT =
  'The chain stopped: this run cannot tell which task run of its command it is. ' +
  'Apply `factory:implement` to continue.';
const DISPATCH_FAILED_COMMENT =
  'The chain stopped: the next task run could not be started. ' +
  'Apply `factory:implement` to continue.';

/** @typedef {import('./github-access.mjs').IssueFacts} IssueFacts */
/** @typedef {import('./transitions.mjs').EndDecision} EndDecision */

/**
 * The writes a decision can ask for.
 * @typedef {object} IssueWriter
 * @property {(change: { add: string[], remove: string[] }) => void} changeLabels
 * @property {(body: string) => void} comment
 * @property {(context: Record<string, string>) => void} dispatchTaskRun
 */

/**
 * What the start job hands to the later jobs; kind is 'none' when no agent may run.
 * @typedef {{ kind: string, task: string, pr_number: string }} StartOutputs
 */

/**
 * A run as its end job knows it. context is what gh-aw calls `aw_context`: the next run of a
 * chain receives it, and its role check validates the actor it names.
 * @typedef {object} EndedRun
 * @property {string} kind the kind the start job decided
 * @property {string | null} task the number of the task of a task run
 * @property {string} runUrl
 * @property {Record<string, string>} context
 */

function isStatusLabel(label) {
  return label.startsWith(STATUS_LABEL_PREFIX);
}

// With several status labels on an issue, running wins: it is the one that stops a command.
function currentStatus(labels) {
  const statuses = labels.filter(isStatusLabel);
  return statuses.includes(RUNNING) ? RUNNING : (statuses[0] ?? null);
}

/** @param {IssueFacts} facts */
function subjectsOf(facts) {
  return facts.commits.map((commit) => commit.subject);
}

/** @param {IssueWriter} writer @param {string[]} add @param {string[]} remove */
function applyLabels(writer, add, remove) {
  if (add.length > 0 || remove.length > 0) {
    writer.changeLabels({ add, remove });
  }
}

// One call sets the status label and removes every other one, so the issue ends with one.
function replaceStatus(writer, labels, status, alsoRemove = []) {
  const others = labels.filter((label) => isStatusLabel(label) && label !== status);
  applyLabels(writer, labels.includes(status) ? [] : [status], [...others, ...alsoRemove]);
}

function missingResult(kind, task) {
  if (kind === 'single-task') {
    return 'a pull request';
  }
  return kind === 'task' && task !== null ? `the commit of task ${task}` : 'its result';
}

function blockedText({ kind, task }) {
  return (
    `This run ended without ${missingResult(kind, task)}, so the issue is now \`${BLOCKED}\`. ` +
    'Apply `factory:implement` to retry.'
  );
}

/** @param {EndDecision} decision */
function afterFinishedTask(decision) {
  if (decision.status === RUNNING) {
    return NEXT_RUN_COMMENT;
  }
  if (decision.status === BLOCKED) {
    return decision.comment ?? NO_COUNT_COMMENT;
  }
  return decision.comment ?? LAST_TASK_COMMENT;
}

/** @returns {string | null} what the run reached, null for a run without an agent */
function outcomeText(decision, run, facts) {
  const commit =
    run.kind === 'task'
      ? facts.commits.findLast(({ subject }) => isTaskCommit(subject, run.task))
      : undefined;
  if (commit !== undefined) {
    return `Task ${run.task} is done: ${commit.sha}\n\n${afterFinishedTask(decision)}`;
  }
  if (decision.status === BLOCKED) {
    return blockedText(run);
  }
  if (run.kind === 'single-task') {
    return `Pull request #${facts.pullRequest} is open. Review it.`;
  }
  return null;
}

/**
 * The comment at the end of a run: its outcome and the link to the run. gh-aw's own comments
 * are switched off in the workflow, so the start and the end comment are all a run shows.
 * @param {EndDecision} decision
 * @param {EndedRun} run
 * @param {IssueFacts} facts
 * @returns {string | null}
 */
function endComment(decision, run, facts) {
  const outcome = outcomeText(decision, run, facts);
  return outcome === null ? null : `${outcome}\n\nRun log: ${run.runUrl}`;
}

// A chain whose next run does not start must not keep `factory-status:running`, so a failed
// dispatch turns the decision into blocked.
/** @returns {EndDecision} the decision as it was carried out */
function dispatchNextRun(decision, context, writer) {
  if (decision.nextTaskRun === null) {
    return decision;
  }
  try {
    writer.dispatchTaskRun({ ...context, [TASK_RUN_KEY]: String(decision.nextTaskRun) });
    return decision;
  } catch (error) {
    console.error(`dispatch of the next task run failed: ${error.stderr ?? error.message}`);
    return { status: BLOCKED, nextTaskRun: null, comment: DISPATCH_FAILED_COMMENT };
  }
}

// The first trace of a run on the issue, and the link to follow it while it runs.
function startedComment(decision, runUrl) {
  const what = decision.kind === 'task' ? `task ${decision.task.number}` : `a ${decision.kind} run`;
  return `Started ${what}.\n\nRun log: ${runUrl}`;
}

/**
 * @param {IssueFacts} facts
 * @param {{ trigger: string, command: string | null, runUrl: string }} event
 * @param {IssueWriter} writer
 * @returns {{ decision: import('./transitions.mjs').StartDecision, outputs: StartOutputs }}
 */
export function startRun(facts, { trigger, command, runUrl }, writer) {
  const decision = decideStart({
    trigger,
    command,
    status: currentStatus(facts.labels),
    pullRequestOpen: facts.pullRequest !== null,
    planText: facts.planText,
    commitSubjects: subjectsOf(facts)
  });
  switch (decision.action) {
    case 'run':
      replaceStatus(writer, facts.labels, RUNNING);
      writer.comment(startedComment(decision, runUrl));
      break;
    case 'settle':
      replaceStatus(writer, facts.labels, decision.status);
      writer.comment(decision.comment);
      break;
    case 'reject':
      writer.comment(decision.comment);
      break;
    case 'ignore':
      // A dispatched run answers no command of a human, so it is ignored without a comment.
      if (trigger === 'label') {
        writer.comment(IGNORED_COMMENT);
      }
      break;
  }
  const outputs = {
    kind: decision.action === 'run' ? decision.kind : 'none',
    task: decision.task?.number ?? '',
    pr_number: String(facts.pullRequest ?? '')
  };
  return { decision, outputs };
}

/**
 * @param {IssueFacts} facts
 * @param {EndedRun} run
 * @param {IssueWriter} writer
 * @returns {EndDecision} the decision as it was carried out
 */
export function endRun(facts, run, writer) {
  // Without branchMoved a plan run ends as blocked.
  const decided = decideEnd({
    kind: run.kind,
    task: run.task,
    taskRun: Number(run.context[TASK_RUN_KEY]),
    pullRequestOpen: facts.pullRequest !== null,
    planText: facts.planText,
    commitSubjects: subjectsOf(facts)
  });
  // Before the label write: the status this run leaves depends on whether the next one started.
  const decision = dispatchNextRun(decided, run.context, writer);
  // The command of an event the workflow dropped is still on the issue: only a run removes it.
  const commandsLeft = facts.labels.filter((label) => COMMAND_LABELS.includes(label));
  if (decision.status === null) {
    applyLabels(writer, [], commandsLeft);
  } else {
    replaceStatus(writer, facts.labels, decision.status, commandsLeft);
  }
  const comment = endComment(decision, run, facts);
  if (comment !== null) {
    writer.comment(comment);
  }
  return decision;
}

/**
 * The context of this run for the next run of its chain. A run started by a label builds it; a
 * dispatched run passes on what it received, so every run of a chain names the person who set
 * the label. gh-aw takes strings only.
 * @param {Record<string, string | undefined>} env
 * @returns {Record<string, string>}
 */
export function chainContext(env) {
  if (env.GITHUB_EVENT_NAME !== 'issues') {
    const received = JSON.parse(env.AW_CONTEXT ?? '');
    if (received === null || typeof received !== 'object' || Array.isArray(received)) {
      throw new Error('AW_CONTEXT is not an object');
    }
    return received;
  }
  const context = {
    run_id: env.GITHUB_RUN_ID,
    repo: env.GITHUB_REPOSITORY,
    workflow_id: env.GITHUB_WORKFLOW_REF,
    actor: env.GITHUB_ACTOR,
    event_type: 'issues',
    trigger_label: env.COMMAND,
    item_type: 'issue',
    item_number: env.ISSUE,
    [TASK_RUN_KEY]: '1'
  };
  const missing = Object.keys(context).filter((key) => !context[key]);
  if (missing.length > 0) {
    throw new Error(`the context of this run lacks ${missing.join(', ')}`);
  }
  return context;
}

// A run without a usable context still has to settle its labels; without the count of task
// runs it dispatches nothing.
function chainContextOrEmpty(env) {
  try {
    return chainContext(env);
  } catch (error) {
    console.error(`no context for a next run: ${error.message}`);
    return {};
  }
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
}

function triggerOf(eventName) {
  if (eventName === 'issues') {
    return 'label';
  }
  return eventName === 'workflow_dispatch' ? 'dispatch' : eventName;
}

// One line per entry in the job log; JSON keeps text from a plan or a label on that line.
function log(name, value) {
  console.log(`${name}: ${JSON.stringify(value)}`);
}

function main() {
  const step = process.argv[2];
  if (step !== 'start' && step !== 'end') {
    throw new Error('usage: transition-run.mjs <start|end>');
  }
  const issue = requireEnv('ISSUE');
  // A dispatched run takes the number from an input, and it becomes part of API paths.
  if (!/^\d+$/.test(issue)) {
    throw new Error('ISSUE is not a number');
  }
  const github = createGitHubAccess({ repo: requireEnv('GITHUB_REPOSITORY'), issue });
  const facts = github.readFacts();
  const { labels, pullRequest, planText, commits } = facts;
  log('facts', { labels, pullRequest, plan: planText !== null, commits: commits.length });

  const runUrl = requireEnv('RUN_URL');
  if (step === 'end') {
    const run = {
      kind: requireEnv('KIND'),
      task: process.env.TASK || null,
      runUrl,
      context: chainContextOrEmpty(process.env)
    };
    log('decision', endRun(facts, run, github));
    return;
  }
  const event = {
    trigger: triggerOf(requireEnv('GITHUB_EVENT_NAME')),
    command: process.env.COMMAND || null,
    runUrl
  };
  const { decision, outputs } = startRun(facts, event, github);
  log('decision', decision);
  const lines = Object.entries(outputs).map(([name, value]) => `${name}=${value}\n`);
  appendFileSync(requireEnv('GITHUB_OUTPUT'), lines.join(''));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
