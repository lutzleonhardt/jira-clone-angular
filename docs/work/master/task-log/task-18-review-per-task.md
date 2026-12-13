# Task 18 — Add the review per task to the task run

### Task

Gave every task run a review of its change before the commit: both workflows moved to the kit commit `c8522929037859ad8fa0eaf0743b3a78eb5e6172`, `factory-implement` installs the reviewer skill `task-review` and names the models of a run, and the stage skill `factory-task` follows `task-run` through five phases, starts the reviewer and runs the gate after a round of corrections. The session first rewrote the block of Task 18 against the pin.

### Status

DONE

The implementation is complete and checked locally: both workflows compile, the tests of the factory scripts pass, and the CLI installs at the new pin. Nothing is committed or pushed. Two instructions of the block have not run: the live check (instruction 5) and the record for the kit (instruction 6). Both need the commit of this task on `origin/master` and the user's go-ahead; a second wrap-up adds them to this log. The proposal for the live check is not approved; Context for Next Task holds it. No independent review has been performed.

### Runtime model

A task run with its review. The jobs around the agent are those of Task 17; the path of a stop is that of Task 13.2.

```mermaid
sequenceDiagram
  participant A as Agent of the task run, claude-sonnet-5.5
  participant G as gates.sh
  participant R as Reviewer subagent, claude-opus-5.5
  participant F as Findings file under /tmp/gh-aw/agent/
  participant H as Host job transition_end
  A->>A: task-run, Brief and Implement
  A->>G: gate
  G-->>A: verdict GREEN
  A->>A: task-run, Log: the log is complete and untracked
  A->>A: Review: Files Modified equals git status, a leftover findings file is removed
  A->>R: task with general-purpose, the review model, mode sync and the prompt of the phase Review
  R->>R: reads task-review by its path, the log, the diffs and the plan block
  R->>F: writes the findings, with the number of findings as the last line
  R-->>A: its answer, prose
  A->>F: reads the file, never the answer
  alt the call failed, no file, or a file without its last line
    A->>H: stop: no commit, the report through add_comment, the issue ends blocked
  else a findings file
    A->>A: sorts each finding by the table of task-run: fixed, open or declined
    opt a finding to fix
      A->>A: round 1: the fixes
      A->>G: gate
      G-->>A: verdict
      opt the verdict is not GREEN
        A->>A: round 2: repairs the fix or takes it back
        A->>G: gate
        G-->>A: verdict
      end
    end
    A->>A: the log gets Review findings and the verdict line of the last gate run
    A->>A: task-run, Commit: task-N with code and log
    A->>H: push_to_pull_request_branch, then the end job reads the work branch
  end
```

The verdicts that are not `GREEN` are counted through the whole run, the gate before the phase Log included. The second one stops the run wherever it falls, so a run whose first gate needed a repair has no second round.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 18, rewritten against the pin: the dependency, instructions 1, 2, 4, 5 and 6, the criteria T18-AC-02 to T18-AC-05, Key Locations and Key Discoveries
- `.github/workflows/factory-implement.md` (modified) — `engine.model` names `claude-sonnet-5.5`; the `skills:` entry of `task-run` names the new commit, and an entry for `task-review` at the same commit follows it; the prompt of a task run has the value `Review model: claude-opus-5.5`; `safe-outputs.threat-detection.engine` keeps the detection on the alias `detection`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the same commit, so the repository keeps one pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-task/SKILL.md` (modified) — five phases; the path of the findings file as an input; the steps Log, Review and Commit in place of "Log and commit"; the gate also after a round of corrections, with one count of verdicts for the run; the new section "Reviewer"; "After a stop" names the reviewer that cannot be started and `add_comment` as the channel of the report; the staging rule names `.github/skills/task-review/`
- `.github/factory/README.md` (modified) — a task run reviews its change and lists the findings in its log; "Review findings" in the reading hint for a log; the evidence of a review without a findings file; the skills of the kit a run uses; the row of `factory-task` in "Parts"
- `.github/factory/labels.md` (modified) — "The chain of task runs": the review, the rule for a finding in one sentence, where the findings are read, and the two new stops
- `.github/factory/models.md` (modified) — the opening says which models a run uses; the pair of a task run in "Pairs"; where a task run takes the review model from, and what a named model does to the detection
- `docs/improvements.md` (modified) — the entry of Task 13.2 on the proposal of a blocked report is closed; one new entry, see Open Issues
- `docs/work/master/task-log/task-18-review-per-task.md` (new) — this log

### Files Read (Context Only)

- The handoff of the kit's session, given by the user as the argument of `/start-task`: the pin, what changed since `bcd71a1`, what `factory-task` and the workflow have to provide, and what the kit wants back
- `docs/work/master/plan.md` — the preamble and the block of Task 18; by search the lines of XC-12 to XC-15 and every line that names `subagent.started` or "plain implementation"
- `docs/work/master/task-log/task-17-end-step-survives-api-outage.md` in full, as the predecessor; of `task-15-probe-review-and-closing-run.md` the lines 1 to 132 and 294 to 359, and by search the lines on `sync` and on `general-purpose`; of `task-13.2-task-run-blocked-path.md` the lines 1 to 175 and 338 to 386, and its state at `07f0c0f` for the status and the coverage of a first wrap-up
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `c852292`: `unattended/task-review/SKILL.md` in full; `git diff bcd71a1 c852292 -- unattended/task-run/SKILL.md`; the section "Unattended skills" of `README.md`; of `docs/specs/unattended-skills.md` "Follow-ups outside the kit" and "Open points"; of `docs/work/unattended-skills/task-log/task-6-task-run-review-phase.md` the lines 163 to 257 and 455 to 506, with the stage skill of its trial
- `.github/skills/factory-task/SKILL.md`, `.github/workflows/factory-implement.md`, `.github/factory/README.md`, `.github/factory/models.md`, `.github/factory/results.md`, `.github/factory/casefile-cli.sh`, `.github/factory/compile.sh`, `.github/factory/gates.conf`; of `labels.md` the section on the chain; the head of `live-check.sh`; `docs/improvements.md` by search
- `git show 340c7ae:.github/workflows/factory-probe.md`, the prompt of the probe of Task 15, and the `engine` lines of its four variants and of the lock file at `340c7ae`
- `awf-config.schema.json` of gh-aw-firewall `v0.29.11`, the release asset, through a helper that fetched it: the first 39,051 of about 98,700 characters verbatim, with the properties of `apiProxy` up to `auth`
- After the implementation, for the proposal of the live check: `docs/specs/playground-third-slice.md`, the seed issues of its section "Validation"; `search-drawer.component.ts` with its template, `issue-result.component.html`, `src/app/project/utils/issue.ts`, and the list of spec files

### Key Decisions

Decided by the user:

- **The block of Task 18 is rewritten first,** as one amendment. The block asked for the check against the pin itself. The places: the prompt to a reviewer is `task-run`'s, with a list of files in place of a diff; five phases and the path of the findings file as a fourth input; a review without a findings file is a stop of `task-run`, and the stop of the caller is a reviewer that cannot be started; the staging rule; T18-AC-03 with the order of the rows and the row for a claim that does not hold; T18-AC-04 with the second round only after a verdict that is not green; the Key Discoveries; and instructions 5 and 6 with what the kit wants to see.
- **The checks outside the agent are not built in this task.** The handoff names two: a reviewer ran, and the last green verdict is later than the last change. The live check reads both from the session of a run; a script for them is an entry of the improvements register. Rejected for this task: a check in `transition_end`, which needs the artifact of the agent job, tests, and a change of the rule that the outcome is read from the work branch alone.
- **The live check stages one run without a findings file,** before the chain. In the CLI mode every reviewer that completed wrote its file, so without a staging T18-AC-05 rests on the wording and on the kit's trial.
- **Wrap-up and commit before the live check,** asked for together after the report of the implementation.

Made while writing the amendment:

- **T18-AC-05 names both stops:** a review that left no findings file, and a reviewer that could not be started. Only the second can be staged without a change to the skill.
- **Instruction 5 names what the staging has to be, not how,** as the block of Task 13.2 did: "a run whose review leaves no findings file, for a cause outside the task".
- **Instruction 6 lists the four points of the kit and its two special cases,** so that a later session can write the record from the block alone.
- **A Key Discovery on the mode `sync` of the `task` tool,** from the log of Task 15, because the stage skill names it.

Made while building:

- **The path of the findings file is fixed in the stage skill:** `/tmp/gh-aw/agent/review-findings.md`. A run does one task, so one path is enough. Rejected: a value of the run in the prompt, which would put a path into the workflow source that only the skill uses.
- **The review model is a value of the prompt,** as the block says. A change of the reviewer then touches the workflow source alone, where the model of the agent stands as well.
- **The call names the mode `sync`.** The probe of Task 15 started its reviewers that way, and the call returns with the answer. In the kit's trial, in a harness whose helper answers later, one run read the findings file before the answer had arrived.
- **"A call that fails is a stop: do not repeat it, do not name another model, and do not review the change yourself."** The trial's stage skill has only "Start the reviewer once per run". The three prohibitions close the ways around a failed call that would leave a commit without the review T18-AC-01 asks for; a rule for a second try would need a count of its own.
- **No rule that only the reviewer writes the findings file,** and none on which files under `.github/` a log lists. The kit says "take no finding from the answer of the reviewer", and the runs of the second slice left the installed files out by the present staging rule. The live check measures the wording of the kit, as the user decided for the section "Gate" in Task 13.2.
- **The section "Gate" follows the stage skill of the kit's trial:** the place of the gate, where the cause of a verdict that is not green is fixed, and "wherever in the run it falls". The steps for reading a failed check are unchanged.
- **The threat detection keeps its alias.** With `engine.model` set, the compiler gives the detection job the same model: `COPILOT_MODEL: claude-sonnet-5.5` in place of the alias `detection`. Nobody decided that, and it would change the single-task run as well. `safe-outputs.threat-detection.engine` with `model: detection` restores the alias. What is lost: the lock file no longer has `GH_AW_MODEL_FALLBACK` for the detection, and the repository variables of gh-aw no longer override either model. Rejected: the detection on `claude-sonnet-5.5`, which the user can still choose by removing the three lines.
- **`factory-plan` names no model.** The block names `factory-implement` only; a plan run keeps `auto`.
- **`README.md` and `labels.md` no longer say "a test first".** The phase Implement at the pin states no order between test and code.
- **`labels.md` states the rule for a finding in one sentence and names the table of `task-run` as its place.** Rejected: a copy of the table, which would be a second place to keep in step with the kit.
- **`models.md` says that the pair has not run with a named model of the agent.** The probe of Task 15 ran with `auto`.
- **The entry of Task 13.2 in the improvements register is closed without a rule in `factory-task`.** Complete blocks and the fence are rules of `## Blocked path` at the pin. The new entry has the source "user decision during the briefing".
- **No committed test.** The change is text for an agent, a pin and two settings of the workflow; the live check is its test, as in Task 13.2.

On the proposal of the live check, after the report:

- **The first proposal does not force the defect, and the session said so when the user asked how it would.** An issue that keeps silent about edge cases is a bet on the implementer. The levers, from weak to strong: keep silent; name a technique in the issue that makes the omission likely, without ordering the defect; prescribe the defective code, after which the fix looks like a deviation from the plan block and the finding is more likely listed as open; take the agent out with a prepared findings file, which no longer tests the reviewer. The session recommends the second. The user has not decided.

### Review Focus

- **Behavior claims:**
  - Every run of both workflows installs its skills and the CLI from the kit commit `c852292…`; `factory-implement` installs `task-review` next to `task-run`.
  - The agent of a run of `factory-implement` runs on `claude-sonnet-5.5`, the prompt of a task run names `claude-opus-5.5` as the review model, and the threat detection runs on the alias `detection` as before.
  - `factory-task` has the run follow `task-run` through Brief, Implement, Log, Review and Commit with the findings file `/tmp/gh-aw/agent/review-findings.md`, start the reviewer once with the `task` tool, run the gate after a round of corrections, and stop at the second verdict of the run that is not `GREEN` or at a reviewer call that fails.
- **Plan deviations:**
  - The block as approved before this session → rewritten in the places listed under Key Decisions → the kit differs at the pin, and the block asked for the check; user.
  - Instruction 3, "`engine.model` of `factory-implement` names `claude-sonnet-5.5`" → also `safe-outputs.threat-detection.engine` with `model: detection` → the compiler gives a named model to the detection as well; session.
  - Instruction 4 → `README.md` also names the evidence of a review without a findings file and that the blocks of a proposal are complete and fenced; `README.md` and `labels.md` drop "a test first" → both statements were overtaken by the pin.
  - Instructions 5 and 6 → not run yet → a label starts a workflow only from the default branch, so both follow commit and push.
  - Size: the briefing named 10 files → 10, and 11 with this log.
- **Assumptions / choices:**
  - The price entry `providers.github-copilot.models.claude-sonnet-5.5` that the compiler now writes into the config of the API proxy restricts no model. The schema of the firewall describes `apiProxy.providers` as "Explicit per-provider model pricing overrides" and has `allowedModels` and `disallowedModels` for a restriction; the lock file sets neither. The schema was read in part only.
  - A reviewer on `claude-opus-5.5` starts in a run whose agent model is named. Run so far with `auto` only.
  - A reviewer that starts after the switch to the work branch reads `.github/skills/task-review/SKILL.md`. The file is untracked and stays; no run has shown it.
  - The `task` tool of a run has the mode `sync`. Task 15 read it from Copilot CLI `1.0.103`, the version both lock files still pin.
  - A model named for the detection as the alias `detection` resolves as the compiled default did. Read from the lock file; not seen in a run.
- **Scope notes:**
  - The single-task run is touched in two settings: the model of its agent is named, with the model `auto` resolved to so far, and the detection has an `engine` of its own. Its prompt section and its skill are unchanged.
  - `factory-plan` changes by its pin only; `plan-run` and the CLI are the same blobs at both pins, by the handoff.
  - No script and no test changed.
  - `docs/work/master/plan.md` changes inside the block of Task 18 only.
  - Outside the repository: `casefile-cli.sh` fetched the pinned commit from `github.com` twice, and a helper fetched one release asset of gh-aw-firewall. Nothing on GitHub changed.
- **Read next:**
  - `.github/skills/factory-task/SKILL.md`, the sections "Reviewer" and "Gate" — against step 4 of `## Phases` and `## Sorting the findings` of `task-run` at the pin: whether each step of the caller has one owner and the count of verdicts has no gap.
  - `.github/workflows/factory-implement.lock.yml`, the job `detection` — `COPILOT_MODEL: detection` and the missing `GH_AW_MODEL_FALLBACK` are the whole evidence for the detection setting.
  - `docs/work/master/plan.md`, T18-AC-03 to T18-AC-05 — against the table and the rounds of `task-run`: the criteria are what the live check is read against.

### Test Evidence

All commands ran on 2026-12-13 in the session sandbox, on the final state unless a line says otherwise.

- `./.github/factory/compile.sh`, after the last edit of a workflow source → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compilation and for the validation. The sandbox refused the compiler two connections to `api.github.com`, as in the tasks before.
- `git diff -U0` of `factory-plan.lock.yml` → the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS` with `@c852292…` in place of `@bcd71a1…`; its `body_hash` is unchanged.
- `git diff -U0` of `factory-implement.lock.yml` → the two header lines with a new `frontmatter_hash`, a new `body_hash` and `"agent_model":"claude-sonnet-5.5"`; `GH_AW_INFO_MODEL` and `COPILOT_MODEL` of the agent as `claude-sonnet-5.5` in place of the expression that ends in `'auto'`; a new `GH_AW_INFO_MODEL_COSTS`; `GH_AW_INFO_SKILLS` with four entries; a new step "Install frontmatter skill: lutzleonhardt/casefile/unattended/task-review/SKILL.md" with the install index 4; `GH_AW_ENGINE_MODEL` as a literal in four places; `COPILOT_MODEL: detection` in the job `detection`, without the line `GH_AW_MODEL_FALLBACK`; and the price entry for `claude-sonnet-5.5` under `apiProxy.providers` in both firewall configs.
- `grep -c 'c8522929037859ad8fa0eaf0743b3a78eb5e6172'` → 4 lines in `factory-implement.lock.yml`, 3 in `factory-plan.lock.yml`; `grep -c 'bcd71a1'` over both sources and both lock files → 0. `grep -c 'allowedModels\|disallowedModels'` in `factory-implement.lock.yml` → 0.
- The `sed` expression of `casefile-cli.sh` on each workflow source → one line, `c8522929037859ad8fa0eaf0743b3a78eb5e6172`.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-implement.md` → `casefile CLI of kit commit c8522929037859ad8fa0eaf0743b3a78eb5e6172`; the same call with `factory-plan.md` → the same line. `git hash-object` of both installed files → `4944632125a9c31a4f7bad622fcd06c882f754f8`, which is `git rev-parse c852292…:casefile` in the local clone of the kit. The command had `github.com` allowed. The scratch directory lay under `$TMPDIR` and is removed.
- In the local clone of the kit, `git rev-parse origin/unattended-skills` → `c8522929037859ad8fa0eaf0743b3a78eb5e6172`.
- `node --test .github/factory/*.test.mjs` → `tests 139`, `pass 139`, `fail 0`, as before the task.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes, both gone:

- A compile of `factory-implement.md` without `safe-outputs.threat-detection.engine` → `COPILOT_MODEL: claude-sonnet-5.5` in the job `detection`; with it → `COPILOT_MODEL: detection`. Apart from the header lines, that line is the whole difference between the two lock files. The setting stayed, with a comment in the workflow source; the copies of the source and of the lock file under `$TMPDIR` are removed.
- A fetch of the pinned commit into an empty repository under `$TMPDIR` was refused by the permission layer of the session before it ran. `casefile-cli.sh` made the same fetch later.

Not tested: everything on GitHub. That covers the install of `task-review`, a task run on the five phases, a reviewer that starts after the switch to the work branch and on a model other than a named model of the agent, the findings in a committed log, a round of corrections with its gate, a stop at the start of the reviewer, the detection on its alias, the cost of a run with a review against the limits, and a single-task run on this workflow.

### Acceptance Coverage

- **T18-AC-01** — skipped: seen only in a run on GitHub. The live check follows commit and push, as in Tasks 10 to 13.2. The stage skill starts the reviewer in the phase Review, between Log and Commit, with the review model of the prompt; the workflow names `claude-sonnet-5.5` for the agent and `claude-opus-5.5` for the reviewer.
- **T18-AC-02** — skipped: as above. The section `### Review findings` and its entries are `task-run`'s at the pin; the stage skill adds nothing to them.
- **T18-AC-03** — skipped: as above. The table is `task-run`'s; the criterion repeats its rows in their order.
- **T18-AC-04** — skipped: as above. `task-run` limits the rounds, and the stage skill counts the verdicts that are not `GREEN` through the whole run and starts the reviewer once.
- **T18-AC-05** — skipped: as above. `task-run` stops on a review without a findings file, the stage skill on a reviewer call that fails; the end job reads the missing commit as blocked, which its tests cover since Task 11.
- **XC-12** (contribution) — the gate runs before the phase Log and again after a round of corrections, and `task-run` changes no file but the log after the last verification. That the last green verdict of a run is later than its last change: live pending, read from the session.
- **XC-13** (contribution) — the section "Single-task run" of the prompt and the skill `factory-implement` are unchanged, and neither starts a reviewer. Two settings of the workflow reach that run, see Scope notes. A single-task run on this workflow: live pending.
- **XC-14** (contribution) — both workflow sources and both lock files name the commit `c852292…`, and `casefile-cli.sh` installs the CLI of that commit from either source. The install in a run: live pending.
- **XC-15** (contribution) — the rows of `results.md` follow the live check.

### Open Issues

- The live check and the record for the kit are open, instructions 5 and 6 of the block (→ Task 18, after commit, push and the user's go-ahead)
- The proposal for the live check is not approved: the text of the issue, how far it steers the implementer towards the defect, and the staged stop (→ Task 18, before the first GitHub-side step)
- Whether a reviewer on `claude-opus-5.5` starts in a run whose agent model is named, and after the switch to the work branch (→ Task 18, the live check)
- The sample of usage figures in `labels.md`, `copilot · auto (Claude Sonnet 5.5) · …`, may read differently once the model is named (→ Task 18, the live check)
- The limits stay at 20 minutes, 100 turns and 300 credits; the live check records what a run with a review takes (→ Task 18, the live check)
- Promoted: nothing outside the agent checks that a task run was reviewed, or that its last green verdict is later than its last change (→ improvements register)

### Context for Next Task

The interface:

- `factory-task`: step 3 names the findings file `/tmp/gh-aw/agent/review-findings.md` as an input of `task-run`; steps 5, 6 and 7 are Log, Review and Commit; the section "Reviewer" starts the reviewer with `task`, the agent type `general-purpose`, the review model of the prompt, the mode `sync`, and the prompt the phase Review of `task-run` describes.
- The prompt of a task run has the line `Review model`, in `factory-implement.md` under "The values of this run". `engine.model` there is the model of the agent.
- The pin of the kit is `c8522929037859ad8fa0eaf0743b3a78eb5e6172` in three `skills:` entries: `task-run` and `task-review` in `factory-implement.md`, `plan-run` in `factory-plan.md`.
- A task log from this pin on has `### Review findings` between `### Result` and `### Files Modified`. Match an entry by `- **F<n>** (<state>)` and a blocked report by a heading that starts with `### Blocked`.

The proposal for the live check, not approved:

- **The issue:** "Highlight the search term in the search results", with two parts. A function in `IssueUtil` splits a text into matching and other parts for a search term, by the rule of `IssueUtil.searchString` (case-insensitive, whitespace around the term ignored), with unit tests. `issue-result` shows the title of a search result with the matching parts highlighted; "Recent Issues" stays as it is.
- **The steering, as recommended:** one more sentence in the text of the issue, "Render the highlighted title through `[innerHTML]`, with `<mark>` around each matching part, and find the matches with a regular expression built from the search term." It names a technique and no defect. A plain implementation leaves out the escaping of the term, so that `(` in the search field throws, or the escaping of the title. The fix goes against no instruction, so the table sorts the finding as to fix. After the plan run, read the block of that task: where it does not carry the technique, add it with a commit on the work branch that has a neutral subject, as Task 13.2 did.
- **The staged stop:** a temporary commit on `master` that sets `Review model` to `gpt-6.1-sol`, compiled, then `factory:implement`. In Task 15 the `task` call with `general-purpose` on that model failed after 0.3 seconds with HTTP 400 in the CLI mode. The run of Task 1 ends without a commit, with `factory-status:blocked`. Then the revert, and `factory:implement` again for the chain.
- **What the task with the defect can show:** the implementer avoids the defect, and the log holds `none` or other findings; the reviewer misses it, and the commit lands with it; the finding is fixed, with a second gate run; or the fix counts as a deviation from the plan block and the finding is open. Only the third meets the seed issue of the spec. No run is repeated to reach it: the result is recorded as it falls, and a run with a prepared findings file is the user's decision.
- **Estimated cost:** a plan run, a stopped run and two runs with a review, about 200 to 300 AI credits together.

For the live check:

- **Push first.** `master` is four commits ahead of `origin/master` before the commit of this task, and a label starts the workflows of the default branch.
- **What to read in the artifact `agent` of a run:** in `agent-session.jsonl` the call of `task` with its `model` and its prompt, the events `subagent.started` and `subagent.completed`, the read of the findings file, every gate run and every change of a file with their order; `agent_usage.json` for the credits; `aw-prompts/prompt.txt` for the prompt. Several calls of one turn start in the same second.
- **A job log of `transition_start` or `transition_end`** may hold the line `read repeated in <n> s after HTTP <status>`; the plan asks a live check to note it.
- **The first run also shows Task 17's changes on GitHub:** the step `Mark a failed end step` and the plan read in its new order of arguments.

Gotchas:

- A temporary commit that changes the prompt of `factory-implement.md` changes the `body_hash` in the header of the lock file: compile, and commit both files.
- `compile.sh` tries to reach `api.github.com`; inside the session sandbox that is refused and the compile still succeeds. `casefile-cli.sh` needs `github.com`. `gh` has no login inside the sandbox, so every GitHub-side step runs outside it.
- A model that `engine.model` names is also the model of the detection, unless `safe-outputs.threat-detection.engine` names another.
- The findings file is in no artifact of a run. Its text is in the session, as the result of the call that read it.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    | 20 +++++-----
 .github/factory/labels.md                    | 10 +++--
 .github/factory/models.md                    | 10 +++--
 .github/skills/factory-task/SKILL.md         | 40 +++++++++++++-------
 .github/workflows/factory-implement.lock.yml | 45 +++++++++++++++-------
 .github/workflows/factory-implement.md       | 26 +++++++++----
 .github/workflows/factory-plan.lock.yml      |  8 ++--
 .github/workflows/factory-plan.md            |  2 +-
 docs/improvements.md                         |  3 +-
 docs/work/master/plan.md                     | 56 +++++++++++++++++-----------
 10 files changed, 142 insertions(+), 78 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/factory/models.md
 M .github/skills/factory-task/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-18-review-per-task.md
```

HEAD is `6a9822c`, four commits ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 85e27ed1-91ab-4588-98af-bced04cf9a32 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/85e27ed1-91ab-4588-98af-bced04cf9a32.jsonl
