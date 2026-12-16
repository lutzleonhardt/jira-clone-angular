// Counts the unread comments of an issue: those of a human with access to the repository whose
// link the plan on the work branch does not name. Pure functions: the access to GitHub reads who
// commented, without the text of a comment.
// Tested by: node --test .github/factory/unread-comments.test.mjs

/** @typedef {import('./github-access.mjs').AuthoredComment} AuthoredComment */

// What GitHub calls an author who has access to the repository by a role of their own.
const ASSOCIATIONS_WITH_ACCESS = ['OWNER', 'MEMBER', 'COLLABORATOR'];
const BOT_LOGIN_END = '[bot]';
const WORD_CHARACTER = /\w/;

// The agent of a plan run tells a bot by its login, the API also by the type of the account.
// Either one leaves a comment out, so the count holds no comment the agent drops.
/** @param {AuthoredComment} comment */
function isOfBot({ userType, login }) {
  return userType === 'Bot' || (typeof login === 'string' && login.endsWith(BOT_LOGIN_END));
}

/** @param {AuthoredComment} comment */
function isOfHumanWithAccess(comment) {
  return ASSOCIATIONS_WITH_ACCESS.includes(comment.association) && !isOfBot(comment);
}

// As `grep -wF`, the search a plan run sorts its comments by: the link stands in the plan as a
// whole word, so the link of comment 12 is not found inside the link of comment 123.
/** @param {string} planText @param {string} link */
function namesLink(planText, link) {
  for (let at = planText.indexOf(link); at !== -1; at = planText.indexOf(link, at + 1)) {
    const before = planText[at - 1] ?? '';
    const after = planText[at + link.length] ?? '';
    if (!WORD_CHARACTER.test(before) && !WORD_CHARACTER.test(after)) {
      return true;
    }
  }
  return false;
}

/**
 * @param {AuthoredComment[]} comments the comments of an issue
 * @param {string | null} planText the plan on the work branch, null for none
 * @returns {number} how many of them a plan run has still to read
 */
export function countUnread(comments, planText) {
  const plan = planText ?? '';
  return comments.filter(
    (comment) => isOfHumanWithAccess(comment) && !namesLink(plan, comment.url)
  ).length;
}
