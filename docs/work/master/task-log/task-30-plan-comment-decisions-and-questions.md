# Task 30 — Show the decisions and the open questions in the comment of a plan run

### Task

The comment at the end of a plan run lists, below the tasks, the decisions the plan records and its open questions with their proposals, read from the two blocks the kit's `plan-run` writes above the first task, and it closes with how to answer a question when one is open.

### Status

DONE

All six instructions of the block are done. The comment, the text of a plan as code, the bounds, the closing words, the tests and the two documents landed as `7a2ff96`, which was pushed on the user's go-ahead.

On that commit the live check ran on the fork on 2026-12-16: a fourth plan run on issue 65, after a comment of the owner that leaves a question on behavior open. The plan got the question OQ-02 with a proposal. The comment at the end of the run lists the two tasks, the three decisions with links to their comments and the question with its proposal, and it closes with the two ways on.

Not shown by a run: a block with more than 20 entries, an entry above 400 characters, a decision that a later one replaced, a decision that names a review or a comment on a line, and a link to another repository. The row of `results.md` and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

### Files Modified

- `.github/factory/plan-blocks.mjs` (new) — reads `## Decisions` and `## Open questions` above the first task of a plan: `planBlocks(planText, repoUrl)` returns the decisions that hold, each with the link to its comment built for the repository of the run, and the questions, each split into question and proposal
- `.github/factory/run-comments.mjs` (modified) — `planReadyText` appends the two blocks below the list of tasks and picks the closing words; `titleSpan` became `codeSpan(text, maxLength)`; `firstLines` bounds the tasks and the entries alike; new are `decisionLine`, `questionLine`, `blockLines`, the two closing sentences as constants and the bounds `MAX_LISTED_ENTRIES` and `MAX_ENTRY_LENGTH`
- `.github/factory/transition-run.mjs` (modified) — `EndedRun` has `repoUrl`, set in `endedRunOf` from `GITHUB_SERVER_URL` and `GITHUB_REPOSITORY`
- `.github/factory/transition-run.test.mjs` (modified) — the suite "comment of a plan run on a plan with decisions and open questions" with ten tests; `REPO_URL` and the default `repoUrl` of the helper `end`
- `.github/factory/labels.md` (modified) — "The plan run": the row of the table names the decisions and the open questions, and a new part says what the comment shows, what it leaves out, how plan text stands in it and where it is cut
- `.github/factory/README.md` (modified) — "Planning an issue": what the comment lists; "Parts": a row for `plan-blocks.mjs`
- `docs/improvements.md` (modified) — two new entries: the number of a task that no bound holds, and the split of `transition-run.test.mjs`
- `.github/factory/results.md` (modified) — a section of the fourth slice with the plan run of the live check
- `docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 30; the headings of the tasks; by search the one line of the block of Task 29 with the three forms of a link, which the block of Task 30 refers to, and the line of XC-16
- `docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md` in full; of `task-12.1-plan-run-stub-planner.md` the lines on the code span and on the bounds of the task list, by search
- `.github/factory/run-comments.mjs` in full; of `transitions.mjs` `parseTaskHeading` and `planProgress`; of `transition-run.mjs` `EndedRun`, `endRun`, `endedRunOf` and `main`; of `github-access.mjs` `createGitHubAccess` up to `readBotComments`; of `transition-run.test.mjs` the helpers and the suite "end step of a plan run"; the head of `run-costs.mjs`
- `.github/factory/labels.md`, "The plan run"; `.github/factory/README.md`, "Planning an issue" and "Parts"; `docs/improvements.md`, its last entries; of both workflow sources the lines with `sparse-checkout`
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `863a85a`: of `unattended/plan-run/SKILL.md` the inputs, "The two blocks" and "Comments read"

- `.github/factory/live-check.sh` — its head; of `.github/factory/results.md` "How to read a row" and the section on the plan runs of issue 65
- On the fork, for the live check, through the API without a login: the comments of issue 65, the comment at the end of the run as HTML, the run, the commit `0cd3af0` with its patch of the plan, and `docs/work/fq-65/plan.md` on `factory/fq-65`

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

— session 2026-12-16, after the commit `7a2ff96`

Decided by the user:

- **The commit, the push, the comment of the live check and `factory:plan` with one go-ahead.** The session showed the commit plan and the steps of the live check together, and the user confirmed them together.
- **The session posts the comment under the login of the user,** as in Task 29. Its text was proposed in the report of the implementation.

Made while recording:

- **The credits of the run are the rounded figure of the footer, `~27`.** `results.md` admits it. The exact figure stands in `agent_usage.json`, which `gh aw audit` fetches with a login; this task changed nothing an agent reads, so the session log of the run was not fetched either.
- **How the comment renders was read as HTML,** through the API with the media type `application/vnd.github.html+json`. It says which links and mentions GitHub formed and where a line breaks. No browser showed the page.
- **The run gets a section of its own in `results.md`,** behind the three plan runs of Task 29: its source is this log, and its credits are read another way.
- **Issue 65 stays open with one open question.** The entry of the register on what stays on the fork names it already.
- **The record is a commit of its own,** as for Tasks 27 to 29; it waits for the user's confirmation.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - A plan with entries in `## Decisions` or `## Open questions` gets them in the comment at the end of its plan run, below the tasks: a decision with a link to its comment, a question with its proposal on a line of its own.
  - With an open question the comment ends with "Answer a question in a comment on this issue and apply `factory:plan`, or apply `factory:implement` to accept the proposals and start the open tasks."; without one it ends as before.
  - A plan without the blocks, or with `none` in both, gets the comment of before this task, byte for byte.
- **Plan deviations:**
  - Key Locations, `run-comments.mjs` → also the new `plan-blocks.mjs` and `transition-run.mjs` → the reading of the kit's form is a responsibility of its own, and the script needs the address of the repository to build a link; user.
  - Instruction 2, "the link … is built by the script from the id" → built from the page, the number, the anchor and the id that the pattern admits → the id alone does not say on which page the comment stands.
  - Instruction 5, `labels.md` → also `README.md`, "Planning an issue" and "Parts" → both said what the comment lists and which scripts exist.
  - Instruction 6, "The user answers in a comment" of the check of Task 29, which this check repeats → the session posted the comment under the login of the user → user.
  - Accepted size: 7 files → 8 and this log; `docs/improvements.md` came with the wrap-up.
- **Assumptions / choices:**
  - GitHub gives a comment of the conversation of a pull request the link `…/pull/<n>#issuecomment-<id>`. Not checked.
  - A long sentence reads well as a code span in a comment on GitHub. The HTML of the comment of the live check has the spans and the line break in front of `Proposal:`; no browser showed the page.
  - `GITHUB_REPOSITORY` and the address in a link of a plan have the same letters in the same case. A difference costs the link and keeps the text.
- **Scope notes:**
  - `docs/improvements.md` has two new entries.
  - `taskLine` and the cut of the task list were rewritten onto `codeSpan` and `firstLines`; their output did not change.
  - The number of a task in the comment has no bound on its digits. That predates the task and is an entry of the register, so T30-AC-02 holds for every text of a plan but this one.
  - State outside the repository changed: issue 65 has one more comment under the name of the user and two more of the factory, `factory/fq-65` a fourth commit, and one run with its logs and artifacts cost about 27 AI credits for the agent and about 2 for the detection.
  - The push published `7a2ff96` alone; `origin/master` was at `387eefd` before it.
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

— session 2026-12-16, after the commit `7a2ff96`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the comment and the watch ran outside the session sandbox, the reads through the API inside it.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `65 plan` | [49896667731](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49896667731) | `issues` | plan, `later` | 6.3 min | ~27 | `factory-status:your-turn` |

"Duration" is the time from the creation of the run to its last update, 20:25:28 to 20:31:45. The credits are the footer of the comment: `copilot · auto (Claude Sonnet 5.5) · \~27 AIC · ⌖ \~2 AIC · ⊞ 5.2K`. All eight jobs succeeded. The run has the head `7a2ff96`.

- The push: `387eefd..7a2ff96  master -> master`. Inside the sandbox it ended with "Permission denied (publickey)".
- The comment of the owner, written with `gh issue comment`: D, [7784638693](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7784638693), 20:25:13: "Some issues already have a title longer than 100 characters. Opening such an issue must not lose the title; I have not decided what the detail view shows for it."
- `live-check.sh lutzleonhardt/jira-clone-angular 65 plan` → exit 0. The labels: `factory:plan` applied at 20:25:23, `factory-status:running` at 20:26:56, `factory-status:your-turn` at 20:31:18.
- The plan after the run, commit `0cd3af0` on `factory/fq-65`, five lines added and two removed: `## Open questions` holds "- **OQ-02** — What does the detail view show for an existing issue whose title is already longer than 100 characters? Proposal: it shows the full title unchanged, with the error and the red counter below the field, and does not save on blur until the title is 100 characters or fewer. Tasks: 2." in place of `none`; Task 2 has one more instruction, a changed line on its tests and the criterion T2-AC-06; `## Comments read` has the line of D with `OQ-02, Task 2`. `## Decisions` is unchanged with PD-01 to PD-03.

The comment at the end of the run, [7784818337](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7784818337), 20:31:17, as the API returns its text:

```
The plan of this issue has 2 tasks:

- Task 1: `Limit the title in the new-issue dialog`
- Task 2: `Limit the title in the issue detail view`

Decisions the plan records:

- PD-01: `2026-12-16 — A title longer than 100 characters is never cut silently: the field accepts the text and shows an error below it while the title is longer than 100 characters; the new-issue dialog cannot be submitted and the detail view does not save until the title fits. Tasks: 1, 2. Answers OQ-01.` ([comment](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349))
- PD-02: `2026-12-16 — Below the title field, in the dialog and in the detail view, a counter such as '87/100' shows once the title has 80 characters or more. Tasks: 1, 2.` ([comment](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349))
- PD-03: `2026-12-16 — The counter turns red once the title is longer than 100 characters, in the dialog and in the detail view; up to 100 it keeps its normal color. Tasks: 1, 2.` ([comment](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793))

Open questions, each with the proposal its tasks are written on:

- OQ-02: `What does the detail view show for an existing issue whose title is already longer than 100 characters?`
  Proposal: `it shows the full title unchanged, with the error and the red counter below the field, and does not save on blur until the title is 100 characters or fewer. Tasks: 2.`

Read [the plan](https://github.com/lutzleonhardt/jira-clone-angular/blob/factory/fq-65/docs/work/fq-65/plan.md) in pull request #66. Answer a question in a comment on this issue and apply `factory:plan`, or apply `factory:implement` to accept the proposals and start the open tasks.

Usage: copilot · auto (Claude Sonnet 5.5) · \~27 AIC · ⌖ \~2 AIC · ⊞ 5.2K
Run: [Factory plan #55](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49896667731)
```

What the criteria rest on:

- **The entries.** The text of each decision and of the question equals its line of the plan on `factory/fq-65` without the ID and without `From:` and its link; the backticks of `87/100` are apostrophes. The three links equal the links of the plan character for character: comment A twice, comment C once.
- **The HTML of the comment,** read with the media type `application/vnd.github.html+json`: six links, which are the three with the text `comment`, the plan, `#66`, which GitHub forms from the words "pull request #66" as before this task, and the run. No element of the class `user-mention` or `team-mention`. Nine code spans: two titles, three decisions, the question, its proposal and the two commands of the closing words. Two line breaks: one in front of `Proposal:` inside the item of OQ-02, one between the usage and the link to the run.
- **The closing words** are those of an open question. The comments at the end of the three runs of Task 29 on the same issue, which the code before this task wrote, end with "Apply `factory:implement` to approve the plan and start its open tasks.", the first of them on a plan with an open question.
- **The plan run** wrote the question with a proposal and Task 2 on the proposal, as `plan-run` asks, and named the comment under `## Comments read`.

On the final state of the tree, which differs from `7a2ff96` in `results.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 181`, `pass 181`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the watch, the text of comment D, the comments of the issue, the plan after the run, the patch of its commit and the HTML of the end comment lie in the scratchpad of the session under `t30/`, outside the repository.

Not tested, after the live check: a block with more than 20 entries; an entry above 400 characters; a replaced decision; a decision that names a review, a comment on a line or a comment of another repository; an entry with a mention or a link in its text; a plan with decisions and no open question on this commit; the page in a browser.

### Acceptance Coverage

- **T30-AC-01** — passed: `transition-run.test.mjs`, "T30-AC-01: below the tasks it lists the decisions and the questions with proposals", the whole comment compared. Verified live: the comment of run 49896667731 on issue 65 lists PD-01 to PD-03 and OQ-02 with its proposal below the two tasks.
- **T30-AC-02** — partial: three tests with the ID are green, on text with a mention, a link and markup, on the links that become one and those that do not, and on the cut of an entry, of a block and the length of the whole comment. Verified live: the HTML of the comment has no mention and no link but the three to comments of the fork, the plan, the pull request and the run. The gap: the number of a task heading has no bound on its digits, which predates this task and is in the register.
- **T30-AC-03** — passed: "T30-AC-03: with an open question it says how to answer and what accepts it" and "T30-AC-03: without an open question it ends as a comment without the blocks". Verified live for the open question.
- **T30-AC-04** — passed: "T30-AC-04: blocks without an entry leave the comment as for a plan without them", and the tests of Task 12.1 on a plan without the blocks pass unchanged.
- **XC-16** (contribution) — the end step reads the plan it already has and no comment; the task adds no read. A link to a comment is built from the plan, and its text is never fetched.

### Open Issues

- Whether GitHub links a comment of the conversation of a pull request as `…/pull/<n>#issuecomment-<id>` (→ Task 32, the first run that reads such a comment)
- The closing words name "a comment on this issue" (→ Task 32, when a plan run reads the comments of the pull request as well)
- Promoted: the number of a task in a comment has no bound on its digits (→ improvements register)
- Promoted: `transition-run.test.mjs` has 1059 lines and several behaviors (→ improvements register)

Closed by the live check: the check itself, its row in `results.md`, and how GitHub renders the comment, as far as its HTML says it.

### Context for Next Task

What a later task builds on:

- `planBlocks(planText, repoUrl)` of `plan-blocks.mjs` returns `{ decisions, questions }`. A decision is `{ id, text, commentUrl }`, with `commentUrl` null when the entry names no comment of the repository; a question is `{ id, question, proposal }`, with an empty `proposal` when the entry has none. Replaced decisions are left out. It reads above the first `## Task` heading only, so it does not see `## Comments read`: whoever counts unread comments needs a read of its own.
- `EndedRun` has `repoUrl`, as `https://github.com/<owner>/<name>` without a slash at its end. The helper `end` of `transition-run.test.mjs` sets it to `REPO_URL`.
- The comment of a plan run, in this order: the tasks, "Decisions the plan records:", "Open questions, each with the proposal its tasks are written on:", then one paragraph with the link to the plan and the closing words. A block without an entry is left out with its heading.
- `codeSpan(text, maxLength)` of `run-comments.mjs` is how text of a work branch enters a comment of the factory; `firstLines(lines, max)` cuts a list and names how many follow.
- A link in a comment is admitted by `COMMENT_PATH`: `issues` or `pull`, a number, `issuecomment-`, `pullrequestreview-` or `discussion_r`, a number.

State:

- `origin/master` is at `7a2ff96`; the record of the live check is local and not committed.
- Issue 65 carries `factory-status:your-turn`. Its draft pull request 66 holds the plan in four commits on `factory/fq-65`, head `0cd3af0`: two open tasks, three decisions, the open question OQ-02 and four comments read.
- A check that needs an answered question can answer OQ-02 in a comment on issue 65 and apply `factory:plan`; `factory:implement` there accepts the proposal and starts two task runs and a closing run.
- A plan run with a comment that leaves a question open took 6.3 minutes and about 27 AI credits, and about 2 for the detection.

Gotchas:

- Prettier is not installed in the working copy; `npx` asks the registry, which the session sandbox refuses.
- The tests of the comment go through `endRun`; `endComment` of `run-comments.mjs` can be called alone with a decision, a run and the facts, as the probe did.
- `gh api repos/<repo>/issues/comments/<id> -H 'Accept: application/vnd.github.html+json' --jq .body_html` returns a comment as GitHub renders it, without a login on a public repository.
- `git push` and `gh` with a login need a command outside the session sandbox; `gh api` on a public repository works inside it when the host is named for the command.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |  10 ++
 ...task-30-plan-comment-decisions-and-questions.md | 128 ++++++++++++++++-----
 2 files changed, 111 insertions(+), 27 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md
```

HEAD is `7a2ff96`, level with `origin/master`. Nothing is staged. The numbers of the log in the first block are those before this section was rewritten. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 839d5ca5-1318-479f-834d-c607b508d954 (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/839d5ca5-1318-479f-834d-c607b508d954.jsonl
