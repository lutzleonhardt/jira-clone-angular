# Playground, first slice: one label, one run, one draft PR

Draft for approval. Written to be sliced with casefile `/plan`.

## Summary

A maintainer labels an issue in an Angular repository. One unattended agent run implements the change and opens a draft pull request. A human reviews and merges. Nothing else is built in this slice.

The purpose is to get one real run working and to answer the open questions listed under Validation with measurements, before any of the larger design (plan stage, review run, charter, improvement loop) is built.

Building blocks: GitHub Actions on hosted runners, GitHub Agentic Workflows (gh-aw) as the trigger and safety shell, GitHub Copilot CLI as the agent. Everything lives in the one playground repository for now.

## Behavior

1. When a user with write access applies the label `factory:implement` to an open issue, one workflow run starts for that issue.
2. When a user without write access applies the label, no agent run starts.
3. While the run is active, the issue carries `factory:in-progress` and a status comment that links the run.
4. A second label event for the same issue while a run is active does not start a parallel run.
5. The agent works on the branch `factory/fq-<issue-number>`, created from the default branch.
6. The agent adds or extends a test that covers the change. If it cannot, the PR body says so.
7. The agent runs the gate script and continues only when the verdict is green. After two red verdicts on the same issue it stops.
8. On success a draft pull request is opened that references the issue. Its body contains: what changed in one sentence, the issue link, the gate verdict line copied verbatim, the decisions the agent made on its own, and anything deliberately left out.
9. On success the issue label changes from `factory:in-progress` to `factory:awaiting-review`.
10. When the run stops without a pull request (two red verdicts, error, timeout, cancellation), the issue label changes to `factory:blocked` and a comment links the run log. No issue stays `factory:in-progress` without an active run.
11. Re-applying `factory:implement` to a blocked issue starts a new run.
12. The factory never merges, never approves, and never pushes to the default branch.

## Technical design

Files in the playground repository:

| File | Purpose |
|---|---|
| gh-aw workflow for the implement stage (Markdown source plus compiled lock file) | Trigger on the label, role check, agent job, write steps |
| `factory-implement` skill | The procedure the agent follows: read the issue, smallest change, test, gates, PR body format |
| Gate script and its configuration | Single entry point for deterministic checks, ending in one machine-readable verdict line |
| Label bootstrap script | Creates the four labels |
| Short README for the factory part | How to trigger a run, what the labels mean, how to retry |
| Results file | One row per run: issue, duration, cost, outcome, human review time, whether the PR merged unchanged, and what the reviewer changed |

Design points:

- **Agent job is read-only.** Comments, label changes and the pull request are written through gh-aw's validated write steps, limited to the four labels and one draft PR per run.
- **Threat detection blocks** instead of warning. Network access is limited to what the Angular build needs (package registry).
- **Per-issue concurrency.** Runs for the same issue queue instead of running in parallel; runs for different issues may run side by side.
- **Limits.** A run timeout and a cost budget well below the gh-aw defaults.
- **Gate script.** Three checks for now: lint, unit tests in headless single-run mode, production build. A required check that cannot run counts as a failure, not as green. The verdict line follows the format of addyosmani/factory so later stages can reuse it.
- **Own decisions in the PR body.** Where the issue leaves a choice between valid implementations open, the agent names the choice it made and the reason, or writes `none`. A gate cannot judge such a choice, because lint, tests and build are green for each alternative; the reviewer reads this list first.
- **Cleanup.** A step that also runs on failure and cancellation sets the final label. Whether this holds after a timeout is one of the things to measure.
- **Pinned versions** of the gh-aw compiler and of the actions used.

The exact gh-aw frontmatter keys are to be confirmed against the gh-aw documentation in the first task; this spec fixes the behavior, not the syntax.

## Decisions

| Decision | Reason |
|---|---|
| gh-aw instead of a hand-written workflow | It separates the read-only agent from the write steps structurally |
| Copilot CLI as the agent | Matches the target organizations; it is gh-aw's default engine |
| A human-set label as the command | Immediate, visible, and gated by repository role |
| One repository for everything | The split into a central factory repository comes after the first working run |
| No charter yet | The few rules needed (never merge, stop after two red verdicts, one issue per run) live in the skill for now |
| The playground is `lutzleonhardt/jira-clone-angular`, a fork of `trungvose/jira-clone-angular` (MIT) under a personal account | Small and UI-heavy, no backend (data comes from JSON files under `src/assets/data`), lint, tests and build already set up |
| Issues are written for the playground, not taken over from upstream | The expected outcome per issue is known, and the fix cannot already be public |

## Playground repository

The fork was created on 2026-11-25 and starts at upstream commit `20b50e9`. On that commit `ng lint`, `vitest run` (38 tests in 19 files) and `ng build --configuration production` pass, and the install needs no host other than the public package registry. The check ran on Node 25.5 with install scripts disabled; the repository's `.nvmrc` names Node 20.

What follows from it being a fork:

- It is public; a fork of a public repository cannot be made private. Once issues are enabled anyone can file one, so behavior 2 (the role check on the label) is what keeps strangers from starting a run.
- Issues are disabled by default.
- In a fresh clone the GitHub CLI treats the upstream repository as the default. Every clone needs `gh repo set-default` pointed at the fork, otherwise issues, labels and pull requests land upstream.
- Pull requests target the fork's default branch `master`, never upstream.

Preparation of the fork before the first run:

- Enable issues.
- Remove Sentry (`src/main.ts`) and Google Analytics (`src/index.prod.html`, `google-analytics.service.ts`). Both report to the upstream author's accounts.
- Pin the public registry in the project `.npmrc`, so that a machine with a different default registry cannot write other hosts into the lock file.

Consequences for the gate script:

- The build check calls `ng build --configuration production`. `angular.json` sets no default configuration, so plain `ng build` is not a production build.
- The existing tests are thin; many files hold a single test. A green test check says little at first, which leaves behavior 6 (a test per change) as the main safeguard.

## Assumptions

Open until confirmed:

- **Copilot access.** The fork lives under a personal account. There gh-aw cannot use the workflow token for Copilot, because `copilot-requests: write` needs an organization-owned repository. The workflow authenticates with a fine-grained personal access token (resource owner: the user account, account permission Copilot Requests: Read) stored as the repository secret `COPILOT_GITHUB_TOKEN`; usage is billed to that user's Copilot plan. Open: whether Copilot Free carries a run or a paid plan is needed; Free offers automatic model selection only.

## Out of scope

Deferred, roughly in the order they would be added:

1. Independent review run with a second model
2. Plan stage with casefile, one run per task, task logs
3. Rule for which review findings get fixed
4. Charter with scope, protected paths and breakpoints
5. Claim by branch, scheduled pick-up, reconciliation of stale states
6. Visual verification with Playwright, merge risk in the PR
7. Improvement loop
8. Central factory repository
9. GitLab

## Validation

Seed issues:

| Issue | Expected outcome |
|---|---|
| A clear, small bug with an obvious fix | Draft PR, green verdict, label `awaiting-review` |
| A small, well-defined feature | Draft PR, green verdict, label `awaiting-review` |
| An issue that cannot be made green (for example a change that conflicts with an existing test) | No PR, label `blocked`, comment with log link |

The bug stays inside one page or component; the feature touches shared code that many files import (`src/app/project/state/` or `src/app/interface/`). The results file notes this per run as the reach of the change, as a first comparison of review effort.

Additional checks:

- Apply the label as a user without write access: no agent run.
- Apply the label twice in quick succession: one run.
- Cancel a run by hand: the issue ends as `blocked`.
- Let a run hit the timeout: record whether the issue ends as `blocked`.

Measurements to record per run: duration, cost in AI credits and outcome. After human review: the minutes the review took, whether the PR merged unchanged, and each change the reviewer made, marked as mechanics (a check or rule could have caught it) or decision (a different choice between valid implementations).

Questions this slice answers:

- Do Angular lint, headless tests and build run inside the gh-aw sandbox?
- Does Copilot CLI under gh-aw load and follow a skill from the repository?
- Are the labels correct after a cancelled and after a timed-out run?
- What does one run cost?
