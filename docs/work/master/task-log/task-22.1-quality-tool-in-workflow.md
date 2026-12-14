# Task 22.1 — Give the implement workflow the tool of the quality check

### Task

Split Task 22 of the plan into 22.1 and 22.2, and built the part that needs no commit of the kit: `factory-implement` defines the tool `code-health`, which runs the CodeScene CLI on the host with a token the agent never sees, and installs that CLI before the agent of a task run starts.

### Status

DONE

This is the first wrap-up of the task, before its live check. The local part of the block is built and verified: instructions 1 to 6. Three parts need the commit of this task on `origin/master` and the user's go-ahead, and are not done: the live check on the fork (instruction 7) with its rows in `.github/factory/results.md`, and the handoff for the kit (instruction 8), which is to hold the contract of the tool as it ran. Until then no real `cs` was called through the handler, and T22.1-AC-02 and T22.1-AC-03 are open. A second wrap-up of this log records the live check. No independent review has been performed.

### Runtime model

The path of a call as it is built. Nothing of it has run on GitHub in this form; the probe of Task 21 ran its predecessor.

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

### Review Focus

- **Behavior claims:**
  - `factory-implement` compiles under `--strict` with the tool `code-health`. The lock file binds `secrets.CS_ACCESS_TOKEN` in the start step of the tool server and in the step that redacts the logs, and the command that starts the sandbox of the agent has `--exclude-env CS_ACCESS_TOKEN`.
  - The compiled handler returns the output of `cs` for a file of the working tree and for a file under the directory of the agent, refuses every other path with exit 2, and leaves no home behind. Seen against a stand-in for `cs`.
  - `codescene-cli.sh` installs `cs` 1.0.39 and refuses an archive with another checksum. The step that calls it has the condition `needs.transition_start.outputs.kind == 'task'` in the lock file.
- **Plan deviations:**
  - The block of Task 22 as approved → replaced by the blocks of Task 22.1 and Task 22.2 → the kit commit it depends on does not exist, and the block was too large for one task; user.
  - Instruction 2 → the handler also has an exit of its own for a run without `cs` → a call in a run of another kind should say what is missing.
  - Instruction 3 and Key Locations, "the report under `== secret ==`" → the heading is `== secrets ==` → it reports two.
  - Instruction 4 → the script also takes the token out of its environment and ends on a failed fetch → no program it starts needs the token.
  - Instructions 7 and 8, and the rows of `results.md` → not done in this wrap-up → they need the commit on `origin/master` and the user's go-ahead.
  - Size: the briefing named 8 files → 9 with `docs/improvements.md` and this log, without `results.md`, which follows.
- **Assumptions / choices:**
  - That `/opt` is read-only for the agent rests on the one run of Task 21 and on gh-aw's docs.
  - `/tmp/gh-aw/agent/` on the host is the directory the agent writes: the lock file mounts `/tmp/gh-aw` read-write at the same path. That its path resolves to itself on the host was not seen.
  - Every call gets a license of its own from CodeScene's server. Task 21 saw a first call with an empty home succeed; several such calls in a row were not seen.
  - The `if:` of a step of the agent job can read `needs.transition_start.outputs.kind`: the agent job needs that job, and the prompt reads the same output. It was compiled, not run.
  - `-Duser.home` is a property of the runtime `cs` is built with and not an option its help names; it was seen with version 1.0.39.
- **Scope notes:**
  - The tool server and the binding of its secret are part of every run of `factory-implement`, the single-task run and the closing run included. Those runs install no `cs`.
  - `docs/work/master/plan.md` changes in the block of Task 22 and in the four lines XC-12 to XC-15.
  - `factory-plan` and its lock file are unchanged.
  - No state outside the repository changed. The session downloaded the archive of `cs` once and read the kit's repository through the API.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the key `mcp-scripts` — the body of the handler: it runs on the host with the token, and every line of it answers one fact of Task 21.
  - `.github/workflows/factory-implement.lock.yml`, the lines that name `CS_ACCESS_TOKEN` — where the secret is bound and where it is kept out.
  - `.github/factory/token-search.sh`, the function `search` — what counts as a hit and what the control line shows.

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

### Acceptance Coverage

- **T22.1-AC-01** — partial: verified by the compile and by reading the lock file, no automated test. The workflow compiles under `--strict`; the secret is bound in the start step of the tool server and in the redaction step and nowhere else; the sandbox of the agent starts with `--exclude-env CS_ACCESS_TOKEN`.
- **T22.1-AC-02** — skipped: the live check has not run; it needs this commit on `origin/master` (→ Task 22.1, second wrap-up). Against a stand-in for `cs` the handler takes a file of the working tree and one under the directory of the agent and refuses a path outside both.
- **T22.1-AC-03** — skipped: the live check has not run (→ Task 22.1, second wrap-up). The lock file keeps the secret out of the environment of the agent, and the search script is tested with a dummy token.
- **T22.1-AC-04** — partial: the install by URL and checksum is verified by a real download and by an archive with another checksum. "In a task run only" is the condition of the step in the lock file; a closing run without `cs` has not run (→ Task 22.1, second wrap-up).
- **T22.1-AC-05** — partial: verified by reading. The script lists the names of the secrets with `gh secret list` and prints one line per name; it calls nothing that reads or sets a value. It has not run against the fork since the change.
- **XC-13** (contribution) — not seen live. The single-task run gets the tool server with its secret and no install; its prompt section and its skill are unchanged.
- **XC-14** (contribution) — by reading: the body of the tool is part of the lock file of the default branch, and the install script runs before the agent, on the checkout of the default branch. No file of a work branch is executed on the host with the token.
- **XC-15** (contribution) — open: the rows of the live check follow it.

### Open Issues

- The live check of instruction 7, its rows in `.github/factory/results.md`, and the handoff for the kit of instruction 8 (→ Task 22.1, after the push and the user's go-ahead)
- A single-task run on the workflow with the tool server has not run, as none has since Task 18 named its model (→ Task 24, whose validation lists single-task seed issues)
- The limits of a task run are unchanged; a helper that calls the tool adds turns and credits to a run that took 49 of 100 turns and 112.3 of 300 credits in Task 18 (→ Task 22.2)
- The way with two reviews in place of `cs delta` has not run with a real change: the live check calls the tool on a file and on a copy of it, not on two versions (→ Task 22.2, whose live check has a change with a finding)
- Promoted: no committed test covers the handler, the install script and the search script (→ improvements register)

Of the open issues the log of Task 21 sent to Task 22, this task closes five: the `PATH` of the handler, the license `cs` stores, the warning of the first compile, "git execution failed" on stderr, and a file in the home of `cs` that could point it at another server. What an agent gets from a call that fails is part of the live check.

### Context for Next Task

The tool, as a caller sees it:

- Its name is `code-health`; by Task 21 an agent sees it as `mcpscripts-code_health`, and a subagent finds it through its tool search.
- Its input is `path`: relative to the root of the repository, or absolute. The file has to lie in the working tree or under `/tmp/gh-aw/agent/`.
- Its answer is the JSON of `cs review` for that file, `{"score": …, "review": […]}`, inside the `stdout` of gh-aw's result `{"stdout": …, "stderr": …, "outputs": {}}`.
- Its exit codes: 2 for a path it refuses, 3 for a run without `cs`, and otherwise the one of `cs`, with its stderr. `cs` exits 1 without a valid token and without a route to its license server.
- The language of a file comes from its name: a copy of a file for a second review keeps the name, such as `/tmp/gh-aw/agent/base/issue.ts`.

Where things are:

- `cs` lies at `/opt/factory/codescene/cs` in a task run, and nowhere in a run of another kind.
- To move to another build of `cs`, change the URL and the checksum in `codescene-cli.sh` together, and check `-Duser.home` again.
- `token-search.sh <owner/repo> <run> <directory>` needs `CS_ACCESS_TOKEN` in the environment of its caller and a login of `gh`, so the user runs it in a terminal of their own.

The live check, as proposed to the user. The text of the task block is not approved yet:

1. Push `master`; `./.github/factory/bootstrap.sh lutzleonhardt/jira-clone-angular` reports `CS_ACCESS_TOKEN: present`.
2. `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new`, then one commit on the work branch of the fixture that replaces its plan. The task of that plan appends the line to the notes file, copies `src/app/project/utils/issue.ts` to `/tmp/gh-aw/agent/base/issue.ts`, calls `code-health` with `src/app/project/utils/issue.ts`, with `/tmp/gh-aw/agent/base/issue.ts` and with `/etc/hostname`, each call in a turn of its own, counts the names of its environment variables that hold `CS_` or `CODESCENE`, and records the calls with their answers under `### Test Evidence` of its log.
3. `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> implement plain 2`: the task run and the closing run, about 63 and 16 to 21 AI credits by the rows of the issues 43 and 45.
4. The user runs `token-search.sh` on the task run; then `fixture.sh … clean <issue>`.
5. The rows of `results.md`, the second wrap-up, and the handoff file in the kit's repository.

What the handoff for the kit has to hold, by instruction 8: the contract above as it ran; the way with two reviews, and that a finding only in the review of the changed file, or there with a worse value in `details`, is one the change introduced; what a helper gets from a call that fails; and from the log of Task 21 what is the kit's: a helper without a `model` argument has not run, and a helper on `claude-opus-5.5` cost 23.5 AI credits for one call and a note.

Facts for whoever builds on this:

- The local branch is one commit ahead of the `origin/master` the clone knows: `ef06f85`, the record of Task 21.
- The kit's local clone is three commits ahead of its `origin`, with its Tasks 6.1 and 7. A new pin brings those changes of `task-run` into the factory together with the quality stage.

Gotchas:

- The first compile with the new secret prints the security review warning once. The next compile is silent, because the manifest in the lock file then lists the secret.
- `cs version` prints two lines.
- Bash commands of a session cannot write into its job directory; scratch directories of a command belong under `$TMPDIR`.
- A long inline command with a here-document may be refused by the permission layer of the session; the same steps as a scratch script ran.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |   2 +
 .github/factory/bootstrap.sh                 |  17 ++-
 .github/workflows/factory-implement.lock.yml | 194 +++++++++++++++++++++++++--
 .github/workflows/factory-implement.md       |  60 +++++++++
 docs/improvements.md                         |   1 +
 docs/work/master/plan.md                     | 102 +++++++++++---
 6 files changed, 339 insertions(+), 37 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/bootstrap.sh
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? .github/factory/codescene-cli.sh
?? .github/factory/token-search.sh
?? docs/work/master/task-log/task-22.1-quality-tool-in-workflow.md
```

HEAD is `ef06f85`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 2076e07d-384e-4178-97a0-d84e5fac2d97 (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/2076e07d-384e-4178-97a0-d84e5fac2d97.jsonl
