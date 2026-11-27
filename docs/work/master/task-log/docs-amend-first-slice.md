# docs-amend-first-slice

### Task

Amended the first-slice spec and the plan blocks of Task 6 and Task 7: the pull request body lists the agent's own decisions, the results file records human review effort and reviewer changes, and the two seed issues are placed in code of different reach.

### Status

DONE

Documentation only. No independent review has been performed. The change amends two approved task blocks, including the acceptance criteria T6-AC-02 and T7-AC-01. The user approved the additions from a summary in the session, not from the final wording.

### Root Cause

Not a defect. The slice measured cost and outcome per run, but not what a human spends on the result, and a pull request gave the reviewer no way to see where the agent had chosen between valid implementations. Both gaps came up while discussing who is supposed to read what a factory produces.

### Files Modified

- `docs/specs/playground-first-slice.md` (modified):
  - behavior 8: the pull request body also contains the decisions the agent made on its own
  - new design point "Own decisions in the PR body"
  - results file and measurements: review minutes, and each reviewer change marked as mechanics or decision
  - Validation: the bug seed stays inside one page or component, the feature seed touches shared code
- `docs/work/master/plan.md` (modified):
  - Task 6: result format with five parts including "Own decisions", placement of the bug seed, T6-AC-02, the quick functional check, and two key discoveries (why the section exists; the fallback if the gate does not turn GREEN in the sandbox)
  - Task 7: placement of the feature seed, the columns of the results file, the review step, T7-AC-01, and two key discoveries (the terms mechanics and decision; reach with the import counts)
- `docs/work/master/task-log/docs-amend-first-slice.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md`, `docs/specs/playground-first-slice.md`, `docs/work/master/task-log/task-1-remove-upstream-telemetry.md`, `docs/improvements.md`
- `package.json` (scripts), `tsconfig.json` (path aliases), and the directory tree of `src/app` down to three levels
- The target design, which lives in another repository: `~/projects/software-factory/design/target-design-and-roadmap.md`

### Key Decisions

- **A section "Own decisions" in the pull request body.** A gate cannot judge a choice between valid implementations, because lint, tests and build are green for each of them. The reviewer therefore reads the choices first instead of every line. The criterion is a choice the issue left open and a reviewer could reasonably have made differently; naming and formatting do not count; `none` is a valid entry.
- **Reviewer changes are tagged `mechanics` or `decision`.** Mechanics is what a check or rule could have caught, decision is a different choice between valid implementations. Only mechanics can later become deterministic checks, so the split shows how much review effort a check could ever remove. It is the manual start of the improvement loop.
- **Review minutes are the reviewer's own rough figure.** Nothing measures them; a rough figure is enough to compare runs.
- **Seed placement: the bug in a single page or component, the feature in shared code.** This gives a first comparison of review effort by reach of the change at no extra cost. The bug gets the smaller reach so that the first real run of Task 6 stays small.
- **The fallback for a gate that does not run in the sandbox is recorded, not built.** Running the gate script as an ordinary pull-request check would change the design (the agent gets no verdict before the pull request exists, and the check needs a trigger token), so it is a re-plan.
- **Not added to this slice,** although discussed: a gate verdict from CI in addition to the agent's, a question with options when a run meets a decision, a workflow that adds tests, and auto-merge. Tasks 2 to 5 are unchanged.
- **The `skills:` key needed no change.** It was suggested in the session for loading the skill and was already named in the key discoveries of Task 6.

### Review Focus

- **Behavior claims:**
  - A factory pull request body has five parts; the fourth lists the agent's own decisions or `none`.
  - Each row of the results file states the reach of the change, the review minutes and the reviewer's changes with their tag.
  - The spec and the plan agree on these additions.
- **Plan deviations:** No plan (fix lane). The change itself amends the approved plan blocks of Task 6 and Task 7.
- **Assumptions / choices:**
  - Whether the agent reports its choices completely is unknown. Task 7 records what the reviewer changed, which shows the misses.
  - The import counts in Task 7 (roughly 20 of 80 files import from `src/app/project/state/`, roughly 35 from `src/app/interface/`) are a grep count and not an import graph.
  - `GH_AW_CI_TRIGGER_TOKEN` is named from the gh-aw documentation; the fallback was not tried.
  - "Leaf" and "shared" are judged by folder, not computed.
- **Scope notes:**
  - The open register item about aligning the spec with the plan (duplicate label events, who writes the labels) was not addressed. The spec was edited without resolving it.
  - The companion changes to the target design are in the other repository, with their own log `docs-amend-target-design`.
  - The copy of this spec that lived in the other repository was deleted there; this file is now the only one.
- **Read next:**
  - `docs/work/master/plan.md`, Task 6, step 2 — the result format and the criterion for an own decision.
  - `docs/work/master/plan.md`, Task 7, steps 2 and 3 — the columns and what the reviewer records.
  - `docs/specs/playground-first-slice.md`, Validation — the placement of the two seed issues.

### Test Evidence

Documentation only. No workflow, gate or application code was run.

- Import reach: for each folder, a grep over `src/app` for import paths that contain the folder name, without spec files and without the folder's own files, counted 20 files for `project/state` and 35 for `interface`; `find src -name '*.ts' ! -name '*.spec.ts' | wc -l` gave 80. The same pattern for `core` was discarded because it also matches `@angular/core`.
- Consistency: the own-decisions wording occurs in the spec (2 lines) and in the plan (4 lines), the review-time wording in the spec (2 lines) and in the plan (3 lines).
- `grep -n 'four-part\|four parts'` over plan and spec: no match after the result format grew to five parts.
- `casefile check` on the final state: `no checks in /home/lutz/projects/jira-clone-angular/docs/checks`

Not verified: whether Copilot CLI produces the five-part body, and everything about the fallback.

### Open Issues

None.

### Context for Next Task

- Task 2 (gate script) is next and unchanged.
- For Task 6: the skill's result format has five parts, and the bug seed belongs inside one page or component under `src/app/project/pages/` or `src/app/project/components/`.
- For Task 7: the results file has three more columns, and the feature seed should touch `src/app/project/state/` or `src/app/interface/`.
- The target design, including the entry flow and the review tiers that later slices build on, is in `~/projects/software-factory/design/target-design-and-roadmap.md`.
- Local `master` is two commits ahead of `origin/master`; nothing of this session is pushed.

### Git State

`git diff --stat`:

```
 docs/specs/playground-first-slice.md |  9 ++++++---
 docs/work/master/plan.md             | 21 +++++++++++++--------
 2 files changed, 19 insertions(+), 11 deletions(-)
```

`git status --short`:

```
 M docs/specs/playground-first-slice.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-amend-first-slice.md
```

### Sessions

- claude-code 857f5a1f-e734-4139-8b28-1a74e486ebdd (2026-11-27) — transcript: ~/.claude/projects/-home-lutz-projects-software-factory/857f5a1f-e734-4139-8b28-1a74e486ebdd.jsonl
