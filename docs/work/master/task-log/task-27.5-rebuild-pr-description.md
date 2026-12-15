# Task 27.5 — Rebuild the description around what a reviewer has to judge

### Task

Rebuilt the description a closing run writes around what a reviewer has to judge: the goal of the work in one sentence, a paragraph of fixed words, one part of decisions for a human to confirm, the acceptance criteria with their number, the findings that were not fixed, and a table that links per task the commit, the log and the sections of the log. A change of the stage skill `factory-close` and of the documents that describe a description. The goal came after the user's reading of the live check; the first wrap-up did not have it.

### Status

DONE

All three instructions of the block are done. The skill, `labels.md` and `README.md` landed as `2d3ce1a`, which was pushed on the user's go-ahead. On it the live check ran on the fork on 2026-12-15: a closing run on issue 55 wrote the description of pull request 57 in the rebuilt form, the checker found no difference between that body and the logs, and the issue ended `factory-status:review`. The user read the page: it looks good, and it does not say what the work is for.

For that the description got a first sentence on the goal of the work, after the live check: in the skill, `labels.md`, `README.md` and, as an eighth criterion, in the block of the task. One dry run shows it; no run on GitHub has written it. The goal, the row of `results.md` and this log are in the working tree and not committed. No independent review has been performed.

### Files Modified

- `.github/skills/factory-close/SKILL.md` (modified) — the head says by which rule a description is built; "Sources" takes the title of a task heading and the status in `gate`; "Body" is rewritten: the goal, the paragraph of fixed words, "What was done", "Decisions to confirm", "Not verified", "Findings not fixed", the table "Where to find the rest" and the last line, with the rules of each part and of the order
- `.github/factory/labels.md` (modified) — "The closing run": the rule of a description, the goal and the fixed words it starts with, the table of its parts, who decides on a decision, what a line starts with, and the status of a gate in place of its verdict line
- `.github/factory/README.md` (modified) — "A plan and its chain of task runs": the first lines of a description say what the work is for and how it was built; a review starts there and goes on through the table, task by task; the description lists the findings that were not fixed
- `.github/factory/results.md` (modified) — the row of the closing run 49531704690 in the section of the fourth slice, whose text now speaks of two runs; the answer on the cost of a run has the new upper value of a closing run
- `docs/work/master/plan.md` (modified) — the block of Task 27.5: the goal as the first of the parts, and the criterion T27.5-AC-08
- `docs/improvements.md` (modified) — the box of the entry of Task 22.2 on the quality findings is ticked; Task 27 had closed the entry in its text and left the box open
- `docs/work/master/task-log/task-27.5-rebuild-pr-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the block of Task 27.5; the preamble was read for Task 27 and changed in two sentences by the plan amendment of this session
- `docs/work/master/task-log/task-27-weight-pr-description.md` and `docs-plan-description-rebuild.md`, both written in this session
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run"; of `.github/factory/README.md` the two paragraphs on the review
- gh-aw at the tag `v1.2.2`, through the API of GitHub: of `actions/setup/js/sanitize_content_core.cjs` the list of its functions, `sanitizeContentCore` in full, and the heads of `sanitizeUrlDomains` and `convertXmlTags`
- The bodies and the reports of the three dry runs; the logs of issue 55 on `origin/factory/fq-55` and on the fixture, through the checker

- `.github/factory/results.md` — the section of the fourth slice
- On the fork, for the live check, through the API without a login: run 49531704690 with its jobs, pull request 57 after the run as Markdown and as the page renders it, the list of open pull requests, issue 55, the list of runs after the watch that failed, and the status page of GitHub
- With a login: the artifacts `agent` and `usage` of the run, of them `agent_usage.json` and the tool calls of `agent-session.jsonl`; the issues that pull request 57 closes

### Key Decisions

Decided by the user, who approved the briefing:

- **The words of the first paragraph:** "The factory built this pull request from a plan: one run and one commit per task, and every run left a log. The table at the end links the plan, the commits and the logs."
- **Dry runs before the push,** on the logs of issue 55 and on the fixture of Task 27.
- **An entry the agent cannot place is listed.** The rule of Task 27 stays; a decision that stands there without need is a point for the user's reading, not for one more rule.

Made while building:

- **The forms of the lines.** A decision reads `Task <n>: <choice>: <reason> ([D<m>](<log>#own-decisions))`, a choice of a plan run `Plan: … ([creation log](<link>))`. A finding reads `<State>, Task <n>, F<m>: …`, with the state capitalized. The counts read "<p> of <q> acceptance criteria passed." and "Fixed and not listed: <a> findings of the reviews, <b> of the quality checks."
- **Seven columns:** Task, Commit, Decisions, Review findings, Quality findings, Acceptance, Gate. The two kinds of findings have a column each, because each has its own section in a log and so its own link.
- **What a cell holds without findings.** `none`, linked, when the section says so; `not recorded`, without a link, when the log has no such section. This takes the place of the three lines `no findings`, `no review recorded` and `no quality check recorded`.
- **The cell "Decisions" counts every entry of `Own decisions`,** also one that "Decisions to confirm" does not list: the cell says where all of them are.
- **A work root without a creation log has the first sentence below the table only.** A plan of `fixture.sh` has no such log.
- **A check of the sums before the hand-over.** The passed criteria of the rows add up to the first line under "Not verified", the fixed findings of the rows to the last line under "Findings not fixed". The run of Task 27 wrote a line that its own lines above contradicted.
- **The test has one example pair:** what a field does with an invalid value passes it, an unrounded number that nothing shows does not. Both are of the kind the logs of issue 55 hold; the pair may make an agent read other logs by it.
- **The head of the skill states the rule,** so that an agent meets it before the template: a description holds what a human has to judge or to check.
- **The sanitizer was read, not only left to the live check.** `sanitizeContentCore` of gh-aw `v1.2.2` has no step for the syntax of a table. Its rule for an address takes everything behind `https://<host>` up to a blank or a comma, so an anchor stays and a comma in an address would cut it; no link of a description has one. Outside code it turns a word in angle brackets into a tag unless the tag is on its list, which holds `details`, `summary`, `table` and `img` among others.
- **A placeholder is written without angle brackets.** Two dry runs wrote `"<n>h"` under "What was done"; by the sanitizer that becomes something else on the page.
- **The cell "Decisions" is "a number such as `3`".** One dry run had read "every `D<m>` of the section" as a list and wrote `D1, D2, D3`.
- **`labels.md` names the status of a gate,** where it spoke of the verdict lines: a description holds the status alone.
- **The box in `docs/improvements.md`.** The session found its own slip of Task 27 by a search for the old names of the parts. It is no part of the block.
- **A checker outside the repository** compares a body with the logs it was written from. Not committed: every later task of the slice changes the form of a body, and a script in the repository would have to follow each.
- **Three dry runs instead of two.** One more on the logs of issue 55 after the two sentences above had changed.

No correction is recorded: no review ran, and the user corrected nothing in this task.

— session 2026-12-15, after the commit `2d3ce1a`

Decided by the user:

- **The push of `2d3ce1a`, with `b5e1a77` and `b62d157` below it, and the live check on issue 55,** with one go-ahead for both.
- **A description says what the work is for.** The user's reading: "What was done" lists what each task did, and the larger function they add up to stands nowhere; a reader has to open the issue or to work it out. The user wants the goal outlined, not in detail: an anchor for what the work is about.
- **It is built in this task,** with an eighth criterion at the block. Offered by the session and taken: the goal comes from the text of the plan above its first task, because a closing run does not read the issue, and that text is what a plan run made of it.
- **No run of its own for the goal.** The session recommended to wait for the next closing run on issue 55, the live check of Task 27.6: the paragraph is prose without a count or a link, and a dry run shows whether it can be followed.

Made while building and recording:

- **One sentence, in the words of a user of the application, without a file, a component or a task.** The skill calls it an outline and no summary, so that it does not repeat "What was done".
- **A second sentence, `Not part of it: …`, only where the plan says what it leaves out.** The session kept it from its proposal and told the user that it can go: a reviewer does not see otherwise what is missing on purpose. The user did not answer on it.
- **Where the plan says nothing on what the work is for, the paragraph is left out.** An agent makes up no goal from the headings of the tasks.
- **The goal stands in front of the fixed words.** A reader first learns what the pull request is for, then how it was built. T27.5-AC-06 holds as written: the fixed words are still among the first lines.
- **The watch was started a second time.** Its first call ended at the label with "GraphQL: Something went wrong while executing your query"; the issue had no new label and no run had started, so the user's go-ahead for one run was not used up.
- **The run is a second row of the section of the fourth slice in `results.md`,** and a closing run costs "16 to 27" credits there, where the page said "16 to 26".
- **No rule for the title.** Three runs on the same logs wrote three titles; each starts with the prefix and names the work.
- **No rule against reading the whole plan.** The run read `plan.md` with one `cat`, where the skill names the head, the headings and one line of a criterion. Nothing of the blocks is in its body.

No correction is recorded for this part either. The goal is a new criterion and no repair of what the block had asked for.

### Review Focus

- **Behavior claims:**
  - A closing run writes a paragraph of fixed words, five parts and the last line, and every number and every link of its table equals what the logs hold. Seen on pull request 57 and checked by a script.
  - "Decisions to confirm" holds the choices a user of the application would notice: on the logs of issue 55 the same four in four dry runs and in the run on GitHub.
  - A description starts with one sentence on what the work is for, taken from the head of the plan. Seen in one dry run, not in a run on GitHub.
- **Plan deviations:**
  - Instruction 1, "the sections "Sources" and "Body"" → also the head of the skill, which states the rule.
  - Instruction 1 → two rules more: the check of the sums, and a placeholder without angle brackets → the run of Task 27 and two dry runs.
  - Instruction 1, the parts of a body → the goal in front of them, and T27.5-AC-08 → the user's reading of the live check; the block was changed for it.
  - Instruction 3, "follows one link of every column of the table" → not reported by the user; the session read the links in the rendered page.
  - Key Locations → also `docs/improvements.md`, for the box Task 27 left open, and `docs/work/master/plan.md`, for the eighth criterion.
- **Assumptions / choices:**
  - The agent of a run on GitHub writes the goal as the subagent of the dry run did. For the rest of the body the run and the dry runs agreed this time.
  - The head of a plan says what the work is for. The plan of issue 55 says it as its scope; the dry run turned that into the words of a user.
  - The anchors open their section on GitHub. The rendered page holds the links, and the rendered log has the anchors; no link was followed in a browser by the session.
- **Scope notes:**
  - No script, no test, no workflow source and no lock file changed.
  - A body starts with a paragraph and no longer with `## What was done`; the watch `live-check.sh` prints the first line of a body and judges nothing by it.
  - The block of Task 27.5 changed after its first commit: one part and one criterion more.
  - `docs/improvements.md` changed in one box.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, "Body", the bullet "The goal" — the newest lines, and the only ones no run on GitHub has followed.
  - This log, the body of run 49531704690 — what a reader of pull request 57 has today.
  - `docs/work/master/plan.md`, Task 27.5, the bullet "The goal" and T27.5-AC-08.

### Test Evidence

All on 2026-12-15 in the session sandbox, on the final state unless noted.

- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. No script and no test changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- No workflow source and no lock file changed, so nothing was compiled.

The dry runs. Each is a subagent of the session on Claude Sonnet with a fresh context, with the prompt and in the workspaces of the dry runs of Task 27: the section "Closing run" of the workflow prompt with the values of issue 55, the skill read from a copy outside the workspace, the title and the body written to files in place of the call of `update_pull_request`. The fixture is the one of Task 27: the log of task 1 without `Quality findings`, F1 of task 3 `open`, a finding `Q2 (accepted)` in the log of task 4 and its T4-AC-05 `passed`, a finding `Q1 (registered)` in the log of task 5.

| Dry run | Logs | Skill | Checker |
|---|---|---|---|
| A | `origin/factory/fq-55` at `6727c0e` | the first text of this task | the cell "Decisions" of all five rows holds the IDs, such as `D1, D2, D3`, in place of the number; `"<n>h"` under "What was done" |
| B | the fixture | the first text | `"<n>h"` under "What was done", and nothing else: the states stand as Open, Accepted, Declined, Declined, Registered; the row of task 1 has `not recorded` under "Quality findings"; "20 of 20 acceptance criteria passed." stands alone |
| C | `origin/factory/fq-55` at `6727c0e` | the final text | no difference |

- The checker, a script outside the repository, reads the logs of a work branch and compares a body with them: the first paragraph word for word; the five headings and their order; the two lines of counts; the findings that are listed, their states and their order; every cell of every row with its text and its link, which holds the head of the branch, the path of the log and the anchor; the line below the table; the last line; and whether the body holds something that looks like an HTML tag.
- What the checker reads from the logs, tried before the dry runs came back: for `origin/factory/fq-55` 19 of 20 criteria, 4 and 2 fixed findings and 3 findings left; for the fixture 20 of 20, 4 and 2, and 5 left.
- "Decisions to confirm" holds the same four entries in all three dry runs: the Cancel button and the blocked save of the dialog (plan), a remaining time of 0 (Task 1, D3), the invalid estimate that is reset without a mark (Task 2, D2) and the estimate of 0 on a card (Task 5, D2). They are the four of the user's reading of 2026-12-14. The empty estimate saved as `null`, the unrounded fill and the unrounded width of the bar are listed in none.
- The bodies have 43, 42 and 43 lines and 8,431, 8,260 and 8,340 characters. The body of the run of Task 27 had 54 lines and 5,805 characters: fewer lines, and more characters because of the links of the table.
- Two titles read "[factory] Time tracking for issues", the one of dry run A "[factory] Add time tracking for issues: estimate, time section, dialog".

The body of dry run C. Every link is cut to its last segment here; in the body it is the full address.

````markdown
The factory built this pull request from a plan: one run and one commit per task, and every run left a log. The table at the end links the plan, the commits and the logs.

## What was done

- A pure function turns estimate, time spent and time remaining into the bar fill and the left and right texts (Task 1)
- The issue detail view has an "Original estimate (hours)" field that saves on blur; an invalid value is not saved (Task 2)
- The issue detail view shows a "Time tracking" section with a bar and two texts, and a click on it opens a dialog to edit time spent and time remaining (Tasks 3, 4)
- The board card shows the estimate as "(n)h" next to the issue key (Task 5)

## Decisions to confirm

- Plan: A dialog with a Cancel button and blocked save on invalid input was added: the spec names only "Done" ([creation log](…/docs-plan-creation.md))
- Task 1: A remaining time of 0 counts as a remaining time (only empty means "without"); time spent 0 counts as none, as the block says ([D3](…/task-1-time-tracking-function.md#own-decisions))
- Task 2: An invalid estimate is not saved and the field is reset to the issue's value, with no error mark ([D2](…/task-2-estimate-field.md#own-decisions))
- Task 5: An estimate of 0 counts as no estimate, so the card shows nothing ([D2](…/task-5-card-estimate.md#own-decisions))

## Not verified

19 of 20 acceptance criteria passed.

- Task 4, T4-AC-05, partial: After saving, the section shows the new texts and bar fill. The store updates the `issue` input as in Task 3; not tested in the dialog spec.

## Findings not fixed

- Declined, Task 1, F2: Briefing shows optional parameters, code requires them. Theoretical reach; the briefing is never rewritten, and the parameters accept `undefined`.
- Declined, Task 3, F1: The spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Declined, Task 3, F2: Unused import `SimpleChange` in the spec. Tidiness only.

Fixed and not listed: 4 findings of the reviews, 2 of the quality checks.

## Where to find the rest

| Task | Commit | Decisions | Review findings | Quality findings | Acceptance | Gate |
|---|---|---|---|---|---|---|
| [1 Add the time tracking calculation function](…/task-1-time-tracking-function.md) | [59fc2ab](…/59fc2ab36d02e5df7a153f93edd5d5322388f16a) | [3](…/task-1-time-tracking-function.md#own-decisions) | [1 declined, 1 fixed](…/task-1-time-tracking-function.md#review-findings) | [none](…/task-1-time-tracking-function.md#quality-findings) | [5 of 5](…/task-1-time-tracking-function.md#acceptance-coverage) | GREEN |
| [2 Add the "Original estimate (hours)" field to the detail view](…/task-2-estimate-field.md) | [607422e](…/607422e938ff49ec3c2e79e65adaf199f3dda8fc) | [5](…/task-2-estimate-field.md#own-decisions) | [1 fixed](…/task-2-estimate-field.md#review-findings) | [1 fixed](…/task-2-estimate-field.md#quality-findings) | [4 of 4](…/task-2-estimate-field.md#acceptance-coverage) | GREEN |
| [3 Show the "Time tracking" section in the detail view](…/task-3-time-tracking-section.md) | [5bdacc7](…/5bdacc713ff33eacf7bd2d9a7c17a3799abafcb0) | [3](…/task-3-time-tracking-section.md#own-decisions) | [2 declined, 1 fixed](…/task-3-time-tracking-section.md#review-findings) | [none](…/task-3-time-tracking-section.md#quality-findings) | [4 of 4](…/task-3-time-tracking-section.md#acceptance-coverage) | GREEN |
| [4 Edit time spent and time remaining in a dialog](…/task-4-time-tracking-dialog.md) | [1653adc](…/1653adca8d8e4c8c63e408793c003db27f1d1855) | [2](…/task-4-time-tracking-dialog.md#own-decisions) | [1 fixed](…/task-4-time-tracking-dialog.md#review-findings) | [1 fixed](…/task-4-time-tracking-dialog.md#quality-findings) | [4 of 5](…/task-4-time-tracking-dialog.md#acceptance-coverage) | GREEN |
| [5 Show the estimate on the board card](…/task-5-card-estimate.md) | [6727c0e](…/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb) | [3](…/task-5-card-estimate.md#own-decisions) | [none](…/task-5-card-estimate.md#review-findings) | [none](…/task-5-card-estimate.md#quality-findings) | [2 of 2](…/task-5-card-estimate.md#acceptance-coverage) | GREEN |

Every task with its acceptance criteria: [plan](…/plan.md). The choices of the plan runs: [creation log](…/docs-plan-creation.md).

Fixes #55
````

Temporary files: the two workspaces and the copy of the skill lie under the temp directory of the session, the checker and the outputs of the dry runs in its job directory, all outside the repository. They were not removed.

Not tested: everything on GitHub, the table and a link with an anchor through gh-aw among it. A task without a log; a work root without a creation log; a log without `Review findings`; a criterion with the status `skipped` or `N/A`.

— session 2026-12-15, after the commit `2d3ce1a`

The live check, on the fork, on 2026-12-15. Times are UTC. The push and the watches ran outside the session sandbox, the reads through the API inside it. The run ran the workflow of `origin/master` at `2d3ce1a`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 implement` | — | — | — | — | — | the watch ended at the label: "GraphQL: Something went wrong while executing your query on 2026-12-15T11:40:45Z"; the issue kept its labels, and no run started |
| `55 implement` | [49531704690](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49531704690) | `issues` | close | 8.2 min | 27.2 | `factory-status:review` |

"Duration" is the time from the creation of the run, 11:41:18, to its last update, 11:49:28. The credits are those of `agent_usage.json`, 27.2161.

- The watch: the issue went from `factory-status:review` to `factory-status:running` at 11:43:20 and back at 11:48:56. All eight jobs succeeded; the job `agent` ran from 11:43:21 to 11:46:48, 3.5 minutes.
- Comments on the issue: "Started the closing run." at 11:43:16 and "The closing run wrote the description of pull request #57. Review the pull request." at 11:48:54.
- The session has six tool calls: `skill` with `factory-close`; a shell call that restores `.github/skills`, switches to the work branch, prints the head and lists the work root; a shell call that reads `plan.md` and the creation log in full; two shell calls that read the five task logs in full; and `safeoutputs-update_pull_request` with the number 57, the title and a body of 8,327 characters, and no other argument.
- Pull request 57 afterwards: "[factory] Time tracking for issues: estimate, time spent, remaining", an open draft against `master`, `updated_at` 11:48:27. Its body has 50 lines and 9,338 characters with gh-aw's footer. It is the only open pull request with an `updated_at` of 2026-12-15.
- The checker on that body, against the logs of `origin/factory/fq-55`: no difference. That covers the paragraph of fixed words, the five headings, "19 of 20 acceptance criteria passed.", "Fixed and not listed: 4 findings of the reviews, 2 of the quality checks.", the three findings in their order, all 35 cells of the table with their links, the line below the table and the last line.
- The page as GitHub renders it, read through the API: one table with six rows and 35 cells; eight links with the anchor `#own-decisions`, five each with `#review-findings`, `#quality-findings` and `#acceptance-coverage`. gh-aw changed nothing in the table or in a link.
- `gh pr view 57 --json closingIssuesReferences` lists issue 55.
- "Decisions to confirm" holds the four entries of the dry runs. The declined findings stand in the order of the tasks: F2 of task 1, then F1 and F2 of task 3. The body has `"(n)h"` and no word in angle brackets.

The body the run wrote, without gh-aw's footer. Every link is cut to its last segment here.

````markdown
The factory built this pull request from a plan: one run and one commit per task, and every run left a log. The table at the end links the plan, the commits and the logs.

## What was done

- A pure function computes the bar fill and the left and right texts of the time tracking from estimate, time spent and time remaining (Task 1)
- The issue detail view has a field "Original estimate (hours)" that saves on blur, and a "Time tracking" section with bar and texts below it (Tasks 2, 3)
- A click on the "Time tracking" section opens a dialog to edit time spent and time remaining; "Done" saves both (Task 4)
- A board card shows the estimate as "(n)h" next to the issue key (Task 5)

## Decisions to confirm

- Plan: the dialog gets a Cancel button, and "Done" is blocked on invalid input: the spec names only "Done" ([creation log](…/docs-plan-creation.md))
- Task 1: a remaining time of 0 counts as a remaining time (only empty means "without"); time spent 0 counts as none ([D3](…/task-1-time-tracking-function.md#own-decisions))
- Task 2: an invalid estimate is not saved and the field is reset to the issue's value, with no error mark ([D2](…/task-2-estimate-field.md#own-decisions))
- Task 5: an estimate of 0 counts as no estimate, so the card shows nothing ([D2](…/task-5-card-estimate.md#own-decisions))

## Not verified

19 of 20 acceptance criteria passed.

- Task 4, T4-AC-05, partial: After saving, the section shows the new texts and bar fill. The store updates the `issue` input as in Task 3; not tested in the dialog spec.

## Findings not fixed

- Declined, Task 1, F2: Briefing shows optional parameters, code requires them. Theoretical reach; the briefing is never rewritten, and the parameters accept `undefined`.
- Declined, Task 3, F1: the spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Declined, Task 3, F2: unused import `SimpleChange` in the spec. Tidiness only.

Fixed and not listed: 4 findings of the reviews, 2 of the quality checks.

## Where to find the rest

| Task | Commit | Decisions | Review findings | Quality findings | Acceptance | Gate |
| --- | --- | --- | --- | --- | --- | --- |
| [1 Add the time tracking calculation function](…/task-1-time-tracking-function.md) | [59fc2ab](…/59fc2ab36d02e5df7a153f93edd5d5322388f16a) | [3](…/task-1-time-tracking-function.md#own-decisions) | [1 declined, 1 fixed](…/task-1-time-tracking-function.md#review-findings) | [none](…/task-1-time-tracking-function.md#quality-findings) | [5 of 5](…/task-1-time-tracking-function.md#acceptance-coverage) | GREEN |
| [2 Add the "Original estimate (hours)" field to the detail view](…/task-2-estimate-field.md) | [607422e](…/607422e938ff49ec3c2e79e65adaf199f3dda8fc) | [5](…/task-2-estimate-field.md#own-decisions) | [1 fixed](…/task-2-estimate-field.md#review-findings) | [1 fixed](…/task-2-estimate-field.md#quality-findings) | [4 of 4](…/task-2-estimate-field.md#acceptance-coverage) | GREEN |
| [3 Show the "Time tracking" section in the detail view](…/task-3-time-tracking-section.md) | [5bdacc7](…/5bdacc713ff33eacf7bd2d9a7c17a3799abafcb0) | [3](…/task-3-time-tracking-section.md#own-decisions) | [2 declined, 1 fixed](…/task-3-time-tracking-section.md#review-findings) | [none](…/task-3-time-tracking-section.md#quality-findings) | [4 of 4](…/task-3-time-tracking-section.md#acceptance-coverage) | GREEN |
| [4 Edit time spent and time remaining in a dialog](…/task-4-time-tracking-dialog.md) | [1653adc](…/1653adca8d8e4c8c63e408793c003db27f1d1855) | [2](…/task-4-time-tracking-dialog.md#own-decisions) | [1 fixed](…/task-4-time-tracking-dialog.md#review-findings) | [1 fixed](…/task-4-time-tracking-dialog.md#quality-findings) | [4 of 5](…/task-4-time-tracking-dialog.md#acceptance-coverage) | GREEN |
| [5 Show the estimate on the board card](…/task-5-card-estimate.md) | [6727c0e](…/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb) | [3](…/task-5-card-estimate.md#own-decisions) | [none](…/task-5-card-estimate.md#review-findings) | [none](…/task-5-card-estimate.md#quality-findings) | [2 of 2](…/task-5-card-estimate.md#acceptance-coverage) | GREEN |

Every task with its acceptance criteria: [plan](…/plan.md). The choices of the plan runs: [creation log](…/docs-plan-creation.md).

Fixes #55
````

The user's reading of the page, from a screenshot of the whole description: it looks good. What the user would still change: the description does not say what the goal is, the larger function the tasks add up to; a reader has to open the issue or to work it out. Nothing else was named, and the user did not report on the links of the table.

The dry run for the goal, D, as the dry runs above: on the logs of `origin/factory/fq-55`, with the final text of the skill.

- Its body starts: "Users can see and edit the estimate, the time spent and the time remaining of an issue in its detail view, and see the estimate on the board card. Not part of it: the dialog for a new issue, sums per column." The paragraph of fixed words follows, then "What was done".
- The head of the plan it was written from reads: "The plan adds the display and editing of them in the issue detail view and the estimate on the board card. Not part of it: the dialog for a new issue, sums per column." The subagent reported that the plan has no sentence on the purpose of its own and that it put the scope into the words of a user.
- The checker, which now takes one paragraph in front of the fixed words as the goal: no difference. The body has 46 lines.

On the final state of the tree, which differs from `2d3ce1a` in the goal, in `results.md`, in the block of the plan and in this log: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the outputs of both watches, the artifacts of the run and the body of pull request 57 lie in the job directory and under the temp directory of the session, outside the repository.

Not tested: the goal in a run on GitHub; a plan whose head says nothing on what the work is for; a link of the table followed in a browser; and what the first part of this section names.

### Acceptance Coverage

- **T27.5-AC-01** — partial: verified live, no automated test. "Decisions to confirm" of the description that run 49531704690 wrote holds four entries, and none on where code lives, a name, a type or the style of a test.
- **T27.5-AC-02** — partial: verified live, by the checker. The description states "19 of 20 acceptance criteria passed." and names T4-AC-05 with its text and the reason of its log. "20 of 20" without a line below it was seen on the fixture alone.
- **T27.5-AC-03** — partial: verified live, by the checker, for three declined findings and the count of six fixed ones. An open, an accepted and a registered finding were seen on the fixture alone.
- **T27.5-AC-04** — partial: verified live. By the checker for the findings; read by the session for the decisions and the criterion, whose lines start with `Plan:` or with their task.
- **T27.5-AC-05** — partial: verified live, by the checker: every cell of the five rows equals what its log holds, and every link has the head, the path of its log and the anchor of its section. The rendered page holds the table and the links. No link was followed in a browser.
- **T27.5-AC-06** — partial: verified live: the body of the run starts with the paragraph of the skill, word for word. With the goal in front of it, it is the second paragraph; seen in dry run D.
- **T27.5-AC-07** — partial: verified live: pull request 57 lists issue 55 as the issue it closes, and the run ended `factory-status:review`.
- **T27.5-AC-08** — partial: seen in dry run D alone. Its first sentence outlines the work in the words of a user, names what the plan leaves out and names no file and no task.
- **XC-24** (contribution) — the closing run 49531704690 is a row of `.github/factory/results.md`. The watch that ended at the label started no run.

### Open Issues

- The goal of the work at the head of a description has not been written by a run on GitHub (→ Task 27.6, whose live check is a closing run on issue 55)

### Context for Next Task

What a later task builds on:

- A body starts with the goal of the work, one sentence from the head of the plan, where the plan gives one; then the paragraph of fixed words. Its headings are `## What was done`, `## Decisions to confirm`, `## Not verified`, `## Findings not fixed` and `## Where to find the rest`, and it ends with `Fixes #<issue>`. The links to the plan and to the creation log stand in the line below the table.
- The table has the columns Task, Commit, Decisions, Review findings, Quality findings, Acceptance and Gate, one row per task.
- The agent reads `plan.md` above its first task, every task heading with its number and its title and the line of a criterion that "Not verified" lists; `task-log/docs-plan-creation.md`; and of each task log the front matter and the sections `Own decisions`, `Result`, `Review findings`, `Quality findings` and `Acceptance Coverage`.
- gh-aw passes a Markdown table and a link with an anchor unchanged. Its sanitizer turns a word in angle brackets outside code into a tag.
- A change of the skill needs no recompile, and a run loads the skill of `origin/master`.

For the next closing run on issue 55:

- Look at its first paragraph: the goal has not been seen in a run on GitHub.
- The checker says what a body breaks: `t275-check.py <repository> origin/factory/fq-55 55 <body file> <task>=<hash>,…`, in the job directory of this session. It takes a body with or without gh-aw's footer and prints the goal it found. A part that a later task adds to a body needs a line in it.
- A closing run took 8.2 minutes and 27.2 AI credits here. It replaces the body of pull request 57; the body of run 49531704690 is in this log.

State of the fork after the check:

- `origin/master` is at `2d3ce1a`; the goal and the record of the live check are local and not committed. A run writes the goal only once that commit is pushed.
- Issue 55 carries `factory-status:review`, and pull request 57 has the description of run 49531704690, without a goal. The other issues and pull requests were not touched.

Gotchas:

- The watch ends when the label cannot be set, and the exit code of a pipe into `tee` is that of `tee`: read its first lines before waiting for a run.
- The workspaces of the dry runs keep a local branch of the work branch; put a workspace back on `master` before the next run, and copy the changed skill to the place outside it.
- A dry run with a subagent shows whether a text can be followed, not whether a run follows it.
- `git push` and `gh` need a command outside the session sandbox; `curl` reads of the public API work inside it.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                          |   2 +-
 .github/factory/labels.md                          |   2 +-
 .github/factory/results.md                         |   7 +-
 .github/skills/factory-close/SKILL.md              |  11 +-
 docs/work/master/plan.md                           |   4 +-
 .../task-log/task-27.5-rebuild-pr-description.md   | 205 ++++++++++++++++-----
 6 files changed, 173 insertions(+), 58 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/factory/results.md
 M .github/skills/factory-close/SKILL.md
 M docs/work/master/plan.md
 M docs/work/master/task-log/task-27.5-rebuild-pr-description.md
```

HEAD is `2d3ce1a`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 21df0e08-255a-416a-ab1e-7cd9c89b1852 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/21df0e08-255a-416a-ab1e-7cd9c89b1852.jsonl
