# Task 4 — Add the label-triggered workflow shell

### Task

Add the gh-aw workflow `factory-implement` with a stub agent: the label `factory:implement` on an issue starts one run that posts one comment, behind a role gate, a per-issue concurrency group, the agent sandbox, threat detection and explicit limits. The compile step became a script, `.github/factory/compile.sh`.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The live checks ran on GitHub on 2026-11-29 against the commit `9a09390`: five label events started five runs. The first failed because the Copilot plan of the token owner had no model enabled; after the upgrade to Copilot Pro the other four succeeded. `T4-AC-03` is met for successful runs only: after a failed agent the status comment keeps its start text. The user decided to close that gap in Task 5 with the label `factory:blocked`. Two changes made after the live checks, a corrected comment and append-only status comments, are in the second commit, `2420feb`; one run of that state succeeded on GitHub and showed the end comment as a comment of its own. Independent review has not been performed. Both commits are pushed; only this log has changed since.

### Runtime model

```mermaid
flowchart TD
  L["Label factory:implement added to issue N"] --> G{"Run active in group<br/>factory-implement-N?"}
  G -- yes --> P["Run waits as pending<br/>until the active run has ended"]
  P --> PA
  G -- no --> PA["pre_activation<br/>role check: admin, maintainer, write"]
  PA -- "actor has none of the roles" --> X["All later jobs are skipped,<br/>the label stays on the issue"]
  PA -- activated --> A["activation, issues: write<br/>reaction, start comment, label removed"]
  A --> AG["agent, read only<br/>Copilot CLI behind the firewall,<br/>records the comment request in a file"]
  AG --> D["detection, contents: read<br/>second model run judges the agent output"]
  D -- "no success" --> C
  D -- success --> S["safe_outputs, issues: write<br/>posts at most one comment on issue N"]
  S --> C["conclusion, issues: write<br/>after a successful agent: end comment,<br/>after a failed agent: nothing on the issue"]
```

The job chain and its conditions are read from the compiled workflow. Observed in the live checks: a run for an issue with an active run started three seconds after that run had ended, and runs for two issues ran side by side. The end comment as a comment of its own was observed in one run of the final code.

### Files Modified

- `.github/workflows/factory-implement.md` (new) — the workflow source: trigger, role gate, permissions, concurrency, network, limits, safe outputs and the stub prompt; in the second round append-only status comments and a corrected comment about failed runs
- `.github/workflows/factory-implement.lock.yml` (new, generated) — the compiled GitHub Actions workflow, 2359 lines, six jobs, 128 steps
- `.github/aw/actions-lock.json` (new, generated) — the compiler's cache of action pins; holds one entry, `github/gh-aw-actions/setup@v1.2.2`
- `.gitattributes` (new, generated) — one line that marks `.github/workflows/*.lock.yml` as generated; it has no trailing newline, as the compiler writes it
- `.github/factory/compile.sh` (new) — installs the pinned gh-aw release when it is missing or another version is installed, then compiles and validates all workflow sources
- `.github/factory/bootstrap.sh` (modified) — additionally enables Actions for the repository and reads the setting back in a section `== actions ==`
- `docs/improvements.md` (modified) — two promoted items in the first round, two in the second
- `docs/work/master/task-log/task-4-workflow-shell.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 4 block; additionally the one line that defines `XC-02`, and a search outside the Task 4 block for `daily`, `network`, `model` and `recompile`, to assign open issues to tasks
- `docs/work/master/task-log/task-3-bootstrap-github-config.md` — read in full; `docs-plan-creation.md` — Key Decisions to Open Issues; `docs-amend-first-slice.md` and `task-2-gate-script.md` — only the lines matching the task's terms
- `.github/factory/bootstrap.sh`, `.nvmrc`, `docs/improvements.md`
- Help texts of `gh` 2.105.0: `extension install`, `extension list`
- External, fetched on 2026-11-29 from the tag `v1.2.2` of `github/gh-aw` (`raw.githubusercontent.com/github/gh-aw/v1.2.2/…`): the schema `pkg/parser/schemas/main_workflow_schema.json` and the pages `reference/threat-detection.md`, `reference/engines.md`, `reference/engines/copilot.md`, `reference/model-tables.md`, `reference/frontmatter.md`, `reference/triggers.md`, `reference/command-triggers.md`, `reference/safe-outputs.md`, `reference/concurrency.md`, `reference/network.md`, `setup/cli.md` under `docs/src/content/docs/`; the release list of `github/gh-aw` (latest stable is v1.2.2, published 2026-11-10)
- Second round. External, fetched on 2026-11-29 from the tag `v1.2.2` of `github/gh-aw`: `actions/setup/js/handle_agent_failure.cjs`, `report_incomplete_handler.cjs` and `notify_comment_error.cjs`, the scripts behind three steps of the conclusion job; `docs/src/content/docs/troubleshooting/common-issues.md`; the status summary of `githubstatus.com`
- The artifacts of the failed run 46274304733, downloaded by the user with `gh aw audit` into the session's scratch directory
- Third round, from the same tag: `actions/setup/js/handle_noop_message.cjs` and `conclusion_summary.cjs`

### Key Decisions

- **Three sources, in this order of authority.** The keys were first checked against the schema and the documentation of v1.2.2, then compiled. Where the compiled workflow disagrees with the documentation, the compiled workflow counts, as the plan says. To see what a single key changes, variants of the source were compiled outside the repository and compared with the real lock file.
- **The compile step is a script (user).** The user does not want to type setup commands by hand later, and pointed at `bootstrap.sh` as the pattern. `compile.sh` is a second script and not a part of `bootstrap.sh`: `bootstrap.sh` sets state of a repository on GitHub, `compile.sh` installs a tool on the developer machine and writes files into the working tree. Tasks 5 and 6 recompile, so the script has more than one use in this slice.
- **The gh-aw version stands in one place, `compile.sh`.** The script compares the installed version with the pin on every run and replaces a different one: a different compiler produces a different lock file. The comment at the top of the workflow source points to the script instead of repeating the number. The lock file records the version it was compiled with in its first line.
- **`gh extension install github/gh-aw --pin v1.2.2`,** not `github/gh-aw@v1.2.2`. `--pin` is the form the help text of `gh` 2.105.0 documents; the `@` form stands only in the gh-aw documentation and was not tried.
- **`compile.sh` compiles every workflow source,** not only `factory-implement`: no argument, and a second workflow (the user asked about a triage workflow with its own model) needs no change of the script. It does not pass `--approve`: when a recompile adds secrets or actions, the compiler stops and a human decides.
- **`bootstrap.sh` sends only `enabled=true`** to `repos/<repo>/actions/permissions`. Which actions are allowed is left as it is and shown by the read-back.
- **Threat detection stays on, in strict mode, with its own budget of 100 credits (user).** The user asked whether the second model run is wasted money. It can be switched off with `threat-detection: false`, but `T4-AC-07` would fall away. Decided: keep it, cap it, measure the real cost in the live runs. The detection run has a budget of its own that defaults to 400 credits and is not covered by `max-ai-credits`; the plan did not know this. 100 is an estimate without a measured value.
- **No model is set (user agreed with the recommendation).** The compiled default for the agent is `auto`, for detection the alias `detection`, which resolves to a small model. Both can be overridden without a recompile by the repository variables `GH_AW_MODEL_AGENT_COPILOT` and `GH_AW_MODEL_DETECTION_COPILOT`, or in the source with `engine.model`, where an effort is appended as `?effort=…`. The stub says little about the cost of a real run; the choice belongs to Task 6.
- **Concurrency.** The authored group is `factory-implement-<issue>` with `cancel-in-progress: false`; the expression falls back to `inputs.item_number`, because `label_command` also generates a `workflow_dispatch` trigger. No `queue` key is written, so the GitHub default applies, which keeps one pending run per group; that matches the plan's decision that duplicate label events are dropped, not queued.
- **`job-discriminator` is set for the conclusion job, not for the agent job.** The documentation says that all agent jobs share a group `gh-aw-<engine>`; the compiled workflow has no concurrency group on the agent job, with or without the key. What the key changes is the group of the generated conclusion job, from one group for all runs to one per issue, and the compiler warns when the key is missing.
- **No run files an issue.** The plan switches off two reporters. The compiled workflow showed three more that were active: missing-tool reports, incomplete reports and the report of failed custom jobs. All five are off. `report-failed-jobs: false` is set although the workflow has no custom job yet, because the comment in the source states the rule for the whole workflow and Task 5 adds custom jobs. Two further keys, `noop.report-as-issue` and `report-missing-data.create-issue`, were tried and removed: compiling with and without them gave the same lock file.
- **Comments go to issues only (user approved).** With `pull-requests: false` at `status-comment` and at `add-comment`, no job holds write access to pull requests; before, `safe_outputs` and `conclusion` had it. The only write permission in the whole workflow is now `issues`. Task 6 brings the permission back for `safe_outputs` when it adds the pull request output.
- **The stub prompt gets the issue through `steps.sanitized.outputs.text`,** the sanitized title and body, as the documentation recommends over raw event fields, and the number through `github.event.issue.number`. On the `workflow_dispatch` path both are empty; that path is not an acceptance criterion and is not served.
- **`network.allowed: [defaults, node]` as the plan says.** The compiled list has 53 hosts. `node` is wider than the npm registry: it also covers hosts such as `cdn.jsdelivr.net`, `esm.sh`, `deno.land` and `storage.googleapis.com`. Listing single hosts instead makes strict mode warn. Narrowing is deferred to Task 6, where the gate runs inside the sandbox and the real need is known.
- **`strict: true` is not written into the source.** Strict mode is the default, and `compile.sh` passes `--strict` to both commands.
- **Order: commit and push before the live checks (user).** The push also publishes the five local commits of Tasks 1 to 3.
- **The role gate is evidenced from the compiled workflow only (user):** no second GitHub account is available.
- **No committed test for the two scripts,** as decided for `bootstrap.sh` in Task 3. Both were checked against a stand-in for `gh`, recorded under Test Evidence.
- **The task stayed one task.** The deviations listed under Review Focus are lines of one source file and two small scripts; the acceptance criteria are unchanged. The file count grew from the briefed four to six through the user's request for scripts.
- **Workflow permissions on GitHub are of two kinds** (clarified for the user). `default_workflow_permissions` is a default: it applies to jobs that declare no `permissions`, and a job can ask for more. `can_approve_pull_request_reviews` is a hard switch: without it no job can create a pull request, whatever the workflow declares. Task 4 does not need the switch; Task 6 does.
- **Correction:** user — the setup was handed over as single commands to type (`gh extension install …`, a `gh api` check) — repeatable steps of the factory belong in committed scripts — `no check: a way of working, not a property of the files, so no script can detect it; it is kept as agent memory`.

— session 2026-11-29

The lines below were added after the live checks, in the same session as the lines above.

- **The free Copilot plan did not carry a run; Copilot Pro does (user).** In the first live run every inference request was answered with HTTP 502, 24 for the agent and 6 for detection. The artifacts of the run show that the requests reached `api.githubcopilot.com`, that the token authenticated (the list of 43 models was loaded with it) and that each of the 43 models carried the note "Model is not enabled in the Copilot model picker". The token was confirmed on its settings page: user permission "Read access to user copilot requests", repository permission "Read access to metadata", access to all repositories of the owner. The Copilot settings page offered an upgrade "for higher usage limits, premium models"; the plan before the upgrade was not shown by name and is taken to be the free plan. The user upgraded to Copilot Pro between the first and the second run, and the second run succeeded with no other change. This answers the open question the plan names.
- **The 502 comes from the proxy in the sandbox, not from Copilot.** Its text is "Upstream request failed and no fallback model could be dispatched", and the proxy's model fallback is switched off for Copilot (`suppression_reason: copilot_standard_authoritative`). What Copilot itself answered is in none of the logs. The harness classified the failure as `capi_server_error` and the conclusion job as `engine_outage`; both read like an outage, although the cause was the plan.
- **Observed models.** `auto` resolved to `claude-sonnet-5.5` for the agent, the alias `detection` to `claude-haiku-5.5`. This refines the decision above that no model is set.
- **Rejected: a test with another model through the repository variables.** It was proposed before the model list was read; with no model enabled it would have failed in the same way. Whether the variables had been set is not recorded; the command that started the second run deleted them first.
- **A failed run leaves no trace on the issue; the signal moves to Task 5 (user).** The step `Handle agent failure` of the generated conclusion job calls `core.setFailed` when the agent output holds a `report_incomplete` item (`handle_agent_failure.cjs`, "Agent reported that it could not complete the task"), and such an item was recorded for the agent that ended without output. The following step `Update reaction comment with completion status` has no `always()` condition and is skipped; a variant compiled with default reporting has the same two steps. gh-aw's own failure signal is the failure issue, which this workflow switches off. Decided: keep the reporters off and let a job of the workflow's own set `factory:blocked` in Task 5. Rejected: switching the failure issue back on, which files an extra issue per failed run; `report-incomplete: false`, which might keep the status step alive but is an untested reading of the source and removes a diagnostic signal.
- **The comment in the source was wrong and is corrected.** It said that a failed run is signalled on the triggering issue. It now says that no run files an issue of its own and that a failed run leaves no trace on the triggering issue. The rule "no run files an issue" of the decision above stands.
- **Append-only status comments (user).** `safe-outputs.messages.append-only-comments: true`: the end of a run becomes a comment of its own instead of an edit of the start comment. The user found the edited comment confusing: GitHub sorts comments by the time they were created, so the success text stood above the stub comment. A successful run now leaves three comments instead of two. For a failed agent nothing changes, because the step that would write the end comment is the skipped one.
- **`T4-AC-04` counts as shown, with one limit.** The command for the third check was to set the second label as soon as the first run had removed the label. Its wait loop never saw the label disappear and gave up after 220 seconds, most likely because `gh --jq` prints a JSON null as an empty line while the loop compared with `null`. The second label on issue 1 therefore came after the agent job of the first run had ended, while its detection and conclusion were still running. Observed is that the whole second run waited for the whole first run. The check was not repeated with a corrected loop.
- **The source and the lock file are committed together.** The lock file records a hash of the frontmatter in its first line, the activation job has a step `Check workflow lock file` and an output `stale_lock_file_failed`, and the hash changed with the edit of a comment. A run with a source newer than its lock file was not tried.
- **Correction:** user — the comment in the source and this log said that a failed run is signalled on the triggering issue, while after the first live run the status comment still showed its start text and nothing else pointed to the failure — the claim was written from the intention of the plan and never checked against the generated conclusion job — `no check: the behavior shows only in a run on GitHub, not in the files; the gap itself is handed to Task 5`.

— session 2026-11-29

Added after the run of the final code, still in the same session.

- **`noop` stays enabled.** In the successful runs the agent called `noop` after `add_comment`. gh-aw then adds a fixed sentence to the end comment, "The agent completed and reported one or more actions. The no-op output is a completion signal, not a claim that no action was taken." (`handle_noop_message.cjs`, category `reported_action`); the user asked whether the sentence comes from this repository, and it does not. Rejected: `noop: false`. A later agent needs `noop` to say that nothing was to do, and the documentation says that a run fails when an agent ends without any safe output. This was a recommendation the user did not object to.
- **The run of the final code is recorded in this task,** not left to Task 5 as first intended: the user asked for a further wrap-up after seeing the run.

### Review Focus

- **Behavior claims:**
  - A label event `factory:implement` on an issue starts one run with the jobs `pre_activation`, `activation`, `agent`, `detection`, `safe_outputs`, `conclusion`, and `activation` removes the label. When the actor has none of the roles admin, maintainer or write, every job after `pre_activation` is skipped; this last part is read from the file only.
  - Runs for one issue wait for each other, runs for different issues run side by side.
  - The agent job has read permissions only, and the single write permission of the workflow is `issues`. A run is bounded by 30 minutes for the agent job, 20 minutes for the agent step, 100 turns and 300 credits, plus 10 minutes and 100 credits for detection. When detection does not succeed, `safe_outputs` does not run.
- **Plan deviations:**
  - `gh extension install github/gh-aw@v1.2.2` and `gh aw compile factory-implement --strict` as commands → `.github/factory/compile.sh` with `--pin`, compiling all sources, validating with `--strict` → the user's request for scripts.
  - "Record the version in a comment at the top of the workflow source" → the comment names `compile.sh`, which holds the version → one place for the pin.
  - Two reporters switched off → five → the compiled workflow showed three more.
  - `status-comment: true` → the object form with `pull-requests: false`; `add-comment` additionally with `pull-requests: false` → no write access to pull requests; approved.
  - One status comment that shows the final state → a start comment and an end comment of its own (`append-only-comments`) → the user's request after the live checks.
  - `T4-AC-03` "when the run ends the comment shows the final state" → not met after a failed agent → gh-aw skips the status step then; the signal is handed to Task 5; approved.
  - Not in the plan: `concurrency.job-discriminator` → per-issue group of the conclusion job, and the compiler warns without it.
  - Not in the plan: `safe-outputs.threat-detection.max-ai-credits: 100` → detection has a budget of its own; approved.
  - Not in the plan: `bootstrap.sh` enables Actions and reads the setting back → the open issue of Task 3, and the rule of its log for further settings on GitHub.
  - Key Locations: `.github/factory/compile.sh` and `.github/factory/bootstrap.sh` are not named in the block.
  - `T4-AC-06` "plus the npm package registry" → met as "plus the `node` ecosystem of gh-aw", which is wider.
- **Assumptions / choices:**
  - That the plan caused the first failure is concluded from the note on every model of the list and from the success right after the upgrade. Copilot's own answer to the refused requests was never seen.
  - The end comment as a comment of its own was seen in one run; its full text was cut off by the read-out, which showed the check mark and the link to the run.
  - The reading of the gh-aw source for the silent failure is matched by one observed failed run.
  - The compiler does not need GitHub to produce the lock file: a compile inside the agent sandbox, where its two calls to `api.github.com` were refused, and a compile by the user with network access gave the same file for the state of the first commit.
  - `compile.sh` reads the installed version from the third tab-separated column of `gh extension list`. On this machine the line is `gh aw`, `github/gh-aw`, `v1.2.2`.
  - `report-failed-jobs` concerns custom jobs only, according to the schema; the workflow has none yet, so the key was set on the wording of the schema.
  - The stub relies on the model to post exactly the requested line, which it did in four runs; `add-comment.max: 1` bounds the number of comments, not their text.
- **Scope notes:**
  - State outside the repository changed: the issues 1 and 2 are open on the fork and carry the comments of five runs; the Copilot plan of the account was upgraded by the user; gh-aw v1.2.2 is installed as a `gh` extension on the user's machine.
  - `bootstrap.sh` changed although the task block does not name it; its new call ran against GitHub once, started by the user, and found Actions already enabled.
  - `docs/improvements.md` changed outside the task surface.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the `concurrency` and `safe-outputs` blocks — every deviation from the plan sits there.
  - `.github/workflows/factory-implement.lock.yml`, the steps `Handle agent failure` and `Update reaction comment with completion status` of the job `conclusion` — the reason a failed run is silent.
  - `.github/factory/compile.sh`, the version comparison — it removes an installed extension when the version differs.

### Test Evidence

Checks on the final code, 2026-11-29:

- `./.github/factory/compile.sh` → exit 0; for compile and for validate each `✓ .github/workflows/factory-implement.md` and `✓ Compiled 1 workflow: 1 succeeded, 0 warnings`. The compiler additionally prints an info tip about `permissions.copilot-requests`; it is not a warning. Run inside the agent sandbox; two calls to `api.github.com` were refused there.
- The lock file, parsed with a script (PyYAML and regular expressions):
  - First line: `compiler_version` is `v1.2.2`, `strict` is true. Triggers: `issues` with `types: [labeled]`, and `workflow_dispatch` with the inputs `item_number` and `aw_context`.
  - `pre_activation`: no `needs`; step `Check team membership for workflow` with `GH_AW_REQUIRED_ROLES: "admin,maintainer,write"`; output `activated`.
  - `activation`: `needs: pre_activation`, `if: needs.pre_activation.outputs.activated == 'true' && …`; steps `Add eyes reaction for immediate feedback`, `Add comment with workflow run link`, `Remove trigger label`; permissions `actions: read`, `contents: read`, `issues: write`.
  - `agent`: `needs: activation`; permissions `contents: read`, `issues: read`, `pull-requests: read`; `timeout-minutes: 30`; step `Execute GitHub Copilot CLI` with `timeout-minutes: 20`; `GH_AW_MAX_TURNS: 100`; `GH_AW_MAX_AI_CREDITS="300"`; no concurrency group.
  - `detection`: `if: always() && needs.agent.result != 'skipped'`; permission `contents: read`; `timeout-minutes: 10`; `GH_AW_MAX_AI_CREDITS="100"`; `GH_AW_DETECTION_CONTINUE_ON_ERROR: "false"`.
  - `safe_outputs`: `if: (!cancelled()) && needs.agent.result != 'skipped' && needs.detection.result == 'success'`; permission `issues: write`; handler configuration `add_comment` with `max: 1`.
  - `conclusion`: `if: always() && (needs.agent.result != 'skipped' || …)`; permissions `actions: read`, `issues: write`; step `Update reaction comment with completion status`; group `gh-aw-conclusion-factory-implement-${{ github.event.issue.number || inputs.item_number }}`.
  - Top level: `permissions: {}`; concurrency group `factory-implement-${{ github.event.issue.number || inputs.item_number }}` with `cancel-in-progress: false`.
  - Write permissions in the whole file: `issues` only.
  - 71 `uses:` lines, six distinct actions, each pinned to a 40-digit commit SHA; container images referenced with a digest.
  - Firewall configuration of the agent: 53 allowed hosts, `registry.npmjs.org` among them; `maxRuns` 100, `agentTimeout` 20.
  - Reporters: `GH_AW_FAILURE_REPORT_AS_ISSUE`, `GH_AW_MISSING_TOOL_CREATE_ISSUE`, `GH_AW_REPORT_INCOMPLETE_CREATE_ISSUE`, `GH_AW_NOOP_REPORT_AS_ISSUE` and `GH_AW_BLOCKED_VERSION_REPORT_AS_ISSUE` are `"false"`; the steps `Report failed jobs` and `Log detection run` do not exist; no `create_…issue` handler is configured.
  - Models: `COPILOT_MODEL` falls back to `'auto'` for the agent and to `'detection'` for detection.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed (the existing self-test of the gate, unaffected).
- `bash -n` on `compile.sh` and `bootstrap.sh` → no error; both have the file mode 755.
- `casefile check` → `no checks in docs/checks`, exit 0.

Runs the user started against GitHub on 2026-11-29, output pasted into the session:

- `./.github/factory/bootstrap.sh lutzleonhardt/jira-clone-angular` with the new section → error output empty; `== actions ==` shows `{"enabled":true,"allowed_actions":"all","sha_pinning_required":false}`; the other sections are as in Task 3 (four labels, issues enabled, workflow permission `read`, pull request creation allowed, secret present).
- `./.github/factory/compile.sh` on an earlier state of the source → error output empty; installed gh-aw v1.2.2 and compiled with `1 succeeded, 0 warnings`, twice. This run was overtaken by later edits of the source; its six action pins are the ones of the final lock file.
- `./.github/factory/compile.sh` on the final source, with network access → error output empty, `1 succeeded, 0 warnings` for compile and for validate. The SHA-256 of the lock file is the same before and after this run (it starts with `b0c7e0fbc53122b3`), so the file compiled inside the sandbox is the one a compile with network access produces. `.github/aw/actions-lock.json` and `.gitattributes` are unchanged as well.

Temporary probes, all outside the repository in the session's scratch directory:

- The frontmatter of an earlier state of the source against the schema of v1.2.2, with `ajv` and `js-yaml` from the project's `node_modules` → valid. Control: a top-level `roles` key, a misspelled key under `threat-detection` and an unknown key under `label_command` were each rejected. Later edits of the source were checked by the compiler instead.
- `compile.sh` against a stand-in for `gh` that records its arguments and never talks to GitHub, started from another directory: nothing installed → `extension install github/gh-aw --pin v1.2.2`, then `aw compile --strict` and `aw validate --strict` in the repository root; `v1.2.2` installed → no install; `v1.2.20` installed → `extension remove gh-aw`, then the install; a failing compile → exit 3 and no validate.
- `bootstrap.sh` against the same stand-in → exit 0, twelve recorded calls, all naming `lutzleonhardt/jira-clone-angular`, among them `api --method PUT repos/…/actions/permissions -F enabled=true` and the read-back `api repos/…/actions/permissions`.
- Four variants of the source compiled in scratch directories: without `job-discriminator` (only the conclusion group changes, and the compiler warns), without any authored concurrency (the generated group contains the label name and `queue: max`), with default reporting (three reporters `"true"`, the step `Log detection run` and a permission `checks: read` appear), and with comments restricted to issues (the pull request write permission disappears; this variant became the source).

The probes are gone from the repository: none was ever written into it.

Not tested: any run on GitHub (see Acceptance Coverage); `shellcheck` (not installed); the `workflow_dispatch` path; a detection finding, a refused network request and a denied role as provoked cases.

— session 2026-11-29

Live runs on the fork, started by the user on 2026-11-29 with commands from the session; all five ran the workflow of commit `9a09390`. Times are UTC; a run has ended when its conclusion job has ended.

| Run | Issue | Label set | Run created | First job started | Agent job | Run ended | Result |
|---|---|---|---|---|---|---|---|
| 46274304733 | 1 | 14:42:25 | 14:42:27 | 14:42:31 | 14:43:08 to 14:46:29 | 14:48:41 | failure |
| 46279330573 | 1 | 15:36:04 | 15:36:05 | 15:36:13 | 15:37:28 to 15:39:14 | 15:41:14 | success |
| 46280140464 | 1 | 15:44:59 | 15:44:59 | 15:45:03 | 15:45:43 to 15:47:21 | 15:49:27 | success |
| 46280142579 | 2 | 15:44:59 | 15:45:00 | 15:45:04 | 15:45:56 to 15:47:31 | 15:50:18 | success |
| 46280486361 | 1 | 15:48:39 | 15:48:41 | 15:49:30 | 15:50:11 to 15:51:55 | 15:53:48 | success |

- Five label events, five runs. After the runs neither issue carried a label; issue 1 took the label four times. The repository holds the issues 1 and 2 only: no run filed an issue.
- First run, on the plan before the upgrade: `pre_activation` and `activation` succeeded, `agent` and `detection` failed, `safe_outputs` was skipped, `conclusion` failed. On the issue: an eyes reaction, the start comment of 14:42:58 with a link to the run, the label removed. After the run the comment still read "has started processing this issue"; there was no stub comment and no other trace of the failure.
- Second run: all six jobs succeeded. Status comment created at 15:37:18, 74 seconds after the label, with the text "✅ Factory implement completed successfully!" after the run. Stub comment at 15:40:48: "Stub run for issue #1: Factory live check 1". Its footer names `copilot · auto (Claude Sonnet 5.5)`, about 12 credits for the agent and about 1 for detection.
- Third and fourth run, labels set on two issues in the same second: the two agent jobs overlapped from 15:45:56 to 15:47:21. Status comments at 15:45:34 and 15:45:40, stub comments at 15:48:58 and 15:49:54 ("Stub run for issue #2: Factory live check 2"). The footer on issue 2 names about 5 credits for the agent and about 1 for detection.
- Fifth run, a second label on issue 1 while the third run was active: created at 15:48:41, first job started at 15:49:30, three seconds after the third run had ended and 49 seconds after its own creation; the other runs started 4 to 8 seconds after their creation. The agent jobs on issue 1 ran from 15:45:43 to 15:47:21 and from 15:50:11 to 15:51:55. Status comment at 15:49:59, stub comment at 15:53:26.
- The agent job of a successful run took between 1 minute 35 seconds and 1 minute 46 seconds; a successful run ended about four and a half minutes after its label was set.

Analysis of the failed run, from its artifacts (`gh aw audit 46274304733 --repo lutzleonhardt/jira-clone-angular -o <scratch directory>`, started by the user):

- `sandbox/firewall/logs/api-proxy-logs/otel.jsonl`: 24 requests `POST /chat/completions` at the proxy, each answered with 502 after 346 ms on average; 6 more for detection, 284 ms on average.
- `sandbox/firewall/logs/access.log`: 26 connections to `api.githubcopilot.com:443` and 7 to `api.github.com:443`, all established; 24 of the Copilot connections fall into the time of the four agent attempts. No request was refused by the firewall.
- `sandbox/firewall/awf-reflect.json`: `models_fetch_complete` is true; 43 models for the provider `copilot`, each with `candidate_metadata_reason: "Model is not enabled in the Copilot model picker"`; the candidate lists of the automatic model selection are empty; `model_fallback_effective.copilot.enabled` is false; the credential kind is `fine_grained_pat`.
- `agent/model-resolution.json`: `auto` resolved to `claude-sonnet-5.5`. Detection log: `detection` resolved to `claude-haiku-5.5`.
- `agent/harness_retry.json`: four attempts, each with the failure class `capi_server_error`. Log of the Copilot CLI: "Last error: 502 Upstream request failed and no fallback model could be dispatched".
- Activation log: the step that validates the secret reports that `COPILOT_GITHUB_TOKEN` is present and a fine-grained token. It checks presence and type, not whether the token can run a model.
- `githubstatus.com` during the analysis: all systems operational, Copilot included.
- gh-aw source at `v1.2.2`: `handle_agent_failure.cjs` calls `core.setFailed("Agent reported that it could not complete the task")` for a `report_incomplete` item, which is the error annotation of the conclusion job in the failed run; `notify_comment_error.cjs` is the script of the status step and handles success and failure texts.

Checks on the final code, after the two edits of the second round:

- `./.github/factory/compile.sh` → for compile and for validate `1 succeeded, 0 warnings`, run inside the agent sandbox.
- Lock file against `9a09390`: the first line with the hash of the frontmatter, and four added lines `GH_AW_SAFE_OUTPUT_MESSAGES: "{\"appendOnlyComments\":true}"`; nothing else. Permissions as before, `issues` is the only write permission; 71 `uses:` lines, each pinned to a commit SHA; the step `Update reaction comment with completion status` still has no condition of its own.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probes of the second round: the downloaded artifacts and the copies of three gh-aw source files lie in the session's scratch directory, outside the repository. Nothing of them was written into the repository.

Not tested in the second round: a run of the final code, so the end comment as a comment of its own is not observed; a second label while the agent job itself is running; a failed run on the paid plan; a run with a source newer than its lock file.

— session 2026-11-29

A run of the final code, commit `2420feb`, started by the user on issue 2 after the push; read with `gh issue view 2 … --json labels,comments`:

- Label set at 16:39:04 UTC. Afterwards the issue carried no label.
- Three new comments in the order of the run: at 16:39:45 the start comment (rocket and link to the run), still unchanged after the run; at 16:43:16 "Stub run for issue #2: Factory live check 2"; at 16:43:41 a separate comment that starts with the check mark and the link to the run. The read-out cut each comment after 90 characters, so the words of the end comment were not shown; the two older comments of the issue are unchanged.
- From the label to the end comment the run took 4 minutes 37 seconds. The number of the run was not recorded.

Not tested after this run: a second label while the agent job itself is running; a failed run on the paid plan; a run with a source newer than its lock file.

### Acceptance Coverage

- **T4-AC-01** — partial: verified live. Five label events started five runs, every run removed the label, and issue 1 took it four times. No automated test.
- **T4-AC-02** — partial: verified from the compiled workflow, as the plan provides. `pre_activation` has no `needs`, `activation` requires `activated == 'true'`, and the other jobs depend on `activation` or on the result of `agent`. No second account, so no live case.
- **T4-AC-03** — partial: in the four successful runs a status comment linked the run 35 to 74 seconds after the label and showed "completed successfully" at the end. In the failed run it kept the start text, so the criterion is not met after a failed agent (→ Task 5). In the final code the final state is a comment of its own; one run showed it.
- **T4-AC-04** — partial: verified live. The agent jobs of two issues overlapped for 85 seconds. A run for an issue with an active run waited 49 seconds and started three seconds after that run had ended. The second label came after the agent job of the first run had ended, so two agent jobs of one issue were never due at the same moment. No automated test.
- **T4-AC-05** — partial: verified from the compiled workflow; the agent job has `contents`, `issues` and `pull-requests` at `read` and nothing else. No automated test.
- **T4-AC-06** — partial: the agent's firewall list has 53 hosts, the defaults and the `node` ecosystem of gh-aw. That is wider than "the npm package registry"; see Open Issues. No refused request was provoked.
- **T4-AC-07** — partial: verified from the compiled workflow; detection is strict and `safe_outputs` runs only when `needs.detection.result == 'success'`. In the failed run detection failed and `safe_outputs` was skipped, after a detector failure, not after a finding. No finding was provoked.
- **T4-AC-08** — partial: verified from the compiled workflow; 30 minutes, 100 turns and 300 credits are below 60, 500 and 1000. Detection is bounded by 10 minutes and 100 credits. Measured in the successful runs: under two minutes for the agent job, 5 to 12 credits for the agent, about 1 for detection.
- **T4-AC-09** — partial: the version is pinned in `compile.sh` and recorded in the first line of the lock file; all 71 `uses:` lines carry a commit SHA. Verified by a one-time script, no automated test.
- **XC-02** (contribution) — the only write permission of the workflow is `issues`; it has no pull request, label or merge output, so it can neither merge nor approve nor push. The five runs wrote comments and a reaction and removed the command label, nothing else.

### Open Issues

- After a failed agent nothing on the issue shows the failure, so `T4-AC-03` is not met for that case; a job of the workflow's own with `always()` sets `factory:blocked` (→ Task 5)
- The throwaway issues 1 and 2 are open on the fork; reuse them for the next live checks, then close them (→ Task 5)
- The `node` allowlist is wider than the npm registry named in `T4-AC-06`; narrow it when the gate runs inside the sandbox (→ Task 6)
- The stub prompt has no issue number and no text on the `workflow_dispatch` path; decide with the real prompt whether that path is served (→ Task 6)
- Promoted: an explicit daily credit limit, and whether exceeding it files an issue (→ improvements register)
- Promoted: `sha_pinning_required` as a second guard on GitHub (→ improvements register)
- Promoted: the spec does not yet say that the free Copilot plan carries no run (→ improvements register)
- Promoted: the token has access to all repositories of the owner (→ improvements register)

### Context for Next Task

- Recompile with `./.github/factory/compile.sh`, not with `gh aw compile` by hand. It needs no argument, compiles every `.md` source in `.github/workflows/` and exits with the code of the first failing command. It runs inside the agent sandbox without a `gh` login once the extension is installed. When a recompile adds secrets or actions, the compiler asks for `--approve`; the script does not pass it.
- The lock file, `.github/aw/actions-lock.json` and `.gitattributes` are generated; change the source and recompile. Commit the source and the lock file together: the lock file carries a hash of the frontmatter, and the activation job checks the lock file.
- Generated jobs and what they hold: `pre_activation` (role check), `activation` (`issues: write`), `agent` (read only), `detection` (`contents: read`), `safe_outputs` (`issues: write`), `conclusion` (`issues: write`). The frontmatter key `jobs` can address them by name, as `jobs.agent.timeout-minutes` does, and defines custom jobs.
- `conclusion` runs with `always()` when the agent job was not skipped, or when `activation` failed. After a denied role it does not run. After a failed agent its step `Handle agent failure` fails the job on purpose, and the status step after it is skipped. A job that has to run after every outcome needs its own `if: always()` and must not depend on the success of `conclusion`.
- Comments of a run on the issue: the start comment from `activation`, the comment of the agent from `safe_outputs`, and the end comment from `conclusion` as a comment of its own. After a failed agent only the start comment exists. When the agent calls `noop` besides a real output, the end comment carries a fixed sentence of gh-aw about the no-op output.
- `safe-outputs.report-failed-jobs: false` is already set; a failing custom job files no issue.
- No job has write access to pull requests, because `status-comment` and `add-comment` exclude them. A pull request output brings `pull-requests: write` back for `safe_outputs`; `conclusion` can stay without it.
- The workflow name comes from the heading `# Factory implement` of the source. gh-aw derives group names and markers from the name and the file name, so keep both stable.
- Compiled defaults that the source does not set: agent model `auto`, which resolved to `claude-sonnet-5.5` on 2026-11-29; detection model alias `detection`, which resolved to `claude-haiku-5.5`; a daily limit of 5000 credits per workflow; an eyes reaction on the issue.
- Measured with the stub: a successful run ends about four and a half minutes after the label, the agent job takes under two minutes, the agent uses 5 to 12 credits and detection about 1.
- The account of the token owner is on Copilot Pro since 2026-11-29; before, no model was enabled and every run failed. A 502 with the text "no fallback model could be dispatched" comes from the proxy in the sandbox; the file `sandbox/firewall/awf-reflect.json` in the artifacts of the run holds the model list with the reason.
- The artifacts of a run: `gh aw audit <run-id> --repo <owner/repo> -o <directory>`, with the user's `gh` login. The logs of the Copilot CLI are under `sandbox/agent/logs/`, the requests at the proxy in `sandbox/firewall/logs/api-proxy-logs/otel.jsonl`, the logs of the jobs under `workflow-logs/`.
- Where the documentation and the compiler disagreed: the documentation describes a group `gh-aw-<engine>` on the agent job, the compiled workflow has none; the schema gives `true` as the default of `noop.report-as-issue`, the compiled value is `"false"`.
- The documentation, the schema and the scripts of the generated steps can be read at the tag: `raw.githubusercontent.com/github/gh-aw/v1.2.2/docs/src/content/docs/reference/<page>.md`, `…/v1.2.2/pkg/parser/schemas/main_workflow_schema.json` and `…/v1.2.2/actions/setup/js/<script>.cjs`.
- In a shell loop around `gh … --jq`, compare a missing value with the empty string: a JSON null is most likely printed as an empty line, not as `null`.
- State of the fork on 2026-11-29: Actions enabled, all actions allowed; the issues 1 and 2 open; the rest as in the log of Task 3. The token `COPILOT_GITHUB_TOKEN` has the user permission for Copilot requests and expires on 2026-12-28.
- Live checks need the commits on `origin/master`, open issues on the fork and the user's `gh` login; a stub run used up to 13 credits, and the limits allow up to 400.
- Local `master` and `origin/master` are both at `2420feb`; a later change of this log is a commit of its own. Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Git State

```
$ git diff --stat -- .github docs/improvements.md

$ git status --short -uall -- .github .gitattributes docs
 M docs/work/master/task-log/task-4-workflow-shell.md
```

HEAD is `2420feb`, 0 commits ahead of `origin/master`. Nothing is staged. The first command prints nothing: this log is the only changed file. The unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code 448b9e99-8ad2-498a-a1e8-e16fad6145af (2026-11-29) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/448b9e99-8ad2-498a-a1e8-e16fad6145af.jsonl
