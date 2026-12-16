// The two blocks a plan run writes above the first task of its plan: what comments decided and
// what the work leaves open. Their form is the casefile kit's, skill `plan-run`. Pure functions.
// Tested through the end step: node --test .github/factory/transition-run.test.mjs

const DECISIONS_HEADING = '## Decisions';
const QUESTIONS_HEADING = '## Open questions';
const FIRST_TASK = /^## Task \d/;

// An entry is one line of the plan, as `- **PD-01** — …`. The digits of an ID and of a link are
// counted, so that neither makes a comment long.
const DECISION_ENTRY = /^- \*\*(PD-\d{1,6})\*\*(.*)$/;
const QUESTION_ENTRY = /^- \*\*(OQ-\d{1,6})\*\*(.*)$/;
const DASH = /^\s*—\s*/;
// A decision that a later one replaced: `- **PD-01** (replaced by PD-03) — …`.
const REPLACED = /^\s*\(replaced by /;
// A decision ends with the link of its comment: `… Tasks: 1, 2. From: <link>`.
const FROM = ' From: ';
// A question names the answer of the run: `<question> Proposal: <answer> Tasks: 1.`
const PROPOSAL = ' Proposal:';
// What follows the address of the repository in the link of a comment: of an issue or of the
// conversation of a pull request, of a review, or on a line of a change.
const COMMENT_PATH =
  /^(issues|pull)\/(\d{1,20})#(issuecomment-|pullrequestreview-|discussion_r)(\d{1,20})$/;

/**
 * @typedef {object} PlanDecision
 * @property {string} id as `PD-01`
 * @property {string} text the entry behind its ID, without the link that commentUrl holds
 * @property {string | null} commentUrl the link to the comment the entry names, null when it
 *   names no comment of the repository of the run
 */

/**
 * @typedef {object} PlanQuestion
 * @property {string} id as `OQ-01`
 * @property {string} question
 * @property {string} proposal the answer the plan run proposes, empty when the entry has none
 */

/** @typedef {{ id: string, text: string }} Entry an entry of a block: its ID and what follows */

/**
 * @param {string[]} lines
 * @param {string} heading
 * @returns {string[]} the lines of the first section with that heading
 */
function sectionLines(lines, heading) {
  const start = lines.findIndex((line) => line.trimEnd() === heading);
  if (start === -1) {
    return [];
  }
  const body = lines.slice(start + 1);
  const end = body.findIndex((line) => line.startsWith('## '));
  return end === -1 ? body : body.slice(0, end);
}

/** @param {string[]} lines @param {string} heading @param {RegExp} pattern @returns {Entry[]} */
function entriesOf(lines, heading, pattern) {
  return sectionLines(lines, heading)
    .map((line) => pattern.exec(line))
    .filter((match) => match !== null && !REPLACED.test(match[2]))
    .map(([, id, rest]) => ({ id, text: rest.replace(DASH, '').trim() }))
    .filter(({ text }) => text !== '');
}

// The link is built from what the pattern admits, two fixed words and two numbers, and not
// copied: text of a plan forms no other link in a comment of the factory.
/** @param {string} link @param {string} repoUrl @returns {string | null} */
function commentUrlOf(link, repoUrl) {
  if (!link.startsWith(`${repoUrl}/`)) {
    return null;
  }
  const parts = COMMENT_PATH.exec(link.slice(repoUrl.length + 1));
  if (parts === null) {
    return null;
  }
  const [, page, number, anchor, id] = parts;
  return `${repoUrl}/${page}/${number}#${anchor}${id}`;
}

/** @param {Entry} entry @param {string} repoUrl @returns {PlanDecision} */
function decisionOf({ id, text }, repoUrl) {
  const from = text.lastIndexOf(FROM);
  const commentUrl = from === -1 ? null : commentUrlOf(text.slice(from + FROM.length), repoUrl);
  // A link that is no comment of this repository stays text of the entry.
  return { id, text: commentUrl === null ? text : text.slice(0, from).trim(), commentUrl };
}

/** @param {Entry} entry @returns {PlanQuestion} */
function questionOf({ id, text }) {
  const proposal = text.indexOf(PROPOSAL);
  if (proposal === -1) {
    return { id, question: text, proposal: '' };
  }
  return {
    id,
    question: text.slice(0, proposal).trim(),
    proposal: text.slice(proposal + PROPOSAL.length).trim()
  };
}

/**
 * The entries of the two blocks above the first task, without the decisions a later one
 * replaced. Both lists are empty for a plan without the blocks.
 * @param {string | null} planText
 * @param {string} repoUrl where a browser shows the repository of the run
 * @returns {{ decisions: PlanDecision[], questions: PlanQuestion[] }}
 */
export function planBlocks(planText, repoUrl) {
  const lines = (planText ?? '').split(/\r?\n/);
  const firstTask = lines.findIndex((line) => FIRST_TASK.test(line));
  const aboveTasks = firstTask === -1 ? lines : lines.slice(0, firstTask);
  return {
    decisions: entriesOf(aboveTasks, DECISIONS_HEADING, DECISION_ENTRY).map((entry) =>
      decisionOf(entry, repoUrl)
    ),
    questions: entriesOf(aboveTasks, QUESTIONS_HEADING, QUESTION_ENTRY).map(questionOf)
  };
}
