# Task 31 — Let `factory:plan` change a plan whose tasks are all done

### Task

`factory:plan` on a pull request whose plan has no open task starts a plan run when a comment on the issue is unread and is rejected with a comment otherwise; the start job counts the unread comments without reading their text and hands the count to the end job, and a plan run that had none to read and made no commit ends where its plan stands and not as blocked.

### Status

DONE

Instructions 1 to 6 of the block are done: the count, the decision at the start, the end of a plan run that changed nothing, the tests and the two documents. Instruction 4 asks for no change. Nothing is committed yet.

Instruction 7, the live check on issue 55 with pull request 57, is pending: it needs this change on `origin/master`. The user ordered wrap-up, commit, push and live check together. Its rows of `results.md` and its record in this log follow after it. No independent review has been performed.

### Runtime model

A plan run from this task on. New against the model in the log of Task 29 are the list of the comments in the start job, the count, the rejection on a plan without an open task, the output that travels to the end job and the three ends without a new commit.

```mermaid
sequenceDiagram
  participant H as Human with write access
  participant G as GitHub, issue and pull request
  participant S as transition_start
  participant A as Agent, factory-plan then plan-run
  participant E as transition_end
  H->>G: comments on the issue, then applies factory:plan
  G->>S: run of factory-plan
  S->>G: reads labels, pull request, plan and commits
  S->>G: lists the comments of the issue, every page, link and author without text
  S->>S: unread is the count of comments of owner, member or collaborator, no bot, whose link the plan does not name
  alt plan without an open task, unread is 0
    S->>G: comment that says to write the change as a comment first, no label changes
    Note over A,E: no agent starts
  else every other station that starts a plan run
    S->>G: factory-status:running and the start comment
    S-->>E: outputs head and unread_comments, through env
    S->>A: kind plan, first or later
    A->>G: github issue_read through the gateway, which filters by author
    A->>G: one commit with the changed plan, or none and a comment with the reason
    E->>G: reads labels, pull request, plan and commits again
    alt the work branch has a new commit
      E->>G: factory-status:your-turn and the list of the tasks
    else no new commit, unread_comments was 0
      E->>G: your-turn with an open task, review without, and the comment that the run changed nothing
    else no new commit and unread_comments above 0 or unknown, or no pull request, or no plan
      E->>G: factory-status:blocked
    end
  end
```

The count decides which run starts and how a run without a new commit ends. It is taken once, before the agent, and the end job does not count again: after a run that read its comments the plan names them, so a second count would say nothing about what the run had to read. What the agent reads is decided by the gateway alone.

### Files Modified

- `.github/factory/unread-comments.mjs` (new) — `countUnread(comments, planText)`: counts the comments whose author is owner, member or collaborator and no bot and whose link the plan does not name as a whole word
- `.github/factory/unread-comments.test.mjs` (new) — 11 tests: whose comment counts, and when a plan names a comment
- `.github/factory/github-access.mjs` (modified) — `readCommentAuthors()` lists the comments of the issue page by page and keeps link, association, type of the account and login; the type `AuthoredComment`; the filter `COMMENT_AUTHORS`; the head comment
- `.github/factory/github-access.test.mjs` (modified) — the suite "authors of the comments on an issue" with four tests
- `.github/factory/transitions.mjs` (modified) — `decideCommand` starts a plan run for `factory:plan` on a plan without an open task when a comment is unread and rejects it with `NO_UNREAD_COMMENT_COMMENT` otherwise; `decidePlanRunEnd` is the end of a plan run, cut out of `decideEnd`; `StartFacts` has `unreadComments`, `EndFacts` has `unreadAtStart`; three new comments
- `.github/factory/transitions.test.mjs` (modified) — every station of the table once without and once with an unread comment; tests of the new start decisions, of the three ends of a plan run without a new commit and of XC-21; the helper `endOf` takes a run with one comment to read as its default
- `.github/factory/transition-run.mjs` (modified) — the start step counts the unread comments, logs the number and writes the output `unread_comments`; `EndedRun` has `unreadAtStart`, read from `UNREAD_COMMENTS`; the types `StartIssueFacts` and `StartOutputs`; the head comment
- `.github/factory/transition-run.test.mjs` (modified) — the six expected outputs of a start have `unread_comments`; three tests of the start step and three of the end step of a plan run; the test of T12.1-AC-04 became the one of T31-AC-02; the helpers `facts` and `end` have defaults for the count
- `.github/factory/run-comments.mjs` (modified) — `outcomeText` takes the comment of the decision for a plan run that is not blocked, and lists the plan when the decision brings none
- `.github/workflows/factory-plan.md` (modified) — `transition_start` has the output `unread_comments`, `transition_end` gets it as `UNREAD_COMMENTS` through `env`
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled: the hash of the front matter, the output and the variable
- `.github/factory/labels.md` (modified) — "What a command starts": the cell of `factory:plan` on a finished plan, a row of its own for a plan that names no task, and what an unread comment is; "The plan run": the row of a run that changed nothing, feedback on a finished pull request, who counts and what the count decides, the three ends without a commit; the diagram of the status; one clause each in "Starting and retrying" and "Live checks"
- `.github/factory/README.md` (modified) — "Planning an issue": the run that changed nothing; the new section "Asking for a change on a finished pull request"; one sentence of "Labels"; a row of "Parts" for `unread-comments.mjs`
- `docs/improvements.md` (modified) — the entry on an end of its own for a plan run with nothing to change is closed; one new entry: the comment at the end of a plan run does not say which tasks are done
- `docs/work/master/task-log/task-31-plan-run-on-finished-plan.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 31; the headings of the tasks; by search the lines of XC-16, XC-18, XC-19, XC-21 and XC-24
- `docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md` and `task-29-plan-run-reads-issue-comments.md` in full
- `.github/factory/transitions.mjs`, `github-access.mjs`, `transition-run.mjs` and `run-comments.mjs` in full; of the three test files the helpers and the suites of the start decision, the end decision, the start step and the end step of a plan run
- `.github/workflows/factory-plan.md`, `.github/factory/labels.md` and `.github/skills/factory-plan/SKILL.md` in full; `.github/factory/README.md`, the sections up to "The quality check" and "Parts"; `.github/factory/compile.sh`; of `docs/improvements.md` the two entries on a plan run that ends blocked without work
- On the fork, through the API without a login: the authors and links of the comments of issue 55, of pull request 57 and of issue 65; the headings of `docs/work/fq-55/plan.md` on `factory/fq-55` and the subjects of its commits; the labels of issue 55 and the state of pull request 57; the plans of `factory/fq-55` and `factory/fq-65` as input of the count

### Key Decisions

Decided by the user, in the briefing:

- **One task of 13 files, not two.** The block names 12. The alternative was a Task 31.1 with the count and its way to the end job and a Task 31.2 with the decisions, the documents and the live check; 31.1 would have shown nothing but a number in a job log.
- **A module of its own for the rule of the count, `unread-comments.mjs`.** The block puts the count into the access layer. As with `plan-blocks.mjs` in Task 30, `github-access.mjs` stays the caller of `gh`, and the rule is tested without a stand-in for `gh`.
- **A plan that names no task takes `factory:plan` with an unread comment as well,** by the words of instruction 2, "a plan and no open task". `factory:implement` stays rejected there: a closing run needs a last task.
- **A bot is told by `user.type` or by the end `[bot]` of its login, either one.** The block names `user.type`; the agent of a plan run goes by the login. With both, the count holds no comment the agent leaves out.
- **The start step reads the comments in every run,** also in `factory-implement`, where nothing decides by the count before Task 33.1. It is one more read whose failure fails the start step, as any read of a fact does. The alternative was to read it for `factory:plan` alone.
- **The wording of the two comments,** as proposed: the rejection and "This plan run changed nothing".
- **Wrap-up, commit, push and live check with one order,** given with the command of the wrap-up.

Made while building:

- **The text of a comment stays in `gh`.** The filter of the call keeps four fields, `html_url`, `author_association`, `user.type` and `user.login`, so the script never holds a body. The rule on authors runs in the script, where a test reaches it.
- **Every page is read, with `--paginate`.** An unread comment is among the newest, and issue 55 has 23 comments of the factory alone. `readBotComments` reads one page; it was not changed.
- **The count is a read of its own and no part of `readFacts`.** The end step calls `readFacts` too and has no use for a count taken after the run. The start step joins both as `StartIssueFacts`.
- **A count that is unknown ends a run without a commit as blocked.** `unreadAtStartOf` takes digits alone and returns null for anything else, and `decidePlanRunEnd` asks for the number 0. A missing variable is no proof that the run had nothing to read.
- **The end of a plan run is a function of its own, `decidePlanRunEnd`.** Its order: without a pull request or a plan blocked, with a new commit `your-turn`, then the count. So a first plan run without a pull request ends blocked whatever it had to read, as the block says of a spec that describes no change.
- **`run-comments.mjs` takes the comment of the decision,** `decision.comment ?? planReadyText(run, facts)`, as `afterFinishedTask` and `closingRunText` do. The two texts of an unchanged plan stand in `transitions.mjs` next to the other comments of a decision.
- **`NO_OPEN_TASK_COMMENT` stays,** for `factory:implement` on a plan that names no task. Its advice, to add a task to the plan and apply `factory:implement`, still holds there.
- **`CONTRIBUTOR` does not count.** GitHub gives it to an author of a merged commit, with or without access. The block names owner, member and collaborator.
- **A comment whose author has no account that can be read counts by its association alone.** `user.login` is checked for being a string before its end is read; without that a comment of a deleted account would fail the start step.
- **The link is searched with `indexOf` and its two neighbors are checked,** as `grep -wF` does. A comment of another issue with the same id is not the one the plan names, because the whole link is compared.
- **The stage skill `factory-plan` is unchanged.** Its step for a run that wrote no plan still fits: the agent says that nothing was to change, and the end job now adds its own comment and another status.
- **No committed probe.** The start and the end step ran against a stand-in for `gh` in the scratchpad of the session; Test Evidence holds the result.
- **The register:** the entry on an end of its own for a plan run with nothing to change is closed. The older entry on a plan run that stops on an issue without work stays open, because a first plan run without a pull request still ends blocked.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an open pull request whose plan has no open task starts a `later` plan run when at least one comment on the issue is unread, and otherwise leaves one comment that says how to ask for a change, changes no label and starts no agent.
  - A plan run that started with the count 0 and made no commit ends `factory-status:your-turn` when its plan has an open task and `factory-status:review` when it has none, with a comment that it changed nothing. With a count above 0, or without a count, it ends `factory-status:blocked` as before.
  - The start job reads link and author of every comment of the issue and no text, and the one thing another job gets of them is the number in the output `unread_comments`.
- **Plan deviations:**
  - Instruction 1, "The access layer lists … and counts" → the access layer lists, `unread-comments.mjs` counts, and the start step joins them → user.
  - Instruction 1, "no bot", with `user.type` in the Key Discoveries → `user.type` or a login that ends with `[bot]` → user.
  - Key Locations → also `unread-comments.mjs` with its test, and `docs/improvements.md` → the module by the user's decision, the register by the wrap-up.
  - Instruction 6, "What a command starts" and "The plan run" of `labels.md` → also the diagram of the status and one clause each in "Starting and retrying" and "Live checks"; of the README also "Labels" and "Parts" → each said what this task made false or incomplete.
  - Instruction 7, the live check → after the commit and the push, as in Tasks 29 and 30.
  - Accepted size: 13 files → 13, and the register and this log.
- **Assumptions / choices:**
  - `gh api --paginate --jq` prints the answer of the filter once per page, each on one line. Seen for a filter that returns an array, on issue 55 with ten comments a page.
  - The owner who comments through the API has the association `OWNER`, as issue 65 shows; a member and a collaborator were not seen.
  - A plan run that had no unread comment and made no commit found nothing to change. The end job cannot tell it from a run that was cancelled or hit its timeout; such a run now ends `your-turn` or `review` with the comment that it changed nothing, where it ended blocked before.
  - `factory-status:review` for an unchanged plan without an open task says nothing on whether a closing run wrote the description; the block asks for this status.
- **Scope notes:**
  - The start step of `factory-implement` lists the comments of its issue as well. The workflow source of `factory-implement` is unchanged and maps no output for the count.
  - `decideEnd` no longer destructures its facts; the cases read `facts.kind` and `facts.pullRequestOpen`.
  - The stations of `transitions.test.mjs` are built from `WORK`, each once with the count 0 and once with 1, so the sweeps over every station run twice as many cases.
  - `docs/improvements.md` has one entry closed and one added.
  - No state outside the repository changed. The reads of the fork were anonymous calls of the public API.
- **Read next:**
  - `.github/factory/unread-comments.mjs`, `isOfHumanWithAccess` and `namesLink` — a wrong rule here starts a plan run for a comment the agent never gets, or rejects the command although a human asked for a change.
  - `.github/factory/transitions.mjs`, `decidePlanRunEnd` — the order of its four checks decides which run without a commit is no longer blocked.
  - `.github/factory/github-access.mjs`, `COMMENT_AUTHORS` and `readCommentAuthors` — the one place where a job outside the agent touches the comments of a human; XC-16 rests on the four fields of the filter.

### Test Evidence

All on 2026-12-16, in the session sandbox, on the final state of the code.

- `node --test .github/factory/*.test.mjs` → `tests 218`, `pass 218`, `fail 0`; before the task 181. By file: `transitions` 70, `transition-run` 82, `github-access` 25, `unread-comments` 11.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation. `factory-plan.lock.yml` differs from `HEAD` in the hash of its front matter, in the output `unread_comments` of `transition_start` and in the variable `UNREAD_COMMENTS` of `transition_end`; `factory-implement.lock.yml` is unchanged.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the changed scripts and tests: none, by `awk 'length > 100'`. Prettier is not installed in the working copy, so the files are formatted by hand after `.prettierrc`.

An earlier run failed as expected: after the change of the scripts and before the change of the tests, 10 of 181 tests failed, the six with the expected outputs of a start among them.

Probes, all gone or outside the repository:

- **The form of a paged answer.** `gh api 'repos/lutzleonhardt/jira-clone-angular/issues/55/comments?per_page=10' --paginate --jq '[.[] | {url: .html_url, association: .author_association, type: .user.type, login: .user.login}]'` printed three lines, one array per page, for the 23 comments. The command wrote no file.
- **The count against the fork,** with `node --input-type=module -e`, the real `readCommentAuthors` and `countUnread`, and the plan of each work branch read through the API. Issue 65: 13 comments, 9 by `github-actions[bot]` with type `Bot` and association `NONE`, 4 by the owner with type `User` and association `OWNER`; 0 unread with its plan, 4 without a plan. Issue 55: 23 comments, all of the bot; 0 unread either way. The command wrote no file.
- **The start and the end step as the script,** `node .github/factory/transition-run.mjs start` and `end`, with a stand-in for `gh` first on `PATH` that answers from files and records every call. On a plan of two tasks, both done, that names comment 101:
  - start with comment 102 of the owner on a second page and one comment of the bot → `unread comments: 1`, the decision `{"action":"run","kind":"plan"}`, the outputs `kind=plan`, `plan_run=later`, `head=c7d8e9f` and `unread_comments=1`, the label change to `factory-status:running` and the comment "Started a plan run.";
  - start with comment 101 alone → `unread comments: 0`, `kind=none`, `unread_comments=0`, one write: the comment of the rejection;
  - end with `KIND=plan`, `HEAD_BEFORE=c7d8e9f` and `UNREAD_COMMENTS=0` → `factory-status:review` in place of `factory-status:running`, and the comment "This plan run changed nothing: … Review the pull request.";
  - the same with `UNREAD_COMMENTS=1`, and without the variable → `factory-status:blocked` and "This run ended without a new commit that holds the plan …".

  The stand-in and its files lie in the scratchpad of the session under `t31/`, outside the repository.

Not tested: everything on GitHub. No run has counted a comment, no plan run has started on a finished plan or appended a task behind closed ones, and no run has ended with the comment that it changed nothing. Whether `plan-run` at the pin amends the plan of issue 55, which an older pin wrote without the blocks `## Decisions`, `## Open questions` and `## Comments read`, is not known.

### Acceptance Coverage

- **T31-AC-01** — partial: the start is tested, `transitions.test.mjs` "T9-AC-01: factory:plan at "every task done, a comment unread" starts a plan run" and the two tests with the ID, `transition-run.test.mjs` "T31-AC-01: on a plan without an open task an unread comment starts a later plan", and `unread-comments.test.mjs` "T31-AC-01: every comment the plan does not name is counted". That the plan then holds new tasks behind the closed ones and every closed task unchanged is the work of the agent; the live check shows it.
- **T31-AC-02** — passed: `transitions.test.mjs` "T31-AC-02: factory:plan without an unread comment is told how to ask for a change", the whole decision compared; `transition-run.test.mjs` "T31-AC-02: without an unread comment it rejects the command and says how to ask", one write and no label. The live check repeats it on the fork.
- **T31-AC-03** — partial: the task changes nothing here, by instruction 4. The existing tests hold that `factory:implement` starts the first open task and that the task run of the last open task starts the closing run. That it holds on a plan with appended tasks is shown by the live check.
- **T31-AC-04** — passed: `transitions.test.mjs`, the three tests with the ID, on the two statuses with their comments, on every count that is not 0, and on a run without a pull request or a plan; `transition-run.test.mjs`, the two tests with the ID, labels and comment compared. No run of the live check shows it.
- **T31-AC-05** — passed: `unread-comments.test.mjs`, the three tests with the ID, on the three associations that count, on every other one and on a bot by type or by login; `github-access.test.mjs` "T31-AC-05: every page is read, and the filter of the call takes no text"; `transition-run.test.mjs` "T31-AC-05: the count is handed on by every start, whatever it decides".
- **XC-16** (contribution) — the filter of `readCommentAuthors` keeps link, association, type and login; the start step logs and hands on a number.
- **XC-18** (contribution) — `unread-comments.test.mjs` "XC-18: a comment whose link stands in the plan counts as read": the count leaves out what a plan names, so a named comment starts no plan run on a finished plan.
- **XC-19** (contribution) — nothing in the scripts; a plan run on a finished plan follows `plan-run`, which leaves a closed task as it is. The live check shows it.
- **XC-21** (contribution) — `transitions.test.mjs` "XC-21: a plan run never leaves factory-status:running, whatever it changed", over every end with the counts 0, 2 and unknown.
- **XC-24** (contribution) — pending: the runs of the live check become rows of `.github/factory/results.md`.

### Open Issues

- The live check of instruction 7 on issue 55, its rows in `results.md` and its record in this log (→ Task 31, after the push)
- T31-AC-04 has no run in the block: `factory:plan` on issue 65 without a new comment would show the end of a run that changed nothing (→ the user, at the live check)
- Whether `plan-run` at the pin amends a plan that an older pin wrote without the three sections (→ Task 31, the first run of the live check)
- The start step of `factory-implement` counts the unread comments and nothing decides by the count (→ Task 33.1)
- Promoted: the comment at the end of a plan run does not say which tasks are done (→ improvements register)

### Context for Next Task

What a later task builds on:

- `countUnread(comments, planText)` of `unread-comments.mjs` returns a number. A comment counts when its `association` is `OWNER`, `MEMBER` or `COLLABORATOR`, its `userType` is not `Bot`, its `login` does not end with `[bot]`, and its `url` does not stand in the plan as a whole word. Without a plan every such comment is unread.
- `readCommentAuthors()` of `github-access.mjs` returns `{ url, association, userType, login }` for every comment of the issue, oldest first, over all pages. It reads the conversation of the issue alone: a comment on the pull request, a review and a comment on a line are other lists of the API.
- The start step puts the count into the facts as `unreadComments`, and `StartFacts` of `transitions.mjs` has it for every trigger and every command. `decideDispatchedStart` and `factory:implement` do not read it yet.
- The output `unread_comments` is written by every start. Only `factory-plan.md` maps it, to `UNREAD_COMMENTS` of `transition_end`; `factory-implement.md` has neither the output nor the variable.
- `EndFacts` has `unreadAtStart`, a number or null. Only the end of a plan run reads it.
- An end decision of a plan run may carry a comment now, and `outcomeText` posts it in place of the list of the tasks.
- The helpers of `transition-run.test.mjs`: `facts()` has `unreadComments: 0`, and `end()` has `unreadAtStart: null`. `endOf` of `transitions.test.mjs` has `unreadAtStart: 1`.

State:

- `origin/master` is at `1abe8fb`; this change is local and not committed.
- Issue 55 carries `factory-status:review`. Its draft pull request 57, "[factory] Time tracking for issues", holds a plan of five tasks, all done, in six commits on `factory/fq-55`. The plan has no section `## Decisions`, `## Open questions` or `## Comments read`. The issue has 23 comments, all of `github-actions[bot]`, and the pull request five.
- Issue 65 is as the log of Task 30 left it: `factory-status:your-turn`, two open tasks, one open question, four comments of the owner, all named by its plan.

Gotchas:

- `gh api --paginate --jq` prints one answer per page. A filter that returns an array gives one array per line, so the output is no single JSON document.
- A stand-in for `gh` on `PATH` is enough to run `transition-run.mjs start` and `end` as a job runs them: five kinds of read and two of write.
- Prettier is not installed in the working copy; `npx` asks the registry, which the session sandbox refuses.
- `./.github/factory/compile.sh` runs inside the session sandbox with `api.github.com` named for the command.

### Git State

`git diff --stat`:

```
 .github/factory/README.md               |  14 ++-
 .github/factory/github-access.mjs       |  35 ++++++-
 .github/factory/github-access.test.mjs  |  57 ++++++++++++
 .github/factory/labels.md               |  28 ++++--
 .github/factory/run-comments.mjs        |   3 +-
 .github/factory/transition-run.mjs      |  46 +++++++---
 .github/factory/transition-run.test.mjs | 106 ++++++++++++++++++++--
 .github/factory/transitions.mjs         |  54 +++++++++--
 .github/factory/transitions.test.mjs    | 156 +++++++++++++++++++++++++++++---
 .github/workflows/factory-plan.lock.yml |   4 +-
 .github/workflows/factory-plan.md       |   4 +
 docs/improvements.md                    |   3 +-
 12 files changed, 448 insertions(+), 62 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/labels.md
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/factory/transitions.mjs
 M .github/factory/transitions.test.mjs
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
?? .github/factory/unread-comments.mjs
?? .github/factory/unread-comments.test.mjs
?? docs/work/master/task-log/task-31-plan-run-on-finished-plan.md
```

HEAD is `1abe8fb`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 87f05eda-7c9e-4a1f-9453-e62f583db53d (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/87f05eda-7c9e-4a1f-9453-e62f583db53d.jsonl
