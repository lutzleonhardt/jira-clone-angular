# Task 27 — Weight the description of a pull request

### Task

Sort the description a closing run writes so that the decisions on behavior come first, keep the fix of a finding out of the decisions, and add what the logs hold and the description left out: the quality findings and the acceptance criteria that a log does not record as passed. A change of the stage skill `factory-close` and of the documents that describe a description.

### Status

DONE

All three instructions of the block are done. The skill, `labels.md`, `README.md` and the two entries of the improvements register landed as `8eabf36`, which was pushed on the user's go-ahead. On it the live check ran on the fork on 2026-12-15: a closing run on issue 55 wrote the description of pull request 57 again, in six parts, and the issue ended `factory-status:review`. The user read the new description; what the user would still change stands under "Test Evidence".

The run met the four acceptance criteria and broke three of the finer rules of the skill. The skill is not changed for them in this task: after the reading the user had the description rebuilt in a task of its own, which a plan amendment adds before the next task. The record of the live check is in the working tree and not committed: `results.md` and this log. No independent review has been performed.

### Files Modified

- `.github/skills/factory-close/SKILL.md` (modified) — "Sources": two more sections of a task log and the line of a criterion in the plan. "Body": six parts in place of four; how a decision is sorted into one of two parts; a fix is no decision; quality findings and the order by state under "Findings"; the part "Not verified"; where an entry names its source
- `.github/factory/labels.md` (modified) — "The closing run": the table of the parts, who sorts a decision, and where a fix stands
- `.github/factory/README.md` (modified) — the paragraph that starts the review at the description names the parts in their order; the sentence that a description lists no quality finding is replaced
- `docs/improvements.md` (modified) — the entries of Task 20 on the first reading and of Task 22.2 on the quality findings are closed; one new entry on a mark for decisions in the task log
- `docs/work/master/task-log/task-27-weight-pr-description.md` (new) — this log

- `.github/factory/results.md` (modified) — a section for the fourth slice with the row of the closing run 49506601275; the head of the page names the fourth slice, and the answer on the cost of a run has the new upper value of a closing run

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 27; the list of task headings; by search the item XC-24
- `docs/work/master/task-log/`: of `task-26-probe-screenshot-into-pull-request.md` the part from `Acceptance Coverage` to its end, as the predecessor; of `task-20-pr-description-from-logs.md` everything but `Git State`; of `task-22.2-quality-check-in-task-run.md` the part from `Acceptance Coverage` to `Context for Next Task`
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run"; of `.github/factory/README.md`, `.github/factory/results.md` and `docs/improvements.md` the lines a search for the description and the closing run found; of `.github/workflows/factory-implement.md` the list `skills:` and the prompt section "Closing run"
- `origin/factory/fq-55`: the creation log in full, `plan.md` up to its second task and its line of T4-AC-05, and of the five task logs the front matter and the sections `Own decisions`, `Review findings`, `Quality result`, `Quality findings` and `Acceptance Coverage`. `origin/factory/fq-56`: `Quality findings` and `Acceptance Coverage` of its two task logs
- The kit at the pin `f4a26f0`, through the API of GitHub: of `unattended/task-run/SKILL.md` the layout of a task log, the states of a quality finding and the status values of `Acceptance Coverage`
- On the fork, through the API without a login: pull request 57 with its title and its body
- The bodies and the reports of the five dry runs

- `.github/factory/live-check.sh`, its head; of `.github/factory/results.md` the head and the section of the seed issues
- On the fork, for the live check, through the API without a login: run 49506601275 with its jobs, pull request 57 after the run, the last comments of issue 55, the list of open pull requests and the head of `master`
- With a login: the artifacts `agent` and `usage` of the run, of them `agent_usage.json` and the tool calls of `agent-session.jsonl`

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

— session 2026-12-15, after the commit `8eabf36`

Decided by the user:

- **The push of `8eabf36` and the live check on issue 55,** with one go-ahead for both.
- **The description is rebuilt in a task of its own, not in this one.** The reading under "Test Evidence" asks for more than a correction: one part of decisions in place of two, the fixed findings as a count, the acceptance criteria with their number, and a table in place of "Evidence". That changes three of the four criteria of this task. Offered and not taken: to rebuild it here and to close with one commit.
- **The skill is not changed again in this task,** also not for the three rules the run broke. The session had proposed to word two of them more mechanically; the new task writes those parts anew.
- **The first reader of a description is a colleague who does not know the factory.** Nobody but the user knows the system today. This decides how much a description has to say about where its sources are.

Made while recording:

- **The run is a row of a new section of `results.md`,** "Fourth slice". The head of the page and one answer follow it: a closing run costs "16 to 26" credits where the page said "16 to 24".
- **The body the run wrote is kept in this log,** like the body before it: the next closing run on issue 55 replaces it.
- **The job logs of the run were not read.** The labels, the comments and the pull request show how its two transition jobs decided.
- **The entry of the register on a mark for decisions stays as written,** with the numbers of the dry runs. The run on the fork put 8 of 14 entries into the first part.

No correction is recorded for this part either: nothing the reading names was fixed in this task.

### Review Focus

- **Behavior claims:**
  - A closing run writes six parts. The decisions that change what a user sees or what a caller gets stand under a heading of their own, in front of all other decisions, and the fix of a finding stands under "Findings" only. Seen on pull request 57.
  - "Findings" holds the findings of the reviews and of the quality checks in one list by state. Seen on pull request 57 for declined and fixed findings; an accepted and a registered finding were seen on a fixture in dry runs alone.
  - "Not verified" names every criterion a log does not record as `passed`, with its text from the plan and the reason of the log. Seen on pull request 57; `none` in dry runs alone.
- **Plan deviations:**
  - Instruction 1, the order "open, accepted, declined, fixed" → `registered` between declined and fixed → the kit's third state of a quality finding; user.
  - Instruction 1, "the two sections that are read in addition" → also the line of a listed criterion in the plan → an entry of a log does not say what the criterion is; user.
  - Instruction 1, "not covered or only partly covered" → every status but `passed` → the four values of the kit.
  - Instruction 1, "Findings" → a third line, `no quality check recorded` → logs older than the pin have no such section.
  - Instruction 1 → three sentences more: a choice left to a task run is no decision, the order within a state, the place of the three lines → asked by the dry runs.
  - Instruction 3, "Record what the user would still change" → recorded, and more than the block foresaw: the user has the description rebuilt in a new task.
  - Key Locations → also `.github/factory/README.md`; of `.github/factory/results.md` the head of the page and one answer next to the row.
- **Assumptions / choices:**
  - The agent of the run on GitHub followed the finer rules of the skill less closely than the subagents of the dry runs: it kept the entry that leaves a choice to a task run, wrote `Tasks 1, 5: no findings` although task 1 has two findings, and did not keep the order of the tasks within the declined findings. That is one run; the dry runs on the same text had kept all three rules.
  - The sorting of the decisions is a judgment of the agent. The run put 8 of 14 entries into the first part.
  - The new parts passed gh-aw as written: the body has no HTML, and `"(n)h"` where the dry runs wrote `"<n>h"`.
- **Scope notes:**
  - No script, no test, no workflow source and no lock file changed; a lock file holds the path of the skill only. The end step of a closing run finds gh-aw's footer and does not depend on the parts.
  - The pull request of a single-task run keeps its five-part body.
  - `docs/improvements.md` has one new entry, on the mark for decisions.
  - `.github/factory/results.md` has a first section of the fourth slice.
- **Read next:**
  - This log, the body of run 49506601275 against the body before this task and against the user's reading — what a reader gained and what still stands in the way.
  - `.github/skills/factory-close/SKILL.md`, "Body" — the whole behavior of the agent is these lines, no test runs them, and a new task rewrites them.
  - `.github/factory/results.md`, the section of the fourth slice.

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

— session 2026-12-15, after the commit `8eabf36`

The live check, on the fork, on 2026-12-15. Times are UTC. The push and the watch ran outside the session sandbox, the reads through the API inside it. The run ran the workflow of `origin/master` at `8eabf36`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 implement` | [49506601275](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49506601275) | `issues` | close | 7.4 min | 25.7 | `factory-status:review` |

"Duration" is the time from the creation of the run, 09:20:29, to its last update, 09:27:54. The credits are those of `agent_usage.json`, 25.72982.

- The watch, `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 55 implement`: the issue went from `factory-status:review` to `factory-status:running` at 09:21:34 and back at 09:27:26. All eight jobs succeeded; the job `agent` ran from 09:21:37 to 09:25:24, 3.8 minutes. One call of the watch to the API failed with "no route to host", and the watch went on.
- Comments on the issue: "Started the closing run." at 09:21:31 and "The closing run wrote the description of pull request #57. Review the pull request." at 09:27:23, with `Usage: copilot · sonnet55 · \~26 AIC · ⌖ \~2 AIC · ⊞ 5.6K`, each with the link to the run.
- The session has eight tool calls: `skill` with `factory-close`; a shell call that restores `.github/skills`, switches to the work branch, prints the head and lists the work root; a shell call that reads the headings of the plan, the creation log and the task logs, whose output the tool kept as a file; two `view` calls on that file; a shell call that reads `Own decisions` to `Files Modified` and `Acceptance Coverage` of the logs of the tasks 2 to 5; a shell call that reads the line of T4-AC-05 in the plan and the `gate` of three logs; and `safeoutputs-update_pull_request` with the number 57, the title and a body of 5,805 characters, and no other argument.
- Pull request 57 afterwards: "[factory] Time tracking for issues: estimate, section, dialog, card", an open draft against `master`, `updated_at` 09:27:04. The title before was "[factory] Time tracking for issues". Its body has 6,802 characters with gh-aw's footer.
- None of the ten other open pull requests has an `updated_at` of 2026-12-15.
- Checked by a script: each of the five lines under "Evidence" has the hash of its task, the link to its log through the head `6727c0e…` and the verdict line of the log; the last line is `Fixes #55 · [plan](…/blob/6727c0e…/docs/work/fq-55/plan.md)`.

The body the run wrote, without gh-aw's footer:

````markdown
## What was done

- A pure function `getTimeTracking` turns estimate, time spent and time remaining into the bar fill (0–100) and the left and right texts (Task 1)
- The issue detail view has a field "Original estimate (hours)" that saves on blur an empty or whole non-negative number and rejects invalid input (Task 2)
- The detail view shows a "Time tracking" section with bar and texts, below the estimate field (Task 3)
- A click on the section opens a dialog for "Time spent (hours)" and "Time remaining (hours)"; "Done" saves both, invalid input blocks the save, Cancel closes (Task 4)
- A board card shows the estimate as "(n)h" next to the issue key when the issue has one (Task 5)

## Decisions on behavior

- Remaining time of 0 counts as a remaining time (only empty means "without"); time spent 0 counts as none: as the plan block says (Task 1, D3)
- The fill is a raw unrounded percentage: later templates may round (Task 1, D2)
- An invalid estimate is not saved and the field is reset to the issue's value, with no error mark: the plan left the choice to the run (Task 2, D2)
- An empty estimate input saves `estimate: null` (Task 2, D3)
- The bar width is bound as the unrounded `fillPercent` percent (Task 3, D3)
- An estimate of 0 counts as no estimate on the card: plan default (Task 5, D2)
- A dialog with a Cancel button and blocked save on invalid input was added: the spec names only "Done" (plan)
- What an invalid estimate does on blur is left to the task run, to be recorded: the spec only says valid values are saved (plan)

## Other decisions

- The function lives in `src/app/interface/time-tracking.ts`: the interface folder holds model code with specs (plan)
- The work is cut into five tasks, one goal each; the dialog depends on the section, the section on the function (plan)
- The section's output is named `clicked`; the host gets `cursor-pointer` and a click handler that emits it (Task 3, D2)
- `parseHours` and the browser `badInput` check are reused in the dialog from the estimate component (Task 4, D2)
- The detail view `.ts` and `.html` are touched to wire `(clicked)` to the dialog; the plan did not name them (Task 4, D1)
- The card text is a getter on the component, tested as a class, since there is no TestBed rendering (Task 5, D3)

## Findings

- Task 3, F1, declined: the spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Task 3, F2, declined: unused import `SimpleChange` in the spec. Tidiness only.
- Task 1, F2, declined: the briefing shows optional parameters while the code requires them. Theoretical; the briefing is never rewritten, and the parameters accept `undefined`.
- Task 1, F1, fixed: the remaining-0 rule had no test. A test was added.
- Task 2, F1, fixed: unparsable text in a number input reads as empty and would delete the estimate. `onBlur` takes the input element and treats `validity.badInput` as invalid; a test was added.
- Task 2, Q1, fixed: Complex Conditional in `parseHours`. The emptiness test became the function `isEmpty`.
- Task 3, F3, fixed: the clickable section was not reachable by keyboard. `role="button" tabindex="0" (keydown.enter)` was added.
- Task 4, F1, fixed: `openTimeTrackingModal()` and the `(clicked)` wiring had no test. A test was added in the detail view spec.
- Task 4, Q1, fixed: Complex Method in `IssueTimeTrackingModalComponent.done` (cc = 9). Field parsing became the function `parseField`.
- Tasks 1, 5: no findings

## Not verified

- Task 4, T4-AC-05, partial: After saving, the section shows the new texts and bar fill. The store updates the `issue` input as in Task 3; not tested in the dialog spec.

## Evidence

- Task 1: [59fc2ab](https://github.com/lutzleonhardt/jira-clone-angular/commit/59fc2ab36d02e5df7a153f93edd5d5322388f16a) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-1-time-tracking-function.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 2: [607422e](https://github.com/lutzleonhardt/jira-clone-angular/commit/607422e938ff49ec3c2e79e65adaf199f3dda8fc) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-2-estimate-field.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 3: [5bdacc7](https://github.com/lutzleonhardt/jira-clone-angular/commit/5bdacc713ff33eacf7bd2d9a7c17a3799abafcb0) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-3-time-tracking-section.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 4: [1653adc](https://github.com/lutzleonhardt/jira-clone-angular/commit/1653adca8d8e4c8c63e408793c003db27f1d1855) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-4-time-tracking-dialog.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- Task 5: [6727c0e](https://github.com/lutzleonhardt/jira-clone-angular/commit/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb) · [log](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/task-log/task-5-card-estimate.md) · `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`

Fixes #55 · [plan](https://github.com/lutzleonhardt/jira-clone-angular/blob/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb/docs/work/fq-55/plan.md)
````

Read by the session against the logs and the skill:

- 14 of the 20 entries of the creation log and of `Own decisions` stand in the body, 8 under "Decisions on behavior" and 6 under "Other decisions". Left out are the four entries "Key Locations match the code" and D4 and D5 of task 2, whose findings F1 and Q1 stand under "Findings" as fixed.
- Under "Findings" stand the seven findings of the reviews and the two of the quality checks, three declined in front of six fixed. Under "Not verified" stands T4-AC-05 with its status, its text from the plan and the reason of the log.
- Three rules of the skill are broken. The entry of the creation log that leaves a choice to the task run stands under "Decisions on behavior". The line `Tasks 1, 5: no findings` names task 1, which has F1 and F2 in the lines above it; only task 5 has no finding. Within the declined findings task 3 stands in front of task 1.
- Not ruled by the skill, and different from the dry runs: the choices of the plan runs stand behind those of the tasks, and D3 of task 1 in front of D2. `"(n)h"` stands where the dry runs wrote `"<n>h"`, and no entry has a colon in front of its bracket.

The user's reading of the description, on the page of pull request 57: what the user would still change.

- **The findings look unsorted.** A line starts with its task, so the list reads task 3, 3, 1, 1, 2 and so on. The state that sorts it stands in the middle of the line.
- **The difference between "Decisions on behavior" and "Other decisions" does not show.** A split by such a pair, be it important and unimportant or visible and invisible, is hard to follow.
- **"Findings" says too little as a heading:** findings of what?
- **"Not verified" names the criteria that were not verified and says nothing of the others.** The user asked whether all criteria should stand there with how each was verified. By the discussion that is too much: 19 lines of passed criteria repeat the logs. What is missing is the number, "19 of 20".
- **On the whole the user is unsure whether this data helps a review or is noise.** The five verdict lines under "Evidence" are the heaviest block of the page and say one thing.
- **A reader who does not know casefile does not know where to find what:** where the acceptance criteria are, where the plan is, what a log holds.

What the discussion of the reading settled, as the input of the new task. Nothing of it is built:

- A description holds what a human has to judge or to check. What is done, green or as expected becomes a number, and only an exception gets a line.
- One part of decisions, "Decisions to confirm", in place of two: a choice whose result a user of the application would notice. The half "what a caller of the code gets" of the rule goes; it put `estimate: null` and the unrounded fill into the first part. Every other decision stays in its log.
- "Not verified" starts with the number of the criteria that passed, of all.
- "Findings not fixed" lists the open, accepted, declined and registered findings; the fixed ones are a count.
- A table "Where to find the rest" in place of "Evidence": one row per task with its commit and with counts that link into the sections of its log, such as `#own-decisions` and `#acceptance-coverage`; below it the links to the plan and to its creation log.
- One line at the top for a reader who does not know the factory: how the pull request was built and what a log is.
- A Mermaid diagram under "What was done" only when a task log holds one: taken over, never drawn by the closing run. It stands next to the screenshots a later task adds, and it is a task of its own or part of that one.

Asked by the user afterwards and not decided: whether a description should follow the tasks, with the tasks as its top structure or with every part sorted by task, because a review of the code goes task by task. The session's answer, for the planning: the parts on top stay lists across the tasks, since what a human has to judge is short and partly spans tasks, such as the field of task 2 that resets an invalid value silently next to the dialog of task 4 that blocks the save. Within a part the entries stand in the order of the tasks. The table is the path of a review commit by commit: one row per task, in the order of the plan, and it can take a column that says what the task did.

On the final state of the tree, which differs from `8eabf36` in `results.md` and this log: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the watch, the artifacts of the run and the bodies of pull request 57 before and after it lie in the job directory and under the temp directory of the session, outside the repository.

Not tested: a description with a real open, accepted or registered finding; `none` under "Not verified" in a run on GitHub; the issues that pull request 57 closes, which need a login to read; the job logs of the run.

### Acceptance Coverage

- **T27-AC-01** — partial: verified live, no automated test. In the description that run 49506601275 wrote on pull request 57, "Decisions on behavior" stands in front of "Other decisions", and the four decisions of the user's first reading are among its eight entries. By the user's reading of the page, the difference between the two parts does not show.
- **T27-AC-02** — partial: verified live, no automated test. D4 and D5 of task 2 stand under no heading of decisions; F1 and Q1 of task 2 stand under "Findings" as fixed, with what the fix changed.
- **T27-AC-03** — partial: verified live for the two quality findings of the logs, both listed as fixed. The order with an accepted and a registered finding was seen on the fixture alone, in the dry runs B, C and D.
- **T27-AC-04** — partial: verified live for T4-AC-05, which stands there with its status, its text from the plan and the reason of the log. `none` was seen in the dry runs on the fixture alone.
- **XC-24** (contribution) — the closing run 49506601275 is a row of `.github/factory/results.md`.

### Open Issues

- The description is rebuilt after the user's reading, together with the three rules the run broke; what the discussion settled stands under "Test Evidence" (→ a task before Task 28, which a plan amendment adds after this wrap-up)
- Promoted: a mark in the task log for a decision that changes what a user sees (→ improvements register, since the first wrap-up)

### Context for Next Task

The next task rebuilds the description; a plan amendment adds its block. What it starts from:

- The body as built has the headings `## What was done`, `## Decisions on behavior`, `## Other decisions`, `## Findings`, `## Not verified` and `## Evidence`, and ends with `Fixes #<issue> · [plan](<link>)`. The end step of a closing run finds gh-aw's footer and does not depend on the parts.
- The agent reads `plan.md` above its first task, the task headings and the line of a criterion that "Not verified" lists; `task-log/docs-plan-creation.md`; and of each task log the front matter and the sections `Own decisions`, `Result`, `Review findings`, `Quality findings` and `Acceptance Coverage`. The front matter of a log also holds `run`, the link to its run.
- The target of the rebuilding is the list "What the discussion of the reading settled" under "Test Evidence"; the reading above it says why.
- The headings of a task log at the pin are the same in every log, so the anchors of a rendered log are too.
- Not known: whether a fenced `mermaid` block, a Markdown table and a link with an anchor pass gh-aw unchanged. A body keeps `<img>` (Task 26), so gh-aw lets some HTML through; `<details>` was not tried, and the table does not need it.
- A change of the skill needs no recompile, and a run loads the skill of `origin/master`.
- A closing run on issue 55 is the cheapest real check of a description: `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 55 implement`, here 7.4 minutes and 25.7 credits. Each such run replaces the body of pull request 57; the two bodies so far are in this log.
- A dry run with a subagent followed the finer rules of the skill more closely than the agent of the run on GitHub. It shows whether a text can be followed, not whether a run follows it.

State of the fork after the check:

- `origin/master` is at `8eabf36`; the record of the live check is local and not committed.
- Issue 55 carries `factory-status:review`, and pull request 57 has the description of run 49506601275. The other issues and pull requests were not touched.

Gotchas:

- The permission layer of the session refused a compound command that held `rm -rf` and `git reset --hard`. A throwaway workspace is built without them: a new directory, `git switch -c master origin/master`.
- Step 1 of the skill restores `.github/skills`, and the work branch holds the skill of the day it was cut. A dry run reads the changed skill from a copy outside its workspace.
- A local branch of the work branch that a dry run created stays in its workspace; put the workspace back on `master` before the next run.
- `git push` and `gh` need a command outside the session sandbox: inside it the push ends with "Permission denied (publickey)", and `gh` reports its token as invalid. `curl` reads of the public API work inside it; `gh api` answered "Bad Gateway" twice for such a read.
- A shell command inside the sandbox cannot write to the job directory of the session; the file tool can.
- `gh run download <run> -n agent -n usage` fetches both artifacts of a run. The tool calls of its session are the events `tool.execution_start` of `agent-session.jsonl`.
- The watch prints `gh`'s hint on `gh event listen` twice into its output.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |  14 +-
 .../task-log/task-27-weight-pr-description.md      | 218 ++++++++++++++++-----
 2 files changed, 185 insertions(+), 47 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-27-weight-pr-description.md
```

HEAD is `8eabf36`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 21df0e08-255a-416a-ab1e-7cd9c89b1852 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/21df0e08-255a-416a-ab1e-7cd9c89b1852.jsonl
