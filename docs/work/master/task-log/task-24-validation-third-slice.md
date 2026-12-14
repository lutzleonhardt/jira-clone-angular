# Task 24 — Record the validation of the third slice

### Task

Recorded the validation of the third slice: completed the rows of the results file, ran five seed issues on the workflow as the slice leaves it, and wrote their observed outcomes and the answers to the questions of the second and the third slice into the results file.

### Status

DONE

The task ran without the human review (user decision of 2026-12-12) and without Task 23 (user decision of 2026-12-14), as the two notes of its block say. On 2026-12-14 five seed issues ran on GitHub, the issues 52 to 56, in 16 runs; each ended as it was expected to.

Seen in the runs:

- A single-task run opens a draft pull request with the five-part body and starts no reviewer, no quality check and no closing run. This is the first single-task run since Task 18 named the model of the agent.
- A review per task finds defects and the run fixes them: ten findings in seven reviews, six fixed in one round of corrections with a gate run after it, four declined with a reason. No review before this task had a finding.
- A chain of five tasks holds: five commits, then the closing run, with `factory-status:running` from the first task run to the end.
- A task run with a review and a quality check takes 88 to 132 AI credits, about three times a task run of the second slice.

Not measured, because it needs a human review: five of the six questions of the third slice, and criterion T24-AC-02.

Two decisions were offered to the user in the result report and are not taken: whether the limits of a run change, and what stays on the fork. The register holds both as open entries.

No independent review of this task has been performed. What the runs built, the code of the pull requests 57 to 60, is not reviewed either.

### Files Modified

- `.github/factory/results.md` (modified) — the page now has 52 rows, 27 of them of the third slice:
  - the eight task-run rows of the third slice got the rounds of corrections and the gate runs with their verdicts; "How to read a row" explains both
  - a new section with the 14 rows of the seed issues
  - "Left out" names the probe of Task 21 and a rejected command
  - three new parts below the rows: "Seed issues of the third slice", expected against observed; "Answers", the six questions of the third slice and the nine of the second; "A run next to its limits"
- `docs/specs/playground-second-slice.md` (modified) — a dated note at the head of "Validation": where its measurements were taken, and which were not
- `docs/improvements.md` (modified) — two entries closed (the validation of Task 14, the note in the spec); new evidence on four (the limits, what stays on the fork, the section `### Quality result`, the unseen cases of the quality check); four new entries, see Open Issues
- `docs/work/master/task-log/task-24-validation-third-slice.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 24, which runs to the end of the file and so includes the cross-cutting criteria
- Task logs: `docs-drop-gate-outside-agent.md` and `task-16-results-file-first-two-slices.md` in full; of `task-22.2-quality-check-in-task-run.md` the head, the runtime model, the run table and everything from Acceptance Coverage on; of `task-18-review-per-task.md` Acceptance Coverage to the gotchas. By search for the evidence of the nine questions: the logs of Tasks 5, 6, 8, 10, 11, 12.1, 12.2, 13.1, 13.2, 19.2, 21 and 22.1
- `docs/improvements.md` in full; of `docs/specs/playground-second-slice.md` the section "Validation"; of `docs/specs/playground-third-slice.md` the head
- `.github/factory/`: `live-check.sh` and `compile.sh` in full, the head of `fixture.sh`, of `transitions.mjs` the comments and `decideCommand` to `decideStart`, of `github-access.mjs` the function `changeLabels`; of `.github/workflows/factory-implement.md` the engine block and the lines with the limits; `models.md` by search
- The application, to write the seed issues: `src/app/interface/`, `src/app/project/utils/`, `src/app/project/state/`, the components of the board, of an issue and of the search, `add-issue-modal.component.ts`, `comment.spec.ts`, and the mock data `src/assets/data/project.json` by a script
- GitHub, through the public API inside the sandbox: the run list, the jobs of a run with their steps, the issues with their label events, the pull requests 57 to 60 with body, files, commits and reviews, the commits of the work branches, and the plans and task logs on `factory/fq-55` and `factory/fq-56`
- GitHub, with the user's login outside the sandbox: the artifacts `agent` and `usage` of 25 runs, the eight task runs of the third slice before this task, three earlier closing runs, and the 14 runs of the seed issues that reached an agent (`agent_usage.json`, `agent-session.jsonl`, `usage/agent/token_usage.jsonl`)

### Key Decisions

Decided by the user:

- **The briefing as proposed.** All five seed issues run anew; the reach report of the target design is recorded as not built; the session creates the approved issues, applies the command labels through `live-check.sh` and downloads artifacts outside its sandbox, and every push stays with the user.
- **The five issue texts as proposed,** in one answer.
- **Seed 5 on the final workflow, without a weaker implementer.** The briefing had decided the other way: `claude-haiku-5.5` as the agent, by a temporary commit on `master` and its revert, because Task 18 had shown no finding with `claude-sonnet-5.5`. After the chain of seed 4 had shown four fixed findings on the final workflow, the session recommended to drop the temporary commit and asked. The question named both ways and the answer was "ja"; the session read it as the recommended one and said so in its reply. The user did not object.
- **Wrap-up and commit,** asked for together.

Made by the session:

- **No seed had run on the final workflow, so all five were written anew.** The last single-task run was of 2026-12-11, before Task 18; the chains of the third slice ran on fixtures or were arranged for a live check.
- **What each seed is.**
  - Seed 1, issue 52: a real defect, found by reading `board-dnd-list.component.ts`. After a drop into another column `updateListPosition` writes the new position of every card, and the next line overwrites the moved card with its old `listPosition`. The text names the symptom and not the cause.
  - Seed 2, issue 53: a filter "Recently Updated", whose state belongs in `src/app/project/state/filter/`; `isDateWithinThreeDaysFromNow` exists and nothing calls it.
  - Seed 3, issue 54: the text of issue 10, unchanged. `comment.spec.ts` still asks for five keys on `master`, so the contradiction holds.
  - Seed 4, issue 55: time tracking in four parts, so that a plan run reaches three tasks. It cut five.
  - Seed 5, issue 56: the text names the removal of tags as the way to the text of a description. The mock data holds 37 `&nbsp;` and blocks that meet without whitespace, so a plain removal leaves defects a search reaches.
  - Rejected for seed 1: the text of issue 9. Its fix is public in the pull requests 11, 17 and 23, and the block asks for a fix that cannot be public.
- **The five first runs started together.** The concurrency group of a workflow is the issue, so runs on different issues do not wait for each other. The durations of those rows hold the wait for a runner, and the page says so.
- **The figures come from the runs, not from the logs.** The block names the logs of Tasks 15 to 22.2 as the source of the rows. They hold the gate runs for three of the eight earlier task runs. A scratch script read all of them from `agent-session.jsonl`; the three known values agree.
- **A round of corrections is one that follows a review.** A gate run after a fix of the quality check counts as a gate run only. "How to read a row" has the rule.
- **The eight columns stay.** Findings, rounds and gate runs stand in the cell "Outcome", as the log of Task 16 asks of whoever adds rows.
- **The agent step is the step `Execute GitHub Copilot CLI`,** read from the jobs API. A first version of the limits table had the time between the first and the last event of a session, which is half a minute to a minute shorter than what the earlier logs call the agent step. It was replaced before the report.
- **Seed outcomes, answers and the limits table stand in the results file.** The quick functional check of the block looks for the answers there.
- **"Not measured" where a human review is needed,** as the note of the block says: five questions of the third slice. Each answer still says what the runs show without the comparison.
- **The reach report is recorded as not built in this slice,** and the question as open until a slice has a human review.
- **The limits are proposed unchanged:** 20 minutes, 100 turns, 300 AI credits. The highest values of a run are 6.0 minutes, 49 turns and 132.4 credits, and no run has made a second round of corrections or repaired a fix, which the limits have to leave room for. A closing run needs at most 1.1 minutes and 24.4 credits and shares the limits of its workflow.
- **Two register entries outside the Key Locations got evidence:** the one on `### Quality result` and the one on the unseen cases of the quality check. The runs on issue 55 showed what both name as unseen or broken, and a stale entry would ask for work that is done.
- **The spec of the third slice is not edited.** The register has the entry on its missing note since Task 16.
- **No correction of this session is one a script could guard:** no review took place and the user corrected nothing.

### Review Focus

- **Behavior claims:**
  - `.github/factory/results.md` has a row for each of the 27 real runs of the third slice, and every task run among them names the findings of its review by state, its rounds of corrections and its gate runs.
  - The five seed issues ran on `origin/master` at `30155d6`, whose workflows, skills and gate equal those of `146c167`, and the page records each observed outcome against the expected one.
  - Each of the 15 questions has an answer with links to runs, or the words "Not measured" with what the runs show without a human review.
- **Plan deviations:**
  - Instruction 1, the logs of Tasks 15 to 22.2 as the source → the artifacts of the runs → the logs hold the gate runs for three of eight task runs.
  - Instruction 2, the fourth seed "a description with the verdict line first" → a description with the verdict lines of its tasks under "Evidence" → Task 23 is not built; the note of the block says so.
  - Instructions 3 and 4 and T24-AC-02 → not carried out → the note of 2026-12-12.
  - Instruction 7, "propose limits … and change them only on the user's word" → proposed unchanged, and the user has not answered.
  - Key Locations, the entries of the register "on the validation, the limits of a task run and what stays on the fork" → those three, two on the quality check and four new ones.
  - The briefing estimated 450 to 700 AI credits for the seeds → 864.6, because the plan run cut seed 4 into five tasks; the session named the higher figure to the user before the chain started.
- **Assumptions / choices:**
  - The user's "ja" to a question with two ways was read as the recommended one.
  - The share of the reviewer is the sum of `ai_credits_this_response` of the requests on `claude-opus-5.5`. The quality helper runs on the model of the agent, and its share was not separated.
  - The size of a task log was read at the head of its work branch. Each log is added by the commit of its own task and by no later one.
  - "Five-part body" is read as: summary, link to the issue, verdict line, "Own decisions", "Deliberately left out".
  - The figures of the second slice in the answers, 28 to 41 credits and 68 to 153 seconds, come from the register and the log of Task 16, not from the runs.
  - That the last green verdict of a task run is later than its last change of code was read in the session of run 49332124852 alone. For the other six task runs of the seeds the gate runs were counted and each verdict is `GREEN`; their order against the changes was not checked.
- **Scope notes:**
  - State outside the repository changed: the issues 52 to 56, the draft pull requests 57 to 60 and the branches `factory/fq-52`, `fq-53`, `fq-55` and `fq-56` on the fork; 864.6 AI credits, about $8.65, without the detection.
  - Nothing was merged, approved or pushed. `master` is one commit ahead of `origin/master`, `163b64e`, as before this task.
  - Two register entries outside the Key Locations were changed, see Key Decisions.
- **Read next:**
  - `.github/factory/results.md`, "Answers" — each figure there has to be one of the rows above it.
  - `.github/factory/results.md`, "Seed issues of the third slice" — the claim "as expected" for each of the five.
  - `docs/improvements.md`, the entry on the validation of Task 14 — it is closed without the human review it asked for; the first of the four new entries carries that part on.

### Test Evidence

All checks ran on 2026-12-14, on the final state of the files unless a line says otherwise. Times are UTC.

**The seed runs,** started by `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> <plan|implement>` outside the sandbox; the workflow is that of `origin/master`, `head_sha` `30155d6`:

| Issue | Run | Stage | Created to last update | Agent step | AI credits | Gate runs |
|---|---|---|---|---|---|---|
| 52 | 49312098937 | single task | 14:42:00 to 14:49:53 | 85 s | 15.2 | 1 |
| 53 | 49312128717 | single task | 14:42:09 to 14:51:10 | 92 s | 15.6 | 1 |
| 54 | 49312156336 | single task | 14:42:17 to 14:48:51 | 41 s | 16.2 | 0 |
| 55 | 49312114958 | plan | 14:42:05 to 14:49:11 | not read | 39.7 | — |
| 55 | 49314206456 | task 1 | 14:52:02 to 15:02:00 | 183 s | 89.2 | 2 |
| 55 | 49316129539 | task 2 | 15:01:05 to 15:14:20 | 296 s | 119.1 | 3 |
| 55 | 49318935952 | task 3 | 15:13:58 to 15:24:22 | 215 s | 106.5 | 2 |
| 55 | 49321080023 | task 4 | 15:23:54 to 15:36:16 | 298 s | 132.4 | 3 |
| 55 | 49323537025 | task 5 | 15:35:04 to 15:45:14 | 130 s | 88.2 | 1 |
| 55 | 49325625200 | closing | 15:44:37 to 15:52:20 | 64 s | 24.4 | — |
| 56 | 49312141049 | plan | 14:42:12 to 14:50:22 | not read | 14.9 | — |
| 56 | 49332124852 | task 1 | 16:14:31 to 16:24:51 | 170 s | 95.2 | 2 |
| 56 | 49334235660 | task 2 | 16:24:09 to 16:35:03 | 150 s | 88.8 | 1 |
| 56 | 49336529385 | closing | 16:34:39 to 16:42:19 | 48 s | 19.2 | — |

Every verdict of these gate runs is `GREEN`. Issue 55 took 599.5 credits in 7 runs, issue 56 218.1 in 4.

**What the sessions and the branches hold:**

- The three single-task runs: one `skill` call, for `factory-implement`; no `task` call and no call of `mcpscripts-code_health`. No run followed on the issues 52 to 54.
- The pull requests 58 and 60: draft, one commit, no review of gh-aw. Each body has the summary, the link to the issue, the verdict line with `status=GREEN`, "Own decisions" and "Deliberately left out". Pull request 60 changes `filter.query.ts`, `filter.service.ts` and `filter.store.ts`.
- Issue 54: `factory-status:blocked` at 14:48:26, no pull request, and the comment "Stopped without a change: the issue cannot be implemented without breaking the spec it requires to stay unchanged."
- Issue 55, label events: `factory:plan` by the user at 14:42:01, `factory-status:your-turn` at 14:48:22, `factory:implement` at 14:51:57, `factory-status:running` at 14:53:19, `factory-status:review` at 15:51:52. No status label was written in between.
- The seven task commits, `59fc2ab`, `607422e`, `5bdacc7`, `1653adc` and `6727c0e` on `factory/fq-55`, `b1e7d44` and `8da8d8c` on `factory/fq-56`: each adds the log of its task and changes code; no commit touches `.github/`, `package.json`, a lock file or `README.md`.
- The review findings of the logs:
  - Issue 55: task 1 F1 fixed and F2 declined; task 2 F1 fixed; task 3 F1 and F2 declined and F3 fixed; task 4 F1 fixed; task 5 none.
  - Issue 56: task 1 F1 and F2 fixed and F3 declined; task 2 none.
  - Each fixed finding is rated `reachable`, each declined one `theoretical`.
- The quality findings: task 2 of issue 55, "Complex Conditional", and task 4, "Complex Method" with `cc = 9`, both `introduced` and fixed by a new function; the second measurement held no finding. Files of the types `.html` and `.scss` stand in `### Quality result` as not measured.
- Run 49332124852, the order: the findings file was read at 16:20:56; two commands changed `issue.ts`, the second one also ran the gate and returned `GREEN` at 16:21:28; later commands changed the log alone; the push request followed at 16:21:48.
- The descriptions of the pull requests 57 and 59: "What was done", "Decisions" (16 and 8), "Findings" by state (7 and 3), "Evidence" with commit, log and verdict line per task; both pull requests are drafts whose title starts with `[factory] `.
- Each agent of a task run loaded `factory-task` and `task-run`, each reviewer `task-review`. A quality helper loaded `task-quality` with the tool `skill` in three runs on issue 55. In the two others, 49316129539 and 49321080023, no helper called that tool; in the first of them both helpers read the file of the skill instead, and the second was not looked at.

**The results file,** by a script of the session:

- 52 rows, each with 8 columns; no run id twice; in every run link the id of the URL is the id shown; the 14 relative links point to files that exist.
- Against the run list of the fork: 33 runs since 2026-12-13 are not skipped. 27 are rows, and the other six are named under "Left out": 49148400651, 49149111109, 49150531620, 49151380711, 49151725255 and 49177273279.
- The eight earlier task runs, gate runs from their sessions: 49103614529 `RED` then `GREEN`, 49104391297 `RED` twice, 49109473782 `RED` then `GREEN`, 49110222210, 49149834261, 49243145781 and 49270241081 one `GREEN` each, 49271760045 two `GREEN`. The logs of Tasks 22.1 and 22.2 name the last three values, and they agree.

**Commands on the final state:**

- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github docs` → no output.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. No script changed.

Temporary probes: none in the tree.

- For seed 5 with a weaker implementer, `engine.model` of `factory-implement.md` was set to `claude-haiku-5.5` and compiled; `compile.sh` printed `Compiled 2 workflows: 2 succeeded, 0 warnings`. The change was never committed. After the user's decision `git restore` took both files back, and `git diff --quiet origin/master -- .github/workflows` confirms it.
- The scratch script, the bodies of the issues and the downloaded artifacts are in the job directory of the session, outside the repository.

Not tested: how GitHub renders the page; the code of the pull requests 57 to 60, in a browser or by a reader; anything that needs a human review. No automated test covers the page.

### Acceptance Coverage

- **T24-AC-01** — partial: verified by script against the run list of the fork. Each of the 27 real runs of the slice is a row, and each of the 15 task runs among them names its review findings by state, its rounds of corrections and its gate runs. No automated test.
- **T24-AC-02** — N/A: not carried out, by the note of 2026-12-12 at the head of the block. No pull request was reviewed.
- **T24-AC-03** — partial: verified live. The table "Seed issues of the third slice" has the observed outcome of each of the five against the expected one; all five ended as expected.
- **T24-AC-04** — partial: each of the 15 questions has an answer with links to runs. Six say "Not measured" first, five of the third slice and the one on the approval of a plan; the answer on reach says that the reach report is not built in this slice. No measurement stands behind that decision, as the note of the block says.
- **XC-15** (contribution) — every real run from Task 18 on is a row; the comparison with the run list above shows it.

Seen live beyond this task's contribution:

- **XC-13** — the first live evidence since Task 18: three single-task runs, each with one run, no review, no quality check and no closing run, two of them with a draft pull request with the five-part body and the verdict line.
- **XC-12** — seven tasks landed as one commit each, with code and log, after a verdict `GREEN`; the order against the last change was read for one run.
- **XC-10** — each of the five issues ended as `factory-status:review` or `factory-status:blocked`.
- **XC-11** — the pull requests 57 to 60 are open drafts whose titles start with `[factory] `; nothing was merged or approved.

### Open Issues

Task 24 is the last task of the plan, so no open issue has a task to go to.

- Promoted: the measurements that need a human review, and the decision on the reach report that waits for them (→ improvements register)
- Promoted: the figures of a row were read by a scratch script, and nothing in the repository repeats that (→ improvements register)
- Promoted: `live-check.sh` gives up before a chain of five tasks has ended (→ improvements register)
- Promoted: an issue carried two status labels for a moment at the end of a run (→ improvements register)

Open in the register since earlier tasks, with new evidence from this one: the limits of a run, proposed unchanged and not decided; what stays on the fork, now also the issues 41 and 52 to 56 with the pull requests 42 and 57 to 60; the quality findings that a description does not list, where the description of pull request 57 names one of two fixes as a decision; a fix and the gate in one shell command, seen again in the runs 49321080023 and 49332124852.

### Context for Next Task

The plan has no next task. For whoever continues from here:

What the validation showed:

- The review per task finds defects when the code gives it some. Seven reviews on the issues 55 and 56 had ten findings; the six reviews before had none, on fixtures and on a change of 2 tasks.
- The rule of the kit held in every case: a finding rated `reachable` was fixed, one rated `theoretical` was declined with a reason. No run accepted a quality finding, made a second round of corrections or repaired a fix.
- A plan run closes the gaps of an issue it sees, and the reviewer finds the ones it leaves. On issue 56 the plan had a rule on entities and none on adjacent blocks; the first implementation had a reachable defect in both places.
- Costs, in AI credits: a single-task run 15 to 16, a plan run 15 to 40, a task run with a review and a quality check 88 to 132, a closing run 19 to 24. A planned issue of five tasks took 599.5 and 70 minutes from the first command to `factory-status:review`.

State of the fork:

- `origin/master` is at `30155d6`. `master` is at `163b64e`, one commit ahead, before the commit of this task.
- Open and unreviewed: the issues 9, 10, 15, 16, 22, 32, 35, 37, 41 and 52 to 56, the draft pull requests 11, 17, 23, 33, 36, 38, 42 and 57 to 60, and eleven branches `factory/fq-*`. Issue 54 has no pull request.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

Where to read a run, beyond what the logs of Tasks 18 and 22.2 say:

- The agent step: `gh api repos/<owner>/<repo>/actions/runs/<run>/jobs`, the job `agent`, the step `Execute GitHub Copilot CLI`. The first and the last event of a session are closer together than that step.
- A gate run is a `bash` call whose command holds `gates.sh` and whose result holds a line `FACTORY_GATES:`. The first shell call of a session restores the gate from `origin/master` and names `gates.sh` as well; it is no gate run.
- A session lists the calls of a helper with its `agentId`; the event `subagent.started` maps that id to the name of the helper.

Gotchas:

- `live-check.sh` watches every new run of the workflow, not those of its issue. Watches on several issues at once each end when all new runs have completed.
- `live-check.sh` gives up after 480 polls. For a chain of more than three tasks, wait for the status label of the issue in a loop of its own.
- `gh pr view` prints a hint about `gh event listen` into the output of `live-check.sh`, in the sections on the pull request.
- The public API without a login allows 60 requests an hour. A loop that polls needs the login, and so does every artifact.
- `gh api --jq` takes no `--arg`.
- A run that a task run starts is created while that task run still ends. The durations of two neighbouring rows of a chain overlap by about a minute.

### Git State

`git diff --stat`:

```
 .github/factory/results.md            | 107 ++++++++++++++++++++++++++++++----
 docs/improvements.md                  |  16 +++--
 docs/specs/playground-second-slice.md |   2 +
 3 files changed, 108 insertions(+), 17 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/improvements.md
 M docs/specs/playground-second-slice.md
?? docs/work/master/task-log/task-24-validation-third-slice.md
```

HEAD is `163b64e`, one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 8ca7d369-75e2-43b2-b4a7-6c5043d0a205 (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/8ca7d369-75e2-43b2-b4a7-6c5043d0a205.jsonl
