# Task 35 — Record the validation of the fourth slice

### Task

Record the validation of the fourth slice: seed issues on the workflow as the slice leaves it, the first human review of a pull request of the factory, a merge by the user, and the answers in the results file. This first part moves the pin of the kit in both workflows to `58b655b`, the commit of the kit's Task 14, so that the seeds run on it.

### Status

IN PROGRESS

This is a log before the work of the task, written on the user's word together with the commit of the pin: a workflow that a label starts runs from `origin/master`, so the pin has to be committed and pushed before the first seed. The final wrap-up replaces this status.

Done, in the working tree, not committed and not pushed: the pin of the kit in the two workflow sources, compiled into their lock files. The texts of two seed issues are written and approved by the user.

Not done: every instruction of the block. No seed has run, no pull request is reviewed or merged, and the results file and the register are unchanged. No run has used the kit at `58b655b`.

No independent review has been performed.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the kit commit `58b655b14bebb2a12d7058aad834609f87537216`, before `8d5f4c4`
- `.github/workflows/factory-plan.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in one `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head
- `.github/workflows/factory-implement.md` (modified) — the same commit in the four entries of `task-run`, `task-review`, `task-quality` and `plan-run`
- `.github/workflows/factory-implement.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in four `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head
- `docs/work/master/task-log/task-35-validation-fourth-slice.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 35; the headings of the tasks
- `docs/work/master/task-log/`: `task-34.5-label-flow-as-built.md` in full, as the predecessor; `task-34-screenshots-in-description.md` and `task-24-validation-third-slice.md` in full; of the logs of Tasks 25 and 26 the lines that name their probe runs
- The kit, local clone `~/projects/skill-kit-agentic-workflow`, branch `unattended-skills` at `58b655b`: `docs/work/unattended-skills/task-log/task-14-visual-check-input-and-step.md` in full; `git diff 8d5f4c4 58b655b -- unattended README.md`, its file list and the changed lines of the rendered `plan-run` and `task-run`
- `.github/factory/results.md` — the head, "How to read a row", the eight sections of the fourth slice, "Left out" and the headings; `docs/improvements.md` by search, for the entries on a human review, on what stays on the fork and on the limits
- `.github/factory/compile.sh` in full; the head of `live-check.sh`; of `README.md` the section "The casefile kit"; of `.github/skills/factory-close/SKILL.md` the rule on the line `Visual check` and the section "Screenshots"; of `labels.md` the paragraphs on the visual check
- The application, for the seed issues: `src/app/interface/issue.ts`; under `src/app/project/` the state of the project and of the filter, `utils/issue.ts`, the components of the board, of an issue and its detail view, of the search drawer and `add-issue-modal.component.ts`, and the pages of an issue and of the settings; the ids of the icon sprite in `svg-definitions.component.html`; the mock data `src/assets/data/project.json` by a script
- GitHub, through the public API inside the sandbox: the open issues with their labels, the open pull requests and the branches of the fork; its run list since 2026-12-14T16:45Z; the head of the branch `unattended-skills` of `lutzleonhardt/casefile`

### Key Decisions

Decided by the user:

- **The seeds run on the kit as its Task 14 leaves it.** The user started the task with the words that the kit was extended for it and pointed at the log of the kit's Task 14. That log hands one open question to this task: whether the sentence on the input of a visual check holds in the consumer's CLI, where a real plan run had left the input out.
- **The briefing as proposed,** in one answer. Its three recommendations:
  - The pin is a commit of its own before the seeds and holds nothing else, so that a seed run that stands out has one possible cause.
  - The feedback of the seeds 2 and 3 is what the user objects to in the review, and no comment written for the check. So the review of the pull request of seed 1 comes before seed 2, and the rest of the task waits for the user's review time. Rejected: comments that the session proposes, with all seeds on one day and the review after them.
  - No seed is built to break the build or the browser of a closing run. T34-AC-03, which the log of Task 34 hands to this task, will be recorded as not shown.
- **The texts of seed 1 and seed 4, this log, the commit of the pin, the push, the two issues and their command labels,** with one go-ahead.

Made by the session:

- **What the pin brings.** Between `8d5f4c4` and `58b655b` lie the kit's Tasks 12.1 and 14; `task-review`, `task-quality` and the CLI are unchanged.
  - `plan-run`: where the application does not start in the state of a visual check, the line names the input that brings it; a state that no input brings is a question on behavior, whose proposal says which data a task adds or that the task has no visual check.
  - `plan-run`: an entry of `Decisions` with the link of a comment says what the comment settles and no more; what the comment leaves open is a question of its own.
  - `task-run`: a run executes a step that its caller places for the visual check between the phases Implement and Log. The factory places none, so a task run starts nothing for the line, as before; that step is Task 36.
- **`factory-close` and `labels.md` are unchanged.** The rule of the closing skill "Reach the state as a user would" covers a line that names its input. `labels.md` describes the line without the input; its sentence follows with the record, after a run has written such a line.
- **Nothing is to add for the runs before this task.** Of the 31 runs since Task 24 that were not skipped, 28 are rows of the results file and one, a rejected command, is named in the text of its section. The two others are the probe runs of Tasks 25 and 26, which "Left out" does not name yet.
- **Seed 1, "Mark an issue with a star".** An issue can carry a star, the detail view gets a button for it, a card on the board shows it, and "The column Done shows no stars".
  - The question the text leaves open is in that last sentence: whether an issue loses its star when it moves to Done or the star is only not shown there, and whether a done issue has the button.
  - The state behind an input: the text says that no issue of the sample data has a star. A card with a star is then reached by a click in the detail view alone, which is the case of the kit's first sentence. Without that clause a plan run can propose a star in the data, as seven of eight trial runs of the kit did, and the line would need no input.
  - A star and not a flag: the icon sprite has `star` and no flag, so no run has to draw an icon.
- **Seed 4, "Issue moved back through the status dropdown does not land at the end of its column".** A real defect, found by reading `src/app/project/state/project/project.query.ts`: `lastIssuePosition` returns the number of issues of a status, and `issue-status.component.ts` gives a moved issue that number plus one as its position. After an issue has left a column, the count is below the highest position, and the next issue that comes in ties with the last card. The text names the steps and the symptom and not the cause. No open pull request holds the fix: pull request 58 changes the drop of a dragged card.
  - Rejected for seed 4: "Recent Issues" of the search drawer, which shows the first five issues of the data. What "recent" means there is a choice on behavior, and the seed is to be a clear bug.
- **The seeds 2 and 3 have no text yet.** Each is a comment of the user's review: on a line of the pull request of seed 1, and on pull request 57.
- **The status `IN PROGRESS`.** A log knows `DONE` and `BLOCKED`, and neither is true here. The user asked for a first log with the commit of the pin.
- **No correction is recorded:** no review ran, and the user corrected nothing that had been built.

### Review Focus

- **Behavior claims:**
  - Both workflows take every skill of the kit and the CLI from `58b655b`; the lock files differ from those of `72d7cfd` in that commit and in their metadata lines alone.
  - No behavior of the factory on that pin is shown yet.
- **Plan deviations:**
  - The block names no pin → both workflows move to `58b655b` → the kit's Task 14 hands its open question to this task; user.
  - Instruction 2, "propose each and create it after the user's approval" → the seeds 1 and 4 are proposed and approved; the seeds 2 and 3 are not proposed as texts → they are objections of the user's review; user.
  - Instructions 2 and 3, their order → the review of the pull request of seed 1 comes before seed 2.
  - The log of Task 34, T34-AC-03 "→ Task 35" → no seed provokes it; user.
  - Size: the briefing named 7 files → 4 and this log so far.
- **Assumptions / choices:**
  - The user's "ja, los gehts" is read as the go-ahead on all three recommendations of the briefing, which were not answered one by one.
  - The defect of seed 4 is shown by a simulation on the mock data and not in the running application; Test Evidence has it. The simulation replaces `arrayUpsert` of Akita by a replacement in place.
  - The estimate of the briefing, 600 to 800 AI credits for the four seeds and about three tasks for seed 1, comes from the measured values of the slice.
- **Scope notes:**
  - With the push every plan run, feedback run and task run of the fork follows the kit at `58b655b`.
  - Nothing outside the repository changed up to this log. After its commit follow the push, two new issues on the fork and their first runs.
- **Read next:**
  - `.github/workflows/factory-implement.lock.yml`, the seven changed lines — that the compile changed the pin and the metadata and nothing else.
  - The kit at `58b655b`, `unattended/plan-run/SKILL.md`, the bullet "Visual check" in "A plan for runs" — the two sentences the seeds 1 and 2 are read against.

### Test Evidence

On 2026-12-17, in the session sandbox, on the final state of the files.

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation.
- `git diff -U0 -- .github/workflows/*.lock.yml`: in `factory-implement.lock.yml` seven changed lines, `gh-aw-metadata` with a new `frontmatter_hash` and the same `body_hash`, `gh-aw-manifest`, `GH_AW_INFO_SKILLS` and the four `GH_AW_FRONTMATTER_SKILLS`; in `factory-plan.lock.yml` four, the same without three of the skills.
- `grep -rn '8d5f4c4' .github/workflows/*.md` → no hit; five lines name `58b655b14bebb2a12d7058aad834609f87537216`.
- `gh api repos/lutzleonhardt/casefile/branches/unattended-skills --jq .commit.sha` → `58b655b14bebb2a12d7058aad834609f87537216`: the kit's repository serves the commit.
- `git diff --stat 8d5f4c4 58b655b -- unattended/task-review unattended/task-quality casefile` in the kit → empty.
- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github` → no output. `git diff --cached --quiet` → nothing staged.
- The run list of the fork since 2026-12-14T16:45Z: 55 runs, 24 of them skipped. Of the 31 others, 28 ids stand in a row of `results.md`; 49920285307 stands in the text above the rows of Task 31; 49413948744 and 49419630650, both of the workflow "Fixture run of the factory", stand nowhere in the file.
- The defect of seed 4, by a script on `src/assets/data/project.json` that moves issue 2021, "Angular Spotify", to `Selected` and back to `Backlog` with the position `lastIssuePosition` gives, and sorts a column as `issueByStatusSorted$` does. `Selected` then holds the positions 1, 2 and 3 with the moved issue last. `Backlog` holds "What is Angular Jira clone application?" at 2, "Angular Spotify" at 3 and "Who is the author of Angular Jira clone?" at 3, in that order: the moved issue is the second card and not the last.

Not run: any run of the factory on the new pin, and the steps of seed 4 in the running application.

Temporary probes: none in the tree. The two seed texts, the run list and the script of the simulation are in the temporary directory of the session, outside the repository.

### Acceptance Coverage

No criterion is addressed by this part; each waits for the seeds and the review.

- **T35-AC-01** — skipped: not yet. The rows of the seed runs follow; for the runs before this task see Key Decisions.
- **T35-AC-02** — skipped: not yet. No pull request is reviewed.
- **T35-AC-03** — skipped: not yet. No pull request is merged.
- **T35-AC-04** — skipped: not yet. No seed has run.
- **T35-AC-05** — skipped: not yet. No answer is written.
- **XC-24** (contribution) — not yet: no row is added.

### Open Issues

- The instructions 1 to 8 of the block: the seeds, the review, the merge, the comparison of reviewer and human, the answers, the fork before the demo and the limits (→ Task 35, the part after this commit)
- The sentence of `labels.md` on a line `Visual check` that names its input (→ Task 35, the record)
- The two probe runs of Tasks 25 and 26 under "Left out" of the results file (→ Task 35, the record)
- A step of the caller for the visual check in a task run, which `task-run` executes since this pin (→ Task 36)

### Context for Next Task

For the part of this task that follows the commit:

- **The pin.** A line `Visual check` of a plan written from now on names the input that brings its state, where the application does not start in it. To compare with: the feedback run 50026926876 on issue 55, at the pin `8d5f4c4`, wrote the check of its Task 10 without an input, for a state no issue of the mock data has.
- **The seeds.**
  - Seed 1 gets `factory:plan`, then a comment of the user that answers the question of the plan, `factory:plan` again and `factory:implement`. The draft of the answer: "Moving an issue to Done takes its star away. The detail view of a done issue shows no star button." Its final text follows what the plan asks.
  - Seed 4 gets `factory:implement`. It is the first single-task run on the workflow with the browser setup.
  - Seed 2 is a comment on a line of the pull request of seed 1 and `factory:implement`; seed 3 a comment on pull request 57 and `factory:plan`. Both comments come from the review. A comment on pull request 57 is unread for the factory: the next `factory:implement` on issue 55 starts a feedback run.
- **The fork before the seeds.** `origin/master` is at `72d7cfd`. Open: the issues 9, 10, 15, 16, 22, 32, 35, 37, 41, 52 to 56 and 65, the draft pull requests 11, 17, 23, 33, 36, 38, 42, 57 to 60 and 66, twelve branches `factory/fq-*` and the branch `assets/factory`. Against the Key Discoveries of the block that is issue 65 with pull request 66 and two branches more.
- **Commands.** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> <plan|implement> plain <runs>`, outside the sandbox. The script watches every new run of its workflow and gives up after 480 polls; the logs of Tasks 24 and 33.2 have the gotchas.

Facts:

- `compile.sh` reaches GitHub from the sandbox when the command names `api.github.com` and `github.com` as hosts it needs.
- The mock data: 16 issues; `Done` holds seven with the positions 1 six times and 2 once, `InProgress` four, `Backlog` three and `Selected` two.
- `JIssue` on `master` has the fields `estimate`, `timeSpent` and `timeRemaining`, and nothing shows them; pull request 57 builds the time tracking.

### Git State

`git diff --stat`:

```
 .github/workflows/factory-implement.lock.yml | 14 +++++++-------
 .github/workflows/factory-implement.md       |  8 ++++----
 .github/workflows/factory-plan.lock.yml      |  8 ++++----
 .github/workflows/factory-plan.md            |  2 +-
 4 files changed, 16 insertions(+), 16 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
?? docs/work/master/task-log/task-35-validation-fourth-slice.md
```

HEAD is `72d7cfd`, "task-34.5: record the look on GitHub", level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a156677f-dd18-447b-995f-4a9759c5cbbe (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a156677f-dd18-447b-995f-4a9759c5cbbe.jsonl
