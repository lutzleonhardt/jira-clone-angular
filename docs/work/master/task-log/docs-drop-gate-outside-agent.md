# docs-drop-gate-outside-agent

### Task

Recorded the user's decision not to build Task 23, the gate that a closing run was to run outside its agent: a note at the block of the task, at Task 24 and above the cross-cutting criteria of the slice, a dated note in the spec of the third slice, the closed entry of the improvements register, and a section of `gates.md` that says who runs the gate.

### Status

DONE

Documentation only. No independent review has been performed. The change closes an approved task block whose four acceptance criteria, T23-AC-01 to T23-AC-04, are not met and will not be; the user decided it in the session, after the briefing of `/start-task 23`. No script, no workflow source and no skill changed, and this session took no GitHub-side step.

### Root Cause

Not a defect. Task 23 adds a check and no capability: a job of the closing run that runs the gate once more on the head of the pull request, and an end step that writes its verdict line into the description and decides the status label by it.

The briefing showed what that costs:

- 17 files: the 15 of the Key Locations and a new module with its test.
- A changed condition of the agent job. The gate job is skipped in every run that is no closing run, and a job that needs a skipped job is skipped as well.
- A new permission for `transition_end`, to write pull requests.
- Two live runs, one of them with a gate line on `master` that cannot pass.

And what it gives: a second run of the checks on the commit that the last task run already measured. It was not tamper-proof either, because the gate job runs the code of the work branch in the job that prints the verdict.

The user's judgment: that is the job of CI on a pull request, which is standard where the factory is meant to be used, and the effort is out of proportion to the outcome. A repository that uses the factory configures CI for every pull request.

### Files Modified

- `docs/work/master/plan.md` (modified) — four places:
  - the sentence on the third slice in the preamble no longer says that a closing run runs the gate
  - the note "Not built" below the heading of Task 23, in the form of the notes of Tasks 7 and 14
  - the note "Without Task 23" at Task 24
  - one sentence above XC-10 to XC-15
- `docs/specs/playground-third-slice.md` (modified) — a dated note below the head that names what is not built: the behaviors 12 and 14, parts of 13 and 15, and the entry of the technical design on the gate job
- `docs/improvements.md` (modified) — the entry "Enforce the gate outside the agent" is closed without a change; one new entry, see Open Issues
- `.github/factory/gates.md` (modified) — the new last section "Who runs the gate"
- `docs/work/master/task-log/docs-drop-gate-outside-agent.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 23 for the briefing. For the amendment: the block of Task 24, the section "Cross-Cutting Acceptance", the notes of Tasks 7, 14 and 16, and by search every other line that names Task 23 or a gate outside the agent
- `docs/work/master/task-log/task-22.2-quality-check-in-task-run.md` and `task-20-pr-description-from-logs.md` in full; of `task-19.1-closing-run-decision.md` and `task-19.2-closing-run-stub-agent.md` the section "Context for Next Task"; `task-15-probe-review-and-closing-run.md` by search; the head and the headings of `docs-close-second-slice.md`, for the form of this log
- `.github/workflows/factory-implement.md` in full; of `factory-implement.lock.yml` the heads of the jobs `agent`, `detection`, `safe_outputs`, `conclusion`, `transition_start` and `transition_end`, and the lines that bind an output of `transition_start` to the prompt
- `.github/factory/`: `transitions.mjs`, `transition-run.mjs`, `github-access.mjs`, `run-comments.mjs`, `gates.sh`, `gates.conf`, `gates.md` and `compile.sh` in full; the head and the end of `gates.mjs`; of `labels.md` the section "The closing run"; of `README.md` the section on a plan and its chain; the names of the closing-run tests
- `.github/skills/factory-close/SKILL.md` in full; of `factory-task/SKILL.md` and `factory-implement/SKILL.md` the lines on the gate
- `docs/specs/playground-third-slice.md` — its head, the behaviors 11 to 16, the entries of the technical design on the closing run, and the end of "Out of scope"
- `docs/improvements.md` — its first lines, the entry on the gate, and its last three entries
- By a subagent of the session, on 2026-12-14: the page "Contexts reference" of the GitHub docs, for `job.check_run_id`

### Key Decisions

Decided by the user:

- **Task 23 is not built.** The user first asked whether 17 changed files are worth a gate that is called deterministically, then which problem the task solves at all, and then decided: the task is dropped, and a repository configures CI for every pull request, which is standard in an enterprise environment.
- **Wrap-up and commit,** asked for together.

What the session said before that decision, because the decision rests on it:

- The agent of a run starts the gate to fix its change, and that stays. What Task 23 addressed is the result: the only evidence that the final state is green is a line the agent copied.
- A slimmer Task 23 was offered and not taken: without instruction 2 (the agent reads the verdict) and instruction 3 (the first line of the body), about 12 files.
- CI on the pull request was named as the standard place for that check, with the limit that a pull request opened with the workflow token starts no workflow.

Made by the session:

- **The amendment was written before the user confirmed it.** The user's message stated the decision and asked for the session's opinion; the session agreed and edited the four files in the same turn, unstaged, with the command that takes them back. That the message was the decision is the session's reading; the user then asked for this wrap-up and the commit.
- **Notes, and the text stays.** The block of Task 23, the text of Task 24 and the spec are kept as written, each under a dated note, as the plan does it for Tasks 7, 14, 16 and 24. Rejected: deleting the block, and rewriting the behaviors 12 to 15 of the spec with new numbers. Logs and finished blocks name these numbers.
- **`Depends on: Task 23` of Task 24 stays as written.** The note above it says that the task follows Task 22.2.
- **The register entry is closed, not left open.** The decision is that the factory gets no gate of its own outside the agent; an open entry would ask for it again.
- **`gates.md` got a section that nobody asked for.** `.github/factory/` is the template for other repositories, and that the independent run of the checks is the CI of the repository is what an adopter has to know. It stands in `gates.md` because that file says how the gate is run. It names no repository: a first draft said "This repository has none", which would be false in a copy that has CI.
- **`labels.md` and `README.md` are unchanged.** `labels.md` says "A closing run runs no gate", which stays true.
- **The Key Discoveries of the finished Tasks 18 and 20 are unchanged.** Both announce the gate of Task 23. They are the record of what those tasks assumed.
- **No correction of this session is one a script could guard.** The user corrected the direction of the session, not a mistake in a file.

### Review Focus

- **Behavior claims:**
  - No behavior changed. A closing run ends as Task 19.1 decided it and writes what Task 20 gave it.
  - The plan tells a session not to start Task 23, and Task 24 that it follows Task 22.2.
  - The documents of the factory say that the gate is run by the agent alone, and that an independent run is the CI of the repository.
- **Plan deviations:** No plan (docs lane). The change is itself an amendment of the plan: Task 23 is not built, with its criteria T23-AC-01 to T23-AC-04.
- **Assumptions / choices:**
  - That a check on a pull request of the factory needs the trigger token `GH_AW_CI_TRIGGER_TOKEN` is taken from the block of Task 6, researched on 2026-11-25. This session did not read how gh-aw `v1.2.2` uses that secret.
  - This repository has no CI workflow: `.github/workflows/` holds the two workflows of the factory and their lock files.
  - Said in the conversation and written to no file, both unverified: that a review app sees a pull request of the factory, and that a check starts when a human marks the draft as ready.
- **Scope notes:**
  - The section of `gates.md` goes beyond the decision as the user stated it.
  - The spec contradicts its own note from behavior 12 on, by intent.
  - XC-14 keeps its clause on the gate job in the text; the sentence above the list takes it out.
  - Nothing on GitHub changed.
- **Read next:**
  - `docs/work/master/plan.md`, the two notes of Task 24 — whether its fourth seed and its Key Locations read right without Task 23.
  - `.github/factory/gates.md`, "Who runs the gate" — whether the template should say this, and here.
  - `docs/specs/playground-third-slice.md`, the note below the head — whether it names everything of the spec that falls with the gate job.

### Test Evidence

All commands ran on 2026-12-14 in the session sandbox, on the final state.

- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github docs` → no output, exit 0.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. No script changed.
- `ls .github/workflows/` → `factory-implement.md`, `factory-plan.md` and their two lock files.
- `git diff --cached --stat` → empty: nothing is staged.

Temporary probes: none in the tree. A compile of a changed workflow source in a scratch copy was planned for the briefing and did not run; the command was denied.

Not tested: nothing on GitHub was tried. In particular no CI workflow was added, and whether one starts on a pull request of the factory was not seen.

### Open Issues

- Promoted: what a CI workflow needs to start on a pull request of the factory is not verified, and the section of `gates.md` rests on the research of 2026-11-25 (→ improvements register)
- The fourth seed of Task 24 names "a description with the verdict line first" in its text; the note above says what holds instead (→ Task 24)

### Context for Next Task

Task 24 is the next task and the last one of the plan.

- Its block has two notes now: without the human review (2026-12-12), and without Task 23 (2026-12-14). It follows Task 22.2.
- The closing run is as Tasks 19.1 and 20 left it: no gate, `factory-status:review` when its description is on a draft of the factory, and a description whose verdict lines are the copies of the task logs.
- The state of the fork is the one of the log of Task 22.2. `master` is level with `origin/master`, before the commit of this change.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

What the briefing found, should the gate job come back:

- A custom job that only a closing run runs is skipped in every other run, and GitHub then skips the agent job that needs it. The agent's condition would need a status function, such as `!cancelled()`, or the job runs always and only its steps are conditional. Neither was compiled.
- The compiler joins a custom `if:` of the agent job as `(<its own condition>) && (<the custom one>)`; read in the lock file.
- The gate job runs the code of the work branch in the job that prints the verdict, so that code could forge the line. A check of the format and of the exit code of `gates.sh` narrows that and does not close it.
- `job.check_run_id` is in the `job` context and may be used in the outputs of a job; with it a job can hand over the link to its own log.
- `transitions.mjs` needs one more fact for it, in `decideClosingRunEnd`; `transition-run.mjs` has 471 lines, so the verdict and the first line would be a module of their own.

### Git State

`git diff --stat`:

```
 .github/factory/gates.md             | 6 ++++++
 docs/improvements.md                 | 3 ++-
 docs/specs/playground-third-slice.md | 2 ++
 docs/work/master/plan.md             | 8 ++++++--
 4 files changed, 16 insertions(+), 3 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/gates.md
 M docs/improvements.md
 M docs/specs/playground-third-slice.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-drop-gate-outside-agent.md
```

HEAD is `30155d6`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 8e82062b-23f7-4d0e-9088-a00454d9192f (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/8e82062b-23f7-4d0e-9088-a00454d9192f.jsonl
