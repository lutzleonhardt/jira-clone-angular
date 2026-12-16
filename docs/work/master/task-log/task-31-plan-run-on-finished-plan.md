# Task 31 — Let `factory:plan` change a plan whose tasks are all done

### Task

`factory:plan` on a pull request whose plan has no open task starts a plan run when a comment on the issue is unread and is rejected with a comment otherwise; the start job counts the unread comments without reading their text and hands the count to the end job, and a plan run that had none to read and made no commit ends where its plan stands and not as blocked.

### Status

DONE

All seven instructions of the block are done. The count, the decision at the start, the end of a plan run that changed nothing, the tests and the two documents landed as `6572cc5`, which was pushed on the user's go-ahead.

On that commit the live check ran on the fork on 2026-12-16, on issue 55 with pull request 57, in the three steps of the block. After a comment of the owner, `factory:plan` started a plan run on the plan of five finished tasks; the run appended Task 6 and left the five as they were. `factory:implement` ran Task 6 as a commit and then the closing run, which wrote the description again. A second `factory:plan` without a new comment was rejected with the comment and started no agent.

Not shown by a run: a plan run that ends with the comment that it changed nothing, a plan that names no task under `factory:plan`, and a comment of anyone but the owner. The rows of `results.md` and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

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
- `.github/factory/results.md` (modified) — a section of the fourth slice with the plan run, the task run and the closing run of the live check
- `docs/work/master/task-log/task-31-plan-run-on-finished-plan.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 31; the headings of the tasks; by search the lines of XC-16, XC-18, XC-19, XC-21 and XC-24
- `docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md` and `task-29-plan-run-reads-issue-comments.md` in full
- `.github/factory/transitions.mjs`, `github-access.mjs`, `transition-run.mjs` and `run-comments.mjs` in full; of the three test files the helpers and the suites of the start decision, the end decision, the start step and the end step of a plan run
- `.github/workflows/factory-plan.md`, `.github/factory/labels.md` and `.github/skills/factory-plan/SKILL.md` in full; `.github/factory/README.md`, the sections up to "The quality check" and "Parts"; `.github/factory/compile.sh`; of `docs/improvements.md` the two entries on a plan run that ends blocked without work
- On the fork, through the API without a login: the authors and links of the comments of issue 55, of pull request 57 and of issue 65; the headings of `docs/work/fq-55/plan.md` on `factory/fq-55` and the subjects of its commits; the labels of issue 55 and the state of pull request 57; the plans of `factory/fq-55` and `factory/fq-65` as input of the count

- `.github/factory/live-check.sh` — its head; of `.github/factory/results.md` "How to read a row", the rows of issue 55, the sections of the fourth slice, "Left out" and "A run next to its limits"
- On the fork, for the live check, through the API without a login: the plan of `factory/fq-55` before the plan run, after it and after the chain, with its creation log; the commits `906a286` and `194b81f`; the log of Task 6 and, before the check, the lines on an invalid value in the logs of Tasks 2 and 4; the four runs with their jobs; the comments of issue 55; the description of pull request 57
- With a login: the logs of the jobs `transition_start` and `transition_end` of the four runs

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

— session 2026-12-16, after the commit `6572cc5`

Decided by the user:

- **The commit and the push with one go-ahead,** given on the commit plan.
- **The live check in the three steps of the block,** and no fourth run on issue 65. The session had offered `factory:plan` there without a new comment, to show the end of a run that changed nothing.
- **The session posts the comment under the login of the user,** with the text it proposed, as in Tasks 29 and 30. The text asks for one change of the estimate field of Task 2, whose log records that an invalid value is put back without a mark, while the dialog of Task 4 marks its fields.

Made while recording:

- **The credits of the three runs are the rounded figures of their footers.** `results.md` admits them. This task changed nothing an agent reads, so the session logs of the runs were not fetched, and the share of the reviewer and the number of gate runs of the task run are not read.
- **What a start job counted is read in its log,** which the API hands out with a login only. The line `unread comments:` holds the number, and the log of no start job holds a word of the comment.
- **The rejected command is no row of `results.md`:** its run started no agent, which "Left out" names.
- **Issue 55 and pull request 57 stay open,** at `factory-status:review` with six finished tasks. The entry of the register on what stays on the fork needs no change: the check created no issue and no pull request.
- **The record is a commit of its own,** as for Tasks 27 to 30; it waits for the user's confirmation.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an open pull request whose plan has no open task starts a `later` plan run when at least one comment on the issue is unread, and otherwise leaves one comment that says how to ask for a change, changes no label and starts no agent. Both shown on issue 55: run 49915426956 with the count 1, run 49920285307 with the count 0.
  - A plan run that started with the count 0 and made no commit ends `factory-status:your-turn` when its plan has an open task and `factory-status:review` when it has none, with a comment that it changed nothing. With a count above 0, or without a count, it ends `factory-status:blocked` as before. Not shown by a run.
  - The start job reads link and author of every comment of the issue and no text, and the one thing another job gets of them is the number in the output `unread_comments`. The logs of the four start jobs of the live check hold the number and no word of the comment.
- **Plan deviations:**
  - Instruction 1, "The access layer lists … and counts" → the access layer lists, `unread-comments.mjs` counts, and the start step joins them → user.
  - Instruction 1, "no bot", with `user.type` in the Key Discoveries → `user.type` or a login that ends with `[bot]` → user.
  - Key Locations → also `unread-comments.mjs` with its test, and `docs/improvements.md` → the module by the user's decision, the register by the wrap-up.
  - Instruction 6, "What a command starts" and "The plan run" of `labels.md` → also the diagram of the status and one clause each in "Starting and retrying" and "Live checks"; of the README also "Labels" and "Parts" → each said what this task made false or incomplete.
  - Instruction 7, "the user comments on the issue" → the session posted the comment under the login of the user → user.
  - Accepted size: 13 files → 13, and the register, `results.md` and this log.
- **Assumptions / choices:**
  - A member and a collaborator have the associations `MEMBER` and `COLLABORATOR` in the list of the API. Only the owner was seen, as `OWNER`.
  - A plan run that had no unread comment and made no commit found nothing to change. The end job cannot tell it from a run that was cancelled or hit its timeout; such a run now ends `your-turn` or `review` with the comment that it changed nothing, where it ended blocked before.
  - `factory-status:review` for an unchanged plan without an open task says nothing on whether a closing run wrote the description; the block asks for this status.
  - A list of more than one page reads as the list of one page. Seen with ten comments a page in a probe; the issues of the live check have 31 comments at most.
- **Scope notes:**
  - The start step of `factory-implement` lists the comments of its issue as well: the start jobs of the task run and of the closing run of the live check logged `unread comments: 0`. The workflow source of `factory-implement` is unchanged and maps no output for the count.
  - `decideEnd` no longer destructures its facts; the cases read `facts.kind` and `facts.pullRequestOpen`.
  - The stations of `transitions.test.mjs` are built from `WORK`, each once with the count 0 and once with 1, so the sweeps over every station run twice as many cases.
  - `docs/improvements.md` has one entry closed and one added.
  - State outside the repository changed: issue 55 has one comment under the name of the user and seven more of the factory, pull request 57 two more commits on `factory/fq-55` and two more comments of gh-aw, and its description was written again; four runs with their logs and artifacts cost about 153 AI credits for the agents and about 6 for the detection.
  - The push published `6572cc5` alone; `origin/master` was at `1abe8fb` before it.
- **Read next:**
  - `.github/factory/unread-comments.mjs`, `isOfHumanWithAccess` and `namesLink` — a wrong rule here starts a plan run for a comment the agent never gets, or rejects the command although a human asked for a change.
  - `.github/factory/transitions.mjs`, `decidePlanRunEnd` — the order of its four checks decides which run without a commit is no longer blocked; no run of the live check went through its last two.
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

— session 2026-12-16, after the commit `6572cc5`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the comment, the three watches and the reads of the job logs ran outside the session sandbox, every other read through the API inside it. All four runs have the head `6572cc5`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 plan` | [49915426956](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49915426956) | `issues` | plan, `later` | 6.3 min | ~31 | `factory-status:your-turn` |
| `55 implement` | [49916800842](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49916800842) | `issues` | task 6 | 8.5 min | ~91 | `factory-status:running` |
| | [49918411968](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49918411968) | `workflow_dispatch` | closing | 9.1 min | ~31 | `factory-status:review` |
| `55 plan` | [49920285307](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49920285307) | `issues` | none, rejected | 1.4 min | — | `factory-status:review`, unchanged |

"Duration" is the time from the creation of a run to its last update: 21:59:49 to 22:06:06, 22:06:44 to 22:15:14, 22:14:51 to 22:23:58 and 22:24:29 to 22:25:55. The credits are the footers of the comments: `copilot · auto (Claude Sonnet 5.5) · \~31 AIC · ⌖ \~2 AIC · ⊞ 5.3K` for the plan run, `copilot · sonnet55 · \~91 AIC · ⌖ \~2 AIC · ⊞ 5.6K` for the task run and `copilot · sonnet55 · \~31 AIC · ⌖ \~2 AIC · ⊞ 5.6K` for the closing run. All eight jobs of the first three runs succeeded. In the fourth, `agent`, `detection`, `safe_outputs` and `conclusion` were skipped and the other four succeeded.

- The push: `1abe8fb..6572cc5  master -> master`. Inside the sandbox it ended with "Permission denied (publickey)".
- The comment of the owner, written with `gh issue comment`: [7787137663](https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787137663), 21:59:33: "After reviewing the pull request: the field "Original estimate (hours)" resets an invalid value to the old one without any sign. It should behave as the fields of the time tracking dialog do: the invalid value stays in the field, the field is marked as invalid, and nothing is saved until the value is a whole number that is not negative, or empty." It was the first comment of a human on the issue, next to 23 of `github-actions[bot]`.
- The count with the scripts of the working copy, read through the API: 1 after the comment and before the first command, 0 after the chain and before the third.

Step 1, `live-check.sh lutzleonhardt/jira-clone-angular 55 plan` → exit 0:

- The labels: `factory:plan` applied at 21:59:46, `factory-status:running` at 22:00:44, `factory-status:your-turn` at 22:05:14.
- The log of `transition_start`: `facts: {"labels":["factory-status:review"],"pullRequest":57,"plan":true,"commits":6}`, `unread comments: 1`, `decision: {"action":"run","kind":"plan"}`. The log of `transition_end`: `UNREAD_COMMENTS: 1` and `HEAD_BEFORE: 6727c0e…` in its environment, `decision: {"status":"factory-status:your-turn","nextRun":null,"comment":null}`.
- The plan after the run, commit `906a286` on `factory/fq-55`, "plan: change the plan of issue 55", with two files: `plan.md` with 44 lines added and none removed, and `docs-plan-creation.md` with 9 added. `diff` of the plan before and after has three hunks, all additions: the blocks `## Decisions` and `## Open questions` above Task 1, `## Task 6: Mark an invalid estimate in the estimate field` behind Task 5, and `## Comments read` as the last section. The blocks of the Tasks 1 to 5 are the same bytes.
- The entries: "- **PD-01** — 2026-12-16 — The field "Original estimate (hours)" behaves as the fields of the time tracking dialog on an invalid value: the value stays in the field, the field is marked invalid with the same hint text, and nothing is saved until the value is a whole number that is not negative, or empty. Tasks: 6. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787137663"; `## Open questions` says `none`; under `## Comments read`: "- https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787137663 — 2026-12-16 — PD-01, Task 6".
- The creation log has a second entry, `## 2026-12-16: amended`: "Task 1-5: kept as closed.", "Task 6: added; … Task 2 is closed and stays as it is." and "Added the blocks `Decisions` and `Open questions` and the section `Comments read`. No AC text changed."
- The comment at the end of the run, [7787279080](https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787279080): "The plan of this issue has 6 tasks:", the six tasks, "Decisions the plan records:" with PD-01 and the link to its comment, and "Apply `factory:implement` to approve the plan and start its open tasks." It does not say that five of the six are done.

Step 2, `live-check.sh lutzleonhardt/jira-clone-angular 55 implement plain 2` → exit 0:

- The labels: `factory:implement` applied at 22:06:41, `factory-status:running` at 22:07:57, `factory-status:review` at 22:23:30.
- The task run: the log of its `transition_start` has `unread comments: 0` and the decision for task 6. Commit `194b81f`, "task-6: Mark an invalid estimate in the estimate field": four files of `issue-estimate.component` and the log `task-6-estimate-invalid-mark.md`, 3,489 bytes, with the gate line `status=GREEN passed=3 failed=0`, `Review findings` and `Quality findings` both `none`, and four criteria passed. The end decision: `{"status":"factory-status:running","nextRun":{"kind":"close"},"comment":null}`.
- The closing run: `unread comments: 0`, the decision `{"action":"run","kind":"close"}`. The description of pull request 57 carries the footer of run 49918411968. It has a sixth row in its table, for Task 6 with the commit `194b81f`; "23 of 24 acceptance criteria passed", where the description before had 19 of 20; "Before this description was written, the factory ran 13 times on the issue, for about 866 AI credits."; and the part "Decided in comments" with one line, the text of PD-01, "Task 6" and the link to the comment as "comment of 2026-12-16".
- The plan after the chain equals the plan after the plan run, by `cmp`.

Step 3, `live-check.sh lutzleonhardt/jira-clone-angular 55 plan` → exit 0:

- The labels: `factory:plan` applied at 22:24:27 and gone at 22:25:23; `factory-status:review` before, during and after.
- The log of `transition_start`: `unread comments: 0` and `decision: {"action":"reject","comment":"The factory started no run: the plan of this issue has no open task, and no comment on this issue is unread. …"}`. The log of `transition_end`: `KIND: none`, `UNREAD_COMMENTS: 0`, `decision: {"status":null,"nextRun":null,"comment":null}`.
- One new comment, [7787782008](https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787782008), 22:25:41: "The factory started no run: the plan of this issue has no open task, and no comment on this issue is unread. To ask for a change, write it as a comment on this issue and apply `factory:plan` again: a plan run then appends tasks to the plan."
- Pull request 57 has the eight commits it had after the chain.

No text of the comment outside the agent: `grep -c` for "After reviewing", "resets an invalid" and the id of the comment finds 0 lines in the logs of the four start jobs.

On the final state of the tree, which differs from `6572cc5` in `results.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 218`, `pass 218`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the three watches, the text of the comment, the three states of the plan, the log of Task 6, the description of the pull request and the job logs lie in the scratchpad of the session under `t31/`, outside the repository.

Not tested, after the live check: a plan run that ends with the comment that it changed nothing, with either status; a plan run with an unread comment that makes no commit; `factory:plan` on a plan that names no task; a comment of a member, a collaborator, a bot with a role or anyone without one; a list of comments of more than one page in a run; a plan run on a finished plan that changes a closed task, which the diff of this one rules out for this run alone; the exact credits, the share of the reviewer and the gate runs of the task run.

### Acceptance Coverage

- **T31-AC-01** — partial: the start and the end are tested, `transitions.test.mjs` "T9-AC-01: factory:plan at "every task done, a comment unread" starts a plan run" and the two tests with the ID, `transition-run.test.mjs` "T31-AC-01: on a plan without an open task an unread comment starts a later plan", and `unread-comments.test.mjs` "T31-AC-01: every comment the plan does not name is counted". What the plan holds afterwards is the work of the agent and has no automated test. Verified live: run 49915426956 started with the count 1, the plan got Task 6 behind the five finished tasks in a commit of 44 added and no removed lines, and issue 55 got `factory-status:your-turn`.
- **T31-AC-02** — passed: `transitions.test.mjs` "T31-AC-02: factory:plan without an unread comment is told how to ask for a change", the whole decision compared; `transition-run.test.mjs` "T31-AC-02: without an unread comment it rejects the command and says how to ask", one write and no label. Verified live: run 49920285307 skipped the agent, the issue kept `factory-status:review`, and the comment says how to ask.
- **T31-AC-03** — partial: verified live, no automated test of its own, because the task changes nothing here. Run 49916800842 landed Task 6 as the commit `194b81f`, and the closing run 49918411968 wrote the description again, with a row for Task 6.
- **T31-AC-04** — passed: `transitions.test.mjs`, the three tests with the ID, on the two statuses with their comments, on every count that is not 0, and on a run without a pull request or a plan; `transition-run.test.mjs`, the two tests with the ID, labels and comment compared. No run shows it.
- **T31-AC-05** — passed: `unread-comments.test.mjs`, the three tests with the ID, on the three associations that count, on every other one and on a bot by type or by login; `github-access.test.mjs` "T31-AC-05: every page is read, and the filter of the call takes no text"; `transition-run.test.mjs` "T31-AC-05: the count is handed on by every start, whatever it decides". Verified live for the owner and the bot of the factory: the start jobs counted 1 of 24 comments and then 0, and their logs hold the number alone.
- **XC-16** (contribution) — the filter of `readCommentAuthors` keeps link, association, type and login; the start step logs and hands on a number. The logs of the four start jobs hold no word of the comment.
- **XC-18** (contribution) — `unread-comments.test.mjs` "XC-18: a comment whose link stands in the plan counts as read". Verified live: the plan names the comment under `## Comments read`, the count fell to 0, and the second `factory:plan` started no run.
- **XC-19** (contribution) — verified live: the diff of the plan of issue 55 has additions alone, and the creation log says "Task 1-5: kept as closed."
- **XC-21** (contribution) — `transitions.test.mjs` "XC-21: a plan run never leaves factory-status:running, whatever it changed", over every end with the counts 0, 2 and unknown. No run of the live check left `factory-status:running`.
- **XC-24** (contribution) — the plan run, the task run and the closing run of the live check are rows of `.github/factory/results.md`; the rejected command is named above them.

### Open Issues

- No run has ended with the comment that it changed nothing: `factory:plan` on issue 65 without a new comment would show it (→ Task 35)
- The start step of `factory-implement` counts the unread comments and nothing decides by the count (→ Task 33.1)
- Promoted: the comment at the end of a plan run does not say which tasks are done; the one of run 49915426956 lists six tasks, five of them finished (→ improvements register)

Closed by the live check: the check itself, its rows in `results.md`, and the question whether `plan-run` at the pin amends a plan of an older pin: it added the two blocks and the section and left the tasks alone.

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

- `origin/master` is at `6572cc5`; the record of the live check is local and not committed.
- Issue 55 carries `factory-status:review`. Its draft pull request 57, "[factory] Time tracking for issues", holds a plan of six tasks, all done, in eight commits on `factory/fq-55`, head `194b81f`. The plan has one decision, PD-01, no open question, and `## Comments read` with one comment. The issue has 31 comments, one of the owner and 30 of `github-actions[bot]`, and the pull request seven.
- The description of pull request 57 is the one of the closing run 49918411968. It is the first with the part "Decided in comments"; no description has yet shown an open question of a plan under "Decisions to confirm".
- A check that needs a finished plan with an unread comment needs a new comment on issue 55; without one `factory:plan` is rejected there, and `factory:implement` starts a closing run.
- Issue 65 is as the log of Task 30 left it: `factory-status:your-turn`, two open tasks, one open question, four comments of the owner, all named by its plan. `factory:plan` there without a new comment is the run that would end with the comment that it changed nothing.

Facts:

- A plan run that appended one task took 6.3 minutes and about 31 AI credits, its task run 8.5 minutes and about 91, the closing run on six task logs 9.1 minutes and about 31, each with about 2 for the detection. A rejected command took 1.4 minutes and no credit.
- The start step logs `unread comments: <n>` between its lines `facts:` and `decision:`, in both workflows.

Gotchas:

- `gh api --paginate --jq` prints one answer per page. A filter that returns an array gives one array per line, so the output is no single JSON document.
- A stand-in for `gh` on `PATH` is enough to run `transition-run.mjs start` and `end` as a job runs them: five kinds of read and two of write.
- Prettier is not installed in the working copy; `npx` asks the registry, which the session sandbox refuses.
- `./.github/factory/compile.sh` runs inside the session sandbox with `api.github.com` named for the command.
- The log of a job is `gh api repos/<repo>/actions/jobs/<id>/logs --allow-escape-sequences`, with a login: without the login the API answers HTTP 403, and without the flag `gh` refuses to print the log.
- `git push`, `gh issue comment` and `live-check.sh` need a command outside the session sandbox. A chain is watched in the background: `live-check.sh <repo> <issue> implement plain 2` ran 17 minutes for a task run and its closing run.
- The API without a login may answer a list of comments from a cache for some seconds after a new comment.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |  12 ++
 .../task-log/task-31-plan-run-on-finished-plan.md  | 177 ++++++++++++++-------
 2 files changed, 131 insertions(+), 58 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-31-plan-run-on-finished-plan.md
```

HEAD is `6572cc5`, level with `origin/master`. Nothing is staged. The numbers of the log in the first block are those before this section was rewritten. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 87f05eda-7c9e-4a1f-9453-e62f583db53d (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/87f05eda-7c9e-4a1f-9453-e62f583db53d.jsonl
