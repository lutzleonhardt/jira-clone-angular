// Test of the count of unread comments: whose comment counts, when a plan names one, and what of
// a pull request is a comment to read. Needs no network and no gh.
// Usage: node --test .github/factory/unread-comments.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { countUnread, inputComments } from './unread-comments.mjs';

const ISSUE = 'https://github.com/owner/repo/issues/7';
const PULL = 'https://github.com/owner/repo/pull/11';

function commentOf(id, author = {}) {
  return {
    url: `${ISSUE}#issuecomment-${id}`,
    association: 'OWNER',
    userType: 'User',
    login: 'octocat',
    ...author
  };
}

// A plan as a plan run leaves it: a decision names its comment, and the last section names every
// comment a run read.
const PLAN_TEXT = [
  '# Plan',
  '',
  '## Decisions',
  '',
  `- **PD-01** — 2026-12-16 — The counter turns red. Tasks: 1. From: ${ISSUE}#issuecomment-101`,
  '',
  '## Task 1: Add the counter',
  '',
  '## Comments read',
  '',
  `- ${ISSUE}#issuecomment-101 — 2026-12-16 — PD-01, Task 1`,
  `- ${ISSUE}#issuecomment-102 — 2026-12-16 — no change: approves the cut`,
  ''
].join('\n');

describe('whose comment counts', () => {
  test('T31-AC-05: the owner, a member and a collaborator count', () => {
    for (const association of ['OWNER', 'MEMBER', 'COLLABORATOR']) {
      assert.equal(countUnread([commentOf(201, { association })], PLAN_TEXT), 1, association);
    }
  });

  test('T31-AC-05: an author without a role of their own in the repository does not count', () => {
    const others = ['CONTRIBUTOR', 'FIRST_TIME_CONTRIBUTOR', 'FIRST_TIMER', 'MANNEQUIN', 'NONE'];
    for (const association of [...others, 'owner', '', null, undefined]) {
      assert.equal(countUnread([commentOf(201, { association })], PLAN_TEXT), 0, association);
    }
  });

  test('T31-AC-05: a bot does not count, told by the type of its account or by its login', () => {
    const bots = [
      { userType: 'Bot', login: 'github-actions[bot]', association: 'NONE' },
      { userType: 'Bot', login: 'dependabot[bot]', association: 'COLLABORATOR' },
      { userType: 'Bot', login: 'copilot', association: 'MEMBER' },
      { userType: 'User', login: 'renamed[bot]', association: 'OWNER' }
    ];
    for (const bot of bots) {
      assert.equal(countUnread([commentOf(201, bot)], PLAN_TEXT), 0, JSON.stringify(bot));
    }
  });

  test('an author without an account that can be read counts by the association alone', () => {
    const gone = { userType: null, login: null };
    assert.equal(countUnread([commentOf(201, gone)], PLAN_TEXT), 1);
    assert.equal(countUnread([commentOf(201, { ...gone, association: 'NONE' })], PLAN_TEXT), 0);
  });
});

describe('when a plan names a comment', () => {
  test('XC-18: a comment whose link stands in the plan counts as read', () => {
    assert.equal(countUnread([commentOf(101), commentOf(102)], PLAN_TEXT), 0);
  });

  test('T31-AC-01: every comment the plan does not name is counted', () => {
    const comments = [commentOf(101), commentOf(103), commentOf(102), commentOf(104)];
    assert.equal(countUnread(comments, PLAN_TEXT), 2);
  });

  test('the link is named as a whole word, as grep -wF finds it', () => {
    // The plan names the comments 101 and 102: neither names 10, 1012 or a link behind a word.
    assert.equal(countUnread([commentOf(10)], PLAN_TEXT), 1);
    assert.equal(countUnread([commentOf(1012)], PLAN_TEXT), 1);
    const glued = `see${ISSUE}#issuecomment-301 and ${ISSUE}#issuecomment-302_old`;
    assert.equal(countUnread([commentOf(301), commentOf(302)], glued), 2);
  });

  test('a link is named wherever it stands, also next to punctuation', () => {
    const forms = [
      `${ISSUE}#issuecomment-301`,
      `(${ISSUE}#issuecomment-301)`,
      `From: ${ISSUE}#issuecomment-301.`,
      `[comment](${ISSUE}#issuecomment-301)\r\n`,
      `${ISSUE}#issuecomment-3010, then ${ISSUE}#issuecomment-301`
    ];
    for (const planText of forms) {
      assert.equal(countUnread([commentOf(301)], planText), 0, planText);
    }
  });

  test('a comment of another issue with the same number is not the one the plan names', () => {
    const other = { url: 'https://github.com/owner/repo/issues/8#issuecomment-101' };
    assert.equal(countUnread([commentOf(101, other)], PLAN_TEXT), 1);
  });

  test('without a plan, and in a plan that names no comment, every comment is unread', () => {
    const comments = [commentOf(101), commentOf(102)];
    assert.equal(countUnread(comments, null), 2);
    assert.equal(countUnread(comments, ''), 2);
    assert.equal(countUnread(comments, '# Plan\n\n## Task 1: Add the counter\n'), 2);
  });

  test('an issue without a comment has none unread', () => {
    assert.equal(countUnread([], PLAN_TEXT), 0);
    assert.equal(countUnread([], null), 0);
  });
});

describe('what of a pull request is a comment to read', () => {
  const inConversation = (id, author) =>
    commentOf(id, { url: `${PULL}#issuecomment-${id}`, ...author });
  const reviewOf = (id, review) => ({
    ...commentOf(id, { url: `${PULL}#pullrequestreview-${id}` }),
    submitted: true,
    hasText: true,
    ...review
  });
  const onLine = (id, author) => commentOf(id, { url: `${PULL}#discussion_r${id}`, ...author });
  const pullRequestOf = (parts) => ({ conversation: [], reviews: [], threads: [], ...parts });
  const unreadOf = (issueComments, pullRequest, planText) =>
    countUnread(inputComments(issueComments, pullRequest), planText);

  // A review with a text and a comment on a line, a reply to it, and a comment in the
  // conversation, next to a comment of the issue that the plan names.
  const REVIEWED = pullRequestOf({
    conversation: [inConversation(501)],
    reviews: [reviewOf(601)],
    threads: [{ resolved: false, comments: [onLine(701), onLine(702)] }]
  });

  test('T32-AC-03: a comment of each of the three kinds counts, a reply as one of its own', () => {
    assert.equal(unreadOf([commentOf(101)], REVIEWED, PLAN_TEXT), 4);
    for (const part of ['conversation', 'reviews', 'threads']) {
      const one = pullRequestOf({ [part]: REVIEWED[part] });
      assert.ok(unreadOf([commentOf(101)], one, PLAN_TEXT) > 0, part);
    }
  });

  test('XC-18: what the plan names by its link counts as read, kind by kind', () => {
    const named = [
      `- ${PULL}#issuecomment-501 — 2026-12-16 — no change: thanks`,
      `- ${PULL}#pullrequestreview-601 — 2026-12-16 — PD-02, Task 2`,
      `- ${PULL}#discussion_r701 — 2026-12-16 — Task 2`
    ];
    assert.equal(unreadOf([commentOf(101)], REVIEWED, `${PLAN_TEXT}${named.join('\n')}\n`), 1);
    const reply = `- ${PULL}#discussion_r702 — 2026-12-16 — Task 2`;
    const all = `${PLAN_TEXT}${[...named, reply].join('\n')}\n`;
    assert.equal(unreadOf([commentOf(101)], REVIEWED, all), 0);
  });

  test('a review counts when it is submitted and has a text', () => {
    const reviews = [
      reviewOf(601, { hasText: false }),
      reviewOf(602, { submitted: false }),
      reviewOf(603, { submitted: false, hasText: false })
    ];
    assert.equal(unreadOf([], pullRequestOf({ reviews }), PLAN_TEXT), 0);
    assert.equal(unreadOf([], pullRequestOf({ reviews: [...reviews, reviewOf(604)] }), null), 1);
  });

  test('T32-AC-05: a resolved thread counts nothing, whoever wrote in it', () => {
    const threads = [
      { resolved: true, comments: [onLine(701), onLine(702)] },
      { resolved: false, comments: [onLine(703)] }
    ];
    assert.equal(unreadOf([], pullRequestOf({ threads }), PLAN_TEXT), 1);
    assert.equal(unreadOf([], pullRequestOf({ threads: [threads[0]] }), null), 0);
  });

  test('T32-AC-04: a comment of the factory on the pull request does not count', () => {
    const factory = { userType: 'Bot', login: 'github-actions[bot]', association: 'NONE' };
    const pushed = pullRequestOf({
      conversation: [inConversation(501, factory), inConversation(502, factory)],
      reviews: [reviewOf(601, factory)],
      threads: [{ resolved: false, comments: [onLine(701, factory)] }]
    });
    assert.equal(unreadOf([commentOf(101)], pushed, PLAN_TEXT), 0);
  });

  test('the rule on authors holds for every kind', () => {
    const stranger = { association: 'NONE' };
    const outside = pullRequestOf({
      conversation: [inConversation(501, stranger)],
      reviews: [reviewOf(601, stranger)],
      threads: [{ resolved: false, comments: [onLine(701, stranger), onLine(702)] }]
    });
    assert.equal(unreadOf([], outside, PLAN_TEXT), 1);
  });

  test('without a pull request the comments of the issue are the input', () => {
    const comments = [commentOf(101), commentOf(201)];
    assert.deepEqual(inputComments(comments, null), comments);
    assert.deepEqual(inputComments(comments, pullRequestOf({})), comments);
  });
});
