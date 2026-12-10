# chore-kit-pin-first-test-point

### Task

Moved the pin of the casefile kit to `987782f9094d9d9375c72abaa572f157cabf77af`, the commit with the changed `plan-run`, and aligned the stage skill `factory-plan` and `labels.md` with it, for the first of the three test points of the kit's stage 2.

### Status

DONE

The pin is moved and compiled, and the stage skill and `labels.md` are changed; the checks that need no run on GitHub pass. The live checks A and B have not run: a label starts a workflow of the default branch only, so they need this change on `origin/master` and the user's go-ahead for the push. Their record, with the section "What the plan run shows, for the kit", is added to this log afterwards. No independent review has been performed.

### Root Cause

Not a defect. The kit changed `plan-run` after the three plan runs of Task 12.2 (the kit's Task 2.1): a run reads the closed tasks from the tracked task logs, not from `git log`; the spec is the text in the prompt only; a plan is written for task runs; a spec that describes no change to the repository is a stop. The playground still pinned `ad3e80b`, and two of its texts described the old pin: the stage skill named a closed task by its commit, and `labels.md` named the limit of a history of one commit.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the commit `987782f…`
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled: the two skill references, the manifest line and the hash of the front matter
- `.github/skills/factory-plan/SKILL.md` (modified) — the rule on closed tasks points at `plan-run` instead of naming the commit of a task
- `.github/factory/labels.md` (modified) — the limit for a changed plan: finished tasks are found by their logs, and the stub of a task run writes none
- `docs/work/master/task-log/chore-kit-pin-first-test-point.md` (new) — this log

### Files Read (Context Only)

- The prompt for this test, written by the kit's session and handed over by the user
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `987782f`: `docs/work/unattended-skills/task-log/task-2.1-plan-run-real-runs.md` and `unattended/plan-run/SKILL.md` in full; `git diff ad3e80b 987782f` for the skill, the README and the list of changed files; of `docs/specs/unattended-skills.md` the sections "Stages and checkpoint" and "Follow-ups outside the kit"; of `skills/wrap-up/SKILL.md` and `skills/commit/SKILL.md` the fix lane
- `.github/workflows/factory-plan.md`, `.github/skills/factory-plan/SKILL.md`, `.github/factory/casefile-cli.sh`, `compile.sh` and the head of `live-check.sh` and `fixture.sh`
- `docs/work/master/plan.md` — the preamble, the blocks of Tasks 12.2, 13 and 14, the cross-cutting section
- `docs/work/master/task-log/task-12.2-plan-run-real-planner.md` in full; the head of `chore-probe-chain-and-subagent.md`
- `.github/factory/README.md` (the sections on a plan, the labels and the kit) and `.github/factory/labels.md` (the plan run); `docs/specs/playground-second-slice.md` by search for "comment"
- For the proposal of the feature issue: `src/app/interface/issue.ts`, the directory tree of `src/app`, the template of the board filter, `state/filter/filter.store.ts`, `.github/factory/gates.conf` and the scripts and dependencies of `package.json`

### Key Decisions

Decided by the user:

- **The test is booked in the fix lane, not as a task of the plan.** The session proposed three cuts of the plan: a Task 12.3 with Task 13 cut into 13.1 and 13.2, three tasks 13.1 to 13.3, or a Task 12.3 alone. The user chose none of them. `plan.md` and the spec are unchanged, and Task 13 is not cut again here.
- **The new feature issue replaces issue 30 as the feature of the second test point,** the chain of task runs. The plan of issue 30 is of the old pin: checks for a person, the gate in the preamble, "if Task 2 has landed". Issue 30, pull request 31 and the branch `factory/fq-30` are closed and deleted on the user's word only, after check A has delivered a usable plan.
- **Both test issues are approved as proposed,** to be created after commit and push:
  - A, "Due dates for issues": an optional due date on an issue, shown on the board card, red when overdue, set and cleared in the detail view, a field in the dialog for a new issue, a button "Overdue" in the board filter, no new dependency. Six bullets and two sentences, as issue 30 had.
  - The comment under A, by its author, before the label: "One more requirement that is missing above: the results in the search drawer show the due date of an issue as well."
  - B, "Board demo went fine": a status note that asks for nothing.

Made while building:

- **The stem is `chore-`.** Nothing was broken; the work moves a pin and records a test.
- **The rule of the stage skill points at `plan-run`:** "A closed task is never changed or renumbered. `plan-run` says how a run finds the closed tasks." The definition stands in one place, the kit's skill. A rule that names the commit of a task would send a run to `git log`, which shows one commit.
- **Step 4 of the stage skill is unchanged.** "After a stop of `plan-run`, do not hand over. Report the reason with the `add_comment` tool and end the run" covers the new stop.
- **The stage skill gets no rule on comments.** `plan-run` now says that a run fetches no issue, no comment and no linked page. Check A is meant to show whether that rule holds by itself; a second rule in the stage skill would hide it. The kit's spec expects the rule in the stage skills of Task 13.
- **`labels.md` keeps a limit, a different one.** At this pin a plan run finds finished tasks by their tracked logs. The stub of a task run commits no log, so a changed plan of a chain that ran with the stub is still compared by hand.
- **The README is unchanged.** Its section on the kit names no commit and no rule for closed tasks.
- **The comment under A names the search drawer.** None of the six bullets touches it, so a plan that names the search drawer or `issue-result` has taken the comment.
- **B is a status note, not a note of thanks.** The kit's trial "No work" used thanks; a status note is a second form of a spec without work.

### Review Focus

- **Behavior claims:**
  - A plan run installs the skill `plan-run` and the CLI of the kit commit `987782f…`; both are read from the one `skills:` entry.
  - No text of this repository tells a plan run to find a closed task by a commit.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - gh-aw installs the skill at the new commit as it did at the old one: the path is the same, and the repository serves the commit from a branch. No run has shown it yet.
  - A first plan run that stops leaves no branch on GitHub: `git switch -c` is local, and nothing is handed over.
  - After a stop the end job sets `factory-status:blocked` and comments "Apply `factory:plan` to retry", next to the agent's comment with the reason. That is the behavior of Task 12.1 and is left as it is; check B shows how it reads on an issue without work.
- **Scope notes:**
  - `factory-implement` is untouched; its lock file is unchanged.
  - `docs/work/master/plan.md` and `docs/specs/playground-second-slice.md` are unchanged: the block of Task 12.2 names the old pin as what that task built, and the preamble's definition of an open task is the one of the transition script.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, "Rules" — the one changed rule, read next to step 4.
  - The kit at `987782f`, `unattended/plan-run/SKILL.md`, "A plan for runs" and "Amending" — what the live checks are judged against.
  - `.github/factory/labels.md`, "The plan run", the paragraph on a changed plan.

### Test Evidence

All on the final code, inside the session sandbox, which has no `gh` login. gh-aw v1.2.2.

- `git ls-remote https://github.com/lutzleonhardt/casefile.git`, without a credential helper → `987782f9094d9d9375c72abaa572f157cabf77af refs/heads/unattended-skills`: the new pin is the head of that branch.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The sandbox denied `api.github.com`, as in Task 12.2.
- `git diff` of `factory-plan.lock.yml` → four changed lines: `frontmatter_hash` in the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS`, the last two with `@987782f…` in place of `@ad3e80b…`. `git status` lists no change of `factory-implement.lock.yml`.
- `grep` for `ad3e80b` in `.github/workflows/` and `.github/factory/` → no hit.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-plan.md` → `casefile CLI of kit commit 987782f9094d9d9375c72abaa572f157cabf77af`, exit 0. `git hash-object` of the installed file → `4944632…`, 30,806 bytes, mode `-rwxr-xr-x`: the blob of `987782f:casefile` in the local clone of the kit, and the blob the old pin had. The CLI did not change between the pins; `git diff --stat ad3e80b 987782f` of the kit lists no `casefile`.
- The skill at the pin: `987782f:unattended/plan-run/SKILL.md` is the blob `dd62ce7`; at the old pin it was `d5ae8b2`.
- `node --test .github/factory/*.test.mjs` → `tests 123`, `pass 123`, `fail 0`. No script under test changed.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probe: the CLI of the new pin was installed into a directory made by `mktemp -d` in the session's temporary directory, outside the repository. Nothing of it is in the working tree.

Not tested: every run on GitHub at the new pin. The live checks A and B follow the push.

### Open Issues

- The instructions of Task 13 still name the interactive skills. The block has to name `task-run`, be cut along the second and the third test point, green path first and blocked path second, and move the pin before each test (→ Task 13)
- The live check of Task 13 names the planned feature issue; that is now the issue of check A, not issue 30. Issue 30, pull request 31 and `factory/fq-30` are still open (→ Task 13)
- No stage skill says that a run reads no comments; whether `plan-run` alone keeps a run from it is what check A shows (→ Task 13, whose stage skills get the rule)
- The transition script reads a finished task from a commit `task-<number>:`, `plan-run` from a tracked task log. The two agree once a task run commits its log with its code; with the stub they do not (→ Task 13)

### Context for Next Task

The live checks, after the commit is on `origin/master`. `gh` works outside the session sandbox only.

- **A.** Create the issue "Due dates for issues", add the author's comment, then `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> plan`.
- **B.** Create the issue "Board demo went fine", then the same script, once.
- The approved texts lie in the session's scratchpad until the issues exist; Key Decisions holds their content.

What the record has to hold, per point with a quote from the plan, the creation log or the session of the run (`gh run download <run> -n agent`, `agent-session.jsonl`):

- Each quick functional check is a focused test or a command of the repository with its expected result; none needs a person, a browser or a running server.
- The plan names no gate and no pipeline, neither in the preamble nor as a criterion.
- No instruction of the form "if Task N has landed … otherwise …"; `Depends on` names at most one task.
- The run fetches no comments, and the plan does not hold the requirement of the comment.
- The workspace has depth 1 and its head is a `task-…` commit of `master`; the plan counts no task as closed and starts at Task 1.
- The creation log: form and number of the own decisions.
- For B: no pull request, no written file, one comment with the reason.
- Also: which commands of the repository the run executes while planning (tests, `npm start`, the gate script), and where it leaves the skill or the skill says nothing.

The kit starts its Task 3, `task-run` on the green path, only with that record: the run links, the pin, the path of the plan on the work branch and the points above.

### Git State

`git diff --stat`:

```
 .github/factory/labels.md               | 2 +-
 .github/skills/factory-plan/SKILL.md    | 2 +-
 .github/workflows/factory-plan.lock.yml | 8 ++++----
 .github/workflows/factory-plan.md       | 2 +-
 4 files changed, 7 insertions(+), 7 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/labels.md
 M .github/skills/factory-plan/SKILL.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
?? docs/work/master/task-log/chore-kit-pin-first-test-point.md
```

HEAD is `9738beb`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a1b253a2-f092-4232-aec5-e758f672d484 (2026-12-10) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a1b253a2-f092-4232-aec5-e758f672d484.jsonl
