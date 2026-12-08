# chore-probe-chain-and-subagent

### Task

Answered the two open questions before the spec of the second slice with a throwaway workflow on the fork: runs that a workflow dispatches itself pass gh-aw's role check over two hops, and Copilot CLI starts subagents inside the gh-aw sandbox, also on another model than the run.

### Status

DONE

No independent review has been performed. Nothing of the probe is left in the repository; this log and two lines in the improvements register are the change. The design document in the sibling repository `~/projects/software-factory` is edited and not committed there.

### Root Cause

Not a defect. The design of the second slice (one run per task, chained by `workflow_dispatch`, the review per task as a subagent) rested on two assumptions that were read from the code of gh-aw and never run.

### Files Modified

- `docs/work/master/task-log/chore-probe-chain-and-subagent.md` (new) — this log
- `docs/improvements.md` (modified) — two entries, see Open Issues

Outside this repository:

- `~/projects/software-factory/design/target-design-and-roadmap.md` (modified, not committed) — the two *untested* marks under "One run per task" and the paragraph before the roadmap table state the results

Added and removed again, see Test Evidence: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`, `.github/agents/probe-reviewer.agent.md`, and a changed manifest line in `.github/workflows/factory-implement.lock.yml`.

### Files Read (Context Only)

- `handoff.md` of the preceding session (untracked and temporary; this log replaces it)
- `.github/workflows/factory-implement.md`, `.github/workflows/factory-implement.lock.yml`
- `git show 9a09390:.github/workflows/factory-implement.md` — the stub of Task 4, the starting point of the probe workflow
- `.github/factory/compile.sh`, `.github/factory/bootstrap.sh`, `.github/factory/live-check.sh`, `.github/factory/README.md`
- `docs/work/master/task-log/task-4-workflow-shell.md`
- `~/projects/software-factory/design/target-design-and-roadmap.md`
- gh-aw at the tag `v1.2.2`:
  - `actions/setup/js/`: `check_membership.cjs`, `generate_aw_info.cjs`, `aw_context.cjs`, `invocation_context_helpers.cjs`, `safe_output_helpers.cjs`, `add_comment.cjs`, `remove_trigger_label.cjs`, `extract_inline_sub_agents.cjs`, `markdown_metadata.cjs`, `engine_subagent_models.cjs`
  - `pkg/workflow/copilot_engine_tools.go`, `pkg/parser/markdown_metadata.go`
  - `docs/src/content/docs/reference/`: `inline-sub-agents.md`, `copilot-custom-agents.md`, `engines/copilot.md`, `steps-jobs.md`, `templating.md`
  - `.github/workflows/smoke-copilot-sub-agents.md`, `.github/aw/subagents.md`
- `images/ubuntu-slim/ubuntu-slim-Readme.md` of `actions/runner-images` — `jq` 1.7 is installed

### Key Decisions

- **Fix lane with the stem `chore` (user).** The probes are not in the plan; its Task 7 stays open.
- **The agent commits, pushes and starts the runs (user).** The runs need a `gh` login, so `probe.sh` ran outside the session sandbox.
- **Temporary commits and their reverts,** as in Task 5: a label event runs the workflow of the default branch, so the probe had to be on `origin/master`.
- **A script of its own, `probe.sh`, instead of an extension of `bootstrap.sh` or `live-check.sh`.** The handoff proposed the extension. The probe is removed again, and a chain needs another end condition than `live-check.sh` has: it ends after three completed runs, or when no run was open for a minute, because a denied run dispatches no successor.
- **The dispatching job reads `inputs.aw_context`, not the output `aw_context` of `activation`.** The compiler refuses the proposal of the handoff: "status-only jobs cannot read needs.activation.outputs; only outputs of pre-agent custom jobs or detection-gated compiler-owned jobs are permitted". The input is the same context before gh-aw validated it; the next run validates it again.
- **The dispatching job runs only after a successful `activation`,** and dispatches on exactly two combinations: the event `issues` with hop 0, and `workflow_dispatch` with hop 1. The proposal had `if: always()` alone. A denied run skips `activation`, so the job would have dispatched the next run without a readable hop counter, without end.
- **The context built by hand carries `event_type: "issues"`,** which the proposal lacked. `resolveInvocationContext` takes the event name of a dispatched run from this field, and `resolveTarget` accepts the comment target `triggering` only for an issue or pull request event. The full context of the first hop: `run_id`, `repo`, `workflow_id` (the value of `GITHUB_WORKFLOW_REF`), `actor`, `event_type`, `trigger_label`, `item_type: "issue"`, `item_number`, and the probe's own `probe_hop`. All values are strings.
- **`network.allowed` stayed `[defaults, node]`.** The first draft had `[defaults]`, because the probe needs no npm. With that list the compiler passes `--allow-all-tools` to Copilot CLI; with the list of `factory-implement` it passes `--allow-tool` for `github`, `safeoutputs`, `shell` and `write`. The subagent probe had to run under the permissions of a real run.
- **The custom agent was part of the first round, as an inline sub-agent.** The handoff planned it as a second run after a working first one. gh-aw documents inline sub-agents for Copilot, and a second run would have started the chain again. This cost nothing, although the inline agent failed: the built-in subagent was not affected.
- **The model of the custom agent is `claude-haiku-5.5`:** it differs from the model of the runs, and the account is known to have it (the detection model of the runs in Task 4).
- **Second round with both variants (user):** the `model` argument of `task`, and a repository agent file. The user was asked because the agent file changes the lock file of `factory-implement` until the revert; the alternatives were the `model` argument alone, or no second round. The chain job was removed for this round, so it was one run.
- **Rejected in the first round: the repository agent file.** It was tried before the first commit and removed when the compile changed `factory-implement.lock.yml`.
- **The throwaway issue 12 is closed and the label `factory:probe` is deleted.** The comments of the four runs stay on the issue.

### Review Focus

- **Behavior claims:**
  - A run started with `workflow_dispatch` by the workflow token passes the role check when its `aw_context` names a trigger label and the actor who set it; the check then validates that actor. This holds for a second hop that passes the received context on unchanged.
  - Copilot CLI starts a subagent with the tool `task` inside the sandbox, under the four `--allow-tool` entries of a real run.
  - A subagent runs on another model than the run through the `model` argument of `task`, or as a custom agent from `.github/agents/<name>.agent.md` with `model:`. An inline sub-agent does not register.
- **Plan deviations:** No plan (fix lane)
- **Assumptions / choices:**
  - The role check was only seen to pass, for an admin. A denied actor in `aw_context` was not provoked; no second account is available.
  - The parameter list of `task` is the agent's own report in its comment. The artifacts do not hold the tool schema. Confirmed by events of the session log are the parameter `model` and the agent type `probe-reviewer`.
  - The second round is one run. Every claim of the first round was seen in three runs.
  - Why the compiler keeps only three frontmatter fields of an agent is read from `CompileAgentMetadata`; the effect was seen in the extracted file and in the log of Copilot CLI.
- **Scope notes:**
  - State outside the repository changed: issue 12 on the fork with the comments of four runs, now closed; four commits on `origin/master` that cancel each other; about 50 AI credits for the agents and about 1 per run for detection; the design document in the sibling repository.
  - `factory-implement.lock.yml` differed on `origin/master` between the commits `4740fbe` and `93a6953`, in its manifest line only. No run of `factory-implement` was started in that time.
- **Read next:**
  - "One run per task" in `~/projects/software-factory/design/target-design-and-roadmap.md` — the results as the design now states them; check the wording against this log.
  - `git show 12e4a1b:.github/workflows/factory-probe.md`, the job `chain` — the dispatch as it was tested, the template for the chain of the second slice.

### Test Evidence

Versions in all runs: gh-aw `v1.2.2`, Copilot CLI `1.0.103`, firewall `v0.29.11`. Times are UTC on 2026-12-08.

Before the first commit, inside the session sandbox:

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The first attempt failed with the message quoted under Key Decisions. `actions: write` compiled without `--approve`, and `needs: [activation, safe_outputs]` was accepted for a custom job.
- Lock file of the probe: 70 `uses:` lines, each pinned to a commit SHA; write permissions `actions` (job `chain`) and `issues` (`activation`, `safe_outputs`, `conclusion`); `GH_AW_REQUIRED_ROLES: "admin,maintainer,write"`.
- The step of the job `chain`, extracted from the lock file and run with a stand-in for `gh` that prints its arguments: `issues` with `{}` → dispatch with hop 1; `workflow_dispatch` with hop 1 → dispatch with hop 2 and the context otherwise unchanged; `workflow_dispatch` with hop 2, `workflow_dispatch` with `{}`, `issues` with hop 1, and an empty context → no dispatch, exit 0; a context that is no JSON → exit 5, no dispatch.
- `probe.sh` against a stand-in for `gh` with canned JSON: a chain of three runs, a chain that ends after a skipped second run, the output of the new comments, both usage errors (exit 2) and `clean`.
- Three variants of the probe source compiled outside the repository: without the inline agent and with `network.allowed: [defaults]` → `--allow-all-tools --deny-tool workflow`; with `[defaults, node]` → the four `--allow-tool` entries; with the issue text in the prompt and `[defaults]` → `--allow-all-tools`. The network list decides, not the inline agent.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed.

First round, commit `12e4a1b`, `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular new <directory>`, which created issue 12:

| Run | Event | Hop | Started by | Role check | Seen completed | Agent credits |
|---|---|---|---|---|---|---|
| 48024829532 | `issues` | 0 | label at 08:59:29 | 08:59:44 | 09:05:14 | 14.7 |
| 48025720771 | `workflow_dispatch` | 1 | dispatch at 09:04:51 | 09:05:42 | 09:10:59 | 14.7 |
| 48026681370 | `workflow_dispatch` | 2 | dispatch at 09:10:29 | 09:11:05 | 09:15:50 | 6.7 |

- All jobs of all three runs succeeded: `pre_activation`, `activation`, `agent`, `detection`, `safe_outputs`, `chain`, `conclusion`.
- Role check of the first run: "Checking if user 'lutzleonhardt' has required permissions", "Repository permission level: admin". Of both dispatched runs, whose actor is `github-actions[bot]`: "Validating centralized workflow_dispatch against originating actor 'lutzleonhardt'", "Event workflow_dispatch requires validation", then the same permission lines.
- Job `chain`: the first run dispatched with the context described under Key Decisions and `probe_hop` "1"; the second with the same context and `probe_hop` "2", `run_id` still naming the first run; the third printed "event workflow_dispatch, hop 2: the chain ends here".
- Each dispatched run waited for the run before it: its first job started after that run was seen completed.
- Comments on issue 12: start comment, agent comment and end comment for the first run; for each dispatched run the agent comment only. `safe_outputs` of the second run: "Resolved target issue #12 (target config: triggering)". Its `activation`: "Event is workflow_dispatch – skipping label removal". In the lock file the steps for the reaction and the start comment are conditioned on `github.event_name == 'issues'` and other native events.
- The prompts of the dispatched runs name issue 12: the compiler extends `github.event.issue.number` in the prompt with `|| inputs.item_number`.
- Subagent, the same in all three runs, from `agent-session.jsonl`: a `task` call with `agent_type: "explore"`, then `subagent.started` (`agentName` `explore`, model `claude-sonnet-5.5`, reasoning effort low), one `grep` call by the subagent, `subagent.completed` with about 12,600 tokens. The agents did not read `package.json` themselves.
- Custom agent, the same in all three runs: the `task` call with `agent_type: "probe-reviewer"` failed with "Unknown agent_type: probe-reviewer. Valid types are: explore, task, general-purpose, code-review, research, security-review".
  - The extracted file in the artifact has the frontmatter `{"model":"claude-haiku-5.5"}`; the source had `description` and `model`.
  - Log of Copilot CLI: ".github/agents/probe-reviewer.agent.md: custom agent markdown frontmatter is malformed: description: Required".
  - `agent/model-resolution.json`: `probe-reviewer` configured and resolved `claude-haiku-5.5`, status `exact`; `main` configured `auto`, resolved `claude-sonnet-5.5`. The resolution worked; the registration failed.

Second round, commit `4740fbe`, run 48029000236 on issue 12 (label at 09:24:00, seen completed at 09:29:23, 13.6 agent credits):

- `task` with `agent_type: "explore"` and `model: "claude-haiku-5.5"` → `subagent.started` with model `claude-haiku-5.5`, `taskModelSource: "task_argument"`, `modelSelectionSource: "explicit_override"`; completed with one tool call and 12,691 tokens.
- `task` with `agent_type: "probe-reviewer"` and no model → `subagent.started` with model `claude-haiku-5.5`, `taskModelSource: "custom_agent_definition"`; completed with one tool call and 68,542 tokens. Its answer ends with the marker line of the agent file. Its tool list is `["*"]`; the file sets no `tools`.
- `sandbox/firewall/logs/api-proxy-logs/token-usage.jsonl`: four requests for `claude-haiku-5.5` and four for `claude-sonnet-5.5`, all on `/chat/completions` with status 200.
- The agent's report of the parameters of `task`: `agent_type` (the six built-in types and `probe-reviewer`), `context_tier`, `description`, `mode` (`sync`, `background`), `model`, `name`, `prompt`, `reasoning_effort`.
- Compiling with the agent file changed the manifest line of both lock files: `agent_metadata` holds the model of the file under a hash.

Temporary probes: all gone.

- Commits `12e4a1b` and `4740fbe` are reverted by `6f22e9c` and `93a6953`; `git diff --stat a7498f7 6f22e9c` is empty.
- `probe.sh lutzleonhardt/jira-clone-angular clean` deleted the label; the fork has the four `factory:` labels of the first slice again.
- The sources stay readable in the history: `git show 12e4a1b:.github/workflows/factory-probe.md` (chain and inline agent), `git show 4740fbe:.github/workflows/factory-probe.md` and `git show 4740fbe:.github/agents/probe-reviewer.agent.md` (second round), `git show 12e4a1b:.github/factory/probe.sh`.
- The downloaded artifacts and the copies of the gh-aw sources lie in the session's scratch directory, outside the repository. The artifacts of a run can be fetched again with `gh aw audit <run-id> --repo lutzleonhardt/jira-clone-angular -o <directory>` while GitHub retains them.

`casefile check` → `no checks in docs/checks`, exit 0.

Not tested: a denied actor in `aw_context`; `on.bots`, which the handoff named for the case of a denial; more than two hops; a dispatched run that reads the issue text (`steps.sanitized.outputs.text`); a subagent that writes files or calls a safe output; a model of another vendor for a subagent; a `tools` restriction in an agent file; `engine.copilot-sdk`, the mode gh-aw's own smoke test for inline sub-agents uses.

### Open Issues

- The edit of the design document in `~/projects/software-factory` is not committed (→ user)
- `handoff.md` in the repository root is still there, untracked; it asks to be deleted once the probes are recorded (→ user)
- Promoted: recheck inline sub-agents with Copilot CLI after a gh-aw upgrade (→ improvements register)
- Promoted: `network.allowed` with `defaults` alone switches Copilot CLI to `--allow-all-tools` (→ improvements register)

### Context for Next Task

For the spec of the second slice.

The chain:

- The last job of a run dispatches the next one with `gh workflow run <lock file> -f item_number=… -f aw_context=…` and the permission `actions: write`. The labeled run builds the context, a dispatched run passes `inputs.aw_context` on.
- The role check needs `actor` and `trigger_label` in the context. The comment steps need `event_type: "issues"`, `item_type: "issue"` and `item_number`. `generate_aw_info.cjs` warns without `run_id`, `repo` and `workflow_id`. Nested objects are rejected; own flat keys such as a task number pass through.
- A job with `detection-gate: status-only` cannot read outputs of `activation`. It may depend on `activation` and read its result, and it must: `if: always()` needs `needs.activation.result == 'success'`, or a denied run dispatches.
- A dispatched run gets no reaction, no start comment and no end comment from gh-aw, and removes no label. Whatever the issue should show for a task run, the run writes itself. The agent's `add_comment` with the default target reaches the issue.
- Runs of one concurrency group queue: the dispatched run is created while the dispatching run still runs and starts when that one has ended. GitHub keeps one pending run per group.
- `aw_context` is described as reserved for gh-aw. The fields above are what `v1.2.2` reads; an upgrade can change them, so the chain needs a live check after every upgrade.

Subagents:

- The tool is `task`; its built-in agent types are `explore`, `task`, `general-purpose`, `code-review`, `research` and `security-review`. gh-aw switches the built-in agent `rubberDuck` off.
- For a reviewer on another model, the `model` argument of the call needs no file. A repository agent file gives the reviewer its own instructions, at two prices: every lock file carries its model, so a change means recompiling all workflows, and without `tools:` the agent gets all tools, which cost 68,542 tokens for a job that `explore` did with 12,691.
- Evidence of a subagent in the artifacts of a run: the events `subagent.started` and `subagent.completed` in `agent-session.jsonl`, `agent/model-resolution.json`, and the requests per model in `sandbox/firewall/logs/api-proxy-logs/token-usage.jsonl`. The comment of an agent is no evidence.

Measured: a probe run took about five minutes from its start to its end, and 7 to 15 credits for the agent plus about 1 for detection.

### Git State

`git diff --stat`:

```
 docs/improvements.md | 2 ++
 1 file changed, 2 insertions(+)
```

`git status --short`:

```
 M docs/improvements.md
?? docs/work/master/task-log/chore-probe-chain-and-subagent.md
?? handoff.md
```

Inside the session sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Sessions

- claude-code 86a27975-4c53-4ecc-b82e-7e5b04b993e7 (2026-12-08) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/86a27975-4c53-4ecc-b82e-7e5b04b993e7.jsonl
