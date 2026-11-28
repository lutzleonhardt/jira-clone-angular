# Task 2 — Add the gate script with a verdict line

### Task

Add the gate `.github/factory/gates.sh`, the single entry point for the deterministic checks (lint, test, production build), which prints one machine-readable verdict as its last stdout line.

### Status

DONE

All seven acceptance criteria were checked on the final code. Codex reviewed the task in three rounds during the session; its three findings are fixed (see the corrections under Key Decisions). The last fix, one condition and one test, was not reviewed again. The CodeScene gate ran in a separate session on the version before that last fix: `gates.mjs` 10.00, `gates.test.mjs` 9.38. Nothing is committed and nothing is staged.

### Runtime model

The lifecycle of one check. The verdict is derived from the final states of all checks.

```mermaid
stateDiagram-v2
    [*] --> NotRun: configuration loaded
    NotRun --> Running: the previous check has ended
    Running --> Passed: exit code 0
    Running --> Failed: any other exit code
    Running --> NotRun: exit code 126 or 127
    Running --> Stopping: signal to the gate or time limit reached
    Stopping --> NotRun: stop caused by a signal
    Stopping --> Failed: stop caused by the time limit
```

`Stopping` means: SIGTERM to the process group of the check, up to two seconds of waiting for the group to end, SIGKILL to what is left, then waiting until the output of the check has ended. The first cause of a stop decides the outcome. After a signal no further check starts; after a time limit the next check runs. `gates.md` shows the flow of a whole run.

### Files Modified

- `.github/factory/gates.sh` (new) — entry point, 12 lines of bash: reports a missing Node in the verdict format, otherwise starts `gates.mjs` with error output merged into stdout
- `.github/factory/gates.mjs` (new) — the gate: reads the configuration, runs every check in its own process group, stops checks on a signal or at the time limit, prints the verdict
- `.github/factory/gates.conf` (new) — `timeout-seconds 300` and the three checks `lint`, `test`, `build`, one per line: name, `required` or `optional`, command
- `.github/factory/gates.test.mjs` (new) — self-test with `node:test`: 22 cases against fixture configurations
- `.github/factory/gates.md` (new) — documentation of the gate: usage, verdict, a Mermaid flow diagram, how a check is counted, how to read a verdict; not in the task block, requested by the user
- `docs/work/master/plan.md` (modified) — four bullets under the Key Discoveries of Task 6: `gates.md` exists, how the skill should read a long gate log, the unverified process groups in the gh-aw sandbox, the time limit as a starting value
- `docs/improvements.md` (modified) — three promoted items (build warnings, self-test not run automatically, gate sources not linted)
- `docs/work/master/task-log/task-2-gate-script.md` (new) — this log

A first version of the gate in bash (`gates.sh` with the logic, `gates.test.sh`) was written and replaced within the session; it was never committed.

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble, the Task 2 block, the definition line of XC-03, and the Task 6 block; the Task 6 block was read after the implementation to answer the user's question about the agent's procedure
- `docs/work/master/task-log/task-1-remove-upstream-telemetry.md` — baseline and sandbox notes
- `docs/work/master/task-log/docs-plan-creation.md`, `docs/work/master/task-log/docs-amend-first-slice.md` — the decisions that mention the gate
- `package.json` (scripts), `angular.json` (build configurations, lint patterns), `vitest.config.ts`, `.nvmrc`, `.editorconfig`, `.gitignore`, `.prettierrc`
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json`, `src/environments/*.ts` — to find a defect that only the production build compiles
- `src/app/app.component.spec.ts` — changed temporarily for red runs and restored
- External: `template/.claude/scripts/gates.sh` in `addyosmani/factory`, fetched into a temporary directory to compare the verdict format

### Key Decisions

- **Bash, as the plan prescribes.** The user asked whether Python or Node would be simpler. Kept: the job is starting commands and reading exit codes, the gate can report `MISCONFIGURED` even when Node is missing, and the verdict format follows a bash reference. A Node port would be about the same size and would mainly make the self-test nicer. Python is outside the plan's tool list.
- **Configuration as plain lines** (`<name> <required|optional> <command ...>`), read with `read`. Rejected: JSON, because parsing it needs Node; sourcing the file as the reference does, because that executes the configuration as code.
- **A check is classified by its exit code.** 0 is passed, 126 and 127 mean the shell could not start the command, anything else is failed. Rejected: checking the first word with `command -v`, which does not see a missing `ng` behind `npm run`. `npm run <script>` passes the 127 of its shell through; this was probed.
- **One state `not-run` for "cannot start" and "never reached".** Every check starts as `not-run` and leaves it only by running. The verdict is derived from these states in an EXIT trap, the single place that prints it. The start value `config_loaded=false` makes every exit before a successful load non-green.
- **`skipped=` and `misconfigured=` follow the reference.** A check that did not run is listed in `skipped=`; a required one additionally in `misconfigured=`. `passed` and `failed` count only checks that ran. An optional check that runs and fails turns the verdict `RED`, as the plan's sentence "at least one check ran and failed" says.
- **Every configuration problem is reported the same way.** A missing, unreadable, empty or invalid configuration runs no check and reports `misconfigured=config`. The plan names "unknown check" as a cause; the reference has a fixed list of names for that, here the configuration carries the commands itself. An empty configuration therefore never yields `GREEN`. The user approved this reading in the briefing.
- **Build command with `--no-install`.** In a CI environment `npx` installs a missing package without asking; without `node_modules` that would be an unrelated registry package named `ng`. Rejected: `npm run build -- --configuration production`, which would tie the build check to a `package.json` script that an agent pull request can change without the `.github/` protection. The user approved this in the briefing.
- **A run terminated by SIGTERM exits with 143, not 2.** The verdict line is printed and says `MISCONFIGURED`, but bash keeps the signal's exit code and ignores the `exit` in the trap. Rejected: a TERM trap, because bash then waits for the running check to end before it reacts.
- **stdout carries the complete log** (`exec 2>&1`). The user asked whether the agent sees why a check failed. The details of a test or build failure were on stderr, the check headings on stdout, so the two could be separated. `exec 2>&1` was chosen over `2>&1` per check because it also covers the gate's own messages: the reason for a configuration error now stands above the verdict line.
- **The verdict starts with a newline,** so it stays on its own line when the output before it ends without one.
- **Fixtures are generated by the self-test** in a temporary directory. No fixture file is committed, and each fixture stands next to its expected verdict.
- **Documentation in `gates.md`, not `README.md`.** The user asked for a README with a diagram. The file was first created as `.github/factory/README.md` and renamed after reading the Task 6 block, which plans that path for the factory overview. Form: a Mermaid flow diagram and tables. Rejected: a TypeScript model of the rules, which would be a second implementation that has to follow every change of the script.

Up to the first wrap-up no review finding or user correction had occurred.

— session 2026-11-28 (after the first review)

- **The logic moved from bash to Node (`gates.mjs`). Supersedes "Bash, as the plan prescribes".** Three limits of bash showed in the session: the exit code after a signal, output behind the verdict, and no tooling for the scripts (shellcheck is not installed, CodeScene does not rate `.sh`). The first review finding could only be fixed in bash with job control. Codex suggested Node as well; the user approved the rewrite. It is not shorter: 213 lines of logic and 325 lines of tests.
- **`gates.sh` stays as the entry point.** The path in the plan and in Task 6 remains valid, and the promise "never green when it cannot run" also holds without Node: the starter then reports `misconfigured=node`.
- **The output of a check passes through the gate process, and the gate waits for `close`. Supersedes the EXIT trap of "One state `not-run` …"; the state rule itself is unchanged.** `close` follows the end of everything that could still write the output of the check, which is the guarantee the trap lacked. The non-green default is now `checks = null` until the configuration is loaded.
- **Each check runs in its own process group.** A stop sends SIGTERM to the group, waits up to two seconds for the group to end and sends SIGKILL to what is left. Rejected: SIGKILL immediately at `close`, which would take the grace period from processes that are ending properly. A timer destroys the output pipe at the deadline, so that a process that left the group cannot delay the verdict.
- **The exit code follows the verdict. Supersedes "A run terminated by SIGTERM exits with 143".** Node sets the exit code itself: 2 when a required check is unfinished. SIGINT and SIGHUP take the same path as SIGTERM.
- **Time limit per check.** The user asked what happens when a check never ends. Before, only the caller's limit bounded the gate. A check that runs longer than `timeout-seconds` is stopped the same way and counts as `failed`, so the verdict is `RED` and the following checks still run. `failed` and not `not-run`, because the check ran and the likeliest cause is the change under test. The limit stands in `gates.conf`, not in the code: the self-test needs a short limit, and the value can be tuned after the first measured runs. Without the line it is 300 seconds. The value accepts at most six digits, so that it stays within the range of a timer.
- **The first cause of a stop wins.** A run terminated from outside stays terminated even when the time limit passes during the grace period.
- **No `process.exit()`.** The gate sets `process.exitCode` and lets the process end, because `process.exit()` could cut off output that is still queued for a pipe.
- **Running a check never rejects.** The user asked why the promise had no reject. A failed check is not an error of the gate: its result is stored in the check, and the loop goes on. An exception in the gate itself ends the loop, is printed, and the remaining checks stay `not-run`.
- **Checks run one after another, in the order of the configuration.** The user asked about dependencies. Order is given by the lines. "B only if A passed" is not possible between two lines, because every check runs after a red one too; such a dependency belongs in one line joined with `&&` and then counts as one check. The three checks of this repository do not depend on each other.
- **The configuration format is kept.** The reason against JSON given above no longer applies, since Node now parses the file. The line format stays because the fixtures and `gates.md` build on it; one line `timeout-seconds <n>` was added.
- **Self-test with `node:test`, cases run concurrently.** Each case has its own temporary directory. Test names carry the AC ID where one case maps to one criterion.
- **Correction:** Codex review, round 1 — after SIGTERM to the gate process the interrupted check lived on and could write to stdout behind the verdict, so the last line was no longer the verdict — the EXIT trap printed without waiting for the check, and the silent `sleep 5` of the self-test hid it — no check: first occurrence, the user declined a check script; guarded by the tests `T2-AC-04: output written after the termination still precedes the verdict` and `a terminated run stops the sub-processes of its check`.
- **Correction:** Codex review, round 2 — a sub-process that ignores SIGTERM and writes its output elsewhere survived a stop — the kill timer was cancelled on `close`, which only says that no output can follow — no check: first occurrence, the user declined a check script; guarded by the test `a terminated run kills sub-processes that ignore it and write elsewhere`.
- **Correction:** Codex review, round 3 — a run terminated from outside was reported as a timeout (`RED`, exit 1) when the time limit passed during the grace period — the timer of the time limit kept running during the stop — no check: first occurrence, the user declined a check script; guarded by the test `a terminated run is not reported as a timeout when the limit passes meanwhile`.
- **Declined finding:** CodeScene (`cs delta`, run in a separate session) — Code Duplication in six test cases of `gates.test.mjs` — each test keeps its fixture and its expected verdict together, and execution and assertions are already extracted; removing the rest would cost readability. The reason stands as a comment above the test suite.

### Review Focus

- **Behavior claims:**
  - The last stdout line is the verdict, exactly once: on normal end, on a configuration error, without Node, and after SIGTERM. Output that a stopped check still writes precedes the verdict.
  - A stop, by a signal or at the time limit, leaves no process of the check's process group behind.
  - `GREEN` requires a loaded configuration with at least one check, no failed check and every required check run. A check over the time limit is failed, and the following checks still run.
- **Plan deviations:**
  - "`gates.sh` (bash)" → a bash starter plus the logic in `gates.mjs` (Node) → the stop handling and the tests; approved.
  - Key Locations name `gates.test.sh` → `gates.test.mjs`; additionally `gates.mjs` and `gates.md`.
  - Build check `npx ng build --configuration production` → `npx --no-install ng build --configuration production` → no unattended installation of an unrelated package when dependencies are missing; approved.
  - "unknown check" as a cause → every configuration problem reports `misconfigured=config` and runs nothing; a missing Node reports `misconfigured=node` → no list of known names exists; approved.
  - "names the check in `misconfigured=`" → the check is additionally listed in `skipped=` → reference semantics; approved.
  - "The output of the checks goes above the verdict line" → additionally all error output is redirected to stdout → one complete, ordered log; approved.
  - Not in the plan: a time limit per check (`timeout-seconds`, 300 seconds) → the gate runs unattended; approved.
  - Not in the plan: on SIGTERM, SIGINT or SIGHUP the gate stops the running check with its process group before it prints the verdict → review findings.
  - Self-test fixtures "all pass, one fails, command missing" → 22 cases, generated in temporary directories.
  - The Task 6 block of the plan was amended with four Key Discoveries.
- **Assumptions / choices:**
  - Exit codes 126 and 127 are a heuristic: a tool that returns 127 itself counts as not run. The result is never green.
  - A partly broken installation lets a check start and fail; the verdict is then `RED`, not `MISCONFIGURED`.
  - `npx --no-install` prevents the installation, not the registry lookup. That nothing is installed was not observed with open network access; in this environment the lookup was denied.
  - 300 seconds is a starting value; no run on a GitHub runner has been measured.
  - A check that leaves a background process holding its output is not over until that process ends; at the time limit it is stopped and counts as failed.
  - Process groups must be allowed where the gate runs. They work in this session's sandbox; the gh-aw sandbox is unverified.
  - Tested by this session with Node 20.20.2 and bash 5.3.
- **Scope notes:**
  - `docs/work/master/plan.md` and `docs/improvements.md` changed outside the task surface.
  - `src/app/app.component.spec.ts` and `src/environments/environment.prod.ts` were changed temporarily for red runs and restored; `git diff` shows neither.
- **Read next:**
  - `.github/factory/gates.mjs`, `endProcessGroup` — the stop sequence and the timer that destroys the output pipe at the deadline.
  - `.github/factory/gates.mjs`, `runCheck` — which cause of a stop decides the result (`timedOut` against `stopRequested`), and that the time limit keeps running until `close`.
  - `.github/factory/gates.sh` — the literal verdict line for a missing Node repeats the format outside `gates.mjs`.

### Test Evidence

First version (bash), overtaken by the rewrite:

- `bash -n .github/factory/gates.sh` and `bash -n .github/factory/gates.test.sh` → no error.
- `./.github/factory/gates.test.sh` → 15 lines `ok`, `all cases passed`, exit 0, about one second.
- Clean repository, no terminal: `setsid -w timeout 900 ./.github/factory/gates.sh < /dev/null` → exit 0 after 20 seconds, last line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`, one verdict line, stdout 483 lines (25198 bytes), stderr empty.
- One unit test broken → exit 1, `status=RED passed=2 failed=1 failing=test`.
- Only the production build broken → exit 1, `status=RED passed=2 failed=1 failing=build`.
- Copy without `node_modules` → exit 2, `status=MISCONFIGURED passed=0 failed=1 failing=build skipped=lint,test misconfigured=lint,test`.
- The SIGTERM case of the bash self-test first failed with exit code 143 against an expected 2.

Temporary probes for the first version, all in the temporary directory:

- `npm run lint` in a package whose script names a missing binary → exit 127.
- `bash -c` with a missing command → 127; with a file that is not executable → 126.
- `bash -c 'trap "echo ..." EXIT; sleep 30'`, terminated with SIGTERM → the trap ran, exit 143.
- `npx --no-install <missing package>` → exit 1 after a denied registry lookup.
- `npx --no-install ng version` in the repository → the local Angular CLI 20.3.21 ran.

— session 2026-11-28 (after the first review)

Checks on the final code:

- `node --check` on `gates.mjs` and `gates.test.mjs` → no error; `bash -n .github/factory/gates.sh` → no error.
- `node --test .github/factory/gates.test.mjs` → 22 tests, 22 passed, about four seconds.
- Clean repository, no terminal: `setsid -w timeout 900 ./.github/factory/gates.sh < /dev/null` → exit 0 after 21 seconds, last line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`, one verdict line, stdout 483 lines (25198 bytes), stderr empty.
- One unit test broken (`toHaveBeenCalledWith(true)` changed to `false` in `src/app/app.component.spec.ts`) → exit 1, `status=RED passed=2 failed=1 failing=test`. The assertion stands in stdout at lines 129 to 143, between `=== check: test ===` (line 16) and `=== test: failed (exit 1) ===` (line 160). The build check still ran and passed.
- Only the production build broken (`production: 'yes'` in `src/environments/environment.prod.ts`) → exit 1, `status=RED passed=2 failed=1 failing=build`, `TS2322` at stdout line 453. Lint and tests passed, because only the production configuration compiles this file.
- Copy of the gate and `package.json` in a temporary directory without `node_modules` → exit 2, `status=MISCONFIGURED passed=0 failed=1 failing=build skipped=lint,test misconfigured=lint,test`. `lint` and `test` ended with exit code 127, `build` with 1.
- Reproduction of review finding 1 (`sleep 0.6; echo late-check-output`, SIGTERM to the gate) → exit 2, the verdict is the last line, no late output.
- Reproduction of review finding 2 (a sub-process with `trap '' TERM` and output to `/dev/null`) → exit 2, the process group is gone half a second after the gate ended.
- Reproduction of review finding 3 (`timeout-seconds 1`, the check ignores SIGTERM, SIGTERM to the gate) → exit 2, `=== slow: not-run (signal SIGKILL) ===`, `status=MISCONFIGURED`.
- `casefile check` → `no checks in docs/checks`, exit 0.

Checks that the tests can fail, each in a temporary copy of the gate:

- Signalling only the direct child instead of the process group → exactly `a terminated run stops the sub-processes of its check` failed (run on the first Node version).
- Without the SIGKILL → `a terminated run kills sub-processes that ignore it and write elsewhere` and `a check that ignores the termination is killed` failed.
- Without the condition in the time limit timer → `a terminated run is not reported as a timeout when the limit passes meanwhile` failed.

Further probes, in the temporary directory:

- A check that returns at once and leaves a background process holding its output for three seconds → the gate ended after 3.0 seconds (run before the time limit existed).
- After a stop, a process outside the group that holds the output for 30 seconds → the verdict came after 2.1 seconds.

Reported by others, not run by this session:

- Codex: the 18 self-tests of the first Node version were green under Node 20 and 24, the 21 of the following version under Node 20; its sandbox blocked the self-test, so it verified outside the sandbox.
- CodeScene (`cs delta`) on the version before the last fix: `gates.mjs` 10.00 without findings, `gates.test.mjs` 9.38 with Code Duplication (see the declined finding). `gates.sh` is outside its language support.

No probe file was written into the repository. The temporary defects are reverted.

Not tested: SIGINT and SIGHUP on their own, a run on a GitHub runner or in the gh-aw sandbox, and the rendering of the Mermaid diagrams in `gates.md` and in this log.

### Acceptance Coverage

- **T2-AC-01** — passed: test `T2-AC-01: all checks pass` asserts exit 0 and the exact line; the clean run printed the same line.
- **T2-AC-02** — passed: test `T2-AC-02: one check fails, the others still run and count` (exit 1, `passed=2 failed=1 failing=test`); confirmed by the run with a broken unit test.
- **T2-AC-03** — passed: tests `T2-AC-03: a required check that cannot start is misconfigured`, `MISCONFIGURED takes precedence over RED`, the three configuration cases, `without node the starter reports a misconfiguration` and `a check whose shell cannot be started did not run`; confirmed by the run without `node_modules`.
- **T2-AC-04** — passed: every test asserts that the verdict is the last stdout line and appears once; the three tests named `T2-AC-04` cover output without a final newline, a terminated run and output written after the termination. SIGINT and SIGHUP are not tested on their own; SIGKILL to the gate cannot print anything.
- **T2-AC-05** — partial: verified manually with the type error in `environment.prod.ts`. No automated test guards it.
- **T2-AC-06** — passed: tests `T2-AC-06: checks do not read the stdin of the caller` and `a check that exceeds the time limit is stopped and counts as failed`; the runs without a terminal ended on their own after 21 seconds.
- **T2-AC-07** — partial: verified manually with the clean run. No automated test guards it.

Contribution to XC-03: the verdict line is produced in one place, `judge` in `gates.mjs`; a later stage copies the last stdout line.

### Open Issues

- The gate has not run on a GitHub runner or inside the gh-aw agent sandbox; whether that sandbox allows process groups is unverified (→ Task 6)
- The time limit of 300 seconds per check is a starting value without a measured run (→ Task 6)
- How the agent reads a long gate log is a recommendation in the plan, not a rule (→ Task 6)
- The Mermaid diagrams in `gates.md` and in this log were never rendered (→ Task 6, when its README links to `gates.md`)
- Promoted: build warnings make up two thirds of a gate log (→ improvements register)
- Promoted: nothing runs the gate's self-test automatically (→ improvements register)
- Promoted: lint and formatting do not cover `.github/factory/*.mjs` (→ improvements register)

Resolved since the first wrap-up: the shellcheck item was dropped from the register, because only the 12-line starter is bash now.

### Context for Next Task

- Interface: `./.github/factory/gates.sh [config-file]`, default `gates.conf` next to the script. Exit codes 0 `GREEN`, 1 `RED`, 2 `MISCONFIGURED`, also after a signal. The checks run one after another from the repository root with `CI=true`, `NG_CLI_ANALYTICS=false` and without stdin.
- The last stdout line is `FACTORY_GATES: level=full status=<status> passed=<n> failed=<n> failing=<names|none> skipped=<names|none> misconfigured=<names|none>`. stdout is the complete log; stderr stays empty.
- The output of a check stands between `=== check: <name> ===` and `=== <name>: <state> (<outcome>) ===`; the outcome is `exit <n>`, `signal <name>` or `timeout after <n> s`.
- A clean run takes 21 seconds on this machine and prints 483 lines (25 KB). Vitest writes ANSI colour codes even without a terminal.
- Self-test: `node --test .github/factory/gates.test.mjs`, 22 cases, about four seconds. Nothing runs it automatically.
- The gate needs bash, Node and installed dependencies. It ran inside the agent sandbox of this machine without extra settings; only installs and `npx` lookups need `--cache "$TMPDIR/npm-cache"`.
- A stop takes up to two seconds when nothing reaps ended processes, for example in a container without an init process. The result stays correct.
- Baseline unchanged: 32 tests in 18 files, lint clean, production build green with the known warning groups.
- For Task 6: `.github/factory/README.md` does not exist yet and can link to `gates.md`. The Task 6 block has four new Key Discoveries from this task.
- The verdict format stands in four places: `gates.mjs` (`judge` and the header comment), the starter `gates.sh`, `gates.test.mjs` and `gates.md`.
- Local `master` is three commits ahead of `origin/master`; nothing of this task is pushed.
- Inside the sandbox `git status` lists placeholder dotfiles and `.claude/`. They are not part of the change set and must not be staged.

### Git State

```
$ git diff --stat
 docs/improvements.md     | 3 +++
 docs/work/master/plan.md | 4 ++++
 2 files changed, 7 insertions(+)

$ git status --short -uall -- .github src docs
 M docs/improvements.md
 M docs/work/master/plan.md
?? .github/factory/gates.conf
?? .github/factory/gates.md
?? .github/factory/gates.mjs
?? .github/factory/gates.sh
?? .github/factory/gates.test.mjs
?? docs/work/master/task-log/task-2-gate-script.md
```

HEAD is `7f044b1`. Nothing is staged. The unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code df64e7d6-25fb-4768-acf9-75ec1a252d6f (2026-11-28) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/df64e7d6-25fb-4768-acf9-75ec1a252d6f.jsonl
- codex 01a2228d-69f7-71f2-ae12-5c410a39707b (2026-11-28) — transcript: ~/.codex/sessions/2026/11/28/rollout-2026-11-28T15-27-02-01a2228d-69f7-71f2-ae12-5c410a39707b.jsonl
