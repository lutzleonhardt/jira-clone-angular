# Task 16 — Start the results file with the runs of the first two slices

### Task

Started `.github/factory/results.md` with one row per real run of the first two slices, linked it in the README, and took the human review out of the plan as the user decided.

### Status

DONE

The task is smaller than its block was at the start. The block also asked for a first human review of the pull requests 36 and 38 and for a comparison of that review with the findings of the probe's reviewer. The user took the review out in reply to the briefing, and one day later took the human review out of the slice as a whole. The results file and the README link are done; the plan records both decisions. No independent review has been performed.

Nothing was read from GitHub and nothing was changed there: the session had no go-ahead for `gh` outside its sandbox. All numbers come from the task logs and from the local git data.

### Files Modified

- `.github/factory/results.md` (new) — 25 rows in three sections, how to read a row, and what is left out
- `.github/factory/README.md` (modified) — a row for the results file in the table under "Parts", after `models.md`
- `docs/work/master/plan.md` (modified) — the block of Task 16 without the review, under a new title; one line of Task 19; a note and two lines in Task 24
- `docs/improvements.md` (modified) — two entries, see Open Issues
- `docs/work/master/task-log/task-16-results-file-first-two-slices.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 16 for the briefing. For the amendment: by search the lines that name the baseline, the review or Task 16, and the first 45 lines of the block of Task 24.
- `docs/work/master/task-log/task-15-probe-review-and-closing-run.md` in full, as the predecessor
- In parts, the lines with run ids, label times, durations and credits: `task-6-draft-pr-skill.md`, `task-10-workflow-on-transition-script.md`, `task-11-chain-task-runs.md`, `task-12.2-plan-run-real-planner.md`, `chore-kit-pin-first-test-point.md`, `task-13.1-task-run-green-path.md`, `task-13.2-task-run-blocked-path.md`
- By search for run ids and for "stub": every log of `docs/work/master/task-log/`
- `.github/factory/README.md` (the table under "Parts"), `.github/factory/models.md` (its first 30 lines, for the form of such a page)
- `docs/specs/playground-third-slice.md` and `docs/improvements.md`, by search for the lines on the baseline and the review
- Local git: the commits, their paths under `src` and the files under `docs/work` of `origin/factory/fq-9`, `fq-15`, `fq-22`, `fq-32`, `fq-35` and `fq-37`

### Key Decisions

Decided by the user:

- **No human review of the pull requests 36 and 38** (2026-12-11, in reply to the briefing). The user has a review skill they trust, does not want to review the two pull requests themselves, and relies on what the agent does. With it the comparison of a human with the probe's reviewer on the commit `9d231c4` is gone as well.
- **The human review stays out completely** (2026-12-12), for lack of time. The session had reported that Task 24 still plans a human review of the seed pull requests; this is the answer to that.

Made by the session:

- **The first decision was read as "no review", not as "an agent reviews in the user's place".** No reviewer was started on the pull requests 36 and 38. The session said so in its report, and the user's second message confirmed the reading.
- **The four open points of the briefing were taken as recommended.** The user answered none of them and moved on to the scope:
  - The logs of Tasks 10 and 11 are sources next to the five the block names. They hold four real runs: issue 15 with pull request 17, issue 16 twice, issue 22 with pull request 23.
  - A run is real when its agent was to start on the final skill of its stage. That includes run 48575297489, which failed in a step before the agent. It excludes runs with a stub, probes, commands that started no agent, and the toolchain check on issue 8, where an interim prompt had the agent run the gate. The range "12 to 19 AI credits" in the block seems to count that check.
  - No `gh` call. Where a log holds no figure the row says `not read`; where it holds only the footer of gh-aw the value has a `~`.
  - A run without a code change has `—` as its reach: plan runs and runs that stopped.
- **Three sections, because the logs measure the duration in two ways.** Up to the plan runs of 2026-12-10 a log has the label times, so the duration is from the command label to the end status. The logs of Tasks 13.1 and 13.2 have the time from the creation of the run to its last update. Each section names its measure; no row mixes them.
- **Reach by the paths of the commit.** `shared` when a commit touches `src/app/interface/`, `src/app/project/state/` or `src/app/project/utils/issue.ts`, which eleven files import; `leaf` otherwise. The commit `4136c6d` changes the detail view and adds a component that only the detail view uses, and is `leaf`.
- **The plan is amended where a line would otherwise ask for a review that does not happen.** In the block of Task 16 the two instructions and the two criteria are removed and a note names the decision, in the form the block of Task 14 uses. The line of Task 19 that kept a closing run away from issue 35 and issue 37 had the baseline as its only reason, and now says that both are free. In Task 24 two lines lose their reference to the baseline. Task 24 as a whole gets a note and keeps its text: which of its questions remain is a matter of that task.
- **The spec is not edited.** It names the human review in its purpose and under Validation. The register has an entry, as it has for the spec of the second slice.
- **The findings of the probe's reviewer are not copied into the results file.** The page points to the log of Task 15.
- **No ranges and no sums in the results file.** The rows are the record; the figures the session computed from them are under Context for Next Task.
- **The line on protected files comes from the local git data.** The block asks to note gh-aw's automatic "request changes" review in a row if it happened. Without a read of GitHub the page says what can be checked: no commit of the listed runs touches a protected file.

### Review Focus

- **Behavior claims:**
  - `.github/factory/results.md` has one row for each of the 25 real runs between 2026-12-01 and 2026-12-11, with issue, stage, reach, run link, duration, AI credits, outcome and, for a task run that committed, the size of its log; every figure is in the log its section names.
  - The README links the page in the table of parts.
  - The plan no longer asks anyone for a human review of a factory pull request without a note that says it does not happen.
- **Plan deviations:**
  - Instructions 2 and 3, T16-AC-02 and T16-AC-03 → not done, removed from the block → user decision.
  - Instruction 1 names five logs → seven, with those of Tasks 10 and 11 → they hold four real runs, and T16-AC-01 asks for every real run; session, announced in the briefing.
  - Key Discoveries, "a single-task run takes … 12 to 19 AI credits" → the run with 12.4 credits is left out and named under "Left out" → it ran an interim prompt, not the skill.
  - Instruction 1, one column "duration" → one column with two measures, one per section → the logs hold no common measure.
  - Key Discoveries, "note it in the row if it happened" for gh-aw's review on protected files → one sentence below the tables on the paths of the commits → GitHub was not read.
  - Size: the briefing named two files → five with `plan.md`, `docs/improvements.md` and this log; two plan amendments.
- **Assumptions / choices:**
  - The durations of the first two sections are computed from the time a log gives for "label applied" and for the end status, rounded to a tenth of a minute.
  - The sizes of the task logs and the paths of the commits come from the remote-tracking branches of the local clone. Their heads are the ones the block names for `factory/fq-35` and `factory/fq-37`; the branches were not fetched again.
  - The commits `d91a641`, `8a54aa0` and `0cc2499` and the pull requests 29 and 31 are taken from the log of Task 12.2; their branches are not in the local clone.
  - The second run on issue 16 is recorded as "no pull request, `factory-status:blocked`". Its log has the labels and the comment of `transition_end`, not the report of the agent.
  - "The runs whose usage was read ran on `claude-sonnet-5.5`": the logs name the model for every run but the two on issue 16.
- **Scope notes:**
  - `docs/work/master/plan.md` changed in the blocks of Tasks 19 and 24, which are not this task's.
  - The decision reaches beyond the task: the purpose of the slice in its spec is to find out whether a review inside the run removes work from the human review, and no human review is left to measure that with.
  - Nothing on GitHub changed. The pull requests 36 and 38 are the drafts they were.
- **Read next:**
  - `.github/factory/results.md`, the section "Left out" against the rows — the rule for what counts decides the 25.
  - `docs/work/master/plan.md`, the note at the top of the block of Task 24 — it says what is not carried out and leaves the text below it unchanged.
  - The two rows of issue 16 — the only rows without a cost.

### Test Evidence

All checks ran in the session sandbox on 2026-12-11 and 2026-12-12, on the files as they are now unless a line says otherwise.

- The rows of `.github/factory/results.md`, with `rg` and `awk`:
  - 25 rows, each with 8 columns.
  - In all 25 run links the id of the URL is the id shown; no run id appears twice.
  - Every run id of a row is found in one of the seven source logs.
  - The nine relative links of the page point to files that exist.
- `git cat-file -s <commit>:docs/work/<scope>/task-log/<file>` for the eight task commits → 2,490, 2,507, 2,988, 2,318 and 2,953 bytes on `factory/fq-32`; 2,536, 2,309 and 2,659 on `factory/fq-35`. Each is the size at the commit of its own task.
- `git show --stat --format= <commit> -- src` for the twelve commits that change code → the paths behind each `leaf` and `shared`.
- `rg -l --fixed-strings "<path>'" src --glob '!*.spec.ts' | wc -l` → 23 files import `interface/issue`, 12 `state/project/project.query`, 11 `utils/issue`, 2 `utils/date`, 2 `state/filter/filter.query`.
- `git diff --name-only $(git merge-base master origin/factory/<branch>) origin/factory/<branch> -- package.json package-lock.json yarn.lock .github README.md` → no file, for each of the six branches.
- `grep -n '^## Task 1[67]' docs/work/master/plan.md` → the new heading of Task 16 at line 1051, Task 17 after it; the block still extracts by its heading.
- `casefile check` → `no checks in …/docs/checks`, exit 0, after the last edit.

Not tested: the rows against the run list of the fork, which is the quick functional check of the block; any figure against GitHub; how GitHub renders the page. No code file changed, and the tests of the factory were not run. No automated test covers the page.

Temporary probes: none. The session wrote no file outside the change set.

### Acceptance Coverage

- **T16-AC-01** — partial: verified by script against the logs and the local git data. Each of the 25 rows has issue, stage, reach, run link, duration, cost and outcome, and each task run that committed has the size of its log. Gaps: the cost of the two runs on issue 16 is `not read`; the rows were not compared with the run list of the fork. No automated test.
- **T16-AC-02** — N/A: dropped by the plan amendment of this task, user decision of 2026-12-11.
- **T16-AC-03** — N/A: dropped by the same amendment.

### Open Issues

- The block of Task 24 carries a note and its old text: which questions, which criteria and which part of the seed expectations remain without a human review has to be settled when that task starts (→ Task 24)
- Promoted: the spec of the third slice still names the human review and the baseline (→ improvements register)
- Promoted: the gaps of the results file that only a read of GitHub fills (→ improvements register)

### Context for Next Task

- **The results file exists.** The Key Locations of Tasks 18 to 23 name it with "if Task 16 created the file". A task that adds rows adds a section of its own with a line that says how its duration is measured, and keeps the eight columns. `—` stands for "does not apply", `~` for a rounded footer value, `not read` for a figure nobody read.
- **What counts as a row:** a run whose agent was to start on the final skill of its stage. Stub runs, probes and commands that start no agent are named under "Left out", not listed.
- **No human reviews a factory pull request in this slice.** Issue 35 and issue 37 are free for a closing run. The findings of the probe's reviewer on `9d231c4` are in the log of Task 15 and were compared with nothing; pull request 36 holds that code as it stands.
- **For Task 17:** the row of run 48767373524 is the outage that task hardens the end step against. The run changed the plan, two of its jobs failed on HTTP 504, and the status label stayed until it was removed by hand.
- **Measured over the 25 runs,** in place of the ranges the block of this task had:
  - 7 single-task runs: 6.1 to 8.6 minutes, about 15 to 21 AI credits for the five that were read; 4 opened a pull request, 3 stopped on seed issues written to stop.
  - 8 plan runs: 4.9 to 6.9 minutes, 17 to 41 credits for the seven that reached the agent; 4 first plans, 2 changed plans, 1 stop on an issue without work, 1 failure before the agent.
  - 10 task runs: 8.0 to 9.1 minutes, 28 to 41 credits; 8 commits, 2 stops that the live check had set up. A stop costs what a commit costs, 29 and 32 credits.
  - A planned issue from the label to the last task: issue 32 took 6 runs, 49 minutes of runs and 196 credits; issue 35 took 7 runs with two stops and a changed plan, 54 minutes and 216 credits.
  - 604 credits in all for the 22 runs with a figure, about $6. Detection is not in it, 1 to 2 credits per run.
  - Of the 12 commits that change code, 8 are `leaf` and 4 `shared`.
  - Not staged and gone wrong: the failure of the CLI step in run 48575297489, fixed in Task 12.2, and the outage in run 48767373524.
- **Facts for whoever builds on this:**
  - The local clone has the work branches `fq-9`, `fq-15`, `fq-22`, `fq-32`, `fq-35` and `fq-37` as remote-tracking branches; `fq-28` and `fq-30` are not among them.
  - `master` is two commits ahead of `origin/master` before the commit of this task.

### Git State

`git diff --stat`:

```
 .github/factory/README.md |  1 +
 docs/improvements.md      |  2 ++
 docs/work/master/plan.md  | 31 +++++++++++++------------------
 3 files changed, 16 insertions(+), 18 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? .github/factory/results.md
?? docs/work/master/task-log/task-16-results-file-first-two-slices.md
```

HEAD is `87dbdfb`, two commits ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 9387e475-53a7-4fd2-ada8-0d25fd57df37 (2026-12-12) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/9387e475-53a7-4fd2-ada8-0d25fd57df37.jsonl
