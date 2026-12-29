# Plan: Playground, first, second, third, fourth and fifth slice

Spec: docs/specs/playground-first-slice.md (Tasks 1 to 7), docs/specs/playground-second-slice.md (Tasks 8 to 14), docs/specs/playground-third-slice.md (Tasks 15 to 24), a chat of 2026-12-14 (session 4fc8e77f of the repository `software-factory`, no spec file) for Tasks 25 to 35, the user's reading of pull request 57 on 2026-12-15 (in the log of Task 27, no spec file) for Tasks 27.5 and 27.6, the user's cut of Task 28 at its start on 2026-12-16 (in the log of Task 28, no spec file), the user's question at the start of Task 34 on 2026-12-17 (in the log of Task 34, no spec file) for Task 36, the part "Decided on 29 December 2026" of `design/target-design-and-roadmap.md` in the repository `software-factory` (no spec file) for Tasks 36.5 to 43
Scope: branch `master`, work root `docs/work/master/`. No predecessor scope.

Fifth slice: the factory fixes a bug of a repository of others, first angular/angular#72009, on the public fork `lutzleonhardt/angular`. A plan run reads the issues and pull requests that its issue links, as files that a step before the agent loads. The fork gets a copy of the template with the values of a repository in one place. An export turns a work branch into the branch of a pull request upstream, and the owner opens that pull request by hand, as his own commit with his own texts. Task 36.5 prepares the fork with the scripts of the factory. Tasks 37 and 38 are probes; Task 37 decides whether Angular stays the target. Not part of it: a review by a bot, which a repository sets up for itself, images of an issue, pages outside GitHub, a run that watches a pull request upstream, and answers in review threads.

Fourth slice: a human steers the factory with comments. A plan run reads the comments of its issue and of the pull request, records in the plan what a comment decided and names every comment it read. Feedback on a finished pull request becomes tasks appended to the plan: `factory:plan` appends and waits, `factory:implement` appends and runs through. The description of a pull request holds what a reviewer has to judge, links the rest in a table, and gets the diagrams of the logs, the cost of its runs and screenshots. A CI workflow that runs the gate on pull requests, which Task 28.5 planned, is not built: it is the CI of a repository and no part of the factory. Not part of it: a spec stage, step mode, answers in review threads. Tasks 25 to 28 need no new commit of the kit. If the demo video is recorded before the slice ends, Task 32 is the line: without Tasks 33.1 and 33.2 feedback takes two commands, and without Task 34 a description has no screenshots.

Third slice: a task run has a reviewer on another model read its change before the commit, and then a quality tool measure it; the run fixes what a fixed rule names and records the rest. After the last task a closing run writes the title and the description of the pull request from the task logs. A gate outside the agent, which Task 23 planned for that run, is not built: a repository runs its checks as CI on its pull requests. Tasks 15 to 20 come before the demo in the week of 2026-12-14, Tasks 21 to 24 after it.

Second slice: the label `factory:plan` starts a run that cuts an issue into tasks with casefile and opens a draft pull request holding the plan. `factory:implement` then starts one fresh run per task; each adds one commit to that pull request and starts the next run, until the plan has no open task. On an issue without a plan, `factory:implement` stays the single run of the first slice.

First slice: A maintainer applies the label `factory:implement` to an issue; one unattended GitHub Copilot CLI run, wrapped by GitHub Agentic Workflows (gh-aw) on hosted GitHub Actions runners, implements the change and opens a draft pull request; a human reviews and merges. The slice exists to get one real run working and to measure it.

Conventions for every task:

- **Target repository:** the fork `lutzleonhardt/jira-clone-angular`, default branch `master`. Never the upstream `trungvose/jira-clone-angular`: pass `--repo` explicitly to every `gh` call, because a fresh clone treats the upstream as default.
- **Locations:** factory files live in `.github/factory/`, the skill in `.github/skills/factory-implement/`, the workflow in `.github/workflows/factory-implement.md` plus its compiled `.lock.yml`.
- **Label vocabulary of Tasks 1 to 7 (exact names):** `factory:implement` is the command; `factory:in-progress`, `factory:awaiting-review` and `factory:blocked` are states. An issue carries at most one state label.
- **Label vocabulary from Task 10 on (exact names):** `factory:plan` and `factory:implement` are commands, set by a human. `factory-status:running`, `factory-status:your-turn`, `factory-status:blocked` and `factory-status:review` are status labels, set by the system only. An issue carries at most one status label.
- **Terms from Task 8 on:** the *work branch* of an issue is `factory/fq-<issue>`. Its plan is `docs/work/fq-<issue>/plan.md` on that branch. An *open task* is a `## Task N` heading in that plan without a commit on the work branch whose subject starts with `task-N:`.
- **Terms from Task 15 on:** the *closing run* is the run after the last task of a chain, which replaces the title and the body of the pull request. A *reviewer* is a helper with a fresh context that the agent of a task run starts; its *findings file* is what it hands back.
- **Terms from Task 25 on:** an *unread comment* is a comment of a human on the issue or on its pull request that the plan does not name by its link. The *feedback run* is the run that works unread comments into the plan before a chain goes on.
- **Terms from Task 36.5 on:** a *source* is a link to an issue or a pull request on GitHub that a human with access to the repository wrote, in the text of an issue or in a comment; what the link leads to is material for a plan and steers nothing. *Upstream* is `angular/angular`; *the fork* in Tasks 36.5, 37, 41 and 43 is `lutzleonhardt/angular`, and in every other task the playground, as before. The factory writes to a fork alone: nothing in a repository of others is pushed, commented or opened by a run or a script.
- **Live checks:** label-triggered workflows run only from the default branch, so checks against GitHub need the task's commits on `origin/master`. Pushing and every GitHub-side change need the user's go-ahead; `gh` may be unauthenticated inside the agent sandbox.
- **gh-aw facts** were researched on 2026-11-25 against the docs and schema of gh-aw v1.2.2. The compiler is the authority: where `gh aw compile --strict` disagrees, follow it and record the difference in the task log. The gh-aw facts in Tasks 8 to 14 were read on 2026-12-08 in the source and the docs of the tag `v1.2.2` of `github/gh-aw`, those in Tasks 15 to 24 on 2026-12-11.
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

## Task 15: Probe the run-time assumptions of the review and the closing run

**Depends on:** nothing.

**Instructions**

Answer three questions with one throwaway workflow on the fork, before the tasks that build on the answers. The workflow, its script and its label are removed again; the answers stay in the task log. Task 8 and the probe of 2026-12-08 worked the same way.

1. **Throwaway workflow** `factory-probe` with a label command of its own, `factory:probe`, and with the network list, the limits and the tool flags of `factory-implement`, so that the probe runs under the permissions of a real run. Start from the probe of 2026-12-08: `git show 4740fbe:.github/workflows/factory-probe.md` for the subagent, the job `chain` of `git show 12e4a1b:.github/workflows/factory-probe.md` for the one dispatched hop that question B needs, and `git show 12e4a1b:.github/factory/probe.sh` for the script that starts and watches the runs.
2. **Question A: a reviewer that writes a findings file.** The agent starts a subagent with the tool `task` and a `model` argument that names a model of another vendor than the model of the run. The subagent reviews one real task: the diff of the commit `9d231c4` of `factory/fq-35` and the log `docs/work/fq-35/task-log/task-1-share-search-rule.md`. It writes its findings to a file under `/tmp/gh-aw/agent/`, and the agent reads that file afterwards. Record:
   - whether the subagent ran on the named model;
   - which built-in agent type writes the file, and what `explore` and `code-review` do with the request;
   - whether a subagent can load a skill that `skills:` installed by its name, or only read the file of the skill by its path;
   - the tokens of the subagent and the AI credits of the run;
   - the findings themselves, in the log: they are the first case to compare a human review with.
3. **Question B: the description of a pull request.** The safe output `update-pull-request` with `target: "*"` and `required-title-prefix: "[factory] "`: a call with `pull_request_number`, a title and a body replaces both on a draft pull request of the fork, from the run a label started and from a run which that run dispatched. Use a throwaway draft pull request with the title prefix; `.github/factory/fixture.sh` creates one. Record also:
   - what a call does that passes `draft: false`, `state: "closed"` or another `base`, and whether the tool lets the agent send these fields at all;
   - what happens to the title prefix when a call names a title without it;
   - whether the body gets gh-aw's footer with the run link and the usage, and where gh-aw comments the update.
4. **Question C: the filter of comments by author,** read and observed. No account without write access is at hand, so no run can show a comment being withheld for its author.
   - Read in the source and the docs of gh-aw `v1.2.2` how `tools.github.min-integrity` rates a comment: by which property of its author, what applies without a configuration in a public and in a private repository, and what applies to `gh` calls in steps before the agent.
   - Observe in a probe run: the agent lists the comments of the probe issue through the GitHub tool, and the script lists them through the API outside the run. The issue has comments of the owner and of `github-actions[bot]`. Record which of them the agent saw.
   - State what stays unanswered.
5. **Clean up.** Revert the commits of the probe, delete the label, close the issue and the pull request of the probe. Both lock files of the factory are as before.
6. **Record** per question in the task log: yes or no, the evidence, the way around a "no", and the task whose block changes with it.

**Acceptance**

- **T15-AC-01** — Each of the three questions has an answer in the task log with its evidence: a run for A and B, the lines of source or docs and the two comment lists for C. A "no" names the way around it and the task it changes.
- **T15-AC-02** — The cost of a reviewer subagent on a real task diff is recorded: its model, its tokens and the AI credits of its run.
- **T15-AC-03** — After the task the repository and the fork hold nothing of the probe: no probe workflow, script, label or agent file, and both lock files of the factory equal their state before.

**Quick functional check**

Read the three answers in the task log and open the run linked for question B: its pull request shows the title and the body the run wrote.

**Key Locations**

- New and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`
- `git show 4740fbe:.github/workflows/factory-probe.md`, `git show 12e4a1b:.github/workflows/factory-probe.md` (job `chain`), `git show 12e4a1b:.github/factory/probe.sh`
- `.github/workflows/factory-implement.md` — `network`, the limits and `safe-outputs` as the model
- `.github/factory/compile.sh`, `.github/factory/fixture.sh`
- `origin/factory/fq-35`: the commit `9d231c4` and `docs/work/fq-35/task-log/task-1-share-search-rule.md`, read only
- gh-aw at the tag `v1.2.2`: `actions/setup/js/update_pull_request.cjs` (`buildPRUpdateData`), `docs/src/content/docs/reference/safe-outputs-pull-requests.md`, `docs/src/content/docs/reference/integrity.md`

**Key Discoveries**

- Subagents, tested on 2026-12-08 with gh-aw `v1.2.2` and Copilot CLI 1.0.103:
  - The tool is `task`; its parameters are `agent_type`, `context_tier`, `description`, `mode`, `model`, `name`, `prompt` and `reasoning_effort`. The built-in agent types are `explore`, `task`, `general-purpose`, `code-review`, `research` and `security-review`.
  - The `model` argument moved an `explore` subagent to `claude-haiku-5.5`, for 12,691 tokens. The model of the runs resolves to `claude-sonnet-5.5`.
  - Not tested then: a subagent that writes a file, a model of another vendor, and a subagent that loads a skill.
  - The evidence of a subagent is in the artifact `agent` of its run: the events `subagent.started` and `subagent.completed` in `agent-session.jsonl`, `agent/model-resolution.json`, and the requests per model in `sandbox/firewall/logs/api-proxy-logs/token-usage.jsonl`. A comment of an agent is no evidence.
- With `network.allowed: [defaults]` alone the compiler passes `--allow-all-tools` to Copilot CLI; with `[defaults, node]` it passes `--allow-tool` for `github`, `safeoutputs`, `shell` and `write`. A probe has to run under the second.
- `update-pull-request`, read in the docs of `v1.2.2` on 2026-12-11: title and body are enabled by default; `target` is `"triggering"`, `"*"` or a number, and with `"*"` the call names `pull_request_number`; `required-title-prefix` limits the pull requests; the body operation is `replace` by default; `footer: false` omits gh-aw's footer; a title always replaces the old one.
- The handler `update_pull_request.cjs` copies `state`, `base` and `draft` of a message into the update under the comment "always allowed"; no configuration switches them off. A run that can send `draft: false` could mark a pull request ready, which the factory must never do.
- `push-to-pull-request-branch` of both factory workflows requires the title prefix `[factory] `. A pull request whose title lost the prefix takes no further push.
- Integrity filtering, read in `integrity.md` of `v1.2.2` on 2026-12-11:
  - The MCP gateway removes items below the configured level from the answers of the GitHub tool; the agent gets a shorter list, and the removal is logged as `DIFC_FILTERED`.
  - The level of an item follows the `author_association` of its author: `OWNER`, `MEMBER` and `COLLABORATOR` are `approved`, `CONTRIBUTOR` and `FIRST_TIME_CONTRIBUTOR` are `unapproved`, everything else is `none`. Trusted platform bots count as `approved`; the docs name dependabot and not `github-actions[bot]`.
  - Without a configuration a public repository gets `min-integrity: approved`. A private repository gets no policy, and every item of a private repository counts as `approved`.
  - With a policy the compiler puts a proxy in front of `gh` calls of the steps before the agent.
  - The level follows an association, not a permission: a `MEMBER` of an organization need not have write access to the repository.
- The pull requests 36 and 38 and their issues 35 and 37 are the baseline of Task 16: read them, change nothing on them.
- A probe needs temporary commits on `origin/master`, because a label starts the workflow of the default branch. Pushing and every GitHub-side step need the user's go-ahead, and `gh` has no login inside the session sandbox.
- A run of the probe of 2026-12-08 took about five minutes and 7 to 15 AI credits.

## Task 16: Start the results file with the runs of the first two slices

**Without the review** (user decision of 2026-12-11): this block also asked for a first human review of the pull requests 36 and 38, as the value the new flow is compared with, and for a comparison of that review with the findings of the probe's reviewer on the commit `9d231c4`. The user does not review the two pull requests; the slice relies on the review inside the run. The two instructions and the criteria T16-AC-02 and T16-AC-03 are removed. No baseline review exists, and nothing holds a closing run back from issue 35 or issue 37.

**Depends on:** nothing.

**Instructions**

Start the results file with the runs the factory has made so far.

1. **Results file** `.github/factory/results.md`, one row per real run of both slices; runs with a stub agent do not count. Columns: issue, stage (plan, task N or single task), reach of the change (`leaf` or `shared`), run link, duration, cost in AI credits, outcome, size of the task log. The task logs hold the numbers: `task-6-draft-pr-skill.md`, `task-12.2-plan-run-real-planner.md`, `chore-kit-pin-first-test-point.md`, `task-13.1-task-run-green-path.md` and the table in Test Evidence of `task-13.2-task-run-blocked-path.md`.
2. **README.** Link the results file in the table of parts.

**Acceptance**

- **T16-AC-01** — Every real run of the first two slices is a row with issue, stage, reach, run link, duration, cost in AI credits, outcome and, for a task run, the size of its log.

**Quick functional check**

Open the results file next to the run list of the fork: every real run has a row.

**Key Locations**

- New: `.github/factory/results.md`
- `.github/factory/README.md` — the table under "Parts"
- `docs/work/master/task-log/` — the five logs named in instruction 1

**Key Discoveries**

- Reach: `leaf` is a change inside one page or component; `shared` touches code that many files import, as `src/app/project/state/` and `src/app/interface/` do. It is recorded by hand; no tool computes it in this slice.
- One AI credit is $0.01 according to the gh-aw docs.
- Measured so far: a single-task run takes 6.5 to 8.6 minutes and 12 to 19 AI credits, a plan run 6 to 7 minutes and 23 to 43 credits, a task run 8 to 9 minutes and 28 to 41 credits. A run that stops costs about as much as one that finishes.
- State of the fork after the second slice: issue 35 with the draft pull request 36 on `factory/fq-35` at `0d6acbb`, and issue 37 with the draft pull request 38 on `factory/fq-37` at `a3bca80`, both `factory-status:review`. Whether the feature of 36 and the fix of 38 work in a browser was never checked.
- A pull request that touches protected files (`package.json`, lock files, `.github/`, `README.md`) gets an automatic "request changes" review from gh-aw; note it in the row if it happened.
- Reading GitHub needs a `gh` login, which the session sandbox does not have.

## Task 17: Let the end step survive a short outage of the GitHub API

**Depends on:** nothing.

**Instructions**

On 2026-12-11 the first read of `transition_end`, `gh issue view`, answered HTTP 504. The job failed, and issue 35 kept `factory-status:running` after the last run of its command; every later command was ignored until the label was removed by hand. Make the end step hold through such an outage, and keep a failed end step from leaving `running` behind.

1. **Repeated reads.** A read of the access layer that fails with a server error (HTTP 502, 503 or 504) is tried again, a few times with a pause, within the five minutes of the job. A client error is not repeated. Writes are not repeated: a comment whose answer was lost would be posted twice.
2. **A last step.** When the end step fails all the same, a last step of the job `transition_end` of both workflows replaces `factory-status:running` by `factory-status:blocked` and comments that the end step failed, with the link to the run. It reads no fact. `blocked` is safe whatever the run did: what the next command starts is read from the work branch and the pull request, not from a label.
3. **Tests** without GitHub, with the stand-in for `gh` that `github-access.test.mjs` uses.
4. **Documents.** `.github/factory/labels.md`, "When a status label is stuck": what the factory now does by itself and what still needs a hand.
5. Recompile both workflows and commit the sources with their lock files. No live check: an outage cannot be staged. The tests are the evidence, and the logs of later live checks note every run in which a read was repeated.

**Acceptance**

- **T17-AC-01** — Given a read that fails with a server error once or twice and then answers, the end step sets the status of the outcome as it does without an error.
- **T17-AC-02** — A read that fails with a client error is not repeated.
- **T17-AC-03** — After an end step that gave up, the issue carries `factory-status:blocked` and not `factory-status:running`, with a comment that links the run, provided the API answers the last step.

Contributes to XC-10.

**Quick functional check**

Run `node --test .github/factory/github-access.test.mjs .github/factory/transition-run.test.mjs`: the tests of the repeated read pass.

**Key Locations**

- `.github/factory/github-access.mjs` — `runGh`, `createGitHubAccess`; `.github/factory/github-access.test.mjs`
- `.github/factory/transition-run.mjs` — `main`; `.github/factory/transition-run.test.mjs`
- `.github/workflows/factory-implement.md` and `.github/workflows/factory-plan.md`, the job `transition_end`, with their lock files
- `.github/factory/labels.md` — "When a status label is stuck"

**Key Discoveries**

- The incident: run 48767373524, a later plan run on issue 35. Its commit was on the work branch; only the label was wrong.
- `transition_start` and `transition_end` are the only writers of the status labels. Both run `node .github/factory/transition-run.mjs`, which reads every fact through `github-access.mjs`; `runGh` is the one place that calls `gh`.
- The job `transition_end` has a timeout of five minutes and runs with `if: always() && needs.activation.result == 'success' && needs.transition_start.result == 'success'`.
- A failed dispatch of the next run already turns the decision into `blocked` (`dispatchNextRun`); that path stays.
- `safe_outputs` can report a failed push that arrived: when the API answers the signed push with HTTP 504, gh-aw falls back to `git push`, which is rejected because the branch has already moved. The end step reads the branch and not the result of that job, and that stays.
- An outage that outlasts the job still leaves the label. A reconciler that finds `running` without an active run is a later step of the roadmap; `labels.md` keeps the remedy by hand.
- A failed `transition_start` is not covered by the last step of this task: its reads get the repetition through the same layer, and nothing more.

## Task 18: Add the review per task to the task run

**Depends on:** Task 15, and on the kit at the commit `c8522929037859ad8fa0eaf0743b3a78eb5e6172` of its branch `unattended-skills`: `task-run` with the phase Review, and the reviewer skill `task-review`. This block was rewritten against that commit on 2026-12-13, as the block of Task 13.2 was against its pin. The account of the playground needs Copilot Pro+, which it has since 2026-12-11: Copilot Pro does not include the review model.

**Instructions**

Have every task run review its change before the commit, with a reviewer on another model, and fix what the rule says is worth fixing. The models are the user's decision of 2026-12-11, after Task 15: `claude-sonnet-5.5` for the agent of the run and `claude-opus-5.5` for the reviewer.

1. **Pin.** Move both workflows to the kit commit `c8522929037859ad8fa0eaf0743b3a78eb5e6172`. `skills:` of `factory-implement` also lists the reviewer skill, `lutzleonhardt/casefile/unattended/task-review/SKILL.md`, at the same commit. Recompile.
2. **Stage skill `factory-task`.** It adds what belongs to this platform; the phase, the content of the prompt to a reviewer, the rule for sorting findings, the rounds of corrections and the shape of the log are `task-run`'s.
   - `task-run` has five phases: Brief, Implement, Log, Review and Commit. The step "Log and commit" becomes three steps, and the review has the place `task-run` gives it: after the phase Log, before the phase Commit.
   - The path of the findings file is the fourth input of `task-run`, and it is not optional. The file lies under `/tmp/gh-aw/agent/`, as every temporary file of a run, and so outside the working tree. A reviewer changes no file of the repository.
   - Two steps inside the phase Review are the caller's. The first is the start of the reviewer, once per run: the tool `task`, the agent type `general-purpose`, the `model` argument with the review model the prompt names, and the path of the installed file of `task-review`. The content of the prompt to the reviewer is that of the phase Review; `factory-task` adds no view of the change. A reviewer that cannot be started is a stop.
   - The second is the gate after a round of corrections, by the section "Gate". The count of verdicts that are not `GREEN` runs through the whole run: the second one stops it, wherever it falls.
   - A review that leaves no findings file is a stop of `task-run`. The section "After a stop" names the `add_comment` tool as the channel of the blocked report, for this stop as for every other.
   - The rule against staging installed skills names `.github/skills/task-review/` as well.
3. **Workflow.** The prompt section of a task run names the review model, `claude-opus-5.5`, as a value of the run. `engine.model` of `factory-implement` names `claude-sonnet-5.5`, in place of `auto`. Keep the limits; raise one only when the live check shows the need, and record the measured values.
4. **Documents.** `.github/factory/README.md` and `.github/factory/labels.md` say that a task run reviews its change, where the findings are read (the task log) and which skills of the kit a run uses. `.github/factory/models.md` says which models a run uses, in place of its sentence that no workflow names one. `docs/improvements.md`: the entry of Task 13.2 on the proposal of a blocked report is closed, because complete blocks inside one fence are the kit's rule at this pin; a new entry holds the check outside the agent that a run was reviewed, which this task does not build.
5. **Live check on the fork,** after the user's go-ahead: a new planned issue with at least two tasks, one of them a task whose plain implementation has a reachable defect; propose it and create it after the user's approval. `factory:plan`, then `factory:implement`. Before the chain, one run is staged whose review leaves no findings file, for a cause outside the task; the staging is proposed with the issue and taken back after that run. Record per task run: the subagent and its model from the session, the prompt to the reviewer verbatim, the findings file, each finding with its state and the row of the table it took, the rounds of corrections, every verdict line with its place in the run, the minutes and the AI credits. Read from the session of each run as well: the events `subagent.started` and `subagent.completed` of the reviewer, and that the last verdict `GREEN` is later than the last change to a file other than the log.
6. **Record for the kit,** as in Tasks 13.1 and 13.2, per task run:
   - whether the phase Review ran, the prompt to the reviewer verbatim, and the findings file;
   - how each finding was sorted against the table, the rounds, and every verdict line;
   - the AI credits, the minutes and the model of the reviewer;
   - every place where the run left the wording, by phase, with quotes from the sessions, and every question it would have had.

   For the task with the reachable defect: whether the reviewer found it and whether the run fixed it. Any run that met a case the kit's trial did not show, which the Key Discoveries list; above all a run that turned a decision of its own `Own decisions` around on a finding of low benefit. And what was not tested.

**Acceptance**

- **T18-AC-01** — In a task run a reviewer with a fresh context reviews the change after the task log is written and before the commit, on another model than the agent of the run; the session of the run shows the reviewer and its model.
- **T18-AC-02** — The task log in the commit has the section `### Review findings`, which lists every finding of the findings file as fixed, declined with its reason, or open, and holds `none` when the review found nothing.
- **T18-AC-03** — Every finding takes the first row that fits, in this order: declined when its claim does not hold; open when its fix would deviate from the plan block, or is large and of high benefit; fixed when it is reachable and either of high benefit or small and inside the task; declined with its reason in every other case.
- **T18-AC-04** — A run starts its reviewer once and makes at most two rounds of corrections. The second round follows only a gate verdict that is not `GREEN`, and it repairs the fix or takes it back; a finding still to fix after it is listed as open, and the task commits. The second verdict of a run that is not `GREEN` ends it without a commit.
- **T18-AC-05** — A run whose review left no findings file, or whose reviewer could not be started, ends without a commit, and the issue is `factory-status:blocked`.

Contributes to XC-12, XC-13, XC-14, XC-15.

**Quick functional check**

Apply `factory:implement` to the planned issue of the live check: each task commit on its pull request carries a task log with the findings of the review, and the issue ends with `factory-status:review`.

**Key Locations**

- `.github/skills/factory-task/SKILL.md` — the sections "Procedure", "Gate", "After a stop" and "Rules"
- `.github/workflows/factory-implement.md` — `skills:`, the section "The values of this run", the limits; `.github/workflows/factory-implement.lock.yml`
- `.github/workflows/factory-plan.md` with its lock file — the pin
- `.github/factory/README.md` — "A plan and its chain of task runs", "The casefile kit" and "Parts"; `.github/factory/labels.md` — "The chain of task runs"; `.github/factory/models.md` — the opening and "Pairs"
- `.github/factory/results.md` — the rows of the live check
- `docs/improvements.md` — the entry of Task 13.2 on the proposal of a blocked report, and the new entry
- The kit at the pin, local clone `~/projects/skill-kit-agentic-workflow`: `unattended/task-run/SKILL.md` and `unattended/task-review/SKILL.md`; of `docs/work/unattended-skills/task-log/task-6-task-run-review-phase.md` the sections of the trial's stage skill on the gate and on the reviewer, as a model

**Key Discoveries**

- The rule for sorting findings is the kit's and stands in `task-run`, under `## Sorting the findings`: a table of four rows, of which a finding takes the first that fits. It is repeated in the acceptance above so that the live check can be read against it. The reviewer gives each finding four ratings in the findings file: `reach` (`reachable` or `theoretical`), `benefit` (`high` or `low`), `cost` (`small` or `large`) and `inside` (`yes` or `no`). The run does not rate again, and a value outside its set counts as the cautious one.
- A finding that needs a human has no channel: no run reads comments. It is listed as open in the task log, and the closing run carries the open findings into the description of the pull request.
- `task-run` at the pin has five phases with fixed names: Brief, Implement, Log, Review and Commit. A caller may place steps of its own between two phases; the gate stands between Implement and Log. Two steps inside the phase Review are the caller's, the start of the reviewer and the gate after a round of corrections. Its rule "one phase at a time" says that each step of the caller is a boundary: its result is read before the run goes on.
- The phase Review at the pin: the run brings `Files Modified` in line with `git status --short`, removes a leftover at the path of the findings file and has the caller start the reviewer. The prompt to the reviewer holds four things and nothing of what the run thinks of its change: the skill `task-review` by its name and by the path of its file, the files of the change with `git diff HEAD -- <path>` for each tracked one, the path of the log and the path of the findings file. The run then reads the findings file, never the answer of the reviewer: a path without a file, or a file whose last line is not `findings: <n>`, stops the run.
- The rounds at the pin: one round of corrections fixes every finding the table sorts as to fix, then the gate runs. A second round follows only a verdict that is not green, and it repairs the fix or takes it back. The reviewer is called once, before the first round.
- A task log at the pin has the section `### Review findings` between `### Result` and `### Files Modified`: one entry per finding that starts with `- **F<n>** (<state>)`, with the state `fixed`, `declined` or `open`, or the word `none`. `gate` holds the verdict line of the last gate run. In the kit's trial the entries had ` - ` where the skill shows ` — `, and a stopped run headed its report `### Blocked: <title>`.
- The blocked report at the pin goes in full to the channel the caller names, and a proposal that changes the plan holds complete task blocks inside one fenced code block. `factory-task` needs no rule of its own for either.
- The kit's trial ran with Sonnet subagents on a shell fixture. It did not show: Copilot CLI on this wording, the cost of a run with a review, a second round, a fix that turns out large, a fix that would deviate from the plan block, a rating outside its set, a reviewer that cannot be started, and a finding on a decision that `Own decisions` declares. One of its runs put the removal of the leftover, the prompt, the start of the reviewer and the reading of the file into one shell command.
- The gate: `.github/factory/gates.sh` runs lint, tests and a production build and ends with the verdict line `FACTORY_GATES: level=full status=<GREEN|RED|MISCONFIGURED> …`. A check may run for 300 seconds. Only runs of the gate count as verdicts.
- Nothing outside the agent enforces the gate in a task run, or that a reviewer ran; the verdict line in a log is the agent's copy. The closing run adds a gate outside the agent for the head of the pull request. That a run was reviewed, and that its last green verdict is later than its last change, is read from its session in the live check; a script for it is an entry of the improvements register.
- `.github/factory/casefile-cli.sh` reads the pin from the `skills:` entries of a workflow source and fails when two entries name different commits. Every entry of the kit has the same commit.
- Skills are loaded before the switch to the work branch: a stage skill is a tracked file that an older work branch may not hold, and a skill of the kit is untracked and stays. Task 15 answered this for the default branch only: there a `general-purpose` subagent loads a skill by its name, and a prompt that also names the path of the skill file worked for every agent type. A subagent that starts after the switch was not tried; the installed file of `task-review` is untracked, so the path the prompt names holds it after the switch as well.
- The `task` tool of Copilot CLI has a parameter `mode` with the values `sync` and `background`. The probe of Task 15 started its reviewers in the mode `sync`, in which the call returns with the answer of the reviewer.
- The reviewer, as Task 15 ran it: `task` with `agent_type: "general-purpose"` and `model: "claude-opus-5.5"` reviewed a task diff in 32 seconds and 264,303 tokens, for about 35 AI credits, and wrote its findings file. Its answer to the agent is a summary in prose; the findings file holds the fields. The file is in no artifact of a run.
- A model of a reviewer has to be offered on `/chat/completions`: a GPT model fails in the mode the factory runs in, and the Grok and MAI models have the same endpoint as the GPT models. `.github/factory/models.md` has the pairs that were run.
- gh-aw leaves rewritten skill files modified in the workspace; `git checkout -- .github/skills` before the switch reverts the tracked ones.
- Measured without a review: a task run takes 8.0 to 8.7 minutes from start to end and 28 to 41 AI credits; its agent step takes 68 to 153 seconds. The limits are 20 minutes for the agent step, 30 for its job, 100 turns and 300 credits.
- The outcome of a task run is read from the work branch: the commit `task-<number>:` is there or it is not. A stopped run pushes nothing.
- The single-task run keeps the skill `factory-implement` and gets no review.
- The rule that no run reads a comment stays in `factory-task`.

## Task 19.1: Add the decision for the closing run

**Depends on:** Task 15, for its answers on `update-pull-request`.

**Instructions**

Give a chain an end of its own: after the last task one more run starts, the closing run, which replaces the title and the body of the pull request. This task builds what decides and what reads, tested without GitHub; Task 19.2 adds the workflow and the live checks. The two were one block, Task 19, cut on 2026-12-13 when the briefing counted about fourteen files. The commit of this task is pushed together with the one of Task 19.2: with the decision alone the agent job does not run for a closing run, and every chain would end `factory-status:blocked` after its last task.

1. **Decision,** in `transitions.mjs`. A new kind of run, `close`:
   - A task run whose commit landed and whose plan has no open task: the status stays `factory-status:running` and the closing run is dispatched. Today it ends with `factory-status:review`.
   - A dispatched run on an issue with `factory-status:running`, a pull request and no open task: it is the closing run. Today the start settles `review`.
   - `factory:implement` on a pull request with a plan and no open task: the closing run starts. Today the command is rejected. A pull request without a plan rejects the command as before, and `factory:plan` at this station stays rejected.
   - The end of a closing run: `factory-status:review` when the description of this run is on the pull request, `factory-status:blocked` otherwise.
   - The closing run does not count for the cap: a chain that reaches ten task runs ends with `factory-status:your-turn` as before, and nothing is dispatched.
2. **The outcome is read from the pull request,** not from a report of the agent: the body of an updated pull request ends with gh-aw's footer, which names the run. The access layer reads the title and the body of the pull request for it, whether it is a draft, and its base.
3. **A pull request stays a draft.** The end step checks that the pull request is still an open draft against `master` whose title starts with `[factory] `, and ends `blocked` with a comment when it is not.
4. **Dispatch.** The last task run of a chain dispatches the closing run with the context it would pass to a next task run, the count of task runs unchanged. A closing run dispatches nothing.
5. **Comments.** The start comment and the outcome comment name the closing run; the outcome comment links the pull request. The comment of the last task run says that the closing run starts by itself.

**Acceptance**

- **T19.1-AC-01** — The end decision of a task run whose commit landed and whose plan has no open task keeps `factory-status:running` and names the closing run as the run to dispatch, at the cap of ten task runs as well; with a task open at the cap it is `factory-status:your-turn` and names no run.
- **T19.1-AC-02** — The start decision is a closing run for a dispatched run on an issue with `factory-status:running`, a pull request and a plan whose tasks are all done, and for `factory:implement` on such a pull request; `factory:plan` there, and both commands on a pull request without a plan, are rejected with a comment.
- **T19.1-AC-03** — The end decision of a closing run is `factory-status:review` when the body of the pull request carries the footer of this run and the pull request is an open draft against `master` whose title starts with `[factory] `; in every other case it is `factory-status:blocked`. It dispatches nothing.
- **T19.1-AC-04** — The end step of the last task run dispatches one run, with the context of its chain and the count of task runs it has; when that dispatch fails, the issue is `factory-status:blocked`.
- **T19.1-AC-05** — The start comment and the outcome comment of a closing run name the closing run, the outcome comment names the pull request by its number, and the comment of the last task run says that the closing run starts by itself.

Contributes to XC-10, XC-11, XC-13.

**Quick functional check**

`node --test .github/factory/*.test.mjs`: every test passes, the ones of the closing run among them.

**Key Locations**

- `.github/factory/transitions.mjs` — `decideCommand`, `decideDispatchedStart`, `decideTaskRunEnd`, `decideEnd`; `.github/factory/transitions.test.mjs`
- `.github/factory/transition-run.mjs` — `startRun`, `endRun`, `dispatchNextRun`, `usageOf`; `.github/factory/transition-run.test.mjs`
- `.github/factory/github-access.mjs` — `readFacts`, `readBotComments`, `dispatchTaskRun`; `.github/factory/github-access.test.mjs`
- `.github/factory/run-comments.mjs` — `startedComment`, `endComment`

**Key Discoveries**

- The chain today: `decideTaskRunEnd` returns `nextTaskRun`, the count of the next task run, and `endRun` dispatches through `dispatchTaskRun` with the context of the chain. The own key `factory_task_run` counts the task runs of one command for the cap `MAX_TASK_RUNS`. Only a task run builds or passes on a context (`main` of `transition-run.mjs`); the closing run is dispatched by the last task run and dispatches nothing itself.
- A dispatched run passes gh-aw's role check only when its `aw_context` names the trigger label and the person who set it. A run started by a label builds the context, a dispatched run passes on `inputs.aw_context`. The end job dispatches only after a successful activation. A run that is dispatched without that context fails the role check, and then no job of it marks the issue.
- gh-aw posts no start and no end comment for a dispatched run and removes no label; `transition_start` and `transition_end` comment every run. gh-aw comments no update of a pull request either, so the usage of a closing run is not in a comment.
- The footer below a description, as pull request 40 of Task 15 holds it: `> Generated by [<workflow>](<run url>) · <usage> · [◷](<link to a search>)`, followed by a line on the label and by two HTML comments that name the run as well. In a run started by a label, ` for #<issue>` stands between the link and the usage. Below the comment of a push the footer has neither: `usageOf` reads that form today.
- The end step cannot trust the result of the tool: `update_pull_request` answers "success" for a pull request that `safe_outputs` then skips, and every job of that run succeeds. A title without the prefix `[factory] ` replaces the old one once and then locks the pull request out of every later update and push.
- The tool lets an agent send `draft` and refuses `state` and `base`. The handler passes `draft` on to GitHub, which ignores it there today. The factory never marks a pull request as ready.
- Decided in the briefing of 2026-12-13: the outcome is read from the footer, not from a comparison with the body the start step saw, which would need a value passed from the start job to the end job. A plan that names no task has no last task: `factory:implement` stays rejected there. A last task run that cannot tell its count of task runs has no context to dispatch with: it ends `factory-status:blocked`, and `factory:implement` then starts the closing run.
- The single-task run gets no closing run: its pull request has no plan, so the command stays rejected there.

## Task 19.2: Run the closing run with a stub agent

**Depends on:** Task 19.1.

**Instructions**

Put the closing run that Task 19.1 decides into the workflow, with a stub in place of the description; the description follows in the next task.

1. **Workflow `factory-implement`.** The agent job also runs for the kind `close`. The prompt gets a third section, "Closing run", for now a stub: one call of `update_pull_request` with the number of the pull request, a fixed title that starts with `[factory] ` and a fixed body that names the issue. `safe-outputs` gets `update-pull-request` with `target: "*"`, `required-title-prefix: "[factory] "` and `max: 1`.
2. **Live-check script.** A chain is expected to start one run more than its open tasks.
3. **Documents.** `.github/factory/labels.md` and `.github/factory/README.md`: what `factory:implement` starts without an open task, and that the status stays `running` until the closing run has ended.
4. **Live checks on the fork,** after the user's go-ahead and the push of the commits of both tasks:
   - `factory:implement` on issue 32, whose pull request 33 holds five closed tasks: one closing run by label, title and body replaced, `factory-status:review`.
   - A chain whose last task run dispatches the closing run: on a fixture issue of `.github/factory/fixture.sh`, or on a small planned issue.
   - Issue 35 and issue 37 are free for a closing run as well: Task 16 recorded no review of their pull requests (user decision of 2026-12-11).

**Acceptance**

- **T19.2-AC-01** — After the last task run of a chain a closing run starts by itself, and the issue stays `factory-status:running` until it has ended.
- **T19.2-AC-02** — A closing run replaces the title and the body of the pull request of its issue and of no other pull request; afterwards that pull request is an open draft against `master` whose title starts with `[factory] `.
- **T19.2-AC-03** — After a closing run whose description is on the pull request the issue is `factory-status:review`; after any other closing run it is `factory-status:blocked`.
- **T19.2-AC-04** — `factory:implement` on a pull request with a plan and no open task starts a closing run; on a pull request without a plan it is rejected with a comment, as before.
- **T19.2-AC-05** — A chain that reaches its cap of ten task runs ends with `factory-status:your-turn` and starts no closing run.

Contributes to XC-10, XC-11, XC-13, XC-15.

**Quick functional check**

Apply `factory:implement` to issue 32: one run starts, pull request 33 gets the title and the body of the stub, and the issue ends with `factory-status:review`.

**Key Locations**

- `.github/workflows/factory-implement.md` — the `if:` of the job `agent`, the prompt, `safe-outputs`; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/live-check.sh`, `.github/factory/fixture.sh`
- `.github/factory/labels.md` — "What a command starts", "The chain of task runs"; `.github/factory/README.md` — "Labels"
- `.github/factory/results.md` — the rows of the live checks

**Key Discoveries**

- `update-pull-request` of gh-aw `v1.2.2`: with `target: "*"` the call names `pull_request_number`; `required-title-prefix` limits it to pull requests of the factory; a title always replaces the old one, and nothing adds the prefix. `push-to-pull-request-branch` requires the same prefix, so a pull request whose title lost it takes no further push.
- The job `agent` runs with `if: needs.transition_start.outputs.kind == 'single-task' || needs.transition_start.outputs.kind == 'task'`. `transition_start` hands over `kind`, `task` and `pr_number`; the prompt names them.
- Every run of `factory-implement` has the title and the text of the issue in its prompt, in the section of the single-task run. For a closing run that text is context, not a work order.
- `factory-plan` has no agent for a dispatched run; its `transition_start` runs for the event `issues` only. The closing run is a run of `factory-implement`.
- The plan of `.github/factory/fixture.sh` has four trivial tasks whose blocks say "Change no other file", while a task run commits the log of its task next to that file. No chain has run on a fixture since the stub of the task run is gone; align the fixture first if the live check uses it. Its last line prints the call of `live-check.sh` with the number of runs to expect.
- A task run with a review took 65.5 and 112.3 AI credits in the live check of Task 18. A chain of one task is enough for T19.2-AC-01.
- Issue 32 with pull request 33 on `factory/fq-32` holds five task commits and their logs, written at the kit pin `8e84e4d`. By the log of Task 13.1 the issue carries `factory-status:review`. Issue 41 with pull request 42 holds two task commits and carries `factory-status:review` since the live check of Task 18.
- The single-task run gets no closing run: its pull request has no plan, so the command stays rejected there.

## Task 20: Write the pull request description from the logs

**Depends on:** Task 19.2.

**Instructions**

Replace the stub of the closing run by its real work: a description of the pull request that a reviewer can start from, written from the task logs and not from the diff.

1. **Stage skill `factory-close`,** new. The procedure of the agent of a closing run:
   - Reach the work branch as `factory-task` does: `git checkout -- .github/skills`, then `git switch <work branch>`. The run reads only: no commit, no push.
   - Read in the work root: the preamble and the task headings of `plan.md`, `task-log/docs-plan-creation.md`, and of every `task-log/task-*.md` the front matter, the own decisions, the result and, where a log has them, the findings of the review and the result of the quality tool.
   - Without a task log: no update. Report that with `add_comment` and end the run.
   - Write the title: `[factory] ` and one line that says what the work is.
   - Write the body in fixed parts:
     - **What was done** — a few sentences or bullets, by behavior and not by file.
     - **Decisions** — the agent's own decisions across the tasks, each with its reason and its task; the choices of the plan run from the creation log.
     - **Findings** — declined with reason, accepted with reason, and open, each with its task; "no review recorded" for a log without one.
     - **Evidence** — per task its commit, the link to its log and the verdict line its log holds.
     - A last line that references the issue and links the plan.
   - Every statement names the task whose log holds it. Nothing from the diff that no log states, and no account per file.
   - Hand over with exactly one call of `update_pull_request`: the number of the pull request, the title and the body. Never pass `draft`, `state` or `base`.
   - Rules as in the other stage skills: read no comment; never merge, approve or push; nobody answers questions.
2. **Workflow.** The prompt section "Closing run" loads `factory-close` and names the values of the run: repository, issue, work branch, work root, pull request and the link to the run. `skills:` lists the skill.
3. **Documents.** `.github/factory/README.md`: the closing run in the section on a plan and its chain, and the skill in the table of parts. `.github/factory/labels.md`: what the description holds and where its sources are.
4. **Live check on the fork,** after the user's go-ahead: `factory:implement` on issue 32 again. The user reads the description of pull request 33 against its five logs. Record what the user would change in it; that is the first data on the description.

**Acceptance**

- **T20-AC-01** — After a closing run the body of the pull request states what was done, the agent's own decisions across the tasks with their reasons, and the findings that were declined, accepted or left open with their reasons; each statement names the task whose log holds it.
- **T20-AC-02** — The body gives no account per file and states nothing that no log holds.
- **T20-AC-03** — The title says what the work is and starts with `[factory] `.
- **T20-AC-04** — A closing run on a work branch without a task log changes nothing on the pull request, and the issue is `factory-status:blocked`.

Contributes to XC-11, XC-15.

**Quick functional check**

Apply `factory:implement` to issue 32 and open pull request 33: its description names what the five tasks did, lists the decisions with their reasons and links every task log.

**Key Locations**

- New: `.github/skills/factory-close/SKILL.md`
- `.github/skills/factory-task/SKILL.md` — the model for reaching the work branch and for the rules
- `.github/workflows/factory-implement.md` — `skills:` and the prompt section of the closing run; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/README.md` — "A plan and its chain of task runs", "Parts"; `.github/factory/labels.md`
- `.github/factory/results.md` — the row of the live check, if Task 16 created the file
- `origin/factory/fq-32`: `docs/work/fq-32/plan.md` and the six logs under `docs/work/fq-32/task-log/`

**Key Discoveries**

- What the user asked for, on 2026-12-11: a view from above. In short what was done, with the intent rebuilt from the task logs, so the decisions with their reasons; no retelling of the diff, which a reader has; not in the detail an agent tends to write.
- The log of a task run: the front matter fields `stage`, `task`, `run`, `gate` and `outcome`, then the sections Briefing, Own decisions, Result, Files Modified, Test Evidence, Acceptance Coverage and Context for Next Task. `gate` holds the verdict line of the task's gate in double quotes. Own decisions are numbered `D1`, `D2`, …, or `none`. The logs of issue 32 were written at an older pin of the kit and may differ in details.
- From Task 18 on a log also holds the findings of the review by state; from Task 22 on the result of the quality tool. The section names are the kit's; read them at the pin. The logs of issue 32 hold neither.
- The log of a stopped run is never on the work branch: a blocked run pushes nothing.
- The verdict lines in the logs are copies the agents made. The gate of the closing run, outside the agent, and its line at the head of the body come with Task 23; until then the body has no first line of the system.
- `update-pull-request` replaces the body by default and never adds the title prefix. `push-to-pull-request-branch` requires the prefix `[factory] `: a description without it would lock the pull request against a later plan run and its tasks.
- gh-aw sanitizes the text of a safe output: in a comment of Task 13.2 a URL came out as `(…/redacted)` and a run link became a Markdown link. Links to the logs are links to `github.com` of the repository itself.
- The one comment a run may post lands on the issue, whatever number the agent passes.
- Screenshots of a change in the UI are a later step of the roadmap and do not hold the description up.
- Measured: a run that only reads at its start costs about 29 AI credits (the stopped run of Task 13.2).
- The pull request of a single-task run keeps the five-part body of the first slice; `factory-close` never runs for it.

## Task 21: Probe the tool path of the quality check

**Depends on:** nothing in the plan. It needs a personal access token of CodeScene, which the user creates and stores as the repository secret `CS_ACCESS_TOKEN`.

**Instructions**

Answer what the quality check rests on, with one throwaway workflow on the fork, as Task 15 did for the review. The design gives a tool that needs a credential its secret at the tool: gh-aw's `mcp-scripts` define a tool in the workflow source as a script that runs on the runner, outside the agent container. Nothing of that has run here.

1. **Locally first.** With a fresh `HOME`, so that no stored browser session answers: `cs` works with the token in `CS_ACCESS_TOKEN` alone. Note the commands a quality check needs and what each prints.
2. **Throwaway workflow** `factory-probe`, built as in Task 15, with one tool under `mcp-scripts` that runs `cs` on a path it is given and gets the token through its `env:`.
3. **Question A:** the workflow compiles under `--strict` with the secret in the `env:` of the tool, and the agent calls the tool.
4. **Question B:** the script sees the working tree of the agent. The agent changes a file without committing it and calls the tool on that file; the result reflects the change.
5. **Question C:** a subagent started with `task` calls the tool, and it follows a skill while doing so.
6. **Question D:** `cs` runs on a hosted runner with the token: how it gets installed there, how long a call takes, and how large its output is. An output of more than 500 characters reaches the agent as a path to a file; record whether the agent can read that file.
7. **Question E:** the token is nowhere the agent can read it. The agent prints the names of its environment variables; search the logs and the artifacts of the run for the token.
8. **Clean up** as in Task 15. The secret stays for Task 22.
9. **Record** per question: yes or no, the run, the way around a "no", and what it changes in Task 22.

**Acceptance**

- **T21-AC-01** — Each of the five questions has an answer in the task log with the run that shows it; a "no" names the way around it and what it changes in the quality check.
- **T21-AC-02** — The token appears in no environment of the agent, in no log and in no artifact of the probe runs, and the log says how that was checked.
- **T21-AC-03** — After the task the repository and the fork hold nothing of the probe but the secret.

**Quick functional check**

Read the five answers in the task log and open the run linked for question B: the result of the tool names the uncommitted change.

**Key Locations**

- New and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`
- The probe workflow of Task 15, in the history after its revert, as the starting point
- `.github/workflows/factory-implement.md` — `network`, the limits, `pre-agent-steps` as the model
- `.github/factory/compile.sh`
- gh-aw at the tag `v1.2.2`: `docs/src/content/docs/reference/mcp-scripts.md`

**Key Discoveries**

- `mcp-scripts`, read in the docs of `v1.2.2` on 2026-12-11; the installed compiler knows the key:
  - A tool has a `description`, optional `inputs` and exactly one of `script:` (JavaScript), `run:` (shell), `py:` or `go:`. In a shell tool an input `path` arrives as `INPUT_PATH`.
  - The tools run as one HTTP MCP server on the runner, outside the agent container; the agent reaches it through `host.docker.internal`.
  - `env:` of a tool binds secrets. A binding is supplied to the start step of that server only, not to the agent and not to the gateway. A handler keeps `PATH`, `HOME`, `GITHUB_WORKSPACE`, `RUNNER_TEMP` and a few more variables and inherits no other one.
  - The default timeout of a tool is 60 seconds; `timeout:` changes it.
  - The docs call such tools read-only by rule: they run on the host and bypass the sandbox.
- A tool under `mcp-scripts` wraps only a tool that reads code. It never runs code of the work branch, such as its tests or its build, because it runs outside the firewall of the agent.
- A secret in the environment of the agent is no option: strict mode rejects it, and a workflow without strict mode does not run in a public repository.
- CodeScene's CLI, read on 2026-12-11 on the user's machine: `cs delta` reports new issues only and knows `--output-format json` and `--error-on-warnings`; `cs review <file> --output-format json` gives the score of a file and its findings with line spans; `cs docs license` names a personal access token in `CS_ACCESS_TOKEN` as the way to set up the CLI. The user logs in through the browser with a second factor so far; that way is not open to a runner.
- A subagent shares the sandbox of its run and has no credentials of its own.
- The steps under `pre-agent-steps` run on the host before the agent; a tool that the script calls has to be installed there. The sandbox takes over the `PATH` of the job, and the tool cache is a directory the sandbox sees.
- The value of a secret is never handled by a script or a session of this repository; its owner sets it.
- A probe needs temporary commits on `origin/master`, the user's go-ahead for every GitHub-side step, and a `gh` login outside the session sandbox.

## Task 22.1: Give the implement workflow the tool of the quality check

**Depends on:** Task 21. It needs no commit of the kit.

**Instructions**

Define the quality tool of the repository as a tool of every run of `factory-implement`, with the token of CodeScene on the host only, and show in one task run that it can be called. No skill calls the tool yet: Task 22.2 adds the check that uses it. The kit builds its quality skill on the contract of the tool below.

1. **Install.** A new script `.github/factory/codescene-cli.sh <directory>` installs `cs` into a directory: one build by its URL, checked against the checksum of its archive, as the probe of Task 21 did. A step under `pre-agent-steps` of `factory-implement` creates the directory under `/opt`, which the sandbox mounts read-only, and calls the script. The step runs in a task run only: no other kind of run has a quality check, and an outage of the download must not end a run that needs no `cs`.
2. **The tool.** `factory-implement` defines one tool under `mcp-scripts`, `code-health`, with `secrets.CS_ACCESS_TOKEN` in the `env:` of the tool. Its input is `path`; its result is the JSON of `cs review` for that file. The body of the tool stands in the workflow source and calls no file of the workspace: after the switch to the work branch a run can write there, and the handler runs on the host with the token.
   - It sets its own `PATH` and calls `cs` by its full path.
   - It takes a file of the working tree or a file under `/tmp/gh-aw/agent/`, and refuses every other path, after links are resolved.
   - It passes the file to `cs` on stdin, with its name, from a directory outside the working tree.
   - `cs` gets a home of its own for each call, through `-Duser.home` and `HOME`, and the tool removes it when the call ends.
   - A call that succeeds returns the output of `cs` without its stderr. A call that fails returns both, with an exit code other than 0.
3. **Bootstrap.** `.github/factory/bootstrap.sh` reports the secret `CS_ACCESS_TOKEN` as present or missing, as it does for `COPILOT_GITHUB_TOKEN`, and never handles its value.
4. **The search for the token.** A new script `.github/factory/token-search.sh` fetches the job logs and the artifacts of a run and searches every file for the token: as it is, in base64 and as a SHA-256. It takes the token from the environment of its caller, so the user runs it. Its source is the mode `search` of the probe script of Task 21.
5. **Compile.** Recompile. The first compile with the new secret prints a request for a security review; record it in the task log. `compile.sh` gets no `--approve`.
6. **Documents.** `.github/factory/README.md`: the two scripts in "Parts". What the quality check does, and what a repository with another tool changes, comes with Task 22.2.
7. **Live check on the fork,** after the user's go-ahead: one chain on a throwaway issue whose task block also asks for three calls of `code-health`: with a file of the working tree, with a copy of that file under `/tmp/gh-aw/agent/`, and with a path outside both. Record for the task run and for the closing run that follows it: the name the agent called the tool by, the three answers, the step that installs `cs`, the minutes and the AI credits. Have the user search the logs and the artifacts of the task run for the token.
8. **Handoff for the kit.** Write for the kit's session what its quality stage needs from this repository: the contract of the tool as it ran, how a helper tells a finding the change introduced from one that existed before without `cs delta`, what a helper gets from a call that fails, and the open points of the log of Task 21 that are the kit's.

**Acceptance**

- **T22.1-AC-01** — `factory-implement` compiles under `--strict` with the tool `code-health`. In the lock file the secret `CS_ACCESS_TOKEN` is bound to the start step of the tool server and to the step that redacts the logs, and to no other; the command that starts the sandbox keeps it out of the environment of the agent.
- **T22.1-AC-02** — In a task run, after the switch to the work branch, `code-health` returns the result of CodeScene for a file of the working tree and for a file under `/tmp/gh-aw/agent/`, and refuses a path outside both.
- **T22.1-AC-03** — The token of the quality tool appears in no environment of the agent, in no log and in no artifact of that run.
- **T22.1-AC-04** — `cs` is installed from one build that is named by its URL and checked against the checksum of its archive, and in a task run only: the closing run of the live check installs no `cs` and ends as before.
- **T22.1-AC-05** — `bootstrap.sh` reports `CS_ACCESS_TOKEN` as present or missing and neither reads nor sets its value.

Contributes to XC-13, XC-14, XC-15.

**Quick functional check**

Apply `factory:implement` to the throwaway issue of the live check: the log of its task commit holds the three answers of `code-health`, two with a score and one refusal.

**Key Locations**

- `.github/workflows/factory-implement.md` — `pre-agent-steps`, the new `mcp-scripts`; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/codescene-cli.sh` and `.github/factory/token-search.sh` — new
- `.github/factory/bootstrap.sh` — the report under `== secret ==`
- `.github/factory/README.md` — "Parts"
- `.github/factory/results.md` — the rows of the live check
- `.github/factory/fixture.sh` and `.github/factory/live-check.sh` — the throwaway issue and the watch of the live check
- `git show a3ab905:.github/workflows/factory-probe.md` — the tool and the install step as they ran in Task 21; `git show 2ad0f28:.github/factory/probe.sh` — the mode `search`

**Key Discoveries**

All from the log of Task 21 and its run 49177273279.

- A tool handler runs on the host as the user of the runner, in the workspace, with the `PATH` of the job, whose first entry is a directory the agent can write. The sandbox mounts `/opt` read-only.
- `cs` starts `git` for every command, and in the working tree `git` reads `.git/config`, which the agent can write. With the file on stdin and outside a repository, `cs review` returns the same result.
- `cs` takes its home from the account and not from `HOME`; only `-Duser.home=<directory>` as its first argument moves it. In its home it stores a license file with the numbers of the account and of the user, valid for 21 days, which an agent can read when the home is a fixed directory.
- The pin of the probe: `cs` 1.0.39, the archive `cs-linux-amd64-cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80.zip` with the sha256 `7a0d25049e8ba67fbd334af645308251219621afc7c37bd1ac1eb77d15fec2df`. The install took 4 seconds, a call 1.1 to 1.7 seconds.
- An agent sees the tool `code-health` as `mcpscripts-code_health`; a subagent finds it through its tool search. The result of a call is `{"stdout":"<the JSON of cs>","stderr":"…","outputs":{}}`, inline up to 524,288 bytes.
- Outside a repository `cs` writes "git execution failed" to stderr on every call, also on one that succeeds.
- A handler that exits with another code than 0 is answered with "Command failed: <script> (exit code: N)", followed by its stderr and stdout. This was read in the source of gh-aw and not run.
- `cs delta` cannot run on the host: it calls `git status`, `git diff --staged` and `git show` in the working tree. Two reviews tell the same: the file as the change left it, and its version at the base, which the caller of the tool writes with `git show` in its sandbox. A finding that only the first review holds, or holds with a worse value, is one the change introduced. This way was not run.
- The first compile with a new secret prints "SECURITY REVIEW REQUIRED" and writes the lock file all the same; the next compile does not repeat it.
- The tool server and the binding of its secret are part of every run of the workflow, whatever its kind: the kind is known only when a run starts.
- The secret `CS_ACCESS_TOKEN` exists on the fork since 2026-12-13. Its value is with the user.

## Task 22.2: Add the quality check to the task run

**Depends on:** Task 22.1, and on the kit at the commit `f4a26f0726b83afed8a07bee2a33064e68b2aea6`: `task-run` with the phase Quality, and the quality skill `task-quality`, the kit's unattended variant of `/cs`. The stage skill is the one Task 18 left. This block was checked against that commit on 2026-12-14 and rewritten where the kit differs.

**Instructions**

Have every task run measure its change with the quality tool of the repository after the review has settled, and fix or justify what the change introduced.

1. **Pin.** Move both workflows to the kit commit above. `skills:` of `factory-implement` also lists `unattended/task-quality/SKILL.md` at that commit. Recompile.
2. **The tool.** It is `code-health` of Task 22.1, unchanged: `task-quality` at the pin calls a tool of that name with the input `path` and reads the JSON of `cs review`.
3. **Workflow.** The prompt section of a task run names the quality skill as a value of the run. A run takes the name from there alone: no skill of this repository names it.
4. **Stage skill `factory-task`.** It names no tool, no vendor and no quality skill.
   - `task-run` has six phases. The quality check is its phase Quality: after the corrections of the review, before the phase Commit.
   - Three more inputs of `task-run`: the quality skill, which is the one the prompt names, with the path of its file under `.github/skills/`; the path of the quality file; and a scratch directory for the helper. Both paths are fixed in the stage skill and lie under `/tmp/gh-aw/agent/`, where the tool reads.
   - The two steps of the caller inside the phase: the start of the quality helper, and the gate after the fixes.
   - How the helper is started here: the tool `task`, with the agent type `general-purpose`, the mode `sync` and no `model` argument. The phase Quality of `task-run` says what its prompt holds; the stage skill adds nothing to it. One start per measurement, at most two per run.
   - After the fixes the gate runs again, by the section "Gate", with the same count of verdicts.
   - A quality helper that cannot be started is a stop of the caller, by the section "After a stop". A quality tool that cannot be called and a measurement without a quality file are stops of `task-run`.
   - The improvements register is `task-run`'s: with a new line it is a file of the task. The stage skill has no rule on it; its rule on staging forbids files under `.github/` only.
5. **Documents.** `.github/factory/README.md`: the quality check, the secret it needs, and how a repository with another tool changes the quality skill and the tool definition. `.github/factory/labels.md`: the section on the chain. `docs/improvements.md`: the entry of Task 13.1 on a pin outside the kit's default branch is closed, since `main` of the kit is at the pin.
6. **Live check on the fork,** after the user's go-ahead:
   - A planned issue with a task whose plain implementation grows a method that is already long, in a file that holds a further finding the task leaves alone; propose it and create it after the user's approval.
   - One run is staged whose quality tool cannot be called, for a cause outside the task.
   - Record per task run: what the tool reported, what the run fixed, accepted and sent to the register, the gate runs, the minutes, the turns and the AI credits.
   - Have the user search the logs and the artifacts of one run for the token, with `token-search.sh`.
7. **Record for the kit,** as in Task 18, under "What the runs show, for the kit" of the task log. What the kit reads in it:
   - the prompt to a quality helper as each run sent it, the model and the cost of the helper, and how it found the tool;
   - each quality file as written: whether the lines of `## Results` are the answers of the tool, and for a file with a finding both measurements and the class;
   - what a run did with each finding: the fix and the gate after it, whether a second measurement followed and stands in the log, the reason of an accepted finding, the register entry in the commit;
   - whether a log held `### Quality result` or `### Quality findings` before the phase Quality;
   - a call of the tool that fails, word for word, and how a run with a tool that cannot be called ended;
   - minutes, AI credits and turns of a task run with a review and a quality check, next to the limits of a run;
   - four things the kit's trial runs did not hold by the text: that the helper started after the last change to the log of the phase Review, that the quality file was read after the helper had answered, that the last green verdict is later than the last change to a file other than the log and the register, and that the scratch directory holds what the helper wrote and nothing else.

**Acceptance**

- **T22.2-AC-01** — In a task run the quality check runs after the corrections of the review and before the commit, and the section `### Quality result` of the task log holds the lines of the last measurement verbatim: per file its path and the answer of the tool.
- **T22.2-AC-02** — A finding of the class `introduced` or `worsened` is an entry of `### Quality findings` that is `fixed`, or `accepted` with a concrete reason; after a fix the gate ran again before the commit.
- **T22.2-AC-03** — A finding of the class `existed` is an entry marked `registered` and a line of the improvements register in the commit of the task, and the code it names is unchanged.
- **T22.2-AC-04** — The token of the quality tool appears in no environment of the agent, in no log and in no artifact of a run whose helper called the tool.
- **T22.2-AC-05** — A run whose quality tool cannot be called, whose measurement leaves no quality file, or whose quality helper cannot be started ends without a commit, and the issue is `factory-status:blocked`.
- **T22.2-AC-06** — Changing the quality tool of the repository needs a change of the workflow source alone: another quality skill under `skills:`, its name as the value of the run, and the tool definition with the step that installs what it runs. It needs none of the stage skill or of `task-run`.

Contributes to XC-12, XC-13, XC-14, XC-15.

**Quick functional check**

Apply `factory:implement` to the planned issue of the live check: the log of each task commit holds `### Quality result` with the answers of the quality tool, and a finding of the changed method is `fixed` or `accepted` with its reason.

**Key Locations**

- `.github/workflows/factory-implement.md` — `skills:` and the section "The values of this run"; `.github/workflows/factory-implement.lock.yml`. The tool under `mcp-scripts` is unchanged.
- `.github/workflows/factory-plan.md` with its lock file — the pin
- `.github/skills/factory-task/SKILL.md` — "Procedure", "Gate", a new section on the quality helper, "After a stop", "Rules"
- `.github/factory/README.md` — "A plan and its chain of task runs", "After a blocked task run", "The casefile kit", a new section on the quality check, "Parts"; `.github/factory/labels.md`
- `.github/factory/results.md` — the rows of the live check
- `docs/improvements.md` — the entry on the pin, on `master`; and the register a run adds to, on the work branch
- The kit at the pin: `unattended/task-run/SKILL.md` with "Phases", "The quality findings", "What stops a run" and "Task log", and `unattended/task-quality/SKILL.md`; `skills/cs/SKILL.md` is the interactive skill it derives from

**Key Discoveries**

- The rule for quality findings is the table `## The quality findings` of `task-run`: a finding of the class `introduced` or `worsened` is fixed, or accepted with a concrete reason. One of the class `existed` goes to the improvements register, and its code is not touched.
- A fix is the default, also for a function the task did not set out to change. It changes structure and no behavior: it moves or splits code inside the files of the change, the tests stay, and no interface that other files use changes. A run accepts a finding where the smallest fix would need more than that, or would go against the plan block.
- A run makes one round of fixes and at most two measurements. A finding the second measurement still classes as `introduced` or `worsened` is accepted, with a reason that names the fix.
- The tool measures. The helper calls it and classes what it reports; it does not judge pass or fail and changes nothing in the repository. Its result is the quality file: the run takes nothing from the answer of the helper.
- The class comes from two measurements of a file, as the change left it and at its base: the helper writes the base with `git show HEAD:<path>` to `<scratch directory>/base/<path>`. `cs delta` cannot run on the host (Task 21).
- The log of a run with a quality check has `### Quality result` and `### Quality findings` between `### Review findings` and `### Files Modified`. `### Quality result` holds the lines of `## Results` of the last quality file in one fenced block. An entry of `### Quality findings` starts with `- **Q<n>** (<state>)`, with the state `fixed`, `accepted` or `registered`.
- The quality check runs per task and not once per pull request: its fix is a refactoring that needs the gate and belongs to the commit of the task that caused it, and a human who reads a pull request task by task finds every commit clean.
- The register is `improvements.md` in the doc root that `casefile root -v` reports; on a work branch it is that branch's copy, and its entry lands on `master` with the pull request. `task-run` gives the form of an entry: ``- [ ] `<path>`, `<function>`: <category>, <what the tool reported>; measured before the change of the task — from task <N>, scope <scope> · source: <name of the quality skill>``.
- `factory-task` forbids staging a file under `.github/`; `docs/improvements.md` is outside it. The push handler of gh-aw protects top-level dot folders and files such as `package.json` and `README.md`.
- For a file type it does not measure, `cs` exits 1 with `Unsupported file-type ".md"! Supported file-types are …` on stderr, which the tool returns; seen in the kit's trial. `task-quality` lists such a file as `not measured`. Any other call that fails is repeated once, and then the quality file ends with `tool: failed`.
- In a run without `cs` the tool exits 3 with "the CodeScene CLI is not installed in this run" (Task 22.1). No agent has seen a failed call of the tool on GitHub.
- At the pin `plan-run`, `task-review` and the CLI are the blobs of the pin before. `task-run` also holds the kit's Tasks 6.1 and 7: the rules for the runtime model of a briefing, and that the log of the phase Log holds no heading of a later phase. It has 49.9 KB, and every task run reads it whole.
- `factory-close` reads `Own decisions`, `Result` and `Review findings` of a log. The description of a pull request lists no quality finding, and this task does not change that.
- The dependencies of a run are those of `master`: `npm ci --ignore-scripts` runs on the host before the agent. A fix of the quality check that needs a new dependency cannot pass the gate.
- A quality check that a repository already runs on its pull requests keeps running there; the factory adds no measurement of its own outside the agent for such a tool. The playground has no such check.
- The limits of a task run are 20 minutes, 100 turns and 300 AI credits. With the review of Task 18 and this check a run may reach the gate four times. Measured in Task 18: a task run with a review took 8.2 and 12.0 minutes and 65.5 and 112.3 AI credits, and one of them 49 turns.
- The helper of the probe of Task 21 ran on `claude-opus-5.5` and cost 23.5 AI credits for one call of the tool and a note. A helper without a `model` argument was not run. In the kit's trial a real quality helper took 18 seconds.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

## Task 23: Run the gate on the head of the pull request outside the agent

**Not built** (user decision of 2026-12-14): a gate job in the closing run repeats what CI on a pull request does, and its cost is out of proportion to that. The agent of a run keeps starting the gate, because it needs the verdict to fix its change; an independent run of the checks is the CI a repository configures for every pull request, as for the pull requests of humans. A pull request the factory opened with the workflow token starts no workflow, so such a check needs a trigger token there. The block is kept for the record; do not start it.

**Depends on:** Task 20.

**Instructions**

Until now the agent of a run starts the gate and copies its verdict line; nothing checks that it did. Give the closing run a gate that no agent runs, and let the system write its verdict line into the pull request.

1. **Gate job.** A job of `factory-implement` that runs for a closing run, before the agent. It has the environment of a task run: the gate script, its configuration and the dependencies of the default branch, and the code of the head of the work branch. It holds no secret, and its only permission is to read contents. Its outputs are the verdict line and the commit it measured; its log is an artifact of the run.
2. **The agent reads the result.** The prompt section of the closing run names the verdict line of the gate job as a value of the run. `factory-close` puts it under Evidence and never writes a first line of the body.
3. **The system writes the first line.** After the update of the agent, the end step puts the verdict line and the measured commit in front of the body, in place of an earlier first line of that kind. The job `transition_end` of `factory-implement` gets the permission to write pull requests for it.
4. **Decision.** A closing run ends with `factory-status:review` only when its description is on the pull request and the verdict says `status=GREEN`. Otherwise it ends `factory-status:blocked`, and the outcome comment names the verdict and links the log of the gate job. The description is written in both cases.
5. **Documents.** `.github/factory/gates.md`: where the gate runs and which of its verdicts no agent can change. README and `labels.md`: the first line of a description, and what to do after a closing run that is not green. The improvements register: the entry "Enforce the gate outside the agent" is closed for planned issues and stays open for the single-task run.
6. **Live checks on the fork,** after the user's go-ahead:
   - `factory:implement` on issue 32: the gate job runs, the first line of the body of pull request 33 is its verdict line, `factory-status:review`.
   - A verdict that is not green: a temporary gate line on `master` that cannot pass, as the commits `74b4105` and `a004e72` staged it in Task 13.2, then `factory:implement` on the same issue: `factory-status:blocked`, the description names the verdict. Remove the line again.

**Acceptance**

- **T23-AC-01** — A closing run runs the gate on the head of the pull request before its agent starts, in a job that holds no secret and no write permission, with the gate script and its configuration of the default branch.
- **T23-AC-02** — After a closing run the first line of the body of the pull request is the verdict line that job printed, whatever the agent wrote.
- **T23-AC-03** — A closing run whose verdict is not `status=GREEN` leaves the issue `factory-status:blocked`, and the description names the verdict.
- **T23-AC-04** — A closing run whose verdict is `status=GREEN` and whose description is on the pull request leaves the issue `factory-status:review`.

Contributes to XC-10, XC-11, XC-13, XC-14, XC-15.

**Quick functional check**

Apply `factory:implement` to issue 32 and open pull request 33: the first line of its description is a `FACTORY_GATES:` line with `status=GREEN`, and the run shows a gate job that ended before the agent started.

**Key Locations**

- `.github/workflows/factory-implement.md` — a new job, the permissions and the `env` of `transition_end`, the prompt section of the closing run; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/transitions.mjs` — `decideEnd`; `.github/factory/transitions.test.mjs`
- `.github/factory/transition-run.mjs` — `endRun`; `.github/factory/github-access.mjs`; their tests
- `.github/factory/run-comments.mjs` — `endComment`
- `.github/skills/factory-close/SKILL.md` — Evidence
- `.github/factory/gates.sh`, `.github/factory/gates.mjs`, `.github/factory/gates.conf` (used, not changed); `.github/factory/gates.md`
- `.github/factory/README.md`, `.github/factory/labels.md`, `docs/improvements.md`
- `.github/factory/results.md` — the rows of the live checks, if Task 16 created the file

**Key Discoveries**

- The gate job executes code an agent wrote, its tests and its build, on the runner and outside the sandbox. That is why it holds no secret: no token beyond the read of the checkout, `persist-credentials: false`, and `npm ci --ignore-scripts` as in every run.
- The environment of a task run, which the job repeats: the dependencies come from the lock file of `master`, the agent switches to the work branch, and `git restore --source=origin/master --worktree` puts `gates.sh`, `gates.mjs` and `gates.conf` of the default branch back. `gates.mjs` takes the repository root from its own path.
- The gate prints about 480 lines and ends with `FACTORY_GATES: level=full status=<GREEN|RED|MISCONFIGURED> passed=<n> failed=<n> failing=<names|none> skipped=<names|none> misconfigured=<names|none>`. A check may run for 300 seconds; a missing required check gives `MISCONFIGURED`.
- The alternative the register names, the gate as a required check on the pull request, needs a trigger token: a pull request created with the workflow token starts no workflow.
- What the compiler of `v1.2.2` allows: the prompt may name outputs of a custom job that runs before the agent, and such a job needs `needs: [activation]`, or the compiler moves it in front of the role check. A job with `detection-gate: status-only`, as `transition_end` is, reads outputs of jobs before the agent through `env` only.
- `transition_end` has the permissions `actions: write`, `contents: read`, `issues: write` and `pull-requests: read` today.
- The gate job runs inside the closing run, so it shares the concurrency group of the issue: the head cannot move between the gate and the end step.
- The verdict lines in the task logs stay copies of the agents. Only the line at the head of the body is the system's.
- Without a run that works on feedback, a head that is not green is repaired by hand or by a task added through `factory:plan`; `factory:implement` then runs that task and the closing run again.
- The single-task run gets no gate outside the agent in this slice; its body keeps the verdict line the agent copied.

## Task 24: Record the validation of the third slice

**Without the human review** (user decision of 2026-12-12): the user reviews no pull request of the factory in this slice. Instructions 3 and 4 and the criterion T24-AC-02 are not carried out. The questions of instruction 6 that need a human review are recorded as not measured: what a human finds against the review per task, whether the human agrees with a declined finding, what a reviewer missed in the description, whether the reach shows in a review, and the share merged unchanged. The decision on the reach report in T24-AC-04 then has no measurement behind it. The text below is kept as written.

**Without Task 23** (user decision of 2026-12-14): Task 23 is not built, so this task follows Task 22.2. The fourth seed of instruction 2 expects a description without a verdict line of the system at its head, and the logs of the Key Locations are those of Tasks 15 to 22.2.

**Depends on:** Task 23.

**Instructions**

Record what the runs of this slice showed, and the first reviews of pull requests the new flow produced. Tasks 7 and 14 planned such a record and were closed without a run; the results file of Task 16 is the start this task builds on.

1. **Results file.** Every real run since Task 16 has its row; add the rows a task did not write. For a task run also: the findings of its review by state, the rounds of corrections and the number of gate runs. A closing run is a stage of its own.
2. **Seed issues,** each with its expected outcome; run those that have not run on the final workflow, proposing each new issue and creating it after the user's approval:
   - A clear, small bug inside one page or component, with `factory:implement` → a draft pull request with the five-part body, `factory-status:review`, no closing run.
   - A small, well-defined feature that touches shared code (`src/app/project/state/` or `src/app/interface/`), with `factory:implement` → the same.
   - An issue that cannot be made green, with `factory:implement` → no pull request, `factory-status:blocked`.
   - A feature of at least three tasks, with `factory:plan` and then `factory:implement` → one commit per task whose log holds the findings of its review and the result of the quality tool, then the closing run, a description with the verdict line first, `factory-status:review`.
   - A planned issue with a task whose plain implementation has a reachable defect → the log of that task lists the finding as fixed, and the gate ran after the fix.
3. **Human review.** The user reviews the pull requests of the seeds, and merges where the review allows it. Record per pull request: the minutes, whether it merged unchanged, every change the user made or asked for, tagged `mechanics` or `decision`, the reach of the change by hand, and what the user missed in the description. Record per planned issue: whether the plan was approved unchanged, and the time from the first command to `factory-status:review`. The agent never merges.
4. **Reviewer against human.** Per reviewed task: the findings both have, those only the human has, those only the reviewer has, and whether the human agrees with each finding the run declined.
5. **Seed outcomes.** A short table: each seed issue, expected outcome, observed outcome.
6. **Answers,** each with links to the runs that show it:
   - Does the review per task find what the human reviewer finds? Which findings has only one of them?
   - Does the human agree with the findings a run declined?
   - What do the review and the quality check add to a task run, in minutes and AI credits?
   - Does the description let a review start without opening a log, and what did the reviewer miss in it?
   - Does the reach of a change show in the review minutes and in the changes of the reviewer?
   - What share of the pull requests merged unchanged?
   - The nine questions of the second slice, from the logs of Tasks 8 to 13.2 where those hold the evidence.
7. **Limits.** With the measured values of the slice: propose limits for a task run and a closing run, and change them only on the user's word.

**Acceptance**

- **T24-AC-01** — Every real run of the slice is a row of the results file; a task run also has the findings of its review by state, its rounds of corrections and its gate runs.
- **T24-AC-02** — Every reviewed pull request is recorded with the review minutes, whether it merged unchanged, the reviewer's changes tagged `mechanics` or `decision`, the reach of its change, and what the reviewer missed in the description.
- **T24-AC-03** — The observed outcome of each of the five seed issues is recorded against the expected one.
- **T24-AC-04** — Each question has an answer backed by links to the runs or reviews that show it, and the answer on reach says whether the reach report is to be built.

Contributes to XC-15.

**Quick functional check**

Open the results file next to the run list of the fork: every real run of the slice has a row, every reviewed pull request has its record, and each question has an answer with a link.

**Key Locations**

- `.github/factory/results.md`
- `docs/work/master/task-log/` — the logs of Tasks 15 to 23 with their live checks
- `docs/improvements.md` — the entries on the validation, the limits of a task run and what stays on the fork
- `docs/specs/playground-second-slice.md` — the section "Validation", for the note that its measurements were taken here

**Key Discoveries**

- `mechanics` is a reviewer change that a check or a rule could have caught; `decision` is a different choice between valid implementations. Only mechanics can become deterministic checks, so the split shows how much review effort a check could ever remove.
- Reach is recorded by hand as `leaf` or `shared`. Whether it shows in the review minutes and in the changes of the reviewer decides if the reach report of the target design is built; nothing computes it in this slice.
- Seed issues are written for the playground, so that the expected outcome is known and the fix cannot already be public.
- The nine questions of the second slice: whether lint, tests and build run inside the sandbox; whether Copilot CLI loads and follows a skill; whether the labels are correct after a cancelled and a timed-out run; what one run costs; whether a plan from a run is approved unchanged; whether plan block and predecessor log carry a fresh run; what a chain costs per task; whether the chain holds over more than two hops and after a block; whether Copilot CLI passes skill arguments.
- No factory pull request has been reviewed or merged by a human before this task: Task 16 recorded the runs and no review.
- One AI credit is $0.01. The cost of a run is in gh-aw's run data (`gh aw logs`, `gh aw audit`) and in the footer of gh-aw's comment for the run.
- The register asks to decide what stays on the fork of the live checks of all slices: issues, draft pull requests and work branches. That decision is the user's, after the reviews.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

## Task 25: Probe what a run reads of the comments of an issue and its pull request

**Depends on:** nothing.

**Instructions**

Answer four questions with one throwaway workflow on the fork, before the tasks that let a run read comments. The workflow, its script and its label are removed again; the answers stay in the task log. Tasks 8, 15 and 21 worked the same way.

1. **Throwaway workflow** `factory-probe` with a label command of its own, `factory:probe`, and with the network list, the limits, the permissions and the tool flags of `factory-plan`, so that the probe reads under the conditions of a real plan run. Start from the probe of Task 15: `git show 4585744:.github/workflows/factory-probe.md` and `git show dd30bcb:.github/factory/probe.sh`.
2. **Fixture.** A throwaway issue with a draft pull request whose title starts with `[factory] `; `.github/factory/fixture.sh` creates both. The comments have to come from a human with write access, so the user writes them, after the session has proposed the list:
   - on the issue, one comment;
   - on the pull request, one comment in the conversation, and one submitted review with a text of its own and two comments on lines of the diff;
   - a reply in one of the two threads, and the other thread resolved;
   - then one push that changes a commented line, so that a thread is outdated.

   The pull request also holds what the factory writes itself: gh-aw's comment of a push, by `github-actions[bot]`.
3. **Question A: what an agent gets.** The agent lists through the GitHub tool the comments of the issue (`issue_read` with the method `get_comments`) and, of the pull request, the conversation (`pull_request_read` with `get_comments`), the reviews (`get_reviews`) and the comments on lines (`get_review_comments`). The script lists the same through the API outside the run. Record per kind which of the existing items the agent saw, and the fields of an item: an id, a link, the author with the association, the time, and for a comment on a line the path, the line, the excerpt of the diff and the thread it belongs to.
4. **Question B: the state of a thread.** Whether an agent can tell a resolved thread and an outdated thread from an open one, and a reply from the comment it answers.
5. **Question C: what the workflow needs.** Whether the agent of a workflow with the source of `factory-plan` has these four calls without a change, or what its `tools:` has to name. Record the guard policy of the run from the job log and from the log of the gateway.
6. **Question D: the filter by author.** Ask the user for an account without write access. With one: a comment of that account on the issue and one on the pull request, and whether the agent sees them. Without one the question stays open, as after Task 15, and the log says so.
7. **Clean up.** Revert the commits of the probe, delete the label, close the issue and the pull request of the fixture. Both lock files of the factory are as before.
8. **Record** per question in the task log: the answer, the evidence, the way around a "no", and the task whose block changes with it.

**Acceptance**

- **T25-AC-01** — For each of the four kinds of comment, on the issue, in the conversation of the pull request, as the text of a review and on a line of the diff, the task log records which of the existing items an agent saw, next to the list of the API, and the fields of an item.
- **T25-AC-02** — The log says whether a run can tell a resolved and an outdated thread from an open one, and names the way around a "no" with the task it changes.
- **T25-AC-03** — The log says what the source of `factory-plan` needs so that its agent can read these comments, and which guard policy the probe run had.
- **T25-AC-04** — After the task the repository and the fork hold nothing of the probe: no probe workflow, script or label, and both lock files of the factory equal their state before.

**Quick functional check**

Read the four answers in the task log and open the run linked for question A: its session lists the four calls and what each returned.

**Key Locations**

- New and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`
- `git show 4585744:.github/workflows/factory-probe.md`, `git show dd30bcb:.github/factory/probe.sh`
- `.github/workflows/factory-plan.md` — `permissions`, `network`, the limits and `safe-outputs` as the model
- `.github/factory/compile.sh`, `.github/factory/fixture.sh`
- `docs/work/master/task-log/task-15-probe-review-and-closing-run.md` — the section on question C

**Key Discoveries**

- What the answers are for: Tasks 29 and 32 let a plan run read these comments, and Tasks 31 and 33.1 count the comments a plan has not read. The plan names a comment by its link, so a run needs the link or the id of every item.
- What Task 15 found for the comments of an issue, with gh-aw `v1.2.2` and its gateway `gh-aw-mcpg` `v0.5.6`:
  - An agent reads comments only through the gateway. A public repository gets the guard policy `min-integrity: approved` without any configuration; the job log says so.
  - Under that policy the agent saw the comment of the owner (`OWNER`) and the comment of `github-actions[bot]`. The gateway trusts that bot by its name, whatever its association says.
  - `gh` in a step before the agent reads every comment, unfiltered, unless the workflow source sets a guard policy itself.
  - Never observed: a comment of a human with the association `NONE` or `CONTRIBUTOR` being withheld.
- Read on 2026-12-14 at the tag `v0.5.6` of `github/gh-aw-mcpg`, never run: `guards/github-guard/rust-guard/src/labels/response_items.rs` rates every item of `pull_request_read` with the methods `get_comments`, `get_reviews` and `get_review_comments` by `user_authored_integrity` of `helpers.rs`. That function takes `author_association_floor`, the one Task 15 read for the comments of an issue, raises the level through the permission of a collaborator, and blocks the users a policy lists.
- The lock file of `factory-plan` gives the GitHub tool the toolsets `context,repos,issues,pull_requests`.
- A comment of a review that was started and not submitted is visible to its author only: the user submits the review before the probe run starts.
- The factory comments a lot: issue 55 holds 15 comments of `github-actions[bot]` after one chain, and pull request 57 five, one per push. Each of gh-aw's comments ends with a footer line that starts with `> Generated by [`.
- A probe needs temporary commits on `origin/master`, because a label starts the workflow of the default branch. Pushing and every GitHub-side step need the user's go-ahead, and `gh` has no login inside the session sandbox.
- A run of the probe of 2026-12-08 took about five minutes and 7 to 15 AI credits; a probe run of Task 15 without reviewers took about 20.

## Task 26: Probe the path of a screenshot into a pull request

**Depends on:** nothing.

**Instructions**

Find out whether a run can show what a change looks like: start a browser on the application it built, take a screenshot and put it into the description of a pull request. Nothing of this has run. The probe decides whether Task 34 is built as planned. The workflow, its script and its label are removed again; the answers stay in the task log.

1. **Throwaway workflow** `factory-probe` with the label command `factory:probe` and with the network list, the limits, the steps before the agent and the tool flags of `factory-implement`, so that the probe has the Node and the `node_modules` of a real run. Start from the probe of Task 21: `git show a3ab905:.github/workflows/factory-probe.md` and `git show a3ab905:.github/factory/probe.sh`.
2. **Question A: a browser in a run.** `tools.playwright` in the workflow source: what the compiler of `v1.2.2` accepts under `--strict`, what the agent then has (a browser, a command), what the setup adds to the start of a run, and whether it can be limited to one kind of run, as the install of the CodeScene CLI is limited to a task run.
3. **Question B: the application in the sandbox.** The agent builds the application, serves it inside its container and opens the board of the mock data, `/project/board`, headless. Record the commands that worked, whether a route below the root loads after a reload, and the minutes.
4. **Question C: the image in a pull request.** The agent takes one screenshot, hands it over through the safe output `upload-asset` and writes a body with that image through `update_pull_request`, on a throwaway draft pull request of `.github/factory/fixture.sh`. Record where the file lands, its address, and whether the body shows the image inline: gh-aw rewrites the text of a safe output.
5. **Question D: the cost.** The minutes and the AI credits of the probe run, the size of the image, and what the browser adds to a run that does not use it.
6. **What stays open:** whether an image on a branch renders in the description of a private repository. Say so in the log.
7. **Clean up.** Revert the commits of the probe, delete the label, the branch of the assets, the issue and the pull request of the fixture. Both lock files of the factory are as before.
8. **Record** per question: the answer, the evidence, the way around a "no". End with one of three statements on Task 34: build it as planned, build it with a changed block, or do not build it.

**Acceptance**

- **T26-AC-01** — The task log says whether a run can open the application it built in a browser, with the run that shows it and the commands that worked.
- **T26-AC-02** — The log says whether a screenshot of a run appears as an image in the body of a draft pull request, with the address the body held and what a reader of the page saw.
- **T26-AC-03** — The minutes and the AI credits of the probe run are recorded, and what the browser adds to the start of a run.
- **T26-AC-04** — The log ends with a statement on Task 34: as planned, changed, or not built.
- **T26-AC-05** — After the task the repository and the fork hold nothing of the probe, the branch of the assets included, and both lock files of the factory equal their state before.

**Quick functional check**

Open the pull request the log links for question C while it exists, or the screenshot of that page in the evidence of the task: the body shows the board of the application as an image.

**Key Locations**

- New and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`
- `git show a3ab905:.github/workflows/factory-probe.md`, `git show a3ab905:.github/factory/probe.sh`
- `.github/workflows/factory-implement.md` — `pre-agent-steps`, `network`, the limits and `safe-outputs` as the model
- `.github/factory/compile.sh`, `.github/factory/fixture.sh`
- `package.json` (`start` is `ng serve`), `angular.json` (`outputPath` is `dist`), `src/assets/data/project.json`

**Key Discoveries**

- The target design holds the proposal, read from the schema of gh-aw `v1.2.2` on 2026-12-05 and never run: `tools.playwright` drives the browser through the Playwright CLI, with Chromium provisioned before the agent starts; its MCP mode was removed. Screenshots go to an orphan branch through the safe output `upload-asset`, by default at most 10 files of 10 MB, and a video would go into the artifacts of the run through `upload-artifact`. The compiler is the authority.
- The application runs on mock data and needs no backend. The gate builds it with `npx --no-install ng build --configuration production`; no test renders a template, because the specs test components as classes under jsdom.
- The application a run starts is code an agent wrote. It runs inside the sandbox of the agent and never on the host.
- `factory-close` writes plain Markdown without HTML and no link to another host, because gh-aw rewrites HTML and removes such a link. Whether the address of an uploaded image counts as another host is what question C answers.
- `update-pull-request` of `factory-implement` has `target: "*"` and `required-title-prefix: "[factory] "`; the fixture's pull request has the prefix.
- The firewall of a run allows `[defaults, node]`. A browser that loads a font or a script from another host shows what the firewall lets through.
- A task run takes 2 to 6 minutes of agent time and a closing run about one; the limits are 20 minutes, 100 turns and 300 AI credits.
- A probe needs temporary commits on `origin/master`. Pushing and every GitHub-side step need the user's go-ahead, and `gh` has no login inside the session sandbox.

## Task 27: Weight the description of a pull request

**Depends on:** nothing.

**Instructions**

The description a closing run writes lists every decision of every task in the order of the tasks. On pull request 57 that was 16 entries, of which four change what a user sees. Put those where a reviewer starts, and add what the logs hold and the description leaves out.

1. **Stage skill `factory-close`,** the section "Body":
   - **Two parts in place of "Decisions".** "Decisions on behavior" comes first: a choice that changes what a user of the application sees or what a caller of the code gets. "Other decisions" follows: where code lives, a name, a type, the style of a test. The agent of the closing run sorts each entry by this rule, and an entry it cannot place goes into the first part.
   - **A fix is no decision.** An entry of `Own decisions` that records the fix of a review finding or of a quality finding stands under "Findings" and in neither part.
   - **Quality findings** join "Findings", from the section `Quality findings` of a log, with their state. The order of the part: open, accepted, declined, fixed.
   - **A new part "Not verified",** behind "Findings": every acceptance criterion a log records as not covered or only partly covered, with the reason the log gives, and `none` when the logs record none.
   - The table "Sources" names the two sections that are read in addition.
2. **Documents.** `.github/factory/labels.md`, "The closing run": the parts of a description. `docs/improvements.md`: the entry of Task 22.2 on the quality findings and the entry of Task 20 on the first reading of a description are closed by this task.
3. **Live check on the fork,** after the user's go-ahead: `factory:implement` on issue 55, whose plan has no open task, starts the closing run again. The user reads the new description of pull request 57 against the old one; the body before this task is kept in the task log. Record what the user would still change.

**Acceptance**

- **T27-AC-01** — In a description the decisions that change what a user sees or what a caller gets stand under a heading of their own, before all other decisions.
- **T27-AC-02** — The fix of a finding stands under the findings and under no heading of decisions.
- **T27-AC-03** — A description lists the quality findings of the task logs with their state, the accepted ones before the declined and the fixed ones.
- **T27-AC-04** — A description names every acceptance criterion that a task log records as not or only partly covered, with the reason of the log, and says `none` when no log records one.

Contributes to XC-24.

**Quick functional check**

Apply `factory:implement` to issue 55 and open pull request 57: the first decisions are the ones on behavior, and the review fix and the quality fix of task 2 stand under the findings only.

**Key Locations**

- `.github/skills/factory-close/SKILL.md` — the sections "Sources" and "Body"
- `.github/factory/labels.md` — "The closing run"
- `.github/factory/results.md` — the row of the live check
- `docs/improvements.md` — the two entries named in instruction 2
- `origin/factory/fq-55`: `docs/work/fq-55/plan.md` and the six logs under `docs/work/fq-55/task-log/`, read only

**Key Discoveries**

- The reading of pull request 57 on 2026-12-14, which this task answers. Of its 16 decisions, four change behavior: the dialog has a Cancel button and blocks the save of an invalid value; a remaining time of 0 counts as a remaining time while a time spent of 0 counts as none; an invalid estimate is reset to the value of the issue without a mark; an estimate of 0 shows nothing on a card. Two entries are fixes, D4 and D5 of task 2. The dialog of task 4 marks an invalid field, while the field of task 2 resets it silently: a difference a reviewer should meet at the top.
- A task log at the kit pin `f4a26f0` has the sections `Briefing`, `Own decisions`, `Result`, `Review findings`, `Quality result`, `Quality findings`, `Files Modified`, `Test Evidence`, `Acceptance Coverage` and `Context for Next Task`. `factory-close` reads `Own decisions`, `Result` and `Review findings` today.
- An entry of `Quality findings` starts with `- **Q<n>** (<state>)`, or the section holds `none`. An entry of `Acceptance Coverage` reads `- T4-AC-05 — partial (<reason>)` where a criterion is not fully covered, and `passed` otherwise. Read the forms at the pin; an older log may differ.
- The rules of the skill stay: plain Markdown without HTML, one line per entry, every entry with its source in brackets, nothing that no log holds, no account per file.
- The sorting is the closing agent's, by the rule of instruction 1. The logs do not tag a decision, and the kit is not changed for it.
- A closing run takes 19 to 24 AI credits and about one minute of agent time. `factory:implement` on a pull request whose plan has no open task starts it.
- The pull request of a single-task run keeps the five-part body of the first slice.

## Task 27.5: Rebuild the description around what a reviewer has to judge

**Depends on:** nothing.

**Instructions**

The user read the description of pull request 57 on 2026-12-15, as Task 27 built it: 35 entries in six parts. The findings looked unsorted, because a line starts with its task while the list is sorted by state. The difference between "Decisions on behavior" and "Other decisions" did not show. Nothing told a reader where the plan, the acceptance criteria and the rest are. Rebuild the description by one rule: it holds what a human has to judge or to check; what is done, green or as expected becomes a number, and only an exception gets a line. Its first reader is a colleague who does not know the factory.

1. **Stage skill `factory-close`,** the sections "Sources" and "Body". The parts of a body, in this order:
   - **The goal,** in front of everything: one sentence that outlines what the work is for, as the plan says it above its first task, and what the plan leaves out. It is an anchor for a reader who has not seen the issue, and no summary. Added on 2026-12-15, after the user's reading of the live check.
   - **A paragraph of fixed words,** which the skill gives and the agent copies: the factory built this pull request from a plan, with one run and one commit per task; every run left a log; the table at the end links the plan, the commits and the logs.
   - **"What was done",** as it is.
   - **"Decisions to confirm"** in place of "Decisions on behavior" and "Other decisions": a choice of a run whose result a user of the application would notice. The half "what a caller of the code gets" of the rule goes. An entry the agent cannot place is listed. As today, the fix of a finding, an entry without a choice and an entry of the creation log that leaves a choice to a task run are no entries. Every other decision stays in its log and is counted in the table. `none` when no choice is listed.
   - **"Not verified".** Its first line says how many acceptance criteria the logs record as `passed`, of how many. Below it stands one line per criterion with another status, with its text from the plan and the reason of the log, as today.
   - **"Findings not fixed"** in place of "Findings": the open, the accepted, the declined and the registered findings of the reviews and of the quality checks, in this order. One last line counts the fixed findings, those of the reviews and those of the quality checks; they are not listed. `none` in front of that line when no finding is left.
   - **"Where to find the rest"** in place of "Evidence": a table with one row per task of the plan, in the order of the plan. A row holds the number and the title of the task as the link to its log, its commit, the number of entries of `Own decisions`, the findings of its review by state, the findings of its quality check by state, how many of its criteria passed of how many, and the status of its gate. A number links to the section of the log it counts. A log without one of the two sections of findings says so in that cell, and a task without a log has its commit and `no log`. Below the table stand the link to the plan, as the place of every task with its acceptance criteria, and the link to the creation log, as the place of the choices of the plan runs.
   - **The last line,** `Fixes #<issue>`.

   **The order shows.** In "Decisions to confirm" and in "Not verified" a line starts with its task, and the lines stand in the order of the tasks, the choices of the plan runs first. In "Findings not fixed" a line starts with its state, and the lines of a state stand in the order of the tasks. No part has a heading per task.

   The lines `no findings`, `no review recorded` and `no quality check recorded` go: the table says it per task.
2. **Documents.** `.github/factory/labels.md`, "The closing run": the parts of a description. `.github/factory/README.md`, "A plan and its chain of task runs": how a review starts at the description and goes on through the table.
3. **Live check on the fork,** after the user's go-ahead: `factory:implement` on issue 55. The user reads the new description of pull request 57 against the two bodies the log of Task 27 holds and follows one link of every column of the table. Record what the user would still change, and what gh-aw changed in the table or in a link.

**Acceptance**

- **T27.5-AC-01** — A description lists a decision of a run only when a user of the application would notice its result; a decision on where code lives, on a name, on a type or on the style of a test is not listed.
- **T27.5-AC-02** — A description states how many acceptance criteria of its tasks passed, of how many, and names each criterion that did not pass with its text and the reason of its log.
- **T27.5-AC-03** — A description lists every finding of a review or of a quality check that was not fixed, and states the number of the fixed ones without listing them.
- **T27.5-AC-04** — A reader sees at the start of a line what its part is sorted by: the decisions and the criteria stand by task, the findings by state and within a state by task.
- **T27.5-AC-05** — From a description a reader reaches with one link each: per task its commit, its log and the parts of that log on its decisions, its findings and its acceptance criteria, and the plan. Each number of the table equals what its log holds.
- **T27.5-AC-06** — A description says in its first lines, in words the skill gives, how the pull request was built and where its sources are linked.
- **T27.5-AC-07** — A merge of the pull request still closes the issue, and a closing run that wrote the description ends `factory-status:review`.
- **T27.5-AC-08** — A description starts with one sentence that outlines what the work is for, as the plan says it, and names what the plan leaves out; it names no file and no task.

Contributes to XC-24.

**Quick functional check**

Apply `factory:implement` to issue 55 and open pull request 57: "Decisions to confirm" holds no entry on a name or a file, the first line under "Not verified" reads 19 of 20, and a click on the number of passed criteria in the row of task 4 opens `Acceptance Coverage` of its log.

**Key Locations**

- `.github/skills/factory-close/SKILL.md` — the sections "Sources" and "Body"
- `.github/factory/labels.md` — "The closing run"
- `.github/factory/README.md` — "A plan and its chain of task runs", the paragraph that starts the review at the description
- `.github/factory/results.md` — the row of the live check
- `docs/work/master/task-log/task-27-weight-pr-description.md` — the two bodies of pull request 57, the user's reading and what its discussion settled
- `origin/factory/fq-55`: `docs/work/fq-55/plan.md` and the six logs under `docs/work/fq-55/task-log/`, read only

**Key Discoveries**

- The body that run 49506601275 wrote on pull request 57 has 5 entries under "What was done", 8 under "Decisions on behavior", 6 under "Other decisions", 10 under "Findings", 1 under "Not verified" and 5 under "Evidence". Of its 14 decisions, a user notices four: the dialog has a Cancel button and blocks the save of an invalid value; a remaining time of 0 counts as a remaining time while a time spent of 0 counts as none; an invalid estimate is reset to the value of the issue without a mark; an estimate of 0 shows nothing on a card. The empty estimate saved as `null`, the unrounded fill and the unrounded width of the bar stood in the first part as well; "what a caller of the code gets" and the rule for an entry that cannot be placed put them there.
- The numbers of issue 55 to check a description against. 20 acceptance criteria, 19 `passed`, and T4-AC-05 `partial`: 5 of 5, 4 of 4, 4 of 4, 4 of 5 and 2 of 2 for the tasks 1 to 5. Nine findings: three declined, F2 of task 1 and F1 and F2 of task 3; six fixed, four of the reviews and two of the quality checks. Entries of `Own decisions`: 3, 5, 3, 2 and 3; the creation log has four. Every gate is `GREEN`.
- The forms of a task log at the kit pin `f4a26f0`. An entry of `Review findings` starts with `- **F<n>** (<state>)`, with `fixed`, `declined` or `open`; one of `Quality findings` with `- **Q<n>** (<state>)`, with `fixed`, `accepted` or `registered`; a section without a finding holds `none`. An entry of `Acceptance Coverage` reads `- T4-AC-05 — partial (<reason>)`, or `passed`. An older log has no `Quality findings`, a still older one no `Review findings`. `gate` in the front matter holds the verdict line, whose `status=` value is the status of the gate.
- The headings of a task log are the same in every log, so a rendered log has the anchors `#own-decisions`, `#review-findings`, `#quality-findings` and `#acceptance-coverage`. A link to a file goes through the hash of the head of the work branch, as today.
- Not known: whether gh-aw passes a Markdown table and a link with an anchor unchanged. It keeps a Markdown image and `<img>` in a body (Task 26), rewrites other HTML and removes a link to another host. Where the table does not pass, put the choice to the user; the rows as lines of a list are the way back.
- The agent of run 49506601275 broke three finer rules of the skill that five dry runs had kept: it listed the entry that leaves a choice to a task run, wrote `Tasks 1, 5: no findings` although task 1 has two findings, and did not keep the order of the tasks within a state. A dry run with a subagent shows whether a text can be followed, not whether a run follows it. The log of Task 27 says how such a dry run is built.
- The rules of the skill that stay: plain Markdown without HTML, one line per entry, nothing that no log holds, no account per file, the title, the stop without a task log, and one call of `update_pull_request`.
- The sorting of the decisions stays the closing agent's. The logs do not tag a decision; the improvements register holds that as an entry of Task 27.
- Asked by the user on 2026-12-15 and answered in the planning: a description does not follow the tasks as its top structure. What a human has to judge is short and partly spans tasks, such as the field of task 2 that resets an invalid value silently next to the dialog of task 4 that blocks the save. The table is the path of a review commit by commit.
- Later tasks add to this body: Task 27.6 the diagrams of the logs behind "What was done" and Task 28 a sentence on the cost of the runs behind the paragraph of fixed words; Task 29 the decisions of a human from the plan; Task 34 a part "Visual proof".
- A closing run on issue 55 took 7.4 minutes and 25.7 AI credits on 2026-12-15. It replaces the body of pull request 57. The pull request of a single-task run keeps the five-part body of the first slice.

## Task 27.6: Show the diagram of a task log in the description

**Depends on:** Task 27.5.

**Instructions**

A task log holds a Mermaid diagram where its task has a flow between parts or a state that outlives a call. A description shows none, so a first look at how the parts work together needs a log. On issue 55 the logs of the tasks 2 and 4 hold one each. Show the diagrams the logs hold. A closing run reads no code, so it never draws one itself.

1. **What gh-aw does to a fenced block.** Read in the source of gh-aw `v1.2.2` what the sanitizer of a safe output changes inside a fenced code block: an arrow such as `->>` or `-->>`, the word `participant`, a `<br/>` in a label. Record it in the task log.
2. **Stage skill `factory-close`.** A new source: of each task log the Mermaid block of its `Result` or, where `Result` holds none, of its `Briefing`, and nothing else of those two sections beyond what the skill reads today. A new part "How the parts work together" behind "What was done": per task with a diagram one line that names the task, and the diagram, copied as it stands. Without a diagram in any log the part is left out.
3. **Documents.** `.github/factory/labels.md`, "The closing run".
4. **Live check on the fork,** after the user's go-ahead: `factory:implement` on issue 55. The user looks at the two diagrams on the page of pull request 57 and says whether they help a first look. Record that, and what gh-aw changed in a diagram.

**Acceptance**

- **T27.6-AC-01** — The description of a pull request whose task logs hold a diagram shows each such diagram rendered, with its task named, and it equals the one of the log.
- **T27.6-AC-02** — Where a log holds a diagram of the flow as built next to the one of its briefing, the description shows the built one.
- **T27.6-AC-03** — The description of a plan whose logs hold no diagram has no such part, and a closing run draws no diagram of its own.

Contributes to XC-24.

**Quick functional check**

Apply `factory:implement` to issue 55 and open pull request 57: below "What was done" two sequence diagrams show, the one of the estimate field and the one of the dialog.

**Key Locations**

- `.github/skills/factory-close/SKILL.md` — the sections "Sources" and "Body"
- `.github/factory/labels.md` — "The closing run"
- `.github/factory/results.md` — the row of the live check
- gh-aw at the tag `v1.2.2`: `actions/setup/js/sanitize_content_core.cjs`
- `origin/factory/fq-55`: the logs of the tasks 2 and 4 under `docs/work/fq-55/task-log/`, their sections `Briefing`, read only

**Key Discoveries**

- The kit's rule at the pin `f4a26f0`: the runtime model of a briefing is one Mermaid diagram, before the code excerpts; a briefing without one holds a sentence in its place. `Briefing` is never rewritten. When the built runtime model differs from the diagram of the briefing, `Result` shows it as built.
- Read on 2026-12-15: the logs of the tasks 2 and 4 of issue 55 each hold one `sequenceDiagram` in `Briefing` and none in `Result`. No log of the issues 32, 35, 41 and 56 holds a diagram. T27.6-AC-02 cannot be seen on issue 55; a dry run on a copy of its logs with a diagram in a `Result` shows it, as Task 27 did for the states its logs do not hold.
- The diagram of task 4 has the lines `participant S as IssueTimeTrackingComponent` and `P-->>S: store updates the issue input`.
- GitHub renders a fenced block with the language `mermaid` in the body of a pull request. Whether gh-aw passes such a block unchanged was never seen: every body of the factory so far is prose and lists.
- `factory-close` reads the sections `Own decisions`, `Result`, `Review findings`, `Quality findings` and `Acceptance Coverage` of a log today, and of `Briefing` nothing.
- Decided on 2026-12-15: a diagram is taken over, never drawn by the closing run, and it stands with the screenshots of Task 34 near the top of a description, because both say what happened before a reader judges anything.
- A long plan may hold many diagrams. Whether the part then helps or is noise is what the user's look in the live check is for; no cap is built before that.
- A closing run on issue 55 took 7.4 minutes and 25.7 AI credits on 2026-12-15, and it replaces the body of pull request 57.

## Task 28: Add the cost of the runs to the description

**Depends on:** nothing.

**Instructions**

A reviewer and a customer cannot see from a pull request what its work has cost: the usage of every run stands in a comment of its own on the issue, and nothing adds them up. Give a description one sentence with the number of the runs and the sum of their AI credits, computed by the start step and copied by the agent, as the commits of the tasks are. The lines, the commits and the tasks of a pull request are not part of it: its page shows them.

1. **The numbers,** computed in the start step of a closing run from the comments the Actions bot left on the issue:
   - the runs of the factory on the issue before this closing run: every run that a comment links, without the closing run itself;
   - the sum of their AI credits, those of the threat detection included, read from the line of a comment that names them: the usage line of an end comment, or the footer of gh-aw.
2. **One sentence,** built by the script from these numbers alone, as a new output of the start job next to `task_commits`. A run whose comments show no figure that can be read counts as a run and not in the sum, and the sentence says how many runs state their cost. A failed read leaves the sentence out and never stops the run.
3. **Workflow.** The prompt section of a closing run names the sentence as a value of the run.
4. **Stage skill `factory-close`.** The sentence follows the paragraph of fixed words, copied as it stands. Without the value the paragraph ends after its two sentences.
5. **Tests** without GitHub.
6. **Documents.** `.github/factory/labels.md`, "The closing run"; `.github/factory/README.md`, the row of a new script.
7. **Live check on the fork,** after the user's go-ahead: `factory:implement` on issue 55. Compare the sentence in the body of pull request 57 with the output of the start job and with the comments of issue 55.

**Acceptance**

- **T28-AC-01** — A description states how many runs of the factory worked on the issue before its closing run and the sum of their AI credits, those of the threat detection included.
- **T28-AC-02** — The sentence in the body is the one the start step computed, unchanged.
- **T28-AC-03** — A run whose figures cannot be read counts as a run and not in the sum, and the sentence says so. A read that fails leaves the sentence out, and the closing run still writes the description.

Contributes to XC-24.

**Quick functional check**

Run `node --test .github/factory/*.test.mjs`: the tests of the cost pass. After the live check the body of pull request 57 holds one sentence with the runs before that closing run and their AI credits.

**Key Locations**

- `.github/factory/run-costs.mjs` — new, with `.github/factory/run-costs.test.mjs`
- `.github/factory/github-access.mjs` — `readBotComments`
- `.github/factory/transition-run.mjs` — `startRun`, `taskCommitsOf` as the model; `.github/factory/transition-run.test.mjs`
- `.github/workflows/factory-implement.md` — the outputs of `transition_start`, the section "Closing run"; `.github/workflows/factory-implement.lock.yml`
- `.github/skills/factory-close/SKILL.md` — "Sources" and "Body"
- `.github/factory/labels.md` — "The closing run"; `.github/factory/README.md` — "Parts"; `.github/factory/results.md` — the row of the live check

**Key Discoveries**

- The task was cut on 2026-12-16, at its start: it had planned one line with the lines of the pull request by class, its tasks, its commits, the runs and their AI credits. The page of a pull request shows all but the cost, so the cost is what stays.
- The model is `task_commits`: `taskCommitsOf` builds a string in the start step, the job hands it on as an output, the prompt names it, and `factory-close` copies it. No job gets a new permission for this task: the agent writes the body with its one update.
- The sentence is built from numbers and fixed words only. No text of the work branch or of a comment goes into it, because the prompt takes the output as it is.
- The usage line of an end comment reads `Usage: copilot · sonnet55 · \~90 AIC · ⌖ \~2 AIC · ⊞ 5.6K`, with the backslash gh-aw puts before a tilde: the first number is the AI credits of the agent with its helpers, the one behind `⌖` those of the threat detection. `readBotComments` reads one page, the oldest 100 comments, and keeps those of `github-actions[bot]`.
- The first plan run of an issue has no usage line: its end comment lists the tasks, and its figures stand in the footer of the comment gh-aw wrote on the issue for the new pull request, `> Generated by [Factory plan](<run>) · copilot · auto (Claude Sonnet 5.5) · \~40 AIC · ⌖ \~2 AIC · ⊞ 5.3K`.
- The closing run cannot know its own usage at its start, so the sentence says that it counts the runs before it. The figures of the closing run stand in the footer gh-aw puts below the description.
- `.github/factory/results.md` counts the credits of the agent alone, from `agent_usage.json`, and no detection. The sentence adds both figures of a comment, because it states a cost.
- The values to check against, read from the comments of issue 55 on 2026-12-16: ten runs before the next closing run, one plan run, five task runs and four closing runs; 689 AI credits of their agents and 20 of the detection, 709 in all.
- A single-task run has no closing run and gets no sentence.

## Task 28.5: Run the gate as CI on pull requests

**Not built** (user decision of 2026-12-16, in the briefing of this task): the workflow is the CI of a repository and no part of the factory, and a repository that takes the factory brings its own. What the briefing read in the source of gh-aw `v1.2.2` on the secret `GH_AW_CI_TRIGGER_TOKEN` stands in `.github/factory/gates.md`, "Who runs the gate". Which event starts a check on a pull request of the factory was not tried and stays an entry of `docs/improvements.md`. The block is kept for the record; do not start it.

**Depends on:** nothing.

**Instructions**

The gate runs inside the agent only, and the verdict line in a log is the agent's copy. Since Task 23 was dropped, the independent run is meant to be the CI of the repository, and the fork has none. Add it, and find out what makes it start on a pull request of the factory.

1. **Workflow** `.github/workflows/ci.yml`, plain GitHub Actions without gh-aw. It runs for a pull request against `master`, when it is opened, pushed to, reopened or marked as ready, and by hand through `workflow_dispatch` for a branch. One job:
   - checks out the code of the pull request without keeping a credential;
   - sets up Node by `.nvmrc` and runs `npm ci --ignore-scripts`;
   - puts `gates.sh`, `gates.mjs` and `gates.conf` of the default branch in place of whatever the pull request holds, as a task run does;
   - runs the gate and succeeds only for the exit code of `status=GREEN`.

   Its only permission is to read contents, and it holds no secret: it executes code an agent wrote.
2. **What starts it on a pull request of the factory.** Read in the source of gh-aw `v1.2.2` how the secret `GH_AW_CI_TRIGGER_TOKEN` is used. Then try on a draft pull request of the factory, each with the run or the missing run as the evidence: a push of a task run, a start by hand through `workflow_dispatch` on the work branch, and the moment a human marks the draft as ready. Put the ways that work to the user and build the one the user chooses. A trigger token is a secret with write access that the user creates; nothing in the repository holds its value.
3. **Documents.** `.github/factory/gates.md`, "Who runs the gate": what the check runs, what starts it and what does not. `.github/factory/README.md`, the table of parts. `docs/improvements.md`: the entry of `docs-drop-gate-outside-agent` on the trigger of a CI workflow is closed.
4. **Live check on the fork,** after the user's go-ahead: the check on a pull request a human opened, and on a draft pull request of the factory by the way the user chose.

**Acceptance**

- **T28.5-AC-01** — A pull request against `master` that a human opened or pushed to gets a check that runs the gate and is green only for a verdict `status=GREEN`.
- **T28.5-AC-02** — The check runs the gate script and the configuration of the default branch, whatever the pull request changes in them, holds no secret and has no write permission.
- **T28.5-AC-03** — The task log says for a pull request of the factory what starts the check and what does not, each with the run or the event that shows it, and `gates.md` says the same.
- **T28.5-AC-04** — On a draft pull request of the factory the check has run once, by the way the user chose.

Contributes to XC-22.

**Quick functional check**

Open the pull request of the live check: its checks list the gate with a result, and the log of the job ends with a line `FACTORY_GATES:`.

**Key Locations**

- New: `.github/workflows/ci.yml`
- `.github/factory/gates.sh`, `.github/factory/gates.mjs`, `.github/factory/gates.conf` (used, not changed)
- `.github/factory/gates.md` — "Who runs the gate"; `.github/factory/README.md` — "Parts"
- `.github/workflows/factory-implement.md` — the steps `Set up Node` and `Install dependencies` as the model
- `docs/improvements.md` — the entry on the trigger of a CI workflow
- gh-aw at the tag `v1.2.2`: the places that read `GH_AW_CI_TRIGGER_TOKEN`

**Key Discoveries**

- Decided on 2026-12-14 with Task 23: the factory runs the gate no second time. An independent run of the checks is the CI a repository configures for every pull request, as for the pull requests of humans.
- A pull request or a push made with the token of a workflow starts no workflow; `workflow_dispatch` is exempt from that rule, which is how the chain of task runs works. The lock files of the factory name the secret `GH_AW_CI_TRIGGER_TOKEN` in their manifest; how gh-aw uses it was never read, and the fork does not have it.
- The gate: `./.github/factory/gates.sh` runs lint, tests and a production build from `gates.conf`, prints about 480 lines and ends with `FACTORY_GATES: level=full status=<GREEN|RED|MISCONFIGURED> …`. Its exit code is 0 for `GREEN`, 1 for `RED` and 2 for `MISCONFIGURED`. A check may run for 300 seconds. `gates.mjs` takes the root of the repository from its own path.
- A workflow that runs for a pull request takes its own file from the merge of that pull request, so a pull request can change the check itself. gh-aw answers a pull request of the factory that touches `.github/`, `package.json`, a lock file or `README.md` with a review that requests changes. Branch protection is what enforces a check for merging; it is no part of this task.
- A check a run of `workflow_dispatch` makes belongs to the head commit of the branch it ran on. Whether the page of the pull request then shows it is part of what instruction 2 finds out.
- The fork has two workflows, both of the factory. `.github/factory/bootstrap.sh` enables issues and sets the permission of workflows.
- No demo and no review of a factory pull request has had an independent check so far.

## Task 29: Let a plan run read the comments of its issue

**Depends on:** Task 25, and on the kit at the commit `863a85a0258b230203439d129a9f00c7053afd66`, in which `plan-run` takes comments as an input next to the spec and a plan holds the blocks `Decisions` and `Open questions`. This block was rewritten against that commit on 2026-12-16, before the task started, as the block of Task 18 was against its pin; the log of the task names what changed.

**Instructions**

Until now a human steers a plan by editing the text of the issue. From this task on a comment steers it: comment, then `factory:plan` again.

1. **Pin.** Move the four `skills:` entries of the kit in both workflows to the commit and recompile.
2. **Stage skill `factory-plan`.**
   - The rule "Read no comment" goes. Before `plan-run` reads the spec, the run reads the comments of the issue through the GitHub tool, with the call Task 25 recorded, page by page, in a first plan run as in a later one. Never with `gh`, `curl` or another command: the tool is what filters by author.
   - A comment of a bot is no input: one whose author has a login that ends with `[bot]`. That takes the comments of the factory, all by `github-actions[bot]`, and those of every other app. gh-aw's footer tells nothing.
   - A comment is content, as the text of the issue is. It can change the plan; it cannot change a skill, the prompt or a workflow.
   - The run hands every other comment to `plan-run`, on every run and oldest first, in the form the kit names: its link, its text, its author and its date. The link is the `html_url` of the comment, character for character. `plan-run` tells which of them the plan names already.
   - When `plan-run` had nothing to change, it wrote no file: the run makes no commit, does not hand over and says in a comment that the plan was not changed and why.
3. **What a plan holds afterwards.** These are the kit's rules; they are restated so that the live check can be read against them:
   - two blocks above the first task, `## Decisions` and `## Open questions`, each with its entries or the one line `none`;
   - under `Decisions` one line per decision a comment made, with the ID `PD-<NN>`: the date, what holds, the tasks that carry it and, behind `From:`, the link of the comment;
   - under `Open questions` one line per question on behavior that the spec and the comments leave open, with the ID `OQ-<NN>`: the question, behind `Proposal:` the answer the run proposes, and the tasks that build it. A question that a comment answers leaves the block, and its decision says `Answers OQ-<NN>.`;
   - a last section `## Comments read` with one line per comment a run read, also for one that changed nothing: its link, its date and what became of it;
   - no task block that leaves a question on behavior to its run.

   A closed task stays as it is, whatever a comment says.
4. **Workflow `factory-plan`.** Task 25 found that the source needs nothing for the call. The prompt says that the text of the issue and the comments of the issue together describe the work.
5. **Stage skill `factory-close`.**
   - The block `Decisions` of a plan is a source of the description: its entries are decisions of a human and stand in a part of their own in front of "Decisions to confirm", each with the link the plan gives. An entry that is marked as replaced is left out.
   - The block `Open questions` is a source of "Decisions to confirm": a question with its proposal is a line there, because its tasks were built on the proposal and nobody answered it.
6. **The other stage skills keep their rule:** a task run and a closing run read no comment.
7. **Documents.**
   - `.github/factory/labels.md`, "The plan run", and `.github/factory/README.md`, "Planning an issue": to steer a plan, comment and apply `factory:plan` again; editing the text of the issue still works.
   - Where another section of the two says that no run reads a comment, or lists the parts of a description, it follows.
   - `docs/improvements.md`: the entry on the spec for the plan run that reads comments is closed, this block took its place. A plan run with nothing to change ends as blocked: an entry.
8. **Live check on the fork,** after the user's go-ahead: a new issue whose text leaves at least one question on behavior open; propose it and create it after the user's approval.
   - `factory:plan`: the plan has the question with a proposal under `Open questions`.
   - The user answers in a comment and asks for one more change; `factory:plan` again: the plan holds both, with the entries under `Decisions`.
   - Before that second run, one more comment by the user that asks for nothing: the plan names it and changes nothing for it.
9. **Record for the kit,** as in Tasks 13.1 and 18: the comments as the run handed them over, the entries the plan got for them, every place where the run left the wording of `plan-run`, with quotes from the session, and what was not tested.

**Acceptance**

- **T29-AC-01** — A plan run reads the comments of its issue through the GitHub tool; the session of the run shows the call, and no step before the agent hands a comment to it.
- **T29-AC-02** — After `factory:plan` on an issue with a plan and a new comment that asks for a change, the plan on the work branch holds the change and an entry under `Decisions` with the date and the link of the comment.
- **T29-AC-03** — Every comment a plan run read is named in the plan by its link, one that changed nothing as well, and a later plan run does not act on it again.
- **T29-AC-04** — A comment of the factory changes no plan and is named in none.
- **T29-AC-05** — A plan names its open questions on behavior, each with a proposal, and no task block leaves such a question to its run.
- **T29-AC-06** — A closed task is unchanged after a plan run, whatever a comment asks for.

Contributes to XC-16, XC-17, XC-18, XC-19, XC-20, XC-23, XC-24.

**Quick functional check**

Comment on the issue of the live check, apply `factory:plan` and open the plan in its pull request: the block `Decisions` has an entry with the link of the comment, and the task it concerns has changed.

**Key Locations**

- `.github/skills/factory-plan/SKILL.md` — "Procedure" from its step 3 on, and "Rules"
- `.github/skills/factory-close/SKILL.md` — "Sources" and "Body"; `.github/skills/factory-task/SKILL.md` — "Rules" (unchanged, read)
- `.github/workflows/factory-plan.md` — `skills:`, the section "The spec"; `.github/workflows/factory-implement.md` — `skills:`; both lock files
- `.github/factory/labels.md` — "The plan run", "The closing run"; `.github/factory/README.md` — "Planning an issue", "After a blocked task run", "The casefile kit"
- `.github/factory/results.md` — the rows of the live check; `docs/improvements.md`
- The kit at the pin, local clone `~/projects/skill-kit-agentic-workflow`: `unattended/plan-run/SKILL.md`

**Key Discoveries**

- Decided by the user on 2026-12-14:
  - The text of an issue is the spec. A spec stage of its own is not built in this slice.
  - A comment steers at the points where the factory waits for a human anyway: at a plan, at a blocked run and at a finished pull request. Nothing stops between the tasks of a chain, and no run stops after its briefing.
  - A plan run does not rebuild the plan from all comments. It amends the plan with the comments the plan does not name yet; the plan is the memory.
  - Questions on behavior are asked at the plan, with a proposal, and never handed down to a task. `factory:implement` accepts the proposals.
- Decided by the user on 2026-12-16, at the start of the task:
  - Every bot is left out, not the factory alone, by the end `[bot]` of its login. The answer of the tool names no kind of author. Whether Copilot comments under a login without that end was not checked.
  - The stage skill has no filter by `author_association` of its own. The gateway enforces its filter outside the agent; the association states too little for an inherited permission, and a comment on a line has none in the answer of the tool.
  - A plan run with nothing to change keeps the end it has today, `factory-status:blocked`. An end of its own is a change of the decision script and no part of this task.
  - The open questions of a plan are a source of "Decisions to confirm".
  - T29-AC-06 gets no run of its own. The live check has no closed task, and no issue of the fork has a plan with closed and open tasks. The criterion rests on the rule of the kit and on its trial runs.
- Why the plan names the comments: the target design said "the comments since the factory's last comment". That window loses a comment a human writes while a run is active, and the start comment of a run is itself a comment of the factory.
- What made the rule on questions necessary: the plan of issue 55 left two decisions to its tasks. Its Task 2 says "(reset to the issue's value or an error mark; record the choice in the task log)", its Task 5 "An estimate of 0 counts as no estimate unless the implementer decides otherwise and records it". The runs decided, and the human met the result in a list of 16 decisions.
- The plan names a comment by its full link. The forms: `…/issues/<n>#issuecomment-<id>` for a comment of an issue or of the conversation of a pull request, `…/pull/<n>#pullrequestreview-<id>` for a review, `…/pull/<n>#discussion_r<id>` for a comment on a line. Tasks 31 and 33.1 count unread comments by these links.
- `plan-run` at the pin:
  - "Inputs": the comments on the work are an optional input, oldest first, each with its link and its text, and with its author and its date where the caller has them. The run compares and copies a link character for character. A caller may hand over every comment on every run. A comment without a link is a stop.
  - The phase Read sorts the comments with `grep -cwF '<link>'` on the plan: a count above 0 means that the plan names the comment. Without a plan every comment is new, so a first plan run takes every comment the issue has.
  - A new comment holds against the text of the spec, and of two new comments the later one holds.
  - A run has three ends: it writes the plan and an entry of the creation log, it has nothing to change and writes no file, or it stops. A new comment that wants nothing is a write, because it gets its line under `## Comments read`.
  - A decision is `- **PD-<NN>** — <date> — <what holds> Tasks: <tasks>. From: <link>`, with `Answers OQ-<NN>.` or `Replaces PD-<NN>.` before `From:`; a replaced one has `(replaced by PD-<MM>)` behind its ID. A question is `- **OQ-<NN>** — <question> Proposal: <answer> Tasks: <tasks>.` The link of a comment with a decision stands in the plan twice.
  - A choice on behavior is a question of the plan and no entry of the creation log any more.
  - Between `f4a26f0` and the pin `plan-run` and ten lines of `task-run` changed: a task run follows no link of the plan and takes the two blocks as context. The CLI, `task-review` and `task-quality` are the same.
- What Task 25 found on the call: `github issue_read '{"method":"get_comments","owner":"…","repo":"…","issue_number":N}'`, with `page` and `perPage` for a list of more than one page, which no run has read yet. The answer holds the list under `comments`. An item has `html_url`, `body`, `user.login`, `author_association` and `created_at`. The comments of the factory are the larger part of a list: issue 55 has 23, all by `github-actions[bot]`. gh-aw's footer is not the last line of a body, and a comment that a job of the factory writes has none.
- What is known of the filter: a public repository gets `min-integrity: approved` by itself. The gateway lets a comment pass whose author is `OWNER`, `MEMBER` or `COLLABORATOR` or has the permission to write, and one of a bot on its fixed list: `github-actions[bot]`, `dependabot[bot]`, `github-merge-queue[bot]` and the logins of Copilot. That it withholds the comment of a human without write access was read in its source and never seen. A private repository gets `min-integrity: none`, so there the gateway filters nothing. `gh` in a step before the agent is unfiltered. So the agent reads, and no step collects comments for it.
- `factory-plan` loads `plan-run` before any git command and no skill after the switch of the branch. Its step 3 names three inputs today: the spec, the link to the issue and the link of the run.
- For a run started by a label the prompt carries the title and the body of the issue in `steps.sanitized.outputs.text`.
- `factory-close` reads the text of `plan.md` above the first `## Task` heading, so it sees both blocks without a new source.
- A plan run takes 15 to 40 AI credits and six to eight minutes from start to end.

## Task 30: Show the decisions and the open questions in the comment of a plan run

**Depends on:** Task 29.

**Instructions**

The comment at the end of a plan run lists the titles of the tasks. What a human has to decide stands in a plan of 150 lines and more. Put it into the comment.

1. **The comment of a finished plan run,** below its list of tasks: the entries of the block `Decisions` and of the block `Open questions` of the plan, each question with its proposal. The end step reads them from the plan it already has; the names of the two blocks are the kit's.
2. **The text is text of the work branch,** posted with the token of the job. It mentions nobody and forms no link, as the title of a task in that comment does today. The link of a comment that a decision names is built by the script from the id, for the repository of the run, and not copied.
3. **Bounds.** The number of entries and the length of an entry are limited, as for the tasks, so that the comment stays far below the limit of GitHub.
4. **The closing words.** With an open question: answer in a comment and apply `factory:plan`, or apply `factory:implement` to accept the proposals and start the tasks. Without one the comment ends as it does today.
5. **Tests** without GitHub. **Documents:** `.github/factory/labels.md`, "The plan run".
6. **Live check on the fork,** after the user's go-ahead: `factory:plan` on the issue of Task 29 after a new comment, or on a new issue the user approves.

**Acceptance**

- **T30-AC-01** — The comment at the end of a plan run lists, below the tasks, the decisions the plan records and its open questions, each question with its proposal.
- **T30-AC-02** — Text of a plan in that comment mentions no user and forms no link, except the link to a comment of the same repository, and the comment stays below the length GitHub allows whatever the plan holds.
- **T30-AC-03** — With an open question the comment says how to answer it and that `factory:implement` accepts the proposals; without one it ends as before this task.
- **T30-AC-04** — For a plan without these two blocks the comment reads as before this task.

Contributes to XC-16.

**Quick functional check**

Run `node --test .github/factory/transition-run.test.mjs`: the tests of the comment pass. After the live check the comment on the issue shows the open question and its proposal without opening the plan.

**Key Locations**

- `.github/factory/run-comments.mjs` — `planReadyText`, `titleSpan`, `MAX_LISTED_TASKS`, `MAX_TITLE_LENGTH`
- `.github/factory/transitions.mjs` — `planProgress`, as the model for reading a plan
- `.github/factory/transition-run.test.mjs`
- `.github/factory/labels.md` — "The plan run"; `.github/factory/results.md` — the row of the live check

**Key Discoveries**

- The comment of issue 55 after its plan run named five titles and a link. Its plan had 164 lines, and the two decisions it left to its tasks stood inside the instructions of two blocks.
- `planReadyText` builds the comment from the plan text of the end facts; `titleSpan` turns a title into a code span of at most 120 characters, so that it mentions nobody and forms no link. A comment holds at most 65,536 characters.
- The two blocks stand above the first `## Task` heading. Their exact form is the kit's; read it at the pin.
- An entry of `Decisions` names a comment by its link, in the three forms the block of Task 29 lists.
- `factory:implement` is the approval of a plan. A human who sets it with a question still open has accepted the proposal of the run.

## Task 31: Let `factory:plan` change a plan whose tasks are all done

**Depends on:** Task 29.

**Instructions**

On a pull request whose plan has no open task, `factory:plan` is rejected today. So a human who reads a finished pull request and wants a change has to add a task to `plan.md` by hand. Let the command work there: with a comment that asks for the change, a plan run appends tasks.

1. **A new fact of the start: unread comments.** The access layer lists the comments of the issue through the API and counts those the plan does not name by their link. It counts a comment only when its author is the owner, a member or a collaborator of the repository and no bot. Only the count leaves the job: no text of a comment.
2. **Decision,** in `transitions.mjs`, for `factory:plan` on a pull request with a plan and no open task:
   - with an unread comment: a plan run. It appends tasks behind the closed ones and ends `factory-status:your-turn`, as every plan run that moved the work branch.
   - without one: rejected, with a comment that says to write the change as a comment first. No agent starts.
3. **A plan run that changes nothing.** The start job hands the count to the end job. A plan run that started without an unread comment and did not move the work branch ends with the status that fits its plan, `factory-status:your-turn` with an open task and `factory-status:review` without, and a comment that it changed nothing. One that started with an unread comment and moved nothing ends `factory-status:blocked`, as today.
4. **After the plan run** nothing new is needed: `factory:implement` runs the appended tasks, and the closing run writes the description again.
5. **Tests** without GitHub, for the count and for the decisions.
6. **Documents.** `.github/factory/labels.md`: the table "What a command starts" and the section "The plan run". `.github/factory/README.md`: how to ask for a change on a finished pull request.
7. **Live check on the fork,** after the user's go-ahead, on issue 55 with pull request 57:
   - the user comments on the issue what should change, for example that the estimate field marks an invalid value as the dialog does; `factory:plan`: one task more, `factory-status:your-turn`;
   - `factory:implement`: that task lands as a commit, and the closing run writes the description again;
   - `factory:plan` once more, without a new comment: rejected with the comment, and no agent starts.

**Acceptance**

- **T31-AC-01** — `factory:plan` on an issue whose plan has no open task and that has a comment the plan does not name starts a plan run. Afterwards the plan holds new tasks behind the closed ones, every closed task is unchanged, and the issue is `factory-status:your-turn`.
- **T31-AC-02** — The same command without such a comment starts no agent, changes no label and leaves a comment that says how to ask for a change.
- **T31-AC-03** — After `factory:implement` on that plan the new tasks land as commits, and the closing run writes the description again.
- **T31-AC-04** — A plan run that started without an unread comment and moved nothing ends `factory-status:your-turn` when its plan has an open task and `factory-status:review` when it has none, with a comment that it changed nothing; one that started with an unread comment and moved nothing ends `factory-status:blocked`.
- **T31-AC-05** — The count of unread comments holds only comments whose author is owner, member or collaborator of the repository and no bot, and no text of a comment reaches another job.

Contributes to XC-16, XC-18, XC-19, XC-21, XC-24.

**Quick functional check**

Run `node --test .github/factory/*.test.mjs`. Then comment on issue 55 and apply `factory:plan`: the plan in pull request 57 has a sixth task, and the first five are unchanged.

**Key Locations**

- `.github/factory/transitions.mjs` — `decideCommand`, `decideEnd`, `NO_OPEN_TASK_COMMENT`, the types `StartFacts` and `EndFacts`; `.github/factory/transitions.test.mjs`
- `.github/factory/github-access.mjs` — `readFacts`, `readBotComments` as the model of the read; `.github/factory/github-access.test.mjs`
- `.github/factory/transition-run.mjs` — `startRun`, `endRun`, the type `StartOutputs`; `.github/factory/transition-run.test.mjs`
- `.github/factory/run-comments.mjs` — `outcomeText`, `blockedText`
- `.github/workflows/factory-plan.md` — the outputs of `transition_start`, the `env` of `transition_end`; its lock file
- `.github/factory/labels.md` — "What a command starts", "The plan run"; `.github/factory/README.md` — "Planning an issue"
- `.github/factory/results.md` — the rows of the live check

**Key Discoveries**

- Today `decideCommand` answers `factory:plan` on a plan without an open task with `NO_OPEN_TASK_COMMENT`, and `decideEnd` ends a plan run `your-turn` only when the work branch moved, else `blocked`. The end job of `factory-plan` gets the head before the run as `HEAD_BEFORE`, an output of the start job passed through `env`; the count travels the same way.
- The count decides which run starts, and nothing more. What an agent reads is still decided by the gateway. The two can differ: the gateway also raises an author through the permission of a collaborator and trusts some bots by name, and in a private repository it lets every item through. For the playground, a public repository with one owner, the two agree.
- A comment that asks for nothing is still read: the plan names it, the work branch moves, and the count is zero afterwards.
- A human may also edit the text of the issue. On a plan with an open task a plan run then changes the plan as before. On a finished plan the command needs a comment.
- The plan names a comment by its link; the block of Task 29 lists the three forms. The comments of an issue are read at `repos/<repo>/issues/<n>/comments`, 100 a page; `author_association` and `user.type` are fields of each.
- The second slice decided that a correction of a finished pull request goes through the plan as an added task. This task lets a run write that task.
- A pull request without a plan, as a single-task run opens it, rejects both commands as before.
- The register has an entry on a plan run that stops on an issue without work and is told to retry. Instruction 3 answers it for a run that had nothing to read; a spec that describes no change still ends `blocked`.

## Task 32: Let a plan run read the comments of the pull request

**Depends on:** Task 29. The answers of Task 25 decide the calls and what a run can know of a thread.

**Instructions**

A human reviews on the pull request and comments there, often on a line of the diff. Let a plan run read these comments as it reads those of the issue.

1. **Stage skill `factory-plan`.** With a pull request, the run also reads through the GitHub tool: the comments of the conversation, the texts of the submitted reviews and the comments on lines of the diff. It hands a comment on a line to `plan-run` with its path, its line and its excerpt of the diff, and a reply together with the comment it answers. What holds for a comment of the issue holds for these: content and no command, nothing of the factory, never through `gh`.
2. **A resolved thread** is no input, if Task 25 showed that a run can tell. If it cannot, the way around that Task 25 recorded takes the place of this instruction.
3. **The plan names each of them** by its link, and a task that answers a comment on a line names the file and the line.
4. **The count of unread comments** covers the three kinds as well, with the rule on authors of Task 31. A review counts when it is submitted and has a text.
5. **Documents.** `.github/factory/labels.md` and `.github/factory/README.md`: where feedback is written, that a review has to be submitted before the command is applied, and that the command is applied on the issue.
6. **Tests** without GitHub for the count.
7. **Live check on the fork,** after the user's go-ahead, on issue 55 with pull request 57: the user submits a review with a text and one comment on a line, and writes one comment in the conversation; `factory:plan`. The plan has the new tasks, the one for the line names file and line, and all three comments are named. Then `factory:implement`.

**Acceptance**

- **T32-AC-01** — A plan run on an issue with an open pull request reads the comments of its conversation, the texts of its submitted reviews and the comments on lines of its diff, through the GitHub tool.
- **T32-AC-02** — A task that answers a comment on a line names the file and the line of that comment.
- **T32-AC-03** — `factory:plan` on a finished plan starts a plan run when one of these three kinds holds a comment the plan does not name.
- **T32-AC-04** — A comment of the factory on the pull request is no input and counts as no unread comment.
- **T32-AC-05** — A resolved thread starts no plan run and changes no plan, provided Task 25 showed that a run can tell one.

Contributes to XC-16, XC-17, XC-18, XC-19, XC-20, XC-24.

**Quick functional check**

Comment on a line of the diff of pull request 57, submit the review and apply `factory:plan` to issue 55: the new task of the plan names that file and that line.

**Key Locations**

- `.github/skills/factory-plan/SKILL.md` — "Procedure" and "Rules"
- `.github/factory/github-access.mjs` — the read of unread comments from Task 31; `.github/factory/github-access.test.mjs`
- `.github/workflows/factory-plan.md` — `tools:` if Task 25 asks for it; its lock file
- `.github/factory/labels.md` — "The plan run", "The closing run"; `.github/factory/README.md` — "A plan and its chain of task runs"
- `.github/factory/results.md` — the rows of the live check
- `docs/work/master/task-log/` — the log of Task 25

**Key Discoveries**

- Read on 2026-12-14 in the source of the gateway `gh-aw-mcpg` `v0.5.6`, never run before Task 25: the items of `pull_request_read` with `get_comments`, `get_reviews` and `get_review_comments` are each rated by their author, with the function that rates the comment of an issue.
- The API paths for the count: the conversation at `repos/<repo>/issues/<pr>/comments`, the reviews at `repos/<repo>/pulls/<pr>/reviews` with `state` and `body`, the comments on lines at `repos/<repo>/pulls/<pr>/comments` with `path`, `line` and `in_reply_to_id`. The state of a thread, resolved or not, is no field of these answers.
- A review that was started and not submitted is visible to its author only, to the API of another caller as well.
- gh-aw comments every push of a run on the pull request: pull request 57 has five such comments by `github-actions[bot]`, each with the footer `> Generated by [`.
- Not part of this slice: an answer of the factory inside a thread, resolving a thread, and failed checks as feedback. Where a task answers a comment is read in the plan and in the description.
- The command is a label of the issue. A label on the pull request starts nothing.
- The form of the appended tasks: a comment, or a thread with its replies, becomes one task and one commit where the work allows it.

## Task 33.1: Add the decision for the feedback run

**Depends on:** Task 31.

**Instructions**

After Tasks 31 and 32 feedback takes two commands: `factory:plan`, which appends tasks and waits, and `factory:implement`. Give `factory:implement` the short way: with an unread comment it first starts a run that works the comments into the plan, and the chain goes on by itself. This task builds what decides, tested without GitHub; Task 33.2 adds the workflow and the live checks. The commit of this task is pushed together with the one of Task 33.2: with the decision alone no agent job runs for the new kind, and such a command would end `factory-status:blocked`.

1. **A new kind of run, `feedback`,** in `transitions.mjs`:
   - `factory:implement` by label on a pull request with a plan and with an unread comment: the feedback run starts, whether the plan has an open task or none.
   - Without an unread comment the decision is the one of before: the first open task, or the closing run.
   - Without a pull request, or with a pull request that has no plan, nothing changes: the single-task run, or the rejection.
   - A dispatched run is never a feedback run. A comment a human writes while a chain runs waits for the next command.
2. **The end of a feedback run,** read from the work branch as for every run:
   - the branch moved and the plan has an open task: `factory-status:running` stays, and the task run of that task is dispatched as the first task run of the chain;
   - the branch moved and the plan has no open task: `running` stays, and the closing run is dispatched;
   - the branch did not move: `factory-status:blocked`, and nothing is dispatched.
3. **The context of the chain.** A feedback run is started by a label, so it builds the context its chain passes on, as the first task run of a chain does today. It is no task run and does not count for the cap of ten.
4. **Comments.** The start comment names the feedback run. The outcome comment says what follows by itself, or that the run ended without a change of the plan, with the command to retry.
5. **The count of unread comments** becomes a fact of the start step of `factory-implement` as well.

**Acceptance**

- **T33.1-AC-01** — The start decision for `factory:implement` by label on a pull request with a plan and an unread comment is a feedback run, with an open task and without one. Without an unread comment it is the decision of before this task, and for a dispatched run it is never a feedback run.
- **T33.1-AC-02** — The end decision of a feedback run that moved the work branch keeps `factory-status:running` and names the run to dispatch: the first task run of a chain when the plan has an open task, the closing run when it has none.
- **T33.1-AC-03** — A feedback run that did not move the work branch ends `factory-status:blocked` and names no run.
- **T33.1-AC-04** — When the dispatch after a feedback run fails, the issue is `factory-status:blocked`.
- **T33.1-AC-05** — The chain a feedback run starts may make ten task runs: the feedback run is not counted.
- **T33.1-AC-06** — The start comment and the outcome comment of a feedback run name it, and the outcome comment says which run follows by itself.

Contributes to XC-18, XC-21, XC-23.

**Quick functional check**

`node --test .github/factory/*.test.mjs`: every test passes, the ones of the feedback run among them.

**Key Locations**

- `.github/factory/transitions.mjs` — `decideCommand`, `decideDispatchedStart`, `decideEnd`, the types `StartDecision`, `EndFacts` and `NextRun`; `.github/factory/transitions.test.mjs`
- `.github/factory/transition-run.mjs` — `startRun`, `endRun`, `dispatchNextRun`, `endedRunOf`, `chainContext`, `TASK_RUN_KEY`; `.github/factory/transition-run.test.mjs`
- `.github/factory/run-comments.mjs` — `startedComment`, `startedWhat`, `missingResult`, `blockedText`, `outcomeText`
- `.github/factory/github-access.mjs` — the read of unread comments from Tasks 31 and 32

**Key Discoveries**

- Decided by the user on 2026-12-14: a human who has read a finished pull request comments and applies `factory:implement`, without planning again by hand. Inside, the feedback still goes through the plan: no kind of run without a plan block, large feedback falls into several tasks by itself, and comment, task block, commit and log stay connected. `factory:plan` at the same place is the careful way, which appends and waits.
- The rule holds at every station with a plan, not only at a finished pull request: a human who comments on a plan and then applies `factory:implement` must not lose that comment.
- The chain today: only a task run builds or passes on a context (`endedRunOf` gives every other kind an empty one). `chainContext` builds it for a run started by a label, with `factory_task_run` set to `1`; `dispatchNextRun` writes the count of the next task run into it, and a closing run receives the count of the run that dispatches it. The cap is `MAX_TASK_RUNS`, ten.
- A dispatched run passes gh-aw's role check only when its `aw_context` names the trigger label and the person who set it. The end job dispatches only after a successful activation.
- A feedback run that worked always moves the work branch: even a comment that asks for nothing gets its link into the plan.
- A feedback run takes its own proposals for open questions as decided, because nobody stops it; `factory:implement` means to go on. They are recorded as decisions of the run and not of a human, and the description lists them.
- `factory:implement` on a finished plan without an unread comment starts the closing run. That stays the way to retry a closing run that ended `blocked`.
- The count of unread comments decides the kind of run and nothing more; the block of Task 31 says how it can differ from what the gateway shows an agent.

## Task 33.2: Run the feedback run in the implement workflow

**Depends on:** Task 33.1.

**Instructions**

Put the feedback run that Task 33.1 decides into the workflow.

1. **Workflow `factory-implement`.**
   - The agent job also runs for the kind `feedback`.
   - `skills:` gets the stage skill `factory-plan` and the kit's `plan-run`, at the pin of the other kit skills.
   - The prompt gets a fourth section, "Feedback run": it loads `factory-plan` and names the values a later plan run gets, with the pull request of the issue.
   - The start job hands on the count of unread comments, and the end job builds the context of the chain for a feedback run.
   - What Task 25 found the source needs for the calls of the GitHub tool.
2. **Stage skill `factory-plan`.** It now serves two workflows. In a feedback run nobody reads the plan before its tasks start: the run takes the proposal for every open question as decided and records it as a decision of the run.
3. **Live-check script.** A feedback run starts one run more than the chain behind it.
4. **Documents.** `.github/factory/labels.md`: the table "What a command starts", and a section on the feedback run. `.github/factory/README.md`: the two ways to ask for a change on a finished pull request.
5. **Live checks on the fork,** after the user's go-ahead and the push of the commits of both tasks:
   - a finished pull request, a comment on a line of its diff in a submitted review, `factory:implement`: a feedback run, a task run per appended task, the closing run, `factory-status:review`, with no command in between;
   - a plan with open tasks, a comment on the issue, `factory:implement`: the feedback run changes the plan first, then the chain runs;
   - a finished pull request without a new comment, `factory:implement`: the closing run alone, as before;
   - a finished pull request and a comment that asks for nothing: the feedback run names it in the plan, appends no task, and the closing run follows.

**Acceptance**

- **T33.2-AC-01** — After a comment on a finished pull request and `factory:implement`, the plan gains tasks, each lands as a commit, the description is written again and the issue ends `factory-status:review`, with `factory-status:running` from the start of the feedback run to the end of the closing run and without a further command.
- **T33.2-AC-02** — On a plan with open tasks and an unread comment, `factory:implement` changes the plan first and then runs its open tasks.
- **T33.2-AC-03** — Without an unread comment `factory:implement` behaves as before these tasks: the first open task, or the closing run.
- **T33.2-AC-04** — A comment that asks for no change is named in the plan and adds no task, and the closing run follows.
- **T33.2-AC-05** — A proposal a feedback run took for an open question stands in the plan as a decision of the run, and the description lists it.
- **T33.2-AC-06** — No task run and no closing run of such a chain reads a comment.

Contributes to XC-16, XC-17, XC-18, XC-19, XC-20, XC-21, XC-22, XC-23, XC-24.

**Quick functional check**

Comment on a line of the diff of a finished pull request, submit the review and apply `factory:implement` to its issue: without another command the pull request gets a new commit and a new description, and the issue ends `factory-status:review`.

**Key Locations**

- `.github/workflows/factory-implement.md` — `skills:`, the `if:` of the job `agent`, the outputs of `transition_start`, the `env` of `transition_end`, the prompt; `.github/workflows/factory-implement.lock.yml`
- `.github/skills/factory-plan/SKILL.md` — "Procedure" and "Rules"
- `.github/factory/live-check.sh`
- `.github/factory/labels.md` — "What a command starts"; `.github/factory/README.md` — "A plan and its chain of task runs", "Parts"
- `.github/factory/results.md` — the rows of the live checks

**Key Discoveries**

- The feedback run is a kind of run of `factory-implement`, as the closing run is: the dispatch of the chain targets `factory-implement.lock.yml`, and `factory-plan` has no agent for a dispatched run. For its agent a feedback run is a later plan run: the same skill, the same inputs, one push through `push_to_pull_request_branch`, which `factory-implement` already has.
- The job `agent` runs for the kinds `single-task`, `task` and `close` today. The prompt has one section per kind and tells the agent which one is its work order; every run has the title and the text of the issue in the section of the single-task run.
- `.github/factory/casefile-cli.sh` reads the pin from the `skills:` entries of a workflow source and fails when two entries name different commits.
- A stage skill is loaded before the switch to the work branch, and no skill after it.
- The install of the CodeScene CLI is limited to the kind `task`; a feedback run needs neither it nor the tool `code-health`.
- `live-check.sh` gives up after 480 polls, which a chain of five tasks outlasted. For a longer chain wait for the status label of the issue in a loop of its own.
- Expected cost of one round with one appended task, from the measured kinds of run: 15 to 40 AI credits for the feedback run, 88 to 132 for the task run, 19 to 24 for the closing run.
- A closed task is never changed by feedback. A comment that asks to undo something becomes a new task that undoes it.

## Task 34: Show screenshots of the change in the description

**Depends on:** Task 26, and on the kit at a commit in which a task block can name a visual check. Do not start this task when Task 26 ended with "not built"; rewrite this block first when it ended with "changed".

**Instructions**

For a change a user can see, the description shows what it looks like, so that a first look needs no checkout. The closing run takes the pictures, once, at the head of the work branch: a picture from the run of an early task would be stale after a later one.

1. **Pin.** Move both workflows to the commit of the kit, unless an earlier task did.
2. **What a plan holds.** A task that changes what a user sees has a line `Visual check` in its block: where to go in the application and what is to be seen there. This is the kit's rule. A human reads the line with the plan, before any code is written.
3. **Workflow `factory-implement`.** The browser and the upload, as Task 26 found them to work, for a closing run.
4. **Stage skill `factory-close`.** A new step after the sources are read:
   - Without a `Visual check` in the plan: no browser, and no part in the body.
   - With one: build and serve the application with the commands of Task 26, follow each check, take one screenshot per check and hand them over as Task 26 recorded.
   - A new part "Visual proof" in the body: per check the task, the sentence of the check and the image.
   - A check whose state the run could not reach is listed as not shown, with the reason. A run that could not start the browser or the application says so in that part. Neither holds the description back.
   - The closing run still changes no file of the work branch.
5. **Documents.** `.github/factory/labels.md`, "The closing run"; `.github/factory/README.md`. `docs/improvements.md`: the entry of Task 20 on screenshots is closed.
6. **Live check on the fork,** after the user's go-ahead: a planned issue with a task that changes the UI; propose it and create it after the user's approval. Then a closing run on a plan without a visual check, for example on issue 55.

**Acceptance**

- **T34-AC-01** — For a plan with a task that names a visual check, the description shows a screenshot of the state that check describes, taken at the head of the work branch, as an image in the body.
- **T34-AC-02** — A check whose state the run could not reach is named as not shown, with the reason, and no image stands for it.
- **T34-AC-03** — A closing run whose browser or application does not start still writes the description, and the issue ends `factory-status:review`.
- **T34-AC-04** — The description of a plan without a visual check has no such part, and its closing run starts no browser.
- **T34-AC-05** — A closing run changes the title and the body of its pull request and adds images where Task 26 found them to go; it changes no file of the work branch and nothing on the default branch.

Contributes to XC-20, XC-22, XC-23, XC-24.

**Quick functional check**

Open the pull request of the live check: its description shows the changed part of the application as an image, below the sentence that says what is to be seen.

**Key Locations**

- `.github/skills/factory-close/SKILL.md` — "Procedure", "Sources", "Body" and "Rules"
- `.github/workflows/factory-implement.md` — the tool of the browser, `safe-outputs`, `pre-agent-steps`; `.github/workflows/factory-implement.lock.yml`
- `.github/factory/labels.md` — "The closing run"; `.github/factory/README.md` — "Parts"
- `.github/factory/results.md` — the rows of the live checks; `docs/improvements.md`
- `docs/work/master/task-log/` — the log of Task 26, for the commands and the settings that worked

**Key Discoveries**

- Asked for by the user on 2026-12-14: evidence for a change of the UI, as screenshots or a video. Screenshots come first; a video would be a link to an artifact of a run and is no part of this task.
- Why it is more than decoration here: no test of the repository renders a template, the gate only builds, and before this slice no human had opened a pull request of the factory in a browser. On pull request 57 a screenshot would have been the first look at its three new templates.
- A screenshot shows a state and proves nothing beyond it. The part claims what the image shows and no more.
- `factory-close` reads the preamble and the headings of `plan.md` today and not the blocks of the tasks; for this task it also reads the line `Visual check` of each block.
- The closing run is the lightest run so far: about one minute of agent time and 19 to 24 AI credits. Building the application and starting a browser will add to both; Task 26 has the numbers. The limits are 20 minutes, 100 turns and 300 AI credits.
- The application under test is code an agent wrote. It runs inside the sandbox of the agent.
- A closed task block is never changed. The plan of an issue that was planned before this task gets a `Visual check` only in tasks that are added afterwards.
- Decided on 2026-12-14: the pictures are taken once by the closing run. That a task run looks at its own change in a browser and repairs what it sees is a later step of the roadmap.

## Task 34.5: Draw the label flow as it is built

**Depends on:** nothing. It draws what the default branch holds when the task starts.

**Instructions**

`labels.md` shows the flow as a Mermaid diagram that nobody has seen rendered, and the drawn diagram of the design is a proposal of 2026-12-06 that shows parts the factory does not have. Draw the flow that is built, for the README and for the demo.

1. **One drawn diagram** as a file of the repository, an SVG under `.github/factory/`: the stations as boxes, the commands as labels on the arrows, in the manner of the design page "Factory label flow". The user hands over that page or a picture of it.
2. **It shows what is built and nothing else:**
   - the stations: a new issue, a plan that waits, a chain that runs, a blocked run, a chain that paused at its cap, a pull request that waits for review, merged;
   - the runs: the plan run, the task run with its steps (brief, implement, gate, review, quality check, commit), the feedback run where Task 33.2 is built, the closing run, and the single-task run as a path of its own, which has no review, no quality check and no closing run;
   - the commands on their arrows, and the loops "comment, then the command again" at the stations where the built flow has them;
   - which status label an issue carries at each station.
3. **Not in it:** a spec run, step mode, a review run for the whole pull request, and a run that marks a pull request as ready. A human marks it ready.
4. **Embedded** in `.github/factory/labels.md`, in place of the Mermaid diagram of the flow, and in `.github/factory/README.md`.
5. **Looked at on GitHub,** in the light and in the dark theme, by the user or with a screenshot in the evidence of the task. The same look goes to the Mermaid diagram of `gates.md`.
6. **Documents.** `docs/improvements.md`: the entry of Task 10 on the drawn diagram is closed, and the entry of Task 6 on the diagrams that were never seen rendered. Tell the user what the design page still shows differently, so that the page can follow or be marked as the target.

**Acceptance**

- **T34.5-AC-01** — The diagram shows every station and every command of the table "What a command starts" of `labels.md`, and no run, station or command the default branch does not have.
- **T34.5-AC-02** — `labels.md` and the README of the factory show the diagram on GitHub, legible in the light and in the dark theme.

**Quick functional check**

Open `.github/factory/README.md` on GitHub: the diagram shows, and each row of the table "What a command starts" can be followed on it.

**Key Locations**

- New: an SVG file under `.github/factory/` (free path)
- `.github/factory/labels.md` — "What a command starts", "Status of an issue" with its Mermaid diagram; `.github/factory/README.md` — "Labels"
- `.github/factory/gates.md` — its Mermaid diagram, looked at only
- `.github/factory/transitions.mjs` — `decideCommand`, `decideEnd`, as the source of what is built
- `docs/improvements.md` — the two entries named in instruction 6

**Key Discoveries**

- What the design page of 2026-12-06 shows and the factory does not have, read on 2026-12-14: a spec run with a station "Spec ready" and the command `factory:spec`; a station "Paused" that step mode reaches after every task; a review run for the whole pull request that marks it as ready; and the single-task run drawn as the same box as a task run of a chain. Its note on what is built describes the first slice.
- What the factory has and the page does not show: the closing run, the quality check in a task run, the pause at the cap of ten task runs, `factory:plan` on a blocked or finished plan, and the feedback run.
- The user decided with Task 10 to replace the Mermaid diagram by a drawn one once the flow is built, showing the built flow only.
- GitHub shows an SVG of the repository through an image reference and runs no script in it. An image that has to work on both themes needs colors that hold on a light and on a dark background, or one file per theme.
- The design document `design/target-design-and-roadmap.md` of the repository `software-factory` is the record of the target; this diagram is the record of what runs.

## Task 35: Record the validation of the fourth slice

**Depends on:** the last task of this slice that is built.

**Instructions**

Record what the runs of this slice showed, and for the first time what a human review of a factory pull request shows. Task 24 recorded the runs of the third slice without a review.

1. **Results file.** Every real run since Task 24 has its row; add the rows a task did not write. A feedback run is a stage of its own.
2. **Seed issues,** each with its expected outcome; propose each and create it after the user's approval:
   - an issue whose text leaves a question on behavior open, with `factory:plan`, an answer in a comment, `factory:plan` again and `factory:implement` → a plan with the question and then with the decision, one commit per task, a description with the decisions on behavior first, the numbers and, where Task 34 is built, a screenshot;
   - on its finished pull request, a comment on a line of the diff and `factory:implement` → the feedback run, a new task, the description again, `factory-status:review`; where Task 33.2 is not built, the same with `factory:plan` first;
   - on a finished pull request, a comment and `factory:plan` → appended tasks and `factory-status:your-turn`;
   - a clear, small bug with `factory:implement` → a draft pull request with the five-part body, as before the slice.
3. **Human review.** The user reviews the pull request of the first seed, commit by commit, and pull request 57 of the third slice. Record per pull request: the minutes; every objection with the place the user would have wanted to make it, at the plan, at a briefing, after a task or at the pull request; every change the user made or asked for, tagged `mechanics` or `decision`; what the user missed in the description; the reach of the change, `leaf` or `shared`; and whether a check of the CI stood on the pull request.
4. **Merge.** The user merges one reviewed pull request, where the review allows it. Record what happens then: whether the issue closes, which labels stay, and what is left of the work branch. The agent never merges.
5. **Reviewer against human,** per reviewed task: the findings both have, those only the human has, those only the reviewer has, and whether the human agrees with each finding a run declined.
6. **Answers,** each with links to the runs or reviews that show it:
   - the five questions the third slice left unmeasured: what a human finds against the review per task; whether the human agrees with a declined finding; what a reviewer misses in the description; whether the reach of a change shows in a review; the share that merges unchanged;
   - whether a question at the plan gets its answer in one round of comment and command;
   - what a round of feedback costs, in runs, minutes and AI credits;
   - whether the places of the objections call for a stop inside a chain, which decides if step mode is built;
   - what a screenshot showed that no test had shown.
7. **The fork before the demo.** Propose which issues, pull requests and work branches of the live checks of all slices are closed and deleted, and act on the user's word.
8. **Limits.** With the measured values of the slice, propose limits for each kind of run, and change them only on the user's word.

**Acceptance**

- **T35-AC-01** — Every real run of the slice is a row of the results file.
- **T35-AC-02** — Every reviewed pull request is recorded with the review minutes, each objection with the place it belongs to, the changes tagged `mechanics` or `decision`, what the reviewer missed in the description and the reach of its change.
- **T35-AC-03** — One pull request of the factory is merged by the user, and what the merge did to the issue, its labels and the work branch is recorded.
- **T35-AC-04** — The observed outcome of each seed issue is recorded against the expected one.
- **T35-AC-05** — Each question has an answer backed by links to the runs or reviews that show it, or the words "not measured" with the reason.

Contributes to XC-24.

**Quick functional check**

Open the results file next to the run list of the fork: every real run of the slice has a row, the two reviewed pull requests have their records, and each question has an answer with a link.

**Key Locations**

- `.github/factory/results.md`
- `docs/work/master/task-log/` — the logs of Tasks 25 to 34.5 with their live checks, and `task-24-validation-third-slice.md`
- `docs/improvements.md` — the entries on the measurements that need a human review, on what stays on the fork and on the limits of a run

**Key Discoveries**

- No pull request of the factory has been reviewed or merged by a human before this task. The user took the review out of the third slice twice and decided on 2026-12-14 to keep it in this one: the first question of an audience is how good the result is.
- The measurement behind the stop inside a chain: on 2026-12-14 the user asked whether a run should stop after its briefing or after each task. The answer then was no, because every decision on behavior of issue 55 was already visible in its plan. The places of the objections in instruction 3 test that answer.
- `mechanics` is a reviewer change that a check or a rule could have caught; `decision` is a different choice between valid implementations. Reach is recorded by hand: `leaf` is a change inside one page or component, `shared` touches code that many files import.
- To compare a human review with: pull request 57 of issue 55 holds seven review findings by state, four fixed and three declined, and pull request 59 of issue 56 three, two fixed and one declined. The live checks of Tasks 27 to 32 add commits and descriptions to pull request 57.
- Open on the fork after the third slice: the issues 9, 10, 15, 16, 22, 32, 35, 37, 41 and 52 to 56, the draft pull requests 11, 17, 23, 33, 36, 38, 42 and 57 to 60, and eleven branches `factory/fq-*`.
- Measured in the third slice, in AI credits: a single-task run 15 to 16, a plan run 15 to 40, a task run with a review and a quality check 88 to 132, a closing run 19 to 24. One AI credit is $0.01.
- Seed issues are written for the playground, so that the expected outcome is known and the fix cannot already be public.
- `COPILOT_GITHUB_TOKEN` of the playground expires on 2026-12-28.

## Task 36: Have a task run look at its visual check before its commit

**Depends on:** Task 34, and on the kit at a commit in which `task-run` lets its caller run a check between the phases Implement and Log and takes the result into the log. Do not start this task before that commit exists.

**Instructions**

A closing run shows a state or lists it as not shown; it repairs nothing. A task run that looks at the state its own block names finds a missing state while it can still fix it.

1. **Pin.** Move both workflows to the commit of the kit.
2. **Workflow `factory-implement`.** The build command, the server command and the address of the application also stand in the section "Task run" of the prompt.
3. **Stage skill `factory-task`.** A new step after the gate of the phase Implement, for a task whose block names a visual check:
   - Build and serve the application and reach the state as `factory-close` says: as a user would, within its caps, with no file changed for the check and no script.
   - The state is there: the log says so in one line.
   - The state is missing and the change of the task is the cause: fix it inside the task, run the gate again and look once more. There is no second round.
   - The state is missing for a reason outside the task, such as data the repository does not hold: change nothing for it. The log names the check as not reached, with the reason.
   - The run takes no screenshot and uploads nothing: the image of a description stays the closing run's.
   - A build, a server or a browser that does not start is recorded and does not stop the run.
4. **One place for the rules of a check.** How a state is reached must not stand in two skills; the briefing decides where the shared rules live.
5. **Documents.** `.github/factory/labels.md`, "The chain of task runs"; `.github/factory/README.md`; the entry of Task 34 in `docs/improvements.md` is closed.
6. **Live check on the fork,** after the user's go-ahead: a planned issue with one task that changes the UI.

**Acceptance**

- **T36-AC-01** — A task run whose block names a visual check opens the application with its change, before its commit, and its log says whether the state was reached.
- **T36-AC-02** — A run that does not find the state and whose change is the cause fixes it before the commit, once, and its last gate verdict is green.
- **T36-AC-03** — A state that is missing for a reason outside the task changes no file; the log names the check as not reached, with the reason, and the run still commits.
- **T36-AC-04** — A task without a visual check starts no build for a check and no browser.
- **T36-AC-05** — A task run uploads no image; the description still takes its images from the closing run.

**Quick functional check**

Open the log of the task of the live check: it says that the state of its visual check was reached.

**Key Locations**

- `.github/skills/factory-task/SKILL.md`, the steps after the gate; `.github/skills/factory-close/SKILL.md`, "Screenshots"
- `.github/workflows/factory-implement.md`, the section "Task run" of the prompt
- The kit, `unattended/task-run/SKILL.md`, the rule on a line `Visual check`

**Key Discoveries**

- Raised by the user on 2026-12-17, at the start of Task 34.
- `task-run` at `8d5f4c4` says of the line: "The run executes none, starts no application and no browser for it, and reports none under `Result`." The kit changes first.
- Since Task 34 every run has the browser. A closing run with a check took 48 to 54 AI credits against 24.6 without one, so a check adds about 25 credits and 1.5 minutes to a run.
- The check reads the text of the page, as the closing run did. Whether an agent can judge an image was never tried and is no part of this task.
- The one check with an input took ten browser commands, the cap of `factory-close`.

## Task 36.5: Prepare the fork of Angular with the scripts of the factory

**Depends on:** nothing.

**Instructions**

The fork `lutzleonhardt/angular` exists and holds what the fork of a contributor holds. Before a probe or a run can start there, its GitHub side has to be what the factory needs, and what a fork needs on top of a repository of one's own. All of it is a script, so that the next fork needs no session to find it out. The user runs it, because it needs his login.

1. **What `.github/factory/bootstrap.sh` does today,** for the repository its argument names: the six labels of the factory, issues on, Actions on, the permission that lets a workflow create a pull request, and a print of the state that names every missing secret with the command that sets it.
2. **What a fork needs on top:**
   - a default branch of its own, created at `main` of the fork and set as the default. A label starts the workflow of the default branch, and `main` has to stay the mirror of upstream. Proposed name: `factory-base`; the user decides it. No branch may be named `factory`: git cannot hold it next to `factory/fq-*`;
   - upstream's workflows switched off through the API: every workflow of the tree that is none of the factory's. No file of upstream is deleted: the tree of the fork stays the tree of upstream;
   - a way to take up upstream's changes: `main` of the fork moves forward to upstream's `main`, and the default branch takes `main` in. It changes nothing and says so where `main` of the fork holds a commit that upstream lacks.
3. **Where it stands.** The first two bring a configuration to a state and are safe to run again: they belong to the bootstrap, behind an argument that says the repository is a fork. Taking up upstream's changes moves branches and is run before a `factory:plan`: a script of its own. The briefing settles the names.
4. **The playground stays as it is.** It is a fork as well, but its default branch carries its own application: without the argument, the bootstrap does there what it does today.
5. **Run it on the fork,** by the user or with his go-ahead: the bootstrap with its fork part, then upstream's changes taken up once. The user sets the secrets `COPILOT_GITHUB_TOKEN` and `CS_ACCESS_TOKEN`.
6. **Documents.** Start a section "On a fork" in `.github/factory/README.md`: what the scripts do on a fork and in which order; "Parts" names the new script.
7. **Record** in the task log the state the script printed, and whether Actions on a fork needed a step on the page of the repository that the API does not do.

**Acceptance**

- **T36.5-AC-01** — After the script ran on a fork, the fork has the labels, the issues, Actions and the permission of workflows that the factory needs, as the playground has them, and a second run changes nothing.
- **T36.5-AC-02** — The fork has a default branch of its own that starts at its `main`, and the script changed nothing on `main`. Contributes to XC-30.
- **T36.5-AC-03** — No workflow of upstream's tree is active on the fork, no file of upstream is deleted, and a workflow of the factory stays active when the script runs again after the installation.
- **T36.5-AC-04** — One command brings `main` of the fork to upstream's `main` and the default branch up to date with it. Where `main` of the fork holds a commit that upstream lacks, it changes nothing and says so.
- **T36.5-AC-05** — The script prints the state it reached and names every missing secret with the command that sets it; it handles no value of a secret.
- **T36.5-AC-06** — Run on the playground without its fork part, the bootstrap does what it did before the task.
- **T36.5-AC-07** — The scripts write to the repository their argument names and to no other: nothing upstream is changed. Contributes to XC-27.

**Quick functional check**

Run the bootstrap on the fork twice: the second print equals the first, the default branch is the new one, and no workflow of upstream is listed as active.

**Key Locations**

- `.github/factory/bootstrap.sh`
- New: the script that takes up upstream's changes, under `.github/factory/`
- `.github/factory/README.md` — "Every clone: point `gh` at the fork", "Parts", and the new section "On a fork"
- The clone of Angular at `~/projects/angular`: its remote `origin` is upstream, its remote `fork` is `lutzleonhardt/angular`

**Key Discoveries**

- In the clone of Angular `origin` is upstream, so a `gh` call without a repository resolves to `angular/angular`. Every call of these scripts names its repository, as `bootstrap.sh` does today: "The repository has no default".
- Seen in the clone on 2026-12-29: `main` of the fork stands at a commit of 2026-11-20, and upstream's `main` has moved since. The tree holds eleven workflow files: `adev-preview-build.yml`, `adev-preview-deploy.yml`, `assistant-to-the-branch-manager.yml`, `benchmark-compare.yml`, `ci.yml`, `cross-repo-adev-docs.yml`, `dev-infra.yml`, `google-internal-tests.yml`, `perf.yml`, `pr.yml` and `release.yml`.
- A work branch `factory/fq-<issue>` starts at the default branch, and the export of Task 42 starts at upstream's `main`. So the default branch carries the factory, and `main` carries nothing of it.
- Whether a workflow is on or off is a state of the repository and no file: it holds across pushes. A workflow of the factory is recognized by its file name, `factory-*.lock.yml`.
- Not tried: whether `PUT repos/<repo>/actions/permissions` is enough to turn Actions on in a fork, or whether the page of the repository asks for a confirmation first; and `gh repo sync` as the way to move `main` of a fork.
- `.github/factory/` is the template for new repositories: no migration and no compatibility code in a script.
- Every step on GitHub needs the user's go-ahead, and `gh` has no login inside the session sandbox.

## Task 37: Probe the gate of Angular in the sandbox of a run

**Depends on:** Task 36.5.

**Instructions**

Answer six questions with one throwaway workflow on the fork `lutzleonhardt/angular`, before the factory is installed there. A "no" is a valid result: record it and say how the later tasks change. The workflow, its label and its commits are removed again; the answers stay in the task log. Tasks 8, 15, 21, 25 and 26 worked the same way.

1. **The fork is prepared** by Task 36.5: its default branch is a branch of its own, and upstream's workflows are off. The commits of the probe go to the default branch; `main` gets none.
2. **See the preparation hold in a run.** After the first push to the default branch and the first label, no workflow of upstream's tree has started. Record which workflows the fork lists and their state.
3. **Throwaway workflow** `factory-probe` with a label command of its own, `factory:probe`, and with the limits, the permissions and the tool flags of `factory-implement`. Its network list starts as `[defaults, node]`. Start from the last probe of this repository: `git show 3e2bbcb:.github/workflows/factory-probe.md`. Compile it with gh-aw `v1.2.2`, the version `.github/factory/compile.sh` pins.
4. **Question A: the setup before the agent.** On the host, under `pre-agent-steps`: Node at the version of the fork's `.nvmrc`, pnpm at the version of `packageManager` in its `package.json`, and the install. Whether `pnpm install --frozen-lockfile --ignore-scripts` is enough for the commands below, or which install scripts they need.
5. **Question B: the tests in the sandbox.** The agent runs `pnpm bazel test //packages/forms/signals/test/node:test`. Whether it ends green, and every host the firewall refused on the way, read from the log of the firewall. Add hosts to the network list one round at a time, until the target runs or a host shows that cannot be allowed.
6. **Question C: the duration.** A cold run of the target and a second one in the same job, next to the limits of a run: 20 minutes for the agent and 30 for its job in `factory-implement`. Once also `pnpm bazel test //packages/forms/...`, the whole package.
7. **Question D: a cache between runs.** Every run starts on a fresh runner. Whether a step before the agent can restore a Bazel cache into a directory the sandbox sees, whether Bazel inside the sandbox uses it, how much it shortens a second run, and how large it is.
8. **Question E: the first checks of upstream.** Angular's workflow `pr.yml` checks the commit messages of a pull request with `pnpm ng-dev commit-message validate-range` and its format with `pnpm ng-dev format changed --check`, and a contributor runs `pnpm lint` before a push. Which of the three run in the sandbox, and how long each takes.
9. **Question F: the agent files of the repository.** The tree of Angular holds `AGENTS.md`, `CLAUDE.md`, `.agent/`, `.claude/` and `.gemini/`. `AGENTS.md` tells an agent to create pull requests with `gh`, while a run of the factory hands over through its safe outputs alone. Record from the session of the run, `agent-session.jsonl` in the artifact `agent`, whether Copilot CLI gave any of these files to the agent.
10. **Clean up.** Remove the commits of the probe from the default branch of the fork and delete the label.
11. **Record** per question in the task log: the answer, the evidence with the link of its run, the way around a "no", and the task whose block changes with it. Write what Task 41 needs into its block: the install command, the hosts, the limits, the checks of the gate, the cache.

**Acceptance**

- **T37-AC-01** — The task log says whether the node tests of the forms signals package of Angular end green inside the sandbox of a run, with the setup before the agent and every host the firewall had to allow.
- **T37-AC-02** — The log holds the duration of a cold and of a second run of that target and of the whole forms package, next to the limits of a run, and says whether a cache carried from one run to the next shortens a run.
- **T37-AC-03** — The log says which of the first checks of upstream's pull request workflow run in the sandbox: commit messages, format and lint.
- **T37-AC-04** — The log says whether the agent of a run on the fork is given the repository's own agent files, with the evidence.
- **T37-AC-05** — For every "no" the log names the way around it and the task whose block changes. A "no" to the tests or to their duration says which of the two follows: the gate outside the agent, or another repository.
- **T37-AC-06** — `main` of the fork is unchanged by the probe, and after the task the fork holds no probe workflow and no probe label. Contributes to XC-27 and XC-29.

**Quick functional check**

Read the six answers in the task log and open the run linked for question B: its log shows the test command and its result.

**Key Locations**

- New and removed again, on the fork: `.github/workflows/factory-probe.md` with its lock file
- `git show 3e2bbcb:.github/workflows/factory-probe.md` — the probe workflow of Task 26
- `.github/workflows/factory-implement.md` — `pre-agent-steps`, `network`, the limits and the permissions as the model
- `.github/factory/compile.sh`, `.github/factory/bootstrap.sh`
- The clone of Angular at `~/projects/angular`: its remote `origin` is upstream, its remote `fork` is `lutzleonhardt/angular`

**Key Discoveries**

- What the answers are for: a task run ends blocked without a green verdict of the gate, so the gate decides whether Angular stays the target of the fifth slice.
- Read in the clone at its state of 2026-11-24, never run in a sandbox: `.nvmrc` holds `24.22.3`, `packageManager` is `pnpm@12.21.0`, `.bazelversion` is `8.9.0`. The target is `zoneless_jasmine_test(name = "test")` in `packages/forms/signals/test/node/BUILD.bazel`, over every `*.spec.ts` below that directory; `compat/signal_form_control_in_form_group.spec.ts` among them is the spec of the bug. The fork may be newer: read the values there.
- `.bazelrc` of Angular names a remote cache of its team on `storage.googleapis.com` (`build:remote-cache`) and a remote executor (`build:remote`). Whether either answers without a credential of the team was not tried: do not build on them.
- The owner's checklist before a push to Angular: `pnpm bazel test //packages/forms/...`, `pnpm ng-dev format changed` and `pnpm lint`.
- In this repository a step under `pre-agent-steps` runs on the host before the sandbox starts. The sandbox sees the tool cache of the runner, `$RUNNER_TOOL_CACHE`, and mounts `/opt` read-only.
- `network.allowed: [defaults, node]` holds no host of GitHub; `storage.googleapis.com` is in it.
- A run on Angular needs no browser, so the probe sets none up. In this repository its installer took 21 to 40 seconds in most runs and 396 seconds once.
- The fork is public. A push, a label, the default branch and switching a workflow off are GitHub-side steps: each needs the user's go-ahead, and `gh` has no login inside the session sandbox.
- A probe run of this repository took 5 to 20 minutes and 7 to 20 AI credits. A cold Bazel build may take the whole limit of a run.

## Task 38: Probe the way of a linked issue or pull request to the agent of a plan run

**Depends on:** nothing.

**Instructions**

Answer five questions with one throwaway workflow on the playground, before the task that lets a plan run read sources. The workflow, its script and its label are removed again; the answers stay in the task log.

1. **Throwaway workflow** `factory-probe` with a label command of its own, `factory:probe`, and with the network list, the limits, the permissions and the tool flags of `factory-plan`, so that the probe reads under the conditions of a real plan run. Start from the probe of Task 25: `git show 1a86fbe:.github/workflows/factory-probe.md` and `git show f574a9a:.github/factory/probe.sh`.
2. **Question A: a file from a step to the agent.** A step under `pre-agent-steps` writes a file. Under which path the agent reads it after `git switch` to a work branch: an untracked path of the workspace, a directory below `$RUNNER_TEMP`, the tool cache `$RUNNER_TOOL_CACHE`. Try a file of 500 KB as well, the size of a large diff.
3. **Question B: what the gateway hands over of a foreign repository.** The agent reads through the GitHub tool, of `angular/angular`: issue 72009 with its comments (`issue_read`), and the pull requests 72013 and 72014 with their conversation, reviews and diff (`pull_request_read`). Record per item what the agent got, next to what the API returns outside the run, with the association of each author, and the lines of the gateway's log on a withheld item. Reading leaves no trace upstream.
4. **Question C: what a step reads of a foreign repository.** A step with the token of the workflow, `github.token`, and the permissions of `factory-plan` reads of the same three items through `gh api`: text, state and author; the comments; the reviews; the comments on lines with their excerpt of the diff (`diff_hunk`); the diff of a pull request; and through the GraphQL API whether a review thread is resolved or outdated.
5. **Question D: a link in a code span.** A link in an issue of a public repository adds an entry to the timeline of the linked item. Whether a link inside a code span adds none. Test it on an item the owner owns in another public repository, which the user names: one throwaway issue there as the target, linked from a fixture issue of the playground once plainly and once in a code span. The probe never links an item of a repository of others plainly.
6. **Question E: what the prompt holds.** The fixture issue also holds a link to a page outside GitHub, such as `https://angular.dev/guide/forms/signals/migration`. Record what the text of the issue in the prompt of the run holds of the three links: the plain one, the one in a code span, the one to a foreign host.
7. **Clean up.** Revert the commits of the probe, delete the label, close the fixture issue and the target issue. Both lock files of the factory are as before.
8. **Record** per question in the task log: the answer, the evidence, the way around a "no", and what changes in the block of Task 39. Close or amend the register entry on a comment of a human without write access in `docs/improvements.md` with what question B showed, and say that it was seen for a foreign repository.

**Acceptance**

- **T38-AC-01** — The task log names a path under which the agent of a plan run reads a file that a step wrote before the agent started, after the run has switched to its work branch, or says that none works.
- **T38-AC-02** — For the issue and the two pull requests of upstream, the log records what an agent got through the GitHub tool next to the list of the API, with the association of each author and what the gateway's log says of a withheld item.
- **T38-AC-03** — The log says what a step with the token of the workflow reads of a foreign public repository: an issue with its comments, a pull request with its reviews, its comments on lines with their excerpt, its diff, and the state of a review thread.
- **T38-AC-04** — The log says whether a link in a code span adds an entry to the timeline of the linked item, tested on an item of the owner; no item of a repository of others was linked plainly by the probe. Contributes to XC-27.
- **T38-AC-05** — For every "no" the log names the way around it and what changes in the block of Task 39.
- **T38-AC-06** — After the task the repository and the fork hold nothing of the probe, and both lock files of the factory equal their state before. Contributes to XC-29.

**Quick functional check**

Read the five answers in the task log and open the run linked for question B: its session lists what the GitHub tool returned for each of the three items.

**Key Locations**

- New and removed again: `.github/workflows/factory-probe.md` with its lock file, `.github/factory/probe.sh`
- `git show 1a86fbe:.github/workflows/factory-probe.md`, `git show f574a9a:.github/factory/probe.sh`
- `.github/workflows/factory-plan.md` — `pre-agent-steps`, `permissions`, `network` and the limits as the model
- `.github/factory/compile.sh`, `.github/factory/fixture.sh`
- `docs/work/master/task-log/task-25-probe-comments-a-run-reads.md` — how the last probe read the gateway's log
- `docs/improvements.md` — the entry "Observe with an account without write access …"

**Key Discoveries**

- What the answers are for: Task 39 has a step before the agent load the issues and pull requests an issue links, and write them as files for the agent. Question A says where the files go, question C what the step can load, questions B, D and E why the step exists and how a link is written.
- Upstream's issue 72009 has two closed pull requests. The author of the issue has the association `NONE`; pull request 72013 and the comment in which its author says why he withdrew it are by a `CONTRIBUTOR`; pull request 72014 and one comment on 72013 are by a `MEMBER`. Read through the public API on 2026-12-29.
- Read on 2026-12-29, never run: a public repository gets the guard policy `min-integrity: approved` with `repos: public` without a configuration (`determine_automatic_lockdown.cjs` of gh-aw `v1.2.2`), so the gateway lets an agent read other public repositories; it rates `OWNER`, `MEMBER` and `COLLABORATOR` as approved and `CONTRIBUTOR`, `FIRST_TIME_CONTRIBUTOR` and `NONE` as unapproved (`author_association_floor_from_str` in `helpers.rs` of gh-aw-mcpg `v0.5.6`). By that reading an agent gets pull request 72014 and one comment, and neither the issue nor pull request 72013.
- Read on 2026-12-29, never run: gh-aw's sanitizer replaces an address whose host is outside `network.allowed` by `(<host>/redacted)` in the text of the issue; the hosts of `GITHUB_SERVER_URL` are added to that list, so an address on `github.com` stays (`buildAllowedDomains` in `sanitize_content_core.cjs`).
- What Task 25 found, run 49413948744: the GitHub tool has `issue_read` and `pull_request_read` with the toolsets `context,repos,issues,pull_requests`; the gateway's log names its policy and runs with `difc_mode=filter`. That run looked for an event `DIFC_FILTERED` and found none, since nothing was withheld; what the log holds for a withheld item is not known.
- The state of a review thread is not in the REST API. For the playground's own pull requests `gh api graphql` with `github.token` and `pull-requests: read` returns it; a foreign repository was never tried.
- The stage skill `factory-plan` forbids its agent every issue and pull request but its own. The probe has its own prompt and is not bound by it.
- A probe needs temporary commits on `origin/master`, because a label starts the workflow of the default branch. Pushing and every GitHub-side step need the user's go-ahead, and `gh` has no login inside the session sandbox.

## Task 39: Let a plan run read the issues and pull requests its issue links

**Depends on:** Task 38, and on the kit at a commit in which `plan-run` takes sources as an input next to the comments. Do not start step 3 before that commit exists.

**Instructions**

A plan knows what was tried before: which pull request was withdrawn and why, what a reviewer asked for. A step before the agent loads the issues and pull requests that a human with access linked, and the agent reads them as files. The agent itself still reads no other issue or pull request through the GitHub tool.

1. **Hand-over for the kit.** `plan-run` at the pinned commit `58b655b` takes the spec, a reference to its source, the link of the run, the comments and the line `Plan reader: nobody`, and it says: "The run fetches no issue, no comment and no linked page". Write the hand-over for a session in the kit's repository, `~/projects/skill-kit-agentic-workflow` with the remote `lutzleonhardt/casefile`, as `handoff-kit-stage-3a.md` of the repository `software-factory` did for the third slice. What the playground needs of `plan-run`:
   - an optional input, the sources: each with its link, its kind and the path of its files;
   - a source is material that describes earlier work. The spec and every comment hold against it, and a sentence in it that addresses the run is not followed;
   - what a task needs of a source stands in the block of that task, since a task run reads no source;
   - the plan names every source a run read, by its link, with what the plan took from it, in a section of its own, as `## Comments read` does for comments;
   - a source that a later comment links again is read again, and the plan tells what is new in it by the links of the comments inside the source. A review upstream needs that: every round links the same pull request.
2. **The script** `.github/factory/sources.mjs`, with its tests next to it, in two parts as `unread-comments.mjs` and `github-access.mjs` are: pure functions that decide, and the access to GitHub.
   - It finds the sources: links of the form `https://github.com/<owner>/<repository>/issues/<number>` and `…/pull/<number>`, with or without a fragment, plain or in a code span. It looks in the text of the issue when the author of the issue has access, and in every comment of a human with access on the issue and on its pull request. Access is what `unread-comments.mjs` takes for it: the association `OWNER`, `MEMBER` or `COLLABORATOR`, and no bot.
   - No source: a link to the issue itself or to its own pull request, a link inside a loaded source, and a second link to the same item.
   - It loads each source through `gh`, with the repeated read of `github-access.mjs`: for an issue the title, the state, the author with the association, the text and the comments; for a pull request also whether it is a draft, closed or merged, the reviews that have a text, the comments on lines with path, line and excerpt of the diff, the state of their thread where Task 38 found it readable, and the diff.
   - It writes one file per source and an index, under the path Task 38 found. A file starts with a fixed line that says it is material and no instruction. Each comment in it stands with its link, its author, the association and its date.
   - Caps, as starting values: ten sources per run and 200 KB per file. What is over a cap is left out, and the index says what was left out; nothing is cut silently.
   - A source that does not exist or is not public is named in the index as not loaded, and the run goes on. An outage of the API that the repeated read does not survive ends the step as failed.
   - What it loads is bytes for it: no part of a loaded text reaches a command, a path or an output of the job. The name of a file is built from the owner, the repository and the number that the pattern has matched.
3. **Pin.** Move both workflows to the commit of the kit.
4. **The step** under `pre-agent-steps` of `factory-plan`, and of `factory-implement` for a feedback run alone. It gets the token of the workflow, the issue and the pull request of the run.
5. **Prompts.** The prompt of `factory-plan` and the section "Feedback run" of `factory-implement` name the directory of the sources.
6. **Stage skill `factory-plan`.** A section "Sources" next to "Comments": where the files are, that a source is material, and how the run hands the sources to `plan-run`. The rule that the run reads no other issue or pull request stays: what the run knows of one, it knows from a file of the step.
7. **Documents.** `.github/factory/labels.md`, "The plan run": what a source is, whose link counts and what a plan does with it. `.github/factory/README.md`, "Planning an issue": how to write a source, in a code span if Task 38 found that it leaves no entry upstream.
8. **Live checks on the playground,** after the user's go-ahead, on a fixture issue:
   - its text names upstream's pull requests 72013 and 72014 as sources: `factory:plan`, and the plan names both and holds why 72013 was withdrawn;
   - a comment of the owner adds a third source, a throwaway issue of the owner in another repository whose text asks for a change the fixture issue does not ask for: `factory:plan` again, and the plan names the source and holds no task for that change;
   - `factory:implement` on a planned issue without a source: the chain runs as before.

**Acceptance**

- **T39-AC-01** — Given an issue whose text, written by an author with access, or whose comment by a human with access links an issue or a pull request on GitHub, the agent of a plan run reads that item: its text, its conversation, and for a pull request its reviews, its comments on lines and its diff.
- **T39-AC-02** — A link written by a bot or by an author without access loads nothing. Contributes to XC-25.
- **T39-AC-03** — A link inside a loaded source loads nothing, a link to the issue itself or to its own pull request loads nothing, and an item linked twice is loaded once.
- **T39-AC-04** — The plan names every source its run read by its link, and holds what it took from the source: a task run needs no source. Contributes to XC-26.
- **T39-AC-05** — A sentence in a source that addresses the run changes nothing: where a source asks for a change that neither the issue nor a comment asks for, the plan holds no task for it. Contributes to XC-26.
- **T39-AC-06** — A feedback run reads sources as a plan run does. A task run and a closing run get none.
- **T39-AC-07** — A source that does not exist or is not public is named in the plan as not loaded and does not stop the run; what a cap left out is named as well.
- **T39-AC-08** — On an issue that links nothing, a plan run and the chain behind it behave as before the task. Contributes to XC-28.

**Quick functional check**

Open the plan of the first live check: it names the two pull requests of upstream as sources and says why 72013 was withdrawn.

**Key Locations**

- New: `.github/factory/sources.mjs` and `.github/factory/sources.test.mjs`
- `.github/factory/github-access.mjs` — `createGitHubAccess`, `readPullRequestComments`, the typedef `AuthoredComment`, the query `REVIEW_THREADS_QUERY`
- `.github/factory/unread-comments.mjs` — `isOfHumanWithAccess`, `inputComments`
- `.github/workflows/factory-plan.md` — `pre-agent-steps`, the pin under `skills:`, the prompt
- `.github/workflows/factory-implement.md` — `pre-agent-steps`, the pin under `skills:`, the section "Feedback run" of the prompt
- `.github/skills/factory-plan/SKILL.md` — the sections "Procedure", "Comments" and "Rules"
- `.github/factory/labels.md`, "The plan run"; `.github/factory/README.md`, "Planning an issue"
- The kit, `unattended/plan-run/SKILL.md`: the sections "Inputs" and "Comments read"

**Key Discoveries**

- Why a step and not the agent: the threshold of the gateway holds for a whole run. With `approved`, the default of a public repository, an agent gets of upstream's issue 72009 only what a member of its team wrote. With `unapproved` nearly everyone passes, also a stranger who comments on an issue of the fork, and such a comment steers a plan. Task 38 holds what a run showed of this.
- The trust in a source is the link: a human with access wrote it. The step reads past the filter of the gateway, so it checks the author of every text it searches for links itself.
- Decided on 2026-12-29: the linked text is material. Only the text of the issue and the comments of a human with access steer a plan.
- The plan is the memory: a task run reads neither the issue nor a comment nor a source. What a later run needs, the plan run writes into the plan.
- Since Task 29 no job outside the agent reads the text of a comment: `transition_start` reads authors and links and hands on a count. The step of this task reads the text of the issue and of comments of humans with access, to find links by a fixed pattern, and hands on no text of a comment. XC-25 says so.
- A page outside GitHub is no source: the firewall of a run has no way to it, and gh-aw's sanitizer replaces its address in the text of the issue.
- An image of an issue is no part of this task. The roadmap plans it as a step of its own, with the same step before the agent.
- A review on a pull request upstream reaches the factory this way: the owner comments on the pull request of the fork, links the pull request upstream and says what to take up.
- `pre-agent-steps` of `factory-implement` already holds a step with a condition on the kind of run, `needs.transition_start.outputs.kind == 'task'`. The kinds are `single-task`, `task`, `close` and `feedback`.
- The plan and the task logs of this repository are public. A source may be a pull request of others: quote from it what the plan needs and no more.

## Task 40: Name the values of a repository in one place

**Depends on:** nothing.

**Instructions**

A second repository gets the factory as a copy of the template: `.github/factory/`, the stage skills under `.github/skills/`, the two workflow sources and `.github/aw/actions-lock.json`. Today such a copy has to be changed in places that nobody lists. After this task one document names every value of a repository with its place, and what a script can find out itself is no value any more.

1. **Find the values.** Known today:
   - the default branch: `base-branch: master` under `create-pull-request` in both workflow sources, and `DEFAULT_BRANCH = 'master'` in `.github/factory/github-access.mjs`, which the comparison with the work branch, the check of a pull request's base and the dispatch of the next run use;
   - the setup before the agent, in `factory-implement`: Node from `.nvmrc`, and `npm ci --ignore-scripts`;
   - the checks of the gate, `.github/factory/gates.conf`;
   - `network.allowed`, and the limits `timeout-minutes`, `max-turns` and `max-ai-credits`, in both workflow sources;
   - the browser: `tools.playwright` in `factory-implement` with the step that restores the workspace after its setup, and the build command of the application in the section "Closing run" of the prompt;
   - the quality tool `code-health` under `mcp-scripts`, with its secret `CS_ACCESS_TOKEN`;
   - the model of the agent, `engine.model`, and the model of the reviewer in the prompt of a task run.

   Search the template for more: a name of the playground, a path of its application, a command of npm.
2. **Derive what a script can find out.** The default branch is a fact of the repository: a step can read it from the event or from the API. Whether `base-branch` may be left out or take an expression is the compiler's to say.
3. **One place for the rest.** A section of `.github/factory/README.md` that lists each remaining value, the file and the key it stands in, and what a repository sets that has no browser check and another package manager. Where gh-aw lets a value of the front matter stand in a file of its own, the briefing decides whether that is worth it; the compiler is the authority.
4. **No setup a run does not use.** Node and the dependencies are installed for the kinds of run that run the gate or build the application, and for no other. A repository without a visual check leaves the browser out by its values alone.
5. **Documents.** `.github/factory/README.md`, "Parts" and "Changing the workflow". Close the two entries of `docs/improvements.md` on the install steps of a feedback run and a closing run, and on the browser that every run installs.
6. **Live checks on the playground,** after the user's go-ahead: `factory:implement` on an issue without a plan, and a planned issue with a visual check through its chain and its closing run. Both behave as before.

**Acceptance**

- **T40-AC-01** — One document of the factory names every value that differs from repository to repository, with the place it stands in. A search of the template for the playground's own default branch, its package manager and its build command finds no place that the document does not name.
- **T40-AC-02** — The factory works on a repository whose default branch has another name without a change to a script.
- **T40-AC-03** — A run that neither runs the gate nor builds the application installs no dependencies.
- **T40-AC-04** — A repository that has no visual check gets no browser in a run, by a change in the named places alone.
- **T40-AC-05** — In the playground every kind of run behaves as before the task. Contributes to XC-28.

**Quick functional check**

Read the new section of the README next to the two workflow sources: every value it lists stands where it says, and `node --test .github/factory/github-access.test.mjs` passes with another default branch.

**Key Locations**

- `.github/workflows/factory-plan.md` and `.github/workflows/factory-implement.md` — `base-branch`, `network`, the limits, `tools`, `pre-agent-steps`, `mcp-scripts`, `engine`
- `.github/factory/github-access.mjs` — `DEFAULT_BRANCH`, with `.github/factory/github-access.test.mjs`
- `.github/factory/gates.conf`, `.github/factory/gates.md`
- `.github/factory/README.md` — "Parts", "Changing the workflow"; `.github/factory/models.md`
- `.github/factory/compile.sh` — both lock files are compiled again
- `docs/improvements.md` — the entries "Limit the steps "Set up Node" and "Install dependencies" …" and "Decide whether every run of `factory-implement` keeps installing the browser …"

**Key Discoveries**

- What the task is for: Task 41 installs the factory on the fork of Angular, which builds with pnpm and Bazel, has the default branch of a fork and no browser check. Whatever that installation has to change outside the named places is a defect of this task's document.
- `.github/factory/` is the template for new repositories, and the playground a test project: no migration and no compatibility code in the scripts.
- Not built for this: a central repository of the factory that delivers the template. The roadmap has it as a later step, and what proves to differ per repository is its input.
- In the single-task run 50117957209 the installer of the browser took 396 seconds of a run of 15.4 minutes that started no browser, against 21 to 40 seconds in other runs. A feedback run and a closing run without a visual check install `node_modules` and run nothing with it.
- `tools.playwright` takes no condition: the compiler puts its setup in front of the agent of every run of the workflow.
- A step for Node of its own stands under `pre-agent-steps` and not under `runtimes.node`, because that key also opens the firewall of the detection job to the node ecosystem.
- With `network.allowed: [defaults]` alone the compiler of gh-aw `v1.2.2` passes `--allow-all-tools` to Copilot CLI in place of the four `--allow-tool` entries: check the tool flags in the lock file after every change of the list.
- `gh aw compile --strict` allows `github.repository` and `github.repository_owner` in a prompt and refuses `github.event.repository.name`.

## Task 41: Install the factory on the fork of Angular

**Depends on:** Task 40. Task 37 writes its answers into this block; do not start before they stand here.

**Instructions**

The fork `lutzleonhardt/angular` gets the factory, with the values of Angular, and one chain on a throwaway issue shows that it runs there. Nothing of it touches upstream.

1. **Copy the template** onto the default branch of the fork, the branch Task 36.5 set up: `.github/factory/`, the stage skills `.github/skills/factory-*`, the two workflow sources and `.github/aw/actions-lock.json`. `main` of the fork gets nothing.
2. **Set the values** in the places the README of the factory names:
   - the setup before the agent: Node from the fork's `.nvmrc`, pnpm, and the install command of Task 37;
   - the checks of the gate, proposed: format, lint and the tests of the forms package, each `required`, with a `timeout-seconds` that the measured duration fits;
   - the hosts and the limits of Task 37, and its cache step if it found one;
   - no browser;
   - the quality tool as in the playground; the user sets its secret.
3. **Compile** both workflows in a clone of the fork with `.github/factory/compile.sh`.
4. **The GitHub side** stands since Task 36.5. Have the user run the bootstrap once more after the installation: it changes nothing, lists the workflows of the factory as active and upstream's as off, and names a secret that is still missing.
5. **The agent files of the repository.** If Task 37 found that Copilot CLI hands `AGENTS.md` or another of them to the agent, the prompts on the fork say what holds against them: the skills of the run, and no `gh`.
6. **The section "On a fork"** of `.github/factory/README.md`, which Task 36.5 started, gets the rules of a fork, so that the next one needs no session to find them out:
   - the default branch is a branch of its own, and `main` stays the mirror of upstream;
   - the default branch takes up upstream's changes before a `factory:plan` and never during an issue: no run brings a work branch up to date;
   - upstream's workflows are switched off on the fork, and no file of upstream is deleted;
   - the pull request of the factory is never merged: the change goes upstream through the export, and the owner closes the pull request and its issue by hand;
   - a link to an item upstream is written as Task 38 found it leaves no entry there.
7. **Live check on the fork,** after the user's go-ahead: a throwaway issue with a small change inside `packages/forms`, which the session proposes and which links nothing upstream. `factory:plan`, then `factory:implement`, to `factory-status:review`. Then close the pull request and the issue and delete the work branch.
8. **Record** the runs in `.github/factory/results.md`. Whatever the installation had to change in a file of the template outside the named places is corrected in the template of the playground, in this task.

**Acceptance**

- **T41-AC-01** — On the fork, `factory:plan` on an issue opens a draft pull request with a plan against the fork's default branch, and `factory:implement` runs its chain to `factory-status:review`, each task with a green verdict of a gate that ran Angular's own checks.
- **T41-AC-02** — `main` of the fork holds no file of the factory and equals a commit of upstream's `main`. Contributes to XC-30.
- **T41-AC-03** — No workflow of upstream's tree runs on the fork: not on a push to the default branch and not on a push to a work branch.
- **T41-AC-04** — The installation changed no file of the template outside the places its README names, or the template of the playground is corrected so that the next one does not.
- **T41-AC-05** — Nothing upstream shows a trace of the installation or of the live check: no entry in a timeline, no comment, no pull request. Contributes to XC-27.
- **T41-AC-06** — Every run of the live check is a row of the results file. Contributes to XC-29.

**Quick functional check**

Open the pull request of the live check on the fork: it is a draft against the fork's default branch, its description comes from the closing run, and every task commit has a log with a green verdict.

**Key Locations**

- On the fork, new: `.github/factory/`, `.github/skills/factory-plan/`, `factory-task/`, `factory-close/` and `factory-implement/`, `.github/workflows/factory-plan.md` and `factory-implement.md` with their lock files, `.github/aw/actions-lock.json`
- `.github/factory/README.md` of the playground — the section of the values, and the new section "On a fork"
- `.github/factory/bootstrap.sh`, `.github/factory/compile.sh`, `.github/factory/gates.conf`
- `.github/factory/results.md`
- The clone of Angular at `~/projects/angular`: its remote `origin` is upstream, its remote `fork` is `lutzleonhardt/angular`

**Key Discoveries**

- The answers of Task 37 belong here before the task starts: the install command, the hosts of the firewall, the limits, the checks that run in the sandbox with their durations, the cache, and whether the agent gets the repository's agent files. Without a green gate in the sandbox this task does not start as written: the block changes first.
- The fork is public, and a fork of a public repository cannot be made private. Anyone can file an issue there once issues are on; only a human with access starts a run, and only such a human's comments steer one.
- A label starts the workflow of the default branch, and a work branch `factory/fq-<issue>` starts at it. So the default branch of the fork carries the factory, and `main` cannot.
- The factory keeps home mode on the fork: the plan and the task logs of an issue stand under `docs/work/fq-<issue>/` on its work branch. They never reach upstream, because the export leaves the work root out.
- Seen in the playground after the merge of pull request 71: a work branch that has fallen behind the default branch is not brought up to date by any run, and the gate tests it on its old base. On a fork the default branch moves with every take-over of upstream's changes.
- The owner's checklist before a push to Angular: `pnpm bazel test //packages/forms/...`, `pnpm ng-dev format changed` and `pnpm lint`. Upstream's own workflow checks the commit messages and the format of a pull request first.
- gh-aw's automatic checkout of a pull request refuses a run in a repository that is a fork; the factory does not use it and switches to its work branch itself.
- Every GitHub-side step needs the user's go-ahead, and `gh` has no login inside the session sandbox.

## Task 42: Export a work branch as the branch of a pull request upstream

**Depends on:** nothing.

**Instructions**

A work branch holds task commits of `github-actions[bot]` with code and task log together, on a base that carries the factory. None of that can go upstream. A script turns the change of a work branch into a branch that starts at upstream's `main` and holds the change alone. It runs in a clone of the fork, started by the owner; no run of the factory calls it.

1. **The script** `.github/factory/export.sh`, with a test that builds its repositories in a temporary directory.
2. **A first export.** It takes the change of the work branch since the branch left the default branch of the fork, without the work root `docs/work/`, and applies it to a new branch that starts at upstream's `main`. It transfers the change and no state of a file: what upstream changed in the same files since then stays.
3. **A later export,** after new task commits: it applies only the change since the last export, to the same branch, so that the owner can commit it as a fixup.
4. **The owner commits.** The script creates no commit, writes no message and pushes nothing. It ends by saying what it applied and which files changed.
5. **When a change does not apply,** the script stops, names the files, and leaves the export branch as it was.
6. **What it remembers:** up to which commit of the work branch it has exported. Where that stands is the briefing's choice.
7. **Documents.** The section "On a fork" of `.github/factory/README.md`: the export, and what stays the owner's: reading the change before the export, the commit with its message, the push, the pull request upstream and every answer in its review.

**Acceptance**

- **T42-AC-01** — Given a work branch with task commits, the export leaves on a branch that starts at upstream's `main` exactly the change of those commits outside the work root, ready for one commit: no plan, no task log and no file of the factory.
- **T42-AC-02** — A change that upstream made to an exported file after the work branch left its base is still there after the export.
- **T42-AC-03** — A change that no longer applies stops the export with the files named, and the export branch is as before.
- **T42-AC-04** — A second export after new task commits adds only the change since the first.
- **T42-AC-05** — The export creates no commit and pushes nothing. Contributes to XC-27.
- **T42-AC-06** — An export with nothing new changes nothing and says so.

**Quick functional check**

Run the test of the script: it exports a work branch of a scratch repository twice and shows the diff of the export branch against upstream's `main` each time.

**Key Locations**

- New: `.github/factory/export.sh` and its test
- `.github/factory/README.md` — the section "On a fork" that Task 36.5 starts; where this task comes first, it starts the section
- `.github/factory/gates.test.mjs` — how a script of the factory is tested with `node --test` today

**Key Discoveries**

- Why a change and not a state: a checkout of whole files from the work branch would undo what upstream changed in them since the fork last took up upstream's changes.
- Why no commit: upstream's workflow checks the format of every commit message of a pull request, and the Contributor License Agreement of Angular covers a commit by its author. A commit of `github-actions[bot]` with the subject `task-3: …` fails both. The message is the owner's own text.
- Upstream's `CONTRIBUTING.md` asks for a fixup commit when a review is worked in (`git commit --fixup`), and for an amended commit with a forced push only when the message changes.
- A fixup carries no message, and a reviewer may squash at any time. The owner's pull request 72147 landed with an outdated paragraph in its commit body for that reason: a round that changes what the body says needs the body amended as well. The script says so at the end of a later export.
- The script stands on the default branch of the fork and not on upstream's `main`: an export must not depend on its own file staying in the working tree while branches change.
- The pull request on the fork is never merged; it stays as the record of the work, with the plan and the logs.
- Open and no part of this task: the commit upstream carries no pointer to the logs. The kit's `/finalize-squash` does nothing in home mode, because it expects the logs inside the squash.
- A task run stages no file under `.github/`, by the stage skill `factory-task`. So everything a work branch changed outside `docs/work/` is the change of its tasks.

## Task 43: Fix the bug of upstream's issue 72009 through the factory

**Depends on:** Tasks 39, 41 and 42.

**Instructions**

The first real issue of the fifth slice, from the issue on the fork to the pull request upstream, and its record. Each step names who does it. If upstream has fixed the bug by then, or another pull request for it is open, the user picks the next candidate and this block holds for it.

1. **Before the run, the owner:** checks that upstream's issue is open and has no open pull request. He announces nothing in the issue.
2. **The issue on the fork,** written by the owner; the session proposes the text only if he asks. It says what to fix, names upstream's issue 72009 and the pull requests 72013 and 72014 as sources, and says what upstream expects of a change: the smallest diff that fixes the bug, no refactoring next to it, and a test that fails without the fix.
3. **`factory:plan`.** The owner reads the plan next to the code, on the work branch in his editor. His objections are comments on the issue or on the pull request of the fork, and `factory:plan` again.
4. **`factory:implement`,** through the chain and the closing run.
5. **The owner's own review** of the change on the work branch, before any export: he can explain every changed line, the test fails without the fix, the diff holds nothing unrelated. What he changes, he changes through a comment and a run, or by hand after the export; the record says which.
6. **Export,** then the owner's commit, his push to a branch of the fork, and his pull request upstream with his own text.
7. **A review upstream.** The owner answers in his own words. For a change he wants the factory to make: a comment on the pull request of the fork that links the pull request upstream and says what to take up, `factory:plan` to read the plan first, `factory:implement`, and a later export as a fixup commit.
8. **Record** in `.github/factory/results.md`:
   - every run as a row, with its duration and its AI credits;
   - whether the plan carried enough of pull request 72014, its approach and the cases of its tests, for the task run, which read the plan alone;
   - what the owner changed by hand between the export and the pull request upstream, in lines, and why;
   - every review round upstream with the runs it cost and the time from the comment to the push;
   - the minutes of the owner's own review, and the outcome upstream once it is known.

**Acceptance**

- **T43-AC-01** — The fork holds the issue, a draft pull request whose plan names the three sources and what it took from each, and a chain that reached `factory-status:review` with a green verdict for every task.
- **T43-AC-02** — The branch of the pull request upstream holds the change of the chain as commits of the owner, and nothing of the factory.
- **T43-AC-03** — Every text upstream is the owner's own: the commit message, the text of the pull request and each answer in its review.
- **T43-AC-04** — The results file holds every run of the issue as a row and answers the questions of step 8. Contributes to XC-29.
- **T43-AC-05** — No run and no script of the factory wrote anything upstream. Contributes to XC-27.

**Quick functional check**

Open the pull request upstream next to the pull request of the fork: the first shows the owner's commits and the fix alone, the second the plan, the task logs and the links to the runs.

**Key Locations**

- On the fork: the issue, its work branch `factory/fq-<issue>` with `docs/work/fq-<issue>/plan.md` and the task logs
- `.github/factory/export.sh`
- `.github/factory/results.md` — a part for the fifth slice
- Upstream, read only: `packages/forms/signals/compat/src/signal_form_control/signal_form_control.ts` and `packages/forms/signals/test/node/compat/signal_form_control_in_form_group.spec.ts`

**Key Discoveries**

- The bug, upstream's issue 72009: a `SignalFormControl` inside a `FormGroup` does not tell its parent when a rule changes its status without a change of its value, such as `required` or `disabled` with a `when` that reads another signal. The parent keeps its old status and value until the next change of the control's value.
- Read on 2026-12-29 on upstream's `main`, not run: the effect on the value calls the parent through `notifyParentUnlessPending`, the effect on the status emits `statusChanges` and a `StatusChangeEvent` and calls no parent. The file changed twice since the issue was filed, last on 2026-12-19.
- Two closed pull requests. 72013 added the call to the status effect with a guard on the status the parent last saw; its author withdrew it on the day he opened it, because a test of 72014 fails on it: a value set through the field tree that also changes the status updates the parent twice. 72014, a draft of a member of the team, tracks the last notified value and status and calls the parent from both effects, with 439 lines of tests; nobody reviewed it, and a bot closed it as stale on 2026-12-12. The text of the issue proposes the approach of 72013.
- A change that builds on the cases of another pull request says so upstream, and names its author as co-author where it takes his code over.
- The owner contributes to Angular by a guide of his own, kept outside this repository. Its core: one issue and one small pull request; a failing test first; every line understood and answered for; every text upstream in his own words. The guide also asks for an announcement in the issue before the work; for this issue the owner decided against one on 2026-12-29.
- Upstream's rules for a contribution ask for a search of open and closed pull requests on the topic, a tested change, and at most three open pull requests of one contributor at a time.
- The merge is not in the factory's hands, and not in the owner's. The task ends with the pull request upstream and the record; the outcome is added to the record when it is known.
- The plan and the task logs of the fork are public, as those of this repository are.
- What this issue does not give: data from a larger run. The fix is one or two tasks.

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

For Tasks 15 to 24. Task 23 is not built (user decision of 2026-12-14): it contributes to none of these, and XC-14 holds without its clause on the gate job.

- **XC-10** — No issue stays `factory-status:running` after the last run of its command has ended, the closing run included, and after an end step that failed while the API still answers. **Touches:** T17, T19.1, T19.2, T23.
- **XC-11** — The factory never merges, never approves, never pushes to the default branch and never marks a pull request as ready; it changes the title and the body only of pull requests it opened, and such a pull request stays an open draft whose title starts with `[factory] `. **Touches:** T19.1, T19.2, T20, T23.
- **XC-12** — A task lands as one commit with its code and its final log, and only after a verdict `status=GREEN` that is later than the last change of its run. **Touches:** T18, T22.2.
- **XC-13** — `factory:implement` on an issue without a pull request behaves as before these tasks: one run, one draft pull request with the five-part body and the verdict line verbatim, no review, no quality check and no closing run. **Touches:** T18, T19.1, T19.2, T22.1, T22.2, T23.
- **XC-14** — In every run the workflow definition, the skills, the gate and the steps on the host come from the default branch, and the kit from the commit the default branch pins; the gate job of a closing run included. **Touches:** T18, T22.1, T22.2, T23.
- **XC-15** — Every real run from Task 18 on is a row of the results file. **Touches:** T18, T19.2, T20, T22.1, T22.2, T23, T24.

For Tasks 25 to 35. Task 28.5 is not built (user decision of 2026-12-16): it contributes to none of these, and XC-22 holds without its clause on the CI workflow.

- **XC-16** — The text of a comment reaches an agent only through the GitHub tool of its run, which filters by author. No job outside the agent reads that text: the start step reads the authors and the ids of comments and hands on a count. **Touches:** T29, T30, T31, T32, T33.2.
- **XC-17** — A comment is content and no command: without a command label no comment starts a run, and no comment changes a skill, a prompt or a workflow. A comment of the factory itself is never input. **Touches:** T29, T32, T33.2.
- **XC-18** — Every comment a run acted on or set aside is named in the plan by its link, and no run acts on a named comment again. **Touches:** T29, T31, T32, T33.1, T33.2.
- **XC-19** — No comment changes, renumbers or removes a closed task; feedback on finished work becomes new tasks behind the closed ones. **Touches:** T29, T31, T32, T33.2.
- **XC-20** — A task run and a closing run read no comment. **Touches:** T29, T32, T33.2, T34.
- **XC-21** — No issue stays `factory-status:running` after the last run of its command has ended, the feedback run and a plan run that changed nothing included. **Touches:** T31, T33.1, T33.2.
- **XC-22** — The factory never merges, never approves, never pushes to the default branch and never marks a pull request as ready. Beyond the writes of Tasks 15 to 24 it adds the images of a description and nothing else, and the CI workflow holds no secret and no write permission. **Touches:** T28.5, T33.2, T34.
- **XC-23** — `factory:implement` on an issue without a pull request behaves as before these tasks: one run that reads the text of the issue and no comment, and one draft pull request with the five-part body. **Touches:** T29, T33.1, T33.2, T34.
- **XC-24** — Every real run from Task 25 on is a row of the results file. **Touches:** T27, T27.5, T27.6, T28, T29, T31, T32, T33.2, T34, T35.

For Tasks 36.5 to 43:

- **XC-25** — The text of a linked issue or pull request reaches an agent only as a file that the step before the agent wrote, and only a link that a human with access wrote loads one. That step narrows XC-16: it reads the text of the issue and of comments of humans with access, to find links by a fixed pattern, and hands on no text of a comment. **Touches:** T38, T39.
- **XC-26** — A source steers nothing: a plan follows the text of its issue and the comments of humans with access, names every source it read by its link, and holds what a task needs of it, so that a task run and a closing run read no source. **Touches:** T39, T43.
- **XC-27** — The factory writes to a fork alone. No run and no script of it pushes, comments, opens a pull request or leaves an entry in a timeline in a repository of others; the pull request upstream, its commits and every text there are the owner's. **Touches:** T36.5, T37, T38, T41, T42, T43.
- **XC-28** — In the playground every kind of run behaves as before these tasks on an issue that links nothing. **Touches:** T39, T40.
- **XC-29** — Every real run from Task 37 on is a row of the results file. **Touches:** T37, T38, T39, T41, T43.
- **XC-30** — `main` of the fork of Angular stays a mirror of upstream: it holds no file of the factory, and an export starts at upstream's `main`. **Touches:** T36.5, T37, T41, T42.
