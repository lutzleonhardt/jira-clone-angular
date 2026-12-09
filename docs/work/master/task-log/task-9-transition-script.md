# Task 9 — Add the transition script as a tested decision

### Task

Wrote the decision of the transition table as pure functions in `.github/factory/transitions.mjs` with a test: which run starts for an issue, which task is next, and which status label stands at the end of a run.

### Status

DONE

No workflow calls the script yet; Task 10 adds the layer that reads the facts and writes labels and comments. No independent review has been performed.

### Runtime model

The module holds no state. The diagram shows the life of an issue as the two decisions fix it; the labels and the dispatch are written by the caller.

```mermaid
flowchart TD
  L(["command label, set by a human"]) --> S
  D(["run n+1, dispatched by the chain"]) --> S
  S{"decideStart"}
  S -->|"label with status running, or dispatch without it"| IG["ignore: nothing changes"]
  S -->|"label at an open pull request without an open task, or unknown vocabulary"| RJ["reject: comment, status kept"]
  S -->|"dispatch without an open pull request"| SB["settle: blocked, no agent"]
  S -->|"dispatch without an open task"| SR["settle: review, no agent"]
  S -->|"run: plan, single-task or task"| R["agent runs, the caller has set factory-status:running"]
  R --> E{"decideEnd"}
  E -->|"plan run: plan on the moved branch of an open pull request"| YT["your-turn"]
  E -->|"single-task run: pull request open. Task run: task done, none open"| RV["review"]
  E -->|"result not reached, unknown kind of run, or broken count"| BL["blocked"]
  E -->|"task run: task done, task open, tenth run or later"| YC["your-turn and a comment"]
  E -->|"task run: task done, task open, count below ten: status stays running"| D
```

### Files Modified

- `.github/factory/transitions.mjs` (new) — `planProgress`, `decideStart`, `decideEnd` and the constant `MAX_TASK_RUNS`; no imports
- `.github/factory/transitions.test.mjs` (new) — 47 tests in 7 suites, run with `node --test`
- `docs/work/master/task-log/task-9-transition-script.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble, the block of Task 9 and the two lines of XC-05 and XC-06 for the briefing; the block of Task 10 after the implementation, for the user's question how the script will be called
- `docs/work/master/task-log/task-8-probe-runtime-assumptions.md`; `docs-second-slice-spec-and-plan.md` and `task-2-gate-script.md`, Key Decisions and Review Focus
- `.github/factory/gates.mjs`, `.github/factory/gates.test.mjs` — the pattern
- `.github/factory/README.md`, `.github/factory/labels.md`, `.github/workflows/factory-implement.md` (the jobs `label_start` and `label_finish`)
- `.prettierrc`, `.editorconfig`, `handoff.md`, `docs/improvements.md`

### Key Decisions

Decided by the user in the briefing:

- **A dispatched run with `factory-status:running` and without an open pull request starts no agent and settles the issue as `factory-status:blocked`.** The plan block knows only "open task or not" for a dispatched run. Read literally, a task run would start although its push has no target (about 18 credits, then blocked), and with no readable plan the issue would get `factory-status:review` without a pull request. Rejected: the literal reading.
- **An unknown kind of run at the end is `factory-status:blocked` without a dispatch.** T9-AC-05 says "rejected, never run", but at the end the run is over. Rejected: changing nothing, which could leave `factory-status:running` on the issue, and then every command is ignored (XC-06).

Made while building; the briefing listed them as assumptions and the user approved it as a whole:

- **The module exports functions only and has no command-line part.** Task 10 adds the access layer and the entry point.
- **Vocabulary comes first.** An unknown status label, trigger or command is rejected with a comment before any other rule, so a label event with an unknown command on a running issue is rejected, not ignored.
- **A dispatched run does not read the command.** A chain belongs to `factory:implement` by definition, and the plan names no command for a dispatch.
- **The station is read from the pull request first.** Without an open pull request a plan left on the work branch does not count: `factory:plan` starts a plan run and `factory:implement` a single-task run.
- **A plan-run decision does not say whether the run creates the pull request or updates the plan.** The caller holds `pullRequestOpen`, which is the difference between the two cells of the table.
- **The task heading is read literally.** A line that starts with `## Task <number>` is a task when the number ends at a colon, at white space or at the end of the line; the title is the text after the colon and empty without one. `## Task 10x` and `## Task 7.1.2` are no tasks. A matching line inside a code block counts as a task, as it does for the `grep` of the casefile skills.
- **A plan without a task heading is a plan.** At the end of a plan run it gives `factory-status:your-turn`, as instruction 5 says; at the start both commands are then rejected with the comment for "no open task".
- **The count of task runs is checked where a dispatch is decided.** A count of ten or more gives `factory-status:your-turn` with the cap comment. A count that is no whole number from 1 on gives `factory-status:blocked`: with `NaN` the comparison with the cap would never be true and the chain would have no end. The briefing said only "dispatches nothing"; blocked was chosen because the cap comment would state a count that was never reached.
- **Five comment texts live with the decision:** unknown trigger or command, unknown status label, open pull request without a plan, plan without an open task, and the cap. The last row of the table got two texts, by cause, so that the comment can say which one applies. `ignore` and `settle` carry no text.
- **`branchMoved` is a fact the caller supplies,** like `pullRequestOpen`. Rejected: two commit SHAs as input, which would move one string comparison into the module and the "no branch before" case with it.
- **The start decision is a union by `action`, the end decision one flat record** (`status`, `nextTaskRun`, `comment`). T9-AC-03 asks every end decision for a status and for whether a run is dispatched, so every end decision has both fields.
- **The end decision returns the count of the next run** (`nextTaskRun`), not a flag, so that the whole cap rule is in the tested function.
- **Booleans are read by truthiness and not validated.** The plan lists command, status label and kind of run as vocabulary; the caller builds the facts as JSON.
- **The test spells out its expectations** and computes none with the module: the table as eight rows, the stations as four sets of facts (the last row of the table has two causes). Test names carry the AC ID. A helper builds every combination of the listed values, which keeps the loops flat.
- **No document was changed.** Task 10 rewrites `labels.md` and the label section of the README around the new table.

The user asked what a dispatched run is and how the script will be called. Both answers are in the plan (Key Discoveries of Task 9, instruction 1 of Task 10); no decision followed from them.

### Review Focus

- **Behavior claims:**
  - For every combination of trigger, command, status label and station, `decideStart` returns the outcome of the table: `factory-status:running` ignores a command label, a dispatched run needs it, and no other status label changes the outcome.
  - A task is done only by a commit subject that starts with `task-<number>:`; the next task is the first heading without one, in the order of the headings.
  - No end decision keeps `factory-status:running` without dispatching a next run, and no count dispatches an eleventh run.
- **Plan deviations:**
  - Instruction 4, "With an open task it is the task run for that task. Without one it starts no agent, and the issue is settled as after a last task" → in front of both: without an open pull request the issue is settled as blocked → approved, see Key Decisions.
  - T9-AC-05, "a kind of run that is not part of the vocabulary is rejected, never run" → at the end: `factory-status:blocked`, nothing dispatched → the run is over; approved.
  - Instruction 6 names the cap only → additionally a count that is no whole number from 1 on ends blocked → a broken count must not make a chain endless.
  - Instruction 3 gives a comment text to the rejection → the cap decision carries its comment text too → instruction 6 asks for the comment and names no author.
  - T9-AC-05 names command, status label and kind of run → an unknown trigger is rejected as well → "anything the table does not list is rejected".
- **Assumptions / choices:**
  - A label event with an unknown command on a running issue is rejected with a comment. The plan has both rules and no order.
  - `## Task 4 no colon` is a task without a title: "a line that starts with", not "a line that is".
  - A reverted task stays done: the subject `Revert "task-1: …"` does not finish Task 1, but the original commit is still on the branch.
  - Formatting follows `gates.mjs` by hand; no line is longer than 100 columns. Prettier is not installed (see the improvements register, from Task 2).
  - Tested with Node 20.20.2; the runner has Node 24. The module uses nothing newer than `??` and `Array.prototype.flatMap`.
- **Scope notes:** None.
- **Read next:**
  - `.github/factory/transitions.mjs`, `decideStart` — the order of the guards: status vocabulary, dispatch, trigger and command, running, table.
  - `.github/factory/transitions.mjs`, `decideTaskRunEnd` — the four checks in front of a dispatch, and why the count check comes after "no task open".
  - `.github/factory/transitions.mjs`, `parseTaskHeading` — the boundary after the task number.

### Test Evidence

All on the final code, Node 20.20.2, inside the session sandbox, which has no `gh` login.

- `node --test .github/factory/transitions.test.mjs` → `tests 47`, `suites 7`, `pass 47`, `fail 0`, about 0.1 s.
- The same with `PATH=/nonexistent GH_TOKEN=` and the full path of `node` → `pass 47`, `fail 0`: neither `gh` nor `git` can be found.
- `grep -n -E '^\s*import |require\(|process\.|fetch\(' .github/factory/transitions.mjs` → no match. The test imports `node:assert`, `node:test` and the module.
- `awk 'length > 100'` over both files → no line.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probe, never in the repository: a Node script in the session's scratch directory copied the module and the test, changed one rule per copy and ran the test. 21 changes, each made at least one test fail; run again after the last edits with the same result. The changes: the prefix without its colon; the cap one run later; no check of the count; a dispatched run that ignores the pull request; a dispatched run without the need for running; a labeled run not ignored by running; an unknown kind of run treated as a task run; no boundary after the task number; a plan run that ignores the moved branch, and one that ignores the pull request; a single-task run that always ends as review; an unknown status label, command or trigger accepted; the next task by number instead of by heading; a finished plan not rejected; `factory:plan` with an open task starting a task run; a task run not blocked when its task is open; review skipped when no task is open; the kind `none` setting a status; a title that keeps its colon. The first form of the probe, a shell command with `perl`, was denied by the permission check of the session and never ran.

Not tested: Node 24; Prettier; any caller of the functions.

### Acceptance Coverage

- **T9-AC-01** — passed: suites `start decision for a command label` (eight tests for the rows of the table, each over the four statuses that are not running; one for running at every station) and `start decision for a dispatched run`.
- **T9-AC-02** — passed: suite `open task`, the five tests with the ID: first heading without its commit, a skipped task, point numbers, longer numbers, the prefix at the start of the subject.
- **T9-AC-03** — passed: suite `end decision`, seven tests with the ID for plan run, single-task run, task run and a run that did not start.
- **T9-AC-04** — passed: `T9-AC-04: after the tenth task run with a task open nothing is dispatched` and `T9-AC-04: the ninth task run still dispatches the tenth`.
- **T9-AC-05** — passed: suite `vocabulary of the start decision` for command, status label and trigger; `T9-AC-05: a kind of run outside the vocabulary ends blocked and dispatches nothing` for the end, in the reading the user approved.
- **T9-AC-06** — passed: the run with an empty `PATH` and without a token, and a module without imports.
- **XC-05, XC-06** (contribution) — passed for the decision: suite `status labels across every end decision`, over the 1600 combinations of end facts the test lists.

### Open Issues

- The decision for a dispatched run without an open pull request (`settle` with `factory-status:blocked`) carries no comment, so the issue does not say why the chain stopped (→ Task 11)
- Instruction 1 of Task 10 lets the layer post "the comment of a rejected or ignored command"; the decision `ignore` carries no text, and T10-AC-03 asks only for "no agent run, status as it is" (→ Task 10)

### Context for Next Task

The interface, all in `.github/factory/transitions.mjs`:

- `planProgress(planText, commitSubjects)` → `{ tasks: [{ number, title }], nextTask }`. Numbers are strings as written in the heading.
- `decideStart({ trigger, command, status, pullRequestOpen, planText, commitSubjects })` → one of `{ action: 'run', kind: 'plan' | 'single-task' }`, `{ action: 'run', kind: 'task', task }`, `{ action: 'ignore' }`, `{ action: 'reject', comment }`, `{ action: 'settle', status }`.
- `decideEnd({ kind, task, taskRun, pullRequestOpen, branchMoved, planText, commitSubjects })` → `{ status, nextTaskRun, comment }`; `status: null` means "leave the labels".
- `MAX_TASK_RUNS` is 10.

What the layer of Task 10 has to supply:

- `trigger` is `'label'` or `'dispatch'`, not the event name: `issues` and `workflow_dispatch` are rejected.
- `status` is the one status label of the issue or `null`. What to pass for an issue with two status labels is not settled; any string outside the vocabulary is rejected.
- `pullRequestOpen` and `branchMoved` must be real booleans: the string `"false"` counts as true.
- `taskRun` must be a number. A dispatch input arrives as a string, and a string ends a task run that would dispatch as blocked.
- At the end, `kind` is the kind of the start decision, and `'none'` after `ignore`, `reject` and `settle`. `task` is `task.number` of the start decision.
- `action: 'run'` means the layer sets `factory-status:running`; no start decision names that label.
- A plan-run decision does not say "create" or "update": read `pullRequestOpen`.
- Only `reject` and the cap carry a comment text. The comments for blocked, for a finished task and after a plan run are the layer's; `planProgress(...).tasks` is the list for the comment after a plan run.

Gotchas:

- Task 10 puts the access layer "next to the decision" in the same file. The module has no imports today, and T9-AC-06 rests on that: after Task 10 the decision test must still run without `gh` and without network.
- The test is run by hand, like the gate's: `node --test .github/factory/transitions.test.mjs`.
- The proposals of Task 8 for the block of Task 10 are not in the plan yet, above all dropping `max-daily-ai-credits: 3000` from instruction 3. See the log of Task 8, Context for Next Task.

### Git State

`git diff --stat`: no output; both files of the task are new and untracked.

`git status --short -- .github docs handoff.md`:

```
?? .github/factory/transitions.mjs
?? .github/factory/transitions.test.mjs
?? docs/work/master/task-log/task-9-transition-script.md
?? handoff.md
```

HEAD is `fed7cba`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`. `handoff.md` is the leftover of the spec session and no part of this task.

### Sessions

- claude-code edce08d8-680e-45f6-87bd-ea6aba477051 (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/edce08d8-680e-45f6-87bd-ea6aba477051.jsonl
