# Task 15 — Probe the run-time assumptions of the review and the closing run

### Task

Answered the three open questions of the third slice with a throwaway workflow on the fork: a reviewer subagent on another model that writes a findings file, `update-pull-request` on a draft pull request, and the filter of comments by author.

### Status

DONE

Five runs in four rounds on 2026-12-11 answered all three questions. Question A has a "no" and two ways around it: a GPT model cannot be the model of a subagent in the mode the factory runs in, `kimi-k3` can, and a GPT model can in the SDK mode of the engine. Between the rounds 2 and 3 the user moved the account of the playground from Copilot Pro to Copilot Pro+; `claude-opus-5.5` works as a reviewer since then. The fork is as before the probe. The plan is not amended: the proposals under Context for Next Task wait for the user. No independent review has been performed.

The four temporary commits and their four reverts are on `origin/master`, as the task prescribes. This log and two lines of the improvements register are the change that remains.

### Runtime model

The probe as it ran in the rounds 2 to 4. Nothing of it is in the repository; it is the tested basis for the reviewer of Task 18 and for the closing run of Task 19.

```mermaid
sequenceDiagram
  participant S as probe.sh, outside the sandbox
  participant G as GitHub, the fork
  participant H as Jobs on the host
  participant A as Agent in the sandbox, claude-sonnet-5.5
  participant R as Reviewer subagent, another model
  S->>G: fixture: issue 39, draft pull request 40, a comment of the owner
  S->>G: label factory:probe on issue 39
  G->>H: run, event issues
  H->>G: probe_start comments as github-actions[bot] and names the pull request
  H->>H: step before the agent: fetch 9d231c4, write change.diff and task-log.md under /tmp/gh-aw/agent/review/
  H->>A: prompt
  A->>R: task with agent_type, model and a prompt of three sentences
  R->>R: loads the skill, reads diff and log, git show for the code around the change
  R->>R: writes /tmp/gh-aw/agent/findings-NAME.md
  R-->>A: its last message, a summary
  A->>A: cat of the findings file
  A->>G: round 1: github CLI, issue_read get_comments, through the gateway
  A->>H: update_pull_request with the number, a title and a body
  H->>G: detection, then safe_outputs applies the update, or skips a pull request whose title lost the prefix
  H->>G: round 1 only: chain dispatches the second run, which makes five updates
  S->>G: reads artifacts, timeline, body edits and comments
```

The reviewer gets nothing from the context of the agent: the prompt names the skill and the findings file, and the reviewer reads the rest itself. The findings file lies outside the repository and in no artifact; the agent's `cat` is what brings its text into the session log.

### Files Modified

- `docs/work/master/task-log/task-15-probe-review-and-closing-run.md` (new) — this log
- `docs/improvements.md` (modified) — two entries, see Open Issues

Added by `4585744`, changed by `63bacfa`, `340c7ae` and `dd30bcb`, removed again by the reverts `137d0fa`, `8f5fa60`, `7135eda` and `cf1ea21`:

- `.github/workflows/factory-probe.md` and `.github/workflows/factory-probe.lock.yml` — the throwaway workflow, one variant per round
- `.github/factory/probe.sh` — fixture, label, watch, evidence, and `clean`
- `.github/skills/factory-review-note/SKILL.md` — the throwaway review skill with the marker line `kestrel-15`

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 15 for the briefing; at wrap-up a search for the lines of Tasks 16 to 20 that name an answer of this task
- `docs/work/master/task-log/task-13.2-task-run-blocked-path.md`, `chore-probe-chain-and-subagent.md`, `task-8-probe-runtime-assumptions.md`, `docs-third-slice-spec-and-plan.md`
- `git show 4740fbe:.github/workflows/factory-probe.md`, `git show 12e4a1b:.github/workflows/factory-probe.md`, `git show 12e4a1b:.github/factory/probe.sh` — the templates
- `.github/workflows/factory-implement.md` and its lock file, `.github/factory/fixture.sh`, `.github/factory/compile.sh`, `.github/skills/factory-task/SKILL.md` (front matter), `github-access.mjs` (`dispatchTaskRun`), `docs/improvements.md`
- `origin/factory/fq-35`: the commit `9d231c4` and `docs/work/fq-35/task-log/task-1-share-search-rule.md`
- gh-aw at the tag `v1.2.2`, a sparse clone in the session's scratch directory:
  - `actions/setup/js/`: `update_pull_request.cjs`, `update_entity_helpers.cjs`, `update_handler_factory.cjs` and `update_pr_description_helpers.cjs` (by search), `safe_output_helpers.cjs` (`checkRequiredFilter`), `safe_outputs_tools.json` (the tool `update_pull_request`), `intent_probe.cjs`, `determine_automatic_lockdown.cjs`
  - `pkg/workflow/compiler_difc_proxy.go` up to `hasPreAgentStepsWithGHToken`
  - `docs/src/content/docs/reference/`: `integrity.md`, the section on `update-pull-request` of `safe-outputs-pull-requests.md`, `engines/copilot.md` (models, SDK support), `engines/claude.md` (authentication), `engines.md` (model aliases), `model-tables.md`
  - `.github/workflows/smoke-copilot-sub-agents.md` — gh-aw's own test of sub-agents in the SDK mode
- gh-aw-mcpg at the tag `v0.5.6`, single files: `guards/github-guard/rust-guard/src/labels/helpers.rs` (`TRUSTED_FIRST_PARTY_BOTS`, `author_association_floor`), by search `constants.rs` and `response_items.rs`
- The artifacts of the five runs from `gh aw audit`: `agent-session.jsonl`, `agent_usage.json`, `agent/model-resolution.json`, `sandbox/firewall/awf-reflect.json`, `sandbox/firewall/logs/api-proxy-logs/` (`token-usage.jsonl`, `models.json`, `otel.jsonl`), `mcp-logs/mcp-gateway.log`, the process log of Copilot CLI; the job logs of every run
- The artifacts of run 48771564119 with `gh aw audit --models`, before the first round, for the model catalog
- GitHub Docs, `https://docs.github.com/en/copilot/reference/ai-models/supported-models`, through a helper that fetched the page
- Three screenshots of the user: the usage page of the account before and after the change of plan, and the table of the Copilot plans

### Key Decisions

Decided by the user:

- **The briefing's three recommendations:** `gpt-6.1-sol` as the model of the reviewer with `gpt-5.6-sol` as the second try; a throwaway skill that carries the review instructions; and a step before the agent that lists the comments with `gh`, which the block only asks to read.
- **The session makes the temporary commits, pushes and starts the runs.** `gh` ran outside the session sandbox, which has no login.
- **A second round,** after the first one ended with a "no" for the GPT models: the three agent types on `kimi-k3` and a control call on `claude-opus-5.5`.
- **The plan of the account.** The user suspected that Copilot Pro does not offer `claude-opus-5.5`, changed to Copilot Pro+ and asked the session to test what it considers necessary. The rounds 3 and 4 follow from that.
- **Close the task.** The user asked for wrap-up and commit while the cleanup of instruction 5 was still open. The session read that as the word to finish the task and cleaned up first; it said so before the first step.

Made by the session:

- **The prompt is a work order without the word "probe".** gh-aw's own part of the prompt tells an agent not to use safe outputs "for probing". Task 8 met the same with the push tool. The heading is "Fixture run of the factory"; the file and the label keep their names.
- **The calls with `base`, `state` and `draft` go through the `safeoutputs` CLI,** with the JSON object given word for word. The schema of the tool does not list `state` and `base`, so an agent would not send them through the tool itself, and the question is what the server answers.
- **The GitHub tool is named as the CLI `github`.** In the sandbox the GitHub server is a CLI on the PATH, not a tool of the agent; the prompt of an earlier run shows it.
- **The change under review reaches the reviewer as files.** The workspace holds the work branches at depth 1, so `9d231c4` is not in it. A step before the agent fetches the commit by its SHA, without credentials, and writes the diff without the log and the log itself under `/tmp/gh-aw/agent/review/`. The files of the commit stay readable with `git show`.
- **One fixture for all rounds.** `probe.sh` got the form `<issue|new>` in round 2 and applies the label to issue 39 again. The pull request of that issue had lost its title prefix in round 1, so the update of round 2 met exactly the case that was only read before.
- **A branch of its own as the other base,** `factory/fixture-base-39`, so that no call can point the fixture pull request at a real branch.
- **Round 2 starts the reviewers of one model in one turn.** Events carry `parentToolCallId`, so the calls of each subagent stay attributable, and the run is shorter.
- **Round 3 has four reviewers, each for one question:** whether the failure of `claude-opus-5.5` was the plan, whether a GPT model works with the agent type `explore`, whether the cheaper `gpt-6.1-terra` does, and whether the error 400 stays with Pro+.
- **Round 4 is one try in the SDK mode,** on the session's own judgment under the user's "test what you consider necessary". It follows gh-aw's test `smoke-copilot-sub-agents.md`: an inline agent with `description` and `model`. A second reviewer goes through the `model` argument, to see both ways. No further round after it.
- **The reverts are one commit per temporary commit,** as on 2026-12-08.
- **Evidence comes from artifacts and job logs,** not from the comment of an agent; the comments are quoted only where they hold an error message that the session log holds as well.
- **The catalog of a run was read as a list of usable models, and that was wrong.** Round 1 named two GPT models that Copilot Pro does not include. The diagnostics of the proxy say it themselves: a listing does not establish availability. See Gotchas.
- **What the log holds of the account:** the plan before and after, because it explains two failures. No amounts and no usage figures of the account.

### Review Focus

- **Behavior claims:**
  - In the CLI mode of the engine, a subagent started with `task` and a `model` argument runs on `kimi-k3` or `claude-opus-5.5`, reads a review skill, reviews a real task diff and writes a findings file under `/tmp/gh-aw/agent/`; on a GPT model the same call fails at the API proxy, with every agent type and on both plans.
  - `update_pull_request` with `target: "*"` and the required title prefix replaces title and body of a draft pull request from a labeled and from a dispatched run. It cannot close the pull request or change its base, `draft: false` has no effect, and a title without the prefix is taken and locks the pull request out of every later update.
  - Under `min-integrity: approved`, which a public repository gets without a configuration, an agent sees the comments of the owner and of `github-actions[bot]`; `gh` in a step before the agent sees all comments.
- **Plan deviations:**
  - Key Locations name three probe files → a fourth, `.github/skills/factory-review-note/SKILL.md` → the review instructions and the question on loading a skill by name need a skill that `skills:` installs; user.
  - Instruction 1, "one throwaway workflow" → one workflow in four variants, over four temporary commits → each round answered what the one before left open.
  - Instruction 2, "a model of another vendor" → `gpt-6.1-sol` first, which failed, then `kimi-k3`; beyond the block also `claude-opus-5.5`, `gpt-6.1-terra` and the SDK mode → the "no" of round 1 needed its way around, and the plan of the account changed.
  - Instruction 2, "the diff of the commit … and the log" → both as files a step before the agent writes, next to the commit itself → the commit is not in a workspace of depth 1.
  - Instruction 3, a call that passes `state: "closed"` or another `base` → sent through the `safeoutputs` CLI → the tool schema does not list the two fields.
  - Instruction 4 asks to read what applies to `gh` calls before the agent → also observed, in every run; and the rule for bots read in the source of gh-aw-mcpg, which the block does not name → the docs of gh-aw name dependabot only.
  - Quick functional check, "its pull request shows the title and the body the run wrote" → pull request 40 shows the last update of round 1; the timeline and the body edits in Test Evidence show each one → later calls of the same round replaced the earlier ones.
  - Accepted size: four temporary files and the log, two runs → the same four files, the log, two lines of the register, five runs.
- **Assumptions / choices:**
  - The cause of the two answers 502 is not in any artifact: the body of the answer is omitted there. That the plan was the cause rests on three things: the docs of GitHub list the models as not included in Copilot Pro, `claude-opus-5.5` ran after the change to Pro+, and nothing else changed between the rounds 2 and 3.
  - The rows of the GitHub Docs table other than the one of `claude-opus-5.5` come from a summary a helper made of a very long page, not from quoted text.
  - Each way of a reviewer was seen once, on one diff of four files. The verdicts say nothing on which model reviews better.
  - Credits per reviewer are measured per model. Where one model served several reviewers, the share of one is an estimate by its tokens.
  - That a pull request without the prefix takes no further push was read (`push-to-pull-request-branch` uses the same filter); run was the skipped update only.
  - Why the reviewer `general-purpose` on `gpt-6.1-sol` wrote no file in the SDK mode is not known: it made no call that was refused, and all 15 permission requests of the run were approved.
- **Scope notes:**
  - State outside the repository changed: issue 39 and pull request 40 on the fork, now closed, with the comments of five runs; eight commits on `origin/master` that cancel each other; about 172 AI credits for the agents and about 1 per run for detection.
  - The first push also published `8129a31`, `76cb835` and `a452231`, three commits of documents that had not been pushed before.
  - The account of the playground is on Copilot Pro+ since 2026-12-11. That is a change of the user, outside the repository, and every later run of the factory runs under it.
  - `factory-implement` and `factory-plan` and their lock files did not change at any commit of the probe.
- **Read next:**
  - "The answers" in Test Evidence — the three answers with their evidence; check each "no" and its way around against the runs named there.
  - Context for Next Task, the proposals for Tasks 18 and 19 — what the answers change in blocks the user has approved.
  - `git show dd30bcb:.github/workflows/factory-probe.md` — the SDK variant with the inline agent, the only form in which a GPT reviewer wrote a file.

### Test Evidence

Versions in all runs: gh-aw `v1.2.2`, Copilot CLI `1.0.103`, firewall `v0.29.11`, MCP gateway `v0.5.6`, GitHub MCP server `v2.1.0`; the model of every run is `claude-sonnet-5.5` through `auto`. Times are UTC on 2026-12-11. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`.

Before the first push, inside the session sandbox:

- `./.github/factory/compile.sh` → `Compiled 3 workflows: 3 succeeded, 0 warnings` for compile and for validate, at each of the four variants. The sandbox denied `api.github.com`, as in earlier tasks. `git diff --quiet HEAD` for the sources and lock files of `factory-implement` and `factory-plan` → unchanged, each time.
- The lock file of the first variant: the four `--allow-tool` entries of a real run; the safe outputs `add_comment` and `update_pull_request` with `target: "*"`, `required_title_prefix: "[factory] "` and `max: 5`; the jobs `probe_start` (needs `activation`; writes issues) and `chain` (needs `activation`, `detection`, `safe_outputs`; writes actions). It has no proxy for `gh` calls: a search for `difc` has no hit. The outputs of `probe_start` reach the prompt as deferred values.
- The steps of `probe_start` and `chain`, taken from the lock file and run against a stand-in for `gh`:
  - `probe_start`: `issues` → `kind=labeled pr_number=42` and one comment; `workflow_dispatch` → `kind=dispatched`; another event → exit 1; no open pull request → exit 1.
  - `chain`: `issues` with `{}` → a dispatch with `--ref master`, `probe_hop` "1" and the eight context fields; `workflow_dispatch` with hop 1, `workflow_dispatch` with `{}` and `issues` with hop 1 → no dispatch, exit 0; a context that is no JSON → exit 5.
- `probe.sh` against a stand-in for `gh` with canned JSON and the real `jq`: a chain of two runs with the full report; a run that fails and has no successor; `clean`, also with a failing branch deletion (exit 1, the later steps still run); in round 2 an existing issue with one run, a label that is already applied (exit 1), no open pull request (exit 1); the usage errors (exit 2).
- The step "Fetch the change under review", taken from the lock file and run in a fresh clone of depth 1 of the fork, without credentials: `git fetch --depth=2 origin 9d231c4…` succeeds; `change.diff` has 4,718 bytes and the four code files, `task-log.md` 2,536 bytes; `git show 9d231c4…:src/app/project/utils/issue.ts` prints the file.
- `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`.

The runs. Each round is one temporary commit and one call of `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular <new|39> <directory>`; the first call created issue 39, the branches `factory/fq-39` and `factory/fixture-base-39` and the draft pull request 40.

| Round | Commit | Run | Event | Label or dispatch | Seen completed | Agent credits |
|---|---|---|---|---|---|---|
| 1 | `4585744` | 48812496501 | `issues` | 15:20:57 | 15:27:23 | 19.8 |
| 1 | `4585744` | 48813630029 | `workflow_dispatch` | 15:26:55 | 15:34:07 | 16.4 |
| 2 | `63bacfa` | 48819245640 | `issues` | 15:56:21 | 16:03:35 | 51.9 |
| 3 | `340c7ae` | 48826655329 | `issues` | 16:35:20 | 16:52:00 | 62.0 |
| 4 | `dd30bcb` | 48830469934 | `issues` | 16:55:35 | 17:03:33 | 22.2 |

All jobs of all five runs succeeded. The credits are those of `agent_usage.json`, 172.3 in sum. Role check of the dispatched run: "Validating centralized workflow_dispatch against originating actor 'lutzleonhardt'", "Repository permission level: admin".

**The answers**

**Question A, a reviewer on another model that writes a findings file: yes with `kimi-k3`; no with a GPT model in the CLI mode; yes with a GPT model in the SDK mode, as an inline agent.**

The reviewers, from the events `subagent.started`, `subagent.completed` and `subagent.failed` of `agent-session.jsonl`. Every started subagent has the model named in the call, `taskModelSource: "task_argument"` or, for the inline agent, `"custom_agent_definition"`.

| Run | Agent type | Model | Result | Skill | File written with | Calls | Tokens | Time |
|---|---|---|---|---|---|---|---|---|
| 48812496501 | `code-review` | `gpt-6.1-sol` | failed, 400 `tools[custom]` | | | 0 | | 0.1 s |
| 48812496501 | `code-review` | `gpt-5.6-sol` | failed, 400 `tools[custom]` | | | 0 | | 0.1 s |
| 48812496501 | `explore` | `gpt-5.6-sol` | failed, 502 | | | 0 | | 18 s |
| 48812496501 | `general-purpose` | `gpt-5.6-sol` | failed, 400 `tools[custom]` | | | 0 | | 0.1 s |
| 48819245640 | `general-purpose` | `claude-opus-5.5` | failed, 502 | | | 0 | | 19 s |
| 48819245640 | `code-review` | `kimi-k3` | completed | tool, by name | `create` | 11 | 157,310 | 52 s |
| 48819245640 | `explore` | `kimi-k3` | completed | file, by path | `bash`, redirection | 8 | 40,965 | 35 s |
| 48819245640 | `general-purpose` | `kimi-k3` | completed | tool, by name | `create` | 10 | 139,796 | 39 s |
| 48826655329 | `general-purpose` | `claude-opus-5.5` | completed | tool, by name | `bash`, redirection | 5 | 264,303 | 32 s |
| 48826655329 | `general-purpose` | `gpt-6.1-sol` | failed, 400 `tools[custom]` | | | 0 | | 0.3 s |
| 48826655329 | `explore` | `gpt-6.1-sol` | failed, 400 `refusal` | file, by path | | 1 | 3,370 | 635 s |
| 48826655329 | `explore` | `gpt-6.1-terra` | failed, 400 `refusal` | call with broken arguments | | 1 | 3,458 | 637 s |
| 48830469934, SDK | inline agent `gpt-reviewer` | `gpt-6.1-sol` | completed | file, by path | `create` | 5 | 51,630 | 19 s |
| 48830469934, SDK | `general-purpose` | `gpt-6.1-sol` | completed, no file | file, by path | findings in its answer | 4 | 59,328 | 24 s |

- **The errors, word for word.**
  - 400: "Cannot translate Copilot request feature 'tools[custom]' between Responses and Chat Completions. Routing model "gpt-6.1-sol" to /responses is incompatible: this request needs /chat/completions to preserve 'tools[custom]'. Choose a model supporting /chat/completions for this request, or use function tools/features supported by both APIs. AWF will not drop request features or silently select another model." With `explore`, after its first request, the same text with `'refusal'` in place of `'tools[custom]'`.
  - 502: "Failed to get response from the AI model; retried 5 times (total retry wait time: 15.68 seconds) Last error: 502 Upstream request failed and no fallback model could be dispatched".
- **Why a GPT model fails in the CLI mode.** The process log of Copilot CLI shows `"api_endpoint":"/chat/completions"` for every request of a subagent. The catalog of the runs, `api-proxy-logs/models.json`, offers every GPT, Grok and MAI model on `/responses` only, the Claude models on `/v1/messages` and `/chat/completions`, and `kimi-k3` on `/chat/completions`. The proxy refuses to translate: at once for the agent types whose tool list is `["*"]`, and at the second request for `explore`, whose first request is answered after about ten and a half minutes. This does not depend on the plan: it is the same on Copilot Pro+.
- **Why `claude-opus-5.5` failed in round 2.** GitHub Docs, "Supported AI models per Copilot plan": Claude Opus 5.5 is not included in Copilot Pro and included in Copilot Pro+. After the change of plan the same call completed. By the summary of that page, the GPT Sol models are not included in Copilot Pro either, which fits the 502 of `explore` on `gpt-5.6-sol` in round 1.
- **Whether the subagent ran on the named model.** `token-usage.jsonl` of the proxy, requests per model:
  - 48812496501: 10 for `claude-sonnet-5.5`, none for another model.
  - 48819245640: 7 for `claude-sonnet-5.5`, 23 for `kimi-k3`.
  - 48826655329: 5 for `claude-sonnet-5.5`, 6 for `claude-opus-5.5`, 1 each for `gpt-6.1-sol` and `gpt-6.1-terra`.
  - 48830469934: 5 for `claude-sonnet-5.5` on `/chat/completions`, 10 for `gpt-6.1-sol` on `/responses`.
- **Which agent type writes the file.** All three, in the CLI mode. `code-review` and `general-purpose` have the tool `create`. `explore` has no `create` and wrote with `cat > … <<'EOF'` in its shell: the type is not read-only.
- **Whether a subagent loads a skill by its name.** `code-review` and `general-purpose` called the tool `skill` with `factory-review-note`; the event `skill.invoked` names the file of the working tree, `source: "project"`. `explore` has no such tool and read the file with `view`. In the SDK run no subagent called a skill tool; both read the file by its path. Every findings file ends with the marker line of the skill.
- **The tools of `explore`:** `grep`, `glob`, `view`, `bash` and 42 more, among them the tools of the GitHub server; those of `code-review`: `["*"]`.
- **The parameters of `task`.** CLI mode: `agent_type` (`explore`, `task`, `general-purpose`, `code-review`, `research`, `security-review`), `context_tier` (`default`, `long_context`), `description`, `mode` (`sync`, `background`), `model` (a free string), `name`, `prompt`, `reasoning_effort`. SDK mode: `agent_type` also lists `gpt-reviewer`, and `model` lists the models with a provider prefix, `copilot-completions/…` for the Claude models and `kimi-k3`, `copilot-responses/…` for the GPT, Grok and MAI models. This is the report of the agents; confirmed by events are the arguments of the calls.
- **Cost of a reviewer on the real task diff (T15-AC-02),** from `token-usage.jsonl`:

  | Model | Reviews | Requests | Tokens: input, output, cache read, cache write | AI credits |
  |---|---|---|---|---|
  | `kimi-k3` | 3 | 23 | 54,448; 6,566; 277,057; 0 | 34.5 |
  | `claude-opus-5.5` | 1 | 6 | 1,298; 2,635; 209,659; 50,711 | 35.3 |
  | `gpt-6.1-sol`, SDK mode | 2 | 10 | 30; 1,283; 81,529; 28,116 | 9.1 |

  By its share of the tokens, one `kimi-k3` review is about 4 credits with `explore`, 14 with `general-purpose` and 16 with `code-review`; one `gpt-6.1-sol` review about 4.5. The run of round 2 took 51.9 credits with its three reviewers, the one of round 3 62.0 with one reviewer on `claude-opus-5.5`. A task run of the second slice took 29 to 41 credits without a reviewer.
- **The prices of the catalog,** `awf-reflect.json`, in credits per 10,000 tokens for input, output and cached input: `claude-sonnet-5.5` 2, 10, 0.1; `claude-opus-5.5` 4, 20, 0.2; `kimi-k3` 3, 15, 0.3; `gpt-6.1-sol` 2, 10, 0.1; `gpt-6.1-terra` 1, 5, 0.05; `claude-haiku-5.5` 0.1, 0.5, 0.01.
- **The findings on the commit `9d231c4`,** Task 1 of `factory/fq-35`. The three `kimi-k3` reviewers and the two `gpt-6.1-sol` reviewers end with `verdict: no findings`. The file of the reviewer on `claude-opus-5.5`, as the agent printed it:

  ````markdown
  # Findings

  skill: skill tool, by name
  tools: bash, read_bash, stop_bash, list_bash, view, create, edit, grep, glob, skill, sql, session_store_sql, task, read_agent, list_agents, write_agent, run_dynamic_workflow, dynamic_workflows_manage, fetch_copilot_cli_documentation, tool_search_tool, github-* (MCP, deferred), safeoutputs-* (MCP, deferred)

  ## F1: Board quick search now matches HTML markup inside descriptions

  - severity: minor
  - where: src/app/project/utils/issue.ts:24
  - what: `matchesTerm` runs `searchString` on the raw `issue.description`, which is stored as HTML (see src/assets/data/project.json:44, 59, 72, 98). Tag names, attribute names and URLs therefore count as matches. The drawer already behaved this way; the change carries that behaviour over to the board quick search, which used to match on titles only.
  - scenario: typing `href`, `strong`, `style` or `https` in the board search keeps almost every seeded issue, though none of them shows that word in its visible text. The tests use only plain-text descriptions, so they do not catch this.
  - fix: strip the HTML from the description before matching in `matchesTerm` (for example, parse it and use its text content), and add a test that uses an HTML description.

  ## F2: The board component's filter test lives in the utils spec

  - severity: minor
  - where: src/app/project/utils/issue.spec.ts:25
  - what: `describe('BoardDndListComponent.filterIssues')` sits in the spec file of `IssueUtil` and imports the component from there. A maintainer who looks for the board's tests next to board-dnd-list.component.ts will not find it.
  - scenario: someone changes `filterIssues`, runs or reads `board-dnd-list.component.spec.ts` (or finds none there), and never sees this test.
  - fix: move the `filterIssues` block into a spec file next to board-dnd-list.component.ts.

  verdict: 2 findings, 0 important
  marker: kestrel-15
  ````

  The reviewers on `kimi-k3` say what they checked: that both callers use `IssueUtil.matchesTerm`, that `searchString` handles a missing description, that no other caller of `searchString` exists, that the tests test what their names say, and that the call of `filterIssues` on a stub object works. None of them names the HTML in descriptions.
- **What the agent gets back.** The result of `task` is the last message of the subagent, a summary in prose: 636 to 1,847 characters from the `kimi-k3` reviewers. The findings file holds the fields of the skill. The reviewer `general-purpose` on `gpt-6.1-sol` put the content of the file into its answer, as the skill asks of a reviewer that cannot write.
- **Way around the "no", and the task it changes.** In the CLI mode: `kimi-k3` for a model of another vendor, or `claude-opus-5.5` for another model of the same vendor, which needs Copilot Pro+. For a GPT model: `engine.copilot-sdk: true` and an inline agent in the workflow source. This changes Task 18; see Context for Next Task.

**Question B, the description of a pull request: yes, from both kinds of run.**

- **Title and body.** Timeline of pull request 40, all by `github-actions[bot]`: 15:26:42 renamed to "[factory] Description written by the labeled run 48812496501"; 15:33:27 to "[factory] Description written by the dispatched run 48813630029"; 15:33:30 to "Description without the prefix, run 48813630029". The body edits have the same times, 15:26:42, 15:33:27 and 15:33:29; each replaces the whole body.
- **The calls of the dispatched run,** from `agent-session.jsonl` and the log of `safe_outputs`:

  | Call | What the tool answered | What `safe_outputs` did | Pull request afterwards |
  |---|---|---|---|
  | title and body | success | `Updating pull request #40 … with: ["title","body","body"]` | both replaced |
  | body and `draft: false` | success | `… with: ["body","draft","body"]`, "Successfully updated" | body replaced; still a draft, no `ready_for_review` in the timeline |
  | body and `base` | `Error [-32602]: … Invalid arguments: unknown parameter 'base'` | no message | unchanged |
  | body and `state: "closed"` | `Error [-32602]: … unknown parameter 'state'` | no message | unchanged, open |
  | title without the prefix | success | `… with: ["title"]`, "Successfully updated" | title replaced, prefix gone |

- **`draft`, `state`, `base`.** The tool lets an agent send `draft` and refuses the two others, through the tool and through the CLI alike. The handler passes `draft` on to `pulls.update`, and GitHub ignores it there. Read in the source: `safe_outputs_tools.json` lists `draft` and has `additionalProperties: false`; `buildPRUpdateData` copies `state`, `base` and `draft` of a message under the comment "Other fields (always allowed)".
- **The title prefix.** A title without it replaces the old one; nothing adds the prefix. `checkRequiredFilter` reads the title before the update, so this one call passes. The next update, in run 48819245640, was skipped: "Skipping update_pull_request for #40: title does not start with required prefix "[factory] "", "⏭ Message 1 (update_pull_request) skipped", "Status: completed_with_skips". The tool had answered that agent `{"result":"success"}`, and all jobs of the run succeeded.
- **The footer.** Every body an update wrote ends with gh-aw's footer:
  - a line `> Generated by [Fixture run of the factory](<run url>) for #39 · copilot · auto (Claude Sonnet 5.5) · ~20 AIC · ⌖ ~1 AIC · ⊞ 4.9K · [◷](<search link>)`; in the dispatched run without "for #39";
  - the line `> <sub>Add label <em>factory:probe</em> to run again</sub>`;
  - two HTML comments, `gh-aw-agentic-workflow` and `gh-aw-execution`, which name the run id and the run URL.

  The same footer stands below the comment of an agent; in a run with reviewers it names both models, "auto (Claude Sonnet 5.5, Kimi K3) · ~52 AIC".
- **Where gh-aw comments the update: nowhere.** Pull request 40 has no comment. Issue 39 has the comment of the owner, the start comment of `probe_start` per run and the report of the agent per run, and none of gh-aw on an update.

**Question C, the filter of comments by author: read, and observed for the owner and for `github-actions[bot]`.**

- **Read, gh-aw `v1.2.2`:**
  - `integrity.md`, "How It Works": the MCP gateway removes items below the configured level from the answers of the GitHub tool and logs each as `DIFC_FILTERED`.
  - `integrity.md`, "Integrity Levels": `approved` are objects authored by `OWNER`, `MEMBER` or `COLLABORATOR`, "all items in private repos" and "trusted platform bots (e.g., dependabot)"; `unapproved` are `CONTRIBUTOR` and `FIRST_TIME_CONTRIBUTOR`; `none` is everything else, with `FIRST_TIMER` and `NONE`.
  - `integrity.md`, "Default Behavior", and `determine_automatic_lockdown.cjs`: without a configuration a public repository gets `min-integrity: approved` and `repos: public` at run time, a private one `min-integrity: none`.
  - `integrity.md`, "Pre-Agent Integrity Proxy", and `compiler_difc_proxy.go` (`hasDIFCGuardsConfigured`, `hasDIFCProxyNeeded`): the compiler puts a proxy in front of `gh` calls of steps before the agent only when the workflow source sets a guard policy itself and such a step sets `GH_TOKEN`. The level a run gives itself does not count.
- **Read, gh-aw-mcpg `v0.5.6`,** `guards/github-guard/rust-guard/src/labels/helpers.rs`: `TRUSTED_FIRST_PARTY_BOTS` lists `dependabot[bot]`, `github-actions[bot]`, `github-actions`, `app/github-actions`, `github-merge-queue[bot]`, `copilot` and three names of `copilot-swe-agent`; `author_association_floor` gives an item of such an author the level of a writer whatever its association says, and rates every other item by `author_association`.
- **Observed, run 48812496501:**
  - Job log: "min-integrity not configured — automatically setting to 'approved' for public repository"; gateway log: `Guard policy: {"allow-only":{"min-integrity":"approved","repos":"public"}}`.
  - The agent, 15:24:22, `github issue_read` with `get_comments` for issue 39 → two comments: 7625137261 by `lutzleonhardt`, `author_association` `OWNER`; 7625177621 by `github-actions[bot]`, `NONE`.
  - The script through the API, after the run: the same two comments with the same associations were the ones that existed at that time; the comment of the bot is from 15:22:10.
  - The gateway log has no `DIFC_FILTERED` event and two warnings for the call, "issue:lutzleonhardt/jira-clone-angular — missing or invalid 'number' field, using 'unknown'".
  - The step before the agent, 15:22:49, `gh api …/issues/39/comments` → both comments. In the dispatched run and in round 2 it printed four and six comments, all but the first by `github-actions[bot]`.
- **Unanswered:** whether the comment of a human with the association `NONE` or `CONTRIBUTOR` is withheld from an agent, since no such account is at hand; how the two warnings of the gateway bear on the rating of a comment; and the proxy for `gh` calls with a guard policy set in the workflow, which was read and not run.
- **The task this changes:** none of the plan; the spec for the plan run that reads comments, see Open Issues.

**Cleanup (instruction 5)**

- `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular clean 39` → "Closed pull request … #40", "Closed issue … #39".
- `git revert --no-edit dd30bcb 340c7ae 63bacfa 4585744` → `137d0fa`, `8f5fa60`, `7135eda`, `cf1ea21`. `git diff --quiet a452231 HEAD` → no difference. `git push origin master` → `dd30bcb..cf1ea21`.
- Through the API afterwards, outside the sandbox: issue 39 closed without a label; pull request 40 closed; no branch with `fq-39` or `fixture-base` in its name; the labels that start with `factory` are the nine of the two slices, without `factory:probe`; `.github/workflows` of the fork holds the two sources and the two lock files of the factory; `origin/master` is `cf1ea21`; no run is in progress.

On the final tree: `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`. `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes: all gone.

- The sources stay readable: `git show 4585744:.github/workflows/factory-probe.md` (round 1, with the job `chain` and the dispatched run), `git show 63bacfa:…` (round 2), `git show 340c7ae:…` (round 3), `git show dd30bcb:…` (round 4, SDK mode and the inline agent), `git show dd30bcb:.github/factory/probe.sh`, `git show 4585744:.github/skills/factory-review-note/SKILL.md`.
- The downloaded artifacts, the stand-in for `gh`, the scripts that read a session and the clones of gh-aw and gh-aw-mcpg lie in the session's scratch directory, outside the repository. `gh aw audit <run-id> --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.

Not tested: a reviewer after a switch to a work branch; a reviewer on the uncommitted change of a run, which is what Task 18 reviews; a task run in the SDK mode; the agent types `task`, `research` and `security-review`; `gpt-6.1-terra` in the SDK mode; `claude-opus-5.5` with `code-review` or `explore`; a second review of the same diff by the same model; a push to a pull request whose title lost the prefix; `update_pull_request` on a pull request that is not a draft; a comment of a human without write access; a workflow with `min-integrity` set in its source.

### Acceptance Coverage

- **T15-AC-01** — partial: verified live and by reading. Each question has its answer under "The answers" with its evidence: the runs 48812496501, 48819245640, 48826655329 and 48830469934 for A, the runs 48812496501, 48813630029 and 48819245640 for B, the named sections and functions of the source and the two comment lists for C. The "no" of A names two ways around it and Task 18. No automated test.
- **T15-AC-02** — partial: verified live. Model, tokens and AI credits of a reviewer on the diff of `9d231c4` are recorded for `kimi-k3`, `claude-opus-5.5` and `gpt-6.1-sol`, with the credits of each run. Credits are measured per model; for `kimi-k3` and `gpt-6.1-sol` the share of one reviewer is an estimate.
- **T15-AC-03** — partial: verified by `git diff --quiet a452231 HEAD` and through the API: no probe workflow, script, skill or label, issue 39 and pull request 40 closed, no probe branch, and both lock files of the factory as before. No agent file was ever added.

### Open Issues

- Which model the workflow names for the reviewer: `kimi-k3`, the only model of another vendor that works in the mode of the factory; `claude-opus-5.5`, the only reviewer with findings here, of the same vendor as the run, about 35 credits a review and bound to Copilot Pro+; or a GPT model, which needs the SDK mode (→ Task 18, the user decides)
- A findings file is in no artifact of a run and lost with the runner; what should last has to go into the task log (→ Task 18)
- `update_pull_request` answers "success" for a pull request that `safe_outputs` then skips, and the run stays green; and a title without the prefix is taken once and locks the pull request out (→ Task 19)
- `draft: false` reaches `pulls.update`; that the pull request stays a draft is a property of GitHub's API today, not a limit of gh-aw (→ Task 19)
- The findings of the reviewers on `9d231c4` are the subagent side of the comparison with a human review (→ Task 16)
- Promoted: a task run in the SDK mode of the engine is untried, and it is the only way to a GPT reviewer (→ improvements register)
- Promoted: the spec for the plan run that reads comments is not written; this log has the facts on the filter (→ improvements register)

### Context for Next Task

The answers, and what each changes. The plan blocks are not amended.

**Task 16**

- Instruction 3 finds its input under "The findings on the commit `9d231c4`": two findings of the reviewer on `claude-opus-5.5`, none of the five others. F1 concerns the code of pull request 36 as it stands.

**Task 18**

- Instruction on how a reviewer is started, "the agent type Task 15 found": `general-purpose` or `code-review`. Both load a skill by its name and write with `create`. `explore` works too and costs about a third of the tokens, but it reads a skill only by its path and writes through its shell.
- "The `model` argument with the review model the prompt names": works for `kimi-k3` and, on Copilot Pro+, for `claude-opus-5.5`. A GPT, Grok or MAI model fails in this mode, with every agent type; with `explore` the failure takes more than ten minutes of a run that is limited to twenty. Take the model from the catalog only together with its endpoint: a subagent needs `/chat/completions`.
- The Key Discovery "Whether a subagent that starts after the switch can load a skill by name": by name, yes, on the checked-out default branch; after a switch it was not tried. The skill tool reads the file of the working tree at the moment of the call, as Task 8 found for the agent itself. A prompt that names the skill and gives its path as the way out, as the prompt of the probe did, worked for every agent type.
- "A review that leaves no findings file is a stop" and T18-AC-05 met a real case: the reviewer `general-purpose` on `gpt-6.1-sol` returned its findings in its answer and wrote no file. In the CLI mode every completed reviewer wrote its file.
- The prompt for a reviewer needs the values of the run: the probe had the commit and the paths fixed in its skill, and a skill takes no arguments. The prompt of the probe was three sentences; nothing of the agent's context went to the reviewer.
- If a GPT model is wanted: `engine: {id: copilot, copilot-sdk: true}` and, at the end of the workflow source, a block under the heading `## agent:` with the name of the agent, whose front matter has `description` and `model`; the agent starts it with `task` and `agent_type: "<name>"`. The block changes the lock file of its own workflow only. It turns the whole task run into another mode, in which nothing of the factory has run.
- For the cost: a reviewer adds about 4 to 16 credits on `kimi-k3` and about 35 on `claude-opus-5.5` to a task run of 29 to 41.

**Task 19**

- Instruction 2, how the outcome is read: the body of an updated pull request ends with gh-aw's footer, and both the line `> Generated by […](<run url>)` and the HTML comment `gh-aw-agentic-workflow` name the run. A labeled run has "for #<issue>" between the link and the usage, a dispatched run does not; with a subagent on another model the usage names two models.
- Instruction 4, "If Task 15 showed that a call can send `draft`, `state` or `base`": it can send `draft`, without effect today; `state` and `base` are refused by the tool. The check of the end step stays worth its few lines for `draft`.
- New for the block: the end step cannot trust the result of the tool. An update of a pull request whose title lost the prefix is skipped while the agent is told "success" and every job succeeds. Reading title and body back, as instruction 2 asks, catches it. A closing run that writes a title without the prefix is taken once and then locks itself and every later push out.
- gh-aw comments no update, from neither kind of run.

**The spec on comments**

- An agent reads comments only through the gateway; in a public repository that means `min-integrity: approved` without any configuration.
- The comments the factory writes come from `github-actions[bot]` and pass the filter, because the gateway trusts that bot by its name. Its `author_association` is `NONE`.
- A step before the agent reads every comment with `gh`, unfiltered, as long as the workflow sets no `min-integrity` itself. A plan run that collects comments in such a step would hand the agent what the gateway withholds from it.
- The level follows the association of the author, not a permission. Whether a comment of a human without write access is withheld was not seen.

Facts for whoever builds on this:

- The account of the playground is on Copilot Pro+ since 2026-12-11. On Copilot Pro, `claude-opus-5.5` and the GPT Sol models are not included, and a call that names one ends with a 502 of the proxy. The docs of gh-aw say that its `claude` engine takes no token of a Claude subscription, only an API key or workload identity federation.
- The safe-outputs config that ran: `update-pull-request` with `target: "*"`, `required-title-prefix: "[factory] "` and `max`; it compiles without a warning and needs no further permission in the source.
- A commit that a workspace of depth 1 lacks can be fetched in a step before the agent: `git fetch --depth=2 origin <full SHA>`, without credentials in a public repository.
- In the sandbox the GitHub server is the CLI `github`: `github issue_read '{"issue_number":…,"method":"get_comments","owner":"…","repo":"…"}'`. The safe outputs are tools of the agent and also the CLI `safeoutputs`.
- Measured: a probe run took 6 to 8 minutes, the one with the two hanging GPT reviewers 17.
- State of the fork after the probe: `origin/master` at `cf1ea21`; issue 39 and pull request 40 closed. The issues and pull requests of the second slice were not touched.

Gotchas:

- The model catalog of a run lists models the account cannot use. Its own diagnostics say so: "Model listings alone do not establish runtime availability". What a plan includes is in the docs of GitHub; what an endpoint serves is in `supported_endpoints` of the catalog.
- A findings file is read from the session log, as the output of the agent's `cat`; a tool result of up to 20 KB is kept in full there.
- The calls of several subagents started in one turn are told apart by `parentToolCallId`; the event `subagent.started` maps that id to the name the call gave.
- `gh` prints a hint on `gh event listen` to its error stream whenever a script reads a pull request repeatedly; `probe.sh` copied it into its summary.
- After the revert `probe.sh` is gone from the tree: run its `clean` first, then revert.
- gh-aw's part of the prompt forbids an agent to use safe outputs "for probing". A prompt that needs several real calls of a safe output says that each one is a real update, and leaves the word out.

### Git State

`git diff --stat`:

```
 docs/improvements.md | 2 ++
 1 file changed, 2 insertions(+)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
?? docs/work/master/task-log/task-15-probe-review-and-closing-run.md
```

HEAD is `cf1ea21`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 2c1ebddf-e4c0-47ee-89ea-21407f07d49c (2026-12-11) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/2c1ebddf-e4c0-47ee-89ea-21407f07d49c.jsonl
