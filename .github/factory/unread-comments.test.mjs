// Test of the count of unread comments: whose comment counts, and when a plan names one. Needs
// no network and no gh.
// Usage: node --test .github/factory/unread-comments.test.mjs

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { countUnread } from './unread-comments.mjs';

const ISSUE = 'https://github.com/owner/repo/issues/7';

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
