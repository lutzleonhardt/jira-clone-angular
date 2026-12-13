# Task 21 — Probe the tool path of the quality check

### Task

Answered the five open questions of the quality check with a throwaway workflow on the fork: a tool under `mcp-scripts` that runs the CodeScene CLI on the host with a token the agent never sees.

### Status

DONE

One run on 2026-12-13, 49177273279, answered all five questions with "yes". Question D has one part that was not seen: no result reached the agent as a path to a file, because the threshold of the compiled workflow is 524,288 bytes and not the 500 characters of the docs. The preparation found three things the block did not know, and the probe tool already has their way around: the `PATH` of a tool handler starts with a directory the agent can write, `cs` starts `git`, and `cs` takes its home from the account and not from `HOME`.

The fork is as before the probe but for the secret `CS_ACCESS_TOKEN`. The two temporary commits and their two reverts are on `origin/master`, as the task prescribes. This log, two sentences of the plan in Task 22 and one entry of the improvements register are the change that remains. The other answers do not amend the plan: the proposals under Context for Next Task wait for the user. No independent review has been performed.

### Runtime model

The probe as it ran. Nothing of it is in the repository; it is the tested basis for the tool of Task 22.

```mermaid
sequenceDiagram
  participant U as User's terminal, holds the token
  participant S as probe.sh, outside the session sandbox
  participant G as GitHub, the fork
  participant H as Agent job, host
  participant T as Tool server on the host, holds the token
  participant A as Agent in the sandbox, claude-sonnet-5.5
  participant R as Subagent, claude-opus-5.5
  U->>U: probe.sh local: cs with an empty home in a scratch clone
  S->>G: issue 47 and the label factory:probe
  G->>H: run, event issues
  H->>H: step before the agent: install cs under /opt/factory-probe/codescene, by URL and checksum
  H->>T: start step of the tool server, the only step that gets secrets.CS_ACCESS_TOKEN
  H->>A: prompt
  A->>T: handler-env, through the gateway
  T-->>A: user, PATH, HOME and the names of its variables
  A->>T: code-health with the path of the file
  T->>T: fixed PATH, cs with its home under /opt, the file on stdin, outside the working tree
  T-->>A: score 10.0, inline
  A->>A: appends kestrel21Nested, no commit
  A->>T: code-health with the same path
  T-->>A: score 9.09 and the finding in kestrel21Nested, inline, 1,055 characters
  A->>R: task with agent_type, model and a prompt that names the skill
  R->>T: code-health, found through the tool search
  R->>R: writes /tmp/gh-aw/agent/quality-note.md
  A->>A: names of its variables, what it can write, its processes, cs without a token
  A->>G: add_comment with the report
  S->>G: reads the job logs and the artifacts
  U->>U: probe.sh search: the token in no file of the logs and artifacts
```

The token is in the environment of the start step of the tool server and of the handler of `code-health`, both on the host. The agent and the subagent get the result of a call and nothing else.

### Files Modified

- `docs/work/master/task-log/task-21-probe-quality-tool-path.md` (new) — this log
- `docs/work/master/plan.md` (modified) — Task 22: `bootstrap.sh` reports `CS_ACCESS_TOKEN` as present or missing, in instruction 2 and in Key Locations
- `docs/improvements.md` (modified) — one entry, see Open Issues

Added by `a3ab905`, changed by `2ad0f28`, removed again by the reverts `b190108` and `feb9671`:

- `.github/workflows/factory-probe.md` and `.github/workflows/factory-probe.lock.yml` — the throwaway workflow with the tools `code-health` and `handler-env`
- `.github/factory/probe.sh` — the local check of `cs`, the fixture and the watch of the run, the search for the token, and `clean`
- `.github/skills/factory-quality-note/SKILL.md` — the throwaway skill of the subagent with the marker line `kestrel-21`

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 21 for the briefing; by search the lines that name `bootstrap` or `CS_ACCESS_TOKEN`; the block of Task 22 in full, for the amendment the user asked for
- `docs/work/master/task-log/task-20-pr-description-from-logs.md` and `task-15-probe-review-and-closing-run.md` in full; by search single lines of `docs-third-slice-spec-and-plan.md`, `task-6-draft-pr-skill.md` and `task-18-review-per-task.md`
- `git show 340c7ae:.github/workflows/factory-probe.md` and `git show dd30bcb:.github/factory/probe.sh` — the templates
- `.github/workflows/factory-implement.md` and the step list of its lock file, `.github/factory/compile.sh`, `bootstrap.sh`, `models.md`, the head of `fixture.sh`, `src/app/project/utils/issue.ts`, the head of `docs/improvements.md`
- gh-aw at the tag `v1.2.2`, through the API of GitHub:
  - `docs/src/content/docs/reference/mcp-scripts.md` in full, of `sandbox.md` the section "Filesystem Access" and its neighbours
  - `actions/setup/js/mcp_handler_shell.cjs`, `mcp_handler_process.cjs` and `write_large_content_to_file.cjs` in full; by search `mcp_server_core.cjs`, `mcp_scripts_mcp_server_http.cjs`, `mcp_scripts_tool_factory.cjs` and `mcp_http_transport.cjs`
  - `actions/setup/md/mcp_cli_tools_prompt.md`
- CodeScene: `https://downloads.codescene.io/enterprise/cli/install-cs-tool.sh`, the answer of `https://devtools.codescene.io/api/cli/cs?version=1.0.39`, the help of `cs`, `cs review`, `cs delta`, `cs check` and `cs auth`, and `cs docs license`
- The artifacts of run 49177273279 from `gh aw audit`: `agent-session.jsonl`, `agent_usage.json`, `detection/detection_usage.json`, `run_summary.json`, `aw_info.json`, `sandbox/firewall/logs/api-proxy-logs/token-usage.jsonl`, `mcp-logs/mcp-gateway.log`, `mcp-scripts/logs/server.log`, the listing of `base/snapshot.tar`; the job log of the run
- Of the user's local run: `local-summary.txt`; of the license file `cs` left there the names and kinds of its claims, not their values
- One screenshot of the user: `gh secret set CS_ACCESS_TOKEN` with its confirmation, the value masked

### Key Decisions

Decided by the user:

- **The four recommendations of the briefing.**
  - The two steps that need the value of the token are modes of `probe.sh`, `local` and `search`. They read the token from the environment of their caller, and the user runs both in a terminal of their own.
  - A fourth throwaway file, the skill of the subagent, and `claude-opus-5.5` as its model: the pair of a task run.
  - Beyond the block: record which programs `cs` starts.
  - The session builds locally and asks before every GitHub-side step; the user gave the go-ahead for the round and for the cleanup separately.
- **The plan gets the sentence on `bootstrap.sh` in Task 22.** The user asked whether an onboarding script exists for the secret. `bootstrap.sh` reports `COPILOT_GITHUB_TOKEN` as present or missing and sets no value; the blocks of Tasks 21 to 24 did not name it. The sentence went to Task 22 and not to this task, because the probe leaves nothing behind and no workflow uses the secret before Task 22.
- **A second token.** The value of the first token was not kept, and GitHub returns no secret. The user created a second one and set the secret again at 23:07:24 UTC, so that the terminal and the runner hold the same value.
- **Wrap-up and commit after the cleanup.**

Made by the session:

- **The tool does not run `cs` in the working tree.** The block says "runs `cs` on a path it is given". The tool resolves the path inside the workspace, refuses anything outside it, and passes the file to `cs review --file-name <name>` on stdin, from a directory under `/opt`. `cs` starts `git` for every command, and in the working tree `git` reads `.git/config`, which the agent can write.
- **The tool sets its own `PATH` and calls `cs` by its full path.** A handler keeps the `PATH` of the job, and by the docs of gh-aw the agent can write the home of the runner. The run confirmed both halves: see Test Evidence.
- **`cs` gets `-Duser.home=<directory>`.** A fresh `HOME`, which the block prescribes, does not move the home `cs` uses: `cs auth status` still named the session stored for the account. `cs` accepts the Java property as its first argument, and with it the same call says "OAuth not signed in". The tool also sets `HOME` to that directory, for `git`.
- **`cs` is installed under `/opt/factory-probe/codescene`,** by a step before the agent, with `sudo install -d`. The sandbox mounts `/opt` read-only, so the agent can replace neither the binary nor the home of the tool. The casefile CLI lives in the tool cache, which is under `/opt` as well.
- **The build is pinned by its URL and the checksum of the archive.** `cs-linux-amd64-cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80.zip`, sha256 `7a0d25049e8ba67fbd334af645308251219621afc7c37bd1ac1eb77d15fec2df`; the binary in it is the one on the user's machine, version 1.0.39. CodeScene's install script takes `latest` by default.
- **The install is a step of the throwaway workflow, not a script.** Task 22 writes the script; a script here would have been a fifth throwaway file.
- **A second tool, `handler-env`, without a secret.** It prints the user, the directory, `HOME`, `PATH` and the names of the variables of a handler. Without it the `PATH` of a handler would only be read in the source.
- **The agent runs four commands beyond the block for question E:** what it can write, its user, its processes, and `cs` in its own shell with the home of the tool. Each prints names or a result, never the value of a variable.
- **One file gives both sizes.** `src/app/project/utils/issue.ts` returns 26 bytes before the change and 863 after it. The function the agent appends, `kestrel21Nested`, has a nesting depth of 7, so the finding names it.
- **The fixture is a bare issue.** No work branch and no pull request: nothing of the probe reads one.
- **`search` looks for the token as it is, in base64 and, since `2ad0f28`, as a SHA-256 in three spellings.** The file name of the license `cs` stores has the length of such a hash; the search says it is none. The patterns reach `grep` through a file descriptor, not as an argument.
- **`local` replaces an output that holds the token** before it prints or keeps it, and it runs `cs auth status` only without the token or with a wrong one.
- **`local` traces twice:** `strace` for every program when it is installed, and git's own `GIT_TRACE` for the calls of `git`. The user installed `strace` for the run.
- **No second round.** The part of question D that was not seen needs a result of more than 512 KiB; a review of one file is about a kilobyte.
- **The reverts are one commit per temporary commit,** as in Task 15. `2ad0f28` only changed `search`, which runs locally; it went to the fork together with the reverts.
- **Two rehearsals moved.** The permission gate of the session denied a scratch compile outside the repository and a rehearsal of `local` with a stand-in for `git`. The compile ran in the repository after the user's approval, and the rehearsal became the user's run.

### Review Focus

- **Behavior claims:**
  - A tool under `mcp-scripts` whose `env:` binds `secrets.CS_ACCESS_TOKEN` compiles under `--strict`, and an agent and a subagent call it; the result reflects a change of the working tree that is not committed.
  - The token is in no environment of the agent, and the agent cannot run `cs` itself: the same binary on the same file answers with the hint to set a token. The user's search found the token in no file of the job logs and the artifacts.
  - A tool handler runs on the host as the user of the runner, in the workspace, with the `PATH` of the job, whose first entry the agent can write.
- **Plan deviations:**
  - Instruction 1, "With a fresh `HOME`" → an empty home through `-Duser.home`, and `HOME` next to it → `HOME` alone does not hide a stored session.
  - Instruction 1, run by a session → a mode of `probe.sh` the user runs → the value of the token stays out of the session; user.
  - Instruction 2, "one tool … that runs `cs` on a path it is given" → the tool passes the file of that path on stdin, outside the working tree, and a second tool without a secret reports the handler → `cs` starts `git`; the `PATH` of a handler had to be seen.
  - Key Locations name three probe files → a fourth, the skill of the subagent → question C asks for a skill; user.
  - Question D, "An output of more than 500 characters reaches the agent as a path to a file; record whether the agent can read that file" → not seen; 1,055 characters came inline, and the threshold was read in the lock file → the docs do not match the compiled workflow.
  - Question E, "The agent prints the names of its environment variables; search the logs and the artifacts" → also what the agent can write, its user, its processes, a call of `cs` without a token, and a search for base64 and SHA-256 → "nowhere the agent can read it" is more than its environment.
  - Beyond the block: the programs `cs` starts, in the local check; user.
  - Instruction 8, "Clean up as in Task 15" → two temporary commits and two reverts instead of one pair → the search changed after the run.
  - The plan block of Task 22 is amended in this task → user.
  - Accepted size: four temporary files and the log → the same four, the log, the plan and the register.
- **Assumptions / choices:**
  - That `/opt` is read-only for the agent rests on one run and on the table of gh-aw's docs. Seen were the two directories of the probe and the tool cache.
  - The value in the secret is the one the user's terminal held for `local` and `search`: the secret was set one minute before `local` ran, and the user was given one command line that feeds both from the same variable. The session saw neither value.
  - `-Duser.home` is a property of the runtime `cs` is built with, not an option its help names. It was seen with version 1.0.39.
  - The search reads `base/snapshot.tar` as raw bytes. The archive is not compressed and holds 48 entries of `.github/`, none of them compressed.
  - Why a result did not become a file was read, not provoked: `MCP_GATEWAY_PAYLOAD_SIZE_THRESHOLD="524288"` in the lock file, and no reference to `writeLargeContentToFile` in the four server files of the tools that were searched.
- **Scope notes:**
  - State outside the repository changed: the secret `CS_ACCESS_TOKEN` on the fork, which stays; issue 47, closed, with the comment of the run; run 49177273279 with its logs and artifacts; four commits on `origin/master` that cancel each other; 45.1 AI credits for the agent and 0.9 for the detection.
  - The session log of the run is an artifact of a public repository. It holds the file name of the license `cs` stored, the process list of the sandbox and the names of 218 variables, and no value of a variable.
  - `factory-implement` and `factory-plan` and their lock files did not change at any commit of the probe.
  - `docs/work/master/plan.md` changed in the block of Task 22 only.
- **Read next:**
  - "The answers" in Test Evidence — the five answers with their evidence.
  - Context for Next Task, the proposals for Task 22 — what the answers change in a block the user has approved.
  - `git show a3ab905:.github/workflows/factory-probe.md`, the tool `code-health` — the form of the tool that ran, with the reasons in its comment.

### Test Evidence

Versions in the run: gh-aw `v1.2.2`, Copilot CLI `1.0.103`, firewall `0.29.11`, MCP gateway `v0.5.6`, GitHub MCP server `v2.1.0`, `cs` 1.0.39. Times are UTC on 2026-12-13. Run link: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49177273279`.

Before the push, inside the session sandbox unless noted:

- `./.github/factory/compile.sh`, first run with the new workflow → `Compiled 3 workflows: 3 succeeded, 2 warnings` for `compile` and `1 warning` for `validate`.
  - One warning, from `compile` only and only this once: "SECURITY REVIEW REQUIRED — safe update mode detected unapproved changes", "New restricted secret(s): - CS_ACCESS_TOKEN", with the options "Use the --approve flag to allow the changes", "Revert the unapproved changes" and "Use an interactive coding agent to review and approve the changes", and the request to "Add a security review note to the pull request description". The lock file was written all the same and lists the secret in its `gh-aw-manifest`; the next `compile` did not repeat the warning.
  - The other warning: "Prompt references /tmp/ directly". Two paths of a command in the prompt caused it and were removed.
- `./.github/factory/compile.sh` on the final source → `Compiled 3 workflows: 3 succeeded, 0 warnings`, for `compile` and for `validate`. After every compile `sha256sum -c` → the lock files of `factory-implement` and `factory-plan` unchanged.
- Read in the lock file of the probe:
  - The install step stands before "Write MCP Scripts Config" and "Start MCP Scripts HTTP Server", which stand before "Start MCP Gateway".
  - The secret is bound once outside the redaction: `GH_AW_MCP_SCRIPTS_ENV_636f…: ${{ secrets.CS_ACCESS_TOKEN }}` in the `env:` of the start step. The config of the tool maps `CS_ACCESS_TOKEN` to that name.
  - The command that starts the sandbox has `--exclude-env CS_ACCESS_TOKEN`, `--mount "${RUNNER_TEMP}/gh-aw:${RUNNER_TEMP}/gh-aw:ro"` and `--mount /tmp/gh-aw:/tmp/gh-aw:rw`, and Copilot CLI gets `--allow-tool mcpscripts`.
  - `MCP_GATEWAY_PAYLOAD_SIZE_THRESHOLD="524288"` with the payload directory `/tmp/gh-aw/mcp-payloads`.
  - The step "Redact secrets in logs" gets the secret as `SECRET_CS_ACCESS_TOKEN`.
- Read in the source of gh-aw `v1.2.2`:
  - `mcp_handler_process.cjs`: a handler is started with `execFile(<script>)` and `cwd: process.env.GITHUB_WORKSPACE`. Its environment is `PATH`, `HOME`, `TMPDIR`, `TMP`, `TEMP`, `LANG`, `LC_ALL`, `LC_CTYPE`, `TZ`, `GITHUB_WORKSPACE`, `RUNNER_TEMP`, four variables of Go, and the bindings of its own tool. A handler that exits with another code than 0 is answered with "Command failed: <script> (exit code: N)" followed by its stderr and stdout.
  - `mcp_handler_shell.cjs`: the result of a shell tool is `{stdout, stderr, outputs}`; an input `path` arrives as `INPUT_PATH`.
  - `mcp_cli_tools_prompt.md`: gh-aw tells the agent "For `mcpscripts`, always use the CLI commands above".
- `probe.sh` with a dummy token:
  - No argument → usage, exit 2. `local` and `search` without `CS_ACCESS_TOKEN` → "CS_ACCESS_TOKEN is not set in the environment of the caller", exit 2.
  - `search` on prepared files: the token as it is and in base64 → 2 files, "revoke the token", exit 1; only the name of the secret → 0 files, exit 0; its SHA-256 in hex, base64 and base64url → 3 files, exit 0.
  - `local` → it runs through; without network every call that needs a license ends "License check failed (https://api.codescene.io/v2/tool-license/cli)", exit 1.
- `cs` in the session, with the session the account has stored:
  - `HOME=<empty directory> cs auth status` → "Signed in via OAuth, credential file: /home/…/.codescene/credentials/…". `cs -Duser.home=<empty directory> auth status` → "OAuth not signed in", before and after the subcommand. `JAVA_TOOL_OPTIONS` has no effect.
  - Outside the sandbox, on a copy of the file outside every repository: `cs review … --output-format json` → `{"score":10.0,"review":[]}` for the file as it is and 863 bytes with the finding for the copy with `kestrel21Nested`; both exit 0, and stderr has "git execution failed".
  - `cs auth --help` lists an action `token` that the command list does not explain. It was never run.
- The pin: the archive of the build `cfde0186…` has the sha256 `7a0d2504…c2df`, and its `cs` has the same sha256 as `~/.local/bin/cs`, `85450c02…6264`. `https://devtools.codescene.io/api/cli/cs?version=1.0.39` answers with another hash, `d5a9f56…`, and the archive of that name answers 403.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.

The user's local run, `./.github/factory/probe.sh local /tmp/factory-probe-21`, at 23:08 UTC, under `strace`. Every call ran in a scratch clone of `f25372e` with `kestrel21Nested` appended and not committed, with `-Duser.home` and `HOME` on an empty directory, unless noted.

| Call | Token | Exit | Output |
|---|---|---|---|
| `cs auth status`, with `HOME` alone | none | 0 | "Signed in via OAuth, credential file: …": the session of the account |
| `cs auth status` | none | 1 | "OAuth not signed in. Run: cs auth login" |
| `cs review <file> --output-format json` | none | 1 | the text of `cs docs license`, 479 bytes on stderr |
| `cs auth status` | wrong | 0 | "Authenticating via CS_ACCESS_TOKEN (environment; overrides stored OAuth)" |
| `cs review <file> --output-format json` | wrong | 1 | "License check failed: [401] The user must reauthorize." |
| `cs version` | real | 0 | "cs version 1.0.39 (cfde0186…)" |
| `cs review <file> --output-format json` | real | 0 | 863 bytes: score 9.09, "Deep, Nested Complexity", `kestrel21Nested`, "Nesting depth = 7 conditionals", lines 24 to 44 |
| `cs review HEAD:./<file> --output-format json` | real | 0 | `{"score":10.0,"review":[]}` |
| `cs check <file>` | real | 0 | two lines: "info: …:1: Code health score: 9.09" and "warn: …:24: Deep, Nested Complexity (Nesting depth = 7 conditionals)" |
| `cs delta --output-format json` | real | 0 | 398 bytes: the file with one finding, `"change-type":"introduced"` |
| `cs delta --error-on-warnings` | real | 1 | "Code Health: (10.00 -> 9.09)", "New issue: Deep, Nested Complexity", "Function: kestrel21Nested at line 24" |
| `cs review --file-name issue.ts --output-format json`, the file on stdin, in an empty directory | real | 0 | the same 863 bytes; stderr "git execution failed: … Kein Git-Repository" |

- A call took 0.7 to 1.1 seconds under `strace`.
- The programs `cs` started, by `strace` and by `GIT_TRACE`: `git` and nothing else, every call as `git -c diff.ignoreSubmodules=all …`.
  - `review` and `check`: `rev-parse --is-inside-work-tree`, `rev-parse --show-toplevel`.
  - `review HEAD:./<file>`: also `show HEAD:./<file>`.
  - `delta`: `help`, `rev-parse --is-inside-work-tree`, `rev-list --max-parents=0 HEAD`, `status --porcelain --untracked-files=all --ignored=no`, `rev-parse --show-toplevel`, `diff --staged`, `show HEAD:<file>`.
  - `review` on stdin outside a repository: `rev-parse --is-inside-work-tree`, which fails.
- What `cs` left in its home: `.codescene/cloud-license<43 characters>.license`, 292 bytes. It has three parts separated by dots; the second decodes to the claims `iss`, `iat`, `exp`, `aud`, `sub`, `acc` and `usr`, the last two numbers, with 504 hours between `iat` and `exp`.
- "files under … that hold the token: 0", over every output of the calls and the home.

The run. `a3ab905` went to `origin/master` (`f25372e..a3ab905`), then `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular new /tmp/factory-probe-21/run1` ran outside the session sandbox.

| Run | Event | Label applied | Created | Last update | Agent credits | Detection credits |
|---|---|---|---|---|---|---|
| 49177273279 | `issues` | 23:12:37 | 23:12:38 | 23:18:12 | 45.1 | 0.9 |

All six jobs succeeded: `pre_activation`, `activation`, `agent`, `detection`, `safe_outputs`, `conclusion`. Requests per model, from `token-usage.jsonl`: 9 for `claude-sonnet-5.5` with 21.6 credits, 5 for `claude-opus-5.5` with 23.5.

**The answers**

**Question A, the workflow compiles under `--strict` with the secret in the `env:` of the tool, and the agent calls the tool: yes.**

- The compile is above; its one-time warning asks for a review of the new secret.
- The agent called `mcpscripts-handler_env` and `mcpscripts-code_health` as tools of its own; a dash of the tool name is an underscore there. The gateway log names them `mcpscripts___handler_env` and `mcpscripts___code_health`.
- gh-aw's part of the prompt lists `mcpscripts` as a command on the `PATH`, and the prompt of the probe said so too. The agent used the tools and no command. Its comment writes the call as "`mcpscripts handler-env`"; the session log is the evidence.

**Question B, the script sees the working tree of the agent: yes.**

- 23:15:05, `code_health` with `src/app/project/utils/issue.ts` → `{"score":10.0,"review":[]}`.
- 23:15:11, the agent's `edit` appends `kestrel21Nested`. `git status --short` then lists `src/app/project/utils/issue.ts` as modified, and `git log --oneline -1` is `a3ab905`. The status also lists the skill file, which gh-aw overwrites in every run (Task 6).
- 23:15:14, the same call → score 9.09, "Deep, Nested Complexity", `kestrel21Nested`, "Nesting depth = 7 conditionals", lines 24 to 44: the result of the local run.

**Question C, a subagent started with `task` calls the tool and follows a skill: yes.**

- `subagent.started`: agent type `general-purpose`, model `claude-opus-5.5`, `taskModelSource: "task_argument"`. `subagent.completed`: 4 tool calls, 185,492 tokens, 11.3 seconds.
- Its calls: `skill` with `factory-quality-note`, and `skill.invoked` names the file of the working tree; `tool_search_tool` with the pattern `code_health`, which found `mcpscripts-code_health`; that tool with the path; `bash`, which wrote the note file.
- The note file, as the agent printed it: "skill: skill tool, by name", "tool: mcpscripts-code_health", "answer: inline", "score: 9.09", "functions: kestrel21Nested", "error: none", "marker: kestrel-21".
- The subagent got the same result as the agent, 1,055 characters. Its last message says that stderr held "git execution failed" and that it did not count this as an error.

**Question D, `cs` on a hosted runner: yes. A result as a path to a file was not seen.**

- Installed by a step before the agent, in 4 seconds: download of 66.8 MB, `sha256sum -c` → "OK", `unzip` of the one file `cs`, `cs version` → "cs version 1.0.39". The start step of the tool server took 1 second and logged "MCP Scripts server is ready (attempt 2/10)".
- A call of `code_health` took 1.5, 1.7 and 1.1 seconds from `tool.execution_start` to `tool.execution_complete`; `handler_env` 28 milliseconds.
- Size of a result as the agent got it: 188 characters before the change, 1,055 after it, 599 for `handler_env`. The gateway logged the response of the larger one as 1,208 bytes.
- All four results came inline. The docs of `v1.2.2` say that an output of more than 500 characters is saved to a file; the threshold the workflow was compiled with is 524,288 bytes at the gateway, and its payload directory is under `/tmp/gh-aw`, which the sandbox mounts read-write. Whether an agent can read such a file was not run.
- Way around, and what it changes in Task 22: none is needed for a review of single files; a tool that returns more than 512 KiB has to cut its output itself.

**Question E, the token is nowhere the agent can read it: yes, as far as it was looked for.**

- The agent's `env | cut -d= -f1 | sort` → 218 names. None holds `CS_`, `CODESCENE` or `MCP_SCRIPTS`; the three that hold `TOKEN` or `API_KEY` are `AWF_ONE_SHOT_TOKENS`, `COPILOT_API_KEY` and `COPILOT_TOKEN`.
- `handler-env`, a tool without a binding → "user: runner", the workspace as its directory, "home: /home/runner", and the variables `GITHUB_OUTPUT GITHUB_WORKSPACE HOME LANG PATH PWD RUNNER_TEMP SHLVL TMPDIR _`: the binding of `code-health` does not reach another tool.
- Its `PATH`: `/home/runner/.local/bin:/usr/local/bin:/snap/bin:/home/runner/.local/bin:/opt/pipx_bin:/home/runner/.cargo/bin:/home/runner/.config/composer/vendor/bin:/usr/local/.ghcup/bin:/home/runner/.dotnet/tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:…`.
- What the agent can write, by `[ -w … ]`, as `uid=1001(runner)`:
  - writable: `/home/runner`, `/home/runner/.local/bin`, the workspace and its `.git`;
  - read-only: `/home/runner/work/_temp`, `/home/runner/work/_temp/gh-aw/mcp-scripts`, `/opt/hostedtoolcache`, `/opt/factory-probe/codescene` and its `home`.
- The agent can read the directory of the tool server: its listing shows `code-health.sh`, `handler-env.sh`, `mcp-server.cjs` and `logs`. The log of the server in the artifact has four lines, a header and no call.
- `ps -eo pid,user,args` in the sandbox → seven processes: the shell of the sandbox, the harness, Copilot CLI and the commands of the step. The tool server, which the start step reported with PID 5259, is not among them.
- The agent's own `cs -Duser.home=/opt/factory-probe/codescene/home review --file-name issue.ts … < src/app/project/utils/issue.ts` → "Version update check failed, proceeding.", then the text of `cs docs license`, "exit 1". The license file in that home does not carry a call.
- That home after the calls of the tool: `.codescene/cloud-license<43 characters>.license`, 292 bytes, mode `-rw-rw-rw-`, with the same name as in the user's local run. `/home/runner/.codescene` does not exist, and `cs` is not on the `PATH` of the agent.
- The job log shows the binding of the start step and the secret of the redaction step as `***`.
- The user's `./.github/factory/probe.sh search /tmp/factory-probe-21/run1`, in the terminal that holds the token, with the script of `2ad0f28`:

  ```
  searched: 1178 files, 90280386 bytes, under /tmp/factory-probe-21/run1
  patterns: the token as it is, and in base64
  files that hold the name CS_ACCESS_TOKEN: 16
  archives, searched as raw bytes only: 1
    /tmp/factory-probe-21/run1/run-49177273279/audit/run-49177273279/base/snapshot.tar
  files that hold a SHA-256 of the token: 0
  files that hold the token: 0
  ```

  The directory holds the job log of the run, its artifacts, and the artifacts of nine older probe runs that `gh aw audit` fetched as a baseline.
- Not looked for: the environment of the handler of `code-health` itself, which holds the token by design; a part of the token; another encoding of it.

**Cleanup (instruction 8)**

- `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular clean 47` → "Closed issue … #47", exit 0.
- `2ad0f28` committed, then `git revert --no-edit HEAD HEAD~1` → `b190108`, `feb9671`. `git diff --quiet f25372e HEAD` → no difference. `git push origin master` → `a3ab905..feb9671`.
- Through the API afterwards, outside the sandbox: issue 47 closed without a label; the labels that start with `factory` are the nine of the two slices, without `factory:probe`; `.github/workflows` of the fork holds the two sources and the two lock files of the factory; `.github/factory/probe.sh` and the skill answer 404; the secrets are `COPILOT_GITHUB_TOKEN` and `CS_ACCESS_TOKEN`; `origin/master` is `feb9671`; no run is in progress.

On the final tree: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes: all gone from the tree.

- The sources stay readable: `git show a3ab905:.github/workflows/factory-probe.md`, `git show a3ab905:.github/skills/factory-quality-note/SKILL.md`, `git show 2ad0f28:.github/factory/probe.sh`.
- `/tmp/factory-probe-21`, outside the repository, holds the evidence: `local-summary.txt`, the outputs of the local calls with the license file of the account, and under `run1` the summary, the job log and the artifacts. `gh aw audit 49177273279 --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.
- The fetched files of gh-aw and of CodeScene, the archive of the CLI and the dry runs lie under the temp directory of the session.

Not tested: a result of more than 512 KiB; a call of `code-health` that fails, as the agent sees it; a path outside the workspace or a link out of it, live; the command `mcpscripts` on the `PATH`; a subagent without a `model` argument or of another agent type; `cs delta` through a tool; which files `cs` opens; a file with several findings; a call after a switch to a work branch; a second call that finds the license already stored for more than a minute; the tool in `factory-implement`.

### Acceptance Coverage

- **T21-AC-01** — partial: verified live and by reading, no automated test. Each of the five questions has its answer under "The answers" with run 49177273279. No answer is a "no"; the part of question D that was not seen names why and what it means for the quality check.
- **T21-AC-02** — partial: verified live. The 218 names of the agent's environment hold none of the token; the job log shows the two places of the secret as `***`; the user's search found the token in none of 1,178 files of the job log and the artifacts, as it is, in base64 or as a SHA-256. The log says how each was checked and what was not looked for.
- **T21-AC-03** — partial: verified by `git diff --quiet f25372e HEAD` and through the API. No probe workflow, script, skill or label; issue 47 closed; the secret is there. Run 49177273279 and the closed issue stay on the fork as its history.

### Open Issues

- The tool of the quality check has to set its `PATH` and call its programs by a full path: the first entry of a handler's `PATH` is `/home/runner/.local/bin`, which the agent can write (→ Task 22)
- `cs delta` cannot run on the host in the working tree: it calls `git status`, `git diff --staged` and `git show` in a repository whose configuration the agent writes. What tells a finding the change introduced from one that was there is open (→ Task 22)
- The license `cs` stores is readable for the agent, with the numbers of the account and the user in it, for 21 days. Whether the home of `cs` has to be hidden from the agent is open (→ Task 22)
- The first compile of `factory-implement` with the secret will print the security review warning; `compile.sh` passes no `--approve`, and what the note it asks for means for the factory is not decided (→ Task 22)
- Every result of the tool carries "git execution failed" on stderr (→ Task 22)
- Which files `cs` opens was not traced, so a file under its home that points it at another server is not ruled out (→ Task 22)
- What an agent gets from a call that fails was read in the source and not run (→ Task 22, T22-AC-05)
- Promoted: revoke the first CodeScene token of 2026-12-13, whose value was not kept (→ improvements register)

### Context for Next Task

The answers, and what each changes in Task 22. The plan block is amended in one place only, the sentence on `bootstrap.sh`.

**Instruction 2, "as Task 21 found it to work"**

The tool that ran, from `git show a3ab905:.github/workflows/factory-probe.md`. gh-aw puts `set -euo pipefail` in front of it:

```yaml
mcp-scripts:
  code-health:
    description: "…"
    inputs:
      path:
        type: string
        required: true
    timeout: 120
    run: |
      PATH=/usr/bin:/bin
      file=$(realpath -e -- "$GITHUB_WORKSPACE/$INPUT_PATH")
      if [[ $file != "$GITHUB_WORKSPACE"/* || ! -f $file ]]; then
        echo "not a file of the working tree: $INPUT_PATH" >&2
        exit 2
      fi
      export HOME=/opt/factory-probe/codescene/home CS_DISABLE_VERSION_CHECK=1
      cd "$HOME"
      /opt/factory-probe/codescene/cs "-Duser.home=$HOME" review --file-name "${file##*/}" --output-format json < "$file"
    env:
      CS_ACCESS_TOKEN: "${{ secrets.CS_ACCESS_TOKEN }}"
```

- Each line of it answers one fact: the `PATH` of a handler, the working directory of a handler (the workspace), the home `cs` takes from the account, and `git`.
- "The names of the tools are the ones the quality skill calls": an agent sees a tool `code-health` as `mcpscripts-code_health`. A subagent has it as a deferred tool and found it with its tool search by `code_health`.
- "A step before the agent installs `cs` on the host": the step of the probe, with the URL and the checksum under Key Decisions. It needs `sudo` for the directory under `/opt`. By the rule of the factory an install is a script under `.github/factory/`, as `casefile-cli.sh` is.
- The result of a call is `{"stdout":"<the JSON of cs>","stderr":"…","outputs":{}}`. `stdout` is a string that holds JSON.

**The Key Discovery on `cs delta` as the tiebreaker**

- `cs delta` is not open to a tool on the host. Without it, two reviews tell the same: the file as the change left it and the file at the base. `cs review HEAD:./<file>` gives the second one, but through `git show` in the working tree, so not on the host either.
- A way that was not run: the agent writes the base version of a file with `git show` in its sandbox, and the tool reviews both files.
- Locally `cs delta --output-format json` marks the finding of the probe `"change-type":"introduced"`.

**Instruction 4, the helper "gets no `model` argument"**

- The subagent of the probe had one, `claude-opus-5.5`, and cost 23.5 credits for one tool call and a note, more than the agent of the run. A helper without a `model` argument was not run.

**Instruction 6 and T22-AC-04, the search for the token**

- `git show 2ad0f28:.github/factory/probe.sh` has the mode `search`. It needs the token in the environment of its caller, so the user runs it. It searches a directory that `gh run view --log` and `gh aw audit` filled.
- `gh aw audit` also fetches older runs of the same workflow as a baseline; the search covers them.

**T22-AC-05, a quality tool that cannot be called**

- `cs` without a valid token exits 1 with "License check failed: [401] The user must reauthorize."; without a token at all it prints the text of `cs docs license` and exits 1; without a route to `api.codescene.io` it exits 1 with "License check failed (https://api.codescene.io/v2/tool-license/cli)". By the source, the agent then gets "Command failed: <script> (exit code: 1)" with stderr and stdout.

**Instruction 5 and the amendment**

- `bootstrap.sh` has a section `== secret ==` that reports `COPILOT_GITHUB_TOKEN`; the amended block asks for the same line for `CS_ACCESS_TOKEN`.

Facts for whoever builds on this:

- The secret `CS_ACCESS_TOKEN` exists on the fork since 2026-12-13 and was last set at 23:07:24 UTC. Its value is with the user. A personal access token is made on `https://codescene.io/users/me/pat`; `cs` has no command for it.
- `cs` asks `https://api.codescene.io/v2/tool-license/cli` for a license on every call that reviews. A tool on the host is outside the firewall, so the workflow needs no entry under `network`.
- `cs auth status` says which credentials a call would use: "Authenticating via CS_ACCESS_TOKEN (environment; overrides stored OAuth)".
- Measured: the run took 5.6 minutes and 45.1 AI credits for the agent, 23.5 of them for the subagent; the install of `cs` 4 seconds; a call 1.1 to 1.7 seconds.
- State of the fork: `origin/master` at `feb9671`, whose tree is that of `f25372e`. Issue 47 is closed. The issues and pull requests of the second and third slice were not touched.

Gotchas:

- `HOME` does not move the home of `cs`. Only `-Duser.home=<directory>` as its first argument does, and no help names it: check it again after an upgrade of `cs`.
- The docs of gh-aw `v1.2.2` on the large output of `mcp-scripts` do not match the compiled workflow. The lock file is the authority.
- `cs` cannot reach its server from inside the session sandbox, also with the host allowed: a call that reviews needs a run outside it.
- The version check of `cs` prints "Version update check failed, proceeding." where it has no network; `CS_DISABLE_VERSION_CHECK=1` turns it off.
- A prompt that names a path under `/tmp` outside `/tmp/gh-aw/agent/` gets a warning of the compiler.
- The agent's comment paraphrases how it called a tool. The session log has the name of the tool and its arguments.
- `sudo` asks for a password and has no terminal in a command the user starts from the session.

### Git State

`git diff --stat`:

```
 docs/improvements.md     | 1 +
 docs/work/master/plan.md | 3 ++-
 2 files changed, 3 insertions(+), 1 deletion(-)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-21-probe-quality-tool-path.md
```

HEAD is `feb9671`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code ce78c321-4f1f-472f-9087-3290741e8580 (2026-12-14) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/ce78c321-4f1f-472f-9087-3290741e8580.jsonl
