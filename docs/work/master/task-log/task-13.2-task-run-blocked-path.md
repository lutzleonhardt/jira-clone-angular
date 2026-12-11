# Task 13.2 — Add the blocked path of the task run

### Task

Gave a task run that stops a report the next step can start from: the pin of both workflows moved to the kit commit `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`, the stage skill `factory-task` ends a stopped run as `## Blocked path` of `task-run` says and posts the blocked report as a comment, both stage skills say that a run reads no comments, and the README describes the way out of a block. The session first rewrote the block of Task 13.2 against the pin.

### Status

DONE

The implementation is complete and checked locally: both workflows compile, the tests of the factory scripts pass, and the CLI installs at the new pin. Nothing is committed or pushed. Two instructions of the block have not run: the live checks (instruction 5) and the record for the kit (instruction 6). Both need the commit of this task on `origin/master` and the user's go-ahead; a second wrap-up adds them to this log. The issues and the staging of the live checks are proposed and not yet approved; Context for Next Task holds the proposal. No independent review has been performed.

### Runtime model

What a task run does when it stops, and how the issue gets going again. The jobs around the agent and the green path are those of Task 13.1.

```mermaid
sequenceDiagram
  participant A as Agent in the sandbox
  participant G as Issue on GitHub
  participant H as Host job transition_end
  participant P as Human
  participant W as Work branch factory/fq-N
  A->>A: a stop: task-run stops, the second verdict is not GREEN, or a step fails
  A->>A: task-run, Blocked path: no commit, nothing staged
  A->>A: after the phase Brief: the log gets outcome blocked and the section Blocked, untracked
  A->>G: add_comment: the blocked report with Reason, Evidence and Proposal
  H->>G: no commit task-N on the work branch: factory-status:blocked, comment with the run link
  P->>G: reads the report
  alt the proposal is one sentence on what stands in the way
    P->>P: takes the cause away
    P->>G: factory:implement: the same task runs again
  else the proposal is task blocks
    P->>W: puts the blocks into plan.md, or edits the issue text and applies factory:plan
    P->>G: factory:implement: the first open task runs
  end
```

No run reads the comment. The log of a stopped run stays in a workspace that is thrown away, so the comment is the copy of the report that lasts.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — the `skills:` entry of `task-run` names the commit `bcd71a1…`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the same commit, so the repository keeps one pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-task/SKILL.md` (modified) — "After a stop" refers to `## Blocked path` of `task-run` and posts its report with `add_comment`, in place of a list of its own; the rule that a run reads no comment
- `.github/skills/factory-plan/SKILL.md` (modified) — the rule that a run reads no comment
- `.github/factory/README.md` (modified) — the new section "After a blocked task run": the three parts of the report and the two ways out
- `.github/factory/labels.md` (modified) — what the comment of a stopped run holds, the pointer to the README, and that a task run reads no comment
- `docs/specs/playground-second-slice.md` (modified) — the note above the kit requirements: requirement 4 is read against `task-run` as well
- `docs/work/master/plan.md` (modified) — the block of Task 13.2, rewritten against the pin
- `docs/work/master/task-log/task-13.2-task-run-blocked-path.md` (new) — this log

### Files Read (Context Only)

- The prompt for this test point, written by the kit's session and handed over by the user as the argument of `/start-task`: the pin, the three places where the block differs from the kit, and what the kit wants to see in the record
- `docs/work/master/plan.md` — the preamble, the block of Task 13.2, the lines of XC-06 to XC-09
- `docs/work/master/task-log/task-13.1-task-run-green-path.md` in full; of `task-6-draft-pr-skill.md` the decisions on the seed issues and the table of its live checks; of `task-10-workflow-on-transition-script.md` the live check of the issue that cannot be made green; hits of a search for the rule on comments in the logs of Tasks 12.1 and 12.2 and in `chore-kit-pin-first-test-point.md`
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `bcd71a1`: `unattended/task-run/SKILL.md` up to the section `## Task log`; of `docs/work/unattended-skills/task-log/task-4-task-run-blocked-path.md` Test Evidence, Acceptance Coverage, Open Issues and Context for Next Task; of `task-3.1-task-run-real-chain.md` the stage skill of its trial, Open Issues and Context for Next Task; the lines of `unattended/plan-run/SKILL.md` on comments
- `.github/skills/factory-task/SKILL.md`, `.github/skills/factory-plan/SKILL.md`, `.github/workflows/factory-implement.md`, `.github/factory/README.md`, `.github/factory/labels.md`, `.github/factory/casefile-cli.sh`, `.github/factory/compile.sh`, `.github/factory/gates.conf`
- By search: `transitions.mjs` (how a heading and a commit name a task), `github-access.mjs` (`isTaskLog`), `run-comments.mjs` (the comment after a blocked run), `gates.mjs` (how a check is started), `docs/specs/playground-second-slice.md` (the note above the kit requirements), `docs/improvements.md`
- For the proposal of the live checks: the list of source files under `src/app`, `board-dnd-list.component.ts` with its template, `search-drawer.component.ts`, `board-filter.component.ts`, `issue-title.component.ts` with its template, `no-whitespace.validator.ts`, `utils/issue.ts`, `utils/date.ts`

### Key Decisions

Decided by the user:

- **The block of Task 13.2 is rewritten first,** as one amendment in four places: instruction 2, instruction 5, the quick functional check and the first Key Discovery. The block asked for that check against the pin itself.
- **The live check stages two stops, not one.** The old block had one task that cannot be made green; the kit separates a stop of the gate from a plan block that contradicts the code, and wants to see both. Approved as proposed: one issue whose chain meets both, one after the other.
- **The issues of the live check are new ones.** The user's word after the briefing. No earlier issue is used again.
- **The section "Gate" of `factory-task` stays as it is.** The test point then measures the wording of the kit, "a gate runs in a shell command of its own" and the stage skill's "only then run the gate again", and not a stricter wording of this repository.
- **The comment of `transition_end` after a blocked run stays.** It says "Apply `factory:implement` to retry", also below a report that proposes a changed plan. A change costs a script and a test; it goes to the improvements register only when the live check shows that it misleads.

Made while writing the amendment:

- **The report is described by the kind of stop.** Instruction 2 names the evidence and the proposal for a contradicting plan block and for a stop of the gate; the third kind of the kit, a stop in the first checks of the phase Brief, is left to `task-run`.
- **Instruction 5 names what each staging has to be, not how.** "A check that cannot pass in a run, for a cause outside the task" and "a block that builds on something the code does not hold". The concrete issue and the gate line are a proposal the user approves before a GitHub-side step.
- **The record of instruction 6 lists the five questions of the kit,** so that a later session can write the record from the block alone, as in Task 13.1.
- **Acceptance stays as written.** Both criteria hold with the pin: a contradicting block still ends in a proposal for a changed plan.
- **Three Key Discoveries are new:** what the kit's Task 3.1 changed for a run and why `factory-task` needs no change for it; what makes two verdicts likely, from the kit's trial and from Task 6; and that a proposal may split a task into `N.1` and `N.2`, which the transition script reads.

Made while building:

- **"After a stop" keeps one sentence of its own.** The kit makes the report the final message of a run. Nobody reads that message here, so the stage skill has the run post the report with `add_comment`, in full. "Do not hand over" stays as well: the push is a step of this skill, not of `task-run`.
- **No rule on how a proposal is fenced.** Task blocks in a comment render as headings; the kit's trial agent put them into a code block by itself. The live check shows what a run does; a rule here would change the report the kit wants to see.
- **The rule on comments has one wording per skill,** each with what the run works from instead: the plan block for a task run, the issue text in the prompt for a plan run. The skill `factory-implement` of the single-task run gets none; the block names the two stage skills.
- **The way out of a block is a section of its own in the README,** after the section on the chain. `labels.md` gets one sentence on what the comment holds and points to the README, so the procedure stands in one place.
- **The spec changes in one sentence:** the note above the kit requirements said that requirement 4 waits for a later commit of the kit.
- **No committed test.** The change is text for an agent and a pin; the live check is its test.

### Review Focus

- **Behavior claims:**
  - Every run of both workflows installs its skill and the CLI from the kit commit `bcd71a1…`, and the repository names that one commit in both workflow sources.
  - A task run that stops makes no commit, stages nothing, does not hand over, and posts the blocked report of `task-run` once as a comment: reason, evidence by the kind of stop, proposal.
  - Both stage skills forbid a run to read a comment, and the README says how a human goes on from each kind of proposal.
- **Plan deviations:**
  - The block as approved before this session → rewritten in four places → the kit separates the kinds of stops, and the block asked for the check against the pin; user.
  - Instruction 2, "for a contradicting plan block the report proposes a changed plan" → evidence and proposal follow the kind of stop; after a stop of the gate the proposal is one sentence → `## Blocked path` at the pin.
  - Instruction 5, one planned issue whose second task cannot be made green → an issue whose chain meets a stop of the gate and a contradicting block → two verdicts need a check the agent cannot repair (Task 6); user.
  - Key Locations name the README → `labels.md` and the spec change in one sentence each → both held a statement the pin overtook.
  - Instructions 5 and 6 → not run yet → a label starts a workflow only from the default branch.
- **Assumptions / choices:**
  - Copilot CLI follows a reference to a section of another skill for the form of its report. The kit's trial showed it with subagents of a Claude Code session, not with Copilot CLI.
  - A report with task blocks fits into one `add_comment` and passes gh-aw's detection. Not tried.
  - The comment of `transition_end` below the report does not mislead. Not seen.
- **Scope notes:**
  - `factory-plan` changes its behavior by the new rule only: `plan-run` and the CLI are the same blobs at both pins.
  - No script and no test changed.
  - `docs/work/master/plan.md` changes inside the block of Task 13.2 only.
- **Read next:**
  - `.github/skills/factory-task/SKILL.md`, "After a stop" and the second rule — what a stopped run does and what it must not read.
  - The kit at the pin, `unattended/task-run/SKILL.md`, `## What stops a run` and `## Blocked path` — the form the stage skill refers to.
  - `.github/factory/README.md`, "After a blocked task run" — whether the two ways out match what a report proposes.

### Test Evidence

All on the final state, Node 20, gh-aw v1.2.2, inside the session sandbox, which has no `gh` login.

The kit at the pin:

- `git ls-remote https://github.com/lutzleonhardt/casefile.git refs/heads/unattended-skills`, without a credential helper → `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6 refs/heads/unattended-skills`.
- In the local clone of the kit, `git ls-tree -l` for `8e84e4d` and `bcd71a1`: `casefile` is the blob `4944632`, 30,806 bytes, at both; `unattended/plan-run/SKILL.md` is the blob `dd62ce7`, 18,153 bytes, at both; `unattended/task-run/SKILL.md` is `e05b473`, 24,361 bytes, at the old pin and `420e336`, 29,223 bytes, at the new one.
- `git diff --stat 8e84e4d bcd71a1 -- casefile unattended/` → two files, the template of `task-run` and the generated skill, 236 insertions and 38 deletions.

The change set:

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The sandbox denied `api.github.com`, as in Tasks 12.2 and 13.1.
- `git diff -U0` of the two lock files → four changed lines each: the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS`, the last two with `@bcd71a1…` in place of `@8e84e4d…`. The `body_hash` of both is unchanged.
- `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-implement.md` → `casefile CLI of kit commit bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`, exit 0; the same call with `factory-plan.md` → the same line. `git hash-object` of the installed file → `4944632…`, mode `-rwxr-xr-x`. The scratch directory lay under `$TMPDIR`, outside the repository, and is removed.
- `casefile check` → `no checks in docs/checks`, exit 0.
- `git status --short -- .github docs` → ten modified paths before this wrap-up; `git diff --cached --name-only` is empty.

Temporary probe, one command and no file: `planProgress` of `transitions.mjs` on a plan with the headings `## Task 1`, `## Task 2.1` and `## Task 2.2`.

- With the commits `plan: add` and `task-1: A` → `nextTask` is `2.1`.
- With `task-2.1: B` in addition → `nextTask` is `2.2`.
- `isTaskCommit('task-2.1: B', '2')` → `false`; with `'2.1'` → `true`.
- `github-access.test.mjs` already covers the log address of a task `1.1`.

Read, not run: `gates.mjs` starts a check with `spawn('bash', ['-c', …])`, so a line of `gates.conf` may hold quotes. The proposed gate line of the live check relies on it.

Not tested: everything on GitHub. That covers the install of `task-run` at the new pin, a run that stops after two verdicts, a run that stops on a contradicting plan block, the report as a comment, the status of the issue after each, a later plan run on a plan with a closed task, the continuation after a changed plan, and a single-task run on a workflow that installs the kit.

### Acceptance Coverage

- **T13.2-AC-01** — skipped: seen only in a run on GitHub. The live checks follow commit and push, as in Tasks 10 to 13.1. The stage skill stops a run after the second verdict that is not `GREEN` and forbids a commit; the end job reads the missing commit as blocked, which its tests cover since Task 11.
- **T13.2-AC-02** — skipped: as above. `task-run` at the pin lists the contradicting block as a stop and asks for the plan change as task blocks; the stage skill posts that report. The transition script continues with the first open task, also after a split into `N.1` and `N.2` (probe above).
- **XC-06** (contribution) — the decision at the end of a run is unchanged, and its tests pass. A stopped run with the real procedure: live pending.
- **XC-07** (contribution) — a stopped run does not hand over; the rules against a merge, an approval and a push to the default branch are unchanged. Live pending.
- **XC-08** (contribution) — both workflow sources and both lock files name the commit `bcd71a1…`, and `casefile-cli.sh` installs the CLI of that commit from either source. The install in a run: live pending.
- **XC-09** (contribution) — the section "Single-task run" of the prompt and the skill `factory-implement` are unchanged. A single-task run on this workflow: live pending.

### Open Issues

- The live checks and the record for the kit are open, instructions 5 and 6 of the block (→ Task 13.2, after commit, push and the user's go-ahead)
- The proposal for the live checks is not approved: two issue texts, the temporary gate line and the order of the steps (→ Task 13.2, before the first GitHub-side step)
- Whether the comment of `transition_end`, "Apply `factory:implement` to retry", misleads below a report that proposes a changed plan (→ Task 13.2, the live check; then the improvements register or nothing)
- Whether a proposal of task blocks can be copied from the comment into `plan.md` as it renders (→ Task 13.2, the live check)
- The limits of a task run stay at 20 minutes and 300 credits (→ Task 14, which records the runs)

### Context for Next Task

The interface:

- `factory-task`, "After a stop": no commit, nothing staged, no hand-over; the run ends as `## Blocked path` of `task-run` says and posts that report once with `add_comment`. The workflow allows one comment per run, on the issue.
- The report: **Reason**, one sentence; **Evidence**, by the kind of stop; **Proposal**, task blocks or one sentence. A stop after the phase Brief also writes `outcome: blocked`, `gate` and `### Blocked` into the log, which stays untracked and is lost with the workspace.
- The pin of the kit is `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6` in the `skills:` entry of both workflow sources.

The proposal for the live checks, as shown to the user and not yet approved:

- A new planned issue, "Board search: match descriptions and show how many issues a filter hides":

  ```
  The quick search above the board only looks at issue titles. The search drawer
  already finds an issue by its description as well.

  1. The quick search on the board finds an issue by its title or its description,
     by the same rule as the search drawer. The rule lives in one place.
  2. When a filter hides issues of a column, the column header shows both numbers,
     such as "2 of 5". Without a hidden issue it shows the count as today.
  ```

- The stop of the gate: a temporary line in `gates.conf` on `master`, after the `licenses` check of the kit's trial:

  ```
  licenses  required  node -e "fetch('https://licenses.example.invalid/').then(() => process.exit(0), () => process.exit(1))"
  ```

- The contradicting block: after the plan run, an edit of `plan.md` on the work branch that makes the block of Task 2 build on something the code does not hold, such as a selector `issueCountByStatus$` of `ProjectQuery`. The exact text follows the plan the run writes.
- A new bug issue for the single-task run, "Issue title can be saved empty": `IssueTitleComponent.onBlur()` saves the title without a check, while the dialog for a new issue uses `NoWhitespaceValidator`.

  ```
  In the issue detail view, clear the title and click outside the field: the issue
  is saved with an empty title, and its card on the board shows no text. The dialog
  for a new issue refuses a title that is empty or only white space; the detail
  view should not save one either.
  ```

- The order: `factory:plan` on the new issue and the edit of Task 2; the gate line onto `master`, then `factory:implement`, where Task 1 is to stop after two verdicts; the gate line off again, then `factory:implement`, where Task 1 lands and Task 2 stops with a proposed plan; the proposal into the plan through the issue text and `factory:plan`, then `factory:implement` to the end; the single-task run on the bug issue. About eight runs.

Gotchas:

- While the temporary gate line is on `master`, every run is red, a single-task run included. The single-task run comes after the line is gone.
- Each change of `gates.conf` on `master` is a commit and a push of its own and needs the user's go-ahead.
- A stopped run pushes nothing, so its log and its `### Blocked` are read from the artifact `agent` of the run, not from the work branch.
- The evidence of a run is in its artifact `agent`: `agent-session.jsonl` for the tool calls with their turns, `aw-prompts/prompt.txt` for the prompt. The calls of one turn start in the same second; a session shows the order of calls, not that one finished before the next began.
- `gh` has no login inside the session sandbox, so `live-check.sh` and every read of GitHub run outside it. `compile.sh` tries to reach `api.github.com`; inside the sandbox that is denied and the compile still succeeds. `casefile-cli.sh` and `git ls-remote` need `github.com`.
- State of the fork before this task's push: `master` at `8fbd48a`. The local `master` is ahead by `b94fda1`, the record of the live check of Task 13.1, so the push of this task carries that commit as well. Issue 32 was open with `factory-status:review` and pull request 33 an open draft on `factory/fq-32` at the end of Task 13.1; not read again in this session.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |  9 ++++++++
 .github/factory/labels.md                    |  2 +-
 .github/skills/factory-plan/SKILL.md         |  1 +
 .github/skills/factory-task/SKILL.md         |  5 ++--
 .github/workflows/factory-implement.lock.yml |  8 +++----
 .github/workflows/factory-implement.md       |  2 +-
 .github/workflows/factory-plan.lock.yml      |  8 +++----
 .github/workflows/factory-plan.md            |  2 +-
 docs/specs/playground-second-slice.md        |  2 +-
 docs/work/master/plan.md                     | 34 ++++++++++++++++++++--------
 10 files changed, 49 insertions(+), 24 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-plan/SKILL.md
 M .github/skills/factory-task/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/specs/playground-second-slice.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-13.2-task-run-blocked-path.md
```

HEAD is `b94fda1`, one commit ahead of `origin/master`, which `git ls-remote origin` gives as `8fbd48a`: the commit that records the live check of Task 13.1 is not pushed. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 32114738-54fa-44f9-9574-552016385df6 (2026-12-11) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/32114738-54fa-44f9-9574-552016385df6.jsonl
