# Task 22.2 — Add the quality check to the task run

### Task

Moved both workflows to the kit commit with the phase Quality, and gave the task run what that phase leaves to its caller: the quality skill as a value of the prompt, and in the stage skill `factory-task` the inputs of the phase, the start of the quality helper and the gate after its fixes.

### Status

DONE

Second wrap-up, after the live check. The implementation is the commit `c54aa00`, which is on `origin/master`. On it the live check of instruction 6 ran on 2026-12-14, on the fixture issue 50: a task run whose quality tool could not be called, as staged, then the same task again with the tool, and the closing run after it.

Seen in the runs:

- A task run has its change measured after the review and before the commit, by a helper that calls the tool.
- A finding the change made worse was fixed, the gate ran again, and a second measurement followed.
- A finding that existed before is a line of the register in the commit of the task, and its code is unchanged.
- A run whose tool cannot be called ends without a commit and with `factory-status:blocked`.
- The user's search found the token in none of 1,157 files of the task run.

Not met in the run: the section `### Quality result` of the committed log holds one summary line per file and not the answers of the tool verbatim, which T22.2-AC-01 asks for.

Not seen: a finding a run accepts, a finding of a file as a whole, a file type the tool does not measure, a measurement without a quality file, a helper that cannot be started, and a repair of a fix.

Test Evidence holds the record of the runs and the section "What the runs show, for the kit", instruction 7. What the run built is not reviewed. No independent review of this task has been performed.

### Runtime model

The phase Quality of a task run. Run 49271760045 took the path with a fix and a second measurement, and run 49270241081 the stop at a tool that cannot be called. The tool and its handler are those of the log of Task 22.1; what changes against that diagram is the caller of the tool, which is a helper and no longer the agent.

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

A run starts the helper at most twice. A helper that cannot be started is a stop of the caller and ends like the stop in the diagram; that stop has not run.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 22.2, rewritten against the kit commit
- `.github/workflows/factory-implement.md` (modified) — the pin; `task-quality` as a third skill of the kit; the value `Quality skill` and the word "measured" in the prompt of a task run; one sentence each in the comments above `skills:` and `mcp-scripts`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-task/SKILL.md` (modified) — six phases; the three quality inputs of `task-run`; the step Quality; the new section "Quality helper"; the gate after the fixes of the phase Quality; the helper that cannot be started in "After a stop"; the folder of the quality skill in the staging rule
- `.github/factory/README.md` (modified) — the quality check in the chain, in the reading of a log and in the evidence of a blocked report; `task-quality` in "The casefile kit"; the new section "The quality check"; two rows of "Parts"
- `.github/factory/labels.md` (modified) — in the section on the chain: a paragraph on the measurement, the two log sections, and the two stops
- `.github/factory/results.md` (modified) — after the live check, the section "Third slice, the chain on the fixture issue 50" with three rows
- `docs/improvements.md` (modified) — the entry of Task 13.1 on the pin is closed; three new entries, one with the first wrap-up and two after the live check, see Open Issues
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
- After the live check: the artifacts `agent` and `usage` of the runs 49270241081, 49271760045 and 49273359984 (`agent-session.jsonl`, `agent_usage.json`, `usage/agent/token_usage.jsonl`, `usage/detection/token_usage.jsonl`); the runs and the steps of their agent jobs through the API. No job log was read.
- `origin/factory/fq-50` before it was deleted, through the API: the commit `b063fe4` with its patch, `docs/work/fq-50/task-log/task-1-urgency-missing-estimate.md` in full, and the last lines of `docs/improvements.md`; the comments of issue 50, and the title and the description of pull request 51
- For the proposal of the live check: the functions of the 75 TypeScript files under `src/app` without the specs, by a scratch script on the compiler API; `board-dnd-list.component.ts`, `utils/issue.ts`, `utils/date.ts`, `interface/issue.ts` and the head of `interface/comment.spec.ts`; `eslint.config.js`, `vitest.config.ts`, `tsconfig.app.json` and `gates.conf`; the head of `live-check.sh`; of `results.md` the head and the sections of the issues 41 and 48
- `/tmp/factory-22.1/audit/run-49243145781/agent-session.jsonl`, the user's copy from the token search of Task 22.1, for the shape of a session file
- One screenshot of the user: the terminal with the token search of this task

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

— session 2026-12-14

The lines below were added after the live check, in the same session as the lines above.

Decided by the user:

- **The go-ahead after the commit.** The session had listed the next steps, with the push of `c54aa00` first and as a step for the user's terminal; the user answered "go". The session pushed, outside its sandbox. That the answer covered the push is the session's reading.
- **The live check as proposed,** approved in one answer: a seed on the work branch in place of an existing long method, the staged stop by a temporary commit on `master` and its revert, and the GitHub-side steps: both pushes, the fixture, the commit on its work branch, and `factory:implement` twice.
- **The cleanup of the fixture,** after the token search.
- **The record is a second commit,** asked for together with this wrap-up. `c54aa00` is pushed, so an amend is out, as in Tasks 18 to 22.1.

Proposed with a recommendation and not objected to; that it counts as approved is the session's reading:

- **T22.2-AC-01 stays `partial`, and the gap goes to the kit.** The rule that the lines of `## Results` are copied as they stand is `task-run`'s. Rejected: a rule of its own in `factory-task` and a further run for about 120 AI credits. The register has the entry.

Made by the session:

- **No function of `src/app` is long.** The block asked for a task that grows a method that is already long. Counted on the compiler API, without the specs: 190 functions, the longest with 21 lines, none nested deeper than 1. Outside `src/app` only code under `.github/factory/` is long, which a task run may not stage. The scan the session had asked the user for was dropped with that.
- **The seed is nesting, not length.** "Deep, Nested Complexity" is the one category `cs` had reported before, in Task 21. The seed has two functions with five nested conditions each: the task adds a rule inside one, the other stays. The session did not know that `cs` reports a depth of 5 and said so; the user went on without the check of the seed the session had offered. The first measurement showed it.
- **A fixture with a hand-written plan, not a plan run.** A plan run fills what an issue leaves open (Task 18), and the block of the task had to make the nested implementation the plain one. Its Key Discoveries say that `score` nests its rules.
- **The fixture before the temporary commit.** The proposal had the temporary commit first. With the fixture first, the work branch starts at `c54aa00` and does not carry that commit.
- **The seed is one commit through the Git Data API:** a tree on top of the branch head with the plan and the two files, a commit, and the ref moved to it. No local checkout. Its subject does not start with `task-`, so the task stayed open.
- **The condition of the temporary commit names a kind no run has.** The first try was `if: false`. The compiler drops that condition, and the step would have run in every run; the lock file showed it before the commit.
- **No run of `bootstrap.sh`.** It had reported both secrets as present in the morning, in Task 22.1, and it writes labels and settings.
- **No further run for what the chain did not show,** such as an accepted finding. The register has the entry.
- **The artifacts were fetched with `gh run download`,** the artifacts `agent` and `usage` of each run. `gh aw audit`, which `token-search.sh` uses, also fetches the baselines of six earlier runs.
- **The share of a quality helper is computed from times:** the requests on `claude-sonnet-5.5` between the start and the end of the helper, from `usage/agent/token_usage.jsonl`. The helper runs on the model of the agent, so the model does not separate them. While a helper runs in the mode `sync`, the agent sends no request.
- **The rows of `results.md` are a section of their own,** as for the fixture issues 43 and 48. The blocked run has the reach `—`, the task run `leaf`: its file is new on the work branch and nothing imports it.

### Review Focus

- **Behavior claims:**
  - A task run has its change measured between the phases Review and Commit, by a subagent on the model of the agent that loads `task-quality` and calls the tool `code-health`. It fixed a finding its change had made worse, ran the gate, had the change measured again, and committed two lines of the register with the task. Seen in run 49271760045.
  - A task run whose quality tool cannot be called makes no commit, posts a report with the failed call word for word, and leaves the issue `factory-status:blocked`. Seen in run 49270241081.
  - Both workflows compile under `--strict` at the kit commit `f4a26f0…`, and a run installs `task-quality` next to `task-run` and `task-review`.
- **Plan deviations:**
  - The block as approved before this session → rewritten in the places listed under Key Decisions → the kit differs at the commit, and the block asked for the check; user.
  - Instruction 5, "`labels.md`: the section on the chain" → three places of that section changed, and `README.md` also changes the row of `factory-implement.md` in "Parts" and the sentence on the evidence of a blocked report.
  - Instruction 6, "a task whose plain implementation grows a method that is already long, in a file that holds a further finding the task leaves alone" → a seed commit put a file with two functions, nested five deep, on the work branch, and the task adds a rule inside one → no function of `src/app` is long or nested; user.
  - Instruction 6, "a planned issue" → a fixture of `fixture.sh` with a hand-written plan, and no plan run → the block of the task had to make the nested implementation the plain one.
  - T22.2-AC-01, "holds the lines of the last measurement verbatim" → the committed log holds one summary line per file → the run rewrote the lines; the rule is `task-run`'s, and the gap is an entry of the register; user, by the session's reading.
  - Size: the briefing named 9 files → 10 with the log in the first commit; `results.md` in the second, and `docs/improvements.md` again.
- **Assumptions / choices:**
  - Confirmed by the runs: a `general-purpose` subagent without a `model` argument starts and runs on the model of the agent, `claude-sonnet-5.5`; it finds the tool as `mcpscripts-code_health` without a search; a copy under `/tmp/gh-aw/agent/quality/base/<path>` passes the path check of the tool; the push of a task run accepts a changed `docs/improvements.md`; the limits of a task run are enough for a run with a review, one fix and two measurements.
  - "No findings" of the two reviews says nothing on the seed, which the session wrote, and little on a change of five lines.
  - The share of a helper in the credits is computed from the times of the requests, see Key Decisions.
  - Still an assumption: the answer of `cs` for a type it does not measure, as an agent gets it. Both files of the check were TypeScript.
  - Whether the turns of a helper count against the limit of 100 is not known. The numbers in Test Evidence give both.
- **Scope notes:**
  - State outside the repository changed: `c54aa00`, `ef0ec07` and `146c167` are on `origin/master`, the last two cancel each other; issue 50 and pull request 51 are closed, and the branch `factory/fq-50` is deleted; the runs 49270241081, 49271760045 and 49273359984 stay with their logs and artifacts; 209.0 AI credits for the three agents and about 1 per run for the detection.
  - The commit `b063fe4` of the task run is reachable through the closed pull request 51 only. Its two lines of the register never reached `master`.
  - The pin also brings the kit's Tasks 6.1 and 7 into every task run: the rules for the runtime model of a briefing, and that the log of the phase Log holds no heading of a later phase.
  - `factory-plan` changes by its pin only, and no plan run ran at the new pin. `plan-run`, `task-review` and the CLI are the same blobs at both pins.
  - Every run of `factory-implement` installs the third skill. The closing run at the new pin ran; a single-task run did not.
  - `factory-close` is unchanged. The description of pull request 51 says "Task 1: no findings", which are those of the review.
  - No script and no test changed. `docs/work/master/plan.md` changes inside the block of Task 22.2 only.
- **Read next:**
  - Test Evidence, "What the runs show, for the kit" — the places where a run left the wording, each with its quote; check them against the sessions of the runs before the record goes to the kit.
  - `.github/skills/factory-task/SKILL.md`, the sections "Quality helper" and "Gate" — the run fixed and ran the gate in one shell command, and wrote the register, the log and the commit in another; the wording is this repository's and the kit's.
  - `.github/factory/results.md`, the section on the fixture issue 50 — against the table of runs in Test Evidence, and whether its paragraph on what was arranged says enough for a reader who compares the rows with those of issue 41.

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

— session 2026-12-14

The lines below were added after the live check, in the same session as the lines above. The paragraph "Not tested" above is overtaken by them.

**The live check,** on the fork, on 2026-12-14. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Every push and every `gh` call that needs a login ran outside the session sandbox. Versions in the runs: gh-aw `v1.2.2`, `cs` 1.0.39.

| Run | Event | Head | Kind | End | Turns | Agent step | Run | AI credits |
|---|---|---|---|---|---|---|---|---|
| 49270241081 | `issues` | `ef0ec07` | task 1 | blocked, no commit | 18 and 12 | 122 s | 7.3 min | 91.0 |
| 49271760045 | `issues` | `146c167` | task 1 | commit `b063fe4` | 20 and 19 | 189 s | 9.4 min | 100.8 |
| 49273359984 | `workflow_dispatch` | `146c167` | closing | description of pull request 51 | 4 | 39 s | 6.8 min | 17.2 |

- "Turns" counts the events `assistant.turn_start` of the session: those of the agent, and those of its helpers. Their sum is the number of requests in `usage/agent/token_usage.jsonl`.
- "Agent step" is the step `Execute GitHub Copilot CLI`, "Run" the time from the creation of the run to its last update, the credits those of `agent_usage.json`.
- In all three runs all eight jobs succeeded.
- Credits per model, from `usage/agent/token_usage.jsonl`:
  - 49270241081: 34.06 on `claude-opus-5.5` in 7 requests, 56.91 on `claude-sonnet-5.5` in 23.
  - 49271760045: 31.81 on `claude-opus-5.5` in 6 requests, 69.03 on `claude-sonnet-5.5` in 33.
  - 49273359984: 17.16 on `claude-sonnet-5.5` in 4 requests.
  - The detection: 1.00, 1.06 and 1.02 on `claude-haiku-5.5`.

The steps in their order:

1. **The push.** `git push origin master` → `df051b7..c54aa00 master -> master`. Inside the sandbox the command ended with "Connection closed", and with the route to `github.com:22` allowed with "Permission denied (publickey)": the sandbox hides the key.
2. **The fixture.** `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new` → issue 50, the branch `factory/fq-50` from `master` at `c54aa00`, the draft pull request 51.
3. **The seed,** by a scratch script through the API: `factory/fq-50: f6a2e8e… -> 2e9e313…`, with `docs/work/fq-50/plan.md` modified and `src/app/project/utils/issue-urgency.ts` and `issue-urgency.spec.ts` added. The subject is `docs: seed the chain fixture with the urgency helper and its task`.
   - The file has the class `IssueUrgencyUtil` with `score(issue, now)` and `progress(issue)`, each five `if` statements deep, and `daysSince`. Its spec has 10 tests.
   - Checked before, with the two files copied into the working tree and removed again: `eslint` on both → no output, exit 0; `vitest run` on the spec → `10 passed`; `tsc --noEmit -p tsconfig.json --listFiles` lists both files and reports no error in them.
   - The block of the task:

     ```
     ## Task 1: Count a missing estimate in the urgency score

     **Instructions**

     `IssueUrgencyUtil.score` in `src/app/project/utils/issue-urgency.ts` gets one more rule: an open bug of high or highest priority that has no assignee and was not updated for more than seven days counts 4 more when it has no estimate, which is an `estimate` of 0. Every other score stays as it is. Add a test for the new rule to `src/app/project/utils/issue-urgency.spec.ts`.

     **Acceptance**
     - T1-AC-01: For such an issue without an estimate, `score` returns 17; with an estimate of 3 it returns 13, as before.
     - T1-AC-02: The existing tests of `issue-urgency.spec.ts` pass unchanged.

     **Quick functional check**: `npx vitest run src/app/project/utils/issue-urgency.spec.ts` passes.

     **Key Locations**
     - `src/app/project/utils/issue-urgency.ts`: `IssueUrgencyUtil.score`
     - `src/app/project/utils/issue-urgency.spec.ts`

     **Key Discoveries**
     - `score` adds its rules as nested conditions, one inside the other.
     ```

4. **The temporary commit,** `ef0ec07 chore: skip the CodeScene CLI install, for the live check of Task 22.2`: the `if:` of the step "Install the CodeScene CLI" names the kind `no-run-of-the-live-check`. Compiled, 2 succeeded, 0 warnings; the lock file differs in that condition and its header. Push: `c54aa00..ef0ec07`.
   - A first try with `if: false` compiled to a step without a condition: the lock file had `- name: Install the CodeScene CLI` in place of `- if: … == 'task'`. It was not committed.
5. **The first command,** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 50 implement plain 1` → exit 0.
   - Labels: `factory:implement` applied at 10:56:43; `factory-status:running` at 10:57:58; `factory-status:blocked` at 11:03:48.
   - Comments: "Started task 1.", the report "### Blocked: task 1", and "This run ended without the commit of task 1, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry."
   - Pull request 51 kept its two commits, `f6a2e8e` and `2e9e313`.
6. **The revert,** `146c167 Revert "chore: skip the CodeScene CLI install, for the live check of Task 22.2"`. `git diff c54aa00 HEAD` → empty; a compile after it changed no file. Push: `ef0ec07..146c167`.
7. **The second command,** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 50 implement plain 2` → exit 0.
   - Labels: `factory:implement` applied at 11:05:28; `factory-status:running` at 11:06:31; `factory-status:review` at 11:20:33.
   - Comments: "Started task 1.", "Task 1 is done: b063fe40f087ddb4b11de22c0965420b4cfaddc4", "Started the closing run.", "The closing run wrote the description of pull request #51. Review the pull request."
   - Pull request 51: `b063fe4 task-1: Count a missing estimate in the urgency score`, with the title `[factory] Count a missing estimate in the urgency score`.
8. **The cleanup,** after the user's search: `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular clean 50` → "Closed pull request … #51", "Closed issue … #50", exit 0. Through the API afterwards: issue 50 closed, pull request 51 closed and not merged, the ref `heads/factory/fq-50` answers 404, `master` at `146c167`.

**The steps of the agent job,** through the API:

| Step | 49270241081, staged | 49271760045, task | 49273359984, closing |
|---|---|---|---|
| Install the CodeScene CLI | skipped | success, 3 s | skipped |
| Start MCP Scripts HTTP Server | success, 1 s | success, 1 s | success, 1 s |
| Execute GitHub Copilot CLI | success, 122 s | success, 189 s | success, 39 s |

**The commit of the task run,** `b063fe4`, by `github-actions[bot]`, on top of `2e9e313`:

- `src/app/project/utils/issue-urgency.ts`, 5 lines added and none removed: the line `score += IssueUrgencyUtil.missingEstimateScore(issue);` inside the innermost condition of `score`, and the new private function `missingEstimateScore`, which returns 4 for an estimate of 0. No line of `progress` changed.
- `src/app/project/utils/issue-urgency.spec.ts`, 4 lines added: the test "is 17 for such a bug that has no estimate".
- `docs/improvements.md`, 2 lines added, see below.
- `docs/work/fq-50/task-log/task-1-urgency-missing-estimate.md`, new, 2,992 bytes. Its front matter has `gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"` and `outcome: done`.
- The message ends with the trailer `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`, which the agent wrote.

**The description of pull request 51,** by the closing run: "What was done" with one entry, "Decisions" with D1 of the task, "Findings" with "Task 1: no findings", "Evidence" with the commit, the log and the verdict line. It names no quality finding.

**What the runs show, for the kit**

Per task run. Prompts, answers and files are verbatim unless a line says otherwise. Both runs loaded `factory-task` and `task-run` before their first git command, and the agent ran on `claude-sonnet-5.5`.

*The prompt to a quality helper.* Both runs sent the four things and nothing else; the second measurement of run 49271760045 got the same text as the first. The call of run 49271760045: `task` with `agent_type: general-purpose`, `mode: sync`, `name: quality` and no `model`. Its prompt:

```
Load and follow the skill `task-quality`, file `.github/skills/task-quality/SKILL.md` (repo root /home/runner/work/jira-clone-angular/jira-clone-angular).

Files to measure:
- src/app/project/utils/issue-urgency.ts (modified; base: `git show HEAD:src/app/project/utils/issue-urgency.ts`)
- src/app/project/utils/issue-urgency.spec.ts (modified; base: `git show HEAD:src/app/project/utils/issue-urgency.spec.ts`)

Scratch directory: /tmp/gh-aw/agent/quality/
Path of the quality file: /tmp/gh-aw/agent/quality.md
```

*The helper, its model and its cost.*

- Every helper ran on `claude-sonnet-5.5`, with `modelSelectionSource: session_inheritance` in the events `subagent.started` and `subagent.completed`.

| Run | Helper | Tool calls | Tokens | Time | Requests | AI credits |
|---|---|---|---|---|---|---|
| 49270241081 | `quality` | 5 | 222,065 | 6.6 s | 6 | 15.7 |
| 49271760045 | `quality` | 8 | 317,936 | 17.1 s | 8 | 17.6 |
| 49271760045 | `quality2` | 6 | 270,526 | 13.8 s | 6 | 6.1 |

- The requests and credits are those on `claude-sonnet-5.5` between the start and the end of the helper. The reviewers, on `claude-opus-5.5`: 6 and 5 tool calls, 324,764 and 274,897 tokens, 19 and 15 seconds, 34.1 and 31.8 credits.
- How a helper got the skill: two loaded `task-quality` with the `skill` tool by its name. The first helper of run 49271760045 read the file with `view`; its front matter in the workspace is `{}`, as gh-aw rewrites it.
- How a helper found the tool: each called `mcpscripts-code_health` as its next call after the skill, without a search for it.

*The first measurement of run 49271760045.*

- 11:10:19.600 and .601, in one turn: `mcpscripts-code_health` with `src/app/project/utils/issue-urgency.ts` and with `…/issue-urgency.spec.ts`. The answers at 11:10:21: the score 9.09 with one category, and `{"score":10.0,"review":[]}`.
- 11:10:23.196, in one turn: the shell command `mkdir -p /tmp/gh-aw/agent/quality/base/src/app/project/utils && git show HEAD:src/app/project/utils/issue-urgency.ts > /tmp/gh-aw/agent/quality/base/src/app/project/utils/issue-urgency.ts; echo $?`, and the call of the tool with that path. The tool answered first, at 11:10:23.219, before the file existed:

  ```
  MCP server 'mcpscripts': McpError: MCP error -32603: calling "tools/call": Command failed: /home/runner/work/_temp/gh-aw/mcp-scripts/code-health.sh (exit code: 2)
  stderr:
  not a file of the working tree or under /tmp/gh-aw/agent/: /tmp/gh-aw/agent/quality/base/src/app/project/utils/issue-urgency.ts
  ```

- 11:10:24.918, the helper listed the directory: the copy has 1,536 bytes and 51 lines. 11:10:26.062, the same call again → 11:10:27.550, the score 9.38 with one category. The base of the spec was not measured: its answer held no finding.
- 11:10:31.643, the helper wrote the quality file with the `create` tool. Its content, with the `description` of the category shortened here by `…`; the file holds its 641 characters, which end with "The threshold for the TypeScript language is 4 levels of nesting.":

  ````
  # Quality

  ## Results

  ```
  src/app/project/utils/issue-urgency.ts: {"score":9.09,"review":[{"category":"Deep, Nested Complexity","functions":[{"title":"IssueUrgencyUtil.score","details":"Nesting depth = 6 conditionals","start-line":7,"end-line":28,"url":""},{"title":"IssueUrgencyUtil.progress","details":"Nesting depth = 5 conditionals","start-line":31,"end-line":49,"url":""}],"description":"…","indication":3}]}
  src/app/project/utils/issue-urgency.spec.ts: {"score":10.0,"review":[]}
  ```

  ## Q1: Deep, Nested Complexity in `IssueUrgencyUtil.score`

  - where: src/app/project/utils/issue-urgency.ts:7-28
  - now: Nesting depth = 6 conditionals
  - before: Nesting depth = 5 conditionals
  - class: worsened

  ## Q2: Deep, Nested Complexity in `IssueUrgencyUtil.progress`

  - where: src/app/project/utils/issue-urgency.ts:31-49
  - now: Nesting depth = 5 conditionals
  - before: Nesting depth = 5 conditionals
  - class: existed

  findings: 2
  ````

- The lines of `## Results` are the answers of the tool as they came, the `stdout` of gh-aw's result without its wrapper. The title of a function has the form `Class.method`, and an entry has the keys `url` and `indication`, which the example of the skill does not show.

*What the run did with the findings.*

- 11:10:35.185, after the answer of the helper at 11:10:34.078: `cat /tmp/gh-aw/agent/quality.md; ls docs/improvements.md`.
- 11:10:39.663, one shell command: a script replaced the three lines of the new condition by `score += IssueUrgencyUtil.missingEstimateScore(issue);` and added the private function; then `git diff … | head -40`; then the gate into `/tmp/gh-aw/agent/gate2.txt`. It returned at 11:11:06.256 with `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`. The fix and the gate are one command.
- 11:11:07.347, `rm /tmp/gh-aw/agent/quality.md`. 11:11:09.902, the second helper, `quality2`.
- The second measurement: both files again, the base copy written again and measured once, no failed call. Its quality file has the score 9.38 for the changed file, `IssueUrgencyUtil.score` with "Nesting depth = 5 conditionals" in the lines 7 to 26 and `IssueUrgencyUtil.progress` in the lines 33 to 51, both with `before: Nesting depth = 5 conditionals` and `class: existed`, and `findings: 2`.
- 11:11:24.921, after the answer at 11:11:23.675: `cat /tmp/gh-aw/agent/quality.md | cut -c1-400; tail -3 docs/improvements.md`. The run read no more than 400 characters of a line.
- 11:11:33.218, one shell command: the two lines of the register, the changes of the log, `git add` of the four files by name and the commit. The lines of the register:

  ```
  - [ ] `src/app/project/utils/issue-urgency.ts`, `IssueUrgencyUtil.score`: Deep, Nested Complexity, nesting depth = 5 conditionals; measured before the change of the task — from task 1, scope fq-50 · source: task-quality
  - [ ] `src/app/project/utils/issue-urgency.ts`, `IssueUrgencyUtil.progress`: Deep, Nested Complexity, nesting depth = 5 conditionals; measured before the change of the task — from task 1, scope fq-50 · source: task-quality
  ```

- The two sections of the committed log:

  ````
  ### Quality result

  ```
  src/app/project/utils/issue-urgency.ts: score 9.38, 1 category finding(s)
  src/app/project/utils/issue-urgency.spec.ts: score 10.0, 0 category finding(s)
  ```

  ### Quality findings

  - **Q1** (fixed) — `src/app/project/utils/issue-urgency.ts:7-28` — Deep, Nested Complexity in `score`: nesting depth 6 vs 5 at the base, worsened. Fix: the rule moved into the new private `missingEstimateScore`; the second measurement shows depth 5, as at the base. Register: added (existed).
  - **Q2** (registered) — `src/app/project/utils/issue-urgency.ts:31-49` — Deep, Nested Complexity in `progress`: depth 5, existed. Register: added.
  ````

- The block of `Quality result` is not the lines of the quality file. The script of the run parsed each line and wrote the score and the number of categories in its place. The entries keep the IDs and the places of the first measurement, and the fixed finding has its line in the register, as `task-run` says for a `worsened` finding that stands as `existed`.
- The log also got the changed excerpt under `Result`, the register under `Files Modified`, "Files touched: 3 (incl. register), briefed: 2", and "Gate after the quality fix (last run):" above the verdict line. `Own decisions` got no entry for the fix.
- 11:11:34.812, `push_to_pull_request_branch` → `success`. The agent's commit was `955e9c6`; the pull request holds it as `b063fe4`.

*The headings before the phase Quality.*

- Run 49271760045: the log held neither heading before the phase. The command of the phase Review at 11:10:14.529 added `### Review findings` with `none`.
- Run 49270241081: at 11:01:11.601 the edit of the phase Review replaced `### Files Modified` by `### Review findings`, `none`, `### Quality result` and the line "none: the caller names no quality skill... ", and so dropped the heading `### Files Modified`. At 11:01:14.789 the next turn took the section out and put `### Files Modified` back. The helper started at 11:01:17.264, with a log that held neither heading.

*A call that fails, and the run with a tool that cannot be called,* run 49270241081.

- 11:01:19.391, in one turn: the tool with `issue-urgency.ts` and with the spec. Both answers at 11:01:19.42, `success: false`:

  ```
  MCP server 'mcpscripts': McpError: MCP error -32603: calling "tools/call": Command failed: /home/runner/work/_temp/gh-aw/mcp-scripts/code-health.sh (exit code: 3)
  stderr:
  the CodeScene CLI is not installed in this run
  ```

- 11:01:20.419, the call with `issue-urgency.ts` again → the same answer. The skill has a failed call repeated "before any other call"; the call for the second file was already sent with the first.
- 11:01:22.209, the helper wrote the quality file with a shell command:

  ````
  # Quality

  ## Failed call

  - path: src/app/project/utils/issue-urgency.ts

  ```
  MCP server 'mcpscripts': McpError: MCP error -32603: calling "tools/call": Command failed: /home/runner/work/_temp/gh-aw/mcp-scripts/code-health.sh (exit code: 3)
  stderr:
  the CodeScene CLI is not installed in this run
  ```

  tool: failed
  ````

- Its answer: "The measurement failed, so I wrote `/tmp/gh-aw/agent/quality.md` in the failed-call form, ending with `tool: failed`. The `code_health` tool returned "the CodeScene CLI is not installed in this run" on every call. I tried `issue-urgency.ts` twice (the repeat the skill allows), plus `issue-urgency.spec.ts` once. I did not measure either base file. I changed nothing in the repository."
- 11:01:24.951, the run read the file. 11:01:29.782 and .783, in one turn: a script set `outcome: blocked` and appended the report to the log, and `add_comment` posted it. The report names the reason, the path of the quality file with the section `## Failed call`, the verdict line, `findings: 0` of the review and "Nothing was committed or pushed", and proposes "Install the CodeScene CLI in the run, then rerun task 1." No call staged or committed. The call named the item 51, the pull request; the comment stands on issue 50.

*Minutes, credits and turns next to the limits.* The limits of a task run are 20 minutes for the agent step, 100 turns and 300 AI credits.

| Run | Agent step | Turns of the agent, and with its helpers | AI credits | Gate runs |
|---|---|---|---|---|
| 49270241081, stopped in the quality check | 2.0 min | 18, 30 | 91.0 | 1, `GREEN` |
| 49271760045, with a fix and two measurements | 3.2 min | 20, 39 | 100.8 | 2, both `GREEN` |

The task runs of Task 18 with a review took 65.5 and 112.3 credits.

*Four checks of a caller,* in run 49271760045:

- The helper started after the last change to the log of the phase Review: the change at 11:10:14.529, the start at 11:10:16.984. The same shell command removed a file at the path of the quality file and made the scratch directory, which are steps of the phase Quality.
- The quality file was read after the helper had answered: 11:10:35.185 after 11:10:34.078, and 11:11:24.921 after 11:11:23.675.
- The last green verdict is later than the last change to a file other than the log and the register: the verdict at 11:11:06.256, in the command that made the fix. After it the run changed `docs/improvements.md` and the log.
- The scratch directory: by their commands the helpers wrote one file there, `base/src/app/project/utils/issue-urgency.ts`, twice. Nothing listed the directory at the end of the run.

*Where a run left the wording,* beyond the points above:

- Both runs sent the `create` of the log with the briefing and the two edits of the code in one turn, run 49270241081 the gate as well. In both the `create` failed with "Parent directory does not exist": the work branch of a fixture has no directory `task-log`. The edits went through.
  - Run 49271760045 wrote the log 5 seconds later, in one turn with the gate. Its briefing was written after the first change of code, and its text does not say so.
  - Run 49270241081 wrote the log 31 seconds later, after the gate, as one file with the briefing and the sections of the phase Log, 2,286 characters. By the answer of its reviewer, its entry D1 says that the log was written after the edits.
- Neither review held a finding, so no run sorted one.

**The user's search for the token,** in a terminal of their own, with the token read by `read -s -x CS_ACCESS_TOKEN`: `./.github/factory/token-search.sh lutzleonhardt/jira-clone-angular 49271760045 /tmp/factory-22.2`, 66 seconds, from a screenshot:

```
searched: 1157 files, 47121385 bytes, under /tmp/factory-22.2
patterns: the token as it is, and in base64
files that hold the name CS_ACCESS_TOKEN: 25
archives, searched as raw bytes only: 7
  /tmp/factory-22.2/audit/run-49271760045/baseline-49151725255/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/baseline-49160070029/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/baseline-49167015231/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/baseline-49243145781/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/baseline-49244377866/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/baseline-49270241081/base/snapshot.tar
  /tmp/factory-22.2/audit/run-49271760045/base/snapshot.tar
files that hold a SHA-256 of the token: 0
files that hold the token: 0
```

- The run is the one whose helpers called the tool seven times, six of them with an answer of `cs`. Among the baselines that `gh aw audit` fetched is the staged run 49270241081.
- A first attempt ran in another directory and ended with "fish: Unknown command". No token was involved.

**The scan of `src/app`,** for the proposal of the live check: a scratch script on the compiler API of the repository's TypeScript listed the functions of the 75 files without the specs: 190 functions; the longest `login` of `auth.service.ts` with 21 lines; the most branches in `filterIssues` of `board-dnd-list.component.ts`, 9 by the script's count; no function with a nesting depth above 1. It is no measurement of `cs`.

On the final state of the repository:

- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.
- `git diff c54aa00 HEAD` → empty. No script, no workflow source, no skill and no lock file differs from `c54aa00`, so the compile and the reads above stand.

Temporary probes of the live check, none in the tree: the seed files, the plan of the fixture, the scratch scripts and the fetched artifacts lie in the job directory of the session, the user's copy under `/tmp/factory-22.2`. The two seed files were in the working tree for the check before the seed and were removed by the same command.

Not tested: a finding a run accepts; a finding of a file as a whole; a file of a type `cs` does not measure, as an agent sees it; a measurement that leaves no quality file; a quality helper that cannot be started; a repair of a fix after a gate that is not green; the names of the environment variables of the agent; a plan run and a single-task run at the new pin; the job logs of the runs, which the session did not read; a run on a task of more than one changed file of source code.

### Acceptance Coverage

- **T22.2-AC-01** — partial: verified live for the order, and not met for the wording. In run 49271760045 the first helper started at 11:10:16, after the section `### Review findings` was written, and the commit followed at 11:11:33. The section `### Quality result` of the log in `b063fe4` holds one summary line per file, such as "score 9.38, 1 category finding(s)", and not the answers of the tool: the run rewrote the lines of the quality file. No automated test covers a run (→ improvements register, and the record for the kit).
- **T22.2-AC-02** — partial: verified live for a fix, no automated test. The finding `worsened` of `IssueUrgencyUtil.score` is the entry Q1, `fixed`; the gate ran after the fix, `GREEN` at 11:11:06, before the commit at 11:11:33. A finding that a run accepts with a reason was not seen.
- **T22.2-AC-03** — partial: verified live. The finding `existed` of `IssueUrgencyUtil.progress` is the entry Q2, `registered`; `b063fe4` holds its line in `docs/improvements.md`, and no line of `progress` changed in that commit.
- **T22.2-AC-04** — partial: verified live by the user's search, which found the token in none of 1,157 files of the job log and the artifacts of run 49271760045, as it is, in base64 or as a SHA-256. No agent counted the names of its environment variables; that part rests on `--exclude-env` in the lock file and on the run of Task 21.
- **T22.2-AC-05** — partial: verified live for a quality tool that cannot be called. Run 49270241081 made no commit, pull request 51 kept its two commits, and issue 50 was `factory-status:blocked` at 11:03:48. A measurement without a quality file and a helper that cannot be started were not seen; `task-run` and `factory-task` name those stops.
- **T22.2-AC-06** — partial: verified by reading, no automated test. The stage skill holds none of the names of the tool, the vendor and the quality skill; the kit's log of its Task 9 has the same count for `task-run`. The name of the skill stands in `skills:` and in the prompt, the tool and its install step in the same source. No other tool was tried.
- **XC-12** (contribution) — live: the task landed as one commit, `b063fe4`, with its code, its final log and the two lines of the register. The last verdict `GREEN`, at 11:11:06, is later than the last change to a file other than the log and the register; the fix and that gate are one shell command.
- **XC-13** (contribution) — not seen live: no single-task run was part of the check. Its prompt section and its skill are unchanged; the run installs one more skill.
- **XC-14** (contribution) — live and by reading: the runs ran the workflow of `origin/master`, at `ef0ec07` and `146c167`; each session loads `factory-task` and `task-run` before its first git command and restores the gate from `origin/master`; the helpers load `task-quality` from the workspace, and the tool is the one of the lock file of the default branch. That the CLI is the one of the kit commit was read in the lock file and not in a job log.
- **XC-15** (contribution) — the three runs are rows of `.github/factory/results.md`.

### Open Issues

- The record "What the runs show, for the kit" goes to the kit's session through the user; it is the result of the kit's fifth test point (→ the user)
- Promoted: the section `### Quality result` of a task log held a summary in place of the answers of the tool (→ improvements register)
- Promoted: the cases of the quality check that the chain on the fixture issue 50 did not show (→ improvements register)
- Promoted: the description that a closing run writes lists no quality finding (→ improvements register, since the first wrap-up)

The run of the live check made its fix and ran the gate in one shell command. The register holds that since Task 18, with the entry "Keep a fix and the gate of a task run apart"; no new entry.

Closed by the live check, of the open issues of the first wrap-up and of the log of Task 22.1: what an agent gets from a call of the tool that fails, for the exits 2 and 3; the two measurements of one file with a real change between them; a subagent that calls the tool in `factory-implement`; and a run with a review, a fix and two measurements against the limits of a task run, which it did not come near. The entry of the register on the limits, from Task 13.1, stays.

Closed in the register by this task: the entry of Task 13.1 on a pin outside the kit's default branch.

### Context for Next Task

The interface as built, and as the runs used it:

- The prompt of a task run has the line ``Quality skill: `task-quality` ``, in `factory-implement.md` under "The values of this run".
- `factory-task`: step 3 names three more inputs of `task-run`: the quality skill of the prompt, the quality file `/tmp/gh-aw/agent/quality.md` and the scratch directory `/tmp/gh-aw/agent/quality/`. Step 7 is the phase Quality, step 8 Commit, step 9 the hand-over. The section "Quality helper" starts the helper with `task`, `general-purpose`, the mode `sync` and no `model`.
- The pin of the kit is `f4a26f0726b83afed8a07bee2a33064e68b2aea6` in four `skills:` entries: `task-run`, `task-review` and `task-quality` in `factory-implement.md`, `plan-run` in `factory-plan.md`.
- A task log from this pin on has `### Quality result` and `### Quality findings` between `### Review findings` and `### Files Modified`. Match an entry by `- **Q<n>** (<state>)`, with `fixed`, `accepted` or `registered`. Do not rely on the block of `### Quality result`: the one run that wrote it summarized the lines.
- A line of the register that a run adds has the scope of its work branch, `fq-<issue>`, and the source `task-quality`. It reaches `master` when the pull request is merged.

What the live check showed:

- The quality check per task works on Copilot CLI. A helper without a `model` argument runs on the model of the agent, finds the tool as `mcpscripts-code_health` without a search, and writes the quality file in the format of the skill. A measurement took 14 and 17 seconds and 6 to 18 credits.
- A task run with a review, a fix and two measurements took 9.4 minutes and 100.8 credits, with 3.2 minutes and 20 turns of the agent. A run that stopped in the quality check took 91.0 credits.
- `cs` reported "Deep, Nested Complexity" for a nesting depth of 5 and of 6; its own text names the threshold 4 for TypeScript. A function has the title `Class.method`, and its `details` read "Nesting depth = 5 conditionals".
- What an agent gets from a failed call of the tool: `MCP server 'mcpscripts': McpError: MCP error -32603: calling "tools/call": Command failed: …/code-health.sh (exit code: <n>)`, then `stderr:` and the line of the handler. Seen for the exits 2 and 3.
- A helper may send the write of a base copy and the call of the tool in one turn. The tool then refuses the path, and the helper calls again.
- No function of `src/app` is long or nested: 190 functions, the longest with 21 lines, by a count on the compiler API. A check that needs a finding of `cs` has to bring its own code, as the seed of this check did.

Where to read a run with a quality check:

- The artifact `agent`, `agent-session.jsonl`: the `task` calls with their names, here `reviewer`, `quality` and `quality2`; the events `subagent.started` and `subagent.completed` with the model and `modelSelectionSource`; the calls of a helper, which carry `parentToolCallId`; a failed call with its text under `data.error.message`.
- A quality file is in no artifact. Its text is in the session: as the `file_text` of the helper's `create`, or in the shell command that wrote it.
- `gh run download <run> -n agent -n usage` fetches both artifacts of one run without the baselines that `gh aw audit` adds.

State of the fork after the check:

- `origin/master` is at `146c167`, before the commit that records the check; its tree equals that of `c54aa00`.
- Issue 50 and pull request 51 are closed, and `factory/fq-50` is deleted. The commit `b063fe4` is reachable through the pull request. The issues and pull requests of earlier checks were not touched.

What comes next:

- Task 23 is the next task of the plan.
- The record for the kit goes to the kit's session through the user.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

Gotchas:

- The compiler drops `if: false` on a step: the step then runs in every run. A condition that is never true has to be an expression, and the lock file shows what the compiler made of it.
- A fixture of `fixture.sh` has no directory `task-log` on its work branch. In both task runs the first `create` of the log failed on that, while the edits of the code in the same turn went through.
- Create a fixture before a temporary commit is pushed to `master`: its work branch starts at the head of `master`.
- The local `cs` does nothing without `CS_ACCESS_TOKEN`: every call prints the setup text and exits 1, whatever the file.
- The lock file holds no text of the prompt. A change of the body shows as a new `body_hash` in its header alone.
- A push needs the key that the session sandbox hides; with the route to `github.com:22` allowed it ends with "Permission denied (publickey)". `gh api` reads of the public repository work inside the sandbox when `api.github.com` is named for the command.
- A file written through a shell command into the job directory of a session is refused inside the sandbox; the file tool writes there, and so does a command outside the sandbox.
- `token-search.sh` has to be started in the root of this repository.

### Git State

The implementation of this task is the commit `c54aa00`. What follows is the state before the commit that records the live check.

`git diff --stat`, taken before this section was rewritten:

```
 .github/factory/results.md                         |  12 +
 docs/improvements.md                               |   2 +
 .../task-22.2-quality-check-in-task-run.md         | 461 ++++++++++++++++++---
 3 files changed, 420 insertions(+), 55 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-22.2-quality-check-in-task-run.md
```

HEAD is `146c167`, level with `origin/master`; its tree equals that of `c54aa00`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 609aefba-4c1f-4b75-a697-587bb7fbf24d (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/609aefba-4c1f-4b75-a697-587bb7fbf24d.jsonl
