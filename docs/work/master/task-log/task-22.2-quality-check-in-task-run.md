# Task 22.2 — Add the quality check to the task run

### Task

Moved both workflows to the kit commit with the phase Quality, and gave the task run what that phase leaves to its caller: the quality skill as a value of the prompt, and in the stage skill `factory-task` the inputs of the phase, the start of the quality helper and the gate after its fixes.

### Status

DONE for the part that needs no run: the instructions 1 to 5 of the block. The block was first checked against the kit commit `f4a26f0726b83afed8a07bee2a33064e68b2aea6` and rewritten where the kit differs.

Pending: the live check on the fork and the record for the kit, instructions 6 and 7. Label-triggered workflows run from the default branch, so they follow the commit and the push of this state, as a second commit, as in Tasks 18 and 22.1. Nothing of this task has run on GitHub: no task run has measured a change, and every acceptance criterion that names a run rests on wording and on the compile. No independent review has been performed.

### Runtime model

The phase Quality of a task run as the stage skill and the kit's skills describe it. No run has taken this path. The tool and its handler are those of the log of Task 22.1; what changes against that diagram is the caller of the tool, which is a helper and no longer the agent.

```mermaid
sequenceDiagram
  participant A as Agent of the task run, follows factory-task and task-run
  participant Q as Quality helper, a subagent with a fresh context, follows task-quality
  participant T as Tool code-health on the host, holds the token
  Note over A: the phases Brief, Implement, Log and Review with their gates, as before
  A->>A: phase Quality, removes a file at /tmp/gh-aw/agent/quality.md
  A->>Q: task call without a model, with the skill, the files, the scratch directory and the path of the quality file
  loop every changed file of source code
    Q->>T: code-health with the path of the file
    T-->>Q: the JSON of cs, or an error text
    opt the answer holds a finding and the file is modified
      Q->>Q: writes the file of the last commit under /tmp/gh-aw/agent/quality/base/
      Q->>T: code-health with the path of that copy
      T-->>Q: the JSON of cs
    end
  end
  Q->>Q: classes each finding and writes the quality file
  Q-->>A: its answer, from which the run takes nothing
  A->>A: reads the quality file
  alt the file ends with tool failed, or the path holds no quality file
    A->>A: stop, no commit, the blocked report as a comment
  else the file ends with a count of findings
    A->>A: introduced or worsened is fixed or accepted with a reason, existed becomes a line of docs/improvements.md
    opt a finding was fixed
      A->>A: the gate, which counts as a verdict of the run
      A->>Q: the same call again, the second and last measurement
      Q-->>A: a new quality file
    end
    A->>A: writes Quality result and Quality findings into the log, then the phase Commit
  end
```

A run starts the helper at most twice. A helper that cannot be started is a stop of the caller and ends like the stop in the diagram.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 22.2, rewritten against the kit commit
- `.github/workflows/factory-implement.md` (modified) — the pin; `task-quality` as a third skill of the kit; the value `Quality skill` and the word "measured" in the prompt of a task run; one sentence each in the comments above `skills:` and `mcp-scripts`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-task/SKILL.md` (modified) — six phases; the three quality inputs of `task-run`; the step Quality; the new section "Quality helper"; the gate after the fixes of the phase Quality; the helper that cannot be started in "After a stop"; the folder of the quality skill in the staging rule
- `.github/factory/README.md` (modified) — the quality check in the chain, in the reading of a log and in the evidence of a blocked report; `task-quality` in "The casefile kit"; the new section "The quality check"; two rows of "Parts"
- `.github/factory/labels.md` (modified) — in the section on the chain: a paragraph on the measurement, the two log sections, and the two stops
- `docs/improvements.md` (modified) — the entry of Task 13.1 on the pin is closed; one new entry, see Open Issues
- `docs/work/master/task-log/task-22.2-quality-check-in-task-run.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 22.2; by search the lines XC-12 to XC-15
- `docs/work/master/task-log/task-22.1-quality-tool-in-workflow.md` in full; of `task-18-review-per-task.md` Key Decisions, Review Focus, the head of "What the runs show, for the kit", Acceptance Coverage, Open Issues and Context for Next Task; `task-21-probe-quality-tool-path.md` by search
- `.github/workflows/factory-implement.md`, `.github/skills/factory-task/SKILL.md`, `.github/factory/README.md` and `docs/improvements.md` in full; of `labels.md` the section on the chain; `compile.sh`; the first 36 lines of `casefile-cli.sh`; the head of `fixture.sh`; the headings of `results.md`; `.github/skills/factory-close/SKILL.md` by search
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `f4a26f0`, level with its `origin/main` and `origin/unattended-skills`:
  - `unattended/task-quality/SKILL.md` in full
  - the diff of `unattended/task-run/SKILL.md` between `c852292` and `f4a26f0`, and the list of files that differ between the two commits
  - of the kit's log `task-9-task-run-quality-phase.md` the lines 193 to 302 and 731 to 753
  - `docs/specs/unattended-skills.md`, lines 764 to 783
  - by search the kit's log of its Task 8, its plan and `handoff-quality-check.md`
  - the blob names of `plan-run`, `task-review`, `task-quality`, `task-run` and the CLI at both commits
- Through the API of GitHub: the head of `main` of `lutzleonhardt/casefile`, and the blob of `unattended/task-quality/SKILL.md` at the commit
- Both lock files after the compile: their diffs, the steps that install a skill, and the lines that name `CS_ACCESS_TOKEN`

### Key Decisions

Decided by the user:

- **The task is 22.2, at the kit commit `f4a26f0…`.** The user started the task as `22` with three paths of the kit at that commit: `unattended/task-run`, `task-review` and `task-quality`. Task 22.1 is committed, so the session read the number as 22.2 and said so in the briefing.
- **The block of Task 22.2 is rewritten first,** as one amendment, as in Task 18. The block asked for the check against the kit commit itself. The places:
  - The prompt to the helper is `task-run`'s: the skill, the files with their base, the scratch directory and the path of the quality file. The old block had the stage skill build it.
  - `task-run` has six phases and three more inputs, all of them or none.
  - A quality tool that cannot be called and a measurement without a quality file are stops of `task-run`. The stop of the caller is a helper that cannot be started. T22.2-AC-05 names all three.
  - One round of fixes and at most two measurements, so at most two starts of the helper.
  - T22.2-AC-01 to T22.2-AC-03 name the classes `introduced`, `worsened` and `existed` and the log sections `### Quality result` and `### Quality findings`.
  - The register and the form of its entry are `task-run`'s; the stage skill has no rule on it.
  - T22.2-AC-06: another tool changes the workflow source alone.
  - Instruction 2: the tool of Task 22.1 is unchanged, and `mcp-scripts` is no key location.
  - Instruction 6 also asks for a staged run whose tool cannot be called and for a further finding in the file of the live check. Instruction 7 lists what the kit reads in the record.
- **Wrap-up and commit before the live check,** asked for together after the report of the implementation.

Proposed in the briefing with a recommendation, and not objected to when the user approved it. That these count as approved is the session's reading:

- **`factory-close` stays as it is.** The description of a pull request lists no quality finding; an accepted finding stands in the task log alone. The block does not name that skill. The gap is an entry of the improvements register.
- **The stop of T22.2-AC-05 is to be staged** with a temporary commit on `master` that skips the install of `cs`, and its revert, as the review model was in Task 18. The handler then exits 3, which also shows what an agent gets from a failed call. The go-ahead comes with the live check.
- **The paths are fixed in the stage skill:** `/tmp/gh-aw/agent/quality.md` and `/tmp/gh-aw/agent/quality/`, as the findings file is since Task 18. Only the name of the skill is a value of the prompt. Rejected: the paths as values of the run, which would put paths into the workflow source that only the skill uses.
- **The limits of a task run stay:** 20 minutes, 100 turns, 300 AI credits. The live check measures a run with a review and a quality check against them.
- **The entry of Task 13.1 in the improvements register is closed.** The pin is a commit of the kit's `main`.

Made by the session while building:

- **The stage skill builds the path of the skill file from the name:** `.github/skills/<name of the quality skill>/SKILL.md`. So it names no quality skill, and T22.2-AC-06 holds for it.
- **The helper is started like the reviewer,** with `task`, the agent type `general-purpose` and the mode `sync`, but without a `model` argument and once per measurement.
- **"A call that fails is a stop: do not repeat it, do not measure the change yourself, and call no quality tool."** The agent of a run has the tool itself: it called it in the live check of Task 22.1. The three prohibitions close the ways around a helper that did not start, as the three of the section "Reviewer" do.
- **One count of verdicts for the whole run.** `task-run` gives the phase Quality one repair of a fix and one more verification. The stage skill keeps "after the second verdict of the run that is not `GREEN`, stop", so a run that has used one such verdict earlier stops at the first one of the phase Quality, without the repair. That is stricter than the kit, as it is for the review since Task 18.
- **`mcp-scripts` gets no change.** `task-quality` calls `code-health` with `path` and reads the JSON of `cs review`. For a type `cs` does not measure the skill expects an answer that says so; the tool returns the stderr of `cs` with its exit code, which in the kit's trial was `Unsupported file-type ".md"! Supported file-types are …`. The session could not repeat that: it has no token.
- **README has a section of its own, "The quality check",** with the three parts of the workflow source, the secret, and what a repository with another tool changes. Rejected: the same text spread over "The casefile kit" and "Parts", where a reader who swaps the tool would have to collect it.
- **README says that the description of a pull request lists no quality finding.** A reader who starts at the description would otherwise expect them there.
- **T22.2-AC-06 names the step that installs `cs`** next to the tool definition. Another tool replaces both.
- **Instruction 6 says what the staged run has to be, not how,** as the blocks of Tasks 13.2 and 18 did.
- **Instruction 7 lists the six points of the kit's spec and four checks of a caller** from the kit's log of its Task 9, so that a later session can write the record from the block alone.
- **No committed test.** The change is text for an agent, a pin and a value of the prompt; the live check is its test, as in Tasks 13.2 and 18.

### Review Focus

- **Behavior claims:**
  - Both workflows compile under `--strict` at the kit commit `f4a26f0…`. The lock file of `factory-implement` installs `task-quality` next to `task-run` and `task-review`, and binds `CS_ACCESS_TOKEN` in the two steps that bound it before.
  - The prompt of a task run names `task-quality` as its quality skill, and `factory-task` hands `task-run` the three quality inputs and has a step Quality between Review and Commit.
  - Not seen, and the purpose of the task: a task run that measures its change, fixes or accepts what it introduced, registers what existed, and ends as blocked when the tool cannot be called.
- **Plan deviations:**
  - The block as approved before this session → rewritten in the places listed under Key Decisions → the kit differs at the commit, and the block asked for the check; user.
  - Instructions 6 and 7 → not done in this commit → the live check needs this state on `origin/master`; they follow with the user's go-ahead, as a second commit.
  - Instruction 5, "`labels.md`: the section on the chain" → three places of that section changed, and `README.md` also changes the row of `factory-implement.md` in "Parts" and the sentence on the evidence of a blocked report.
  - Size: the briefing named 9 files → 9, and 10 with this log. `results.md` follows with the live check.
- **Assumptions / choices:**
  - A subagent of the type `general-purpose` without a `model` argument starts in a run of `factory-implement`. Which model it gets and what it costs is not known; the probe of Task 21 named a model.
  - A subagent finds the tool as `mcpscripts-code_health` in `factory-implement`. Task 21 showed that in a probe workflow; in the live check of Task 22.1 the agent itself called the tool.
  - A copy under `/tmp/gh-aw/agent/quality/base/<path>` passes the path check of the handler. Read in the handler; the run of Task 22.1 used `/tmp/gh-aw/agent/base/issue.ts`.
  - The answer of `cs` for a type it does not measure is the one of the kit's trial, and the helper reads it as `not measured`. A task that changes a template or a style sheet depends on that.
  - The push of a task run accepts `docs/improvements.md` of the work branch. No run has changed that file.
  - The limits of a task run are enough for a run with a review, a round of fixes and two measurements.
- **Scope notes:**
  - The pin also brings the kit's Tasks 6.1 and 7 into every task run: the rules for the runtime model of a briefing, and that the log of the phase Log holds no heading of a later phase.
  - `factory-plan` changes by its pin only. `plan-run`, `task-review` and the CLI are the same blobs at both pins.
  - Every run of `factory-implement` installs the third skill, the single-task run and the closing run included. Their prompt sections and skills are unchanged.
  - `factory-close` is unchanged. The logs it reads get two sections it does not read.
  - `docs/work/master/plan.md` changes inside the block of Task 22.2 only.
  - No script and no test changed, and nothing outside the repository: the calls to GitHub were reads.
- **Read next:**
  - `.github/skills/factory-task/SKILL.md`, the sections "Quality helper" and "Gate" — the wording is this repository's, and in two places it is stricter than `task-run`: a failed start is not repeated, and the verdicts of the phase Quality count with the others.
  - `docs/work/master/plan.md`, the Acceptance of Task 22.2 — against "The quality findings" and "What stops a run" of `task-run` at the pin.
  - `.github/factory/README.md`, "The quality check" — the claim on what a repository with another tool changes, against the workflow source.

### Test Evidence

All commands ran on 2026-12-14 in the session sandbox, on the final state. Versions: gh-aw `v1.2.2`.

**The kit commit**

- `gh api repos/lutzleonhardt/casefile/branches/main --jq .commit.sha` → `f4a26f0726b83afed8a07bee2a33064e68b2aea6`.
- `gh api 'repos/lutzleonhardt/casefile/contents/unattended/task-quality/SKILL.md?ref=f4a26f0…'` → blob `10873385…`, 7,952 bytes, the blob of the local clone at that commit.
- `git rev-parse` in the local clone, for `c852292` and `f4a26f0`: `unattended/task-review/SKILL.md` is `fd8f5d7…` at both, `unattended/plan-run/SKILL.md` `dd62ce7…` at both, and the CLI `casefile` `4944632…` at both. `unattended/task-run/SKILL.md` is `f8af67c…` at `f4a26f0`.
- `git diff --stat c852292 f4a26f0` there: 16 files; under `unattended/` and `skills/` they are `quality-file.md`, `task-quality.tmpl.md`, `task-quality/SKILL.md`, `task-run.tmpl.md`, `task-run/SKILL.md` and `skills/start-task/SKILL.md`.

**Compile**

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compilation and for the validation. The sandbox refused the compiler two connections to `api.github.com`, as in the tasks before.

**Read in the lock files**

- `grep -c 'c8522929'` on both lock files → `0` and `0`.
- `factory-plan.lock.yml` differs in four lines: its two header lines, and the two lines that name `plan-run`, now at `f4a26f0…`. Its `body_hash` is the one before.
- `factory-implement.lock.yml`:
  - Lines 382, 399 and 416 start the steps "Install frontmatter skill" for `task-run`, `task-review` and `task-quality`, each with `GH_AW_FRONTMATTER_SKILLS: "lutzleonhardt/casefile/unattended/<name>/SKILL.md@f4a26f0…"`. The step of `task-quality` is new, with `GH_AW_SKILL_DIR: ".github/skills"` and `GH_AW_SKILL_INSTALL_INDEX: "6"`.
  - Line 182, `GH_AW_INFO_SKILLS`, lists the three stage skills and the kit's skills at the new commit.
  - `secrets.CS_ACCESS_TOKEN` is bound in the lines 1408 and 1781, the start step of the tool server and the step that redacts the logs, and nowhere else. `--exclude-env CS_ACCESS_TOKEN` occurs once, in the command that starts the sandbox of the agent.
  - The header has a new `frontmatter_hash` and a new `body_hash`, `0420993d…` in place of `78753f31…`. The text of the prompt is no part of the lock file, so the value `Quality skill` was read in the source alone.

**Read in the sources**

- `grep -c -i 'codescene\|code-health\|code_health\|task-quality\|cs review\|mcpscripts' .github/skills/factory-task/SKILL.md` → `0`.
- The line of `casefile-cli.sh` that reads the pin, run on both workflow sources: `sed -n "s|^ *- lutzleonhardt/casefile/.*@\([0-9a-f]\{40\}\) *\$|\1|p" <source> | sort -u` → one line each, `f4a26f0726b83afed8a07bee2a33064e68b2aea6`.
- `grep -rn -i 'five phases\|c8522929'` over `README.md`, `labels.md`, `models.md`, the skills and the workflow sources → no hit. `docs/improvements.md` names the old pin once, in the closed entry of Task 13.2.

**The rest**

- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github docs` → no output, exit 0.
- `git diff --cached --stat` → empty: nothing is staged.

Temporary probe, not in the tree: three files of a few bytes, `t.html`, `t.scss` and `t.json`, in a scratch directory under the temp directory of the session, given to the local `cs` 1.0.39 with an empty home. Each call ended with exit 1 and the text "In order to use the full CLI tool you will need to set up your environment with a Personal Access Token." The session has no `CS_ACCESS_TOKEN`, so it could not see what `cs` answers for these types.

Not tested: everything on GitHub. That covers a task run at the new pin; the install of `task-quality` in a run; a helper without a `model` argument, and whether it finds the tool; the two measurements with a real change between them; a fix with its gate and the second measurement; a line of the register in a commit and through the push of a run; the stops of T22.2-AC-05; a file type `cs` does not measure, as an agent sees it; a plan run, a single-task run and a closing run at the new pin; the token search on a run whose helper called the tool.

### Acceptance Coverage

- **T22.2-AC-01** — partial: by wording and compile only. Step 7 of `factory-task` is the phase Quality, between Review and Commit, and `task-run` at the pin writes `### Quality result`. Not seen in a run (→ the live check of instruction 6).
- **T22.2-AC-02** — partial: by wording only. The rule is the table `## The quality findings` of `task-run`; the gate after the fixes is in the section "Gate" of `factory-task`. Not seen in a run (→ the live check).
- **T22.2-AC-03** — partial: by wording only. The register is `task-run`'s, and the staging rule of `factory-task` forbids files under `.github/` only. Not seen in a run (→ the live check).
- **T22.2-AC-04** — partial: by reading the lock file. The bindings of the secret and `--exclude-env CS_ACCESS_TOKEN` are those of Task 22.1, whose token search covered a run in which the agent called the tool. A run whose helper called it has not been searched (→ the live check, by the user).
- **T22.2-AC-05** — partial: by wording only. The two stops of `task-run` and the stop of the caller end by `## Blocked path` without a commit, and `transition_end` sets `factory-status:blocked` for a missing commit. No stop has run (→ the live check, which stages a tool that cannot be called).
- **T22.2-AC-06** — partial: verified by reading, no automated test. The stage skill holds none of the names of the tool, the vendor and the quality skill, by the count above. The kit's log of its Task 9 has the same count for `task-run`. The name of the skill stands in `skills:` and in the prompt, the tool and its install step in the same source.
- **XC-12** (contribution) — not seen: no task run at this state (→ the live check).
- **XC-13** (contribution) — not seen: no single-task run. Its prompt section and `factory-implement`, the skill, are unchanged; the run installs one more skill.
- **XC-14** (contribution) — by reading: the kit's three skills of a task run and the CLI come from one commit that the workflow source of the default branch pins, and the install script reads one commit from both sources.
- **XC-15** (contribution) — no run yet; the rows follow with the live check.

### Open Issues

- The live check and the record for the kit, instructions 6 and 7 of the block, with the rows of `results.md` (→ this task, as a second commit after the user's go-ahead)
- What an agent gets from a call of the tool that fails, open since Task 22.1 (→ this task's live check, the staged run)
- The two measurements of one file with a real change between them, open since Task 22.1 (→ this task's live check)
- The limits of a task run are unchanged; a run with a review, fixes and two measurements has not been measured against them (→ this task's live check; the register holds the entry on the limits since Task 13.1)
- Promoted: the description that a closing run writes lists no quality finding (→ improvements register)

Closed in the register by this task: the entry of Task 13.1 on a pin outside the kit's default branch.

### Context for Next Task

The next step is the live check of this task, not Task 23.

The interface as built:

- The prompt of a task run has the line ``Quality skill: `task-quality` ``, in `factory-implement.md` under "The values of this run".
- `factory-task`: step 3 names three more inputs of `task-run`: the quality skill of the prompt, the quality file `/tmp/gh-aw/agent/quality.md` and the scratch directory `/tmp/gh-aw/agent/quality/`. Step 7 is the phase Quality, step 8 Commit, step 9 the hand-over. The section "Quality helper" starts the helper with `task`, `general-purpose`, the mode `sync` and no `model`.
- The pin of the kit is `f4a26f0726b83afed8a07bee2a33064e68b2aea6` in four `skills:` entries: `task-run`, `task-review` and `task-quality` in `factory-implement.md`, `plan-run` in `factory-plan.md`.
- A task log from this pin on has `### Quality result` and `### Quality findings` between `### Review findings` and `### Files Modified`. Match an entry by `- **Q<n>** (<state>)`, with `fixed`, `accepted` or `registered`. A run without a quality skill writes `none: the caller names no quality skill` under `### Quality result`.
- A quality file is a temporary file of a run and is in no artifact, like a findings file. Its text is in the session of the run, as the result of the command that wrote or read it.

What the live check needs:

- This state on `origin/master`: the commit, then the user's push.
- A file under `src/app` with a method that is already long and a further finding the task leaves alone. Finding it takes a scan with `cs`, which needs `CS_ACCESS_TOKEN`: the user runs it in a terminal of their own. The kit wants to see `worsened` for the method, and what the tool reports for a finding of a whole file.
- The staged run: a temporary commit on `master` that skips the step "Install the CodeScene CLI", and its revert. The handler then exits 3 with "the CodeScene CLI is not installed in this run"; by `task-quality` the helper repeats that call once and writes a quality file that ends with `tool: failed`. The body of the prompt does not change with it, the front matter does: compile, and commit both files.
- The record: the six points and the four checks that instruction 7 of the block lists.
- The token search by the user, with `token-search.sh`, on a run whose helper called the tool.

From the logs of the tasks before, still true:

- An issue that keeps silent does not produce a defect, and a plan run fills what an issue leaves open (Task 18). A task that is to grow a long method has to make the plain implementation do that, and the plan is read before `factory:implement`.
- An agent may leave out a step it takes for a probe of the host (Task 22.1). The staged stop needs no such step: the helper calls the tool by its skill.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

Gotchas:

- The local `cs` does nothing without `CS_ACCESS_TOKEN`: every call prints the setup text and exits 1, whatever the file.
- The lock file holds no text of the prompt. A change of the body shows as a new `body_hash` in its header alone.
- `gh api` inside the session sandbox needs `api.github.com` named for the command; `compile.sh` succeeds without that route.
- A file written through a shell command into the job directory of a session is refused; the file tool writes there.

### Git State

`git diff --stat`, taken before this log was written:

```
 .github/factory/README.md                    | 30 ++++++++---
 .github/factory/labels.md                    |  8 +--
 .github/skills/factory-task/SKILL.md         | 37 ++++++++-----
 .github/workflows/factory-implement.lock.yml | 27 ++++++++--
 .github/workflows/factory-implement.md       | 20 ++++---
 .github/workflows/factory-plan.lock.yml      |  8 +--
 .github/workflows/factory-plan.md            |  2 +-
 docs/improvements.md                         |  3 +-
 docs/work/master/plan.md                     | 78 +++++++++++++++++-----------
 9 files changed, 142 insertions(+), 71 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-task/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-22.2-quality-check-in-task-run.md
```

HEAD is `df051b7`, level with the local `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 609aefba-4c1f-4b75-a697-587bb7fbf24d (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/609aefba-4c1f-4b75-a697-587bb7fbf24d.jsonl
