# docs-third-slice-spec-and-plan

### Task

Wrote the spec of the factory's third slice (a review per task, a quality check per task, a closing run that writes the description of the pull request) and cut it into Tasks 15 to 24 of the plan.

### Status

DONE

No independent review has been performed. The user approved the decisions on the open points and the task breakdown in the session, from a summary in German; the text of the spec and of the ten task blocks has not been read by the user. Nothing under `.github/` changed, nothing ran on GitHub, and nothing is committed.

### Root Cause

Not a defect. The second slice ended on 2026-12-11 with a chain of task runs that nobody reviews before a human opens the pull request, and with a pull request that keeps the title and the body of its plan run. The target design was amended the same day with the cut of the third slice; it left four points to the spec, and the user wants part of the slice for a demo in the week of 2026-12-14.

### Files Modified

- `docs/specs/playground-third-slice.md` (new) — the spec, in the format of `playground-second-slice.md`
- `docs/work/master/plan.md` (modified) — title and preamble cover three slices, with one paragraph on the third and the terms closing run, reviewer and findings file; Tasks 15 to 24 and XC-10 to XC-15 are appended
- `docs/work/master/task-log/docs-third-slice-spec-and-plan.md` (new) — this log

Outside this repository:

- `~/projects/skill-kit-agentic-workflow/handoff-third-slice.md` (new, ignored there by `handoff*.md`) — the hand-over to the kit's session, which extends the kit's spec and plan

### Files Read (Context Only)

- `~/projects/software-factory/design/target-design-and-roadmap.md` in full; `~/projects/software-factory/docs/work/master/task-log/docs-amend-target-design-3.md` in full
- This repository:
  - `docs/specs/playground-second-slice.md`, `docs/improvements.md`
  - `docs/work/master/plan.md`: the preamble and the blocks of Tasks 13.1, 13.2 and 14 with the cross-cutting section
  - the logs `docs-close-second-slice.md`, `docs-second-slice-spec-and-plan.md` and `chore-probe-chain-and-subagent.md` in full; of `task-13.2-task-run-blocked-path.md` the record for the kit, Acceptance Coverage, Open Issues and Context for Next Task
  - `.github/workflows/factory-implement.md`, `.github/workflows/factory-plan.md`, `.github/skills/factory-task/SKILL.md`, `.github/skills/factory-plan/SKILL.md`
  - `.github/factory/transitions.mjs` from line 44, `.github/factory/transition-run.mjs` up to `main`; by grep `github-access.mjs`, `run-comments.mjs`, `gates.conf`, `compile.sh`, `live-check.sh`, `fixture.sh`, `bootstrap.sh`, `casefile-cli.sh` and the headings of `README.md` and `labels.md`
  - by git: the probe sources at `12e4a1b` and `4740fbe` (existence), the trees and commits of `origin/factory/fq-32`, `fq-35` and `fq-37`
- The kit, `~/projects/skill-kit-agentic-workflow` on `unattended-skills` at `bcd71a1`: `unattended/task-run/SKILL.md` in full; `skills/cs/SKILL.md`, steps 1 to 5; `skills/review/SKILL.md` by grep; the preamble and the cross-cutting section of `docs/work/unattended-skills/plan.md`; the headings of `docs/specs/unattended-skills.md`; `handoff.md` in its root
- gh-aw:
  - the installed compiler `v1.2.2`, by `strings`
  - a sparse clone of the tag `v1.2.2`: `actions/setup/js/update_pull_request.cjs`, and of `docs/src/content/docs/reference/` the section on `update-pull-request` in `safe-outputs-pull-requests.md`, `mcp-scripts.md` and `integrity.md`
- `~/.claude/skills/handoff/SKILL.md`

### Key Decisions

Decided by the user, on the recommendations of the session:

- **Reading comments stays out of this spec.** The plan run that reads comments, the fourth point of the demo, gets a spec of its own after Task 15. Its behavior hangs on the filter by author, and `plan-run` needs a new input for it. Rejected: taking it into this spec and plan now.
- **The single-task run gets no closing run.** It has no task log to describe from. The session extended this to "no review and no quality check either": both are phases of `task-run`, which a single-task run does not use.
- **The reviewer gets its model through the `model` argument** of the call, and the workflow names the model. Rejected: an agent file, which changes every lock file.
- **The quality skill and the definition of its tool stand in the workflow source,** the skill text comes from the kit at the pin.
- **The closing run is a third kind of run of `factory-implement`.** Rejected: a workflow of its own, whose dispatch across workflows is untested and whose retry by label needs a run in between.
- **`factory:implement` without an open task starts the closing run again,** in place of the rejection. Rejected: a marker for "closed" that the start step reads.
- **A finding still to fix after two rounds is listed as open and does not block; a reviewer or a quality tool that cannot be called blocks.**
- **Ten tasks, two of them probes, and the baseline review as a task of its own.** The count is above the orientation of eight. The session offered one probe task and no baseline task as the smaller cut.
- **The comment filter is answered from source and docs.** No account without write access is at hand.
- **The token of CodeScene comes when Task 21 needs it.** The user logs in through the browser with a second factor so far.
- **The kit's plan is extended "by a hand-over or however".** The choice of the hand-over is the session's, see below.

Made by the session:

- **The arguments of `/wrap-up` are read as the fix lane.** They were `+ /commit plan update slice 3`. The 3 names the slice, not Task 3, which was committed in November. The stem is `docs`, as for the spec and plan of the second slice.
- **The closing run is built in two tasks: mechanics with a stub (Task 19), then the description (Task 20).** One task would touch about twelve files. Considered and dropped: the decision alone as a first task, which would leave a chain on `master` that ends blocked until the workflow follows.
- **The outcome of a closing run is read from the pull request,** as the outcome of a task run is read from the work branch. The block names two ways, gh-aw's footer for the run or a comparison of the body, and leaves the choice to what Task 15 finds.
- **The end step repeats reads and no writes** (Task 17). A comment whose answer was lost would be posted twice. A last step sets `blocked`, which is safe because the next command reads the station from the work.
- **The gate job has the environment of a task run** (Task 23): gate and dependencies of the default branch, code of the head of the work branch. The system writes the verdict line, so `transition_end` needs the permission to write pull requests there.
- **Each task with a live check adds its rows to the results file** (XC-15). Tasks 7 and 14 collected the measurements at the end of a slice, and both were closed without a run.
- **Task 15 also tests whether a run can mark a pull request ready.** The handler of `update-pull-request` copies `draft`, `state` and `base` of a call into the update; the read of the source found it.
- **Task 15 observes what its agent sees of the comments of the owner and of `github-actions[bot]`.** That needs no second account, and the factory's own comments come from that bot.
- **The live checks of the closing run use issue 32,** not the issues 35 and 37, whose pull requests are the baseline of Task 16.
- **The hand-over is a file in the kit's repository, `handoff-third-slice.md`.** The kit's `handoff.md` is an older hand-over on another topic and was not overwritten. Rejected: extending the kit's spec and plan in this session. The kit's tasks depend on the answers of Task 15, and this session read the kit's spec by its headings only.
- **The answers of the user to points 2 and 3 changed two blocks:** Task 15, question C, and the dependency line of Task 21.
- **The target design was not changed.** See Open Issues.

### Review Focus

- **Behavior claims:**
  - Every behavior of the spec has a task that builds it, and every task block carries the facts its executor needs without the spec.
  - Tasks 15, 16, 17, 19 and 20 need nothing from the kit; Tasks 18 and 22 wait for a kit commit and say so in their first line.
  - The plan keeps the single-task run unchanged (XC-13) and adds no way for a run to merge, approve or mark a pull request ready (XC-11).
- **Plan deviations:** No plan (fix lane)
- **Assumptions / choices:**
  - Every gh-aw fact new in this log was read in the source and the docs of `v1.2.2` or counted in the compiler binary. None was run. The spec lists them under "Assumptions"; Tasks 15 and 21 run them.
  - The names of the kit's new skills and of the sections they add to a log are not fixed; the blocks say "the kit's reviewer skill" and "the kit's quality skill".
  - The numbers of issues and pull requests on the fork, and their status labels, come from the logs of Tasks 13.1 and 13.2. This session did not read GitHub.
  - "At least two tasks" for the live check of Task 18 and "at least three" for the seed of Task 24 are choices of the session.
  - Task 22 lists more than one dependency: Task 21, the kit, and the stage skill as Task 18 left it.
- **Scope notes:**
  - The approved plan was edited outside the new tasks: title, the spec line, one paragraph and one bullet of the preamble, and one sentence of the bullet on gh-aw facts.
  - A file was written into the kit's repository, on the user's word that the kit's plan has to be extended.
  - The improvements register was not changed. Five of its entries have a task now: the end step (Task 17), the validation (Tasks 16 and 24), the description (Tasks 19 and 20), the gate outside the agent (Task 23) and the limits of a task run (Task 24).
- **Read next:**
  - `docs/specs/playground-third-slice.md`, "Behavior" 1 to 19 and "Decisions" — what the user approved as a summary, now as text.
  - `docs/work/master/plan.md`, Task 19, instructions 1 and 2 — the decision of the closing run in full, and how its outcome is read.
  - `docs/work/master/plan.md`, Task 15, Key Discoveries — the facts on `update-pull-request` and on integrity filtering that later tasks rely on.

### Test Evidence

A documents-only change; no test covers it. Checked on 2026-12-11, inside the session sandbox:

- Structure of the plan: `grep -n '^## ' docs/work/master/plan.md` lists Task 15 to Task 24 once each, behind Task 14 and before the cross-cutting section; `grep -c '^## Task'` gives 26, ten more than before. The preamble has 29 lines.
- The new tasks carry 40 acceptance criteria: 3, 3, 3, 5, 5, 4, 3, 6, 4 and 4 for Tasks 15 to 24. XC-10 to XC-15 are each named by the blocks their `Touches` line lists.
- Extraction of one block: the awk pattern of `/start-task` prints the block of Task 15 from its heading to the line before Task 16. The block of Task 24 runs to the end of the file, with the cross-cutting section, as the block of Task 14 did.
- Key locations against the tree:
  - every named file exists;
  - `decideCommand`, `decideDispatchedStart`, `decideTaskRunEnd` and `decideEnd` are functions of `transitions.mjs`; `startRun`, `endRun`, `dispatchNextRun`, `usageOf` and `main` of `transition-run.mjs`; `runGh`, `createGitHubAccess`, `readFacts` and `dispatchTaskRun` of `github-access.mjs`; `startedComment` and `endComment` of `run-comments.mjs`;
  - the named headings of `README.md`, `labels.md` and `factory-task/SKILL.md` exist;
  - `fixture.sh` opens its draft pull request with the title prefix `[factory] `;
  - `git cat-file -e` finds the four probe sources at `12e4a1b` and `4740fbe`;
  - `origin/factory/fq-32` holds five task commits and six logs, `origin/factory/fq-35` the commit `9d231c4` and `task-1-share-search-rule.md`.
- gh-aw `v1.2.2`:
  - `strings` of the installed compiler, hits per key: `mcp-scripts` 71, `min-integrity` 45, `update-pull-request` 4, `update_pull_request` 17.
  - `update_pull_request.cjs`, `buildPRUpdateData`: `state`, `base` and `draft` of a message are copied into the update under the comment "Other fields (always allowed)".
  - `safe-outputs-pull-requests.md`: `target: "*"` with `pull_request_number`, `required-title-prefix`, `footer`, the body operation `replace` by default, "Title updates always replace the existing title".
  - `mcp-scripts.md`: the tools run as an HTTP MCP server on the runner outside the agent container; bindings of `env:` go to the start step of that server only; the default timeout is 60 seconds; an output of more than 500 characters reaches the agent as a file path.
  - `integrity.md`: the levels by `author_association`, `min-integrity: approved` as the default of a public repository, "all items in private repos" as `approved`, and the proxy for `gh` calls of steps before the agent.
- `casefile root -v` → mode `home`, scope `master`, work root `docs/work/master`. `casefile check` → `no checks in …/docs/checks`, exit 0.

Not done: no workflow was compiled, no run was started, and GitHub was not read.

Temporary probes: none in the tree. The sparse clone of gh-aw lies in the session's scratch directory, outside the repository.

### Open Issues

- The hand-over `~/projects/skill-kit-agentic-workflow/handoff-third-slice.md` waits for a session in the kit's repository; Tasks 18 and 22 wait for what that session builds (→ user)
- The spec for the plan run that reads comments is not written; it follows the answers of Task 15 (→ Task 15, then a spec of its own)
- The target design `~/projects/software-factory/design/target-design-and-roadmap.md` does not state what this spec decided or found: the closing run as a kind of run of the implement workflow, `factory:implement` without an open task, and that `min-integrity` rates an author by association and rates nothing in a private repository (→ user)
- The secret `CS_ACCESS_TOKEN` does not exist yet (→ Task 21)

### Context for Next Task

Task 15 is next. Tasks 16 and 17 depend on nothing and can run before or after it; Task 16 needs the user's time for two reviews.

- The critical path to the demo: Task 15, then the kit's review phase, then Task 18. Tasks 17, 19 and 20 need nothing from the kit.
- Do not start a closing run on issue 35 or issue 37 before Task 16 has recorded their review. The live checks of Tasks 19, 20 and 23 name issue 32.
- The blocks of Tasks 18 and 22 are written against a kit that does not exist yet. Each says to check itself against the kit commit before it starts.
- The answers of Task 15 change later blocks: the agent type and how a helper gets its skill (Task 18), the footer and the three fields of `update-pull-request` (Task 19), and the spec on comments.

Gotchas:

- The gh-aw sources are no longer at hand after the session. Fetch them again with a shallow clone of the tag `v1.2.2` of `github/gh-aw`; a sparse checkout of the files named under Files Read is enough.
- `master` is two commits ahead of `origin/master`, before the commit of this change. A live check needs the commits on `origin/master`.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28, and both workflows pin a commit of the kit's branch `unattended-skills`, which is not merged.
- `gh` has no login inside the session sandbox.

### Git State

`git diff --stat`:

```
 docs/work/master/plan.md | 579 ++++++++++++++++++++++++++++++++++++++++++++++-
 1 file changed, 576 insertions(+), 3 deletions(-)
```

`git status --short -- docs .github`:

```
 M docs/work/master/plan.md
?? docs/specs/playground-third-slice.md
?? docs/work/master/task-log/docs-third-slice-spec-and-plan.md
```

HEAD is `76cb835`, two commits ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code ebaf9f11-1fc3-4477-8418-2610a7c2763f (2026-12-11) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/ebaf9f11-1fc3-4477-8418-2610a7c2763f.jsonl
