// What the runs of the factory on an issue have cost, as the comments of the Actions bot on that
// issue state it. A pure function: the start step of a closing run reads the comments and hands
// the sentence to the agent, which copies it into the description of the pull request.
// Tested by: node --test .github/factory/run-costs.test.mjs

// Every comment about a run links it: the factory in a line `Run: [name](address)`, gh-aw in the
// footer of what it wrote for the run.
const RUN_ID = /\/actions\/runs\/(\d+)/;
// The parts of a usage, as in `copilot · sonnet55 · \~90 AIC · ⌖ \~2 AIC · ⊞ 5.6K`.
const USAGE_SEPARATOR = ' · ';
const CREDITS_UNIT = ' AIC';
// One figure of a usage: the AI credits of the agent with its helpers, or behind `⌖` those of
// gh-aw's threat detection. gh-aw rounds a figure and escapes the tilde in front of it.
const CREDITS = /^(?:⌖ )?\\?~?(\d+(?:\.\d+)?) AIC$/;

/** @param {string} text @returns {string | null} the id of the run the text links, null for none */
function runIdOf(text) {
  return RUN_ID.exec(text)?.[1] ?? null;
}

// A figure that cannot be read makes the whole line unread: a sum of the others would state a
// cost the run did not have.
/** @param {string} line @returns {number | null} the AI credits the line names, null for none */
function creditsOfLine(line) {
  const parts = line.split(USAGE_SEPARATOR).map((part) => part.trim());
  const figures = parts.filter((part) => part.endsWith(CREDITS_UNIT));
  const credits = figures.map((figure) => CREDITS.exec(figure)?.[1]);
  if (credits.length === 0 || credits.includes(undefined)) {
    return null;
  }
  return credits.reduce((sum, figure) => sum + Number(figure), 0);
}

/** @param {string} comment @returns {number | null} the AI credits of its run, null for none */
function creditsOf(comment) {
  const perLine = comment.split(/\r?\n/).map(creditsOfLine);
  return perLine.find((credits) => credits !== null) ?? null;
}

/** @param {(number | null)[]} creditsOfRuns per run its AI credits, null where none is stated */
function sentenceOf(creditsOfRuns) {
  const runs = creditsOfRuns.length;
  if (runs === 0) {
    return '';
  }
  const times = runs === 1 ? 'once' : `${runs} times`;
  const ran = `Before this description was written, the factory ran ${times} on the issue`;
  const stated = creditsOfRuns.filter((credits) => credits !== null);
  if (stated.length === 0) {
    return `${ran}.`;
  }
  const sum = Math.round(stated.reduce((total, credits) => total + credits, 0));
  const cost = `about ${sum.toLocaleString('en-US')} AI credits`;
  if (stated.length === runs) {
    return `${ran}, for ${cost}.`;
  }
  const statedRuns = `The comments on the issue state the cost of ${stated.length} of these runs`;
  return `${ran}. ${statedRuns}: ${cost}.`;
}

/**
 * @param {string[]} comments what the Actions bot commented on the issue
 * @param {string} runUrl the address of the run that asks; what it commented itself does not count
 * @returns {string} one sentence of numbers and fixed words, empty when no comment links an
 *   earlier run
 */
export function costOfEarlierRuns(comments, runUrl) {
  const thisRun = runIdOf(runUrl);
  // A run has several comments, and more than one can name its usage: the first figure counts.
  const creditsByRun = new Map();
  for (const comment of comments) {
    const run = runIdOf(comment);
    if (run !== null && run !== thisRun) {
      creditsByRun.set(run, creditsByRun.get(run) ?? creditsOf(comment));
    }
  }
  return sentenceOf([...creditsByRun.values()]);
}
