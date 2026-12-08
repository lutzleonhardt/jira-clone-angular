# docs-second-slice-spec-and-plan

### Task

Wrote the spec of the factory's second slice (a casefile plan on `factory:plan`, then one workflow run per task, chained by `workflow_dispatch`) and cut it into Tasks 8 to 14 of the plan.

### Status

DONE

No independent review has been performed. The user approved the spec and the task breakdown in the session. Nothing under `.github/` changed, nothing ran on GitHub, and nothing is committed.

### Root Cause

Not a defect. The first slice ends with one run per issue; the design for what follows (plan stage, one run per task, transition table, status labels) existed on paper only, with nine open questions listed in the session's handoff file.

### Files Modified

- `docs/specs/playground-second-slice.md` (new) — the spec, in the format of `playground-first-slice.md`
- `docs/work/master/plan.md` (modified) — title and preamble cover both slices; Task 7 is marked as superseded; Tasks 8 to 14 and XC-05 to XC-09 are appended
- `docs/work/master/task-log/docs-second-slice-spec-and-plan.md` (new) — this log

### Files Read (Context Only)

- `handoff.md` of the preceding session (untracked and temporary; spec, plan and this log replace it)
- `docs/specs/playground-first-slice.md`, `docs/work/master/plan.md`, `docs/improvements.md`
- `docs/work/master/task-log/chore-probe-chain-and-subagent.md`; the measured values in `task-6-draft-pr-skill.md`
- `.github/workflows/factory-implement.md` and the checkout, restore and concurrency parts of its lock file
- `.github/factory/`: `labels.md`, `README.md`, `bootstrap.sh`, `live-check.sh`, `compile.sh`, `gates.sh`, the head of `gates.mjs`
- `.github/skills/factory-implement/SKILL.md`
- `git show 12e4a1b:.github/workflows/factory-probe.md`
- `~/projects/software-factory/design/target-design-and-roadmap.md`; `~/projects/software-factory/addyosmani-factory/evaluation.md`, from "Where casefile fits" on
- `~/projects/skill-kit-agentic-workflow`: the waits and the CLI calls in `skills/{plan,start-task,wrap-up,commit}/SKILL.md` (by grep), the install section of `README.md`
- `derive_scope` in the installed `casefile` CLI
- gh-aw at the tag `v1.2.2`:
  - `actions/setup/js/push_to_pull_request_branch.cjs` (how the target pull request is resolved), `actions/setup/js/checkout_pr_branch.cjs` (`assertTrustedCheckoutRuntime`, the context of a dispatched run), `actions/setup/sh/restore_base_github_folders.sh`
  - `docs/src/content/docs/reference/`: `safe-outputs-pull-requests.md`, `checkout.md`, `concurrency.md`, the lines on `max-daily-ai-credits` in `cost-management.md`
- `images/ubuntu-slim/ubuntu-slim-Readme.md` of `actions/runner-images`

### Key Decisions

Decided by the user:

- **The spec takes over Task 7 of the first slice.** Its runs would measure a workflow the slice rebuilds, and the seed issues run anyway as the regression check of the single-task path. Rejected: Task 7 first as a baseline; filling the results file now from the logs of Tasks 4 to 6.
- **No run of the slice reads comments.** Reading them needs a filter by author that is untested; it comes with the spec stage. So `factory:plan` again reads the issue text and the plan, and `factory:implement` on a finished pull request is rejected unless the plan has an open task. Rejected: comments for the plan run only; a run that works on review feedback.
- **Limits as in the first slice, at most ten task runs per command, 3000 credits per workflow and day.** Three measured runs are too few for limits per stage. Rejected: narrower limits; no cap on the chain.
- **The plan extends `docs/work/master/plan.md`** and gets no branch scope of its own: live checks need the commits on `origin/master` anyway.
- **Task 8 answers four assumptions with one throwaway workflow.** It is wider than one goal; it saves pairs of temporary commits and reverts on `master`, and a "no" surfaces before Task 11 is built on it.
- **Task 12 includes bringing in the casefile skills and the CLI,** although that puts it above ten files; four of them are copies.

Made while writing, not asked:

- **Stations are read from the pull request and the work branch, and `blocked` gets no row.** The design's table has thirteen rows with blocked and paused as stations. With the station derived from the artifacts, a blocked or paused issue is decided like any other, and the slice needs three stations for two commands. `factory-status:running` stays the one label a start reads. A side effect: `review` no longer locks an issue as `factory:awaiting-review` did.
- **`push-to-pull-request-branch` gets `target: "*"` and the number from the start step.** The handoff left open how the output finds the pull request. Its default takes `context.payload.issue.number` as the pull request number, and for a dispatched run it accepts only a context with `item_type: "pull_request"`. The plan picks a title prefix as the guard (`title-prefix` on creation, `required-title-prefix` on the push); the spec says "a guard" only.
- **The work branch is fetched as data and the agent switches to it in the sandbox.** Rejected: `checkout.ref` on the work branch, which runs the host steps on branch content and restores no agent configuration; and gh-aw's own pull request checkout, which refuses a dispatched run in a fork and would move the comments from the issue to the pull request.
- **`queue: max` on the shared concurrency group** answers the handoff's risk that a label event replaces the waiting run of a chain. Considered first and dropped when the option turned up in the gh-aw docs: a group expression that moves an ignored event out of the issue's group.
- **A dispatched run expects `factory-status:running`, a labeled run is ignored by it** (Task 9). The spec states only the second half. With `queue: max` a labeled run can start while the next run of a chain waits behind it, so the trigger has to enter the decision.
- **The outcome of a run is read from the work branch,** by the rule that also finds the next task. The first slice read an output of `safe_outputs`.
- **The pull request stays a draft, and the single-task run keeps skill and body of the first slice.** Marking a pull request ready belongs to the review run; casefile's fix lane for single tasks comes later.
- **Task 11 builds the chain with a stub agent,** as Task 4 built the workflow shell. Tasks 8 to 11 then need nothing from the kit; Tasks 12 and 13 wait for its mode for unattended runs.
- **The block of Task 7 stays in the plan with a note,** and its AC IDs stay: IDs are append-only after approval.

### Review Focus

- **Behavior claims:**
  - Every pair of command and station has exactly one outcome in the spec's table, and the same rule (`## Task N` without a commit `task-N:`) decides the next task and whether a run reached its result.
  - Each block of Tasks 8 to 14 carries the facts its executor needs; none refers to the spec or to another task for them.
  - Tasks 8 to 11 can be built before the skill kit delivers anything.
- **Plan deviations:** No plan (fix lane)
- **Assumptions / choices:**
  - Every gh-aw fact new in this log was read in source and docs of `v1.2.2`, not run. The spec lists them under "Assumptions"; Task 8 runs four of them.
  - The spec names seven assumptions. Three have no task that confirms them: a denied actor in `aw_context` (no second account), the behavior after a gh-aw upgrade, and whether the kit's repository can be read from a runner without credentials (Task 12 names a way around it).
  - The requirements for the casefile skills come from a grep for waits and CLI calls in the four skill files, not from a full reading.
  - "At least four tasks" for the planned seed issue is chosen so that the chain passes three hops; the probe tested two.
- **Scope notes:**
  - The approved plan of the first slice was edited outside the new tasks: title, preamble and one note in the block of Task 7.
  - The design document in `~/projects/software-factory` was not changed. Its transition table and its notes on the chain now differ from the spec.
  - `handoff.md` is still in the repository root; see Open Issues.
- **Read next:**
  - `docs/specs/playground-second-slice.md`, behavior 3 and the design point "Trusted and untrusted refs" — the table everything hangs on, and the one decision with a security reason.
  - `docs/work/master/plan.md`, Task 9, instructions 3 to 6 — the decision in full, including the rule for dispatched runs that the spec does not spell out.
  - `docs/work/master/plan.md`, Task 11, Key Discoveries — the facts of the chain as later tasks will rely on them.

### Test Evidence

A documents-only change; no test covers it. Checked on 2026-12-08:

- Key locations of Tasks 8 to 14 against the tree: every named file exists; `label_start` and `label_finish` are jobs of `.github/workflows/factory-implement.md`; `git show --stat 12e4a1b` lists `.github/factory/probe.sh`, `factory-probe.md` and its lock file; `.github/agents/` does not exist; each of the four kit skills is one `SKILL.md`.
- Structure of the plan: `grep -n '^## ' docs/work/master/plan.md` lists Task 1 to Task 14 once each and the cross-cutting section last. The preamble has 26 lines. The new tasks carry 41 acceptance criteria.
- `casefile root -v` → mode `home`, scope `master`, work root `docs/work/master`.
- `derive_scope` of the CLI: `main` and `master` stay, any other branch gives its last path segment in lower case. `factory/fq-12` gives `fq-12`.
- gh-aw `v1.2.2`, a shallow clone of the tag:
  - `push_to_pull_request_branch.cjs`: with `target: "triggering"` the number is `context.payload.pull_request.number || context.payload.issue.number`, then `aw_context` with `item_type === "pull_request"`; with `"*"` it is `pull_request_number` of the message.
  - `checkout_pr_branch.cjs`: for `workflow_dispatch`, `repository.fork === true` throws "Refusing PR checkout in forked repository runtime context".
  - `concurrency.md`: `queue: single` is the default of Actions and keeps the latest waiting run; `queue: max` keeps all in arrival order. The lock file of `factory-implement` has `queue: max` on the conclusion job and none on the top-level group.
  - `checkout.md`: the order of checkout, host steps and the sandbox; the warning against a host workspace on an untrusted ref; `fetch` for additional refs.
- `ubuntu-slim`: Node.js 24.22.3, Python 3.12.3, `jq` 1.7, GitHub CLI 2.106.0, from the image's readme on the default branch of `actions/runner-images`.
- `casefile check` → `no checks in docs/checks`, exit 0.

Not done: no workflow was compiled, no run was started, and the clone of gh-aw lies in the session's scratch directory, outside the repository.

Temporary probes: none.

### Open Issues

- `handoff.md` in the repository root asks to be deleted once the spec is written and approved. The session's attempt to delete it was denied by the permission check (→ user)
- The design document `~/projects/software-factory/design/target-design-and-roadmap.md` does not yet state what the spec changed or found: stations read from the artifacts, `queue: max`, the push by number, the refused pull request checkout in a fork (→ user)
- The casefile skills' mode for unattended runs has to be built in the kit's repository, against the list in the spec; question A of Task 8 is its first input (→ Task 8, Task 12)
- Whether the kit's repository can be read from a runner without credentials is unchecked (→ Task 12)

### Context for Next Task

Task 8 is next and needs nothing from the kit. Task 9 has no dependency either and can run before or after it.

- The plan's preamble now holds the label vocabulary from Task 10 on and the terms work branch, plan and open task.
- The four questions of Task 8 decide the shape of Task 11 (push by number, switching to the fetched branch), of the kit's mode (skill arguments) and of Task 10 (daily credit limit). A "no" is a re-plan of the task named there.
- The gh-aw sources are no longer at hand. Fetch them again with a shallow clone of the tag `v1.2.2` of `github/gh-aw`; the files that matter are listed under Files Read.
- Starting any run needs temporary commits on `origin/master`, a `gh` login outside the session sandbox and the user's go-ahead.

### Git State

`git diff --stat`:

```
 docs/work/master/plan.md | 436 ++++++++++++++++++++++++++++++++++++++++++++++-
 1 file changed, 431 insertions(+), 5 deletions(-)
```

`git status --short`:

```
 M docs/work/master/plan.md
?? docs/specs/playground-second-slice.md
?? docs/work/master/task-log/docs-second-slice-spec-and-plan.md
?? handoff.md
```

Inside the session sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Sessions

- claude-code 14a1a852-0fc7-4cce-99c2-0b71b175dd89 (2026-12-08) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/14a1a852-0fc7-4cce-99c2-0b71b175dd89.jsonl
