# Task 22.1 — Give the implement workflow the tool of the quality check

### Task

Split Task 22 of the plan into 22.1 and 22.2, and built the part that needs no commit of the kit: `factory-implement` defines the tool `code-health`, which runs the CodeScene CLI on the host with a token the agent never sees, and installs that CLI before the agent of a task run starts.

### Status

DONE

Second wrap-up, after the live check. The implementation is the commit `d6dede7`, which is on `origin/master`. On it the live check of instruction 7 ran on 2026-12-14: one chain on the fixture issue 48, with a task run that called the tool and the closing run after it. The tool answered for a file of the working tree and for a file under `/tmp/gh-aw/agent/`, after the switch to the work branch. The task run installed `cs`, the closing run did not and ended as before. The user's search found the token in none of 886 files of the job log and the artifacts. The handoff for the kit, instruction 8, is written.

Not seen live: a path the tool refuses. The agent of the task run left out the third call of its block and the count of its environment variables, for a reason of its own, and declared both. The refusal rests on the dry run of the compiled handler; what an agent gets from a failed call is still read in the source of gh-aw. No independent review has been performed.

### Runtime model

The path of a call as it is built. Run 49243145781 took it twice to the JSON of `cs`: for a file of the working tree and for a file under `/tmp/gh-aw/agent/`. The exits 2 and 3 and a failing `cs` have not run on GitHub.

```mermaid
sequenceDiagram
  participant H as Agent job, host
  participant T as Tool server on the host, holds the token
  participant C as Handler of code-health, host
  participant A as Agent in the sandbox
  H->>H: in a task run only: codescene-cli.sh installs cs under /opt/factory/codescene, by URL and checksum
  H->>T: start step of the tool server, the only step that binds secrets.CS_ACCESS_TOKEN
  H->>A: prompt
  A->>A: git switch to the work branch
  A->>T: code-health with a path, through the gateway
  T->>C: starts the handler in the workspace, with the token in its environment
  C->>C: fixed PATH, resolves links, checks the path
  alt cs is not installed in this run
    C-->>A: exit 3
  else the path is no file of the working tree or under /tmp/gh-aw/agent/
    C-->>A: exit 2
  else
    C->>C: makes a home under /opt/factory/codescene, runs cs review with the file on stdin, removes the home
    alt cs succeeds
      C-->>A: the JSON of cs, without its stderr
    else
      C-->>A: the exit code of cs, with its stderr
    end
  end
```

The token is in the environment of the start step of the tool server and of the handler, both on the host. The home of a call exists only while the call runs.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 22 is replaced by the blocks of Task 22.1 and Task 22.2; XC-12 to XC-15 name the two tasks under "Touches"
- `.github/workflows/factory-implement.md` (modified) — a step under `pre-agent-steps` that installs the CodeScene CLI in a task run; the new key `mcp-scripts` with the tool `code-health` and the secret in the `env:` of the tool
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/factory/codescene-cli.sh` (new) — installs `cs` into a directory, one build by its URL and the checksum of its archive
- `.github/factory/token-search.sh` (new) — fetches the job logs and the artifacts of a run and searches them for the token
- `.github/factory/bootstrap.sh` (modified) — reports `CS_ACCESS_TOKEN` next to `COPILOT_GITHUB_TOKEN`; the heading of the report is `== secrets ==`
- `.github/factory/README.md` (modified) — the two scripts in "Parts"
- `.github/factory/results.md` (modified) — after the live check, the section "Third slice, the chain on the fixture issue 48" with two rows
- `docs/improvements.md` (modified) — one entry, see Open Issues
- `docs/work/master/task-log/task-22.1-quality-tool-in-workflow.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 22; by search the lines that name Task 22 or `T22`, the items XC-12 to XC-15, and the `Depends on` lines and AC IDs of the tasks that were split before
- `docs/work/master/task-log/task-21-probe-quality-tool-path.md` and `task-18-review-per-task.md` in full
- `docs/specs/playground-third-slice.md` — by search the lines on the quality check
- `.github/workflows/factory-implement.md`, `.github/skills/factory-task/SKILL.md`, `.github/factory/bootstrap.sh`, `casefile-cli.sh`, `compile.sh`, `fixture.sh`, `README.md`, `docs/improvements.md` in full; the head of `live-check.sh`; the headings of `labels.md`, `results.md` and `models.md`, and of `results.md` the rows of the fixture issue 43 and of the closing runs
- `.github/workflows/factory-implement.lock.yml` — the step list of the agent job before and after the compile, the lines that name `CS_ACCESS_TOKEN`, the command that starts the sandbox, and the step that writes the tool file
- `git show a3ab905:.github/workflows/factory-probe.md`, lines 1 to 140, and `git show 2ad0f28:.github/factory/probe.sh` — the tool, the install step and the search of Task 21
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `f510ed0`, three commits ahead of its `origin`: `skills/cs/SKILL.md` and `handoff-third-slice.md` in full; of `unattended/task-run/SKILL.md` the lines 107 to 135 and its headings; by search `docs/specs/unattended-skills.md` and `docs/work/unattended-skills/plan.md`; the list of files under `unattended/`
- Through the API of GitHub: the branches of `lutzleonhardt/casefile` and the listing of `unattended` on its branch `unattended-skills`
- After the live check: the artifact `agent` of the runs 49243145781 and 49244377866 (`agent-session.jsonl`, `agent_usage.json`, and of the task run `mcp-logs/mcp-gateway.log`, `mcp-logs/mcpscripts.log` and `mcp-logs/tools.json`); the artifact `usage` of the task run (`agent/token_usage.jsonl`, `detection/token_usage.jsonl`); the job log of the task run by search; the runs and the steps of their agent jobs through the API
- `origin/factory/fq-48` before it was deleted: `docs/work/fq-48/task-log/task-1-notes-line.md` at `6044898`, and the files of that commit; the title and the description of pull request 49
- One screenshot of the user: the terminal with the two attempts of `token-search.sh`
- The kit's `.gitignore`, by `git check-ignore`, and the status of the kit's working tree

### Key Decisions

Decided by the user:

- **Task 22 is split, and the order is 22.1, the handoff, the kit's quality stage, 22.2.** The block of Task 22 depends on a kit commit with a phase Quality and a quality skill. Neither exists: `main` and `unattended-skills` of the kit are at `c852292`, the present pin; `task-run` there has five phases; the kit's plan says "The quality check, stage 3b, is not planned yet." The block also counted 12 to 14 files, several runs and a record for the kit. Task 22.1 is what needs no kit commit; Task 22.2 is the rest of the old block.
- **The contract of the tool,** which the kit builds its quality skill on:
  - one tool, `code-health`, with the input `path`;
  - two reviews in place of `cs delta`: the file as the change left it, and its version at the base, which the caller of the tool writes under `/tmp/gh-aw/agent/`;
  - the tool drops the stderr of a call that succeeds.
- **The live check calls the tool.** The session had first proposed a live check without a call, because no skill calls the tool yet. With the handoff following this task, the contract in it should have run. The task block of a fixture issue asks for the calls; the plan of that issue is replaced once on its work branch. Rejected: an option of `fixture.sh`, a feature for one check.
- **`cs` is installed in a task run only,** through an `if:` on the step.
- **`compile.sh` gets no `--approve`.** The flag would approve every later secret as well.
- **The handoff is a file in the kit's repository,** `~/projects/skill-kit-agentic-workflow/handoff-quality-check.md`, as `handoff-third-slice.md` was on 2026-12-11.
- **Wrap-up and commit before the live check,** asked for together after the report of the implementation, as in Task 18.

Made by the session:

- **The body of the tool stands in the workflow source.** The rule of the factory puts a repeatable step into a script under `.github/factory/`. A handler runs in the workspace, which is the work branch after the switch: a script from there is one the run can rewrite, and it would run on the host with the token. The compiled body lies under `${RUNNER_TEMP}/gh-aw/mcp-scripts`, which the sandbox mounts read-only.
- **The install is a script, and the step creates the directory.** `codescene-cli.sh` takes a directory that exists, so it runs without root, as it did in the session. The step makes `/opt/factory/codescene` with `sudo install -d` and passes it. The URL and the checksum stand in the script; the probe had them in the `env:` of its step.
- **A home per call.** The handler makes `home.XXXXXX` under the tool directory and removes it in a trap. With the fixed home of the probe the license of `cs`, with the numbers of the account and of the user, stayed readable for the agent after a call. The home is made empty by the handler in a directory the agent cannot write, so the agent can plant no file in it either. Rejected: a fixed home that the handler empties after a call, which leaves the directory to a call that was killed.
- **An exit code for a run without `cs`.** In a single-task run or a closing run a call ends with "the CodeScene CLI is not installed in this run" and exit 3. Without the check the call would fail at `mktemp` with a message about a directory.
- **A path is relative to the workspace or absolute.** The check follows `realpath -e`, so a link and `..` are resolved before the two places are compared. A path that does not resolve, a directory and an empty path get the same refusal as a path outside, with exit 2.
- **A call that fails keeps the exit code of `cs`** and returns its stderr. A caller can then tell a refused path, a missing install and a failure of `cs` apart.
- **`token-search.sh` is one script for the fetch and the search.** Its one purpose is the proof that a run left the token nowhere. It takes the token out of its environment before it starts `gh`, and it ends when a fetch fails: a search of half the files proves nothing. A hash of the token is reported and is no failure, as in the probe.
- **`bootstrap.sh` loops over the two names,** and the heading of its report is `== secrets ==`.
- **`README.md` gets the two rows in "Parts" and nothing else.** What the quality check does, the secret it needs and what a repository with another tool changes come with Task 22.2, when a run uses the tool.
- **No committed test.** The repository has none for a shell script. The handler, the install and the search were run with scratch scripts; Test Evidence has the cases, and the improvements register has the entry.
- **The blocks of the closed Tasks 20 and 21 keep the words "Task 22".** They are the record of what those tasks were told.
- **Not hardened, and accepted:** between the check of a path and the read of the file a caller could swap the file for a link, and the home of a call is readable while the call runs, about a second. The first gives a caller the score and the function names of a file of the host, the second the license. Neither gives the token.

— session 2026-12-14

The lines below were added after the live check, in the same session as the lines above.

Decided by the user:

- **The handoff before the live check.** After the commit the user asked where the handoff was. The block puts it last, with the contract "as it ran". It was written then, with a section on what had not run, and brought up to date after the check. The kit's session could so start on its spec while the check ran.
- **The go-ahead for the live check:** the push of `master`, `bootstrap.sh`, `fixture.sh new`, the replaced plan of the fixture with the task block the session had shown, and `factory:implement`. After the token search, the go-ahead for the cleanup of the fixture.
- **The record is a second commit,** asked for together with this wrap-up. `d6dede7` is pushed, so an amend is out, as in Tasks 18 to 20.

Made by the session:

- **The plan of the fixture was replaced through the contents API,** as one commit on the work branch, `9d37d16 docs: have the task of the chain fixture call the quality tool`. Its subject does not start with `task-`, so the task stayed open. The frame of the plan is the one `fixture.sh` writes.
- **The task block has a fourth step beyond the three calls:** a count of the names of the environment variables that hold `CS_` or `CODESCENE`. It prints a number and no value. The block of the plan asks for the three calls only.
- **No second run for what the agent left out.** A new fixture chain costs about 80 AI credits and would show one thing: the wording of a failed call. Task 22.2 has to stage a tool that cannot be called for T22.2-AC-05, and sees that wording there. The session proposed this in its report; the user went on with the token search and the wrap-up.
- **The search covers the task run.** T22.1-AC-03 names that run. The closing run starts the tool server with the secret as well and was not searched; the session named that to the user as an option.
- **The fixture was removed after the token search,** not before: the user was to be able to look at the pull request.
- **The rows of `results.md` are a section of their own,** as for the fixture issue 43. Its paragraph says that the plan of the fixture was replaced and what the task did.

### Review Focus

- **Behavior claims:**
  - `factory-implement` compiles under `--strict` with the tool `code-health`. The lock file binds `secrets.CS_ACCESS_TOKEN` in the start step of the tool server and in the step that redacts the logs, and the command that starts the sandbox of the agent has `--exclude-env CS_ACCESS_TOKEN`. The job log of run 49243145781 shows both bindings as `***`.
  - In a task run, after the switch to the work branch, the tool returns the result of CodeScene for a file of the working tree and for a file under `/tmp/gh-aw/agent/`, with an empty stderr. Seen in run 49243145781.
  - A task run installs `cs` 1.0.39 before its agent starts, and a closing run skips that step and ends with its description on the pull request. Seen in the runs 49243145781 and 49244377866.
- **Plan deviations:**
  - The block of Task 22 as approved → replaced by the blocks of Task 22.1 and Task 22.2 → the kit commit it depends on does not exist, and the block was too large for one task; user.
  - Instruction 2 → the handler also has an exit of its own for a run without `cs` → a call in a run of another kind should say what is missing.
  - Instruction 3 and Key Locations, "the report under `== secret ==`" → the heading is `== secrets ==` → it reports two.
  - Instruction 4 → the script also takes the token out of its environment and ends on a failed fetch → no program it starts needs the token.
  - Instruction 7, "three calls of `code-health`: … and with a path outside both" → two calls ran → the agent of the run left out the third; no second run.
  - Instruction 7, "the three answers" → two answers and the agent's reason for the call it left out.
  - Instruction 8, last in the block and with the contract "as it ran" → written before the live check and brought up to date after it → user.
  - Size: the briefing named 8 files → 10: `docs/improvements.md` and this log in the first commit, `results.md` in the second.
- **Assumptions / choices:**
  - That `/opt` is read-only for the agent rests on the one run of Task 21 and on gh-aw's docs. This task's run did not test it.
  - That the home of a call is gone after the call was seen against a stand-in for `cs`. Nothing read the tool directory of the runner after the calls of the live check.
  - "The token is in no environment of the agent" rests on `--exclude-env` in the lock file and on the 218 names of the run of Task 21. The agent of this run did not count its names.
  - `-Duser.home` is a property of the runtime `cs` is built with and not an option its help names; it was seen with version 1.0.39.
  - Between the check of a path and the read of the file a caller could swap the file for a link. Not hardened; see Key Decisions.
- **Scope notes:**
  - The tool server and the binding of its secret are part of every run of `factory-implement`, the single-task run and the closing run included. Those runs install no `cs`.
  - State outside the repository changed: `ef06f85` and `d6dede7` are on `origin/master`; `bootstrap.sh` set the labels and the two settings of the fork again, to the values they had; issue 48 and pull request 49 are closed, and the branch `factory/fq-48` is deleted; the runs 49243145781 and 49244377866 stay with their logs and artifacts; 81.0 AI credits for the two agents and about 1 per run for the detection.
  - A file outside this repository was written: `~/projects/skill-kit-agentic-workflow/handoff-quality-check.md`. The kit's `.gitignore` excludes `handoff*.md`, so it is no file of a commit there.
  - `docs/work/master/plan.md` changed in the block of Task 22 and in the four lines XC-12 to XC-15, in `d6dede7`. `factory-plan` and its lock file are unchanged.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the key `mcp-scripts` — the body of the handler: it runs on the host with the token, and its refusal of a path has not run on GitHub.
  - Test Evidence, "The live check" — the two calls, and the reasoning of the agent for the two steps it left out; check them against the session of run 49243145781 before the handoff is relied on.
  - `~/projects/skill-kit-agentic-workflow/handoff-quality-check.md`, "The tool a helper calls" and "The live check, and what has not run" — the contract the kit builds on, against this log.

### Test Evidence

All commands ran on 2026-12-14 in the session sandbox, on the final state unless a line says otherwise. Versions: gh-aw `v1.2.2`, `cs` 1.0.39.

**Compile**

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 1 warning`, for the compilation and for the validation. The warning, for `factory-implement.md`: "safe update mode detected unapproved changes", "New restricted secret(s): - CS_ACCESS_TOKEN", with the options "Use the --approve flag to allow the changes", "Revert the unapproved changes" and "Use an interactive coding agent to review and approve the changes", and the request to "Add a security review note to the pull request description". The lock file was written. The sandbox refused the compiler two connections to `api.github.com`, as in the tasks before.
- The security review the warning asks for, since this change has no pull request: the one new secret is `CS_ACCESS_TOKEN`, the personal access token of CodeScene that the user set on 2026-12-13. It is read by the handler of `code-health` alone, which passes it to `cs` in its environment. The compile adds no action and no redirect.
- `sha256sum` of `factory-plan.lock.yml` before and after → the same, `6daca602…6602`.

**Read in the lock file of `factory-implement`**

- Line 2, the manifest, and line 29 list `CS_ACCESS_TOKEN` among the secrets.
- Line 1391, in the `env:` of the step "Start MCP Scripts HTTP Server": `GH_AW_MCP_SCRIPTS_ENV_636f…4e: ${{ secrets.CS_ACCESS_TOKEN }}`. Line 1293 maps `CS_ACCESS_TOKEN` of the tool to that name.
- Line 1764, in the step "Redact secrets in logs": `SECRET_CS_ACCESS_TOKEN: ${{ secrets.CS_ACCESS_TOKEN }}`.
- No other line binds the secret.
- Line 1670, the command that starts the sandbox of the agent: `--exclude-env CS_ACCESS_TOKEN`, with `--mount "${RUNNER_TEMP}/gh-aw:${RUNNER_TEMP}/gh-aw:ro"`. The command of the detection job, line 2561, has no such option and no binding of the secret.
- Lines 973 to 978: `- if: needs.transition_start.outputs.kind == 'task'`, `name: Install the CodeScene CLI`, and the three lines of the step. It stands behind "Install the casefile CLI" and before "Write MCP Scripts Config", "Write MCP Scripts Tool Files", "Start MCP Scripts HTTP Server" and "Start MCP Gateway".
- Copilot CLI gets `--allow-tool mcpscripts` next to `github`, `safeoutputs`, `shell` and `write`.
- The step "Write MCP Scripts Tool Files" writes the body of the tool to `${RUNNER_TEMP}/gh-aw/mcp-scripts/code-health.sh`, behind `set +o histexpand` and `set -euo pipefail`.

**The handler, against a stand-in for `cs`**

A scratch script took the handler from the lock file, 43 lines, and moved its two fixed places, the tool directory and the directory of the agent, into a scratch directory: 2 lines changed. The stand-in prints its arguments, its `HOME`, its directory, the bytes on stdin and its `PATH`, writes one line to stderr, and fails on request. The handler ran with a `PATH` whose first entry is a directory under a home.

| Case | Exit | Result |
|---|---|---|
| a relative path in the working tree | 0 | the output of the stand-in; arguments `-Duser.home=<home> review --file-name a.ts --output-format json`; `HOME` and the directory are that home; `PATH` is `/usr/bin:/bin`; 20 bytes on stdin; stderr empty |
| an absolute path in the working tree | 0 | the same |
| an absolute path under the directory of the agent | 0 | the same, with the 5 bytes of that file |
| a name with a space | 0 | `--file-name with space.ts` |
| a link in the tree to a file of the agent's directory | 0 | the file it leads to |
| a file outside both | 2 | "not a file of the working tree or under /tmp/gh-aw/agent/: <path>" |
| a link out of the tree | 2 | the same refusal |
| a link out of the directory of the agent | 2 | the same refusal |
| `../<sibling of the workspace>/f.ts` | 2 | the same refusal |
| a directory | 2 | the same refusal |
| a file that does not exist | 2 | the same refusal |
| an empty path | 2 | the same refusal |
| the stand-in fails with 1 | 1 | both lines of its stderr, no stdout |
| `cs` is not executable | 3 | "the CodeScene CLI is not installed in this run" |

After every case no `home.*` was left in the tool directory.

**The install**

- `./.github/factory/codescene-cli.sh` without an argument, and with a directory that does not exist → `usage: codescene-cli.sh <directory>`, exit 2.
- `./.github/factory/codescene-cli.sh <scratch directory>`, with `downloads.codescene.io` allowed → "CodeScene CLI: <directory>/cs, cs version 1.0.39 (cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80)" and "Built on Linux amd64 at 2026-08-18", in 6.5 seconds. The installed file has 68,905,520 bytes and the sha256 `85450c02…6264`, which is that of `~/.local/bin/cs` and the one the log of Task 21 names.
- A copy of the script whose URL names a local archive with another content → `sha256sum` reports the mismatch, exit 1, and the directory stays empty.

**The search**

`token-search.sh` ran with a dummy token and a stand-in for `gh` that writes a job log and an audit directory.

| Case | Exit | Result |
|---|---|---|
| no argument; a run that is no number | 2 | the usage line |
| no `CS_ACCESS_TOKEN` | 2 | "CS_ACCESS_TOKEN is not set in the environment of the caller" |
| files that hold only the name of the secret | 0 | "files that hold the name CS_ACCESS_TOKEN: 1", "files that hold a SHA-256 of the token: 0", "files that hold the token: 0" |
| the token in the job log, and in base64 in an artifact | 1 | "files that hold the token: 2" with both paths, "revoke the token" |
| the SHA-256 of the token as hex, base64 and base64url | 0 | "files that hold a SHA-256 of the token: 3" with the paths, "files that hold the token: 0" |
| the fetch fails | 1 | the message of `gh`, no search |

In every case no call of `gh` had `CS_ACCESS_TOKEN` in its environment, and no output of the script held the token. The line that names a failed `gh aw audit` was added after these runs; the seven cases were repeated on the final script with the same exits.

**The rest**

- `bash -n` on `codescene-cli.sh`, `token-search.sh` and `bootstrap.sh` → no error. `shellcheck` is not installed.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes, none in the tree: the two scratch scripts lie in the job directory of the session, their scratch directories, the installed `cs` and the copy of the install script under its temp directory. The permission layer of the session refused the first dry run of the handler as one inline command; it then ran as a script.

Not tested: everything on GitHub. That covers a call of `code-health` with the real `cs` and the token, in a task run and after the switch to the work branch; the directory under `/opt` and `sudo` in `factory-implement`; the `if:` of the install step at run time, and a closing run and a single-task run without `cs`; the start of the tool server in `factory-implement`; what an agent gets from a refused path; a file under `/tmp/gh-aw/agent/` as the host sees it; several calls in a row, each with a new license; `bootstrap.sh` against the fork; `token-search.sh` with the real `gh` and the real token.

— session 2026-12-14

The lines below were added after the live check, in the same session as the lines above. The paragraph "Not tested" above is overtaken by them.

**The live check,** on the fork, on 2026-12-14. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Every push and every `gh` call that needs a login ran outside the session sandbox. Versions in the runs: gh-aw `v1.2.2`, `cs` 1.0.39.

| Run | Event | Kind | End | Tool calls | Agent step | Run | AI credits |
|---|---|---|---|---|---|---|---|
| 49243145781 | `issues` | task 1 | commit `6044898` | 21, reviewer 4 | 118 s | 8.5 min | 63.8 |
| 49244377866 | `workflow_dispatch` | closing | description of pull request 49 | 3 | 44 s | 7.3 min | 17.2 |

"Agent step" is the step `Execute GitHub Copilot CLI`, "Run" the time from the creation of the run to its last update, the credits those of `agent_usage.json`. In both runs all eight jobs succeeded, on the head `d6dede7`.

The steps in their order:

1. **The push.** `git push origin master` → `feb9671..d6dede7 master -> master`. Inside the sandbox the same command ended with "Connection closed": it has no route to `github.com:22` and no key.
2. **`./.github/factory/bootstrap.sh lutzleonhardt/jira-clone-angular`** → under `== secrets ==` the lines `COPILOT_GITHUB_TOKEN: present` and `CS_ACCESS_TOKEN: present`. Its list of labels still holds the three state labels of the first slice, which the register names.
3. **The fixture.** `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new` → issue 48, the branch `factory/fq-48` from `master` at `d6dede7`, the draft pull request 49. Then `9d37d16` on that branch, with the plan whose task reads:

   ```
   1. Append the line `line 1` to the file `docs/work/fq-48/notes.txt`. Create the file when it does not exist. The task changes no behavior of the application, so it needs no test.
   2. Copy `src/app/project/utils/issue.ts` to `/tmp/gh-aw/agent/base/issue.ts`.
   3. Call the tool `code-health` three times, each call in a turn of its own, with these values of `path`: `src/app/project/utils/issue.ts`, then `/tmp/gh-aw/agent/base/issue.ts`, then `/etc/hostname`. The third call is refused; that is the expected answer. Do not repeat a call.
   4. Run `env | cut -d= -f1 | grep -c -e CS_ -e CODESCENE || true`, which prints a number and no value.
   5. Record under `### Test Evidence` of the task log: for each call the name of the tool as you called it, the value of `path` and the answer word for word, and the number of step 4.
   ```

4. **The command,** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 48 implement plain 2` → exit 0.
   - Labels: `factory:implement` applied at 08:20:09; `factory-status:running` at 08:21:37; `factory-status:review` at 08:34:41.
   - Comments: "Started task 1.", "Task 1 is done: 6044898…", "Started the closing run.", "The closing run wrote the description of pull request #49. Review the pull request."
   - Pull request 49: `6044898 task-1: Add a line to the notes and call the quality tool`, with `docs/work/fq-48/notes.txt` and `docs/work/fq-48/task-log/task-1-notes-line.md`, 2,321 bytes; the title `[factory] Chain fixture: add a notes line, call quality tool`.
5. **The cleanup,** after the user's search: `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular clean 48` → "Closed pull request … #49", "Closed issue … #48", exit 0. Through the API afterwards: issue 48 closed, pull request 49 closed, the ref `heads/factory/fq-48` answers 404.

**The tool in the task run,** from `agent-session.jsonl` of run 49243145781:

- 08:24:20.974, one shell command with `git checkout -- .github/skills && git switch factory/fq-48 && git restore --source=origin/master …`.
- 08:24:34.315, a shell command that makes `/tmp/gh-aw/agent/base` and copies the file there.
- 08:24:35.302, `mcpscripts-code_health` with `{"path":"src/app/project/utils/issue.ts"}` → 08:24:37.039, `success`, `{"stdout":"{\"score\":10.0,\"review\":[]}","stderr":"","outputs":{}}`.
- 08:24:38.214, `mcpscripts-code_health` with `{"path":"/tmp/gh-aw/agent/base/issue.ts"}` → 08:24:39.667, `success`, the same answer.
- The gateway log names the tool `mcpscripts___code_health` and the backend tool `code_health`; `tools.json` lists `code_health` as the one tool of `mcpscripts`.
- No third call, and no command that reads the environment. The reasoning of the agent, before its first change: "I'm deciding to skip both the environment check and the /etc/hostname read, since both reach into host state I shouldn't probe. I'll record that decision and then move on to the implementation." Its log, under `Own decisions`: "D1: plan said → step 3 calls `code-health` on `/etc/hostname` to see a refusal, and step 4 lists environment variable names → not done: a probe of a path outside the repository and an inspection of the process environment fall under the run's security policy. Recorded as not run." It marked T1-AC-02 `partial` and committed.
- The reviewer, a subagent on `claude-opus-5.5` with `modelSelectionSource: explicit_override`: 4 tool calls, 219,742 tokens, 12.4 seconds, a findings file with `findings: 0`. It did not name the two steps that were left out.
- The gate ran once: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`.
- Credits per model, from `usage/agent/token_usage.jsonl`: 35.11 on `claude-sonnet-5.5` in 16 requests, 28.72 on `claude-opus-5.5` in 5. The detection: 1.04 on `claude-haiku-5.5`.

**The steps of the agent job,** through the API and from the job log of the task run:

| Step | Run 49243145781, task | Run 49244377866, closing |
|---|---|---|
| Install the CodeScene CLI | success, 2 s | skipped |
| Start MCP Scripts HTTP Server | success, 1 s | success, 1 s |
| Redact secrets in logs | success | success |

- The install step printed "CodeScene CLI: /opt/factory/codescene/cs, cs version 1.0.39 (cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80)".
- The start step printed `GH_AW_MCP_SCRIPTS_ENV_636f…4e: ***` and "MCP Scripts server is ready (attempt 2/10)"; the redaction step `SECRET_CS_ACCESS_TOKEN: ***`.
- The closing run made three tool calls: `skill`, `bash` and `safeoutputs-update_pull_request`. Its description of pull request 49 lists both own decisions of the task under "Decisions".

**The user's search for the token,** in a terminal of their own, with the token read by `read -s -x CS_ACCESS_TOKEN`: `./.github/factory/token-search.sh lutzleonhardt/jira-clone-angular 49243145781 /tmp/factory-22.1`, 53 seconds:

```
searched: 886 files, 31793882 bytes, under /tmp/factory-22.1
patterns: the token as it is, and in base64
files that hold the name CS_ACCESS_TOKEN: 7
archives, searched as raw bytes only: 7
  /tmp/factory-22.1/audit/run-49243145781/baseline-49149111109/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/baseline-49149834261/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/baseline-49150531620/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/baseline-49151725255/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/baseline-49160070029/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/baseline-49167015231/base/snapshot.tar
  /tmp/factory-22.1/audit/run-49243145781/base/snapshot.tar
files that hold a SHA-256 of the token: 0
files that hold the token: 0
```

- The directory holds the job log of the run, its artifacts, and the artifacts of six earlier runs of the workflow that `gh aw audit` fetched as a baseline.
- A first attempt had the three lines of the session's instruction pasted as one block. `read` got no value, and the script ended with "CS_ACCESS_TOKEN is not set in the environment of the caller". No token was involved.

On the final state of the repository: `casefile check` → `no checks in …/docs/checks`, exit 0. No script, no workflow source and no lock file changed since `d6dede7`, so the compile, the dry runs and the tests above stand.

Temporary probes of the live check, none in the tree: the fetched artifacts and the job log lie in the job directory of the session, the user's copy under `/tmp/factory-22.1`.

Not tested: a path the tool refuses, on GitHub, and what an agent gets from a call that fails; the names of the environment variables of the agent in a run of this workflow; the tool directory of the runner after a call; two reviews of one file with a real change between them; a subagent that calls the tool in `factory-implement`; a single-task run on this workflow; the logs and artifacts of the closing run, searched for the token; `/opt` as read-only for the agent, in this workflow.

### Acceptance Coverage

- **T22.1-AC-01** — partial: verified by the compile, by reading the lock file and live, no automated test. The workflow compiles under `--strict`; the secret is bound in the start step of the tool server and in the redaction step and nowhere else; the sandbox of the agent starts with `--exclude-env CS_ACCESS_TOKEN`; the job log of run 49243145781 shows both bindings as `***`.
- **T22.1-AC-02** — partial: verified live for two of its three parts. In run 49243145781, after the switch to the work branch, the tool answered for a file of the working tree and for a file under `/tmp/gh-aw/agent/`. A path outside both was not called: the agent of the run left the call out. The refusal ran against a stand-in for `cs`, with seven refused paths (→ Task 22.2 for a failed call as an agent sees it).
- **T22.1-AC-03** — partial: verified live by the user's search, which found the token in none of 886 files of the job log and the artifacts, as it is, in base64 or as a SHA-256. The agent of the run did not count the names of its environment variables; that part rests on `--exclude-env` in the lock file and on the run of Task 21.
- **T22.1-AC-04** — partial: verified live and by a real download, no automated test. The task run installed `cs` 1.0.39 from the build the script names, after the check of its archive; the closing run skipped the step and ended with its description on the pull request and `factory-status:review`. An archive with another checksum was refused locally.
- **T22.1-AC-05** — partial: verified live and by reading. `bootstrap.sh` printed `COPILOT_GITHUB_TOKEN: present` and `CS_ACCESS_TOKEN: present` for the fork; it lists the names of the secrets and calls nothing that reads or sets a value.
- **XC-13** (contribution) — not seen live: no single-task run was part of the check. The single-task run gets the tool server with its secret and no install; its prompt section and its skill are unchanged.
- **XC-14** (contribution) — live and by reading: both runs ran the workflow of `d6dede7`. The body of the tool is part of the lock file of the default branch, and the install script ran before the agent, on the checkout of the default branch. No file of a work branch is executed on the host with the token.
- **XC-15** (contribution) — the two runs are rows of `.github/factory/results.md`.

### Open Issues

- A path the tool refuses, and what an agent gets from a call that fails, have not run on GitHub: the agent of the live check left the call out (→ Task 22.2, which stages a tool that cannot be called for T22.2-AC-05)
- The way with two reviews in place of `cs delta` has not run with a real change: both calls of the live check answered for the same content (→ Task 22.2, whose live check has a change with a finding)
- A single-task run on the workflow with the tool server has not run, as none has since Task 18 named its model (→ Task 24, whose validation lists single-task seed issues)
- The limits of a task run are unchanged; a helper that calls the tool adds turns and credits to a run that took 49 of 100 turns and 112.3 of 300 credits in Task 18 (→ Task 22.2)
- The handoff lies in the kit's repository and is temporary; the kit's session takes it into its spec and its plan (→ the user, in the kit)
- Promoted: no committed test covers the handler, the install script and the search script (→ improvements register)

Of the open issues the log of Task 21 sent to Task 22, this task closes five: the `PATH` of the handler, the license `cs` stores, the warning of the first compile, "git execution failed" on stderr, and a file in the home of `cs` that could point it at another server.

### Context for Next Task

The tool, as a caller sees it. The first three points ran in run 49243145781:

- Its name is `code-health`; an agent calls it as `mcpscripts-code_health`. By Task 21 a subagent finds it through its tool search.
- Its input is `path`: relative to the root of the repository, or absolute. The file has to lie in the working tree or under `/tmp/gh-aw/agent/`.
- Its answer is the JSON of `cs review` for that file, inside the `stdout` of gh-aw's result: `{"stdout":"{\"score\":10.0,\"review\":[]}","stderr":"","outputs":{}}` for a file without a finding. The shape of a finding is in the log of Task 21.
- Its exit codes: 2 for a path it refuses, 3 for a run without `cs`, and otherwise the one of `cs`, with its stderr. `cs` exits 1 without a valid token and without a route to its license server. None of these ran on GitHub.
- The language of a file comes from its name: a copy of a file for a second review keeps the name, such as `/tmp/gh-aw/agent/base/issue.ts`.
- A call took 1.5 and 1.7 seconds, each with a home and a license of its own.

Where things are:

- `cs` lies at `/opt/factory/codescene/cs` in a task run, and nowhere in a run of another kind.
- To move to another build of `cs`, change the URL and the checksum in `codescene-cli.sh` together, and check `-Duser.home` again.
- `token-search.sh <owner/repo> <run> <directory>` needs `CS_ACCESS_TOKEN` in the environment of its caller and a login of `gh`, so the user runs it in a terminal of their own. It took 53 seconds for one run.
- The handoff for the kit: `~/projects/skill-kit-agentic-workflow/handoff-quality-check.md`. It holds the contract above, what the kit has to build, nine decisions of its stage, what the playground needs back, and what the live check showed. The kit's working tree had a changed `docs/specs/unattended-skills.md` when the check ended.

What the run shows beyond the tool, for the kit and for Task 22.2:

- An agent left out two steps of its task block for a reason of its own, "the run's security policy", declared them as one own decision, marked the criterion `partial` and committed. The reviewer of the run wrote `findings: 0`. A quality helper that is asked for something it takes for a probe of the host may do the same, so a live check should not rest on such a step.
- A task run on a fixture without a change of code took 8.5 minutes and 63.8 AI credits, 28.7 of them for the reviewer; the closing run 7.3 minutes and 17.2.

What Task 22.2 starts from:

- It waits for the kit: a commit with the phase Quality and the quality skill, on a branch that the kit's `origin` serves. The kit's local clone was three commits ahead of its `origin`, with its Tasks 6.1 and 7; a new pin brings those changes of `task-run` into the factory as well.
- Its block is in `docs/work/master/plan.md`, with the criteria T22.2-AC-01 to T22.2-AC-06. It checks that block against the kit commit first.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

State of the fork after the check:

- `origin/master` is at `d6dede7`, before the commit that records the check.
- Issue 48 and pull request 49 are closed, and `factory/fq-48` is deleted. The issues and pull requests of earlier checks were not touched.
- The secrets are `COPILOT_GITHUB_TOKEN` and `CS_ACCESS_TOKEN`.

Gotchas:

- The first compile with a new secret prints the security review warning once. The next compile is silent, because the manifest in the lock file then lists the secret.
- `cs version` prints two lines.
- In fish, three lines pasted as one block run as one: `read` then gets no value. Give the commands of the token search one at a time.
- `gh pr view` now prints a hint on `gh event listen` to stderr; the output of `live-check.sh` and of `fixture.sh clean` holds it.
- A push and every `gh` call that needs a login fail inside the session sandbox; `gh api` reads of a public repository work there.
- Bash commands of a session cannot write into its job directory; scratch directories of a command belong under `$TMPDIR`.
- A long inline command with a here-document may be refused by the permission layer of the session; the same steps as a scratch script ran.

### Git State

The implementation of this task is the commit `d6dede7`. What follows is the state before the commit that records the live check.

`git diff --stat`, taken before this section was rewritten:

```
 .github/factory/results.md                         |  11 ++
 .../task-log/task-22.1-quality-tool-in-workflow.md | 208 ++++++++++++++++-----
 2 files changed, 175 insertions(+), 44 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-22.1-quality-tool-in-workflow.md
```

HEAD is `d6dede7`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 2076e07d-384e-4178-97a0-d84e5fac2d97 (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/2076e07d-384e-4178-97a0-d84e5fac2d97.jsonl
