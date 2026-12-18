# Task 35 — Record the validation of the fourth slice

### Task

Recorded the validation of the fourth slice: four seeds ran on the workflow as the slice leaves it, the owner reviewed and merged one pull request of the factory for the first time, and the results file holds the rows, the review, the merge and the answers. Two changes of the factory came with it: the pin of the kit at `58b655b`, on which the seeds ran, and a correction of the prompt of a single-task run, whose defect the fourth seed showed.

### Status

DONE

The eight instructions of the block are carried out, three of them not as written; Review Focus has the deviations.

- **The seeds.** Eleven runs on 2026-12-17, for 576.3 AI credits of the agents. Three seeds ended as expected. The fourth, a single-task run, took four rewritten stage skills of the factory into its pull request; after the correction `e636c2c` the same issue ran again and ended as expected.
- **The human review.** The owner read pull request 71 in about ten minutes: eight objections and one question, one of the objections to the code. Pull request 57 was not read by a human: the owner had no time for it and handed the reading to the session, and the record says so.
- **The merge.** The owner merged pull request 71 after one round of feedback.
- **The fork.** On the owner's word 13 issues and 10 pull requests were closed and 11 work branches deleted.
- **The limits** were proposed unchanged, and the owner asked for no change.

The pin and the correction are `ac1d2d1` and `e636c2c` on `origin/master`. The record is in the working tree and not committed: the results file, a sentence of `labels.md`, the register and this log.

No independent review has been performed, neither of this task nor of the code the runs built beyond what the owner read in pull request 71.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the kit commit `58b655b14bebb2a12d7058aad834609f87537216`, before `8d5f4c4`
- `.github/workflows/factory-plan.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in one `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head
- `.github/workflows/factory-implement.md` (modified) — the same commit in the four entries of `task-run`, `task-review`, `task-quality` and `plan-run`; with the correction, in the section "Single-task run" of the prompt under "Where the work goes": a new first item that restores `.github/skills` before the branch is created, and the item on the commit asks for files staged by name and for none under `.github/`
- `.github/workflows/factory-implement.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in four `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head; with the correction the `body_hash` of the metadata line
- `.github/factory/results.md` (modified) — the page now has 91 rows:
  - a section of the seed issues with eleven rows; "Left out" names the probe runs of Tasks 25 and 26
  - "Seed issues of the fourth slice", expected against observed, with what the pin of the kit showed
  - "The first human review": the record of pull request 71 with its objections, the comparison of reviewer and human per task, the merge, and what the session read in pull request 57
  - "The questions of the fourth slice", nine answers, in front of those of the earlier slices
  - five more rows and a paragraph on the proposal in "A run next to its limits"; two sentences of the head
- `.github/factory/labels.md` (modified) — "The closing run": the paragraph on the visual check says that a line names the input that brings its state, and that a state no input brings is an open question of the plan
- `docs/improvements.md` (modified) — 15 entries added, two extended with what this task saw, three closed: what stays on the fork, the measurements that need a human review, and the limits
- `docs/work/master/task-log/task-35-validation-fourth-slice.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 35; the headings of the tasks
- `docs/work/master/task-log/`: `task-34.5-label-flow-as-built.md` in full, as the predecessor; `task-34-screenshots-in-description.md` and `task-24-validation-third-slice.md` in full; of the logs of Tasks 25 and 26 the lines that name their probe runs
- The kit, local clone `~/projects/skill-kit-agentic-workflow`, branch `unattended-skills` at `58b655b`: `docs/work/unattended-skills/task-log/task-14-visual-check-input-and-step.md` in full; `git diff 8d5f4c4 58b655b -- unattended README.md`, its file list and the changed lines of the rendered `plan-run` and `task-run`
- `.github/factory/results.md` — the head, "How to read a row", the eight sections of the fourth slice, "Left out" and the headings; `docs/improvements.md` by search, for the entries on a human review, on what stays on the fork and on the limits
- `.github/factory/compile.sh` in full; the head of `live-check.sh`; of `README.md` the section "The casefile kit"; of `.github/skills/factory-close/SKILL.md` the rule on the line `Visual check` and the section "Screenshots"; of `labels.md` the paragraphs on the visual check
- The application, for the seed issues: `src/app/interface/issue.ts`; under `src/app/project/` the state of the project and of the filter, `utils/issue.ts`, the components of the board, of an issue and its detail view, of the search drawer and `add-issue-modal.component.ts`, and the pages of an issue and of the settings; the ids of the icon sprite in `svg-definitions.component.html`; the mock data `src/assets/data/project.json` by a script
- GitHub, through the public API inside the sandbox: the open issues with their labels, the open pull requests and the branches of the fork; its run list since 2026-12-14T16:45Z; the head of the branch `unattended-skills` of `lutzleonhardt/casefile`
- After `ac1d2d1`: on `factory/fq-69` the plan in both versions and the two task logs; the pull requests 71 and 72 with body, files and commits; the label events of issue 69; the jobs of the six runs with the times of their steps; the two images of pull request 71; the description of pull request 57
- With the user's login, from `gh aw audit` of the six runs: `agent_usage.json`, `detection/detection_usage.json` and `agent-session.jsonl`
- After `e636c2c`: the plan of issue 69 in its third version and the log of its Task 3; the plan change `4f25a5e` on `factory/fq-55`; the pull requests 71, 73 and 57 with body, files, commits and review comments; the label events of the issues 55, 69 and 70; the merge commit `805fbe2` and the timeline of pull request 71; the four images of the two closing runs; the code of pull request 57 without its specs and its logs, as a diff; the artifacts of five more runs from `gh aw audit`; the run list of the fork with the user's login, after the public API had refused further requests
- `.github/skills/factory-implement/SKILL.md` in full; the section "Single-task run" of the prompt of `factory-implement.md`; `decideStart` and `decideImplementCommand` of `transitions.mjs`; the head of `live-check.sh` with its loop; the fixed words of `.github/skills/factory-close/SKILL.md` by search; in the kit, `unattended/task-run/SKILL.md` by search, for the rules the flexibility clause repeats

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

— session 2026-12-17, after the commit `ac1d2d1`

Decided by the user:

- **The answer to the plan of issue 69,** as the session proposed it: "OQ-01: no. Moving an issue to Done takes its star away, and the detail view of a done issue shows no star button. OQ-02: as proposed." The first answer goes against the proposal of the run, so that the second plan run has to rewrite its tasks. With the same go-ahead: `factory:plan` again, and `factory:implement` after it without a further question, on the condition that the plan holds the decision with the link of the comment and no open question. The condition held.
- **The review of pull request 71,** about ten minutes. The code of the two task commits is accepted as it is, with one objection. The user's note on it: the project is older, without `OnPush` and without signals, so getters that the template calls fit it.
  - Objections to the description, each wanted at the pull request:
    - The images of "Visual proof" show the application in a wrong font, and no run noticed it.
    - "How the parts work together" holds a line "Task 1: …" and nothing else.
    - "Decisions to confirm" reads as if something had to be confirmed before the work starts, and the work is done.
    - "Not verified" stands above "9 of 9 acceptance criteria passed".
    - The sentence on the cost does not say that the cost of the run that wrote the description stands in the footer.
  - Objections to what the kit writes:
    - `Briefing` and `Result` of a task log say the same; in the log of Task 1 the same excerpt stands twice.
    - The flexibility clause of a plan is a block of text that tells a reader nothing. The user wants it at the plan.
    - A question, no objection: whether a plan should hold code or pseudocode in place of prose.
  - The one objection to the code: `return !!this.issue.starred && …` in `showStar` of `issue-card.component.ts`, a double negation as a conversion to a boolean. The session tagged it `mechanics`, at the pull request, and the user did not object to the tags.
  - The declined finding F1 of Task 2: the user agrees with the run, because the plan allows tests of the class.
- **The correction is built now, as a commit of its own,** because it is small; and seed 4 runs again on it. Rejected: an entry of the register alone.
- **Seed 2 is the user's objection to the double negation,** as one comment on line 31 of `issue-card.component.ts`. The same pattern stands in `isStarred` of `issue-detail.component.ts`; the session proposed to comment the one line the user had found, so that the feedback run shows whether it takes the second place by itself.
- **What happens to the objections:** the four on the fixed words of `factory-close` become one task after this one, the font of the screenshots a task of its own with a probe first, and those on the kit entries of the register for the kit's session. This task records them and builds none.
- **Commit and push of the correction, the closing of pull request 72 with the deletion of `factory/fq-70`, `factory:implement` on issue 70 again, the review comment on pull request 71 and `factory:implement` on issue 69,** with one go-ahead.

Made by the session:

- Correction: live check, run 50117957209 — the single-task run on issue 70 took the four stage skills `.github/skills/factory-*/SKILL.md` into its pull request, with their front matter replaced by `{}`, and gh-aw put a caution block on protected files above the body — gh-aw rewrites the committed stage skills in the workspace before the agent starts; the stage skills of the three other kinds of run restore them first, and the prompt of a single-task run did not; after a red gate the agent corrected its test and committed with `git commit -qam`, which stages every changed tracked file — the prompt now has the run restore `.github/skills` before it creates its branch and stage its files by name — `no check: the mistake happens in a run on GitHub, which no script of docs/checks sees; first occurrence`
- **The correction stands in the prompt of the workflow and not in the skill `factory-implement`.** The section "Where the work goes" of the prompt names the branch and the commit of a single-task run; the skill names neither. The session had first told the user that the skill was the place and that no compile was needed, and corrected that before the go-ahead.
- **A first proposal for the correction was withdrawn:** a step before the agent that hides the four files from git. The three other stage skills already hold the line that the single-task run lacked.
- **Seed 4 is repeated on issue 70 itself.** With pull request 72 closed and its branch deleted, `decideImplementCommand` sees no open pull request and starts a single-task run. So the same text runs before and after the correction, and no pull request that must not be merged stays open.
- **A second commit of a single-task run cannot be forced.** If the repeated run makes one commit, it shows the restored workspace and the staging by name and not the case of `git commit -a`.
- **The session held back its own notes on pull request 71 until the user's review was in,** and said so. They were: the empty part of the description, which the user found as well; the star of the card, a small outline in a pale yellow; the image of Task 1, which shows one of the two states of its line; the finding F2 of Task 1, fixed although rated `theoretical`; and 14 browser commands before the picture of Task 1, where the skill allows ten.
- **"Decided by the runs"** is the session's proposal for the heading the user objected to, next to "Decided in comments". It is not built.

— session 2026-12-17, after the commit `e636c2c`

Decided by the user:

- **The merge of pull request 71.** The owner set it ready for review and merged it, with a merge commit, after the feedback round on the double negation. Before, the owner had replied "resolved by SF" in the thread of the comment and resolved it by hand, and asked for an entry of the register: the factory should resolve a thread whose comment it worked in.
- **The session reads pull request 57 in the owner's place.** Asked for the review, the owner answered that there was no time for it and that the session should take it over. The session said that this is no review of a human and records it as none, named what it had found in the code and proposed one comment; the owner agreed to that comment under the owner's login and to `factory:plan` on issue 55.
- **The fork before the demo, as proposed:** closed are the issues 9, 10, 15, 16, 22, 32, 35, 37, 41, 52, 53, 54 and 56 and the pull requests 11, 17, 23, 33, 36, 38, 42, 58, 59 and 60; deleted their ten work branches and the merged `factory/fq-69`. Kept: issue 55 with pull request 57, issue 65 with pull request 66, issue 70 with pull request 73, and `assets/factory`, whose images the descriptions show.
- **The limits stay.** The session proposed them unchanged, in the message that asked for the comment and for the cleanup; the owner agreed to both and asked for no change.
- **The final log, the commit of the record and its push,** with one go-ahead.

Made by the session:

- **What the session read in pull request 57,** at `1cc7017`, the code without specs and logs: a `div` with `role="button"` that opens the dialog on Enter and not on Space; `parseHours` imported from the file of another component, with the check of `badInput` repeated around it; one style rule in two components; a calculation in the folder of the interfaces. The first became the comment of seed 3, because a user reaches it.
- **Seed 3 ran on a pull request that no longer merges.** After the merge of pull request 71, pull request 57 conflicts with `master` in three files. A plan run changes the plan on the work branch alone, so the seed was not affected; the conflict is an entry of the register.
- **The cleanup** closed the issues as not planned and the pull requests with their branches, without a comment. Before it, each target was read: every pull request open, unmerged and on the branch of its issue, every issue open, and `factory/fq-69` no commit ahead of `master`.
- **The local `master` follows the merge:** `git pull --ff-only` to `805fbe2`, with the record uncommitted on top.
- **The record of the review.** The owner gave the objections in the session, with screenshots; the session proposed the place and the tag of each and the owner confirmed them. The reach stands per task in the record and as "Not measured" in the answers: ten minutes over two tasks show no difference.
- **Pull request 57 gets a part of its own in the review section,** which says first that no human read it. What the session found stands there as the reading of a session.
- **The figures of a run** came from `gh aw audit` and a script of the session, as in Task 24; the entry of the register on a committed script stays open.
- **Fifteen entries of the register.** Two for tasks that are to be proposed: the fixed words of the description, and the fonts of the screenshots. Six are for the kit and say so in their first words. The others: the browser setup in every run, the thread of a comment, a work branch behind the default branch, a merge, a closing run that shows another state than its line names, the two descriptions that differ, and a second human review.
- **A count of the log of `e636c2c` is corrected:** it spoke of nine objections, and the review holds eight and one question.
- **No further correction is recorded:** no review ran after `e636c2c`, and the user corrected nothing that had been built.

— session 2026-12-18, after the commit `cf62fc1`

Decided by the user:

- **The demo video shows issue 69 and pull request 71 as they are,** and no new run: the chain ran clean, and a second run of the same issue would not be the same. Rejected: a revert of the merge on `master` with the issue created anew, which the session had proposed first, and another issue.
- **For the video, two comments of bots on pull request 71 were deleted and `factory/fq-69` was pushed again at `cac32f2`,** with one go-ahead. Three comments of the factory on issue 69 link the plan by the name of that branch, and the links answered 404 since the cleanup of this task had deleted it.
- **A point for the register:** the status label of a merged issue should not stay `factory-status:review`. The session's advice is to take the label away at a merge and to add no fifth one; nothing of it is built. For the video the owner took the label from the closed issue 69 by hand; the issue carries no label now.

Made by the session:

- **The branch came back by a push of its last commit.** The call of the API that creates a reference answered 404.
- **The record of the merge stays as written.** It says what the merge left, and the two deletions and the branch are changes of the day after.

### Review Focus

- **Behavior claims:**
  - `.github/factory/results.md` has a row for each of the eleven real runs of this validation, and for every real run since Task 24 a row or a line that names it.
  - On the kit commit `58b655b` every line `Visual check` whose state lies behind an input names that input, in a first plan and in a later plan run on a plan with finished tasks: the runs 50117958316 and 50179095700.
  - A single-task run on `e636c2c` restores `.github/skills` before its branch and stages its files by name, also after a red gate: run 50170504769, pull request 73.
- **Plan deviations:**
  - The block names no pin → both workflows moved to `58b655b` → the kit's Task 14 handed its open question to this task; user.
  - The block changes no workflow → the prompt of a single-task run is corrected, and seed 4 ran twice → seed 4 showed the defect; user.
  - Instruction 2, the second seed "a comment on a line of the diff" and the third "a comment" → both are comments on a line; the second is an objection of the owner's review, the third was written by the session in the owner's place.
  - Instruction 3, "the user reviews the pull request of the first seed, commit by commit, and pull request 57" → the owner read pull request 71 and gave the objections in the session; pull request 57 was read by the session and by no human → the owner had no time; user.
  - Instruction 3, "the reach of the change" → recorded per task; as an answer it is "Not measured".
  - Instruction 5, "per reviewed task" → for the two first tasks of pull request 71; its third task was built after the review and merged without a second one.
  - Instruction 6, the five questions of the third slice → four answered from one pull request, one not measured; the declined findings of the pull requests 57 and 59 stay without an answer.
  - T35-AC-02 and the quick functional check, "the two reviewed pull requests" → one.
  - The log of Task 34, T34-AC-03 "→ Task 35" → no seed provokes it; the results file says that it is still not shown; user.
  - Key Discoveries, "open on the fork after the third slice" → at the start also issue 65 with pull request 66 and two branches more.
  - Size: the briefing named 7 files → 8, in three commits; `labels.md` is the eighth.
- **Assumptions / choices:**
  - The owner's "ja" on the session's tags is read as: every objection to the description at the pull request, the flexibility clause at the plan, and the double negation `mechanics`.
  - The owner's "ja + cleanup" is read as the go-ahead for the comment on pull request 57, for `factory:plan` on issue 55 and for the cleanup as listed, and as no wish to change the limits, which the same message proposed unchanged.
  - The font of the screenshots: the application loads no web font and names system fonts; that the sandbox of the agent has none of them is the session's guess.
  - A browser command is a call of `playwright-cli` in a shell command of a session; `open` and `resize` are not counted towards the cap of a check.
  - That the single-task runs on issue 70 took ten credits more than those of the third slice is put down to their red gate and their turns; what the browser setup adds was not separated.
- **Scope notes:**
  - State outside the repository changed. On the fork: the issues 69 and 70, the pull requests 71, 72 and 73, one more commit on `factory/fq-55`, four images on `assets/factory`, one comment and two reviews under the owner's login, eleven runs, and the cleanup named in Key Decisions. `master` of the fork holds the merge `805fbe2` with the code of issue 69 and `docs/work/fq-69/`.
  - The comment on pull request 57 stands under the owner's login and was written by the session.
  - Issue 55 is `factory-status:your-turn` with one open task, and its pull request 57 conflicts with `master`.
  - `docs/improvements.md`: 15 entries added, two extended, three closed.
  - After the record, for the demo video: two comments of bots on pull request 71 are deleted, and `factory/fq-69` exists again at `cac32f2`.
- **Read next:**
  - `.github/factory/results.md`, "The first human review" — the record of the one review this page rests on, and the part on pull request 57, which says that no human read it.
  - `.github/factory/results.md`, "The questions of the fourth slice" — each answer says that it rests on one pull request; the links have to lead to the runs that show it.
  - `.github/workflows/factory-implement.md`, "Where the work goes" — the three items of the correction.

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

— session 2026-12-17, after the commit `ac1d2d1`

The seed runs, on the workflow of `ac1d2d1`. Each command was applied by `live-check.sh lutzleonhardt/jira-clone-angular <issue> <plan|implement> plain <runs>` outside the sandbox, and each watch exited 0. Times are UTC; a duration is from the creation of a run to its last update; the credits are those of `agent_usage.json`, with the share of `claude-opus-5.5` in brackets.

| Issue | Run | Stage | Created to last update | Agent step | Turns | AI credits | Gate runs |
|---|---|---|---|---|---|---|---|
| 69 | 50117958316 | plan | 17:47:09 to 17:53:18 | 75 s | 11 | 35.5 | — |
| 69 | 50120662006 | plan | 18:00:37 to 18:06:40 | 75 s | 11 | 33.8 | — |
| 69 | 50122030364 | task 1 | 18:07:07 to 18:19:47 | 273 s | 38 | 114.5 (42.2) | 3, all `GREEN` |
| 69 | 50124470764 | task 2 | 18:18:57 to 18:29:33 | 141 s | 29 | 96.1 (36.0) | 1, `GREEN` |
| 69 | 50126467164 | closing | 18:28:42 to 18:39:01 | 157 s | 25 | 46.0 | — |
| 70 | 50117957209 | single task | 17:47:08 to 18:02:34 | 107 s | 12 | 25.5 | 2, `RED` then `GREEN` |

- **Issue 69, label events:** `factory:plan` by the user at 17:47:05, `factory-status:your-turn` at 17:52:38; the comment of the owner, `issuecomment-7815561250`; `factory:plan` at 18:00:33, `factory-status:your-turn` at 18:06:11; `factory:implement` at 18:07:03, `factory-status:running` at 18:08:50, `factory-status:review` at 18:38:27. No status label was written in between.
- **The first plan,** commit `3799e4b`: two tasks; `## Decisions` says `none`; `OQ-01`, "Can a star be set or removed on an issue of the column "Done" in the detail view?", with the proposal that the button works for every status and the card of a done issue hides the star; `OQ-02` on how the button shows the state. The lines: "**Visual check** — `/project/board`: open any issue from a card; the top row shows a star button left of the trash button, and after a click on it the button is shown as active with a yellow star." and "**Visual check** — `/project/board`: open an issue in "Backlog" and click its star button, close it; the card shows a yellow star next to its key, and no card in "Done" shows one." The agent called no tool that reads a comment.
- **The second plan,** commit `3137709`: `PD-01` and `PD-02`, each with `Answers OQ-0<n>` and the link of the comment; `## Open questions` says `none`; Task 1 has two more criteria and the sentence that `ProjectService.updateIssue` stores an issue saved as done without a star, "This covers the status dropdown and drag and drop on the board"; the line of Task 1 got a second state, "an issue in "Done" shows no star button"; `## Comments read` has one line. The comment at the end of the run lists the two tasks and the two decisions with the link.
- **The two task runs:** each loaded `factory-task` and `task-run`, started a reviewer on `claude-opus-5.5` that loaded `task-review` and a helper that loaded `task-quality`, staged its files by name and made one commit. No session holds a browser command, and each log says "Visual check is the caller's."
  - Task 1, `1cf16ab`: one review, then two gate runs, then the quality helper. F1, no test that the button follows `issue.starred`, rated `reachable`, fixed; F2, a test that depends on the call index of another, rated `theoretical`, fixed, with the words "done although row 4 would decline it". Its log has 4,790 bytes and no diagram.
  - Task 2, `bae6cfb`: F1, the tests check the getter `showStar` and not the template, rated `theoretical`, declined. Its log has 3,208 bytes.
- **The closing run:** its first command is `git checkout -- .github/skills && git switch factory/fq-69`. It built and served the application and sent 29 browser commands in two browser sessions, 14 of them before the picture of Task 1, and two calls of `upload_asset`. The job `upload_assets` succeeded.
  - The body it sent holds, under "How the parts work together", the line "Task 1: Star button in the detail view (as built)" and an empty `mermaid` block; the stored body holds the line alone.
  - The two images, fetched without a login, 1440 by 900, 145,716 and 160,428 bytes. The session looked at both: the detail view of "Angular Spotify" with the star button highlighted and yellow, left of the trash button; and the board with a small yellow outline of a star behind "STORY-2021" on that card and no star in "Done". The texts stand in a serif font with wide gaps, and no avatar shows.
  - Pull request 71: draft, 4 commits, 14 files, 429 lines added and 7 removed, no file under `.github/`. Its head `bae6cfb` has no check run and no status.
- **The single-task run on issue 70:** the step "Install Playwright browsers" took 396 seconds, against 21 to 35 in the three other runs of `factory-implement`. The agent loaded `factory-implement` alone. Its commands: `git checkout -q -b factory/fq-70 && git add -A src && git commit -qm …`; the gate, `RED` with `failing=test`; a corrected spec and `git commit -qam "Fix query spec"`; the gate, `GREEN`.
  - Pull request 72: draft, two commits. `d232b63` holds `project.query.ts` and its new spec. `c0f94f5` holds the spec and the four files `.github/skills/factory-*/SKILL.md`, each with 1 line added and 3 removed: the lines `name` and `description` of the front matter became `{}`.
  - Its body starts with a block `[!CAUTION]`, "Protected files were modified in this change", that names the four files; the five parts follow. No review was added. The issue ended as `factory-status:review`.

The correction, on the final state of the files:

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation.
- `git diff -U0 -- .github/workflows/factory-implement.lock.yml` → one changed line, `gh-aw-metadata` with a new `body_hash` and the `frontmatter_hash` of before. `factory-plan.md` and its lock file are unchanged.
- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0. `git diff --check -- .github docs` → no output. `git diff --cached --quiet` → nothing staged.

Not run at that commit: a single-task run on the corrected prompt.

— session 2026-12-17, after the commit `e636c2c`

The runs after the correction, on the workflow of `e636c2c`; the last one on `805fbe2`, the merge, whose workflows are the same. Times are UTC.

| Issue | Run | Stage | Created to last update | Agent step | Turns | AI credits | Gate runs |
|---|---|---|---|---|---|---|---|
| 70 | 50170504769 | single task | 22:14:00 to 22:23:26 | 136 s | 14 | 26.0 | 2, `RED` then `GREEN` |
| 69 | 50170561039 | feedback | 22:14:19 to 22:22:37 | 56 s | 7 | 22.7 | — |
| 69 | 50171971121 | task 3 | 22:22:06 to 22:30:44 | 119 s | 27 | 87.5 (33.4) | 1, `GREEN` |
| 69 | 50173411251 | closing | 22:30:15 to 22:39:50 | 123 s | 23 | 44.5 | — |
| 55 | 50179095700 | plan | 23:02:50 to 23:09:12 | 93 s | 18 | 44.2 | — |

The eleven runs of the task took 576.3 AI credits for the agents, 325.9 of them on issue 69 before the review and 154.7 for its round of feedback.

- **Seed 4 again.** Before it, pull request 72 was closed with a comment and `factory/fq-70` deleted. The shell commands of the agent that touch git: `git checkout -- .github/skills; git checkout -b factory/fq-70; …` first, and `git add src/app/project/state/project/project.query.ts src/app/project/state/project/project.query.spec.ts && git commit -qm …` after the second gate run. Pull request 73: draft, one commit `bd6f92b`, two files, 21 lines added and 1 removed; its body has the five parts and no caution block. The step "Install Playwright browsers" took 20 seconds.
- **Seed 2.** The review of the owner, `pullrequestreview-6401244054`, with the comment `discussion_r4969966375` on line 31 of `issue-card.component.ts`. Label events of issue 69: `factory:implement` at 22:14:17, `factory-status:running` at 22:15:33, `factory-status:review` at 22:39:16.
  - The feedback run, commit `72ee30b`: `PD-03`, "The star state is read with an explicit comparison, not a `!!` conversion to boolean, in the card and in the detail view.", with the link of the comment; Task 3 with "**Visual check** — none" and the sentence "Leave every other `!!` of the code base alone."; one more line under `## Comments read`. The agent read the comments through the GitHub tool.
  - The task run, commit `cac32f2`: `this.issue.starred === true` in `showStar` of the card and in `isStarred` of the detail view, and its log of 2,343 bytes. Review: no findings. Quality: no findings.
  - The closing run: 17 browser commands and two calls of `upload_asset`. The description has three lines under "Decided in comments", "11 of 11 acceptance criteria passed.", "the factory ran 7 times on the issue, for about 452 AI credits", no part "How the parts work together", and "Decisions to confirm" with `none`. Its two images, fetched and looked at by the session: the detail view of "BUG-9667", an issue of "Selected for Development", with the star button active, and the board with a star behind "BUG-9667" in that column and none in "Done"; the font is the serif one of before. `assets/factory` holds five images.
- **The merge of pull request 71,** read through the API: ready for review at 22:55:47 and merged at 22:55:56 by the owner, merge commit `805fbe2` with the parents `e636c2c` and `cac32f2`; issue 69 closed as completed at 22:55:57 with the label `factory-status:review`; `factory/fq-69` at `cac32f2` until the cleanup; no run of a workflow after 22:40 but the one of seed 3. Two comments of bots on the pull request at 22:55:52 and 22:55:57. In the thread of the comment a reply of the owner, "resolved by SF", at 22:54:54.
- **Pull request 57 after the merge:** `git merge-tree --write-tree HEAD FETCH_HEAD` with the head of `factory/fq-55` reports conflicts in `issue-card.component.html`, `issue-card.component.ts` and `issue-card.component.spec.ts`; with the head of `factory/fq-70` it reports none.
- **Seed 3.** The review `pullrequestreview-6401835146` with the comment `discussion_r4970466328` on line 2 of `issue-time-tracking.component.html`, posted by the session under the owner's login. Label events of issue 55: `factory:plan` at 23:02:48, `factory-status:running` at 23:04:03, `factory-status:your-turn` at 23:08:49. The plan change `4f25a5e`: `PD-06` with the link of the comment; Task 11, "Make the "Time tracking" section a real button", with "**Visual check** — `/project/board`, open an issue: the "Time tracking" section looks as before and a Tab to it followed by Space opens the dialog."; one more line under `## Comments read`; 23 lines added and none removed. The comment at the end of the run lists eleven tasks and six decisions.
- **The cleanup:** every `gh pr close … --delete-branch` and every `gh issue close … --reason "not planned"` answered with a closed item, and the deletion of `factory/fq-69` succeeded. After it the fork has the open issues 55, 65 and 70, the open pull requests 57, 66 and 73 and the branches `factory/fq-55`, `factory/fq-65`, `factory/fq-70` and `assets/factory`.

The results file, by a script of the session:

- 91 rows, each with 8 columns; no run id twice; in every run link the id of the URL is the id shown; every relative link points to a file that exists.
- Against the run list of the fork, read with the user's login: 73 runs since 2026-12-14T16:45Z, 42 of them not skipped. 39 are rows. The three others are named in the text: 49920285307, a rejected command, above the rows of Task 31, and the probe runs 49413948744 and 49419630650 under "Left out". The eleven runs since 2026-12-17T17:40Z are all rows.

Commands on the final state:

- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github docs` → no output. `git diff --cached --quiet` → nothing staged.
- No workflow source changed after `e636c2c`, so no compile followed.

Not tested: how GitHub renders the results file; the code of the pull requests 57 and 73 by a human; a closing run whose application does not build; anything on another repository.

Temporary probes: none in the tree. The script that reads the figures of an audited run, the artifacts of the eleven runs, the four images and the texts of the seeds and comments are in the temporary directory of the session.

— session 2026-12-18, after the commit `cf62fc1`

- The link of the plan in the comments of issue 69, `…/blob/factory/fq-69/docs/work/fq-69/plan.md`, fetched without a login: 404 before the push of the branch, 200 half a minute after it. Three comments of the issue hold that link.
- The comments 7823818561 of `qodo-code-review[bot]` and 7823820472 of `chatgpt-codex-connector[bot]` on pull request 71 were read and then deleted; the comments of the pull request are those of `github-actions[bot]` alone.
- `casefile check` → `no checks in …/docs/checks`, exit 0. No file of the factory changed after `cf62fc1`.

### Acceptance Coverage

- **T35-AC-01** — partial: verified by script against the run list of the fork. Each of the eleven real runs of this task is a row, and of the 42 runs since Task 24 that were not skipped, 39 are rows and three are named in the text. No automated test.
- **T35-AC-02** — partial: pull request 71 is recorded with the minutes of its review, each objection with its place, the one change tagged `mechanics`, what the reviewer missed in the description, the reach of its tasks and the missing check of a CI. It is the only reviewed pull request: pull request 57 was read by the session and by no human, and the record says so.
- **T35-AC-03** — partial: verified live, no automated test. The owner merged pull request 71, and the results file records what the merge did to the issue, its label and the work branch.
- **T35-AC-04** — partial: verified live. "Seed issues of the fourth slice" holds the observed outcome of each of the four seeds against the expected one; three ended as expected, the fourth in its second run.
- **T35-AC-05** — partial: nine questions have an answer with links to runs or to the review comment. One says "Not measured" with the reason, the reach; the answer on declined findings says which four have none and why. Every answer that needs a review rests on one pull request.
- **XC-24** (contribution) — every real run of the slice since Task 24 is a row of the results file or is named in it; the comparison above shows it.

Seen live beyond this task's contribution: a feedback run, a task run and a closing run after a comment on a line, without a second command; a single-task run, a feedback run and task runs on the workflow with the browser setup; and the first merge of a pull request of the factory, which no run of it made.

### Open Issues

- A step of the caller for the visual check in a task run, which `task-run` executes since the pin `58b655b` (→ Task 36)
- Blocks for two tasks are to be proposed to the user: the fixed words of the description in `factory-close`, and the fonts of the screenshots, with a probe first (→ the user, after this task; both are entries of the register)
- The six entries of the register for the kit are to be handed to the kit's session (→ the user)
- Promoted: the description after the first human review, four points (→ improvements register)
- Promoted: the fonts the browser of a run shows the application in (→ improvements register)
- Promoted: the browser setup in every run of `factory-implement`, after one that took 396 seconds (→ improvements register)
- Promoted: answering and resolving a review thread whose comment was worked in (→ improvements register)
- Promoted: a work branch that has fallen behind the default branch, as pull request 57 after the merge (→ improvements register)
- Promoted: what the factory does at a merge (→ improvements register)
- Promoted: a closing run that shows another state than its line names (→ improvements register)
- Promoted: two closing runs that differ in "Decisions to confirm" (→ improvements register)
- Promoted: a second pull request reviewed by a human (→ improvements register)
- Promoted, for the kit: the result of a task log next to its briefing; the flexibility clause; a code-shaped line in a task block; a line `Visual check` with two states; a `theoretical` finding that was fixed; a decision of a comment that names a second place (→ improvements register)

Closed by this task: the entries of the register on what stays on the fork, on the measurements that need a human review, for one pull request, and on the limits. Handed over by Task 34 and now seen: a task run, a feedback run and a single-task run on the workflow with the browser setup. Still not shown: T34-AC-03.

### Context for Next Task

What the validation showed:

- The whole way works without a hand in a run: an issue, a plan with questions, the answer in a comment, a chain of tasks with a review and a quality check each, a description with screenshots, a comment on a line, a round of feedback, and the merge by a human.
- Costs on issue 69, in AI credits: two plan runs 69.3, two task runs 210.6, a closing run 46.0; a round of feedback 154.7 in 25 minutes. A single-task run with a red gate 26.
- Where a human objects: at the pull request, and mostly at the description. The first thing seen is a screenshot in a wrong font.
- The user plans to show the factory to a customer as a first prototype. The session's advice of this task: repair the fonts and the four points of the description first, and run the factory once on a second repository with issues that were not written for it.

State:

- `origin/master` is at `cf62fc1`, the record of this task, on top of `805fbe2`, the merge of pull request 71.
- The fork: the open issues 55, 65 and 70 with the draft pull requests 57, 66 and 73; the branches `factory/fq-55`, `factory/fq-65`, `factory/fq-70` and `assets/factory` with five images; and since 2026-12-18 again `factory/fq-69` at `cac32f2`, which the links of the plan in the comments of issue 69 need.
  - Issue 55 is `factory-status:your-turn` with the open Task 11, and pull request 57 conflicts with `master`. `factory:implement` on it starts the task run of Task 11.
  - Issue 65 is `factory-status:your-turn` with two open tasks, as before this task.
  - Issue 70 is `factory-status:review`; pull request 73 merges and is not reviewed.
- The kit is pinned to `58b655b` in both workflows.
- `master` holds the star of an issue: `starred` on `JIssue`, the button of the detail view, the star of the card, and `docs/work/fq-69/`.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

Facts:

- gh-aw rewrites the front matter of the four committed stage skills in the workspace of every run. Every kind of run now restores `.github/skills` before it reaches or creates its branch.
- `decideImplementCommand` starts a single-task run whenever the issue has no open pull request and is not `factory-status:running`.
- A merge of a pull request of the factory closes its issue through `Fixes #<n>`, leaves the status label and the work branch, and starts no run.
- A pull request that is set ready for review gets comments of the apps installed on the account; the count of unread comments leaves a bot out.
- A plan run calls the GitHub tool from its shell, as `github issue_read` and `github pull_request_read`, or as a tool of its own; both were seen.
- `gh aw audit <run> --repo <repo> -o <directory>` writes `agent_usage.json`, `agent-session.jsonl` and `detection/detection_usage.json` into `<directory>/run-<run>/`; the event `session.result` of the session holds the credits per model.

Gotchas:

- Two watches of `live-check.sh` on the same workflow see each other's runs: each ends when every new run has completed.
- The public API without a login allows 60 requests an hour; this session reached the limit after the cleanup and read the run list with the login.
- `gh pr close <n> --repo <repo> --delete-branch` closes the pull request and deletes its branch on the fork in one call.
- `git pull` and `git push` need the SSH key, which the session sandbox hides; `git fetch https://github.com/<repo>.git <branch>` works inside it.

### Git State

`git diff --stat`, before the commit of the addendum:

```
 docs/improvements.md                               |  4 +--
 .../task-log/task-35-validation-fourth-slice.md    | 38 +++++++++++++++-------
 2 files changed, 29 insertions(+), 13 deletions(-)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
 M docs/work/master/task-log/task-35-validation-fourth-slice.md
```

HEAD is `cf62fc1`, "task-35: record the validation of the fourth slice", level with `origin/master`; below it stand the merge `805fbe2`, `e636c2c` and `ac1d2d1`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a156677f-dd18-447b-995f-4a9759c5cbbe (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a156677f-dd18-447b-995f-4a9759c5cbbe.jsonl
