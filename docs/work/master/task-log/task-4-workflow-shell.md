# Task 4 — Add the label-triggered workflow shell

### Task

Add the gh-aw workflow `factory-implement` with a stub agent: the label `factory:implement` on an issue starts one run that posts one comment, behind a role gate, a per-issue concurrency group, the agent sandbox, threat detection and explicit limits. The compile step became a script, `.github/factory/compile.sh`.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. Six acceptance criteria are evidenced from the compiled workflow. Three criteria (`T4-AC-01`, `T4-AC-03`, `T4-AC-04`) and the quick functional check need a run on GitHub and are pending: label-triggered workflows run only from the default branch, so the user approved the order commit, push, live checks, second wrap-up. Independent review has not been performed. Nothing is committed and nothing is staged.

### Runtime model

```mermaid
flowchart TD
  L["Label factory:implement added to issue N"] --> G{"Run active in group<br/>factory-implement-N?"}
  G -- yes --> P["Run waits as pending"]
  P --> PA
  G -- no --> PA["pre_activation<br/>role check: admin, maintainer, write"]
  PA -- "actor has none of the roles" --> X["All later jobs are skipped,<br/>the label stays on the issue"]
  PA -- activated --> A["activation, issues: write<br/>reaction, status comment, label removed"]
  A --> AG["agent, read only<br/>Copilot CLI behind the firewall,<br/>records the comment request in a file"]
  AG --> D["detection, contents: read<br/>second model run judges the agent output"]
  D -- "finding or detector failure" --> C
  D -- success --> S["safe_outputs, issues: write<br/>posts at most one comment on issue N"]
  S --> C["conclusion, issues: write<br/>status comment set to the final state"]
```

The job chain and its conditions are read from the compiled workflow. How GitHub treats several pending runs of one group is not shown by the file; the third live check observes it.

### Files Modified

- `.github/workflows/factory-implement.md` (new) — the workflow source: trigger, role gate, permissions, concurrency, network, limits, safe outputs and the stub prompt
- `.github/workflows/factory-implement.lock.yml` (new, generated) — the compiled GitHub Actions workflow, 2355 lines, six jobs, 128 steps
- `.github/aw/actions-lock.json` (new, generated) — the compiler's cache of action pins; holds one entry, `github/gh-aw-actions/setup@v1.2.2`
- `.gitattributes` (new, generated) — one line that marks `.github/workflows/*.lock.yml` as generated; it has no trailing newline, as the compiler writes it
- `.github/factory/compile.sh` (new) — installs the pinned gh-aw release when it is missing or another version is installed, then compiles and validates all workflow sources
- `.github/factory/bootstrap.sh` (modified) — additionally enables Actions for the repository and reads the setting back in a section `== actions ==`
- `docs/improvements.md` (modified) — two promoted items
- `docs/work/master/task-log/task-4-workflow-shell.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 4 block; additionally the one line that defines `XC-02`, and a search outside the Task 4 block for `daily`, `network`, `model` and `recompile`, to assign open issues to tasks
- `docs/work/master/task-log/task-3-bootstrap-github-config.md` — read in full; `docs-plan-creation.md` — Key Decisions to Open Issues; `docs-amend-first-slice.md` and `task-2-gate-script.md` — only the lines matching the task's terms
- `.github/factory/bootstrap.sh`, `.nvmrc`, `docs/improvements.md`
- Help texts of `gh` 2.105.0: `extension install`, `extension list`
- External, fetched on 2026-11-29 from the tag `v1.2.2` of `github/gh-aw` (`raw.githubusercontent.com/github/gh-aw/v1.2.2/…`): the schema `pkg/parser/schemas/main_workflow_schema.json` and the pages `reference/threat-detection.md`, `reference/engines.md`, `reference/engines/copilot.md`, `reference/model-tables.md`, `reference/frontmatter.md`, `reference/triggers.md`, `reference/command-triggers.md`, `reference/safe-outputs.md`, `reference/concurrency.md`, `reference/network.md`, `setup/cli.md` under `docs/src/content/docs/`; the release list of `github/gh-aw` (latest stable is v1.2.2, published 2026-11-10)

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

### Review Focus

- **Behavior claims:**
  - A label event `factory:implement` on an issue starts the jobs in the order `pre_activation`, `activation`, `agent`, `detection`, `safe_outputs`, `conclusion`; when the actor has none of the roles admin, maintainer or write, every job after `pre_activation` is skipped.
  - The agent job has read permissions only; the single write permission of the workflow is `issues`, held by `activation`, `safe_outputs` and `conclusion`.
  - A run is bounded by 30 minutes for the agent job, 20 minutes for the agent step, 100 turns and 300 credits, plus 10 minutes and 100 credits for detection; a detection finding or a detector failure keeps `safe_outputs` from running.
- **Plan deviations:**
  - `gh extension install github/gh-aw@v1.2.2` and `gh aw compile factory-implement --strict` as commands → `.github/factory/compile.sh` with `--pin`, compiling all sources, validating with `--strict` → the user's request for scripts.
  - "Record the version in a comment at the top of the workflow source" → the comment names `compile.sh`, which holds the version → one place for the pin.
  - Two reporters switched off → five → the compiled workflow showed three more.
  - `status-comment: true` → the object form with `pull-requests: false`; `add-comment` additionally with `pull-requests: false` → no write access to pull requests; approved.
  - Not in the plan: `concurrency.job-discriminator` → per-issue group of the conclusion job, and the compiler warns without it.
  - Not in the plan: `safe-outputs.threat-detection.max-ai-credits: 100` → detection has a budget of its own; approved.
  - Not in the plan: `bootstrap.sh` enables Actions and reads the setting back → the open issue of Task 3, and the rule of its log for further settings on GitHub.
  - Step 5, the live checks, and the quick functional check → not yet run → they need the commits on `origin/master`; approved order.
  - Key Locations: `.github/factory/compile.sh` and `.github/factory/bootstrap.sh` are not named in the block.
  - `T4-AC-06` "plus the npm package registry" → met as "plus the `node` ecosystem of gh-aw", which is wider.
- **Assumptions / choices:**
  - The compiler does not need GitHub to produce the lock file: a compile inside the agent sandbox, where its two calls to `api.github.com` were refused, and a compile by the user with network access gave the same file for the final source.
  - `compile.sh` reads the installed version from the third tab-separated column of `gh extension list`. On this machine the line is `gh aw`, `github/gh-aw`, `v1.2.2`.
  - `report-failed-jobs` concerns custom jobs only, according to the schema; the workflow has none yet, so the key was set on the wording of the schema.
  - The stub relies on the model to post exactly the requested line; `add-comment.max: 1` bounds the number of comments, not their text.
  - That the detection job fails on a finding is read from `GH_AW_DETECTION_CONTINUE_ON_ERROR: "false"`; the script that evaluates it is part of the pinned setup action, not of the lock file.
- **Scope notes:**
  - `bootstrap.sh` changed although the task block does not name it; its new call ran against GitHub once, started by the user, and found Actions already enabled.
  - gh-aw v1.2.2 is now installed as a `gh` extension on the user's machine.
  - `docs/improvements.md` changed outside the task surface.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the `concurrency` and `safe-outputs` blocks — every deviation from the plan sits there.
  - `.github/workflows/factory-implement.lock.yml`, the `needs`, `if` and `permissions` of the six jobs — the evidence for the role gate, the read-only agent and the detection gate.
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

### Acceptance Coverage

- **T4-AC-01** — skipped: pending, needs the commits on `origin/master` (approved order). From the file: the `issues` trigger with `labeled`, and the step `Remove trigger label` in `activation`.
- **T4-AC-02** — partial: verified from the compiled workflow, as the plan provides. `pre_activation` has no `needs`, `activation` requires `activated == 'true'`, and the other jobs depend on `activation` or on the result of `agent`. No second account, so no live case.
- **T4-AC-03** — skipped: pending, live check. From the file: `Add comment with workflow run link` in `activation` and `Update reaction comment with completion status` in `conclusion`.
- **T4-AC-04** — skipped: pending, live checks two and three. From the file: one group per issue with `cancel-in-progress: false`, and no shared group on the agent job.
- **T4-AC-05** — partial: verified from the compiled workflow; the agent job has `contents`, `issues` and `pull-requests` at `read` and nothing else. No automated test.
- **T4-AC-06** — partial: the agent's firewall list has 53 hosts, the defaults and the `node` ecosystem of gh-aw. That is wider than "the npm package registry"; see Open Issues. No refused request was provoked.
- **T4-AC-07** — partial: verified from the compiled workflow; detection is strict and `safe_outputs` runs only when `needs.detection.result == 'success'`. No finding was provoked.
- **T4-AC-08** — partial: verified from the compiled workflow; 30 minutes, 100 turns and 300 credits are below 60, 500 and 1000. Detection is bounded by 10 minutes and 100 credits.
- **T4-AC-09** — partial: the version is pinned in `compile.sh` and recorded in the first line of the lock file; all 71 `uses:` lines carry a commit SHA. Verified by a one-time script, no automated test.
- **XC-02** (contribution) — the only write permission of the workflow is `issues`; it has no pull request, label or merge output, so it can neither merge nor approve nor push.

### Open Issues

- Live checks are pending: `T4-AC-01`, `T4-AC-03`, `T4-AC-04` and the quick functional check; with them whether the token carries a Copilot run, and which model and how many credits the agent and the detection run use (→ Task 4, second wrap-up after the push)
- The `node` allowlist is wider than the npm registry named in `T4-AC-06`; narrow it when the gate runs inside the sandbox (→ Task 6)
- The stub prompt has no issue number and no text on the `workflow_dispatch` path; decide with the real prompt whether that path is served (→ Task 6)
- Promoted: an explicit daily credit limit, and whether exceeding it files an issue (→ improvements register)
- Promoted: `sha_pinning_required` as a second guard on GitHub (→ improvements register)

### Context for Next Task

- Recompile with `./.github/factory/compile.sh`, not with `gh aw compile` by hand. It needs no argument, compiles every `.md` source in `.github/workflows/` and exits with the code of the first failing command. It runs inside the agent sandbox without a `gh` login once the extension is installed. When a recompile adds secrets or actions, the compiler asks for `--approve`; the script does not pass it.
- The lock file, `.github/aw/actions-lock.json` and `.gitattributes` are generated; change the source and recompile.
- Generated jobs and what they hold: `pre_activation` (role check), `activation` (`issues: write`), `agent` (read only), `detection` (`contents: read`), `safe_outputs` (`issues: write`), `conclusion` (`issues: write`). The frontmatter key `jobs` can address them by name, as `jobs.agent.timeout-minutes` does, and defines custom jobs.
- `conclusion` runs with `always()` when the agent job was not skipped, or when `activation` failed. After a denied role it does not run.
- `safe-outputs.report-failed-jobs: false` is already set; a failing custom job files no issue.
- No job has write access to pull requests, because `status-comment` and `add-comment` exclude them. A pull request output brings `pull-requests: write` back for `safe_outputs`; `conclusion` can stay without it.
- The workflow name comes from the heading `# Factory implement` of the source. gh-aw derives group names and markers from the name and the file name, so keep both stable.
- Compiled defaults that the source does not set: agent model `auto`, detection model alias `detection`, a daily limit of 5000 credits per workflow, an eyes reaction on the issue.
- Where the documentation and the compiler disagreed: the documentation describes a group `gh-aw-<engine>` on the agent job, the compiled workflow has none; the schema gives `true` as the default of `noop.report-as-issue`, the compiled value is `"false"`.
- The documentation and the schema of the pinned version can be read at the tag: `raw.githubusercontent.com/github/gh-aw/v1.2.2/docs/src/content/docs/reference/<page>.md` and `…/v1.2.2/pkg/parser/schemas/main_workflow_schema.json`.
- State of the fork on 2026-11-29: Actions enabled, all actions allowed; the rest as in the log of Task 3. The token `COPILOT_GITHUB_TOKEN` expires on 2026-12-28.
- The live checks need open throwaway issues on the fork and create comments there; each run can use up to 400 credits.
- Local `master` is five commits ahead of `origin/master`, and nothing of this task is committed. Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Git State

```
$ git diff --stat
 .github/factory/bootstrap.sh | 8 +++++++-
 docs/improvements.md         | 2 ++
 2 files changed, 9 insertions(+), 1 deletion(-)

$ git status --short -uall -- .github .gitattributes docs
 M .github/factory/bootstrap.sh
 M docs/improvements.md
?? .gitattributes
?? .github/aw/actions-lock.json
?? .github/factory/compile.sh
?? .github/workflows/factory-implement.lock.yml
?? .github/workflows/factory-implement.md
?? docs/work/master/task-log/task-4-workflow-shell.md
```

HEAD is `4830722`. Nothing is staged. The unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code 448b9e99-8ad2-498a-a1e8-e16fad6145af (2026-11-29) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/448b9e99-8ad2-498a-a1e8-e16fad6145af.jsonl
