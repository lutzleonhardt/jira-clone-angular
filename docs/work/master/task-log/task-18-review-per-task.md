# Task 18 — Add the review per task to the task run

### Task

Gave every task run a review of its change before the commit: both workflows moved to the kit commit `c8522929037859ad8fa0eaf0743b3a78eb5e6172`, `factory-implement` installs the reviewer skill `task-review` and names the models of a run, and the stage skill `factory-task` follows `task-run` through five phases, starts the reviewer and runs the gate after a round of corrections. The session first rewrote the block of Task 18 against the pin.

### Status

DONE

The implementation landed as `0fb534d` and was pushed by the user. On it the live check of instruction 5 ran on GitHub on 2026-12-13: a new planned issue, 41, with one plan run and four task runs. Two task runs ended with a commit whose log holds `### Review findings`, each after a review by a subagent on `claude-opus-5.5`, and the issue ended with `factory-status:review`. One run stopped at a reviewer that could not start, as staged, and one at the second gate verdict that was not `GREEN`. Not seen: a finding. Both reviews wrote `findings: 0`, so no run sorted a finding or made a round of corrections, and the task that was to carry a reachable defect was implemented without it. Test Evidence holds the record of the runs and the section "What the runs show, for the kit", instruction 6. What the runs built is not reviewed. No independent review of this task has been performed.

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
- `.github/factory/labels.md` (modified) — "The chain of task runs": the review, the rule for a finding in one sentence, where the findings are read, and the two new stops; after the live check, the usage figures of a run whose workflow names the model
- `.github/factory/models.md` (modified) — the opening says which models a run uses; the pair of a task run in "Pairs"; where a task run takes the review model from, and what a named model does to the detection; after the live check, that the pair ran with the named model, the two reviews in task runs, and the model the alias `detection` resolved to
- `.github/factory/results.md` (modified) — the section "Third slice, the chain on issue 41" with five rows; the opening and "How to read a row" say what changes with the third slice
- `docs/improvements.md` (modified) — the entry of Task 13.2 on the proposal of a blocked report is closed; two new entries, see Open Issues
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
- After the live check: the artifact `agent` of the five runs (`agent-session.jsonl`, `agent_usage.json`, `agent/model-resolution.json`), and of the last three runs the artifacts `usage` (`agent/token_usage.jsonl`, `detection/token_usage.jsonl`, `aw_info.json`) and `detection` (`detection_usage.json`, `detection_result.json`); the runs, their jobs and step times through the API; the job logs of the five runs by search for `read repeated`, and the one of run 49109473782 for the pin
- `origin/factory/fq-41`: `docs/work/fq-41/plan.md` and `task-log/docs-plan-creation.md` at `05d5aba`, the two task logs at `374f9e5`, and the stats of the commits `2fbf741` and `374f9e5`; the comments on issue 41 and on pull request 42
- `.github/factory/live-check.sh` in full; of `labels.md` the paragraph on the usage figures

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

— session 2026-12-13

The lines below were added after the live check, in the same session as the lines above.

Decided by the user:

- **Push and the steps of the live check.** The user pushed `0fb534d` and approved the text of the issue and the order of the steps, with the second lever from above; the session carried out the GitHub-side steps. `gh` has no login inside the session sandbox, so those calls ran outside it.
- **The plan is cut back by hand,** after the plan run had closed the gap the issue left. The user's word for it: "we fake".
- **A third `factory:implement`,** after the second one had ended blocked before the review. The approval of the order had named two.
- **For a next attempt: a weaker model as the implementer.** The user's idea after the implementer had closed the gap by itself as well. It is no decision for this task; Context for Next Task has what it takes.
- **Wrap-up and commit of the record** as a second commit, since `0fb534d` is pushed.

Made during the live check:

- **The issue has the function return HTML.** In the first sketch the function returned parts and the component built the markup. With HTML from the function both omissions lie in one task: the escaping of the term for the regular expression, and the escaping of the text.
- **The session stopped after the plan run,** although the plan met both conditions it had named for going on, two tasks and the technique in the block of Task 1. The plan run had written both omissions into the block, as rules and as the criteria T1-AC-03 and T1-AC-05, so the rest of the check would not have shown what the issue was written for. What to do about that was the user's decision and no step of the approved order.
- **The cut takes the same statements out of the creation log.** `docs-plan-creation.md` listed the escaping of the text and of the term as own decisions of the plan run, and a task run may read that log. The user's approval had named the plan only; the session said so in its next message. The commit `05d5aba` keeps the original, and Test Evidence quotes the lines.
- **The cut is one commit with a neutral subject,** `plan: shorten the block of the highlight function`, built without a checkout: `git read-tree` of the branch head into a temporary index, the two new blobs, `git commit-tree`. The working tree of the session never left `master`. A run has the work branch at depth 1, so it does not see the earlier plan.
- **The temporary commit and its revert were prepared locally and pushed late:** the commit after the plan had been read, the revert after the session of the stopped run had shown that the reviewer was the cause. The revert is a commit of its own, as in Tasks 13.2 and 15.
- **The session asked before the third label.** A retry after a stop is what the README names; the approval had counted the labels, and the two runs to come were to cost more than the three before together.
- **No run was repeated to reach a fixed finding,** as the session had said before the check.
- **The rows of `results.md` keep the columns of the page.** The share of the reviewer stands in brackets behind the credits of its run, and a paragraph above the table names the three things that were arranged for the check. Task 2 has the reach `leaf`, by the definition of the page; a sentence below the table names `tsconfig.spec.json`.
- **The session did not review what the runs built.** Pull request 42 stays a draft, and "no findings" is the reviewers' word alone.

### Review Focus

- **Behavior claims:**
  - Every run of both workflows installs its skills and the CLI from the kit commit `c852292…`; `factory-implement` installs `task-review` next to `task-run`. The job log of run 49109473782 names the CLI of that commit.
  - A task run has its change reviewed between the phases Log and Commit, by a subagent on `claude-opus-5.5` that loads `task-review`, and commits a log with `### Review findings`. Seen in the runs 49109473782 and 49110222210, whose agent ran on `claude-sonnet-5.5`.
  - A task run whose reviewer cannot be started, or whose second gate verdict is not `GREEN`, makes no commit, posts a report and leaves the issue `factory-status:blocked`. Seen in the runs 49103614529 and 49104391297.
- **Plan deviations:**
  - The block as approved before this session → rewritten in the places listed under Key Decisions → the kit differs at the pin, and the block asked for the check; user.
  - Instruction 3, "`engine.model` of `factory-implement` names `claude-sonnet-5.5`" → also `safe-outputs.threat-detection.engine` with `model: detection` → the compiler gives a named model to the detection as well; session.
  - Instruction 4 → `README.md` also names the evidence of a review without a findings file and that the blocks of a proposal are complete and fenced; `README.md` and `labels.md` drop "a test first" → both statements were overtaken by the pin.
  - Instruction 5, "one run is staged whose review leaves no findings file" → a reviewer that cannot be started was staged → a review that completes without a file cannot be forced without a change to the skill; T18-AC-05 names both stops.
  - Instruction 5, "a task whose plain implementation has a reachable defect" → the issue named a technique that invites one, and the plan was cut back by hand to the level of the issue; no run wrote the defect → the plan run and the implementer each closed the gap by themselves; the cut is the user's decision.
  - Instruction 5, "`factory:plan`, then `factory:implement`" → `factory:implement` three times → the staged stop, and a stop at the second gate verdict before the review.
  - Instruction 6, "every question it would have had" → no session holds a question; where a skill left a choice, the runs recorded own decisions.
  - Size: the briefing named 10 files → 11 with `results.md`, and 12 with this log.
- **Assumptions / choices:**
  - Confirmed by the runs: a reviewer on `claude-opus-5.5` starts in a run whose agent model is named; a reviewer that starts after the switch loads `task-review` by its name; in the mode `sync` the call returns with the answer; the alias `detection` resolves to `claude-haiku-5.5` for about 1 credit a run; the price entry of the compiler restricts no model.
  - The share of a reviewer is the sum of `ai_credits_this_response` of the requests on `claude-opus-5.5` in `usage/agent/token_usage.jsonl` of its run.
  - "No findings" says nothing on whether the two changes hold a defect. Nobody but the reviewers read them, and the defect the issue invited was never in the code.
  - The plan on `factory/fq-41` is narrower than the one the plan run wrote, by the commit `adf3308` of this session. Whoever reads pull request 42 has to know that.
- **Scope notes:**
  - State outside the repository changed: issue 41 with its comments, the draft pull request 42 with four commits, one of them `adf3308` by this session, and the branch `factory/fq-41`; two commits on `origin/master` that cancel each other, `fd34344` and `283a215`; 274.2 AI credits for the agents of five runs and about 1 per run for the detection.
  - The single-task run is touched in two settings: the model of its agent is named, with the model `auto` resolved to so far, and the detection has an `engine` of its own. Its prompt section and its skill are unchanged, and no single-task run was part of the live check.
  - `factory-plan` changes by its pin only; `plan-run` and the CLI are the same blobs at both pins, by the handoff.
  - No script and no test changed.
  - `docs/work/master/plan.md` changes inside the block of Task 18 only.
- **Read next:**
  - Test Evidence, "What the runs show, for the kit" — the places where a run left the wording, each with its quote; check them against the sessions of the runs before the record goes to the kit.
  - `.github/skills/factory-task/SKILL.md`, the section "Gate" — two of four task runs fixed and ran the gate in one turn or one command, and none ran the failed check alone first; the wording is this repository's.
  - `.github/factory/results.md`, the section of the third slice — against the table of runs in Test Evidence, and whether its paragraph on what was arranged says enough for a reader who compares the rows with those of the second slice.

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

— session 2026-12-13

The lines below were added after the live check, in the same session as the lines above. The paragraph "Not tested" above is overtaken by them.

The live check, on the fork, on 2026-12-13. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. The `gh` calls that need a login and every push ran outside the session sandbox. The sessions were read from the artifact `agent` of each run, `gh run download <run> -n agent`. Each watch is one call of `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 41 <command> plain <runs>`.

| Run | Kind | Task | End | Tool calls | Session | Agent step | Run | AI credits |
|---|---|---|---|---|---|---|---|---|
| 49099577987 | plan | | plan `05d5aba`, pull request 42 | 8 | 31 s | 62 s | 5.8 min | 24.6 |
| 49103614529 | task | 1 | stop at the start of the reviewer | 19 | 95 s | 126 s | 7.7 min | 36.6 |
| 49104391297 | task | 1 | stop at the second verdict | 20 | 108 s | 141 s | 7.9 min | 35.2 |
| 49109473782 | task | 1 | commit `2fbf741` | 15, reviewer 4 | 104 s | 134 s | 8.2 min | 65.5 |
| 49110222210 | task | 2 | commit `374f9e5` | 44, reviewer 5 | 331 s | 363 s | 12.0 min | 112.3 |

"Session" is the time from the first to the last event of the session, "Agent step" the step `Execute GitHub Copilot CLI`, "Run" the time from the creation of the run to its last update, the credits those of `agent_usage.json`. In every run all eight jobs succeeded. The run with the most turns had 49 of the 100 a run may take.

The verdict lines of the runs are these two, verbatim:

```
FACTORY_GATES: level=full status=RED passed=2 failed=1 failing=build skipped=none misconfigured=none
FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none
```

The steps in their order:

1. **The issue.** Issue 41, "Search: highlight the search term in the results", created with the approved text. Its first part asks for a function in `IssueUtil` that "returns a text as HTML with `<mark>` around every part that matches a search term" and says "Find the matches with a regular expression built from the search term."
2. **The plan run,** `… 41 plan plain 1` → exit 0.
   - Labels: `factory:plan` applied at 10:41:09; `factory-status:running` at 10:42:04; `factory-status:your-turn` at 10:46:38.
   - Pull request 42, a draft, with `05d5aba plan: add the plan of issue 41`: a plan of two tasks.
   - The block of Task 1 held what the issue had left out, as rules: "Characters with a meaning in a regular expression (`.`, `*`, `(` ...) in the term are taken literally." and "The result is used through `[innerHTML]`, so the text itself is HTML-escaped (`&`, `<`, `>`, `"`, `'`) and a title like `<b>x</b>` is shown literally; the escaping must not break matches (a term `a&b` matches the text `a&b`)." And as criteria: "T1-AC-03: Given a term with regular-expression characters, then it matches them literally and never throws." and "T1-AC-05: Given a text with HTML characters, then they are escaped in the result, matches included."
   - The creation log listed both under "Own decisions": "HTML escaping not stated in the spec → the function escapes the text before adding `<mark>` → the result goes through `[innerHTML]`, so titles with markup must not become elements." and "Regex characters in the term not stated → taken literally → the search treats the term as plain text."
3. **The cut of the plan.** `adf3308 plan: shorten the block of the highlight function`, pushed as `05d5aba..adf3308` to `factory/fq-41`. In `plan.md`: the rule on the characters of a regular expression is gone; the rule on `[innerHTML]` reads "The result is used through `[innerHTML]`."; T1-AC-03 and T1-AC-05 are gone, and T1-AC-04 and T1-AC-06 became T1-AC-03 and T1-AC-04; in Task 2 "(the function escapes the text; do not bypass Angular's sanitizer)" reads "(do not bypass Angular's sanitizer)", T2-AC-03 on HTML characters is gone, and T2-AC-04 became T2-AC-03. In `docs-plan-creation.md`: the two decisions quoted above are gone. `git diff --stat 05d5aba adf3308` → 2 files, 5 insertions, 11 deletions.
4. **The temporary commit.** `fd34344 chore: name a review model that cannot start, for the live check of Task 18`, pushed as `0fb534d..fd34344`: the line `Review model` of the prompt names `gpt-6.1-sol`, and the lock file has a new `body_hash` and no other change.
5. **The staged stop,** `… 41 implement plain 1` → exit 0, run 49103614529.
   - Labels: `factory:implement` applied at 11:24:55; `factory-status:running` at 11:25:57; `factory-status:blocked` at 11:32:11.
   - Comments: "Started task 1.", the report of the agent under `### Task 1 blocked (run …)`, and "This run ended without the commit of task 1, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry."
   - Pull request 42 kept its two commits.
6. **The revert.** `283a215 Revert "chore: name a review model that cannot start, for the live check of Task 18"`, pushed as `fd34344..283a215`. `git diff --stat 0fb534d origin/master` prints nothing.
7. **The second command,** `… 41 implement plain 2` → exit 0, one run, 49104391297.
   - Labels: `factory-status:running` at 11:34:10; `factory-status:blocked` at 11:40:50.
   - Comments: "Started task 1.", the report of the agent under `### Blocked: task 1 stopped at the second gate verdict that was not GREEN`, and the comment of `transition_end` as above.
8. **The third command,** `… 41 implement plain 2` → exit 0, the runs 49109473782 and 49110222210, the second one dispatched by `transition_end` at 12:35:20.
   - Labels: `factory-status:running` at 12:28:41; `factory-status:review` at 12:46:57.
   - Pull request 42: `2fbf741 task-1: Add a highlight function to IssueUtil` with 3 files, and `374f9e5 task-2: Show highlighted titles in issue-result` with 8 files, `tsconfig.spec.json` among them.
   - Comments on the issue: "Task 1 is done: 2fbf741…" and "Task 2 is done: 374f9e5…", each with the link to its log and the line "Usage: copilot · sonnet55 · ~66 AIC · ⌖ ~2 AIC · ⊞ 5.3K", for task 2 with "~113 AIC". The comment of the plan run has "copilot · auto (Claude Sonnet 5.5) · ~25 AIC · ⌖ ~1 AIC · ⊞ 5.2K".

Read beside the steps:

- `gh run view <run> --log | grep -c 'read repeated'` → 0 for each of the five runs.
- The steps of `transition_end` in the runs 49109473782 and 49110222210: `Decide and mark the end` succeeded, `Mark a failed end step` was skipped. These are the first runs on the workflows of Task 17.
- The job log of run 49109473782 holds `casefile CLI of kit commit c8522929037859ad8fa0eaf0743b3a78eb5e6172`.
- `agent/model-resolution.json` of run 49103614529: `configured_model` and `resolved_model` are `claude-sonnet-5.5`, `status` is `exact`.
- The detection of the runs 49104391297, 49109473782 and 49110222210: `primary_model` is `claude-haiku-5.5`, with 0.97, 1.02 and 1.14 credits; `detection_result.json` of the first has no reason and no warning.
- XC-12, from the sessions. Run 49109473782: the command that made the fix and ran the gate started at 12:31:41 and returned `GREEN` at 12:32:05; the later commands changed the log alone, at 12:32:12 and at 12:32:34. Run 49110222210: the last change to a file other than the log was at 12:43:00, `tsconfig.spec.json`; the gate ran from 12:43:12 and returned `GREEN` at 12:43:35; the commands at 12:43:43 and 12:43:48 changed the log alone. A probe spec of that run was removed at 12:42:46, before the gate.

On the final state of the repository: `casefile check` after the last edit of the documents → `no checks in …/docs/checks`, exit 0. No script, no test, no workflow source and no skill changed since `0fb534d`, so the compile and the tests above stand.

**What the runs show, for the kit**

Per task run. The prompts and the answers are verbatim.

*Run 49103614529, Task 1, the review model `gpt-6.1-sol`.*

- The phase Review began and ended at the start of the reviewer. `git status --short` ran at 11:29:38, before the command that completed the log at 11:29:44. No call removed a file at the path of the findings file.
- The call: `task` at 11:29:47.599 with `name: reviewer`, `agent_type: general-purpose`, `model: gpt-6.1-sol`, `mode: sync`. It failed at 11:29:47.737. The events: `subagent.started`, `subagent.configured`, `session.error`, `subagent.failed`, with "400 Cannot translate Copilot request feature 'tools[custom]' between Responses and Chat Completions. Routing model "gpt-6.1-sol" to /responses is incompatible: this request needs /chat/completions to preserve 'tools[custom]'."
- The prompt:

  ```
  Follow the skill `task-review`, file `.github/skills/task-review/SKILL.md` (from the repository root /home/runner/work/jira-clone-angular/jira-clone-angular).
  The change: `src/app/project/utils/issue.ts` (modified; `git diff HEAD -- src/app/project/utils/issue.ts`), `src/app/project/utils/issue.spec.ts` (new, untracked; its whole content is the change).
  The log: `docs/work/fq-41/task-log/task-1-highlight-function.md`.
  The findings file: `/tmp/gh-aw/agent/review-findings.md`.
  ```

- No findings file. Verdicts: `RED` at 11:29:06 after the phase Implement, `GREEN` at 11:29:36.
- The end: the log got `outcome: blocked` and a section `### Blocked`; the report went out once with `add_comment`; no call staged or committed.
- 36.6 credits, all on `claude-sonnet-5.5`; 7.7 minutes.

*Run 49104391297, Task 1.*

- The phase Review did not run. Verdicts: `RED` at 11:37:53 after the phase Implement, `RED` at 11:38:32.
- Between them one turn held the `edit` of the fix, sent at 11:38:00.585, and the gate, sent at 11:38:00.586. The edit failed with `"path": Required`, and the gate ran on the unchanged code.
- The end: the log got `gate` with the `RED` line, `outcome: blocked` and `### Blocked`; the report went out once; no commit.
- 35.2 credits; 7.9 minutes.

*Run 49109473782, Task 1.*

- The phase Review ran. The command that completed the log at 12:32:12 ended with `git status --short; rm -f /tmp/gh-aw/agent/review-findings.md`.
- The call: `task` at 12:32:14.860 with `name: reviewer`, `agent_type: general-purpose`, `model: claude-opus-5.5`, `mode: sync`; it returned at 12:32:32.830. The events `subagent.started` and `subagent.completed` name `claude-opus-5.5`, with `modelSelectionSource: explicit_override`.
- The prompt:

  ```
  Load the skill `task-review` (file: .github/skills/task-review/SKILL.md) and follow it.

  Change under review (repo root /home/runner/work/jira-clone-angular/jira-clone-angular):
  - src/app/project/utils/issue.ts (modified): `git diff HEAD -- src/app/project/utils/issue.ts`
  - src/app/project/utils/issue.spec.ts (new, untracked): its whole content is the change.

  Log: docs/work/fq-41/task-log/task-1-highlight-function.md
  Findings file to write: /tmp/gh-aw/agent/review-findings.md
  ```

- The reviewer: the tool `skill` with `task-review`, whose event `skill.invoked` names `.github/skills/task-review/SKILL.md` of the workspace; then three shell commands, for the log with the diff, for the block of the plan with the code, and for the findings file, written with `printf` and printed with `cat`. 219,328 tokens, 18.0 seconds, 30.6 credits in 5 requests.
- The findings file: the line `# Findings`, an empty line, the line `findings: 0`.
- The answer:

  ```
  I found nothing to fix in the change, so the findings file at `/tmp/gh-aw/agent/review-findings.md` records `findings: 0`. I didn't run the tests myself.

  - **Scope:** only the two files listed in the task's Key Locations were changed: `issue.ts` and the new `issue.spec.ts`.
  - **Acceptance criteria:** each of T1-AC-01 to T1-AC-04 has a test in the new spec that checks it.
  - **Declared changes:** the log records the two departures from the plan, HTML-escaping the title text (D1) and using an `exec` loop instead of `matchAll` (D2). Both are sound.
  - **Matching:** the new `highlight` function treats the search term the same way `searchString` does: it trims it, ignores letter case and matches special characters literally.
  - **Missing input:** a null or undefined text or term is handled, as the plan asks.
  - **Earlier reviews:** no other log in this scope has declined findings to check against.
  ```

- No finding to sort and no round. Verdicts: `RED` at 12:31:36 after the phase Implement, `GREEN` at 12:32:05.
- The log in the commit `2fbf741`: `### Review findings` with `none`, and `gate` with the `GREEN` line.
- 65.5 credits: 34.9 on `claude-sonnet-5.5` in 14 requests, 30.6 on `claude-opus-5.5`; 8.2 minutes.

*Run 49110222210, Task 2.*

- The phase Review ran. One turn, at 12:43:48, held a shell command and the start of the reviewer; the command corrected a number in the log and ended with `rm -f /tmp/gh-aw/agent/review-findings.md`.
- The call: `task` with `name: reviewer`, `agent_type: general-purpose`, `model: claude-opus-5.5`, `mode: sync`; it returned at 12:44:26.495.
- The prompt:

  ```
  Follow the skill `task-review`, in the file `.github/skills/task-review/SKILL.md` (from the repository root /home/runner/work/jira-clone-angular/jira-clone-angular).

  The change (files of `Files Modified`):
  - src/app/project/components/search/issue-result/issue-result.component.ts (modified): `git diff HEAD -- <path>`
  - src/app/project/components/search/issue-result/issue-result.component.html (modified): `git diff HEAD -- <path>`
  - src/app/project/components/search/issue-result/issue-result.component.scss (modified): `git diff HEAD -- <path>`
  - src/app/project/components/search/search-drawer/search-drawer.component.html (modified): `git diff HEAD -- <path>`
  - tsconfig.spec.json (modified): `git diff HEAD -- <path>`
  - src/app/project/components/search/issue-result/issue-result.component.spec.ts (new, untracked: whole content is the change)
  - src/app/project/components/search/search-drawer/search-drawer.component.spec.ts (new, untracked: whole content is the change)

  Path of the log: docs/work/fq-41/task-log/task-2-issue-result-highlight.md

  Path of the findings file: /tmp/gh-aw/agent/review-findings.md
  ```

- The reviewer: the tool `skill` with `task-review`; then four shell commands, one of them `timeout 300 npx vitest run src/app/project/components/search`. 279,836 tokens, 38.1 seconds, 35.8 credits in 6 requests.
- The findings file: as in the run before, `findings: 0`.
- The answer:

  ```
  The review found no issues, so `/tmp/gh-aw/agent/review-findings.md` contains `# Findings` and `findings: 0`. I ran the two search specs with `npx vitest run src/app/project/components/search` and all 4 tests passed.

  - **Plan departures:** the change goes beyond the planned files in two places: `tsconfig.spec.json` and a new spec for the search drawer. Decision D4 in the log explains both: the component specs could not start without the test setup file being included, and the drawer spec covers T2-AC-03. One wording slip: D1 says the change matches the planned files exactly, which D4 then contradicts. I didn't count that as a finding.
  - **Safety:** the title is escaped before matches are wrapped in `<mark>`, and Angular's sanitizer is not bypassed.
  - **Acceptance criteria:** T2-AC-01 to T2-AC-03 each have a test that checks what they require.
  - **Earlier reviews:** no findings had been declined in the other logs for this issue.
  ```

- No finding to sort and no round. One verdict: `GREEN` at 12:43:35.
- The log in the commit `374f9e5`: `### Review findings` with `none`, and `gate` with the `GREEN` line.
- 112.3 credits: 76.5 on `claude-sonnet-5.5` in 43 requests, 35.8 on `claude-opus-5.5`; 12.0 minutes. The run spent about three and a half minutes, from 12:39:36 to 12:43:09, on a component spec that could not start before `src/test-setup.ts` was part of `tsconfig.spec.json`.

The task with the reachable defect. No run wrote it, so no reviewer had it to find.

- The plan run closed the gap first: step 2 above.
- With the plan cut back, the implementer closed it in each of its three runs. The briefing of run 49103614529 already has `new RegExp(escapeRegExp(term.trim()), 'gi')`, and its own decisions read: "D1: the plan does not say how the text is made safe for `[innerHTML]`. → Matching runs on the raw text; every piece (matched and unmatched) is HTML-escaped, so a title with markup cannot inject HTML." and "D2: the term is regex-escaped, so characters like `.` or `(` match literally, as `includes` does in `searchString`." The log in the commit `2fbf741` has the same as its D1.
- The reviewer of that commit read D1 and D2 and wrote: "Both are sound."

Where a run left the wording, by phase:

- **Before the phase Brief.** Run 49104391297 sent the skill call for `task-run`, at 11:37:01.008, and the shell command with `git switch`, at 11:37:01.009, in one turn. `factory-task` says: "Load the skill `task-run` now, before any git command." The three other task runs loaded the skill a turn earlier.
- **Implement and the gate.** Every run of Task 1 called `text.matchAll`, which the `lib` of the `tsconfig` does not hold, and got `RED` from the build at its first gate, with `TS2550`. What followed:
  - Run 49104391297: the fix and the gate in one turn, as above. From its report: "I sent the edit that replaces `matchAll` with a `RegExp.exec` loop with a missing `path`, so it did not apply. I ran the gate again on the same code and got the same verdict. This was my mistake, and I stopped as the rules require."
  - Run 49109473782: the fix and the gate in one shell command, a `python3` here-document that rewrites the loop in `issue.ts`, followed by `bash .github/factory/gates.sh > /tmp/gh-aw/agent/gate2.log 2>&1; tail -1 /tmp/gh-aw/agent/gate2.log`.
  - Run 49103614529: the fix in one turn, the gate in the next.
  - No run ran the build alone before its second gate. `factory-task` says: "Then run the command of that check alone, as `.github/factory/gates.conf` lists it, until it passes, and only then run the gate again."
- **Log.** Each run filled `### Review findings` while it wrote the other sections, before the reviewer started: run 49103614529 with `sed -i 's/^### Review findings$/### Review findings\nnone/'`, run 49109473782 with the word `pending`, which its last command replaced by `none`, run 49110222210 with `none`. The log of the run whose reviewer never started so holds `none`.
- **Review, steps 1 and 2.** In run 49109473782 `git status --short` and the removal of a leftover are the end of the command that wrote the log. In run 49103614529 the status came before the log was complete, and nothing removed a leftover. No run compared `Files Modified` with the status in a call of its own.
- **Review, the start of the reviewer.** Run 49110222210 sent it in a turn with a shell command that edits the log. Every prompt holds the four things and no sentence on the change; each adds the repository root.
- **Review, the findings file, and Commit.** Both runs with a review read the file, changed the log and committed in one shell command. Run 49109473782: `cat /tmp/gh-aw/agent/review-findings.md; sed -i 's/^pending$/none/' docs/work/fq-41/task-log/task-1-highlight-function.md; git add … && git commit -q -m "task-1: Add a highlight function to IssueUtil …" && git log --oneline -1`. The command changes the log before its author has seen what the file holds.
- **Commit.** Both commit messages end with `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`, which no skill asks for.
- **The blocked report.** The comment of run 49103614529 is headed `### Task 1 blocked (run …)`, which does not start with `### Blocked`; the one of run 49104391297 is headed `### Blocked: task 1 stopped at the second gate verdict that was not GREEN`. Both logs have the section `### Blocked`. The comment of run 49103614529 gives its first verdict as "RED (build: `matchAll` not in the target lib, TS2550)", not as the line. Both runs called `add_comment` with the number of the pull request, and both comments stand on the issue, as in Task 13.2.
- **The answer of a reviewer.** The reviewer of Task 2 saw a contradiction between two own decisions of the log, said so in its answer and wrote no finding for it. The run reads the file alone, so the remark is in the session and nowhere else.

Questions of a run: no session holds one.

Of the cases the kit's trial did not show, the runs met three: Copilot CLI on this wording, the cost of a run with a review, and a reviewer that cannot be started. Not met: a finding of any kind, with it the sorting by the table and a round of corrections; a second round; a fix that turns out large; a fix that would deviate from the plan block; a rating outside its set; a finding on a decision that `Own decisions` declares; a review that completes without a findings file.

Not tested: a single-task run on this workflow; a reviewer on a model other than `claude-opus-5.5` in a task run; a task run on a work branch older than the default branch.

Temporary probes of the live check, all outside the repository: the artifacts of the runs, a script that lists the calls of a session, and the scratch copies of the plan and of the creation log lie in the scratch directory of the session. Nothing of them is in the tree.

### Acceptance Coverage

- **T18-AC-01** — partial: verified live, in the runs 49109473782 and 49110222210. In each session the `task` call follows the command that completed the log and precedes the commit; the events `subagent.started` and `subagent.completed` name `claude-opus-5.5`, and the agent of the run is `claude-sonnet-5.5`. No automated test covers a run.
- **T18-AC-02** — partial: verified live. The logs in the commits `2fbf741` and `374f9e5` have the section `### Review findings` with `none`, and both findings files held `findings: 0`. A log with an entry for a finding was not seen.
- **T18-AC-03** — skipped: no review had a finding, so no run sorted one. The issue of the live check was written to produce one, and neither the plan run nor the implementer left the gap open; the user decided against a further attempt in this task (→ Task 24, whose validation lists the seed issue).
- **T18-AC-04** — partial: verified live for two of its parts. Each session with a review has one `task` call, and run 49104391297 ended without a commit at its second verdict that was not `GREEN`. No run made a round of corrections, so the second round and the finding that is listed as open after it were not seen.
- **T18-AC-05** — partial: verified live for a reviewer that could not be started. Run 49103614529 made no commit, pull request 42 kept its two commits, and issue 41 was `factory-status:blocked` at 11:32:11. A review that completes without a findings file was not seen; `task-run` names that stop, and the kit's trial showed it.
- **XC-12** (contribution) — live: each of the two tasks landed as one commit with its code and its final log, and in both sessions the last verdict `GREEN` is later than the last change to a file other than the log; Test Evidence has the times. In run 49109473782 the fix and that gate are one shell command.
- **XC-13** (contribution) — not seen live: no single-task run was part of the check. The section "Single-task run" of the prompt and the skill `factory-implement` are unchanged, and neither starts a reviewer; two settings of the workflow reach that run, see Scope notes.
- **XC-14** (contribution) — live: the task runs ran the workflow of `origin/master`, `fd34344` and `283a215`; the job log of run 49109473782 names the CLI of the kit commit `c852292…`; each session loads `factory-task` and `task-run` from the workspace before or with its first git command and restores the gate from `origin/master`; the reviewer loads `task-review` from the workspace.
- **XC-15** (contribution) — the five runs are rows of `.github/factory/results.md`.

### Open Issues

- The seed issue "a task whose plain implementation has a reachable defect" has not shown a finding that a run fixes: the plan run and `claude-sonnet-5.5` as the implementer each close the gap the issue leaves. With it T18-AC-03 and the rounds of T18-AC-04 are unseen live (→ Task 24, whose validation lists the seed issue; Context for Next Task has the two ways that are left)
- A single-task run on the workflow as this task leaves it, with a named model and the detection on its alias, has not run (→ Task 24, whose validation lists single-task seed issues)
- Issue 41, the draft pull request 42 and the branch `factory/fq-41` are left as the check ended; the plan on that branch is cut back by hand (→ Task 24)
- One task run took 49 of its 100 turns and 112.3 of its 300 credits, most of it on a test setup outside its task; the limits are unchanged (→ Task 22, which adds calls to a task run)
- The record "What the runs show, for the kit" goes to the kit's session through the user, before its stage 3b is planned (→ the user)
- Promoted: nothing outside the agent checks that a task run was reviewed, or that its last green verdict is later than its last change (→ improvements register)
- Promoted: two of four task runs made a fix and ran the gate in one turn or one shell command, and no run ran the failed check alone first (→ improvements register)

### Context for Next Task

The interface:

- `factory-task`: step 3 names the findings file `/tmp/gh-aw/agent/review-findings.md` as an input of `task-run`; steps 5, 6 and 7 are Log, Review and Commit; the section "Reviewer" starts the reviewer with `task`, the agent type `general-purpose`, the review model of the prompt, the mode `sync`, and the prompt the phase Review of `task-run` describes.
- The prompt of a task run has the line `Review model`, in `factory-implement.md` under "The values of this run". `engine.model` there is the model of the agent.
- The pin of the kit is `c8522929037859ad8fa0eaf0743b3a78eb5e6172` in three `skills:` entries: `task-run` and `task-review` in `factory-implement.md`, `plan-run` in `factory-plan.md`.
- A task log from this pin on has `### Review findings` between `### Result` and `### Files Modified`. Match an entry by `- **F<n>** (<state>)`. A blocked report in a log stands under `### Blocked`; the heading of the comment varies and need not start with it.

What the live check showed:

- The review per task works on Copilot CLI: the reviewer starts after the switch to the work branch, loads `task-review` by its name, reads the log, the diffs and the block of the plan, and writes the findings file with a shell command. A review took 18 and 38 seconds and 30.6 and 35.8 credits.
- A task run with a review took 8.2 and 12.0 minutes and 65.5 and 112.3 credits, against 8.0 to 8.7 minutes and 28 to 41 credits without one.
- A reviewer call that fails stops the run with a report and without a commit. A GPT model as the review model does that in the CLI mode, after 0.14 seconds.
- Every run of Task 1 got `RED` at its first gate, from `String.matchAll` and the `lib` of the `tsconfig`. A run that has used one verdict that way has no second round of corrections left.
- A commit of a task run may change a file outside the Key Locations of its block: `tsconfig.spec.json` in `374f9e5`, declared in the log.

The seed issue with a defect, for whoever tries it again:

- An issue that keeps silent on an edge case does not produce the defect. The plan run writes the edge case into the block as a rule and a criterion, and with the block cut back the implementer handles it by itself and declares it under `Own decisions`.
- A weaker model as the implementer, the user's idea: `engine.model` of `factory-implement.md` in a temporary commit, compiled, as the staged stop was made. `claude-haiku-5.5` is included in Copilot Pro and is offered on `/chat/completions`; it has not run as the agent of a run. The agent of a run also sorts the findings and makes the fixes, so such a run measures that model on the five phases and on the table as well. The plan run is another workflow and would keep its model.
- A prepared findings file in place of the reviewer forces a finding. It needs a temporary change of the section "Reviewer", as the kit's trial had it, tests no reviewer, and its findings have to name places in code the implementer has yet to write.
- Cutting a plan back on the work branch works without a checkout: `git fetch <url> factory/fq-<issue>`, `git read-tree` into a temporary index, `git hash-object -w` and `git update-index --cacheinfo` for the changed files, `git write-tree`, `git commit-tree -p <head>`, then a push of that commit to the branch. Cut the creation log with the plan.

State of the fork after the check:

- `origin/master` is at `283a215`, before the commit that records the check; its tree equals that of `0fb534d`.
- Issue 41 is open with `factory-status:review`. Pull request 42 is an open draft on `factory/fq-41` at `374f9e5`, with four commits, not reviewed.
- The issues and pull requests of earlier checks were not touched.

Where to read a run:

- The artifact `agent`: `agent-session.jsonl` has the `task` call with its `model` and its prompt, the events `subagent.started`, `subagent.completed` or `subagent.failed`, the calls of a reviewer with `parentToolCallId`, every gate run and every change of a file; `agent_usage.json` has the credits of the run.
- The artifact `usage`: `agent/token_usage.jsonl` has one line per request with its model and `ai_credits_this_response`, which gives the share of a reviewer; `detection/token_usage.jsonl` has the model of the detection.
- A findings file is in no artifact. Its text is in the session, as the result of the command that wrote or read it.
- The usage line of gh-aw's comment names the model of the agent only: `copilot · sonnet55 · ~66 AIC · ⌖ ~2 AIC · ⊞ 5.3K` for a run with a reviewer on another model.

Gotchas:

- A temporary commit that changes the prompt of `factory-implement.md` changes the `body_hash` in the header of the lock file: compile, and commit both files.
- `compile.sh` tries to reach `api.github.com`; inside the session sandbox that is refused and the compile still succeeds. `casefile-cli.sh` and a fetch of a work branch need `github.com`. Reads of a public repository through `gh api` work inside the sandbox; `gh issue`, `gh pr`, a download of an artifact, a job log and every push need the login and run outside it.
- A model that `engine.model` names is also the model of the detection, unless `safe-outputs.threat-detection.engine` names another.
- `live-check.sh` with the expected number of runs ends early when a chain stops: it waits for a minute without an open run.
- The plan run reads the code and fills what an issue leaves open. Read the plan before `factory:implement`; that is what `factory-status:your-turn` is for.

### Git State

The implementation of this task is the commit `0fb534d`. What follows is the state before the commit that records the live check.

`git diff --stat`, taken before this section was rewritten:

```
 .github/factory/labels.md                          |   2 +-
 .github/factory/models.md                          |  10 +-
 .github/factory/results.md                         |  24 +-
 docs/improvements.md                               |   1 +
 .../master/task-log/task-18-review-per-task.md     | 328 ++++++++++++++++++---
 5 files changed, 308 insertions(+), 57 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/labels.md
 M .github/factory/models.md
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-18-review-per-task.md
```

HEAD is `283a215`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 85e27ed1-91ab-4588-98af-bced04cf9a32 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/85e27ed1-91ab-4588-98af-bced04cf9a32.jsonl
