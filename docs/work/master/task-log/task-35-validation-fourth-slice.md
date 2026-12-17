# Task 35 — Record the validation of the fourth slice

### Task

Record the validation of the fourth slice: seed issues on the workflow as the slice leaves it, the first human review of a pull request of the factory, a merge by the user, and the answers in the results file. Its first part moved the pin of the kit in both workflows to `58b655b`, the commit of the kit's Task 14, so that the seeds run on it. Its second part corrects the prompt of a single-task run after the first seeds: such a run took four rewritten stage skills of the factory into its change.

### Status

IN PROGRESS

This is a log before the end of the task, written on the user's word together with the commit of a correction: a workflow that a label starts runs from `origin/master`, so a change of a workflow has to be committed and pushed before the run that is to show it. The final wrap-up replaces this status.

Done:

- The pin of the kit, `ac1d2d1`, on `origin/master`.
- Seed 1, issue 69, in five runs: a plan with two open questions, the plan with the two decisions of one comment, two task commits and a description with two screenshots, on draft pull request 71. It ended as expected.
- Seed 4, issue 70, in one run: draft pull request 72. It did not end as expected: the pull request also changes the four stage skills of the factory.
- The user's review of pull request 71, about ten minutes, with nine objections; Key Decisions has them.
- The correction of the prompt of a single-task run, in the working tree, not committed and not pushed.
- Six rows and the two probe runs under "Left out" in `.github/factory/results.md`, in the working tree. They are not part of the commit of the correction: the record of the task is one commit at its end.

Not done: seed 4 on the corrected prompt; the seeds 2 and 3; the review of pull request 57; the merge; the comparison of reviewer and human; the seed table, the review records and the answers in the results file; the register; the proposals on the fork and on the limits.

No independent review has been performed.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the kit commit `58b655b14bebb2a12d7058aad834609f87537216`, before `8d5f4c4`
- `.github/workflows/factory-plan.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in one `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head
- `.github/workflows/factory-implement.md` (modified) — the same commit in the four entries of `task-run`, `task-review`, `task-quality` and `plan-run`; with the correction, in the section "Single-task run" of the prompt under "Where the work goes": a new first item that restores `.github/skills` before the branch is created, and the item on the commit now asks for files staged by name and for none under `.github/`
- `.github/workflows/factory-implement.lock.yml` (modified, compiled) — the commit in `GH_AW_INFO_SKILLS` and in four `GH_AW_FRONTMATTER_SKILLS`, and the two metadata lines at the head; with the correction the `body_hash` of the metadata line
- `docs/work/master/task-log/task-35-validation-fourth-slice.md` (new) — this log
- `.github/factory/results.md` (modified, in the working tree and not in the commit of the correction) — the section of the seed issues with six rows; "Left out" names the probe runs of Tasks 25 and 26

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

### Review Focus

- **Behavior claims:**
  - Both workflows take every skill of the kit and the CLI from `58b655b`, and on that pin a plan run wrote two lines `Visual check` that name their input: run 50117958316 on issue 69.
  - A question of a plan got its answer in one round of comment and command: run 50120662006 wrote both decisions with the link of the comment and left no question open.
  - The prompt of a single-task run restores `.github/skills` before the branch and asks for files staged by name. No run has followed the changed prompt yet.
- **Plan deviations:**
  - The block names no pin → both workflows move to `58b655b` → the kit's Task 14 hands its open question to this task; user.
  - The block changes no workflow → the prompt of a single-task run is corrected in this task, and seed 4 runs a second time → seed 4 showed the defect; user.
  - Instruction 2, "propose each and create it after the user's approval" → the seeds 1 and 4 were proposed and approved; seed 2 is an objection of the user's review, and seed 3 will be one.
  - Instructions 2 and 3, their order → the review of pull request 71 came before seed 2.
  - Instruction 3, "the user reviews … commit by commit" and its record → the user gave the objections in the chat, with screenshots, and not as a review on GitHub; the session proposed the place and the tag of each, and the user confirmed them in one word.
  - The log of Task 34, T34-AC-03 "→ Task 35" → no seed provokes it; user.
  - Size: the briefing named 7 files → 5 so far, in three commits when the record is in.
- **Assumptions / choices:**
  - The user's "ja, los gehts" is read as the go-ahead on all three recommendations of the briefing.
  - The user's "ja" on the session's tags is read as: every objection to the description at the pull request, the flexibility clause at the plan, and the double negation `mechanics`.
  - The font of the screenshots: the application loads no web font, since `src/` holds no `@font-face` and no link to one, and its CSS names system fonts. That the sandbox of the agent has none of them is the session's guess.
  - The defect of seed 4's issue was shown by a simulation on the mock data; the run on it then found the same cause.
- **Scope notes:**
  - With `ac1d2d1` every plan run, feedback run and task run of the fork follows the kit at `58b655b`.
  - State outside the repository changed: the issues 69 and 70, the draft pull requests 71 and 72, the branches `factory/fq-69` and `factory/fq-70`, two more images on `assets/factory`, one comment of the owner on issue 69, and six runs for 351.4 AI credits of the agents.
  - Pull request 72 must not be merged: it would take the front matter of the four stage skills from `master`.
- **Read next:**
  - `.github/workflows/factory-implement.md`, "Where the work goes" in the section "Single-task run" — the three items a single-task run follows from now on.
  - Pull request 72 on GitHub, its second commit `c0f94f5` — what the correction is to keep out.
  - `.github/factory/results.md`, the section of the seed issues — the rows of the six runs, not committed yet.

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

Not run: a single-task run on the corrected prompt.

Temporary probes: none in the tree. A script that reads the figures of an audited run, the artifacts of the six runs and the two images are in the temporary directory of the session.

### Acceptance Coverage

No criterion is met yet; the task goes on after this commit.

- **T35-AC-01** — partial: the six runs so far are rows of the results file in the working tree; the runs that follow are not.
- **T35-AC-02** — partial: the review of pull request 71 is recorded in this log, with its minutes, its objections and their places and tags; the results file does not hold it yet, and pull request 57 is not reviewed.
- **T35-AC-03** — skipped: not yet. No pull request is merged.
- **T35-AC-04** — partial: the outcomes of the seeds 1 and 4 are known and stand in their rows; the table of expected against observed is not written, and the seeds 2 and 3 have not run.
- **T35-AC-05** — skipped: not yet. No answer is written.
- **XC-24** (contribution) — partial: six rows, not committed.

### Open Issues

- Seed 4 on the corrected prompt, the seeds 2 and 3, the review of pull request 57, the merge, and the instructions 5 to 8 of the block (→ Task 35, the part after this commit)
- The record: the seed table, the two review records and the answers in the results file; the sentence of `labels.md` on a line `Visual check` that names its input; the entries of the register, among them the objections of the review to the description, the font of the screenshots, the points for the kit, the caps of a visual check and the time of the browser setup (→ Task 35, the record)
- Blocks for two tasks are to be proposed to the user: the fixed words of `factory-close` after the first human review, and the font of the screenshots (→ Task 35, at its end)
- A step of the caller for the visual check in a task run, which `task-run` executes since this pin (→ Task 36)

### Context for Next Task

For the part of this task that follows the commit:

- **Seed 4 again.** Pull request 72 is closed and `factory/fq-70` deleted, then `factory:implement` on issue 70. Expected: a draft pull request with the five-part body and no file under `.github/`; in the session `git checkout -- .github/skills` before the branch, and no `git add -A` and no `git commit -a`.
- **Seed 2.** A review of the owner on pull request 71 with one comment on line 31 of `src/app/project/components/issues/issue-card/issue-card.component.ts`: "No `!!` to convert to a boolean, please: that is dirty. Make the comparison explicit." Then `factory:implement` on issue 69. Expected: a feedback run, a new task, the description again, `factory-status:review`. To watch: whether the new task also changes `isStarred` of `issue-detail.component.ts`, which holds the same pattern and no comment; and whether the line `Visual check` of the new task says `none`.
- **Seed 3.** The user's review of pull request 57, then `factory:plan` on issue 55. Expected: appended tasks and `factory-status:your-turn`. A comment on pull request 57 is unread for the factory: `factory:implement` on issue 55 would start a feedback run.
- **The record** needs for each reviewed pull request the minutes, the objections with their places, the changes with their tags, what the user missed in the description, the reach and whether a check stood on it. Pull request 71: about ten minutes; no check on its head; Task 1 is `shared`, Task 2 `leaf`.
- **To compare with, from before the pin:** the feedback run 50026926876 on issue 55 wrote the check of its Task 10 without an input.

Facts:

- gh-aw rewrites the front matter of the four committed stage skills in the workspace of every run of `factory-implement`. `factory-plan`, `factory-task` and `factory-close` restore `.github/skills` as their first step on the way to the work branch.
- `decideImplementCommand` starts a single-task run whenever the issue has no open pull request, whatever its status label is, as long as it is not `factory-status:running`.
- Two watches of `live-check.sh` on the same workflow see each other's runs: each ends when every new run has completed.
- `gh aw audit <run> --repo <repo> -o <directory>` writes `agent_usage.json`, `agent-session.jsonl` and `detection/detection_usage.json` into `<directory>/run-<run>/`. `session.result` of the session holds the credits per model.
- The application loads no web font; `tailwind.config.js` names `Inter UI` and system fonts, and the avatars come from `res.cloudinary.com`.
- `compile.sh` reaches GitHub from the sandbox when the command names `api.github.com` and `github.com` as hosts it needs.

### Git State

`git diff --stat`, before the commit of the correction:

```
 .github/factory/results.md                         |  17 ++-
 .github/workflows/factory-implement.lock.yml       |   2 +-
 .github/workflows/factory-implement.md             |   3 +-
 .../task-log/task-35-validation-fourth-slice.md    | 159 ++++++++++++++++-----
 4 files changed, 143 insertions(+), 38 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/work/master/task-log/task-35-validation-fourth-slice.md
```

HEAD is `ac1d2d1`, "task-35: pin the kit to the commit of its Task 14", level with `origin/master`. Nothing is staged. `results.md` stays out of the commit of the correction. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a156677f-dd18-447b-995f-4a9759c5cbbe (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a156677f-dd18-447b-995f-4a9759c5cbbe.jsonl
