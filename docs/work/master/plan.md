# Plan: Playground first slice — one label, one run, one draft PR

Spec: docs/specs/playground-first-slice.md
Scope: branch `master`, work root `docs/work/master/`. No predecessor scope.

A maintainer applies the label `factory:implement` to an issue; one unattended GitHub Copilot CLI run, wrapped by GitHub Agentic Workflows (gh-aw) on hosted GitHub Actions runners, implements the change and opens a draft pull request; a human reviews and merges. The slice exists to get one real run working and to measure it.

Conventions for every task:

- **Target repository:** the fork `lutzleonhardt/jira-clone-angular`, default branch `master`. Never the upstream `trungvose/jira-clone-angular`: pass `--repo` explicitly to every `gh` call, because a fresh clone treats the upstream as default.
- **Locations:** factory files live in `.github/factory/`, the skill in `.github/skills/factory-implement/`, the workflow in `.github/workflows/factory-implement.md` plus its compiled `.lock.yml`.
- **Label vocabulary (exact names):** `factory:implement` is the command; `factory:in-progress`, `factory:awaiting-review` and `factory:blocked` are states. An issue carries at most one state label.
- **Live checks:** label-triggered workflows run only from the default branch, so checks against GitHub need the task's commits on `origin/master`. Pushing and every GitHub-side change need the user's go-ahead; `gh` may be unauthenticated inside the agent sandbox.
- **gh-aw facts** were researched on 2026-11-25 against the docs and schema of gh-aw v1.2.2. The compiler is the authority: where `gh aw compile --strict` disagrees, follow it and record the difference in the task log.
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

## Cross-Cutting Acceptance

- **XC-01** — No issue stays `factory:in-progress` without an active run, whatever the end state: success, two red verdicts, error, timeout or cancellation. **Touches:** T5, T6.
- **XC-02** — The factory never merges, never approves and never pushes to the default branch; per run it writes at most one draft pull request, and its label writes are limited to the four factory labels. **Touches:** T4, T5, T6.
- **XC-03** — The verdict line in a pull request body is identical to the line the gate printed in that run. **Touches:** T2, T6.
- **XC-04** — An issue carries at most one factory state label at any time. **Touches:** T5, T6.
