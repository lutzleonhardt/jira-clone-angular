# Task 19.1 — Add the decision for the closing run

### Task

Gave a chain the decision for an end of its own: after the last task the end step dispatches one more run, the closing run, whose start is decided from the plan and whose end is read from the pull request. The session first cut the block of Task 19 into the blocks 19.1 and 19.2.

### Status

DONE

The decision, the read of the pull request, the comments and their tests are in the working tree, next to the amended plan. Nothing is committed and nothing is pushed. No independent review has been performed.

This task alone does not run on GitHub: the agent job of `factory-implement` does not start for the kind `close` before Task 19.2, so a chain on this state would end `factory-status:blocked` after its last task. Its commit is pushed together with the one of Task 19.2.

### Runtime model

The end of a chain. The agent part is Task 19.2; everything else is decided and read by this task.

```mermaid
sequenceDiagram
  participant T as Last task run, transition_end
  participant S as Closing run, transition_start
  participant A as Closing run, agent (Task 19.2)
  participant P as Pull request
  participant E as Closing run, transition_end
  T->>T: the commit of the task is there, the count of task runs is readable, no task is open
  T->>S: dispatch with the context of the chain, count unchanged, the status stays running
  Note over S: or factory:implement on a pull request whose plan has tasks and none open
  S->>S: decides the kind close, comments "Started the closing run."
  S->>A: outputs kind and pr_number
  A->>P: update_pull_request with title and body, gh-aw adds its footer with the link to the run
  E->>P: reads title, body, draft state and base
  alt no open pull request
    E->>E: blocked
  else no draft against master whose title starts with the prefix
    E->>E: blocked, the comment names that cause
  else the body has no footer of this run
    E->>E: blocked, factory:implement starts the closing run again
  else
    E->>E: review, the comment names the pull request and the usage
  end
```

A closing run dispatches nothing. The cap of ten task runs does not hold it back, and the tenth task run with a task still open ends `factory-status:your-turn` as before. A last task run without a readable count has no context to dispatch with and ends `factory-status:blocked`.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 19 is replaced by the blocks of Task 19.1 and Task 19.2; Task 20 depends on Task 19.2; the lines `Touches` of XC-10, XC-11, XC-13 and XC-15 name the two tasks
- `.github/factory/transitions.mjs` (modified) — the kind `close` in the start and the end decision; `EndDecision.nextRun` in place of `nextTaskRun`; `decideClosingRunEnd`; in `decideTaskRunEnd` the check of the count comes before the check for the last task
- `.github/factory/transitions.test.mjs` (modified) — the table of commands, the dispatched start, the end decision of a closing run, the cap, and the kind `close` in the combinations of XC-05 and XC-06
- `.github/factory/transition-run.mjs` (modified) — `closingOutcomeOf` and `footerOf`; `usageOf` reads the footer below a description as well; `dispatchNextRun` passes the context on unchanged for a closing run; `endedRunOf` reads the page of the pull request at the end of a closing run; a line `closing` in the job log
- `.github/factory/transition-run.test.mjs` (modified) — the start step and the end step of a closing run, the outcome of a closing run, the usage below a description, the last task run of a chain
- `.github/factory/github-access.mjs` (modified) — `readPullRequestPage`; `dispatchTaskRun` is now `dispatchRun`
- `.github/factory/github-access.test.mjs` (modified) — the page of a pull request, its repeated read, the renamed dispatch
- `.github/factory/run-comments.mjs` (modified) — the start comment and the outcome comment of a closing run, the comment of the last task run, the comment after a failed dispatch
- `docs/work/master/task-log/task-19.1-closing-run-decision.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble, the block of Task 18, then the block of Task 19; by search the lines of XC-10, XC-11, XC-13 and XC-15 and every line that names Task 19
- `docs/work/master/task-log/task-18-review-per-task.md` in full, as the predecessor; of `task-17-end-step-survives-api-outage.md` the lines 1 to 70; of `task-15-probe-review-and-closing-run.md` the lines 236 to 265 and 296 to 359, and by search the lines on `update-pull-request`; the headings of `task-11-chain-task-runs.md`
- `.github/factory/transitions.mjs`, `transition-run.mjs`, `github-access.mjs`, `run-comments.mjs` and their three test files in full; `.github/workflows/factory-implement.md`, `.github/factory/live-check.sh` and `.github/factory/fixture.sh` in full; of `labels.md` the sections "What a command starts" and "The chain of task runs"; `.prettierrc`
- By search in `factory-implement.lock.yml`: how the number of the issue resolves in a dispatched run
- On the fork, through the API without a login: the body of pull request 40 and the comments of pull request 42, for the two forms of gh-aw's footer

### Key Decisions

Decided by the user:

- **This session works on Task 19, not on Task 18.** The command was `/start-task 18`; that task was done and committed, and the user chose the next open one when asked.
- **Task 19 is cut into 19.1 and 19.2,** as its own Key Discoveries proposed for a briefing above about ten files. The briefing counted about fourteen. The cut is the one the block named: the decision with its tests, then the workflow with its live checks.
- **Clarified on a question of the user:** "comments" in instruction 5 are the comments the factory writes on the issue, at the start and at the end of a run. No run reads a comment, the closing run included.

Named in the briefing and not commented on by the user, who approved the cut and the start with one word:

- **The outcome is read from gh-aw's footer,** not from a comparison with the body the start step saw. The block allowed both. The footer needs no value passed from the start job to the end job, and it holds the usage of the run. Rejected: a hash of the body as an output of the start job.
- **A plan that names no task gets no closing run.** `factory:implement` stays rejected there, and a dispatched run settles `review` as before. Otherwise the comment of a plan run, "`factory:implement` starts nothing", would be false.
- **A last task run without a readable count ends `blocked`,** where it ended `review` before. It has no context of its chain, and a run dispatched without one fails gh-aw's role check, after which no job marks the issue. `factory:implement` then starts the closing run by label.

Made while building:

- **The page of a pull request is a read of its own,** `readPullRequestPage`, made only at the end of a closing run. The block names `readFacts` as the place. Rejected: title and body as fields of `IssueFacts`, which would read the body of the pull request in every start and end step and change the fixtures of every test of the two steps.
- **`EndDecision` names the next run as `nextRun`,** either a task run with its count or the closing run. Rejected: `nextTaskRun` plus a flag, two fields of which only one may be set.
- **The end of a closing run checks the draft before the footer.** A pull request whose title lost the prefix takes no further update, so a retry would end "without its description" again and never name the cause. The comment for a pull request that is no draft of the factory therefore claims no description.
- **`usageOf` and the check for the description share `footerOf`.** Below a description the footer has two parts more than below the comment of a push: ` for #<issue>` after the link in a run started by a label, and a link to a search after the usage. Both forms were read on the fork before the code was written. Lines are split at `\r\n` as well: a body edited in the browser has those.
- **`againstDefaultBranch` is computed in the `jq` filter of the access layer,** so the name of the default branch stays in `github-access.mjs`. The title prefix is a constant of `transition-run.mjs`.
- **`dispatchTaskRun` is renamed to `dispatchRun`,** because it starts the closing run too; the start step of the dispatched run decides its kind.
- **One comment for a failed dispatch,** "its next run could not be started", for a task run and for the closing run. `LAST_TASK_COMMENT` is gone: no task run ends as `review` any more.
- **The comment `NO_OPEN_TASK_COMMENT` is unchanged.** It now answers `factory:plan` on a finished plan and both commands on a plan without a task, and its text holds for both.
- **The end step logs the outcome it read,** one line `closing` with the two facts, so that a live check can tell why a closing run ended blocked.
- **No test runs `main` or `endedRunOf`,** as for the other kinds of run: both read the environment of the job.

### Review Focus

- **Behavior claims:**
  - A task run that did the last open task leaves `factory-status:running` and dispatches one run with the context of its chain; the dispatched run, and `factory:implement` on such a pull request, start as the kind `close`.
  - A closing run ends `factory-status:review` only when the body of the pull request carries gh-aw's footer with the link to this run and the pull request is an open draft against `master` whose title starts with `[factory] `; in every other case it ends `factory-status:blocked`.
  - No end decision keeps `factory-status:running` without a run to dispatch, and only a task run names one.
- **Plan deviations:**
  - The block of Task 19 as approved before this session → cut into 19.1 and 19.2, with criteria for 19.1 at the level of the decision → the briefing counted about fourteen files; user.
  - Key Locations, "`github-access.mjs` — `readFacts`" → `readFacts` is unchanged, the new read is `readPullRequestPage` → see Key Decisions; session.
  - Instruction 2, "its base" → the access layer returns whether the base is the default branch, not its name → keeps the name of the default branch in one module.
  - Size: the briefing named 7 files for 19.1 → 7, plus `plan.md` and this log.
- **Assumptions / choices:**
  - The link to the run in gh-aw's footer equals `RUN_URL` of the job, `<server>/<repository>/actions/runs/<run id>`. The usage of a task run is read on the same assumption since Task 11.
  - A workflow run that is run again keeps its id, so the footer of its first attempt counts for the second. A second attempt whose update was skipped can only follow a title without the prefix, which ends blocked for that cause.
  - A dispatched run on a running issue without a pull request is settled with the comment of Task 11, which speaks of a task run and its commit, also when the run would have been the closing run.
  - The blocked comment of a closing run says "Apply `factory:implement` to retry". Without an open pull request that command starts a single-task run, as it does after a task run that lost its pull request.
- **Scope notes:**
  - `usageOf` changed for every caller: a push comment is parsed by the new code path as well. The three tests of Task 11 on it pass unchanged.
  - `decideTaskRunEnd` changed for a case outside the closing run: the last task run without a readable count, see Key Decisions.
  - `labels.md` and `README.md` still describe the end of a chain as it was. They are Task 19.2's.
  - No workflow, no lock file and no script changed.
- **Read next:**
  - `.github/factory/transitions.mjs`, `decideTaskRunEnd` — the order of its checks decides between `blocked`, the closing run, the cap and the next task run.
  - `.github/factory/transition-run.mjs`, `footerOf` and `usageOf` — the one place that decides whether a description counts as written, and a rewrite of code every task run uses.
  - `.github/factory/transition-run.mjs`, `endedRunOf` — the wiring for the kind `close`, which no test executes.

### Test Evidence

All commands ran on 2026-12-13 in the session sandbox, on the final state.

- `node --test .github/factory/*.test.mjs` → `tests 159`, `pass 159`, `fail 0`; before the task 139. Per file: `transitions.test.mjs` 53, `transition-run.test.mjs` 63, `github-access.test.mjs` 21.
- `awk 'length > 100'` over the seven `.mjs` files of the change → no line. Formatted by hand after `.prettierrc`; `prettier` is not installed in the working tree.
- `node --check` of `transitions.mjs`, `transition-run.mjs` and `run-comments.mjs` → no error.
- `rg 'dispatchTaskRun|nextTaskRun|TASK_RUN_WORKFLOW'` outside `docs/work/` → no hit.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Read on the fork, two calls of `gh api` without a login:

- The body of pull request 40, written by the dispatched run 48813630029 of Task 15, ends with `> Generated by [Fixture run of the factory](<run url>) · copilot · auto (Claude Sonnet 5.5) · \~17 AIC · ⌖ \~1 AIC · ⊞ 4.9K · [◷](<link to a search>)`, a line `> <sub>Add label <em>factory:probe</em> to run again</sub>` and two HTML comments.
- The comments of pull request 42, by the runs 49109473782 and 49110222210 of Task 18: `> Generated by [Factory implement](<run url>) · copilot · sonnet55 · \~66 AIC · ⌖ \~2 AIC · ⊞ 5.3K`, without a link to a search. The first of the two runs was started by a label and has no ` for #<issue>`.
- The form with ` for #<issue>` is taken from the log of Task 15; no body of that form was read in this session.

Temporary probes:

- A run of `transition-run.mjs start` and `end` against a stand-in for `gh` on the `PATH`, for the wiring of the kind `close`, was refused by the permission layer of the session before it ran. It created nothing.
- The new blocks of the plan lay in a file under `$TMPDIR` while they were spliced in; it is removed.

Not tested: `main` and `endedRunOf` for the kind `close`; everything on GitHub, which is Task 19.2.

### Acceptance Coverage

- **T19.1-AC-01** — passed: `transitions.test.mjs`, "T19.1-AC-01: a task run that did the last open task dispatches the closing run", "T19.1-AC-01: the cap does not hold back the closing run" and "T9-AC-04: after the tenth task run with a task open nothing is dispatched".
- **T19.1-AC-02** — passed: `transitions.test.mjs`, the rows "every task done" and "no plan" of the table of commands and "T19.1-AC-02: with every task done it is the closing run, whatever the command"; `transition-run.test.mjs`, the two tests of "start step of a closing run", "T12.1-AC-04" for `factory:plan` and "T10-AC-04" for a pull request without a plan.
- **T19.1-AC-03** — passed: `transitions.test.mjs`, the three tests of "end decision of a closing run" and "T19.1-AC-03: only a task run dispatches, so a closing run starts no further run"; `transition-run.test.mjs`, "end step of a closing run" and "outcome of a closing run"; `github-access.test.mjs`, "page of a pull request". That the end step hands the page it read to these functions is not tested, see Test Evidence.
- **T19.1-AC-04** — passed: `transition-run.test.mjs`, "T19.1-AC-04: the last task starts the closing run with the context of its chain", for the first, the ninth and the tenth task run, and "XC-06: a next run that cannot be started ends the chain as blocked", for a next task run and for the closing run.
- **T19.1-AC-05** — passed: `transition-run.test.mjs`, the start comment in both tests of "start step of a closing run", the outcome comment verbatim in "T19.1-AC-03: with its description on the draft it ends as review, with its usage", and "T19.1-AC-05: the comment of the last task says that the closing run starts".
- **XC-10** (contribution) — by test: "XC-06: factory-status:running stays only together with a dispatched next run" over every combination with the kind `close`, "XC-06: a run that did not reach its result never leaves factory-status:running" with the kind `close`, and the two tests on a last task run without a count and on a failed dispatch. Not seen live.
- **XC-11** (contribution) — by test: a closing run on a pull request that is no draft against the default branch, or whose title lost the prefix, ends blocked. That a run writes only to pull requests of the factory is the `safe-outputs` config of Task 19.2.
- **XC-13** (contribution) — by test: the rows "no open pull request" and "no plan" of the table of commands are unchanged, and the end decision of a single-task run names no run to dispatch.

### Open Issues

- The agent job does not run for the kind `close`, the prompt has no section for it and `safe-outputs` has no `update-pull-request`; until then a chain on this state ends blocked after its last task (→ Task 19.2)
- `labels.md` and `README.md` describe the end of a chain and the command on a finished plan as before this task (→ Task 19.2)
- The wiring of the end step for the kind `close` runs for the first time in a live check: `endedRunOf` reads the page and hands it to `closingOutcomeOf` and `usageOf` (→ Task 19.2)
- The footer below a description in a run started by a label, with ` for #<issue>`, was not read from a real body in this session (→ Task 19.2, whose first live check is a closing run by label)

### Context for Next Task

The interface Task 19.2 builds on:

- `transition_start` hands over `kind=close`, an empty `task` and `pr_number` for a closing run. The `if:` of the job `agent` has to name the kind.
- The end step calls `gh pr view <number> --json title,body,isDraft,baseRefName` for a closing run. The job `transition_end` has `pull-requests: read`.
- The description counts as written when a line of the body starts with `> Generated by [` and holds `](<RUN_URL>)`. The stub needs nothing for that: gh-aw adds the footer to a body an update writes.
- The title the stub sends has to start with `[factory] `, or the closing run ends blocked with the comment on a draft of the factory.
- The dispatch of the closing run is `dispatchRun` with the context of the last task run; the count `factory_task_run` is unchanged. `live-check.sh` sees it as one more run of `factory-implement`.

What a live check shows when the mechanics work:

- The comment of the last task run ends with "The plan has no open task left. The closing run starts by itself and writes the description of the pull request."
- "Started the closing run." with the link to the run, and at the end "The closing run wrote the description of pull request #<n>. Review the pull request.", followed by the usage and the link to the run.
- The job log of `transition_end` has a line `closing: {"descriptionWritten":…,"factoryDraft":…}` before the line `decision`.

What `labels.md` says today and this task changed:

- "Open pull request, plan without an open task": `factory:implement` now starts the closing run; `factory:plan` stays rejected.
- "Its commit is on the work branch and no task is open": the status stays `factory-status:running` and the closing run starts.
- "When someone finishes the last task by hand between two runs, the next run starts no agent and sets `factory-status:review`": that run is now the closing run.
- A last task run without a count of task runs ends `factory-status:blocked`.

State:

- Nothing is pushed. Local `master` is one commit ahead of `origin/master`, `f4b69f0`, the record of the live check of Task 18; the commit of this task comes on top.
- The fork is as Task 18 left it: issue 41 with `factory-status:review`, pull request 42 an open draft.

Gotchas:

- A run that is dispatched on a plan whose tasks are done is a closing run, whoever dispatched it and for whatever reason.
- A closing run started by a label builds no context, and it needs none.
- `gh api` reads of the public fork work inside the session sandbox once the command names `api.github.com` as an allowed host.

### Git State

`git diff --stat`:

```
 .github/factory/github-access.mjs       |  38 ++++--
 .github/factory/github-access.test.mjs  |  44 +++++-
 .github/factory/run-comments.mjs        |  39 ++++--
 .github/factory/transition-run.mjs      | 106 ++++++++++++---
 .github/factory/transition-run.test.mjs | 233 ++++++++++++++++++++++++++++----
 .github/factory/transitions.mjs         |  81 ++++++++---
 .github/factory/transitions.test.mjs    | 168 ++++++++++++++++-------
 docs/work/master/plan.md                |  98 +++++++++-----
 8 files changed, 642 insertions(+), 165 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/factory/transitions.mjs
 M .github/factory/transitions.test.mjs
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-19.1-closing-run-decision.md
```

HEAD is `f4b69f0`, one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code f40366dd-ad06-404d-8f22-f86e464e07d6 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/f40366dd-ad06-404d-8f22-f86e464e07d6.jsonl
