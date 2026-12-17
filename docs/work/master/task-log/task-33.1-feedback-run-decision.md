# Task 33.1 — Add the decision for the feedback run

### Task

Gave `factory:implement` the decision for the short way of feedback: with an unread comment on a pull request with a plan the start step decides a new kind of run, the feedback run, and its end step starts the chain, the closing run, or ends `factory-status:blocked`. Decision, wiring of the two steps, comments and tests; no workflow.

### Status

DONE

The five instructions of the block are done in three scripts and two test files. Nothing is pushed. No independent review has been performed.

This task alone does not run on GitHub: the agent job of `factory-implement` does not start for the kind `feedback` before Task 33.2, so `factory:implement` with an unread comment would end `factory-status:blocked` on this state. Its commit is pushed together with the one of Task 33.2. `endedRunOf` and `main` read the environment of a job and are run by no test; the live check of Task 33.2 is the first run of that wiring.

### Runtime model

`factory:implement` by label from this task on. New against the model in the log of Task 19.1 is a second kind of run whose end starts a run: the feedback run, which builds the context of its chain itself because a label started it. The agent part is Task 33.2.

```mermaid
sequenceDiagram
  participant H as Human with write access
  participant S as transition_start
  participant A as Agent (Task 33.2)
  participant E as transition_end
  participant N as Next run of the chain
  H->>S: applies factory:implement to the issue
  S->>S: reads the facts and counts the unread comments
  alt no pull request, or a pull request without a plan
    S->>S: the single-task run or the rejection, as before
  else a plan and no unread comment
    S->>S: the first open task or the closing run, as before
  else a plan and an unread comment
    S->>S: kind feedback, factory-status:running, the start comment
    S->>A: outputs kind, pr_number, head and unread_comments
    A->>A: works the comments into the plan, one commit on the work branch
    E->>E: reads the work branch and builds the context of the chain from the label event
    alt no new commit, no pull request or no plan
      E->>E: blocked, the comment names the command to retry, nothing is dispatched
    else a new commit, the plan has an open task
      E->>N: dispatch with factory_task_run 1, running stays
    else a new commit, the plan has tasks and none open
      E->>N: dispatch of the closing run with the context unchanged, running stays
    else a new commit, the plan names no task
      E->>E: review, "The chain ended", nothing is dispatched
    end
    opt the dispatch fails, or the run has no context of its chain
      E->>E: blocked, "its next run could not be started"
    end
    N->>N: its start reads no count of unread comments, so it is never a feedback run
  end
```

The feedback run is no task run: the chain it starts may make ten task runs. Its end reads the work branch alone and no count of unread comments. A comment a human writes while the chain runs stays unread until the next command.

### Files Modified

- `.github/factory/transitions.mjs` (modified) — the kind `feedback` in `StartDecision` and `EndFacts`; `decideCommand` is now `decidePlanCommand` and `decideImplementCommand`, and the second one decides the feedback run; `decideFeedbackRunEnd` and its case in `decideEnd`; three comments on what counts as a task run
- `.github/factory/transitions.test.mjs` (modified) — two cells of the table of commands; the start decision with and without an unread comment, on a plan without a task, without a pull request or a plan, and for a dispatched run; the suite "end decision of a feedback run" with seven tests; the kind `feedback` in the combinations of XC-05 and XC-06, and one test for XC-21
- `.github/factory/transition-run.mjs` (modified) — `CHAIN_KINDS` and `PUSHING_KINDS`: `endedRunOf` builds the context of a chain for a feedback run as well, and `usageOfRun` reads its usage; `dispatchNextRun` dispatches nothing without a context and ends as after a failed dispatch
- `.github/factory/transition-run.test.mjs` (modified) — the suites "start step of a feedback run" with six tests and "end step of a feedback run" with ten; the kind `feedback` in the test of XC-06
- `.github/factory/run-comments.mjs` (modified) — the start comment and the outcome comment of a feedback run, `feedbackRunText`; `blockedText` names the feedback run; `afterFinishedTask` is now `whatFollows`
- `docs/improvements.md` (modified) — one new entry: a comment that counts as unread and that no run names in the plan holds `factory:implement` at the feedback run
- `docs/work/master/task-log/task-33.1-feedback-run-decision.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 33.1; the headings of the tasks; by search the lines of XC-18, XC-21 and XC-23
- `docs/work/master/task-log/task-32-plan-run-reads-pull-request-comments.md` in full, as the predecessor; of `task-19.1-closing-run-decision.md` the lines 1 to 118 and 153 to 194; of `task-31-plan-run-on-finished-plan.md` the Key Decisions, the Open Issues and the Context for Next Task; the headings of `task-11-chain-task-runs.md`
- `.github/factory/transitions.mjs`, `transition-run.mjs`, `run-comments.mjs` and `run-costs.mjs` in full; of `transitions.test.mjs` everything but the suite "open task"; of `transition-run.test.mjs` the helpers, the suites of the start step, "end step" and "end step of a task run"
- `.github/workflows/factory-implement.md`, the jobs `agent`, `transition_start` and `transition_end`; by search where `labels.md` and the README of the factory speak of feedback; the head of `docs/improvements.md` and its entries on comments

### Key Decisions

Decided by the user, with the go-ahead on the briefing:

- **A plan that names no task takes `factory:implement` with an unread comment as a feedback run.** It supersedes the decision of Task 31 for this case, where `factory:implement` stayed rejected on such a plan: instruction 1 says "whether the plan has an open task or none", and the comment may give the plan its first tasks, as it does for `factory:plan`. Without an unread comment the command is still rejected there. Rejected: to keep the rejection and let the comment wait for `factory:plan`.
- **A feedback run that leaves a plan without a task ends `factory-status:review`** with the comment of a dispatched run on such a plan, "The chain ended: this issue has no open task left.", and dispatches nothing. Rejected: to dispatch a run whose start settles the same without an agent, below a comment that had announced the closing run.
- **The wording of the comments,** as proposed:
  - start: "Started the feedback run, which works the unread comments into the plan.";
  - a changed plan: "The feedback run worked the unread comments into [the plan](…)." and then the sentence a task run uses, "The next task run starts by itself." or the one on the closing run;
  - no result: "The feedback run ended without a new commit that changes the plan on the branch of an open pull request, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry.";
  - a failed dispatch: the sentence on the changed plan and then "The chain stopped: its next run could not be started. Apply `factory:implement` to continue."

Named in the briefing and not commented on by the user:

- **Nothing is built for a comment that counts as unread and that no feedback run names in the plan.** Every `factory:implement` then starts a feedback run that ends blocked. The block takes it: the count decides the kind of run and nothing more. The case is an entry of the register.
- **`labels.md` and the README of the factory are not touched.** They say that feedback takes two commands and that `factory:implement` reads no comment. The briefing took them as Task 33.2's, as Task 19.2 had the documents of the closing run; the session did not read the block of Task 33.2.
- **A run without the context of its chain dispatches nothing.** The guard stands in `dispatchNextRun`, which ends as after a failed dispatch.

Made while building:

- **`decideCommand` is split by command,** into `decidePlanCommand` and `decideImplementCommand`. The function had nine branches for two commands whose rules now differ at every station with a plan; one more condition on top would have made it the hardest function of the module to read. What `factory:plan` starts is unchanged, and the table of commands holds it.
- **The guard for a missing context is no part of the decision.** `decideTaskRunEnd` reads the count of task runs and so learns that a run has no context. The feedback run has no count to read, and "cannot tell which task run of its command it is" would be false of it. `dispatchNextRun` already turns a failed dispatch into blocked, and a dispatch without a context is one that would fail gh-aw's role check, after which no job marks the issue. The guard holds for every kind of run; a task run never reaches it, because its decision ends blocked first.
- **The first task run after a feedback run gets the count 1 from the decision,** `nextRun: { kind: 'task', taskRun: 1 }`, whatever the context of the feedback run holds. `chainContext` is unchanged: a run started by a label builds a context with `factory_task_run` `1`, and a closing run that a feedback run starts receives it and does not read it.
- **One text for a feedback run without its result,** whether the commit, the pull request or the plan is missing. "A new commit that changes the plan on the branch of an open pull request" holds for the three, as the text of a plan run does.
- **`feedbackRunText` tells the two blocked ends by the comment of the decision:** blocked without a comment is the run that did not change the plan, blocked with one is the failed dispatch after a changed plan.
- **`afterFinishedTask` is renamed to `whatFollows`,** because the feedback run takes the same sentence on the next run.
- **`usageOfRun` reads the usage of a feedback run.** It pushes, so gh-aw comments the push on the pull request. Its end comment then states the usage on the issue, where `run-costs.mjs` finds it for the description.
- **The output `plan_run` stays empty for a feedback run.** It says `first` or `later` for a plan run of `factory-plan`; a feedback run always has a pull request, and what its agent is told is Task 33.2's.
- **Instruction 5 needed no change.** The start step counts the unread comments in both workflows since Task 31, and `github-access.mjs` is untouched.
- **The end of a feedback run reads no count of unread comments,** so `transition_end` of `factory-implement` needs no `UNREAD_COMMENTS`. It needs `HEAD_BEFORE`, which that job does not have today; see Context for Next Task.
- **No test runs `main` or `endedRunOf`,** as for the other kinds of run.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

### Review Focus

- **Behavior claims:**
  - `factory:implement` by label on an open pull request with a plan starts the feedback run when at least one comment is unread, with a task open, with every task done and with a plan that names no task. Without an unread comment, without a pull request, on a pull request without a plan, with `factory-status:running` and for a dispatched run the decision is the one of before this task.
  - A feedback run ends `factory-status:running` only together with a run it dispatched: the first task run of a chain, with the count 1, when the plan has an open task, the closing run when it has tasks and none open. Without a new commit on the work branch, without its pull request or its plan, after a failed dispatch and without a context it ends `factory-status:blocked`.
  - The start comment and every outcome comment of a feedback run name it, and the outcome comment of a changed plan says which run follows or why none does.
- **Plan deviations:**
  - Instruction 1, read against the decision of Task 31 that `factory:implement` stays rejected on a plan without a task → with an unread comment the feedback run starts there → the words of the instruction; user.
  - Instruction 2, two ends for a moved branch → a third: a plan that names no task ends `review` with a comment and dispatches nothing → a closing run needs a last task; user.
  - Instruction 4, "that the run ended without a change of the plan" → "without a new commit that changes the plan on the branch of an open pull request" → one text for a missing commit, pull request or plan; user.
  - Key Locations, `decideCommand` → split into `decidePlanCommand` and `decideImplementCommand` → see Key Decisions; session.
  - Key Locations, `chainContext` and `github-access.mjs` → both unchanged → a run started by a label already builds the context, and the count is read since Task 31.
  - Not in the block: `dispatchNextRun` dispatches nothing without a context, and `usageOfRun` covers the feedback run → no issue may stay `running` without a next run, and the cost of a feedback run counts in the description.
  - Size: the briefing named 5 files → 5, plus the register and this log.
- **Assumptions / choices:**
  - The end job of `factory-implement` gets the head of the work branch at the start as `HEAD_BEFORE`. Today it does not; without it every feedback run counts as one that moved the branch.
  - A feedback run started by a label finds `COMMAND`, `GITHUB_ACTOR`, `GITHUB_RUN_ID` and `GITHUB_WORKFLOW_REF` in its end job, as the first task run of a chain does.
  - gh-aw comments the push of a feedback run on the pull request with the footer of the run, as for a task run and a later plan run.
  - A feedback run that worked names every comment it read in the plan. The decision does not check it: one that moved the branch starts the chain, whatever the plan names.
- **Scope notes:**
  - The path of `factory:plan` through the start decision was rewritten without a change of behavior.
  - The guard in `dispatchNextRun` runs for every kind of run.
  - One test of Task 31 lost its last assertion, the rejection of `factory:implement` on a plan without a task while a comment is unread; one test of Task 19.1 now names two kinds that dispatch.
  - `labels.md` and the README of the factory describe `factory:implement` as before this task, which is false of this commit and true of `origin/master` until the push with Task 33.2.
  - `transition-run.test.mjs` has 1339 lines; the register holds its split since Task 30.
  - `docs/improvements.md` has one entry added.
- **Read next:**
  - `.github/factory/transitions.mjs`, `decideImplementCommand` and `decidePlanCommand` — the rewrite of the start decision for both commands; the order of the checks decides between the rejection, the feedback run, a task run and the closing run.
  - `.github/factory/transitions.mjs`, `decideFeedbackRunEnd` — the only end besides the one of a task run that keeps `factory-status:running`.
  - `.github/factory/transition-run.mjs`, `dispatchNextRun` and `endedRunOf` — the guard for a missing context, and the wiring for the kind `feedback` that no test executes.

### Test Evidence

On 2026-12-17, in the session sandbox, on the final state of the code.

- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`; before the task 231. By file: `transitions` 83, before 70; `transition-run` 98, before 82; `github-access` 31, `unread-comments` 18, `run-costs` 8 and `gates` 22, unchanged.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the five changed files: none, by `awk 'length > 100'`. Prettier is not installed in the working copy, so the files are formatted by hand after `.prettierrc`.

An earlier run failed as expected: after the change of the three scripts and before the change of the tests, `tests 231`, `pass 228`, `fail 3`, all in the suite "start decision for a command label". The command printed the name of the suite and not the names of the three tests; the three expectations the session then changed in that suite are the two cells of the table for `factory:implement` with an unread comment and the last assertion of the T31 test on a plan without a task.

Not run: a probe that changes one line of a copy of the scripts and runs the tests on the copy, for six lines of this task. The permission classifier of the session refused it twice, and the session did not go around the refusal. So no new test of the end step or of the comments was seen to fail against a wrong implementation. The script lies unused in the scratchpad of the session, `t33.1/mutate.sh`, outside the repository.

Not tested: everything on GitHub and everything with an agent. No start job has decided the kind `feedback`, no feedback run has run, and no end job has built the context of a chain for one. `endedRunOf` with `CHAIN_KINDS` and `usageOfRun` with `PUSHING_KINDS` are run by no test.

### Acceptance Coverage

- **T33.1-AC-01** — passed: `transitions.test.mjs` "T33.1-AC-01: an unread comment starts the feedback run, with a task open or none", "… on a plan that names no task an unread comment starts it as well", "… without an unread comment factory:implement decides as before" and "… a dispatched run is never a feedback run, whatever is unread", and the two cells of the table of commands; `transition-run.test.mjs`, the four tests with the ID in "start step of a feedback run".
- **T33.1-AC-02** — passed: `transitions.test.mjs` "T33.1-AC-02: with a moved branch and an open task it starts the first task run" and "… and no open task it starts the closing run"; `transition-run.test.mjs` "T33.1-AC-02: with an open task it starts the first task run and stays running" and "… without an open task it starts the closing run and stays running", which compare the dispatched context and the whole comment.
- **T33.1-AC-03** — passed: `transitions.test.mjs` "T33.1-AC-03: without a moved branch it ends blocked and names no run" and "… without a pull request or a plan it ends blocked and names no run"; `transition-run.test.mjs` "T33.1-AC-03: without a new commit it ends blocked and starts no run" and "… without its pull request or its plan it ends blocked the same way". That the end job knows the head of the start is Task 33.2's.
- **T33.1-AC-04** — passed: `transition-run.test.mjs` "T33.1-AC-04: a next run that cannot be started ends the chain as blocked", for the task run and the closing run, and "XC-21: without the context of its chain it starts no run and ends blocked".
- **T33.1-AC-05** — passed: `transitions.test.mjs` "T33.1-AC-05: the first task run counts as 1, whatever count the feedback run has" and "… after a feedback run a chain makes ten task runs"; `transition-run.test.mjs` "T33.1-AC-05: the task run it starts is the first of ten, and the tenth is the last".
- **T33.1-AC-06** — passed: the start comment as a whole in "T33.1-AC-01: the command with an unread comment starts it, with a task open"; the outcome comments as a whole in the tests of T33.1-AC-02, -03 and -04 and in "T33.1-AC-06: the usage of the run stands in its comment, above the link".
- **XC-18** (contribution) — at the level of the decision: a feedback run starts only while a comment is unread, which is while the plan does not name it, and with the count 0 the command decides as before; a feedback run that made no commit, and so named nothing, ends blocked and starts no chain. That a run names what it read is the work of the agent, Task 33.2.
- **XC-21** (contribution) — `transitions.test.mjs` "XC-21: a feedback run leaves factory-status:running only with a run to start" and the test of XC-06 over every combination of end facts, the kind `feedback` among them; `transition-run.test.mjs` "XC-21: without the context of its chain it starts no run and ends blocked" and the test of XC-06 with the kind `feedback`.
- **XC-23** (contribution) — `transitions.test.mjs` "XC-23: without a pull request or a plan an unread comment starts no feedback run" and the two rows of the table for "no open pull request, a comment unread"; `transition-run.test.mjs` "XC-23: without a pull request the command starts a single-task run as before".

### Open Issues

- The agent job of `factory-implement` does not run for the kind `feedback`, and the prompt has no section for it; until then the command with an unread comment ends blocked (→ Task 33.2)
- `transition_end` of `factory-implement` has no `HEAD_BEFORE`, and `transition_start` does not declare the output `head`: without both a feedback run that made no commit counts as one that moved the branch and starts the chain (→ Task 33.2)
- `labels.md` and the README of the factory say that feedback takes two commands and that `factory:implement` reads no comment (→ Task 33.2)
- The wiring of the end step for the kind `feedback` runs for the first time in a live check: `endedRunOf` builds the context and reads the usage (→ Task 33.2)
- Promoted: a comment that counts as unread and that no feedback run names in the plan holds `factory:implement` at the feedback run, which ends blocked each time (→ improvements register)

### Context for Next Task

The interface Task 33.2 builds on:

- `transition_start` hands over `kind=feedback`, an empty `task`, `pr_number`, an empty `plan_run`, `head` and `unread_comments` for a feedback run. The `if:` of the job `agent` names `single-task`, `task` and `close` today.
- The end step decides a feedback run from `KIND=feedback` and from `HEAD_BEFORE`. `factory-implement.md` maps neither the output `head` of the start step nor the variable; `factory-plan.md` has both since Task 31. `endedRunOf` reads a missing `HEAD_BEFORE` as empty, and then every head counts as moved.
- The end step builds the context of the chain with `chainContext` from `GITHUB_EVENT_NAME`, `GITHUB_RUN_ID`, `GITHUB_REPOSITORY`, `GITHUB_WORKFLOW_REF`, `GITHUB_ACTOR`, `COMMAND` and `ISSUE`, as for the first task run of a chain. `transition_end` of `factory-implement` has `COMMAND` and `ISSUE` in its `env`.
- The dispatch after a feedback run is `dispatchRun` with that context: with `factory_task_run` `1` for a task run, unchanged for the closing run. The start step of the dispatched run decides its kind from the plan.
- The usage of a feedback run is read from the comment gh-aw writes on the pull request for its push, as for a task run.

What a live check shows when the mechanics work:

- "Started the feedback run, which works the unread comments into the plan." with the link to the run.
- At the end "The feedback run worked the unread comments into [the plan](…)." and then "The next task run starts by itself." or "The plan has no open task left. The closing run starts by itself and writes the description of the pull request.", the usage and the link to the run.
- The job log of `transition_start` has `unread comments: <n>` above `decision: {"action":"run","kind":"feedback"}`; the start job of every dispatched run after it decides a task or the closing run, whatever it counts.
- The first task run after the feedback run is dispatched with `factory_task_run` `1`.

What `labels.md` and the README say today and this task changed:

- "Feedback takes two commands": `factory:implement` alone now works the comments into the plan and runs the new tasks.
- "`factory:implement` reads no comment: applied to a finished plan while a comment is unread, it starts the closing run": it starts the feedback run; without an unread comment it still starts the closing run, which stays the way to retry one that ended blocked.
- A plan with an open task and an unread comment: `factory:implement` starts the feedback run first, and the task run follows by itself.

State:

- Nothing is pushed. `origin/master` and local `master` are at `b18435e`; the commit of this task comes on top and waits for the one of Task 33.2.
- The fork is as the log of Task 32 left it: issue 55 with `factory-status:review`, pull request 57 with nine finished tasks and no unread comment.

Gotchas:

- A feedback run that moved the branch starts the chain even when the plan does not name every comment it had to read; the next `factory:implement` then starts a feedback run again.
- With an unread comment the agent cannot see, `factory:implement` starts neither an open task nor the closing run, and `factory:plan` ends blocked as well.
- `end()` of `transition-run.test.mjs` has the context of a first run by default; a test of a run without a context passes `context: {}`, and since this task such a run dispatches nothing, whatever its kind.

### Git State

`git diff --stat`:

```
 .github/factory/run-comments.mjs        |  28 ++++-
 .github/factory/transition-run.mjs      |  26 +++--
 .github/factory/transition-run.test.mjs | 191 +++++++++++++++++++++++++++++++-
 .github/factory/transitions.mjs         |  72 +++++++++---
 .github/factory/transitions.test.mjs    | 139 +++++++++++++++++++++--
 docs/improvements.md                    |   1 +
 6 files changed, 420 insertions(+), 37 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/factory/transitions.mjs
 M .github/factory/transitions.test.mjs
 M docs/improvements.md
?? docs/work/master/task-log/task-33.1-feedback-run-decision.md
```

HEAD is `b18435e`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 26a3492b-7347-44ac-8cdb-257aac892572 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/26a3492b-7347-44ac-8cdb-257aac892572.jsonl
