# Task 27.5 — Rebuild the description around what a reviewer has to judge

### Task

Rebuilt the description a closing run writes around what a reviewer has to judge: a first paragraph of fixed words, one part of decisions for a human to confirm, the acceptance criteria with their number, the findings that were not fixed, and a table that links per task the commit, the log and the sections of the log. A change of the stage skill `factory-close` and of the documents that describe a description.

### Status

DONE

Instructions 1 and 2 of the block are done: the skill, `labels.md` and `README.md`.

Not done: instruction 3, the live check on issue 55 with the user's reading of the new description of pull request 57. It needs this change on `origin/master` and the user's go-ahead for the push and for the run. The row of `results.md`, what gh-aw does to the table and what the user would still change come with it, in a second wrap-up. Until then three dry runs with a subagent stand for it. No independent review has been performed.

### Files Modified

- `.github/skills/factory-close/SKILL.md` (modified) — the head says by which rule a description is built; "Sources" takes the title of a task heading and the status in `gate`; "Body" is rewritten: the first paragraph, "What was done", "Decisions to confirm", "Not verified", "Findings not fixed", the table "Where to find the rest" and the last line, with the rules of each part and of the order
- `.github/factory/labels.md` (modified) — "The closing run": the rule of a description, the table of its parts, who decides on a decision, what a line starts with, and the status of a gate in place of its verdict line
- `.github/factory/README.md` (modified) — "A plan and its chain of task runs": a review starts at the description and goes on through its table, task by task; the description lists the findings that were not fixed
- `docs/improvements.md` (modified) — the box of the entry of Task 22.2 on the quality findings is ticked; Task 27 had closed the entry in its text and left the box open
- `docs/work/master/task-log/task-27.5-rebuild-pr-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the block of Task 27.5; the preamble was read for Task 27 and changed in two sentences by the plan amendment of this session
- `docs/work/master/task-log/task-27-weight-pr-description.md` and `docs-plan-description-rebuild.md`, both written in this session
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run"; of `.github/factory/README.md` the two paragraphs on the review
- gh-aw at the tag `v1.2.2`, through the API of GitHub: of `actions/setup/js/sanitize_content_core.cjs` the list of its functions, `sanitizeContentCore` in full, and the heads of `sanitizeUrlDomains` and `convertXmlTags`
- The bodies and the reports of the three dry runs; the logs of issue 55 on `origin/factory/fq-55` and on the fixture, through the checker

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

### Review Focus

- **Behavior claims:**
  - A closing run writes a first paragraph of fixed words, five parts and the last line. "Decisions to confirm" holds the choices a user of the application would notice; on the logs of issue 55 these were the same four in three dry runs. Not seen in a run on GitHub.
  - "Not verified" starts with the number of the criteria that passed, of all, and "Findings not fixed" lists what was not fixed, by state and then by task, with the fixed findings as a count.
  - The table has one row per task, and each of its numbers equals what the log holds and links into the section it counts. Checked by a script for the last dry run on each set of logs.
- **Plan deviations:**
  - Instruction 1, "the sections "Sources" and "Body"" → also the head of the skill, which states the rule.
  - Instruction 1 → two rules more: the check of the sums, and a placeholder without angle brackets → the run of Task 27 and two dry runs.
  - Instruction 3, the live check, the row of `results.md` and the user's reading → not yet → they need the push.
  - Key Locations → also `docs/improvements.md`, for the box Task 27 left open; `.github/factory/results.md` is untouched so far.
  - Key Discoveries, "Not known: whether gh-aw passes a Markdown table and a link with an anchor" → read in the source; still not seen on a page.
- **Assumptions / choices:**
  - The agent of a run on GitHub follows the forms of the lines and of the cells. In Task 27 it broke three finer rules that every dry run had kept; the forms here are more mechanical, and the checker says what a body breaks.
  - A subagent on Claude Sonnet in a workspace of depth 1 stands for the agent of a run on Copilot CLI with `claude-sonnet-5.5`.
  - The anchors `#own-decisions`, `#review-findings`, `#quality-findings` and `#acceptance-coverage` open their section on GitHub. Seen in the HTML of one rendered log during the planning; no link was followed in a browser.
- **Scope notes:**
  - No script, no test, no workflow source and no lock file changed. The end step of a closing run finds gh-aw's footer and does not depend on the parts.
  - A body starts with a paragraph now and no longer with `## What was done`; the watch `live-check.sh` prints the first line of a body and judges nothing by it.
  - The pull request of a single-task run keeps its five-part body.
  - `docs/improvements.md` changed in one box.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, "Body" — the template and the rules of "Decisions to confirm" and "Where to find the rest"; the whole behavior of the agent is these lines.
  - This log, the body of dry run C — what a reader of pull request 57 would get.
  - `.github/factory/labels.md`, the table under "The closing run" — whether it says what the skill says.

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

### Acceptance Coverage

- **T27.5-AC-01** — partial: seen in three dry runs, no run on GitHub and no automated test. "Decisions to confirm" holds four entries, and none on where code lives, a name, a type or the style of a test.
- **T27.5-AC-02** — partial: by the checker. The dry runs A and C state "19 of 20 acceptance criteria passed." and name T4-AC-05 with its text and the reason of its log; dry run B, on the fixture, states "20 of 20" and no line below it.
- **T27.5-AC-03** — partial: by the checker. The findings a body lists are those the logs hold as not fixed, three in the dry runs A and C and five in B, and the last line counts four fixed findings of the reviews and two of the quality checks.
- **T27.5-AC-04** — partial: by the checker for the findings, whose lines start with their state and stand by state and then by task. Read by the session for the two other parts: each line starts with `Plan:` or with its task, in the order of the tasks.
- **T27.5-AC-05** — partial: by the checker for dry run C, and for dry run B but for its bullet with `"<n>h"`: every cell of every row equals what the log holds, and every link has the head, the path of the log and the anchor of its section. No link was followed in a browser.
- **T27.5-AC-06** — partial: the first paragraph of all three bodies is the one of the skill, word for word.
- **T27.5-AC-07** — partial: all three bodies end with `Fixes #55`. That a merge closes the issue and that the run ends `factory-status:review` is for the live check.
- **XC-24** (contribution) — open: this task has had no real run. The closing run of the live check becomes a row of `.github/factory/results.md`.

### Open Issues

- The live check on issue 55, the user's reading of the new description of pull request 57, what gh-aw changed in the table or in a link, and the row of the run in `.github/factory/results.md` (→ Task 27.5, a second wrap-up after the push)

### Context for Next Task

What a later task builds on:

- A body starts with the paragraph of fixed words. Its headings are `## What was done`, `## Decisions to confirm`, `## Not verified`, `## Findings not fixed` and `## Where to find the rest`, and it ends with `Fixes #<issue>`. The links to the plan and to the creation log stand in the line below the table.
- The table has the columns Task, Commit, Decisions, Review findings, Quality findings, Acceptance and Gate, one row per task.
- The agent reads `plan.md` above its first task, every task heading with its number and its title and the line of a criterion that "Not verified" lists; `task-log/docs-plan-creation.md`; and of each task log the front matter and the sections `Own decisions`, `Result`, `Review findings`, `Quality findings` and `Acceptance Coverage`.
- A change of the skill needs no recompile, and a run loads the skill of `origin/master`.

The live check that is still to run:

```sh
./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 55 implement
```

- About seven minutes and 26 AI credits. It replaces the body of pull request 57; the two bodies before it are in the log of Task 27.
- The checker says what the body of the run breaks: `t275-check.py <repository> origin/factory/fq-55 55 <body file> <task>=<hash>,…`, in the job directory of this session. It expects a body with its footer of gh-aw or without it.
- What to look at on the page: whether the table renders, whether a number opens its section, how many entries "Decisions to confirm" has, and whether a line of gh-aw's sanitizer changed anything in a cell.
- State of the fork: `origin/master` is at `8eabf36`. The local `master` is ahead of it by `b5e1a77`, by `b62d157` and by the commit of this task. Pull request 57 has the description of run 49506601275, and issue 55 carries `factory-status:review`.

Gotchas:

- The workspaces of the dry runs keep a local branch of the work branch; put a workspace back on `master` before the next run, and copy the changed skill to the place outside it.
- A dry run with a subagent shows whether a text can be followed, not whether a run follows it.
- `git push` and `gh` need a command outside the session sandbox; `curl` reads of the public API work inside it.

### Git State

`git diff --stat`:

```
 .github/factory/README.md             |   4 +-
 .github/factory/labels.md             |  17 +++---
 .github/skills/factory-close/SKILL.md | 100 ++++++++++++++++++++--------------
 docs/improvements.md                  |   2 +-
 4 files changed, 70 insertions(+), 53 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-close/SKILL.md
 M docs/improvements.md
?? docs/work/master/task-log/task-27.5-rebuild-pr-description.md
```

HEAD is `b62d157`, two commits ahead of `origin/master` at `8eabf36`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 21df0e08-255a-416a-ab1e-7cd9c89b1852 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/21df0e08-255a-416a-ab1e-7cd9c89b1852.jsonl
