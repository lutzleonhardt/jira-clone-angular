# docs-fourth-slice-plan

### Task

Added the task plan of the factory's fourth slice: Tasks 25 to 35 in fourteen blocks, and the cross-cutting criteria XC-16 to XC-24.

### Status

DONE

Documentation only. No independent review has been performed. Nothing under `.github/` changed and nothing ran on GitHub.

- The slice has no spec file. It was planned from a chat of 2026-12-14, in a session of the repository `software-factory`. The record of its decisions is the part "Decided on 14 December 2026" of `design/target-design-and-roadmap.md` there, at commit `8c4b3a1`; the log `docs-plan-update-after-slice-3` of that repository says how they came about.
- The user approved the task breakdown and four assumptions from a summary in German. The text of the fourteen blocks has not been read by the user.

### Root Cause

Not a defect. The third slice ended on 2026-12-14 with Task 24. The target design had cut the fourth slice on 11 December as reading comments since the factory's last comment, a spec stage and a run that works on feedback. The user questioned that cut in the session, with issue 55, its plan, its logs and pull request 57 as the case, and the cut changed: steering by comments at the plan and at the finished pull request, feedback as appended tasks, a weighted description with numbers and screenshots, and no spec stage and no step mode in this slice.

### Files Modified

- `docs/work/master/plan.md` (modified):
  - Title and `Spec:` line name the fourth slice and the chat as its source; a paragraph on the slice; the terms *unread comment* and *feedback run*
  - Tasks 25 and 26, the two probes: what a run reads of comments, and the path of a screenshot into a pull request
  - Tasks 27, 28 and 28.5, which need no new commit of the kit: the weighted description, its numbers, and the gate as CI on pull requests
  - Tasks 29 to 32: a plan run reads the comments of the issue and of the pull request, the comment of a plan run shows decisions and open questions, and `factory:plan` works on a finished plan
  - Tasks 33.1 and 33.2: the feedback run of `factory:implement`
  - Tasks 34 and 34.5: screenshots in the description, and the label flow drawn as built
  - Task 35: the validation, with the first human review and merge of a factory pull request
  - Cross-Cutting Acceptance: XC-16 to XC-24
- `docs/work/master/task-log/docs-fourth-slice-plan.md` (new) — this log

### Files Read (Context Only)

- `docs/specs/playground-third-slice.md` in full; `docs/specs/playground-second-slice.md` by grep
- `docs/work/master/plan.md`: the preamble, the blocks of Tasks 15 to 20, 23 and 24, the cross-cutting criteria
- `docs/work/master/task-log/task-24-validation-third-slice.md` in full; of `task-15-probe-review-and-closing-run.md` the part on the filter of comments; `docs/improvements.md`, the open entries
- `.github/factory/`: `transitions.mjs` and `run-comments.mjs` in full; `transition-run.mjs` from line 56; `github-access.mjs` from line 60; of `labels.md` the sections on what a command starts, the plan run and the chain; of `gates.md` Usage, Verdict and "Who runs the gate"; the headings of `README.md`, `results.md` and `models.md`; the heads of `live-check.sh` and `fixture.sh`; `gates.conf`
- `.github/workflows/factory-plan.md` and `factory-implement.md` in full; `factory-plan.lock.yml` by grep
- `.github/skills/factory-plan/SKILL.md` and `.github/skills/factory-close/SKILL.md` in full
- `package.json` (scripts), `angular.json` by grep
- `origin/factory/fq-55`: `plan.md`, the creation log and the logs of tasks 1, 2 and 4 in full, the diff stat against `30155d6`
- GitHub, through the public API: issue 55 with its 15 comments, pull request 57 with its body, the count of its comments
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `f4a26f0`: of `unattended/plan-run/SKILL.md` the lines 8 to 182
- `github/gh-aw-mcpg` at the tag `v0.5.6`: of `guards/github-guard/rust-guard/src/labels/` the file `response_items.rs`, lines 215 to 320, and the function `user_authored_integrity` of `helpers.rs`
- `design/target-design-and-roadmap.md` of the repository `software-factory` in full

### Key Decisions

Decided by the user in the session, on 2026-12-14:

- **The text of an issue is the spec.** No spec stage in this slice, and no spec file for the slice itself.
- **Comments steer at the stops that exist:** at a plan, at a blocked run and at a finished pull request. No stop between the tasks of a chain, and none after a briefing; step mode waits for what the reviews of Task 35 show.
- **A plan run amends the plan** with the comments it does not name yet. It does not rebuild the plan from all comments.
- **Feedback on a finished pull request becomes appended tasks.** `factory:plan` appends and waits; `factory:implement` appends and runs through. The session had proposed `factory:plan` as the required step; the user objected that nobody plans again for a small change.
- **Comments on the pull request are read,** the comments on lines included; the factory writes into no thread.
- **Screenshots as evidence for a change of the UI,** taken by the closing run.
- **The task breakdown as proposed,** with the human review and the merge in Task 35 and a task for a CI workflow, and with four assumptions: `factory:implement` takes unread comments along at every station with a plan; no spec file; no way for feedback on the pull request of a single-task run; the numbers of a description are computed by the start step.

Made by the session:

- **The plan names the comments it read, by link,** in place of the window "since the factory's last comment" of the target design. That window loses a comment written during a run, and the start comment of a run is itself a comment of the factory. The user did not object.
- **The start step counts unread comments** (Task 31). Added while the block was written and not shown before. Without the count `factory:plan` on a finished plan would start an agent that finds nothing, and Task 33.1 needs it to decide a feedback run.
- **Tasks 28.5 and 34.5 have point numbers,** so that the numbers the user approved stay: Task 32 as the line for the demo, Task 35 as the validation.
- **Task 34.5** was added from a question of the user during the writing, whether the design page of the label flow still fits and when it goes into the README. It answers the register entry of Task 10.
- **Tasks 33.1 and 33.2 are cut as Tasks 19.1 and 19.2 were:** the decision tested without GitHub, then the workflow with its live checks, pushed together.
- **The validation keeps its own task,** as in the earlier slices, although the plan skill names no stand-alone verification task: its outcome is the results file and the first review records.
- **Fourteen blocks, above the eight the plan skill names as its bound.** The third slice had twelve. Tasks 26 and 34, the screenshots, can be cut off as a slice of their own.
- No correction of this session is one a script could guard: no review took place.

### Review Focus

- **Behavior claims:**
  - Each of the fourteen blocks can be read without the chat and without another block: its instructions, criteria and discoveries hold what a session needs at its start.
  - Every Key Location that names an existing file or symbol resolves at `3046fb6`.
  - The transition script reads the fourteen new headings as tasks.
- **Plan deviations:** No plan (docs lane).
- **Assumptions / choices:**
  - The blocks of Tasks 29, 31, 32, 33.2 and 34 expect things of the kit that it has not delivered: comments as an input of `plan-run`, the blocks `Decisions` and `Open questions`, comments named by their full link, tasks appended to a finished plan, and a line `Visual check`. Each of these blocks is rewritten against the commit of the kit before it starts.
  - The count of unread comments in the start step follows the association of an author. The filter of the gateway does more; the block of Task 31 says where the two differ.
  - The paragraph on the demo line in the preamble: the user approved the plan after the line was proposed and never named it.
  - "Four of 16 decisions change behavior", in the block of Task 27, is the reading of the session.
- **Scope notes:**
  - The preamble has 32 lines; the plan skill names 30 as its bound.
  - `docs/improvements.md` is unchanged. The blocks of Tasks 27, 28.5, 29, 34 and 34.5 name the entries they close.
  - This log and the plan were written from a session of another repository.
- **Read next:**
  - `docs/work/master/plan.md`, Tasks 31 and 33.1 — the two blocks with design the user has seen only as a summary.
  - The same file, Task 29, instruction 3 and the Key Discoveries — what the kit has to deliver.
  - The same file, Task 35, instructions 3 and 4 — the human review and the merge, which the third slice left out.

### Test Evidence

All on the final state of the plan, on 2026-12-14.

- `planProgress` of `.github/factory/transitions.mjs`, called on the plan → the last fifteen tasks are `24`, `25`, `26`, `27`, `28`, `28.5`, `29`, `30`, `31`, `32`, `33.1`, `33.2`, `34`, `34.5` and `35`, each with its title.
- `git diff --check -- docs/work/master/plan.md` → no output. `git diff --stat` → 756 insertions, 2 deletions.
- The criteria per new block, counted by their IDs: 4, 5, 4, 4, 4, 6, 4, 5, 5, 6, 6, 5, 2 and 5, in the order of the tasks.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- Key Locations, resolved by reading: the functions and constants of `transitions.mjs`, `transition-run.mjs`, `run-comments.mjs` and `github-access.mjs` that the blocks name; the sections of `labels.md`, `README.md` and `gates.md`; the commits `4585744`, `dd30bcb` and `a3ab905` of the earlier probes.
- Read, not run: the gateway `gh-aw-mcpg` `v0.5.6`, which the lock file of `factory-plan` pins, rates the items of `pull_request_read` with `get_comments`, `get_reviews` and `get_review_comments` by their author.
- Not checked: whether the kit can deliver what the blocks expect; every statement a block marks as never run; how GitHub renders the plan. No automated test covers a plan.
- Temporary probes: none.

### Open Issues

None without a task. What is open is the work of Tasks 25 to 35.

### Context for Next Task

- **Tasks 25 to 28.5 can start at once.** They need no new commit of the kit: the two probes, the weighted description, the numbers and the CI workflow.
- **Tasks 29 to 34 wait for the kit.** The register of the repository `software-factory` has the entry with what the kit has to deliver; the hand-over to the kit's session is not written.
- **The demo line is Task 32.** Without Tasks 33.1 and 33.2 feedback takes two commands, and without Task 34 a description has no screenshots.

Gotchas:

- Tasks 31 and 33.1 rest on the plan naming a comment by its full link. If the kit names comments another way, both blocks change.
- The live checks of Tasks 27, 28, 31 and 32 use issue 55 with pull request 57. Task 35 reviews that pull request as well, so keep its body before each closing run in the log of the task.
- A probe needs temporary commits on `origin/master`, and `master` is ahead of `origin/master`: push before a probe, with the user's go-ahead.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

### Git State

`git diff --stat`:

```
 docs/work/master/plan.md | 758 ++++++++++++++++++++++++++++++++++++++++++++++-
 1 file changed, 756 insertions(+), 2 deletions(-)
```

`git status --short -- docs .github`:

```
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-fourth-slice-plan.md
```

HEAD is `3046fb6`, two commits ahead of `origin/master`. Nothing is staged.

### Sessions

- claude-code 4fc8e77f-28aa-45cb-a118-e35ef900bddd (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-software-factory/4fc8e77f-28aa-45cb-a118-e35ef900bddd.jsonl
