// Entry point of the start and the end job of a factory workflow. It reads the facts of the
// issue, asks transitions.mjs for the decision and writes the labels and comments it names.
// Usage: node transition-run.mjs <start|end>
// Environment: GITHUB_REPOSITORY, ISSUE and GH_TOKEN. start also reads GITHUB_EVENT_NAME, COMMAND
// and GITHUB_OUTPUT; end reads KIND and TASK, the outputs of start, and RUN_URL.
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
  decideStart
} from './transitions.mjs';

const IGNORED_COMMENT =
  `The factory ignored this command: the issue carries \`${RUNNING}\`, so a run is active. ` +
  'If no run is active, remove that label and apply the command again.';

/** @typedef {import('./github-access.mjs').IssueFacts} IssueFacts */

/**
 * The two writes a decision can ask for.
 * @typedef {object} IssueWriter
 * @property {(change: { add: string[], remove: string[] }) => void} changeLabels
 * @property {(body: string) => void} comment
 */

/**
 * What the start job hands to the later jobs; kind is 'none' when no agent may run.
 * @typedef {{ kind: string, task: string, pr_number: string }} StartOutputs
 */

function isStatusLabel(label) {
  return label.startsWith(STATUS_LABEL_PREFIX);
}

// With several status labels on an issue, running wins: it is the one that stops a command.
function currentStatus(labels) {
  const statuses = labels.filter(isStatusLabel);
  return statuses.includes(RUNNING) ? RUNNING : (statuses[0] ?? null);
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

function blockedComment(kind, runUrl) {
  const missing = kind === 'single-task' ? 'a pull request' : 'its result';
  return (
    `This run ended without ${missing}, so the issue is now \`${BLOCKED}\`. ` +
    `Apply \`factory:implement\` to retry.\n\nRun log: ${runUrl}`
  );
}

/**
 * @param {IssueFacts} facts
 * @param {{ trigger: string, command: string | null }} event
 * @param {IssueWriter} writer
 * @returns {{ decision: import('./transitions.mjs').StartDecision, outputs: StartOutputs }}
 */
export function startRun(facts, { trigger, command }, writer) {
  const decision = decideStart({
    trigger,
    command,
    status: currentStatus(facts.labels),
    pullRequestOpen: facts.pullRequest !== null,
    planText: facts.planText,
    commitSubjects: facts.commitSubjects
  });
  switch (decision.action) {
    case 'run':
      replaceStatus(writer, facts.labels, RUNNING);
      break;
    case 'settle':
      replaceStatus(writer, facts.labels, decision.status);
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
 * @param {{ kind: string, task: string | null, runUrl: string }} run
 * @param {IssueWriter} writer
 * @returns {import('./transitions.mjs').EndDecision}
 */
export function endRun(facts, { kind, task, runUrl }, writer) {
  // Without taskRun and branchMoved, a plan run and a task run with a task left end as blocked.
  const decision = decideEnd({
    kind,
    task,
    pullRequestOpen: facts.pullRequest !== null,
    planText: facts.planText,
    commitSubjects: facts.commitSubjects
  });
  // The command of an event the workflow dropped is still on the issue: only a run removes it.
  const commandsLeft = facts.labels.filter((label) => COMMAND_LABELS.includes(label));
  if (decision.status === null) {
    applyLabels(writer, [], commandsLeft);
  } else {
    replaceStatus(writer, facts.labels, decision.status, commandsLeft);
  }
  if (decision.status === BLOCKED) {
    writer.comment(blockedComment(kind, runUrl));
  }
  return decision;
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
  const { labels, pullRequest, planText, commitSubjects } = facts;
  log('facts', { labels, pullRequest, plan: planText !== null, commits: commitSubjects.length });

  if (step === 'end') {
    const run = {
      kind: requireEnv('KIND'),
      task: process.env.TASK || null,
      runUrl: requireEnv('RUN_URL')
    };
    log('decision', endRun(facts, run, github));
    return;
  }
  const event = {
    trigger: triggerOf(requireEnv('GITHUB_EVENT_NAME')),
    command: process.env.COMMAND || null
  };
  const { decision, outputs } = startRun(facts, event, github);
  log('decision', decision);
  const lines = Object.entries(outputs).map(([name, value]) => `${name}=${value}\n`);
  appendFileSync(requireEnv('GITHUB_OUTPUT'), lines.join(''));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
