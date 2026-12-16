# Task 30 — Show the decisions and the open questions in the comment of a plan run

### Task

The comment at the end of a plan run lists, below the tasks, the decisions the plan records and its open questions with their proposals, read from the two blocks the kit's `plan-run` writes above the first task, and it closes with how to answer a question when one is open.

### Status

DONE

Instructions 1 to 5 of the block are done: the comment, the text of a plan as code, the bounds, the closing words, the tests and the two documents. Instruction 6, the live check on the fork, is pending: it needs this commit on `origin/master`, and it adds its row to `results.md`. No independent review has been performed.

### Files Modified

- `.github/factory/plan-blocks.mjs` (new) — reads `## Decisions` and `## Open questions` above the first task of a plan: `planBlocks(planText, repoUrl)` returns the decisions that hold, each with the link to its comment built for the repository of the run, and the questions, each split into question and proposal
- `.github/factory/run-comments.mjs` (modified) — `planReadyText` appends the two blocks below the list of tasks and picks the closing words; `titleSpan` became `codeSpan(text, maxLength)`; `firstLines` bounds the tasks and the entries alike; new are `decisionLine`, `questionLine`, `blockLines`, the two closing sentences as constants and the bounds `MAX_LISTED_ENTRIES` and `MAX_ENTRY_LENGTH`
- `.github/factory/transition-run.mjs` (modified) — `EndedRun` has `repoUrl`, set in `endedRunOf` from `GITHUB_SERVER_URL` and `GITHUB_REPOSITORY`
- `.github/factory/transition-run.test.mjs` (modified) — the suite "comment of a plan run on a plan with decisions and open questions" with ten tests; `REPO_URL` and the default `repoUrl` of the helper `end`
- `.github/factory/labels.md` (modified) — "The plan run": the row of the table names the decisions and the open questions, and a new part says what the comment shows, what it leaves out, how plan text stands in it and where it is cut
- `.github/factory/README.md` (modified) — "Planning an issue": what the comment lists; "Parts": a row for `plan-blocks.mjs`
- `docs/improvements.md` (modified) — two new entries: the number of a task that no bound holds, and the split of `transition-run.test.mjs`
- `docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 30; the headings of the tasks; by search the one line of the block of Task 29 with the three forms of a link, which the block of Task 30 refers to, and the line of XC-16
- `docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md` in full; of `task-12.1-plan-run-stub-planner.md` the lines on the code span and on the bounds of the task list, by search
- `.github/factory/run-comments.mjs` in full; of `transitions.mjs` `parseTaskHeading` and `planProgress`; of `transition-run.mjs` `EndedRun`, `endRun`, `endedRunOf` and `main`; of `github-access.mjs` `createGitHubAccess` up to `readBotComments`; of `transition-run.test.mjs` the helpers and the suite "end step of a plan run"; the head of `run-costs.mjs`
- `.github/factory/labels.md`, "The plan run"; `.github/factory/README.md`, "Planning an issue" and "Parts"; `docs/improvements.md`, its last entries; of both workflow sources the lines with `sparse-checkout`
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `863a85a`: of `unattended/plan-run/SKILL.md` the inputs, "The two blocks" and "Comments read"

### Key Decisions

Decided by the user, in the briefing:

- **A module of its own, `plan-blocks.mjs`.** The Key Locations name `run-comments.mjs` alone. The form of the two blocks is the kit's and the wording of a comment is the factory's: two reasons to change. The alternative was to put the reading into `run-comments.mjs`.
- **A decision that a later one replaced has no line,** as in the description of a pull request since Task 29. The comment shows what holds.
- **The bounds: 20 entries per block and 400 characters per text,** a question and its proposal cut apart, so that a long question does not cost its proposal. PD-01 of issue 65 has about 290 characters; a lower bound would cut real entries. A block lists its first entries and then `… and N more`, as the tasks do.
- **The tests stay in `transition-run.test.mjs`,** as the quick functional check of the block names it. The file grew to 1059 lines; its split is an entry of the register.
- **The live check runs on issue 65 after a new comment that leaves a question on behavior open,** after wrap-up, commit and push. Its plan holds three decisions with links, so one run shows both blocks.

Made while building:

- **The digits of an ID and of a link are counted:** up to 6 for `PD-` and `OQ-`, up to 20 for the two numbers of a link. Without that a long number would have passed every other bound.
- **Only the part of the plan above the first task heading is read,** and of it the first section with each heading. The kit puts the blocks there. An example of a block inside a task is no block of the plan.
- **The link is built from what a pattern admits:** `issues` or `pull`, a number, one of three anchors, a number, behind the address of the repository of the run. A link that does not fit, or that names another repository, stays text of the entry inside its code span; it is not dropped, so the reader still sees where the decision came from.
- **`pull/<n>#issuecomment-<id>` is admitted** next to the three forms of the block of Task 29. That GitHub links a comment of the conversation of a pull request this way is an assumption of the session; no run of this task reads such a comment.
- **`From:` leaves the text only when its link became a link of the comment.** `Tasks:`, `Answers OQ-<NN>.` and the date stay in the text as the plan has them.
- **A question is split at its first ` Proposal:`,** and a decision at its last ` From: `, with `indexOf` and `lastIndexOf`: a line of a plan has no bound on its length, and a search of a fixed string stays linear on it.
- **A question without a proposal is listed alone,** and an entry without text behind its ID is left out.
- **The ID stands outside the code span.** The pattern admits `PD-` or `OQ-` and digits, so it is no text of the plan.
- **`repoUrl` is set in `endedRunOf`,** not by a method of the access to GitHub: the access adds no fact to it, unlike the path of the plan.
- **`firstLines` serves the tasks and the entries.** The comment of a plan with tasks alone is the same bytes as before, which the tests of Task 12.1 show.
- **The comment of a plan without a task is unchanged.** The block places the entries below the list of tasks, and that comment has none.
- **The closing words name "a comment on this issue".** A plan run reads the comments of the issue and none of the pull request until Task 32.
- **No committed probe.** The entries of issue 65, as the log of Task 29 quotes them, were rendered once through `endComment` with `node -e`; Test Evidence holds the result.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

### Review Focus

- **Behavior claims:**
  - A plan with entries in `## Decisions` or `## Open questions` gets them in the comment at the end of its plan run, below the tasks: a decision with a link to its comment, a question with its proposal on a line of its own.
  - With an open question the comment ends with "Answer a question in a comment on this issue and apply `factory:plan`, or apply `factory:implement` to accept the proposals and start the open tasks."; without one it ends as before.
  - A plan without the blocks, or with `none` in both, gets the comment of before this task, byte for byte.
- **Plan deviations:**
  - Key Locations, `run-comments.mjs` → also the new `plan-blocks.mjs` and `transition-run.mjs` → the reading of the kit's form is a responsibility of its own, and the script needs the address of the repository to build a link; user.
  - Instruction 2, "the link … is built by the script from the id" → built from the page, the number, the anchor and the id that the pattern admits → the id alone does not say on which page the comment stands.
  - Instruction 5, `labels.md` → also `README.md`, "Planning an issue" and "Parts" → both said what the comment lists and which scripts exist.
  - Instruction 6, the live check → not run yet → it needs the commit on `origin/master`; user.
  - Accepted size: 7 files → 7 and this log, `results.md` among them only after the live check; `docs/improvements.md` came with the wrap-up.
- **Assumptions / choices:**
  - GitHub gives a comment of the conversation of a pull request the link `…/pull/<n>#issuecomment-<id>`. Not checked.
  - A long sentence reads well as a code span in a comment on GitHub, and the line `Proposal:` stands below its question. Not seen: no run has written the comment.
  - `GITHUB_REPOSITORY` and the address in a link of a plan have the same letters in the same case. A difference costs the link and keeps the text.
- **Scope notes:**
  - `docs/improvements.md` has two new entries.
  - `taskLine` and the cut of the task list were rewritten onto `codeSpan` and `firstLines`; their output did not change.
  - The number of a task in the comment has no bound on its digits. That predates the task and is an entry of the register, so T30-AC-02 holds for every text of a plan but this one.
- **Read next:**
  - `.github/factory/plan-blocks.mjs`, `commentUrlOf` and `COMMENT_PATH` — the one place where text of a plan becomes a link in a comment posted with the token of the job.
  - `.github/factory/run-comments.mjs`, `codeSpan` and `decisionLine` — what stands inside and what outside a code span.
  - `.github/factory/transition-run.test.mjs`, the test "T30-AC-02: a decision links its comment when that is one of the repository" — the links that must not become one.

### Test Evidence

All on 2026-12-16, in the session sandbox, on the final state of the code.

- `node --test .github/factory/*.test.mjs` → `tests 181`, `pass 181`, `fail 0`; before the task 171.
- `node --test .github/factory/transition-run.test.mjs` → `tests 77`, `pass 77`, `fail 0`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the four changed scripts: none, by `awk 'length > 100'`. Prettier is not installed in the working copy, so the files are formatted by hand after `.prettierrc`.
- Both workflow sources check out `.github/factory` as a whole (`sparse-checkout: .github/factory`), so the end job has the new module without a change of a workflow or a lock file.

An earlier run of the new tests failed in one of them: the test of the bounds asked for a comment below 32,768 characters, a figure of the session, and the comment of its plan has 34,255. The test now asks for less than 65,536, the limit of GitHub. Its plan has 53 tasks with titles of 200 characters, 23 decisions of 3,000 characters with a link of two numbers of 20 digits, and 23 questions with 3,000 characters each for question and proposal.

A probe, gone: `node --input-type=module -e` with `endComment` on a plan built from the entries PD-01, PD-02 and OQ-01 of issue 65 as the log of Task 29 quotes them, with a section `## Comments read` behind the tasks. It printed the two tasks, "Decisions the plan records:" with both decisions and their link `…/issues/65#issuecomment-7780897349`, the backticks of `87/100` as apostrophes, "Open questions, each with the proposal its tasks are written on:" with OQ-01 and its proposal, and the closing words of an open question. The command wrote no file.

Not tested: everything on GitHub. No plan run has written the comment; how GitHub renders a long code span and the line `Proposal:` was not seen; no decision of a real plan names a review or a comment on a line.

### Acceptance Coverage

- **T30-AC-01** — passed: `transition-run.test.mjs`, "T30-AC-01: below the tasks it lists the decisions and the questions with proposals", the whole comment compared. On GitHub: pending, the live check.
- **T30-AC-02** — partial: three tests with the ID are green, on text with a mention, a link and markup, on the links that become one and those that do not, and on the cut of an entry, of a block and the length of the whole comment. The gap: the number of a task heading has no bound on its digits, which predates this task and is in the register.
- **T30-AC-03** — passed: "T30-AC-03: with an open question it says how to answer and what accepts it" and "T30-AC-03: without an open question it ends as a comment without the blocks".
- **T30-AC-04** — passed: "T30-AC-04: blocks without an entry leave the comment as for a plan without them", and the tests of Task 12.1 on a plan without the blocks pass unchanged.
- **XC-16** (contribution) — the end step reads the plan it already has and no comment; the task adds no read. A link to a comment is built from the plan, and its text is never fetched.

### Open Issues

- The live check on the fork and its row in `results.md` (→ this task, after the commit and the push)
- Whether GitHub links a comment of the conversation of a pull request as `…/pull/<n>#issuecomment-<id>` (→ Task 32, the first run that reads such a comment)
- The closing words name "a comment on this issue" (→ Task 32, when a plan run reads the comments of the pull request as well)
- Promoted: the number of a task in a comment has no bound on its digits (→ improvements register)
- Promoted: `transition-run.test.mjs` has 1059 lines and several behaviors (→ improvements register)

### Context for Next Task

What a later task builds on:

- `planBlocks(planText, repoUrl)` of `plan-blocks.mjs` returns `{ decisions, questions }`. A decision is `{ id, text, commentUrl }`, with `commentUrl` null when the entry names no comment of the repository; a question is `{ id, question, proposal }`, with an empty `proposal` when the entry has none. Replaced decisions are left out. It reads above the first `## Task` heading only, so it does not see `## Comments read`: whoever counts unread comments needs a read of its own.
- `EndedRun` has `repoUrl`, as `https://github.com/<owner>/<name>` without a slash at its end. The helper `end` of `transition-run.test.mjs` sets it to `REPO_URL`.
- The comment of a plan run, in this order: the tasks, "Decisions the plan records:", "Open questions, each with the proposal its tasks are written on:", then one paragraph with the link to the plan and the closing words. A block without an entry is left out with its heading.
- `codeSpan(text, maxLength)` of `run-comments.mjs` is how text of a work branch enters a comment of the factory; `firstLines(lines, max)` cuts a list and names how many follow.
- A link in a comment is admitted by `COMMENT_PATH`: `issues` or `pull`, a number, `issuecomment-`, `pullrequestreview-` or `discussion_r`, a number.

State:

- The change is in the working tree and not committed. `origin/master` is at `387eefd`.
- Issue 65 carries `factory-status:your-turn`; its plan on `factory/fq-65` has two open tasks, three decisions and no open question. The comment proposed for the live check: "Some issues already have a title longer than 100 characters. Opening such an issue must not lose the title; I have not decided what the detail view shows for it."
- A plan run may settle such a question without an entry of `## Open questions`: the second and the third run of Task 29 did. The live check then shows the decisions and no question.

Gotchas:

- Prettier is not installed in the working copy; `npx` asks the registry, which the session sandbox refuses.
- The tests of the comment go through `endRun`; `endComment` of `run-comments.mjs` can be called alone with a decision, a run and the facts, as the probe did.

### Git State

`git diff --stat`:

```
 .github/factory/README.md               |   3 +-
 .github/factory/labels.md               |   9 +-
 .github/factory/run-comments.mjs        |  78 ++++++++++---
 .github/factory/transition-run.mjs      |   2 +
 .github/factory/transition-run.test.mjs | 187 ++++++++++++++++++++++++++++++++
 docs/improvements.md                    |   2 +
 6 files changed, 265 insertions(+), 16 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M docs/improvements.md
?? .github/factory/plan-blocks.mjs
?? docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md
```

HEAD is `387eefd`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 839d5ca5-1318-479f-834d-c607b508d954 (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/839d5ca5-1318-479f-834d-c607b508d954.jsonl
