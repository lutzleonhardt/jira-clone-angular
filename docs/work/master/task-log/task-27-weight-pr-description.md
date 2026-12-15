# Task 27 — Weight the description of a pull request

### Task

Sort the description a closing run writes so that the decisions on behavior come first, keep the fix of a finding out of the decisions, and add what the logs hold and the description left out: the quality findings and the acceptance criteria that a log does not record as passed. A change of the stage skill `factory-close` and of the documents that describe a description.

### Status

DONE

Instructions 1 and 2 of the block are done: the skill, `labels.md`, `README.md` and the two entries of the improvements register.

Not done: instruction 3, the live check on issue 55 with the user's reading of the new description of pull request 57. It needs this change on `origin/master` and the user's go-ahead for the push and for the run. The row of `results.md` and what the user would still change come with it, in a second wrap-up. Until then five dry runs with a subagent stand for it. No independent review has been performed.

### Files Modified

- `.github/skills/factory-close/SKILL.md` (modified) — "Sources": two more sections of a task log and the line of a criterion in the plan. "Body": six parts in place of four; how a decision is sorted into one of two parts; a fix is no decision; quality findings and the order by state under "Findings"; the part "Not verified"; where an entry names its source
- `.github/factory/labels.md` (modified) — "The closing run": the table of the parts, who sorts a decision, and where a fix stands
- `.github/factory/README.md` (modified) — the paragraph that starts the review at the description names the parts in their order; the sentence that a description lists no quality finding is replaced
- `docs/improvements.md` (modified) — the entries of Task 20 on the first reading and of Task 22.2 on the quality findings are closed; one new entry on a mark for decisions in the task log
- `docs/work/master/task-log/task-27-weight-pr-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 27; the list of task headings; by search the item XC-24
- `docs/work/master/task-log/`: of `task-26-probe-screenshot-into-pull-request.md` the part from `Acceptance Coverage` to its end, as the predecessor; of `task-20-pr-description-from-logs.md` everything but `Git State`; of `task-22.2-quality-check-in-task-run.md` the part from `Acceptance Coverage` to `Context for Next Task`
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run"; of `.github/factory/README.md`, `.github/factory/results.md` and `docs/improvements.md` the lines a search for the description and the closing run found; of `.github/workflows/factory-implement.md` the list `skills:` and the prompt section "Closing run"
- `origin/factory/fq-55`: the creation log in full, `plan.md` up to its second task and its line of T4-AC-05, and of the five task logs the front matter and the sections `Own decisions`, `Review findings`, `Quality result`, `Quality findings` and `Acceptance Coverage`. `origin/factory/fq-56`: `Quality findings` and `Acceptance Coverage` of its two task logs
- The kit at the pin `f4a26f0`, through the API of GitHub: of `unattended/task-run/SKILL.md` the layout of a task log, the states of a quality finding and the status values of `Acceptance Coverage`
- On the fork, through the API without a login: pull request 57 with its title and its body
- The bodies and the reports of the five dry runs

### Key Decisions

Decided by the user, who approved the three recommendations of the briefing:

- **`registered` stands between `declined` and `fixed`.** The block names the order "open, accepted, declined, fixed". The kit has a third state of a quality finding, `registered`, for a finding that was in the code before the task and got a line in the register. T27-AC-03 holds as written: accepted before declined and fixed.
- **"Not verified" holds the text of the criterion.** An entry of `Acceptance Coverage` has the ID and the reason: "T4-AC-05 — partial (the store updates the `issue` input as in Task 3; not tested in the dialog spec)" does not say what is unverified. The closing run reads the one line of the plan that starts with the ID. This widens the source `plan.md` by single lines of the task blocks, where the block says "the two sections that are read in addition". Offered and not taken: the ID and the reason alone, to be judged in the live check.
- **Dry runs before the push,** as in Task 20: one on the logs of issue 55 as they are, one on a copy with entries made by hand for the states those logs do not hold.

Decided by the user later in the session:

- **The sorting rule keeps the words of the block.** The first dry run put 7 of 13 decisions under "Decisions on behavior", where the user's reading of pull request 57 had found four. On the session's proposal the rule was narrowed to "what a user of the application sees, or what code outside this work gets from it", in the skill, `labels.md` and `README.md`. A dry run on the same logs put the same seven there, and the user had the three files set back to "what a caller of the code gets".
- **The rule for an entry that cannot be placed stays.** By the report of the agent of that dry run, the unrounded fill "could be internal or visible", and "An entry you cannot place goes into the first part" decided it. The rule is the block's. Too much in the first part is the better error than a decision on behavior in the second.
- **What would sort better goes to the improvements register:** a mark in the task log, set by the task run, which knows whether a choice shows. That is a change of the kit, which the block rules out for this task.

Made while building:

- **"Not verified" takes every entry whose status is not `passed`.** The block says "not covered or only partly covered"; the kit has `partial`, `skipped` and `N/A`. The kit's rule for the body of a task commit draws the same line.
- **Without a line of the criterion in the plan, the entry holds the ID, the status and the reason.** A plan may list its criteria in another form than the kit's.
- **A third line for what a log lacks, `no quality check recorded`,** next to `no findings` and `no review recorded`. A log from before the pin `f4a26f0` has no section `Quality findings`, and `no findings` would say more than such a log holds. The line stands also for a task that has findings of a review: "whatever the other section holds". That clause came after the third dry run, whose agent had left the line out.
- **An entry of the creation log that leaves a choice to a task run is no decision.** Of the first two dry runs one left the entry "What an invalid estimate does on blur → left to the task run" out, the other put it under "Decisions on behavior".
- **Within a state the findings stand in the order of the tasks, and the three lines stand behind the findings.** Agents of dry runs asked both; both sentences state what the runs had done.
- **What a fix changed may come from the entry of `Own decisions` that records the fix,** so that leaving that entry out of the decisions loses nothing it says.
- **No rule for the order inside the two parts of decisions.** All five dry runs wrote the choices of the plan runs first and then the tasks in their order.
- **No rule for an entry without a reason.** One dry run wrote such entries as "<the choice>: (Task 1, D2)", with a colon in front of the bracket; the four others did not.
- **`README.md` is changed as well.** It is not among the Key Locations. Its paragraph on the review names the parts, and it said that a description lists no quality finding.
- **The two entries of the register are closed before the live check.** The block says this task closes them. Task 20 waited for a run with the skill; here the user approved the change of the file with the briefing.
- **The entry of Task 20 is closed with what it leaves open:** a limit that a log states outside `Acceptance Coverage`, such as "Not checked in a browser", has no place in a description. No new entry for it: a log at the pin records such a limit as the reason of a `partial` criterion.
- **Five dry runs instead of two.** Two more on the fixture after single sentences of the skill had changed, and one on the logs of issue 55 for the narrower rule.

No correction is recorded: no review ran, and the user corrected nothing.

### Review Focus

- **Behavior claims:**
  - A closing run writes six parts. The decisions that change what a user sees or what a caller gets stand under a heading of their own, in front of all other decisions, and the fix of a finding stands under "Findings" only. Seen in dry runs, not in a run on GitHub.
  - "Findings" holds the findings of the reviews and of the quality checks in one list by state: open, accepted, declined, registered, fixed. Seen in three dry runs on a fixture.
  - "Not verified" names every criterion a log does not record as `passed`, with its text from the plan and the reason of the log, and says `none` otherwise. Seen in dry runs.
- **Plan deviations:**
  - Instruction 1, the order "open, accepted, declined, fixed" → `registered` between declined and fixed → the kit's third state of a quality finding; user.
  - Instruction 1, "the two sections that are read in addition" → also the line of a listed criterion in the plan → an entry of a log does not say what the criterion is; user.
  - Instruction 1, "not covered or only partly covered" → every status but `passed` → the four values of the kit.
  - Instruction 1, "Findings" → a third line, `no quality check recorded` → logs older than the pin have no such section.
  - Instruction 1 → three sentences more: a choice left to a task run is no decision, the order within a state, the place of the three lines → asked by the dry runs.
  - Instruction 3, the live check and the row of `results.md` → not yet → they need the push.
  - Key Locations → also `.github/factory/README.md`; `.github/factory/results.md` is untouched so far.
- **Assumptions / choices:**
  - A subagent on Claude Sonnet in a workspace of depth 1 follows the skill as the agent of a run on Copilot CLI with `claude-sonnet-5.5` does. That held between the dry run and the live check of Task 20.
  - The sorting is a judgment of the agent. Both dry runs on the logs of issue 55 agree on the same seven, which says nothing about other logs.
  - gh-aw passes the new parts as it passes the old ones: plain Markdown. The dry runs wrote `"<n>h"` under "What was done", which gh-aw may rewrite as an HTML tag; the body of the real run of 2026-12-14 has no such text. Not from this change.
- **Scope notes:**
  - No script, no test, no workflow source and no lock file changed; a lock file holds the path of the skill only. The end step of a closing run finds gh-aw's footer and does not depend on the parts.
  - The pull request of a single-task run keeps its five-part body.
  - `docs/improvements.md` has one new entry, on the mark for decisions.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, "Body", the bullets "Decisions on behavior and Other decisions" and "Findings" — the whole behavior of the agent is these lines, and no test runs them.
  - `.github/factory/labels.md`, the table under "The closing run" — whether it says what the skill says.
  - This log, the body of dry run A against the body of pull request 57 before this task — what a reader gains.

### Test Evidence

All on 2026-12-15 in the session sandbox, on the final state unless noted.

- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. No script and no test changed.
- `git diff --quiet -- .github/workflows` → exit 0: no source and no lock file changed, so nothing was compiled.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

The dry runs. Each is a subagent of the session on Claude Sonnet with a fresh context. Its prompt is the section "Closing run" of the workflow prompt with the values of issue 55 filled in; it reads the skill from a copy outside the workspace and writes the title and the body to files in place of the call of `update_pull_request`. A workspace is built as the checkout of a run builds it: `git init`, a `file://` remote, one fetch with `--depth=1` of `master` and of `factory/fq-55`. Every run wrote the title `[factory] Time tracking for issues` and no comment.

| Dry run | Logs | Skill | Outcome |
|---|---|---|---|
| A | `origin/factory/fq-55` at `6727c0e`, as they are | the first text of this task | 7 entries under "Decisions on behavior", 6 under "Other decisions"; 9 findings by state and `Task 5: no findings`; one entry under "Not verified" |
| B | the fixture | the first text | the order open, accepted, declined, registered, fixed; `Task 1: no quality check recorded` as the last line; `none` under "Not verified"; the entry of the creation log that leaves a choice to the task run stands under "Decisions on behavior" |
| C | the fixture | with the sentences on a choice left to a task run, on the order within a state and on the place of the three lines | that entry is left out; the order as in B; no line `no quality check recorded` for task 1 |
| D | the fixture | the final text | that entry is left out; the order as in B; `Task 1: no quality check recorded` behind the findings; `- none` under "Not verified" |
| E | `origin/factory/fq-55`, as they are | the final text with the narrower sorting rule, which was taken back | the same 7 and 6 entries as A; the findings and "Not verified" as A |

The fixture is a commit on a local copy of the work branch, made by a script. It changes four logs: the log of task 1 loses `Quality result` and `Quality findings`, as a log from before the pin; F1 of task 3 is `open` in place of `declined`; the log of task 4 gets a finding `Q2 (accepted)`, and its T4-AC-05 is `passed`; `Quality findings` of task 5 holds a finding `Q1 (registered)` in place of `none`.

The parts of the body of dry run A that this task changes:

````markdown
## Decisions on behavior

- Cancel button and blocked save on invalid input in the dialog: added, because the spec names only "Done" (plan)
- The fill is a raw, unrounded percentage: the later templates may round (Task 1, D2)
- A remaining time of 0 counts as a remaining time, only empty means "without"; time spent 0 counts as none (Task 1, D3)
- An invalid estimate is not saved and the field is reset to the issue's value, with no error mark (Task 2, D2)
- An empty estimate input saves `estimate: null`, which `JIssue.estimate` (typed `number`) accepts under the repository's non-strict typing (Task 2, D3)
- The bar width is bound as `fillPercent` percent, unrounded, as the function returns it (Task 3, D3)
- An estimate of 0 counts as no estimate on the card (plan default) (Task 5, D2)

## Other decisions

- The pure function lives in `src/app/interface/time-tracking.ts`: the spec names no place and the interface folder holds model code with specs (plan)
- Cut into five tasks (function, estimate field, section, dialog, card): one goal each; the dialog depends on the section, the section on the function (plan)
- The output is named `clicked`; the host element gets `cursor-pointer` and a click handler that emits it (Task 3, D2)
- The detail view `.ts` and `.html` are touched as well to wire `(clicked)` to the dialog; the plan named only the `issue-time-tracking` files (Task 4, D1)
- `parseHours` and the browser `badInput` check are reused from `issue-estimate.component.ts` (Task 4, D2)
- The card text is a getter on the component, tested as a class like the other specs of the repo, since there is no TestBed rendering (Task 5, D3)

## Findings

- Task 1, F2, declined: the briefing shows optional parameters while the code requires them. Theoretical reach; the briefing is never rewritten, and the parameters accept `undefined`.
- Task 3, F1, declined: the spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Task 3, F2, declined: unused import `SimpleChange` in the spec. Tidiness only.
- Task 1, F1, fixed: D3 (remaining 0 counts as remaining) had no test. A test `counts a remaining time of 0 as a remaining time` was added.
- Task 2, F1, fixed: unparsable text in a number input reads as empty and would delete the estimate. `onBlur` takes the input element and treats `validity.badInput` as invalid; a test was added.
- Task 2, Q1, fixed: Complex Conditional in `parseHours`, 2 complex conditional expressions, introduced. The emptiness test is the new function `isEmpty`; the second measurement holds no finding.
- Task 3, F3, fixed: the clickable section is not reachable by keyboard. `role="button" tabindex="0" (keydown.enter)` was added on the div.
- Task 4, F1, fixed: `openTimeTrackingModal()` and the `(clicked)` wiring have no test. The test `opens the time tracking dialog with the issue` was added in `issue-detail.component.spec.ts`.
- Task 4, Q1, fixed: Complex Method in `IssueTimeTrackingModalComponent.done`, cc = 9, introduced. The parsing of a field is the new function `parseField`; the second measurement holds no finding.
- Task 5: no findings

## Not verified

- Task 4, T4-AC-05, partial: After saving, the section shows the new texts and bar fill. The store updates the `issue` input as in Task 3; not tested in the dialog spec.
````

"Findings" and "Not verified" of the body of dry run D:

````markdown
## Findings

- Task 3, F1, open: the spec checks component state, not the rendered template. The fix is large and of high benefit.
- Task 4, Q2, accepted: Complex Method in `IssueTimeTrackingModalComponent.ngOnInit`, cc = 10, introduced. The smallest fix splits the setup of the form across two functions that the template reads together.
- Task 1, F2, declined: the briefing shows optional parameters while the code requires them. Theoretical reach; the briefing is never rewritten, and the parameters accept `undefined`.
- Task 3, F2, declined: unused import `SimpleChange` in the spec. Tidiness only.
- Task 5, Q1, registered: Complex Method in `IssueCardComponent.ngOnChanges`, cc = 11, existed before the task. It was added to the improvements register.
- Task 1, F1, fixed: the choice that a remaining time of 0 counts as a remaining time had no test. A test `counts a remaining time of 0 as a remaining time` was added.
- Task 2, F1, fixed: unparsable text in a number input reads as empty and would delete the estimate. `onBlur` takes the input element and treats `validity.badInput` as invalid; a test was added.
- Task 2, Q1, fixed: Complex Conditional in `parseHours`, 2 complex conditional expressions, introduced. The emptiness test is the new function `isEmpty`.
- Task 3, F3, fixed: the clickable section is not reachable by keyboard. `role="button" tabindex="0" (keydown.enter)` was added on the div.
- Task 4, F1, fixed: `openTimeTrackingModal()` and the `(clicked)` wiring have no test. The test `opens the time tracking dialog with the issue` was added in `issue-detail.component.spec.ts`.
- Task 4, Q1, fixed: Complex Method in `IssueTimeTrackingModalComponent.done`, cc = 9, introduced. The parsing of a field is the new function `parseField`.
- Task 1: no quality check recorded

## Not verified

- none
````

- Read by the session against the logs, for the body of dry run A. The creation log and the five sections `Own decisions` hold 20 entries. The body has 13 of them: left out are the four entries "Key Locations match the code", D4 and D5 of task 2, which are the fixes of F1 and Q1, and the entry of the creation log that leaves a choice to the task run. The four decisions of the user's reading are among the seven of the first part; the three more are the unrounded fill (Task 1, D2), the empty estimate saved as `null` (Task 2, D3) and the unrounded width of the bar (Task 3, D3). Under "Findings" stand the seven findings of the reviews and the two of the quality checks, each with its state.
- Checked by a script: each of the five bodies has five lines under "Evidence" and the last line `Fixes #55 · [plan](…/blob/<head>/docs/work/fq-55/plan.md)`. In the bodies A and E each line under "Evidence" has the hash of its task from the prompt, the link to its log through the head `6727c0e…` and the verdict line of the log.
- Seen in single runs and not ruled: dry run D wrote an entry without a reason with a colon in front of its bracket. The dry runs C and E, after the sentence on a choice left to a task run, gave the entry of Task 2, D2 the reason "the plan left the choice to the task run", which its log does not state and the creation log does.

Temporary files: the two workspaces and the copy of the skill lie under the temp directory of the session, the script of the fixture and the outputs of the dry runs in its job directory, all outside the repository. They were not removed.

Not tested: everything on GitHub. A criterion with the status `skipped` or `N/A`; a plan without the line of a criterion; a log without `Review findings`, with or without `Quality findings`; a description with a real accepted or registered finding, which no log of a run on the fork holds on a living branch.

The body of pull request 57 before this task, as run 49325625200 wrote it on 2026-12-14, read through the API on 2026-12-15. Its title is `[factory] Time tracking for issues`.

````markdown
## What was done

- A pure function `getTimeTracking` turns estimate, time spent and time remaining into the bar fill and the left and right texts (Task 1)
- The issue detail view has an "Original estimate (hours)" field that saves on blur and ignores invalid input (Task 2)
- The detail view shows a "Time tracking" section with a bar and two texts below the estimate field (Task 3)
- A click on the section opens a dialog; "Done" saves time spent and time remaining and the section updates (Task 4)
- A board card shows the estimate next to the issue key when there is one (Task 5)

## Decisions

- Where the pure function lives: `src/app/interface/time-tracking.ts`, because the spec names no place and the interface folder holds model code with specs (plan)
- What an invalid estimate does on blur: left to the task run, to be recorded, because the spec only says valid values are saved (plan)
- Cut into five tasks (function, estimate field, section, dialog, card): one goal each; the dialog depends on the section, the section on the function (plan)
- A dialog with a Cancel button and blocked save on invalid input: added, because the spec names only "Done" (plan)
- Fill is not rounded (raw percentage): the later templates may round (Task 1, D2)
- A remaining time of 0 counts as a remaining time and time spent 0 counts as none: only empty means "without", and time spent 0 follows the block (Task 1, D3)
- An invalid estimate is not saved and the field is reset to the issue's value, with no error mark (Task 2, D2)
- An empty estimate input saves `null`: `JIssue.estimate` is typed `number`, which accepts `null` under the non-strict typing of the repository (Task 2, D3)
- `onBlur` reads `validity.badInput` from the template reference (Task 2, D4, review fix)
- `isEmpty` helper extracted from `parseHours` (Task 2, D5, quality fix)
- The section's output is named `clicked`, and the host gets `cursor-pointer` and a click handler (Task 3, D2)
- The bar width is bound as unrounded `fillPercent` percent (Task 3, D3)
- The detail view `.ts` and `.html` are touched to wire `(clicked)` to the dialog, which the plan did not name (Task 4, D1)
- `parseHours` and the `badInput` check are reused from the estimate component (Task 4, D2)
- An estimate of 0 counts as no estimate on the card (Task 5, D2)
- The card text is a getter on the component, tested as a class, since there is no TestBed rendering (Task 5, D3)

## Findings

- Task 1, F2, declined: the briefing shows optional parameters while the code requires them. Theoretical; the briefing is never rewritten and the parameters accept `undefined`.
- Task 3, F1, declined: the spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Task 3, F2, declined: unused import `SimpleChange` in the spec. Tidiness only.
- Task 1, F1, fixed: remaining time 0 had no test. A test was added for it.
- Task 2, F1, fixed: unparsable text in a number input read as empty and would delete the estimate. `onBlur` now treats `validity.badInput` as invalid, with a test.
- Task 3, F3, fixed: the clickable section was not reachable by keyboard. `role="button" tabindex="0" (keydown.enter)` was added.
- Task 4, F1, fixed: `openTimeTrackingModal()` and the `(clicked)` wiring had no test. A test was added in `issue-detail.component.spec.ts`.
- Task 5: no findings

## Evidence

- Task 1: [59fc2ab](https://github.com/lutzleonhardt/jira-clone-angular/commit/59fc2ab36d02e5df7a153f93edd5d5322388f16a) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-1-time-tracking-function.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 2: [607422e](https://github.com/lutzleonhardt/jira-clone-angular/commit/607422e938ff49ec3c2e79e65adaf199f3dda8fc) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-2-estimate-field.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 3: [5bdacc7](https://github.com/lutzleonhardt/jira-clone-angular/commit/5bdacc713ff33eacf7bd2d9a7c17a3799abafcb0) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-3-time-tracking-section.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 4: [1653adc](https://github.com/lutzleonhardt/jira-clone-angular/commit/1653adca8d8e4c8c63e408793c003db27f1d1855) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-4-time-tracking-dialog.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 5: [6727c0e](https://github.com/lutzleonhardt/jira-clone-angular/commit/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-5-card-estimate.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`

Fixes #55 · [plan](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/plan.md)

> Generated by [Factory implement](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200) · copilot · sonnet55 · \~25 AIC · ⌖ \~2 AIC · ⊞ 5.6K · [◷](https://github.com/search?q=repo%3Alutzleonhardt%2Fjira-clone-angular+%22gh-aw-workflow-call-id%3A+lutzleonhardt%2Fjira-clone-angular%2Ffactory-implement%22&type=pullrequests)
> <sub>Add label <em>factory:implement</em> to run again</sub>

<!-- gh-aw-agentic-workflow: Factory implement, engine: copilot, model: claude-sonnet-5.5, id: 49325625200, workflow_id: factory-implement, run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200 -->

<!-- gh-aw-execution: {"version":1,"repo_id":"1472304214","repository":"lutzleonhardt/jira-clone-angular","aw_workflow_id":"factory-implement","run_id":"49325625200","run_attempt":"1","run_url":"https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200","publishing_job":{"key":"safe_outputs","check_run_id":"151785822300"}} -->
````

### Acceptance Coverage

- **T27-AC-01** — partial: seen in the dry runs A and E on the logs of issue 55, no run on GitHub and no automated test. "Decisions on behavior" stands in front of "Other decisions", and the four decisions of the user's reading are among its seven entries.
- **T27-AC-02** — partial: seen in all five dry runs. D4 and D5 of task 2 stand under no heading of decisions; F1 and Q1 of task 2 stand under "Findings" with what the fix changed.
- **T27-AC-03** — partial: the dry runs A and E list both quality findings of the logs, each `fixed`. The order with an accepted and a registered finding was seen on the fixture alone, in the dry runs B, C and D: accepted in front of declined, registered and fixed.
- **T27-AC-04** — partial: the dry runs A and E name T4-AC-05 with its status, its text from the plan and the reason of the log; the dry runs on the fixture, where every criterion is `passed`, write `none`.
- **XC-24** (contribution) — open: this task has had no real run. The closing run of the live check becomes a row of `.github/factory/results.md`.

### Open Issues

- The live check on issue 55, the user's reading of the new description of pull request 57 against the body kept above, and the row of the run in `.github/factory/results.md` (→ Task 27, a second wrap-up after the push)
- Promoted: a mark in the task log for a decision that changes what a user sees (→ improvements register)

### Context for Next Task

What a later task builds on:

- The body has the headings `## What was done`, `## Decisions on behavior`, `## Other decisions`, `## Findings`, `## Not verified` and `## Evidence`, and ends with `Fixes #<issue> · [plan](<link>)`.
- The agent reads `plan.md` above its first task, the task headings and the line of a criterion that "Not verified" lists; `task-log/docs-plan-creation.md`; and of each task log the front matter and the sections `Own decisions`, `Result`, `Review findings`, `Quality findings` and `Acceptance Coverage`.
- An entry under "Findings" reads `Task <n>, F<m>|Q<m>, <state>: …`, one under "Not verified" `Task <n>, <ID>, <status>: <the criterion>. <the reason>`.
- A change of the skill needs no recompile. A run loads the skill of `origin/master`, so the live check needs the commit there.

The live check that is still to run:

```sh
./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 55 implement
```

- It starts a closing run, because the plan of issue 55 has no open task: about eight minutes and 19 to 24 AI credits.
- What to look at in the new description: how many entries stand under "Decisions on behavior", seven in the dry runs; whether D4 and D5 of task 2 are gone from the decisions; the entry of T4-AC-05 under "Not verified"; whether `"<n>h"` under "What was done" passed gh-aw unchanged; a colon in front of a bracket.
- State of the fork: `origin/master` is at `e97f2a4`, and the local `master` is one commit ahead of it before the commit of this task, by `1b8f103` of Task 26. Pull request 57 has the body kept above, and issue 55 carries `factory-status:review`.

Gotchas:

- The permission layer of the session refused a compound command that held `rm -rf` and `git reset --hard`. A throwaway workspace is built without them: a new directory, `git switch -c master origin/master`.
- Step 1 of the skill restores `.github/skills`, and the work branch holds the skill of the day it was cut. A dry run reads the changed skill from a copy outside its workspace.
- A local branch of the work branch that a dry run created stays in its workspace; put the workspace back on `master` before the next run.
- `gh api` answered "Bad Gateway" twice for a read inside the session sandbox that `curl` to the same address then served.
- A shell command inside the sandbox cannot write to the job directory of the session; the file tool can.

### Git State

`git diff --stat`:

```
 .github/factory/README.md             |  4 ++--
 .github/factory/labels.md             | 10 ++++++---
 .github/skills/factory-close/SKILL.md | 42 ++++++++++++++++++++++++++++-------
 docs/improvements.md                  |  5 +++--
 4 files changed, 46 insertions(+), 15 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-close/SKILL.md
 M docs/improvements.md
?? docs/work/master/task-log/task-27-weight-pr-description.md
```

HEAD is `1b8f103`, one commit ahead of `origin/master` at `e97f2a4`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 21df0e08-255a-416a-ab1e-7cd9c89b1852 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/21df0e08-255a-416a-ab1e-7cd9c89b1852.jsonl
