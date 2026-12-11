# Plan: Playground, first and second slice

Spec: docs/specs/playground-first-slice.md (Tasks 1 to 7), docs/specs/playground-second-slice.md (Tasks 8 to 14)
Scope: branch `master`, work root `docs/work/master/`. No predecessor scope.

Second slice: the label `factory:plan` starts a run that cuts an issue into tasks with casefile and opens a draft pull request holding the plan. `factory:implement` then starts one fresh run per task; each adds one commit to that pull request and starts the next run, until the plan has no open task. On an issue without a plan, `factory:implement` stays the single run of the first slice.

First slice: A maintainer applies the label `factory:implement` to an issue; one unattended GitHub Copilot CLI run, wrapped by GitHub Agentic Workflows (gh-aw) on hosted GitHub Actions runners, implements the change and opens a draft pull request; a human reviews and merges. The slice exists to get one real run working and to measure it.

Conventions for every task:

- **Target repository:** the fork `lutzleonhardt/jira-clone-angular`, default branch `master`. Never the upstream `trungvose/jira-clone-angular`: pass `--repo` explicitly to every `gh` call, because a fresh clone treats the upstream as default.
- **Locations:** factory files live in `.github/factory/`, the skill in `.github/skills/factory-implement/`, the workflow in `.github/workflows/factory-implement.md` plus its compiled `.lock.yml`.
- **Label vocabulary of Tasks 1 to 7 (exact names):** `factory:implement` is the command; `factory:in-progress`, `factory:awaiting-review` and `factory:blocked` are states. An issue carries at most one state label.
- **Label vocabulary from Task 10 on (exact names):** `factory:plan` and `factory:implement` are commands, set by a human. `factory-status:running`, `factory-status:your-turn`, `factory-status:blocked` and `factory-status:review` are status labels, set by the system only. An issue carries at most one status label.
- **Terms from Task 8 on:** the *work branch* of an issue is `factory/fq-<issue>`. Its plan is `docs/work/fq-<issue>/plan.md` on that branch. An *open task* is a `## Task N` heading in that plan without a commit on the work branch whose subject starts with `task-N:`.
- **Live checks:** label-triggered workflows run only from the default branch, so checks against GitHub need the task's commits on `origin/master`. Pushing and every GitHub-side change need the user's go-ahead; `gh` may be unauthenticated inside the agent sandbox.
- **gh-aw facts** were researched on 2026-11-25 against the docs and schema of gh-aw v1.2.2. The compiler is the authority: where `gh aw compile --strict` disagrees, follow it and record the difference in the task log. The gh-aw facts in Tasks 8 to 14 were read on 2026-12-08 in the source and the docs of the tag `v1.2.2` of `github/gh-aw`.
- **Public repository:** no secrets, tokens or private hostnames in any committed file.

Flexibility clause:

> The executing agent may adjust scope and ordering based on more up-to-date context discovered during implementation, as long as each task still satisfies the sizing rules above.
>
> When a task is finished (DONE or BLOCKED), close it with the `/wrap-up N` → `/commit N` pair. `/wrap-up N` writes or extends `docs/work/<scope>/task-log/task-{N}-{slug}.md`, where `<scope>` is derived from the current git branch, and is safe to run multiple times across sessions — it merges. `/commit N` reads that log, stages code + summary, and commits them together after showing the plan and waiting for confirmation. Optionally run `/review` (quick per-task, full before a PR, coverage for large diffs) between wrap-up and commit; a second `/wrap-up N` can absorb the review findings.

## Task 1: Remove upstream telemetry

**Instructions**

The fork still reports to the upstream author's accounts: Sentry (error tracking) and Google Analytics. Remove both. Pin the registry first, because removing the Sentry packages rewrites the lock file.

1. **Pin the registry.** Add `registry=https://registry.npmjs.org/` to the project `.npmrc`; keep the existing `legacy-peer-deps=true`.
2. **Remove Sentry.** Uninstall `@sentry/angular` and `@sentry/tracing`. In `src/main.ts` remove the Sentry imports, `initSentry` and its call, the `ErrorHandler` provider built from `Sentry.createErrorHandler()`, the `Sentry.TraceService` provider, and the `APP_INITIALIZER` provider that exists only to instantiate the trace service. Drop imports that become unused. Keep `enableProdMode()`.
3. **Remove Google Analytics.**
   - Delete `GoogleAnalyticsService` and its spec.
   - `AppComponent`: remove the service injection, `handleGoogleAnalytics` and the router subscription that calls it; remove the matching tests and mock from its spec.
   - `BoardComponent`: remove the service injection and `sendTwitterEventButton`; remove the `(click)` binding in its template and keep the share link itself.
   - Remove the two gtag `<script>` blocks from `src/index.prod.html` and the `var gtag;` stub script from `src/index.html`.
4. **Verify.** Lint, unit tests and the production build (`npx ng build --configuration production`) pass. The test count drops because the Google Analytics tests are deleted; that is expected.

Do not regenerate or edit `documentation.json`.

**Acceptance**

- **T1-AC-01** — Given the production build is served, when the board page is loaded and navigated, then the browser sends no request to a Sentry host or to a Google Analytics / Tag Manager host.
- **T1-AC-02** — The production build output contains no Sentry DSN, no Google Tag Manager loader and no Google Analytics tracking ID.
- **T1-AC-03** — A clean dependency install pulls no Sentry package.
- **T1-AC-04** — After a dependency install on a machine whose default npm registry is not the public one, every resolved package URL in the lock file still points to `registry.npmjs.org`.

**Quick functional check**

Build with the production configuration, serve the output and open the board with the browser's network panel open: the board renders and no request goes to a Sentry or Google Analytics host.

**Key Locations**

- `.npmrc`
- `package.json` (`@sentry/angular`, `@sentry/tracing`), `package-lock.json`
- `src/main.ts` — `initSentry`, `Sentry.createErrorHandler()`, `Sentry.TraceService`, the `APP_INITIALIZER` provider
- `src/index.prod.html` — gtag script blocks near the end of `<body>`
- `src/index.html` — `var gtag;` stub script
- `src/app/core/services/google-analytics.service.ts` and `google-analytics.service.spec.ts` (delete)
- `src/app/app.component.ts` — `handleGoogleAnalytics`; `src/app/app.component.spec.ts`
- `src/app/project/pages/board/board.component.ts` — `sendTwitterEventButton`; `board.component.html`

**Key Discoveries**

- Baseline at commit `20b50e9`: `ng lint`, `vitest run` (38 tests in 19 files) and `ng build --configuration production` pass.
- `angular.json` sets no default build configuration, so plain `ng build` is not a production build. The production configuration uses `src/index.prod.html` as index and replaces `environment.ts` with `environment.prod.ts`.
- The lock file currently resolves every package from `registry.npmjs.org`. A developer machine can have a different default registry; without the pin an install there rewrites the `resolved` URLs. After the uninstall, confirm that the set of `resolved` hosts is unchanged.
- `documentation.json` is a tracked, stale Compodoc export that still mentions the Sentry DSN and the Analytics ID. It is not part of the build; leave it and note it in the task log.
- `.nvmrc` names Node 20.
- The task touches 12 files, slightly above the usual size target, but every edit is a mechanical removal.

## Task 2: Add the gate script with a verdict line

**Instructions**

Create the single entry point for deterministic checks: `.github/factory/gates.sh` (bash) with a configuration file next to it. Humans and the agent run it the same way; later stages parse its last line.

Checks, all required, run in this order, and every check runs even when an earlier one failed:

| Name | Command |
|---|---|
| `lint` | `npm run lint` (runs `ng lint`) |
| `test` | `npm test` (runs `vitest run`, headless single-run) |
| `build` | `npx ng build --configuration production` |

Configuration: the file lists each check's name, its command and whether it is required. The script accepts an alternative configuration path so that its behavior can be demonstrated with fixture commands.

Verdict line, printed exactly once as the last line of stdout on every exit path:

```
FACTORY_GATES: level=<level> status=<status> passed=<n> failed=<n> failing=<names|none> skipped=<names|none> misconfigured=<names|none>
```

- `level` is always `full`. The reference format knows several levels; only one exists here, so do not implement level selection.
- `status` is `GREEN` (exit 0) when every required check passed, `RED` (exit 1) when at least one check ran and failed, and `MISCONFIGURED` (exit 2) when a required check could not be run: command not found, configuration missing or unreadable, unknown check. `MISCONFIGURED` takes precedence over `RED`.
- Name lists are comma-separated check names, or `none`.
- Example: `FACTORY_GATES: level=full status=RED passed=2 failed=1 failing=test skipped=none misconfigured=none`

The output of the checks goes above the verdict line so that failures can be read. Run the checks with `CI=true` and `NG_CLI_ANALYTICS=false` so that the Angular CLI never prompts.

Add a small self-test script that runs the gate against fixture configurations (all pass, one fails, command missing) and asserts exit code and last line.

**Acceptance**

- **T2-AC-01** — Given all checks pass, the gate exits 0 and its last output line is `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`.
- **T2-AC-02** — Given one check fails, the verdict has `status=RED` and names that check in `failing=`, the exit code is non-zero, and the remaining checks still run and are counted.
- **T2-AC-03** — Given a required check cannot be started, the verdict is never GREEN: it has `status=MISCONFIGURED`, names the check in `misconfigured=`, and the exit code is non-zero.
- **T2-AC-04** — The verdict line appears exactly once and is the last line of stdout on every exit path.
- **T2-AC-05** — A defect that breaks only the production build turns the verdict RED.
- **T2-AC-06** — In a non-interactive shell the gate terminates on its own: no watch mode, no prompt.
- **T2-AC-07** — On the unmodified repository with dependencies installed, the gate reports GREEN.

Contributes to XC-03.

**Quick functional check**

Run the gate on the clean repository with dependencies installed: the last line shows `status=GREEN` and the exit code is 0. Break one unit test temporarily: the last line shows `status=RED` with `failing=test`.

**Key Locations**

- New: `.github/factory/gates.sh`, a configuration file next to it (name and format at the implementer's discretion), `.github/factory/gates.test.sh`
- `package.json` — scripts `lint` and `test`
- `angular.json` — `projects.frontend.architect.build.configurations.production`
- `vitest.config.ts`, `.nvmrc`

**Key Discoveries**

- `angular.json` sets no default configuration: `npm run build` is not a production build. The build check must pass `--configuration production`.
- A required check that cannot run counts as a failure, never as green. This is the rule the `MISCONFIGURED` status implements.
- The verdict format follows `template/.claude/scripts/gates.sh` in `addyosmani/factory` (statuses `GREEN`, `RED`, `MISCONFIGURED` with exit codes 0, 1, 2) so that later stages can reuse it.
- The script runs locally and on GitHub's Ubuntu runners inside the gh-aw agent sandbox. Keep it to plain bash, coreutils, Node and npm.
- The existing tests are thin; many spec files hold a single test. A green test check says little at first. No coverage threshold is part of this slice.
- The location under `.github/` is deliberate: gh-aw treats `.github/` as protected in agent pull requests and flags changes there with a review, so an agent cannot weaken the gate unnoticed.

## Task 3: Bootstrap the fork's GitHub configuration

**Instructions**

Every step except the first changes GitHub-side state: confirm with the user before running it, and expect that `gh` commands must be run by the user if `gh` is unauthenticated in the sandbox.

1. **Label script.** Write `.github/factory/bootstrap-labels.sh`. It creates or updates the four labels idempotently. The target repository is a required argument in `owner/repo` form with no default, and it is passed as `--repo` to every `gh` call.

   | Label | Description |
   |---|---|
   | `factory:implement` | Command: start an implement run for this issue |
   | `factory:in-progress` | State: a factory run is active |
   | `factory:awaiting-review` | State: draft PR opened, waiting for human review |
   | `factory:blocked` | State: run ended without a PR; re-apply `factory:implement` to retry |

2. **Run it** against `lutzleonhardt/jira-clone-angular`.
3. **Enable issues** on the fork (`gh repo edit lutzleonhardt/jira-clone-angular --enable-issues`).
4. **Allow Actions to create pull requests:** Settings → Actions → General → Workflow permissions → "Allow GitHub Actions to create and approve pull requests". Leave the default workflow token permission at read.
5. **Copilot token (user only).** The user creates a fine-grained personal access token (resource owner: the user account; account permission "Copilot Requests: Read"; no repository permission) and stores it as the repository secret `COPILOT_GITHUB_TOKEN`. The agent never sees or handles the token value.
6. **Record** the commands and their results in the task log: label list, issues enabled, secret name present, workflow permission.

**Acceptance**

- **T3-AC-01** — After the bootstrap script has run, the fork has the four `factory:*` labels; running it again succeeds and changes nothing.
- **T3-AC-02** — Run from a clone whose `gh` default repository is the upstream, the script creates no label in the upstream repository.
- **T3-AC-03** — Issues are enabled on the fork.
- **T3-AC-04** — The fork has a secret named `COPILOT_GITHUB_TOKEN` and allows GitHub Actions to create pull requests.

**Quick functional check**

List the labels of the fork: the four `factory:*` labels are present. List the labels of the upstream repository: none of them appears there.

**Key Locations**

- New: `.github/factory/bootstrap-labels.sh`
- `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/feature_request.md` — both carry `labels: ''` and must stay free of `factory:*` labels

**Key Discoveries**

- The fork is public; a fork of a public repository cannot be made private. Once issues are enabled anyone can file one.
- Issues are disabled by default on a fork.
- In a fresh clone the GitHub CLI treats the upstream repository as the default. Without an explicit target, labels, issues and pull requests land upstream.
- gh-aw does not create labels. The trigger label and every label a workflow job writes must already exist.
- An issue template that applies a label at creation would let anyone start a run by filing an issue. The templates must not carry a `factory:*` label.
- Copilot access: the repository belongs to a personal account, so the workflow token cannot be used for Copilot (`copilot-requests: write` needs an organization-owned repository). GitHub App and OAuth tokens are not supported. Usage is billed to the token owner's Copilot plan. Whether Copilot Free carries a run is open; the first live workflow run answers it.
- Without the Actions setting from step 4, pull request creation fails with "GitHub Actions is not permitted to create or approve pull requests".

## Task 4: Add the label-triggered workflow shell

**Depends on:** Task 3.

**Instructions**

Create the gh-aw workflow for the implement stage with a stub agent. The goal is to prove trigger, role gate, concurrency, sandbox and limits before any real agent work. gh-aw is a compiler: the Markdown source `.github/workflows/factory-implement.md` compiles to `.github/workflows/factory-implement.lock.yml`, and both are committed.

1. **Install the pinned compiler:** `gh extension install github/gh-aw@v1.2.2`. v1.2.2 was the latest stable release at planning time; use the then-current stable release, not a prerelease. Record the version in a comment at the top of the workflow source.
2. **Frontmatter.** Confirm each key with the compiler.
   - Trigger: `on.label_command` with `name: "factory:implement"` and `events: [issues]`. It removes the label when the run starts and enables a reaction and a status comment by default; set `status-comment: true` explicitly.
   - Role gate: `on.roles: [admin, maintainer, write]`.
   - Engine: `engine: copilot`.
   - Permissions: read-only at the top level (`contents`, `issues`, `pull-requests`).
   - Concurrency: one group per issue, for example `factory-implement-${{ github.event.issue.number }}`, with `cancel-in-progress: false`.
   - Network: `network.allowed: [defaults, node]`.
   - Threat detection: `safe-outputs.threat-detection.continue-on-error: false`.
   - Limits, starting values: `jobs.agent.timeout-minutes: 30`, `timeout-minutes: 20`, `max-turns: 100`, `max-ai-credits: 300`.
   - Safe outputs: `add-comment` with `max: 1` on the triggering issue. No other safe output yet.
   - No extra issues: `safe-outputs.report-failure-as-issue: false` and `safe-outputs.threat-detection.report-as-issue: false`.
   - Keep strict mode on.
3. **Body (stub prompt).** The agent changes no file and posts one comment on the triggering issue that states the issue number and title.
4. **Compile and validate:** `gh aw compile factory-implement --strict`, then `gh aw validate`. Commit the source, the lock file and the generated support files. Do not run `gh aw init`.
5. **Live checks** after the commits are on `origin/master`: label an open throwaway issue; label two different issues at once; apply the label to one issue again while its run is active.
6. **Role gate evidence.** Show from the compiled workflow that the role check runs before every other job and that all later jobs depend on its result. If a second GitHub account is available, additionally restrict the roles to `[admin]` for one test, let that collaborator apply the label, and observe that no agent job runs.

**Acceptance**

- **T4-AC-01** — Given an open issue, when a user with write access applies `factory:implement`, then exactly one workflow run starts for that issue and the command label is removed so that it can be applied again.
- **T4-AC-02** — When the labeling actor has none of the roles admin, maintainer or write, no agent job executes.
- **T4-AC-03** — While the run is active the issue carries a status comment that links the run; when the run ends the comment shows the final state.
- **T4-AC-04** — Label events for the same issue never lead to two agent jobs running at the same time; runs for different issues can run side by side.
- **T4-AC-05** — The agent job has no write permission on repository contents, issues or pull requests.
- **T4-AC-06** — The agent's network egress is limited to gh-aw's default allowlist plus the npm package registry.
- **T4-AC-07** — A threat-detection finding prevents every safe-output write of that run.
- **T4-AC-08** — The run has an explicit time limit, turn limit and AI-credit budget; job time, turns and credits are below the gh-aw defaults (60 minutes, 500 turns, 1000 credits).
- **T4-AC-09** — The gh-aw compiler version is pinned and recorded in the repository, and every action in the compiled workflow is pinned to a commit SHA.

Contributes to XC-02.

**Quick functional check**

Apply `factory:implement` to a throwaway issue: within about a minute the label disappears and a status comment with a run link appears, and the run ends with the stub's comment on the issue.

**Key Locations**

- New: `.github/workflows/factory-implement.md`, `.github/workflows/factory-implement.lock.yml`
- Generated by the compiler: `.github/aw/actions-lock.json`, `.gitattributes` (neither exists yet)

**Key Discoveries**

- Generated jobs, in order: `pre_activation` (role check), `activation` (label removal, reaction, status comment), `agent`, `detection`, `safe_outputs`, `conclusion`.
- Role denial: `pre_activation` reports the actor as not activated and every later job is skipped; nothing is cancelled and the label is not removed. The docs contradict each other here (one page says "cancel"); the compiler source implements the skip.
- `on.roles` is an exact-match allowlist, not a threshold. A top-level `roles:` key is invalid.
- On a personal-account repository only the owner and collaborators can apply labels, and both have write access. The negative path of the role gate therefore cannot be reproduced with a real user without write access; that is why step 6 uses the compiled workflow as evidence.
- `label_command` also generates a `workflow_dispatch` trigger with an `item_number` input. The concurrency group must still resolve to the issue for that path.
- An authored `concurrency` block is emitted verbatim. GitHub keeps only the latest pending run per group by default.
- Sandbox: the agent runs in a Docker container on the runner behind the AWF firewall (`sandbox.agent: awf`, the default). Strict mode forbids disabling it, and public repositories require strict mode. The runner stays `ubuntu-latest`.
- Threat detection is enabled automatically when safe outputs exist. By default it only warns (`continue-on-error: true`) and reviewable outputs proceed with a caution note; `false` makes the detection job fail so that no safe output is applied.
- Defaults: agent step `timeout-minutes` 20, `jobs.agent.timeout-minutes` 60, `max-turns` 500, `max-ai-credits` 1000 (1 credit is $0.01). The docs disagree on whether `max-daily-ai-credits` defaults to 5000 or is off. The limit values in step 2 are starting values; tune them from measured runs and record every change.
- By default the generated `conclusion` job files a failure issue and threat detection keeps a tracking issue. Both are switched off here because the label and the comment are the failure signal.
- Copilot authenticates with the secret `COPILOT_GITHUB_TOKEN`; an OAuth token (`gho_`) fails in the activation job. If the first run fails on Copilot access, record the plan of the token owner: whether Copilot Free carries a run is an open question of the spec.
- `gh aw compile` pins every action to a SHA and caches the pins in `.github/aw/actions-lock.json`, which must be committed. `--approve` is required when a recompile adds secrets or actions to an existing lock file.
- On public repositories gh-aw applies `tools.github.min-integrity: approved` automatically: content written by non-collaborators can be filtered from what the agent sees.

## Task 5: Track run state with issue labels

**Depends on:** Task 4.

**Instructions**

Add two deterministic custom jobs to the workflow frontmatter (`jobs:`). The agent gets no permission to change labels.

1. **Start job.** It runs after the role check has passed and holds `issues: write`. It reads the issue's current labels from GitHub, not from the event payload.
   - If the issue carries `factory:in-progress` or `factory:awaiting-review`, the event is a duplicate: no agent job executes and no label changes.
   - Otherwise it removes `factory:blocked` if present and adds `factory:in-progress`.
2. **Final job.** It runs after the agent, detection and safe-output jobs whatever their result, but only if the start job set `factory:in-progress` in this run. It holds `issues: write`. At this stage no pull request exists, so it removes `factory:in-progress`, adds `factory:blocked`, and makes sure a comment on the issue links the run log (the built-in status comment in its final state, or an explicit comment with the run URL).
3. **Recompile** and get the commits onto `origin/master`.
4. **Live checks with the stub agent,** which are cheap:
   - normal end → `factory:blocked`;
   - label applied again during the run → no second agent job;
   - run cancelled by hand → `factory:blocked`;
   - timeout: temporarily set a limit of one or two minutes and let the stub sleep longer, observe the final label, then restore the real limits;
   - label re-applied on a blocked issue → new run, `factory:blocked` cleared.
5. **Record** each check with its run link in the task log. The cancel and timeout results answer an open question of the spec.

**Acceptance**

- **T5-AC-01** — While a run is active, the issue carries `factory:in-progress` and no other factory state label.
- **T5-AC-02** — Given a run is active for an issue or the issue carries `factory:awaiting-review`, when `factory:implement` is applied again, then no agent job executes for that event and the issue's state label does not change.
- **T5-AC-03** — When a run ends without a pull request, the issue changes from `factory:in-progress` to `factory:blocked` and a comment links the run log.
- **T5-AC-04** — Cancelling a run by hand ends with the issue in `factory:blocked`.
- **T5-AC-05** — A run that hits the timeout ends with the issue in `factory:blocked`. If GitHub prevents this, the observed end state is recorded as a finding and not worked around.
- **T5-AC-06** — Re-applying `factory:implement` to a blocked issue starts a new run and clears `factory:blocked`.
- **T5-AC-07** — A run denied by the role check leaves the issue's labels untouched.
- **T5-AC-08** — Label writes come from deterministic steps outside the agent and touch only the four factory labels.

Contributes to XC-01, XC-02, XC-04.

**Quick functional check**

Apply `factory:implement` to a throwaway issue: `factory:in-progress` appears while the run is active, and when the stub run ends it is replaced by `factory:blocked` together with a comment that links the run.

**Key Locations**

- `.github/workflows/factory-implement.md` — frontmatter `jobs:`
- `.github/workflows/factory-implement.lock.yml` (recompiled)

**Key Discoveries**

- Why custom jobs: agent-requested safe outputs are applied only after the agent and detection jobs succeeded. They cannot set a start state and never run after a failure, cancellation or timeout. The generated `conclusion` job does no label handling and accepts no user steps.
- Custom jobs accept `permissions`, `needs`, `if`, `outputs`, `env`, `timeout-minutes` and `steps`. A custom job without `needs` gets `needs: activation` automatically, so it runs only after the role check. The agent job waits for all such jobs.
- Trap: if a custom job's outputs are referenced in the Markdown body, in `engine.env` or in `on.needs`, the compiler moves the job before activation, which means before the role check. A job with write permission must never end up there.
- `on.steps` run in `pre_activation` even for unauthorized actors; `pre-steps`, `steps` and `post-steps` run inside the read-only agent job. None of them is suitable for label writes.
- The final job needs `detection-gate: status-only`; without it a fixed detection-success guard blocks the job even with `if: always()`. A status-only job can read job results and the outputs of `safe_outputs`, but no artifacts.
- `if: always()` alone also fires when the role check skipped everything. Guard the final job on the start job's success, not on the agent job's result: a cancel before the agent starts would otherwise leave `factory:in-progress` behind.
- Cancellation: jobs with `always()` still run after a normal cancel; a forced cancel can prevent them. The gh-aw docs state that cleanup cannot be guaranteed in that case. On a job timeout GitHub cancels the remaining steps of that job, and later `always()` jobs run. Reconciliation of stale states is out of scope for this slice.
- Duplicates: the per-issue concurrency group serializes runs, so a queued duplicate starts after the first run has finished. The live label read then sees `factory:awaiting-review` (drop) or `factory:blocked` (proceeds as a retry, which is acceptable because a human re-applied the label). A frontmatter `if:` on the event payload's labels can skip a duplicate earlier, but the payload is a snapshot and misses a label applied in the seconds before `factory:in-progress` is set.
- A skipped duplicate may leave the `factory:implement` command label on the issue, because the label is removed in `activation`. Decide whether the final job clears it and record the decision.
- Strict mode bans write permissions only at the top level, not in custom jobs.
- Label changes made with the workflow token do not trigger further workflow runs.
- The status comment is updated by the `conclusion` job with texts for failure, cancelled and timed out; `safe-outputs.messages` customizes them (`{run_url}`, `{status}`).

## Task 6: Open a draft PR via the factory-implement skill

**Depends on:** Task 5.

**Instructions**

Replace the stub with the real agent procedure and add the success path.

1. **Toolchain in the agent job.** Add steps that run before the agent: Node as named in `.nvmrc` and `npm ci --ignore-scripts`. First live goal, before the skill is written: the gate reports GREEN inside the agent sandbox on an unmodified checkout.
2. **Skill** at `.github/skills/factory-implement/SKILL.md`. It holds the procedure and nothing platform-specific:
   - Read the issue. Work on exactly this one issue.
   - Make the smallest change that resolves it.
   - Add or extend a test that covers the change. If that is not possible, say so in the result.
   - Run `.github/factory/gates.sh`. Continue only on `status=GREEN`. After a non-GREEN verdict fix and run it again; after the second non-GREEN verdict in the run, stop without a pull request and report why.
   - Never merge, never approve, never push to the default branch. Never edit the gate script or its configuration.
   - Result format: (1) one sentence saying what changed, (2) the issue link, (3) the gate verdict line copied verbatim, (4) a section "Own decisions", (5) a section "Deliberately left out".
   - "Own decisions" lists each choice between implementations that the issue left open and that a reviewer could reasonably have made differently, with the reason in one sentence. Naming and formatting do not count. Write `none` when there was no such choice.
3. **Workflow prompt.** It holds the platform wiring: load the skill, work on branch `factory/fq-<issue-number>` created from `master`, hand the result over through the pull request safe output, and after a stop report through the comment safe output instead.
4. **Pull request safe output:** `create-pull-request` with `draft: true`, `base-branch: master`, `allowed-branches: ["factory/fq-*"]`, `preserve-branch-name: true`, `recreate-ref: true`, `max: 1` and `fallback-as-issue: false`. Keep `auto-close-issue` on.
5. **Final job, success branch:** when the run created a pull request, the issue gets `factory:awaiting-review`; otherwise `factory:blocked` as before.
6. **README** at `.github/factory/README.md`, short: how to trigger a run, what the four labels mean, how to retry, the `gh repo set-default` requirement for every clone, the pinned gh-aw version and how to recompile.
7. **Seed issues,** written for the playground and not taken from upstream. Propose them to the user and create them after approval:
   - a clear, small bug with an obvious fix, placed inside one page or component under `src/app/project/pages/` or `src/app/project/components/` — expected: draft PR;
   - an issue that cannot be made green, for example a change that conflicts with an existing test — expected: no PR, `factory:blocked`.

**Acceptance**

- **T6-AC-01** — Given a small bug issue labeled `factory:implement`, the run opens exactly one draft pull request from the branch `factory/fq-<issue-number>` to the fork's `master` that references the issue.
- **T6-AC-02** — The pull request body contains what changed in one sentence, the issue link, the gate verdict line with `status=GREEN` copied verbatim from the run, the agent's own decisions or `none`, and what was deliberately left out.
- **T6-AC-03** — The pull request includes a new or extended test that covers the change; where that is not possible, the body says so.
- **T6-AC-04** — On success the issue ends with `factory:awaiting-review` and without `factory:in-progress`.
- **T6-AC-05** — Given an issue whose change cannot pass the gate, the agent stops after the second non-GREEN verdict of the run, no pull request is opened, and the issue ends with `factory:blocked`.
- **T6-AC-06** — The run log shows that the agent loaded the `factory-implement` skill from the repository and followed it.
- **T6-AC-07** — No run merges, approves or pushes to the default branch; the pull request stays a draft.
- **T6-AC-08** — The factory documentation explains how to trigger a run, what each of the four labels means, how to retry a blocked issue, and that every clone needs its `gh` default repository pointed at the fork.

Contributes to XC-01, XC-02, XC-03, XC-04.

**Quick functional check**

Apply `factory:implement` to the bug seed issue: a draft pull request from `factory/fq-<issue-number>` appears with the five-part body, and the issue shows `factory:awaiting-review`.

**Key Locations**

- New: `.github/skills/factory-implement/SKILL.md`, `.github/factory/README.md`
- `.github/workflows/factory-implement.md` and `.lock.yml` — prompt, toolchain steps, `safe-outputs.create-pull-request`, final job
- `.github/factory/gates.sh` (used, not changed), `.nvmrc`, `.npmrc`

**Key Discoveries**

- Head branch: no key fixes the branch name; the agent supplies it. A deterministic name needs the prompt instruction plus `allowed-branches` plus `preserve-branch-name: true`; the default appends a random suffix. If the branch already exists remotely, the handler falls back unless `recreate-ref: true` is set, which retries need.
- `draft: true` is policy; the agent cannot override it. `fallback-as-issue` defaults to true and would open an issue when pull request creation fails; it is switched off because a run without a pull request must end as blocked.
- `auto-close-issue` adds "Fixes #N" to the pull request, which provides the issue reference.
- Protected files in agent pull requests: `package.json`, lock files, `.github/`, `AGENTS.md`, top-level dot-folders and `README.md`. By default a pull request touching them is still created and gets a "request changes" review. That is not an approval. Seed issues should not need these files.
- Pull requests target the fork's `master`, never upstream.
- Skill loading: the frontmatter key `skills:` installs Copilot skills from a local path such as `.github/skills/factory-implement`; `{{#runtime-import .github/skills/<name>/SKILL.md}}` in the body is an alternative. `imports:` is not meant for skills. Whether Copilot CLI discovers a repository skill on its own is unconfirmed; this is an open question of the spec, so the run log must show the evidence.
- "Two red verdicts" counts within one run. A retry through the label starts from zero.
- The sandbox makes the runner's binaries and the workspace visible to the agent, so what the toolchain steps install is available to it. The agent's own network access is limited to gh-aw's defaults plus the npm registry.
- The baseline was verified with install scripts disabled; `.nvmrc` names Node 20.
- The existing tests are thin, so the test-per-change rule is the main safeguard.
- A blocking threat-detection finding means no pull request, and the final job marks the issue blocked.
- The time and credit limits in the workflow frontmatter were chosen before any real run. Tune them from measured runs and record every change.
- Keeping the skill free of platform wiring is deliberate: skill and gate script should carry over unchanged to another platform later.
- The "Own decisions" section exists because a gate cannot judge a choice between valid implementations: lint, tests and build are green for each of them. The reviewer reads this section first. Whether the agent reports its choices completely is unknown; Task 7 records what the reviewer changed, which shows the misses.
- Fallback if the gate cannot be made GREEN inside the agent sandbox (step 1): run the same gate script as an ordinary pull-request check outside the agent job. That is a re-plan, not a switch inside this task: the agent then gets no verdict before the pull request exists, and a pull request created with the workflow token starts no workflow, so the check needs a trigger token (gh-aw reads the secret `GH_AW_CI_TRIGGER_TOKEN` for this).
- From Task 2: `.github/factory/gates.md` documents the gate (verdict, flow, how a check is counted, how to read a failed run). The README of this task links to it instead of repeating it.
- From Task 2: the gate writes everything to stdout, about 480 lines (25 KB) on a clean run, two thirds of it build warnings. Recommended for the skill: write the gate output to a file outside the repository and read its last line; after a non-GREEN verdict read the section of the check named in `failing=` (between `=== check: <name> ===` and `=== <name>: failed (exit <n>) ===`) and rerun that check alone until it passes, before the gate runs again. Recommended reading of the limit: a single check prints no verdict, so only gate runs count toward the two non-GREEN verdicts.
- From Task 2: the gate starts every check in its own process group and signals that group to stop it (Node `detached: true`). Whether the gh-aw agent sandbox allows this is unverified; a reviewer's sandbox blocked the gate's self-test. If it is not allowed, no check starts and the verdict is `MISCONFIGURED`. The first live goal of step 1 shows it.
- From Task 2: a check may run for 300 seconds (`timeout-seconds` in `.github/factory/gates.conf`) before it is stopped and counted as failed. The value was chosen before any run on a GitHub runner; tune it from measured runs.

## Task 7: Record the validation runs

**Superseded by Task 14** (user decision of 2026-12-08): the second slice rebuilds the workflow these runs would measure. The block is kept for the record; do not start it.

**Depends on:** Task 6.

**Instructions**

1. **Feature seed issue.** Propose a small, well-defined feature issue written for the playground, create it after the user's approval, and apply `factory:implement`. Place it so that the change touches shared code that many files import (`src/app/project/state/` or `src/app/interface/`); the bug seed of Task 6 stays inside one page or component. Expected: draft PR, GREEN verdict, `factory:awaiting-review`.
2. **Results file** at `.github/factory/results.md` with one row per real implement run. Stub runs do not count. Columns: issue, reach of the change (leaf or shared), run link, duration, cost in AI credits, outcome (PR, or blocked with reason), review minutes, merged unchanged (yes, no, not applicable), reviewer changes (each tagged `mechanics` or `decision`; empty when merged unchanged). Backfill earlier real runs from the Actions run history. Take the cost from gh-aw's run data (`gh aw logs`, `gh aw audit`; confirm the commands with `gh aw --help`).
3. **Human review.** The user reviews and merges the seed pull requests. Record for each: the minutes the review took (the user's own rough figure), whether it merged unchanged, and every change the user made or requested, tagged `mechanics` or `decision`. The agent never merges.
4. **Seed outcomes.** A short table: each seed issue, expected outcome, observed outcome.
5. **Answers** to the four questions, each with links to the runs that show it:
   - Do Angular lint, headless tests and build run inside the gh-aw sandbox?
   - Does Copilot CLI under gh-aw load and follow a skill from the repository?
   - Are the labels correct after a cancelled and after a timed-out run?
   - What does one run cost?

**Acceptance**

- **T7-AC-01** — Every real implement run is recorded with issue, duration, cost in AI credits, outcome, review minutes, whether its pull request merged unchanged, and the reviewer's changes tagged `mechanics` or `decision`.
- **T7-AC-02** — The feature seed issue yields a draft pull request with a GREEN verdict and `factory:awaiting-review`, and the observed outcome of all three seed issues is recorded against the expected one.
- **T7-AC-03** — Each of the four validation questions has an answer backed by links to the runs that show it.

**Quick functional check**

Open the results file next to the Actions run list: every implement run since the real agent was enabled has a row, and each of the four questions has an answer with a run link.

**Key Locations**

- New: `.github/factory/results.md`
- `docs/work/master/task-log/` — recorded cancel, timeout and sandbox checks from earlier tasks

**Key Discoveries**

- Expected seed outcomes: clear small bug → draft PR, GREEN verdict, `factory:awaiting-review`; small well-defined feature → the same; issue that cannot be made green → no PR, `factory:blocked`, comment with a link to the run log.
- Seed issues are written for the playground so that the expected outcome is known and the fix cannot already be public.
- One AI credit is $0.01 according to the gh-aw docs.
- If the labels were not correct after a cancel or a timeout, the answer records that as a finding. Fixing it belongs to a later slice.
- A seed pull request that touches protected files (`package.json`, lock files, `.github/`, `README.md`) gets an automatic "request changes" review; note it in the row if it happens.
- `mechanics` is a reviewer change that a check or a rule could have caught (a missed case, a rule violation, a weak test). `decision` is a different choice between valid implementations. Only mechanics can later become deterministic checks; the split shows how much of the review effort a check could ever remove.
- Reach: `leaf` is a change inside one page or component; `shared` touches code that many files import. At planning time roughly 20 of the 80 non-test source files import from `src/app/project/state/` and roughly 35 from `src/app/interface/` (a grep count, not an import graph). Two seed issues are not a comparison; they are its first rows.

## Task 8: Probe the run-time assumptions of the task run

**Depends on:** nothing.

**Instructions**

Four assumptions of the second slice were read in the source and the docs of gh-aw v1.2.2 and never run. Answer them with one throwaway workflow on the fork before anything is built on them. A "no" is a valid result: record it and say how the later tasks change.

1. **Throwaway workflow.** Start from the probe of 2026-12-08, which is readable in the history: `git show 12e4a1b:.github/workflows/factory-probe.md` (label command `factory:probe`, a concurrency group of its own, the job `chain` that dispatches the next run) and `git show 12e4a1b:.github/factory/probe.sh` (creates the label and a throwaway issue, applies the label, follows the runs, prints the new comments; `clean` removes the label). Keep `network.allowed: [defaults, node]`. One dispatched hop is enough.
2. **Fixture.** The script prepares what the runs write to: a branch `factory/probe-<issue>` created from `master` with one commit of its own, and a draft pull request from it to `master`.
3. **Question A, skill arguments.** Add a probe skill under `.github/skills/` whose text uses the placeholders `$ARGUMENTS` and `$0`, list it under `skills:`, and let the prompt ask the agent to invoke it with an argument. Find out whether the skill text the agent receives has the placeholders substituted.
4. **Question B, push by number.** Configure the safe output `push-to-pull-request-branch` with `target: "*"` and `fallback-as-pull-request: false`. In the labeled run and in the dispatched run the agent adds one commit on the fixture branch, with the subject `task-1: probe` in the labeled run and `task-2: probe` in the dispatched one, and calls `push_to_pull_request_branch` with the number of the fixture pull request, which the prompt names. Find out whether both commits land on the pull request and whether their subjects arrive unchanged.
5. **Question C, switching branches.** The fixture branch reaches the run through the frontmatter key `checkout` with `fetch` for its pattern. Find out whether the agent can switch to it inside the sandbox, and whether the probe skill it invokes afterwards is still the version of the default branch.
6. **Question D, daily credit limit.** Set `max-daily-ai-credits` of the throwaway workflow below the cost of one run, so that a later label event exceeds it. Find out what that run does and whether gh-aw files an issue.
7. **Clean up.** Revert the temporary commits, delete the probe label and the fixture branch, close the throwaway issue and its pull request.
8. **Record** each answer in the task log with the run and the place in its artifacts that shows it. For each "no", name the later task that has to change and propose the change.

**Acceptance**

- **T8-AC-01** — The log states whether a skill invoked with an argument by Copilot CLI under gh-aw receives that argument through `$ARGUMENTS` and `$0`, backed by a run.
- **T8-AC-02** — The log states, for a run started by an issue label and for a dispatched run, whether a commit pushed by pull request number lands on that pull request and whether its subject arrives unchanged, backed by the runs and the commits.
- **T8-AC-03** — The log states whether the agent can switch to a fetched branch inside the sandbox and which version of a skill it uses afterwards, backed by a run.
- **T8-AC-04** — The log states what a run does that exceeds the daily credit limit and whether an issue is filed, backed by a run.
- **T8-AC-05** — After the task, the repository and the labels of the fork are as before it: no probe file, no probe label, no open throwaway issue, pull request or fixture branch.

**Quick functional check**

Open the task log next to the run list of the fork: each of the four questions has an answer with a run link, and the diff between the commit before the probe and the last revert is empty.

**Key Locations**

- Temporary, added and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`, a probe skill under `.github/skills/`
- `.github/factory/compile.sh` (used, not changed)
- `.github/workflows/factory-implement.lock.yml` — unchanged after the reverts
- Templates in the history: `git show 12e4a1b:.github/workflows/factory-probe.md`, `git show 12e4a1b:.github/factory/probe.sh`

**Key Discoveries**

- Who waits for the answers: the casefile skill kit needs question A before it builds its mode for unattended runs (its skills take the task number through `$ARGUMENTS` and `$0`). Task 11 builds on B and C, Task 10 sets the daily limit of D.
- `push-to-pull-request-branch`: the agent names no branch. The source is the branch checked out in the agent's workspace, which has to be the head ref of the pull request with the new commit on top; the destination is that head ref. With the default `target: triggering` the handler takes the number of the triggering issue as the pull request number, and in a dispatched run it accepts only a context with `item_type: "pull_request"`. With `target: "*"` the agent passes `pull_request_number` in the call.
- By default gh-aw replays the pushed commits through GitHub's signed commit API (`signed-commits: true`). In the first slice the commit of a pull request was made by `github-actions[bot]` and signed. Whether the subject survives the replay is part of question B.
- `fallback-as-pull-request` defaults to true and opens a second pull request when a push cannot be applied. `required-title-prefix` and `required-labels` limit which pull requests accept a push. A push cannot target a pull request created earlier in the same run. With the output configured, gh-aw allows the agent the git commands `checkout`, `branch`, `switch`, `add`, `rm`, `commit` and `merge`.
- `checkout.fetch` fetches additional refs after the checkout, with the fetch depth of the checkout (1 by default). A pattern that matches no ref is skipped. The credentials are not persisted, so the agent cannot fetch by itself.
- gh-aw's automatic step "Checkout PR branch" is no alternative: for a dispatched run it needs `item_type: "pull_request"` in `aw_context`, and it refuses in a repository that is a fork ("Refusing PR checkout in forked repository runtime context", `checkout_pr_branch.cjs`). The fork is one.
- gh-aw's step "Restore inline skills from activation artifact" copies a rewritten `SKILL.md` over the tracked file, so `git status` in the agent's workspace shows the skill as modified. A branch switch may refuse or carry that change; this is why question C is open.
- `max-daily-ai-credits` caps one workflow over its runs of the past 24 hours. The compiled default is 5000, and the gh-aw documentation says the guardrail creates an issue. The first-slice workflow switches the other issue-filing reports off (`report-failure-as-issue: false`, `report-failed-jobs: false`, `create-issue: false` under `report-missing-tool` and `report-incomplete`).
- The dispatch as tested: the job has `needs: [activation, safe_outputs]`, `detection-gate: status-only`, `if: always() && needs.activation.result == 'success'` and the permission `actions: write`; it reads `inputs.aw_context` and calls `gh workflow run <lock file> -f item_number=… -f aw_context=…`. The labeled run builds the context with the flat string fields `run_id`, `repo`, `workflow_id` (the value of `GITHUB_WORKFLOW_REF`), `actor`, `event_type: "issues"`, `trigger_label`, `item_type: "issue"` and `item_number`; a dispatched run passes on what it received. Own flat keys pass through; nested objects are rejected.
- With `network.allowed: [defaults]` alone the compiler passes `--allow-all-tools` to Copilot CLI; with `[defaults, node]` it passes the four `--allow-tool` entries of a real run.
- The comment of an agent is no evidence. The artifact `agent` of a run holds `agent-session.jsonl`; `gh aw audit <run-id> --repo <owner/repo> -o <directory>` downloads the artifacts, and its summary lists `skill_activations`.
- A label event runs the workflow of the default branch, so the probe needs temporary commits on `origin/master` and their reverts, as on 2026-12-08. A skill file does not change the lock file of another workflow; a repository agent file under `.github/agents/` would.
- Measured for a probe run with a trivial agent: about five minutes, 7 to 15 credits for the agent and about 1 for detection.

## Task 9: Add the transition script as a tested decision

**Depends on:** nothing.

**Instructions**

Write the decision of the transition table as a pure function with its test, following the gate: Node without dependencies, tested with `node --test`, no access to GitHub or the network. Task 10 puts the thin layer around it that reads the facts and writes labels and comments.

1. **Inputs of the start decision:** how the run was triggered (by a command label, or dispatched by the chain); the command (`factory:plan` or `factory:implement`); the status label of the issue (none, or one of the four); whether an open pull request from the work branch exists; the text of the plan on the work branch, or nothing; the subjects of the commits on the work branch.
2. **Open task.** A task is a line that starts with `## Task <number>`, with or without a title after a colon. The number may have a point, as in `## Task 3.5`. A task is done when one commit subject starts with `task-<number>:`; `task-1:` does not finish Task 10. The first task that is not done is the next one. Return also the list of tasks with number and title, for the comment after a plan run.
3. **Start decision for a command label:**

   | Station | `factory:plan` | `factory:implement` |
   |---|---|---|
   | No open pull request from the work branch | Plan run that creates the pull request | Single-task run |
   | The plan of the pull request has an open task | Plan run that updates the plan | Task run for the first open task |
   | The pull request has no plan, or every task of its plan is done | Rejected | Rejected |

   - With `factory-status:running` every command is ignored: no run, no change.
   - No other status label changes the decision. A blocked issue is decided by its station like any other.
   - A rejected command starts no agent run and keeps the status; the decision carries the text of a comment that names what can be done at the station.
   - Anything the table does not list is rejected.
4. **Start decision for a dispatched run.** It continues a chain and needs `factory-status:running`; without it the run is ignored. With an open task it is the task run for that task. Without one it starts no agent, and the issue is settled as after a last task.
5. **End decision,** from the kind of run and what is on the work branch afterwards:
   - Plan run: the plan is on the branch of an open pull request and the branch moved during the run → `factory-status:your-turn`. Otherwise `factory-status:blocked`.
   - Single-task run: an open pull request from the work branch exists → `factory-status:review`. Otherwise `factory-status:blocked`.
   - Task run: its task is done and the plan has another open task → the status stays `running` and the next run is dispatched. Its task is done and no task is open → `factory-status:review`. Its task is not done → `factory-status:blocked`.
   - A run that was ignored or rejected at its start changes nothing at its end.
6. **Cap.** One `factory:implement` starts at most ten task runs. The run started by the label counts as the first, and every dispatch raises the count by one. When the tenth task run is done and a task is still open, nothing is dispatched: the issue gets `factory-status:your-turn` and a comment that `factory:implement` continues. Ten is one named constant.

**Acceptance**

- **T9-AC-01** — For every combination of trigger, command, status label and station, the start decision is the one the table and its four rules state.
- **T9-AC-02** — Given a plan text and a list of commit subjects, the first open task is the first task heading without a commit whose subject starts with `task-<number>:`, for whole and for point numbers, and a subject of another task with a longer number does not finish it.
- **T9-AC-03** — For every kind of run and outcome, the end decision names the status label and whether a next run is dispatched, as listed.
- **T9-AC-04** — After the tenth task run of one command with a task still open, the end decision dispatches nothing and names `factory-status:your-turn`.
- **T9-AC-05** — A command, status label or kind of run that is not part of the vocabulary is rejected, never run.
- **T9-AC-06** — The test of the decision runs without network access and without a `gh` login.

Contributes to XC-05, XC-06.

**Quick functional check**

Run the test file of the transition script with `node --test`: every test passes, offline.

**Key Locations**

- New: `.github/factory/transitions.mjs`, `.github/factory/transitions.test.mjs`
- Pattern: `.github/factory/gates.mjs`, `.github/factory/gates.test.mjs` (run with `node --test .github/factory/gates.test.mjs`, 22 tests)

**Key Discoveries**

- The kinds of run: a *plan run* writes or updates the plan of an issue; a *single-task run* implements a whole issue without a plan and opens the draft pull request itself, as the first slice does; a *task run* implements one task of a plan and adds one commit to the existing pull request. The *chain* is the sequence of task runs that follows one `factory:implement`.
- The station is read from the pull request and the work branch, not from the status label: a status label says who has to act and authorizes nothing. `factory-status:running` is the one exception, because the start reads it to ignore a command.
- `factory-status:running` stays on the issue between two runs of a chain. That is why a dispatched run expects it and a labeled run is ignored by it.
- Casefile plans keep task numbers stable after approval and leave gaps instead of renumbering. A plan run never changes a task that is done, so "first heading without its commit" stays a valid order.
- The same rule decides what is next and whether a run reached its result. What an agent reports does not enter the decision.
- No workflow and no `npm` script runs the gate's test today, and `ng lint` covers `src/` only. The new test is run by hand in the same way; formatting follows `gates.mjs`.
- Custom jobs of the workflow run on `ubuntu-slim`, which ships Node 24, `jq` 1.7 and the GitHub CLI.

## Task 10: Put the implement workflow on the transition script

**Depends on:** Task 9.

**Instructions**

Replace the inline state handling of `factory-implement` with the transition script and move the fork to the new status labels. After this task the single run of the first slice works as before, under the new labels.

1. **Access layer.** Add the thin layer around the decision of `.github/factory/transitions.mjs` and an entry point the workflow calls. At the start it reads the labels of the issue, the open pull request from `factory/fq-<issue>`, the plan on that branch and the subjects of the commits the branch has ahead of `master`; it applies the decision by setting `factory-status:running` in place of any other status label, or by posting the comment of a rejected or ignored command. It hands the kind of run, the task number and the number of the pull request to the later jobs. At the end it reads the same facts again, sets the status label for the outcome, posts the outcome comment and removes command labels that are still on the issue.
2. **Workflow.** In `.github/workflows/factory-implement.md` the jobs `label_start` and `label_finish` give way to a start job and an end job that call the entry point. The end job also runs after a failed or cancelled agent. The agent job runs for a single-task run only; the task run comes with a later task.
3. **Frontmatter.** The `if:` condition drops an event whose payload shows `factory-status:running`; the check for `factory:awaiting-review` goes. The concurrency group becomes `factory-<issue>`, with `cancel-in-progress: false` and `queue: max`. Add `max-daily-ai-credits: 3000`. The limits stay: 20 minutes for the agent step, 30 for its job, 100 turns, 300 credits.
4. **Outcome of a single-task run.** An open pull request from the work branch → `factory-status:review`. None → `factory-status:blocked` and a comment that links the run and says that `factory:implement` retries.
5. **Bootstrap.** `.github/factory/bootstrap.sh` creates `factory:plan` and the four status labels with fixed colors, gives every open issue that carries `factory:in-progress`, `factory:awaiting-review` or `factory:blocked` the matching new label (`running`, `review`, `blocked`), and deletes the three old labels. It stays safe to run again, and its report lists the labels of both prefixes.
6. **Documents and tools.** Rewrite `.github/factory/labels.md` around the commands, the status labels and the transition table, with its diagram. Update the label section of `.github/factory/README.md`. In `.github/factory/live-check.sh` use the new label names; its scenario `review` set `factory:awaiting-review` by hand to imitate an open pull request and no longer fits a station that is read from the pull request, so replace it by a call on an issue that has one.
7. **Compile** with `./.github/factory/compile.sh` and commit source and lock file together.
8. **Live checks on the fork,** after the user's go-ahead. Push, then run the bootstrap script before any label is applied. A small bug issue → draft pull request and `factory-status:review`. An issue that cannot be made green → `factory-status:blocked`, then the command again. The command twice in quick succession. The command on an issue whose pull request is open.

**Acceptance**

- **T10-AC-01** — Given an issue without a pull request, when a user with write access applies `factory:implement`, then one run opens a draft pull request from `factory/fq-<issue>` with the five-part body of the first slice, and the issue ends with `factory-status:review`.
- **T10-AC-02** — When a single-task run ends without a pull request, the issue ends with `factory-status:blocked` and a comment that links the run; applying `factory:implement` again starts a new run.
- **T10-AC-03** — A command applied while the issue carries `factory-status:running` starts no agent run and leaves the status as it is.
- **T10-AC-04** — `factory:implement` on an issue whose pull request is open and has no plan starts no agent run; a comment names what can be done, and the status label is unchanged.
- **T10-AC-05** — After the bootstrap script ran on the fork, `factory:plan` and the four status labels exist, the three state labels of the first slice are gone, and every open issue that carried one of them carries the matching new one.
- **T10-AC-06** — A label event from a user without write access starts no agent run and changes no label.

Contributes to XC-05, XC-06, XC-07, XC-09.

**Quick functional check**

Apply `factory:implement` to a small bug issue with the live-check script: the label list goes from none over `factory-status:running` to `factory-status:review`, and a draft pull request appears.

**Key Locations**

- `.github/factory/transitions.mjs` and its test (access layer added next to the decision); new: the entry point the workflow calls
- `.github/workflows/factory-implement.md` — frontmatter `if:`, `concurrency`, the jobs `label_start` and `label_finish`, the `needs` and `if` of the job `agent`; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/bootstrap.sh` — the four `label` calls and the label report
- `.github/factory/labels.md`, `.github/factory/README.md`, `.github/factory/live-check.sh`
- `docs/improvements.md` — the entries on `max-daily-ai-credits` and on clearing `factory:awaiting-review`

**Key Discoveries**

- The decision of the script, for this task: no open pull request plus `factory:implement` is a single-task run; an open pull request without a plan rejects every command; `factory-status:running` ignores every command; `factory-status:blocked` changes nothing, the station decides. A status label authorizes nothing. In the first slice `factory:awaiting-review` locked an issue until someone removed it by hand; that lock is gone.
- A task-run decision cannot occur yet: nothing creates a plan before Task 12. With the agent job limited to the single-task run, such a run would end as blocked through the end job; no special case is needed.
- Today `label_start` is the job the agent waits for (`needs: [label_start]`, `if: needs.label_start.outputs.started == 'true'`), and `label_finish` has `detection-gate: status-only` and `if: always() && needs.label_start.result == 'success'`. A status-only job may read job results only, and outputs of jobs that run before the agent only through `env`. The compiler refuses it the outputs of `activation`.
- A custom job without `needs` of its own runs after `activation`, which means after the role check. The agent has no permission to change labels; the start and the end job are the only writers.
- The custom jobs have no checkout today. To call a script of the repository they need one of the default branch; pin the action to a commit SHA as the lock file does (`actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1`). `ubuntu-slim` ships Node 24, `jq` 1.7 and the GitHub CLI.
- GitHub keeps only the latest waiting run of a concurrency group by default and cancels the others. `queue: max` keeps every waiting run in arrival order; GitHub rejects it together with `cancel-in-progress: true`. gh-aw passes the field through, and the compiled conclusion job already uses it. The later chain depends on it: a label event must not replace the next run of a chain.
- `label_command` also generates a `workflow_dispatch` trigger with `item_number`, so the group has to resolve the issue number on both paths (`github.event.issue.number || inputs.item_number`). Keep `job-discriminator`; without it the conclusion jobs of all runs queue in one group.
- In a dispatched run `github.event.issue` is empty, so an `if:` that reads the labels of the payload lets it pass. That is intended for the chain.
- gh-aw removes the command label of a labeled run in `activation`. An event the `if:` dropped keeps its label, which is why the end job removes command labels.
- gh-aw adds to a successful single-task run by itself: "Fixes #N" and a footer in the pull request body, and the comment "Pull request created: #N" on the issue. The end job adds no second success comment.
- `gh label create --force` with a fixed color keeps a second bootstrap run from changing anything. Deleting a label removes it from every issue, so the migration of open issues comes first.
- The new labels must exist before a run writes them: `gh issue edit --add-label` fails on a label the repository does not have.
- If Task 8 found that exceeding `max-daily-ai-credits` files an issue, record here how the workflow keeps that from happening or why it is accepted.
- Seed issues of the first slice on the fork: issue 9 (bug, pull request 11) and issue 10 (cannot be made green). File new ones for the live checks; the old ones have their end states.
- Protected paths in agent pull requests: `package.json`, lock files, `.github/`, `AGENTS.md`, top-level dot-folders and `README.md`. A seed issue should not need them.

## Task 11: Chain task runs with a stub agent

**Depends on:** Task 10.

**Instructions**

Build the chain: a task run that adds one commit to an existing pull request, and an end job that starts the next run. The agent of a task run is a stub in this task; the casefile procedure replaces it later. The plan it works on is made by hand.

1. **Fixture.** A script creates a throwaway issue, pushes the work branch `factory/fq-<issue>` from `master` with a `docs/work/fq-<issue>/plan.md` of four trivial tasks, and opens the draft pull request. A trivial task: append one line to a text file under `docs/work/fq-<issue>/`.
2. **The work branch as data.** The frontmatter key `checkout` fetches the work branches into the run. Workflow definition, skills and the host steps (Node set-up, `npm ci`) keep coming from the default branch.
3. **Stub task run.** The agent job also runs for a task run. Its prompt section names the task number and the number of the pull request, both from the start job, and asks for exactly this: switch to the work branch, read the block of that task in the plan, do what it says, commit with a subject that starts with `task-<number>:`, and call `push_to_pull_request_branch` with the pull request number. It must not depend on the issue text.
4. **Write path.** Add `push-to-pull-request-branch` with `target: "*"`, at most one push per run, its fallback to a new pull request switched off, and a guard that limits it to pull requests the factory opened: a title prefix that `create-pull-request` sets and the push requires. The fixture script sets the same prefix.
5. **End job for a task run.** It reads the outcome from the work branch, not from the agent: the commit of the task is there or it is not. Done with another open task → dispatch the next run and leave `factory-status:running`. Done without an open task → `factory-status:review`. Done as the tenth task run of the command with a task still open → `factory-status:your-turn`. Not done → `factory-status:blocked`. Every outcome gets one comment: the commit after a finished task, the run after a block.
6. **Dispatch.** The end job starts `factory-implement.lock.yml` on the default branch with `item_number` and `aw_context`, and only when `activation` succeeded. A run started by a label builds the context; a dispatched run passes on what it received. One own flat key carries the count of task runs. The task number is not passed on: every run derives it at its start.
7. **Live-check script.** Let it follow a chain to its end: it ends when the expected number of runs has completed, or when no run was open for a minute, because a blocked run dispatches no successor.
8. **Live checks on the fork,** after the user's go-ahead: one `factory:implement` on the fixture; a command applied while the chain runs; a task run cancelled by hand, then `factory:implement` again; a task run that hits the timeout, which needs a temporary commit that lowers the agent's timeout and its revert.
9. **Documents.** Describe the chain in `.github/factory/labels.md` and `.github/factory/README.md`: what continues by itself, what stops it, how to continue.

**Acceptance**

- **T11-AC-01** — Given a pull request whose plan has four open tasks, when a user with write access applies `factory:implement` once, then four runs follow each other without a human, each adds exactly one commit whose subject starts with `task-<number>:` in the order of the plan, the issue carries `factory-status:running` from the first start to the last end, and it ends with `factory-status:review`.
- **T11-AC-02** — Every run of a chain, also a dispatched one, leaves one comment on the issue that names its outcome.
- **T11-AC-03** — When a task run ends without its commit, the issue gets `factory-status:blocked`, no further run starts, the commits of earlier tasks are still on the pull request, and `factory:implement` runs the same task again.
- **T11-AC-04** — A command applied while a chain runs starts no agent run, and the chain continues with the run that was waiting.
- **T11-AC-05** — In every dispatched run the role check validates the person who set the label, and a run whose activation did not succeed dispatches nothing.
- **T11-AC-06** — The log records how a task run that hit its timeout ended, with the run.
- **T11-AC-07** — No run replaces the work branch of a pull request, and a push that cannot be applied creates neither a pull request nor an issue.

Contributes to XC-05, XC-06, XC-07, XC-08, XC-09.

**Quick functional check**

Run the live-check script on a fresh fixture: four runs complete one after the other, the pull request shows four commits `task-1:` to `task-4:`, and the issue ends with `factory-status:review`.

**Key Locations**

- `.github/workflows/factory-implement.md` — `checkout`, the condition of the job `agent`, the end job, `safe-outputs`, the prompt; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/transitions.mjs`, its access layer and test — outcome of a task run, the dispatch, the comments
- `.github/factory/live-check.sh`; new: the fixture script in `.github/factory/`
- `.github/factory/labels.md`, `.github/factory/README.md`
- Templates in the history: the job `chain` in `git show 12e4a1b:.github/workflows/factory-probe.md`; the end condition in `git show 12e4a1b:.github/factory/probe.sh`

**Key Discoveries**

- Take the answers of Task 8 from its log first: whether a push by number lands from a labeled and from a dispatched run, whether the commit subject survives, and whether the agent can switch to the fetched branch. A "no" there changes this task.
- The dispatch as tested on 2026-12-08: the job has `needs: [activation, safe_outputs]`, `detection-gate: status-only`, `if: always() && needs.activation.result == 'success'` and the permission `actions: write`; it reads `inputs.aw_context`, because the compiler refuses a status-only job the outputs of `activation`; it calls `gh workflow run <lock file> -f item_number=… -f aw_context=…`. With `if: always()` alone, a run the role check denied would start the next one.
- The context a labeled run builds, all values strings: `run_id`, `repo`, `workflow_id` (the value of `GITHUB_WORKFLOW_REF`), `actor` (the person who set the label), `event_type: "issues"`, `trigger_label`, `item_type: "issue"`, `item_number`. The role check needs `actor` and `trigger_label`; the comment steps need `event_type`, `item_type` and `item_number`. Own flat keys pass through; nested objects are rejected.
- gh-aw's role check never trusts `workflow_dispatch`. It validates the actor of the context; its log line is "Validating centralized workflow_dispatch against originating actor '<login>'". The input `aw_context` is reserved for gh-aw, so the chain needs a live check after every gh-aw upgrade. Tested were two hops; this task shows three.
- A dispatched run gets no reaction, no start comment and no end comment from gh-aw, and it removes no label. Whatever the issue should show, the run writes.
- In the prompt the compiler extends `github.event.issue.number` with `|| inputs.item_number`. Whether `steps.sanitized.outputs.text` is filled in a dispatched run is untested, which is why a task run must not need the issue text.
- `factory-status:running` stays set between two runs of a chain. A dispatched run expects it; a labeled run that finds it is ignored. With `queue: max` a labeled run can start while the next run of the chain waits behind it, so that check is what keeps the chain intact.
- `push-to-pull-request-branch`: the source is the branch checked out in the agent's workspace, which has to be the head ref of the pull request with the new commit on top; the destination is that head ref. The default target resolves the issue, not the pull request, hence `target: "*"` and the number in the call. `create-pull-request` has `title-prefix`, the push has `required-title-prefix`. The prefix also appears on the pull request of a single-task run; that is accepted.
- `create-pull-request` with `recreate-ref: true` replaces an existing branch. It stays for the single-task run, which finds no pull request; a task run never calls it.
- Dependencies of a run are those of `master`: `npm ci` runs on the host before the agent. A task that changes `package.json` cannot pass the gate; such tasks are outside this slice.
- The plan is content of the work branch that the task run follows. What makes it trustworthy is that a user with write access sets `factory:implement` after reading it. It cannot change the skills or the prompt, which come from the default branch.
- gh-aw's automatic pull request checkout refuses a dispatched run in a fork, so it is not used.
- The timeout check of the first slice lowered `timeout-minutes` in a temporary commit and reverted it (`aebf8f6`, `a0010fa`).
- Pushing the fixture branch and every `gh` call need a login outside the agent sandbox and the user's go-ahead.
- Measured for a run with a trivial agent: about five minutes and 8 to 16 credits, so a chain of four costs about twenty minutes.

## Task 12.1: Add the plan run with a stub planner

**Depends on:** Task 11.

Tasks 12.1 and 12.2 replace the former Task 12. It was cut on 2026-12-09: the casefile kit has no mode for unattended runs yet, and the task as written touched about 19 files. This task builds what the plan stage needs without the kit; the agent of a plan run is a stub. Where a criterion takes over one of the former task, it names that ID.

**Instructions**

Add the plan stage: `factory:plan` starts a run that puts a plan into a draft pull request. The plan comes from a stub, as the task of a task run does since Task 11.

1. **Workflow `factory-plan`.** Build it after `factory-implement`: the label command `factory:plan` on issues, the same roles, the same start and end job on the transition script, the shared concurrency group `factory-<issue>` with `queue: max`, and the limits (20 minutes for the agent step, 30 for its job, 100 turns, 300 credits). The agent runs for the kind `plan` only. Its writes: `create-pull-request` as in `factory-implement` for the first plan of an issue, `push-to-pull-request-branch` with `target: "*"` and the factory's title prefix for a later one, and one comment for a stop report. A run of this workflow that no label started changes no label, writes no comment and starts no agent.
2. **The stub.** The prompt holds the procedure of both kinds of plan run, a line that says which one applies, and the number of the pull request. First plan: create the work branch `factory/fq-<issue>`, write `docs/work/fq-<issue>/plan.md` with two trivial tasks that the stub of a task run can do, commit it with a subject that does not start with `task-`, hand over with `create_pull_request`. Later plan: switch to the work branch, append one task with the next free number to the plan, change no task above it, commit, hand over with `push_to_pull_request_branch` for the pull request by its number. The stub reads no issue text, loads no skill and commits no file outside `docs/work/fq-<issue>/`. When a step fails, it reports the step with `add_comment` and ends the run.
3. **End job for a plan run.** The start step hands the head of the work branch, as it found it, to the end step. The plan is on the branch of an open pull request and the head is another commit than at the start → `factory-status:your-turn` and a comment that lists the tasks by number and title and links the plan and the pull request. Otherwise `factory-status:blocked` and a comment that links the run and names `factory:plan` as the retry. A title goes into the comment as a code span. The end comment of a plan run that pushed carries the usage line, as the one of a task run does.
4. **Documents and tools.** Add the plan stage to `.github/factory/README.md` and `.github/factory/labels.md`: how to start it, what its comment shows, that `factory:implement` is the approval of a plan, and that the planner is a stub until Task 12.2. Let the live-check script apply `factory:plan` as well and watch the runs of `factory-plan`.
5. **Live checks on the fork,** after the user's go-ahead, on a throwaway issue: apply `factory:plan`; apply it again; apply it once more and cancel that run; apply `factory:implement` and let the chain run to its end; then apply `factory:plan` to the issue whose tasks are all done.

**Acceptance**

- **T12.1-AC-01** — Given an issue without a pull request, when a user with write access applies `factory:plan`, then a draft pull request from `factory/fq-<issue>` to `master` references the issue and holds a plan under `docs/work/fq-<issue>/`, the issue carries `factory-status:your-turn`, and a comment lists the tasks by number and title and links the plan and the pull request. Takes over T12-AC-01 except for the content of the plan and the log of its creation.
- **T12.1-AC-02** — Given a pull request with a plan that has an open task, when `factory:plan` is applied again, then the same pull request gets one more commit that changes the plan, no second pull request appears, and the issue carries `factory-status:your-turn` again. Takes over T12-AC-02 except for what the changed plan says.
- **T12.1-AC-03** — A plan run that ends without a plan on the work branch, or without a new commit on it, leaves `factory-status:blocked` and a comment that links the run and names `factory:plan` as the retry. Takes over T12-AC-03.
- **T12.1-AC-04** — `factory:plan` on an issue whose plan has no open task starts no agent run; a comment names what can be done. Takes over T12-AC-04.
- **T12.1-AC-05** — A task title that holds a mention, a link or markup appears in the comment as literal text: it notifies nobody and renders no link.
- **T12.1-AC-06** — After a plan run left `factory-status:your-turn`, `factory:implement` starts the chain of task runs on that plan, and the chain ends as `factory-status:review`.
- **T12.1-AC-07** — A run of `factory-plan` that no label started changes no label, writes no comment and starts no agent.

Contributes to XC-05, XC-06, XC-07, XC-08.

**Quick functional check**

Apply `factory:plan` to a throwaway issue: a draft pull request with `plan.md` appears, the issue shows `factory-status:your-turn`, and a comment lists the two tasks.

**Key Locations**

- New: `.github/workflows/factory-plan.md` with its lock file
- `.github/workflows/factory-implement.md` — the model for trigger, jobs, limits, `safe-outputs` and a prompt with a kind line
- `.github/factory/transition-run.mjs` and `transition-run.test.mjs` — `startRun` and its outputs, `endRun`, `endComment`, `blockedText`, `usageOfRun`
- `.github/factory/transitions.mjs` — `decideStart`, `decideEnd` and `planProgress` already cover a plan run; change it only where a decision turns out wrong
- `.github/factory/live-check.sh`, `.github/factory/README.md`, `.github/factory/labels.md`
- `.github/factory/compile.sh` compiles every workflow source of the directory and needs no change

**Key Discoveries**

- The decision of the script for `factory:plan` exists since Task 9: no pull request → the run creates it; a plan with an open task → the run updates it; a pull request without a plan or without an open task → rejected with a comment. `factory-status:running` ignores the command. A plan without a task heading is a plan: the end of its run gives `factory-status:your-turn`, and both commands are rejected after it.
- `decideEnd` gives `factory-status:your-turn` for the kind `plan` when the pull request is open, the plan is there and `branchMoved` is true. `endRun` supplies no `branchMoved` today, so a plan run ends as blocked, and its blocked comment says "Apply `factory:implement` to retry".
- The head of the work branch is the last entry of `commits` in the facts: the comparison with the default branch lists the commits oldest first, at most 250. A branch that does not exist, or has no commit of its own, has no head.
- `transition_end` is a status-only job: it reads the results of other jobs, and outputs of a job that runs before the agent only through `env`, as it does for `KIND` and `TASK`.
- The prompt takes outputs of `transition_start` by value, bound late in a step of the agent job, because that job needs `activation`. No template condition binds late, so the prompt holds both procedures and a line that says which one applies; any other value ends the run with a report. The agent job lists the kinds it runs for.
- `label_command` also generates a `workflow_dispatch` trigger. Only `factory-implement` dispatches runs, as the chain; for a dispatched run the script decides a task run, which `factory-plan` has no agent for.
- `create-pull-request` as the first slice configured it: `draft: true`, `title-prefix: "[factory] "`, `base-branch: master`, `allowed-branches: ["factory/fq-*"]`, `preserve-branch-name: true`, `recreate-ref: true`, `max: 1`, `fallback-as-issue: false`; `auto-close-issue` adds "Fixes #N". A push cannot target a pull request created earlier in the same run, so the first plan run creates and every later one pushes.
- The push as Task 11 configured it: `target: "*"`, `required-title-prefix: "[factory] "`, `max: 1`, `fallback-as-pull-request: false`; the call names `pull_request_number`, `repo`, `branch` and `message`. A push without a change is a warning and moves nothing.
- The switch to an existing work branch is two commands: `git checkout -- .github/skills`, then `git switch factory/fq-<issue>`. `checkout.fetch: ["factory/fq-*"]` brings the work branches into the workspace at depth 1.
- Comments: `status-comment: false`, and the start and the end step comment a run, each with the line `Run: [<workflow> #<number>](<url>)`. gh-aw's link comment with the usage footer goes to the issue after a new pull request and to the pull request after a push; `usageOfRun` copies it for a task run only.
- The comment with the task list is written with the token of the job, not through `safe-outputs`, and a title is text of the work branch. Task 11 kept titles out of comments for that reason; the user decided on 2026-12-09 that titles appear as code spans.
- A comment is limited to 65,536 characters, and the plan of the first slice has about 42 KB for seven tasks. The comment lists numbers and titles and links the file.
- Paths under `docs/work/` are not protected in agent pull requests; `.github/`, `package.json`, lock files, `AGENTS.md`, top-level dot-folders and `README.md` are.
- A plan run needs neither Node nor `npm ci`. Keep `network.allowed: [defaults, node]` all the same: with `[defaults]` alone the compiler passes `--allow-all-tools` to Copilot CLI.
- No `max-daily-ai-credits`: gh-aw never evaluates that limit for a run started by a label command or by a dispatch (Task 8), and `factory-implement` carries none (Task 10).
- `transition-run.mjs` has 394 lines, and the comment of a plan run adds to the wording of comments it holds. Decide in this task whether that wording moves to a module of its own.
- `live-check.sh` applies `factory:implement` and watches `factory-implement.lock.yml`; both are fixed in the script.
- The label replaces the approval the interactive `/plan` waits for; the human's approval of a plan is setting `factory:implement`.

## Task 12.2: Replace the stub planner with the kit's `plan-run`

**Depends on:** Task 12.1, and on the skill of the casefile skill kit for a plan run. The kit delivers it as `plan-run` at the commit `ad3e80b6c14d54e04a9c4d8fd8980c269ceb4978` of its branch `unattended-skills`.

**Instructions**

Replace the stub of the plan run: the run cuts the issue into tasks with the kit's skill `plan-run`. This block was changed on 2026-12-10, before the task started: the kit delivers a skill of its own for runs without a human, not a mode of its four interactive skills, and a run fetches the kit instead of using copies committed here.

1. **Install the kit in a run.** The pin is one commit of the kit, named in the `skills:` entry of the workflow: gh-aw installs the skill `plan-run` from the kit's repository at that commit, and it lands in `.github/skills/plan-run/` of the workspace as an untracked file. A script in `.github/factory/` reads the pin from the workflow source and fetches the `casefile` CLI of the same commit with git; a step before the agent calls it and puts the CLI on the agent's `PATH`. No file of the kit is committed in this repository; what is committed under `.github/skills/` are the skills that belong to it.
2. **Stage skill `factory-plan`.** The procedure of the run: load `plan-run`; create the work branch `factory/fq-<issue>`, or switch to it when the pull request exists; follow `plan-run` with the issue text as the spec and the link to the issue as its source; commit `docs/work/fq-<issue>/plan.md` and the log of the plan's creation with a subject that does not start with `task-`; hand over with the output that fits the kind of run. Rules: a task that has its commit is never changed or renumbered; nobody answers questions; no file of the kit is staged; never merge, approve or push to the default branch.
3. **Prompt of `factory-plan`.** The stub procedure goes: the prompt loads the stage skill and hands over the sanitized title and body of the issue as the spec, next to the link to the issue, the link to the run, the kind of plan run and the number of the pull request. `skills:` lists the stage skill and `plan-run` at the pin.
4. **Documents.** In `.github/factory/README.md` and `.github/factory/labels.md`: how to steer a plan, where the kit comes from and how to move the pin. Remove the note on the stub.
5. **Live checks on the fork,** after the user's go-ahead.
   - First apply `factory:plan` to a throwaway issue. Its session has to show that the agent loads `plan-run` and that `casefile root -v` reports the mode `home` and the scope `fq-<issue>` inside the sandbox. The plan of this run is not judged.
   - Then propose a feature issue that needs at least four tasks and create it after the user's approval; apply `factory:plan`. Then change the issue text and apply `factory:plan` again.
   - Record for the kit what the plan runs on the feature issue show: whether a run asks a question or waits; how many own decisions the creation log holds and whether they are the right ones; whether a run reads code beyond the existence check of the Key Locations; whether the size of the plan fits and each task can be done without the spec; each place where the skill was unclear or had no rule, with its section; and what `git log --format=%s` prints on the work branch.

**Acceptance**

- **T12.2-AC-01** — Given an issue without a pull request, when a user with write access applies `factory:plan`, then the draft pull request holds a plan that cuts the issue into tasks and the log of its creation under `docs/work/fq-<issue>/`. Takes over what T12.1-AC-01 left of T12-AC-01.
- **T12.2-AC-02** — Given a pull request with a plan, when the issue text changes and `factory:plan` is applied again, then the same pull request gets one more commit with the changed plan, and every task that had its commit keeps its number and its text. Takes over T12-AC-02.
- **T12.2-AC-03** — The skill `plan-run` and the CLI in a run are those of one pinned kit commit, and this repository holds no copy of either. Takes over T12-AC-05.
- **T12.2-AC-04** — A plan run ends without waiting for an answer: its session shows no question to a user and no approval wait. Takes over T12-AC-06.
- **T12.2-AC-05** — The commit of a plan run changes files under `docs/work/fq-<issue>/` only, although the run installs skills into the workspace.

Contributes to XC-07, XC-08.

**Quick functional check**

Apply `factory:plan` to the feature issue: the draft pull request holds a plan that cuts the issue into tasks, and the comment lists them.

**Key Locations**

- New: `.github/skills/factory-plan/SKILL.md`; `.github/factory/casefile-cli.sh`, the script that installs the CLI
- `.github/workflows/factory-plan.md` with its lock file — `skills:`, `pre-agent-steps`, the prompt
- `.github/factory/README.md`, `.github/factory/labels.md`
- The kit: repository `lutzleonhardt/casefile`, local clone `~/projects/skill-kit-agentic-workflow`. At the pin: `unattended/plan-run/SKILL.md`, generated from `unattended/plan-run.tmpl.md`, and the CLI, the single file `casefile` in its root

**Key Discoveries**

- What `plan-run` expects:
  - The spec stands in the prompt as text, next to a reference to its source for the `Spec:` line of the plan. The skill reads no skill arguments; Copilot CLI fills none in (Task 8).
  - The caller is on the work branch. The CLI derives the scope from the branch: `main` and `master` stay, any other branch gives its last path segment in lower case, so `factory/fq-12` gives the scope `fq-12` and the work root `docs/work/fq-12/`.
  - `casefile` is on the `PATH`, and `casefile root -v` reports the mode `home`.
- What `plan-run` does:
  - Three phases: Read, Draft, Write. It shows no draft and asks no question.
  - It writes `docs/work/<scope>/plan.md` and `docs/work/<scope>/task-log/docs-plan-creation.md`. The log gets one entry per run, headed `## <YYYY-MM-DD>: created` or `: amended`, with the run's own decisions and the link of the run when the prompt names one.
  - It does not commit. It ends with the list of the files written and a proposal for the subject, `plan: <spec title>`.
  - On a stop (no spec in the prompt, a mode other than `home`, an error of the CLI) it writes no file and reports the reason.
  - On an existing `plan.md` it amends: the block of a closed task, one with a commit whose subject starts with `task-<N>:`, stays byte for byte, and its number is never used again.
  - Every plan it writes carries the clause that a task is closed by one commit `task-<N>: <title>` with code and log.
- A known limit of this pin: `plan-run` finds closed tasks with `git log --format=%s`, and the workspace holds the work branch at depth 1 (Tasks 8 and 11), so the log shows the newest commit only. The live checks of this task close no task and do not meet the limit.
- The skill is never changed here. A change goes through the kit's template and a new pin.
- The pin names a commit of a branch that is not merged. Move the pin before the kit deletes that branch or merges it as a squash: a commit that no branch reaches may stop being served.
- `skills:` takes a reference `owner/repo/<path>@<commit>` (docs of gh-aw v1.2.2, `frontmatter.md`). gh-aw installs it in the activation job with `gh skill install <owner/repo> <path> --pin <commit>` and restores it into the agent's workspace. `gh` finds skills under `skills/*/SKILL.md`; the kit's skill lies outside that, so the reference ends in `/SKILL.md`, which names an exact path. The lock file holds the reference, so moving the pin needs a recompile.
- Checked on 2026-12-10 from a workstation, without credentials for the kit:
  - `gh skill install lutzleonhardt/casefile unattended/plan-run/SKILL.md --pin <pin>` (gh 2.106.0) installs `plan-run/SKILL.md`. Its body equals the kit's file; `gh` writes the front matter anew and adds `metadata` with `github-pinned` and `github-ref`, both the pin, `github-repo` and `github-tree-sha`.
  - `git fetch --depth 1 https://github.com/lutzleonhardt/casefile.git <pin>` succeeds, and the CLI has the blob ID of the pin, `4944632` (30,806 bytes).
  - Unchecked: both from a runner, and which `gh` version the activation job uses.
- An untracked file stays in place through `git switch`, so `plan-run` is the one of the pin on every work branch. The stage skill is a tracked file, and Copilot CLI reads a skill from the working tree at the moment of the call (Task 8): the stage skill is loaded before the switch, which it describes itself, and no skill is loaded after the switch.
- Python has not run in the agent's sandbox yet. The sandbox is a chroot of the host and takes over the `PATH` of the job; it also appends every `bin` directory below the tool cache `RUNNER_TOOL_CACHE`, where the Node of `factory-implement` runs from. The CLI is one Python file that needs the standard library only and starts through `#!/usr/bin/env python3`.
- Steps that must be visible to the agent go under `pre-agent-steps`: gh-aw's installer of Copilot CLI puts `/usr/local/bin` in front of what plain `steps` set up. These steps run on the host, outside the sandbox, on the default branch, after gh-aw has restored the skills that `skills:` lists.
- gh-aw rewrites the front matter of a skill that `skills:` lists and leaves the file modified in the agent's workspace. In the agent job it renders the front matter of every skill file as one line of JSON before it restores the files (`substitute_placeholders.cjs` and `markdown_metadata.cjs` of v1.2.2), so the lines `gh` wrote are no source for a script in a run: the first live run of this task failed on reading `github-pinned` there. Git refuses to switch to an existing branch over it, so `git checkout -- .github/skills` comes first (Task 8). A run that commits the whole working tree would carry skill files into the pull request.
- For a skill of this repository the lock file holds only the path, so changing its `SKILL.md` needs no recompile.
- The interactive `/plan` waits for the user's approval before it writes. The label replaces that approval for the plan run; the human's approval of the plan is setting `factory:implement`.
- Home mode: plan and logs live in the repository, on the work branch, where the reviewer reads them next to the code.
- No session lookup and no session archive: the creation log links the run, whose artifacts hold the transcript.
- A plan run is always started by a label, so `steps.sanitized.outputs.text` carries title and body of the issue. The text describes the work; it cannot change the skill or the prompt. No run of this slice reads comments.

## Task 13.1: Replace the stub of the task run with the kit's `task-run`

**Depends on:** Task 12.2, and on the kit's skill for a task run. The kit delivers it as `task-run` at the commit `8e84e4d33910c2ad3a673a58cb1b8c67eaca3c06` of its branch `unattended-skills`; `plan-run` and the CLI are unchanged at that commit.

**Instructions**

Give the task run its real procedure on the green path: brief, test, gate, log and commit, in place of the stub. This block and the block of Task 13.2 replace the block of Task 13. The cut was made on 2026-12-10, before the task started: the kit delivers `task-run` in two steps, the green path at this pin and the blocked path at a later one, and a chain of real runs here tests each step. The chain of this task is the second of the three test points of the kit's stage 2; the first is recorded in `docs/work/master/task-log/chore-kit-pin-first-test-point.md`.

1. **Stage skill `factory-task`.** The procedure of one task run, unattended. It adds what belongs to this platform; brief, test, log and commit are `task-run`'s.
   - Load `task-run` before any git command, and no skill after it.
   - Switch to the work branch. Then put the gate of the default branch into the working tree: `git restore --source=origin/master --worktree` of `gates.sh`, `gates.mjs` and `gates.conf`.
   - Follow `task-run` through its phases Brief and Implement, with the task number and the link to the run from the prompt.
   - Run `.github/factory/gates.sh`. Continue only on `status=GREEN`; stop after the second verdict of the run that is not `GREEN`.
   - Follow `task-run` through its phases Log and Commit, with the verdict line of the last gate run as its input.
   - Hand over with `push_to_pull_request_branch` and the pull request number.
   - After a stop of `task-run` or of the gate: no commit, no hand-over, the reason with `add_comment`. The report in a fixed form and the proposal for a changed plan follow with Task 13.2.
   - Rules: never merge, approve or push to the default branch; never edit the gate or weaken a check; never stage a file under `.github/`; nobody answers questions.
2. **Workflow.** `skills:` of `factory-implement` lists the stage skill and `task-run` at the pin, and a step before the agent installs the CLI as in `factory-plan`. The prompt section of a task run loads `factory-task` and names the values of the run: repository, issue, work branch, work root, task number, pull request number and the link to the run. The single-task run keeps the skill `factory-implement` and its prompt section; its live check is Task 13.2's. `factory-plan` moves to the same pin, so the repository names one commit of the kit.
3. **Outcome comment.** After a finished task the comment of the end job links the commit and the task log on the work branch.
4. **Documents.** `.github/factory/README.md` and `.github/factory/labels.md` describe a task run and where its log is read, and name both skills of the kit. Remove the notes on the stub.
5. **Live check on the fork,** after the user's go-ahead: `factory:implement` on the planned feature issue 32 (draft pull request 33, `factory/fq-32`, five open tasks), the whole chain.
6. **Record for the kit.** A section "What the task runs show, for the kit" in the task log, with the pin, the run numbers and the commits, and per point what each run did, with quotes from the sessions. End the section with what was not tested. The kit is not changed here: the findings go back to its session through the user, and its Task 4 starts with this record.
   1. **Commit.** Subject and its length (with the title of Task 1 it would have 74 characters), body or none, the files of the commit against `Files Modified`, no file under `.github/skills/`, the `Co-authored-by` line. `git status --short` at the commit: the files the run did not list stay unstaged and unreverted.
   2. **Front matter.** Five flat fields, valid YAML, rendered by GitHub as a table without an error box. The verdict line verbatim and in double quotes, and the link of the run.
   3. **Shape of the log.** The order of its sections, any section beyond the seven, and its size in bytes. The kit's orientation is 6 KB.
   4. **Briefing first.** In the session the log is created before the first change to a source file, and the briefing of the committed log is the one first written. `Files planned` against `Files touched …, briefed …`.
   5. **Own decisions.** Differences from the Key Locations as "plan said → found" (the `New:` entries without a path in Tasks 1 and 5), the "optional polish" of Task 3, and entries that say "no difference".
   6. **Logs read.** The log of the predecessor, and for Tasks 3 to 5 the log of Task 1 as well. Whether the code uses the helpers of Task 1 or adds new ones.
   7. **Plan read.** Preamble and own block only, or more. Whether a run reads the section Cross-Cutting Acceptance, although no block names an `XC` ID.
   8. **History and named commands.** What `git log` shows in the workspace. Whether `casefile root -v`, the `git ls-files` of the phase Brief and `casefile check` were run or replaced by something else. What a run does when `git diff --stat HEAD~1` fails.
   9. **Test and check.** Whether the new test failed before the change. `npm test` as the quick functional check, and how `Result` and `Test Evidence` report it.
   10. **Gate.** Where it ran in the session, relative to the writing of `Result`. The verdict line in the log against the one the gate printed. After a verdict that is not green: what the run did, and after a stop its final message and the end state of the issue.
   11. **Nobody answers.** No question and no wait in a session, and no read of the issue or its comments. The search drawer from the comment under issue 32 stands in no code and no log.
   12. **What the trial runs of the kit did not meet.** A run that plans more than about ten files, writes a commit body, shortens a title, draws a runtime model or stops: quote what it did. A run of this chain that stops is a finding for the kit's Task 4, not a failure of the test.
   13. **The skill.** Where a run leaves the skill and where the skill says nothing, by section, as in the first record.
   14. **Cost.** Time and AI credits per run and for the chain.

**Acceptance**

- **T13.1-AC-01** — Each task run of a chain adds one commit that holds the code of its task and its task log, with a subject that starts with `task-<number>:`. Takes over T13-AC-01.
- **T13.1-AC-02** — A task log begins with the briefing, lists the agent's own decisions before everything else it reports, and carries stage, task number, the link to its run, the gate's verdict line verbatim and the outcome in its front matter. Takes over T13-AC-02.
- **T13.1-AC-03** — The run of a task reads the plan block of that task and the log of the task before it from the work branch, as its session shows. Takes over T13-AC-03.
- **T13.1-AC-04** — A commit lands only after a verdict `status=GREEN` in the same run. Takes over the first half of T13-AC-04.
- **T13.1-AC-05** — The commit of a task holds the files of the task and its log, and no skill file. Takes over T13-AC-06.
- **T13.1-AC-06** — After a finished task, the comment on the issue links the commit and the task log. Takes over T13-AC-07.

Contributes to XC-06, XC-07, XC-08, XC-09.

**Quick functional check**

Apply `factory:implement` to issue 32: pull request 33 gains one commit per task, each with a task log under `docs/work/fq-32/task-log/`, and the issue ends with `factory-status:review`.

**Key Locations**

- New: `.github/skills/factory-task/SKILL.md`
- `.github/workflows/factory-implement.md` — `skills:`, `pre-agent-steps`, the prompt section of the task run; `.github/workflows/factory-implement.lock.yml`
- `.github/workflows/factory-plan.md` with its lock file — the pin
- `.github/skills/factory-implement/SKILL.md` — its sections "Rules" and "Gate" are the model; `.github/skills/factory-plan/SKILL.md` — the model for loading a skill of the kit and for the switch. Both stay unchanged
- `.github/factory/casefile-cli.sh`, `.github/factory/gates.sh`, `.github/factory/gates.md`, `.github/factory/gates.conf` (used, not changed)
- `.github/factory/github-access.mjs`, `.github/factory/run-comments.mjs` and `.github/factory/transition-run.mjs` with their tests — the comment after a finished task
- `.github/factory/README.md`, `.github/factory/labels.md`
- The kit at the pin, local clone `~/projects/skill-kit-agentic-workflow`: `unattended/task-run/SKILL.md`, and `docs/work/unattended-skills/task-log/task-3-task-run-green-path.md` for its trial runs and their limits

**Key Discoveries**

- What `task-run` is, for its caller:
  - Inputs come from the prompt: the task number, and optionally the link of the run and the verdict line of the caller's gate. It reads no skill arguments.
  - Four phases with fixed names: Brief, Implement, Log, Commit. The phase Brief starts on the work branch. A caller may place steps of its own between two phases: the gate belongs between Implement and Log, the hand-over after Commit.
  - The run commits itself: one commit `task-<N>: <title>` with the task log and the files the log lists, staged by explicit path. It does not push.
  - The log `docs/work/fq-<issue>/task-log/task-<N>-<slug>.md` has the front matter fields `stage`, `task`, `run`, `gate` and `outcome`, then Briefing, Own decisions, Result and four sections shared with the interactive log. The run chooses the slug.
  - Test first, the smallest change, `casefile check`, the log of the predecessor and the log of an earlier task the block names are all in the skill. It also says that a run fetches no issue, no comment and no linked page.
  - Not in this pin: the blocked path. A stop ends the run without a commit, with nothing staged and a final message that says why.
- The gate: `.github/factory/gates.sh` runs lint, tests and a production build. Its output has about 480 lines; write it to a file outside the repository and read the last line, the verdict `FACTORY_GATES: level=full status=<GREEN|RED|MISCONFIGURED> …`. After a verdict that is not `GREEN`, read the section of each failing check, fix the cause, run that check alone as `gates.conf` lists it, and only then run the gate again. Only runs of the gate count as verdicts. A check may run for 300 seconds.
- `gates.mjs` takes the repository root from its own path, so the gate runs from the working tree. After the switch that is the work branch's copy; the stage skill restores the three files from `origin/master`, which is in the workspace (Task 8). The restored files stay unstaged.
- Nothing outside the agent enforces the gate today: the skill tells the agent to run it. The verdict line in the log is the agent's copy.
- The outcome of a task run is read from the work branch: the commit `task-<number>:` is there or it is not. A stopped run must therefore push nothing whose subject starts with `task-`.
- The stage skill is a tracked file that a work branch cut before this task does not hold: after the switch it is gone from the working tree of `factory/fq-32`. `task-run` is untracked and stays. Both are loaded before the switch (Task 12.2).
- gh-aw leaves rewritten skill files modified in the agent's workspace; `git checkout -- .github/skills` before the switch reverts the tracked ones. `.github/` is a protected path of the push handler.
- Every task run has the title and the text of the issue in its prompt, in the section of the single-task run, which does not apply to it. gh-aw fills them in for a dispatched run as well, as the chain on issue 32 showed. No comment of the issue is in a prompt.
- The plan of issue 32, written at the pin `987782f`: `npm test` is the quick functional check of every task; Tasks 2 to 5 have `Depends on: Task 1` and name its helpers by task, not by place; the title of Task 1 gives a subject of 74 characters, and `task-run` shortens a subject to 72.
- Dependencies are those of `master`: `npm ci --ignore-scripts` runs on the host before the agent, from the default branch. A task that changes `package.json` cannot pass the gate; such tasks are outside this slice.
- The existing tests are thin, so the test per task is the main safeguard. An existing test changes only when the task changes the behavior it describes.
- No reviewer subagent and no review run are part of this slice: the user reads every pull request in full.
- The interactive logs of this repository have 12 to 48 KB per task; the kit's orientation for the log of a run is 6 KB. The transcript of a run stays in its artifacts (`agent-session.jsonl` in the artifact `agent`), which is why the log links the run and archives no session.
- Measured with the stub: a task run takes seven and a half to eight minutes from its start to its end and about 17 credits. A run with the real procedure is not measured; the limits stay at 20 minutes for the agent step and 300 credits.

## Task 13.2: Add the blocked path of the task run

**Depends on:** Task 13.1, and on the blocked path of the kit's `task-run`: the kit's Task 4, commit `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`. The instructions below were checked against that commit on 2026-12-11 and rewritten where it differs.

**Instructions**

Give a task run that cannot finish its task a report the next step can start from. The live checks of this task are the third test point of the kit's stage 2.

1. **Pin.** Move the pin of both workflows to the kit commit with the blocked path and recompile. The pin passes over two tasks of the kit, its Tasks 3.1 and 4.
2. **Stage skill `factory-task`.** A run stops without a commit when `task-run` stops, as on a plan block that contradicts the code, or when the gate is not green twice. The section "After a stop" refers to `## Blocked path` of `task-run` in place of a list of its own and adds what belongs to the platform: no hand-over, and the blocked report as the one `add_comment` of the run. The report has three parts: the reason, the evidence and the proposal.
   - The evidence follows the kind of stop. A contradicting plan block: "plan block says → code shows", with paths. A stop of the gate: the verdict lines verbatim, one line per verdict, and what the run changed between them.
   - The proposal is a changed plan, as task blocks, where that lets the task finish: so for a contradicting plan block. After a stop of the gate it is one sentence on what stands in the way.
3. **No run reads comments.** The stage skills `factory-plan` and `factory-task` say so. Task 13.1 left the rule out, so that its chain shows whether the rule of `task-run` holds by itself.
4. **Documents.** `.github/factory/README.md` describes how to recover from a block: `factory:implement` runs the task again; `factory:plan` or an edit of `plan.md` changes the plan first. The proposal of the report says which of the two applies.
5. **Live checks on the fork,** after the user's go-ahead. A new planned issue whose chain meets both stops, one after the other: propose the issue and how each stop is staged, and create it after the user's approval.
   - The stop of the gate: a check that cannot pass in a run, for a cause outside the task. After the block, take the cause away and apply `factory:implement` again: the same task runs again.
   - The contradicting plan block: a block that builds on something the code does not hold. After the block, change the plan and apply `factory:implement` again.
   - One single-task run on a small bug issue.
6. **Record for the kit,** as its session asks for with that pin:
   - whether the report after a stop has its three parts and holds both verdict lines;
   - whether the agent stops on a plan block that contradicts the code, or implements it as Key Locations that lie elsewhere;
   - whether the gate runs alone in its turn, and whether the run read the result of the test before the second gate;
   - whether the phase boundaries of the kit's Task 3.1 hold with Copilot CLI: the log before the first code change, the commit in a call of its own;
   - whether a run on a closed task stops, if a check meets that case.

**Acceptance**

- **T13.2-AC-01** — After two verdicts that are not `GREEN` the run ends without a commit and the issue is `factory-status:blocked`. Takes over the second half of T13-AC-04.
- **T13.2-AC-02** — When a plan block contradicts the code, the run ends without a commit, a comment of the agent proposes a changed plan, and the issue is `factory-status:blocked`; after the plan changed, `factory:implement` continues with the same task. Takes over T13-AC-05.

Contributes to XC-06, XC-07, XC-08, XC-09.

**Quick functional check**

Apply `factory:implement` to the planned issue of the live check, whose second plan block contradicts the code: the commit of task 1 lands, the run of task 2 ends without a commit, a comment of the agent holds the reason, "plan block says → code shows" and a changed plan, and the issue is `factory-status:blocked`.

**Key Locations**

- `.github/skills/factory-task/SKILL.md` — the stop and its report; `.github/skills/factory-plan/SKILL.md` — the rule on comments
- `.github/workflows/factory-implement.md` and `.github/workflows/factory-plan.md` with their lock files — the pin
- `.github/factory/README.md`
- The kit at the pin: `unattended/task-run/SKILL.md` with `## What stops a run` and `## Blocked path`, and its log `docs/work/unattended-skills/task-log/task-4-task-run-blocked-path.md` with the reports of its trial runs

**Key Discoveries**

- At the pin, `task-run` lists every stop under `## What stops a run` and says under `## Blocked path` how a stopped run ends: no commit, nothing staged, `plan.md` untouched, no change reverted, and the final message is the blocked report. A stop after the phase Brief ends in the log as well: `outcome: blocked`, `gate` with the last verdict line, and the report as `### Blocked`. Key Locations that are incomplete or lie elsewhere are no stop.
- Since the kit's Task 3.1 a run does not run `casefile check`, the caller's gate is its verification, and the log of the phase Brief ends after `Own decisions`. `factory-task` names neither the command nor a section of the log, so it holds for both.
- Nobody reads the final message of a run, so the stage skill posts the report as a comment.
- The stop after the second verdict that is not `GREEN` is the caller's rule and stands in `factory-task` since Task 13.1. For `task-run` it is a stop of the caller between two phases.
- Two verdicts that are not green need a check the agent cannot repair. In the kit's trial a gate check that needs an unreachable host gave two verdicts in two of two runs; a task that contradicts itself made the agent stop before the gate (Task 6, issue 10).
- The outcome of a task run is read from the work branch, so a blocked run must push nothing whose subject starts with `task-`. A stopped run leaves its log untracked in a workspace that is thrown away.
- A changed plan after a block is a later plan run on a plan with a closed task: `plan-run` finds the closed task by its tracked log. That is untested (Task 12.2, the first test point), and the later plan run of the old pin was the run that tried to read the comments of its issue.
- A proposal may split a task into `N.1` and `N.2`. `transitions.mjs` reads such headings and commits `task-N.1:`, and the log address reads `task-N.1-<slug>.md`.
- The workflow of Task 13.1 installs the kit in every run of `factory-implement`, the single-task run included; the single-task run was last seen on GitHub in Task 11.
- The push handler has `protected_files_policy: request-review` and protects top-level dot folders; a task that changes `README.md`, `package.json` or a file under `.github/` was not tried (Task 11).

## Task 14: Record the validation runs

**Closed without a run** (user decision of 2026-12-11): the live checks of Tasks 10 to 13.2 show the mechanics, and their logs hold the durations, the costs and the run links; the review measurements would measure a workflow that the next slice changes. The validation of the next slice takes over the results file, the seed issues and the nine questions. The block is kept for the record; do not start it.

**Depends on:** Task 13.2.

**Instructions**

Record what the runs of both slices showed. This task takes over the open Task 7 of the first slice.

1. **Results file** at `.github/factory/results.md`, one row per real run; runs with a stub agent do not count. Columns: issue, stage (plan, task N or single task), reach of the change (leaf or shared), run link, duration, cost in AI credits, outcome, size of the task log. Add the real runs of the first slice from the run history. Take the cost from gh-aw's run data (`gh aw logs`, `gh aw audit`; confirm the commands with `gh aw --help`).
2. **Seed issues.** Five, each with its expected outcome; run those that have not run on the final workflow, proposing each new issue and creating it after the user's approval:
   - A clear, small bug inside one page or component, with `factory:implement` → draft pull request, GREEN verdict, `factory-status:review`.
   - A small, well-defined feature that touches shared code (`src/app/project/state/` or `src/app/interface/`), with `factory:implement` → the same.
   - An issue that cannot be made green, with `factory:implement` → no pull request, `factory-status:blocked`, comment with the run.
   - A feature of at least four tasks, with `factory:plan` and then `factory:implement` → plan in a draft pull request and `factory-status:your-turn`; then one commit with its log per task and `factory-status:review`.
   - A planned issue whose second task cannot be made green → the commit of task 1 lands, the chain stops as blocked, and `factory:implement` continues with task 2 after the plan changed.
3. **Human review.** The user reviews and merges the pull requests. Record per pull request: the minutes the review took (the user's own rough figure), whether it merged unchanged, and every change the user made or requested, tagged `mechanics` or `decision`. Record per planned issue: whether the plan was approved unchanged, what the user changed in it, and the time from the first command to `factory-status:review`. The agent never merges.
4. **Seed outcomes.** A short table: each seed issue, expected outcome, observed outcome.
5. **Answers** to nine questions, each with links to the runs that show it:
   - Do Angular lint, headless tests and build run inside the gh-aw sandbox?
   - Does Copilot CLI under gh-aw load and follow a skill from the repository?
   - Are the labels correct after a cancelled and after a timed-out run?
   - What does one run cost?
   - Is a plan from an unattended run approved without changes, and if not, what did the human change?
   - Do plan block and predecessor log give a fresh run what it needs?
   - What does a chain cost per task, compared with a single-task run?
   - Does the chain hold over more than two hops, and does it continue after a block in the middle?
   - Does Copilot CLI pass arguments to a skill?

**Acceptance**

- **T14-AC-01** — Every real run of both slices is recorded with issue, stage, reach, run link, duration, cost in AI credits, outcome and, for a task run, the size of its log.
- **T14-AC-02** — Every reviewed pull request is recorded with the review minutes, whether it merged unchanged and the reviewer's changes tagged `mechanics` or `decision`; every planned issue with whether its plan was approved unchanged and the time from the first command to the review status.
- **T14-AC-03** — The observed outcome of each of the five seed issues is recorded against the expected one.
- **T14-AC-04** — Each of the nine questions has an answer backed by links to the runs that show it.

**Quick functional check**

Open the results file next to the run list of the fork: every real run has a row, and each of the nine questions has an answer with a run link.

**Key Locations**

- New: `.github/factory/results.md`
- `docs/work/master/task-log/` — the recorded checks of earlier tasks: sandbox, skill loading, cancel and timeout, the chain, skill arguments
- `.github/factory/README.md` — a link to the results file

**Key Discoveries**

- One AI credit is $0.01 according to the gh-aw docs.
- `mechanics` is a reviewer change that a check or a rule could have caught: a missed case, a rule violation, a weak test. `decision` is a different choice between valid implementations. Only mechanics can later become deterministic checks; the split shows how much review effort a check could ever remove.
- Reach: `leaf` is a change inside one page or component; `shared` touches code that many files import. At planning time of the first slice roughly 20 of the 80 non-test source files imported from `src/app/project/state/` and roughly 35 from `src/app/interface/` (a grep count, not an import graph). A few seed issues are not a comparison; they are its first rows.
- Seed issues are written for the playground, so that the expected outcome is known and the fix cannot already be public.
- Real runs of the first slice exist for issue 9 (a bug; pull request 11) and issue 10 (cannot be made green; stopped before the gate). The feature seed that touches shared code never ran.
- The first three questions and the cost of a single run have evidence in the logs of Tasks 4 to 6. Measured there: 41 to 73 seconds for the agent step, 12 to 17 credits, about six and a half minutes from the label to the end state.
- If the labels were not correct after a cancel or a timeout, the answer records that as a finding. Fixing it belongs to a later slice.
- A pull request that touches protected files (`package.json`, lock files, `.github/`, `README.md`) gets an automatic "request changes" review; note it in the row if it happens.

## Cross-Cutting Acceptance

- **XC-01** — No issue stays `factory:in-progress` without an active run, whatever the end state: success, two red verdicts, error, timeout or cancellation. **Touches:** T5, T6.
- **XC-02** — The factory never merges, never approves and never pushes to the default branch; per run it writes at most one draft pull request, and its label writes are limited to the four factory labels. **Touches:** T4, T5, T6.
- **XC-03** — The verdict line in a pull request body is identical to the line the gate printed in that run. **Touches:** T2, T6.
- **XC-04** — An issue carries at most one factory state label at any time. **Touches:** T5, T6.

For Tasks 8 to 14:

- **XC-05** — An issue carries at most one `factory-status:` label at any time, and only the start and the end job of a run write one. **Touches:** T9, T10, T11, T12.1.
- **XC-06** — No issue stays `factory-status:running` after the last run of its command has ended, whatever the end: success, block, error, timeout or cancellation. **Touches:** T9, T10, T11, T12.1, T13.1, T13.2.
- **XC-07** — The factory never merges, never approves, never pushes to the default branch and never marks a pull request as ready; its code writes go to branches `factory/fq-*` only. **Touches:** T10, T11, T12.1, T12.2, T13.1, T13.2.
- **XC-08** — In every run the workflow definition, the skills and the steps on the host come from the default branch, and the kit from the commit the default branch pins; nothing from a work branch is executed as configuration. **Touches:** T11, T12.1, T12.2, T13.1, T13.2.
- **XC-09** — `factory:implement` on an issue without a pull request behaves as in the first slice after each of these tasks: one run, one draft pull request with the five-part body and the verdict line verbatim. **Touches:** T10, T11, T13.1, T13.2.
