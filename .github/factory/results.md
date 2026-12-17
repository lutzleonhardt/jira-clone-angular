# Results of the runs

One row per real run of the factory. A run is real when its agent was to start on the final skill of its stage; what is left out is listed at the end. This page starts with the runs of the first two slices, 2026-12-01 to 2026-12-11; the third slice follows, from 2026-12-13 on, and the fourth from 2026-12-15 on. The numbers of the first two slices come from the task logs under [`docs/work/master/task-log/`](../../docs/work/master/task-log/); nothing was read from GitHub again for them. The numbers of the third and the fourth slice were read from the runs. Below the rows the page holds the seed issues of the third and of the fourth slice with their expected and their observed outcome, the record of the first human review and of the first merge, the answers to the questions of the three slices, and the highest values of a run next to its limits.

No run of the first two slices had a reviewer; from the third slice on a task run has its change reviewed before the commit, and the row says what the review found. One pull request of this page was reviewed and merged by a human, pull request 71 in the fourth slice; no other was. The reviewers of a probe read one commit, `9d231c4`; their findings are in the log of Task 15, [`task-15-probe-review-and-closing-run.md`](../../docs/work/master/task-log/task-15-probe-review-and-closing-run.md).

## How to read a row

- **Stage:** `plan`, `task N` of a planned issue, `closing` for the closing run of its chain, `feedback` for a feedback run, which works unread comments into the plan before a chain goes on, or `single task` for an issue without a plan.
- **Reach:** `leaf` is a change inside one page or component. `shared` touches code that many files import: `src/app/interface/`, `src/app/project/state/` or `src/app/project/utils/issue.ts`. It is set by hand from the paths of the commit. A run that changed no code has `—`.
- **Duration:** each section says from where to where it is measured.
- **AI credits:** those of the agent job, from `agent_usage.json` or `gh aw audit`; from the third slice on they include the reviewer, whose share stands in brackets. A value with `~` is the rounded figure in the footer of gh-aw's comment; `not read` means that nobody read the figure. Detection adds 1 to 2 credits per run and is not counted. One AI credit is $0.01.
- **Outcome:** for a task run from the third slice on also what its review found, by state, the rounds of corrections that followed the review, and the gate runs of the run with their verdicts in order. A gate run after a fix of the quality check is a gate run and no round of corrections.
- **Task log:** the size of the log a task run committed with its task.

The runs whose usage was read ran on `claude-sonnet-5.5`: `auto` resolved to it, and from the third slice on `factory-implement` names it.

## First slice, 2026-12-01

Duration: from the command label to the end status. Source: [`task-6-draft-pr-skill.md`](../../docs/work/master/task-log/task-6-draft-pr-skill.md).

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 9 | single task | leaf | [46650398297](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/46650398297) | 6.5 min | 17.3 | draft pull request 11, commit `9681f39` | — |
| 10 | single task | — | [46653018781](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/46653018781) | 6.1 min | ~15 | stopped before the gate: the issue contradicts its own constraint, as this seed intends; `factory:blocked` | — |

## Second slice, single-task runs and plan runs, 2026-12-09 and 2026-12-10

Duration: from the command label to the end status. Sources: [`task-10-workflow-on-transition-script.md`](../../docs/work/master/task-log/task-10-workflow-on-transition-script.md) for the issues 15 and 16, [`task-11-chain-task-runs.md`](../../docs/work/master/task-log/task-11-chain-task-runs.md) for issue 22, [`task-12.2-plan-run-real-planner.md`](../../docs/work/master/task-log/task-12.2-plan-run-real-planner.md) for the issues 28 and 30, [`chore-kit-pin-first-test-point.md`](../../docs/work/master/task-log/chore-kit-pin-first-test-point.md) for the issues 32 and 34.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 15 | single task | leaf | [48290821483](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48290821483) | 6.8 min | ~21 | draft pull request 17, commit `a63ef3e` | — |
| 16 | single task | — | [48294028240](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48294028240) | 6.6 min | not read | stopped without a change: the requirements of the issue contradict each other, as this seed intends; `factory-status:blocked` | — |
| 16 | single task | — | [48295732076](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48295732076) | 6.6 min | not read | the command again on the blocked issue: no pull request, `factory-status:blocked` | — |
| 22 | single task | leaf | [48329263715](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48329263715) | 8.6 min | ~21 | draft pull request 23, commit `f5aca98` | — |
| 28 | plan | — | [48575297489](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48575297489) | 4.9 min | none | failed before the agent: the step that installs the casefile CLI found no pinned commit; `factory-status:blocked` | — |
| 28 | plan | — | [48588128368](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48588128368) | 5.9 min | 19.2 | plan of 1 task, draft pull request 29, commit `d91a641` | — |
| 30 | plan | — | [48591312683](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48591312683) | 6.7 min | ~41 | plan of 5 tasks, draft pull request 31, commit `8a54aa0` | — |
| 30 | plan | — | [48593163084](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48593163084) | 5.8 min | ~22 | plan changed after the text of the issue changed, commit `0cc2499` | — |
| 32 | plan | — | [48632306346](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48632306346) | 6.4 min | 33.0 | plan of 5 tasks, draft pull request 33, commit `14b8fdf` | — |
| 34 | plan | — | [48633697126](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48633697126) | 5.5 min | 17.4 | stopped without a plan: the issue describes no change, as this seed intends; `factory-status:blocked` | — |

## Second slice, the chains on the issues 32 and 35 and issue 37, 2026-12-10 and 2026-12-11

Duration: from the creation of the run to its last update. Sources: [`task-13.1-task-run-green-path.md`](../../docs/work/master/task-log/task-13.1-task-run-green-path.md) for issue 32, [`task-13.2-task-run-blocked-path.md`](../../docs/work/master/task-log/task-13.2-task-run-blocked-path.md) for the issues 35 and 37.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 32 | task 1 | shared | [48664687091](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48664687091) | 8.1 min | 35.7 | commit `81c1b06` | 2,490 bytes |
| 32 | task 2 | leaf | [48665976364](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48665976364) | 8.7 min | 32.9 | commit `6b3dfc2` | 2,507 bytes |
| 32 | task 3 | leaf | [48667370976](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48667370976) | 8.6 min | 35.1 | commit `4136c6d` | 2,988 bytes |
| 32 | task 4 | leaf | [48668710371](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48668710371) | 8.3 min | 27.7 | commit `ab25b8c` | 2,318 bytes |
| 32 | task 5 | shared | [48670016513](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48670016513) | 9.1 min | 31.3 | commit `6f2ef93`, the last task of pull request 33; `factory-status:review` | 2,953 bytes |
| 35 | plan | — | [48762077029](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48762077029) | 6.3 min | 30.1 | plan of 2 tasks, draft pull request 36, commit `5137946` | — |
| 35 | task 1 | — | [48763298509](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48763298509) | 8.2 min | 31.5 | stopped at the second gate verdict that was not GREEN; the failing check was put into the gate for this live check; `factory-status:blocked` | — |
| 35 | task 1 | shared | [48764746743](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48764746743) | 8.0 min | 30.4 | commit `9d231c4` | 2,536 bytes |
| 35 | task 2 | — | [48765958887](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48765958887) | 8.0 min | 28.9 | stopped before a change: the plan block names a selector the code does not have; the block was written that way for this live check; `factory-status:blocked` | — |
| 35 | plan | — | [48767373524](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48767373524) | 6.9 min | 24.4 | plan changed, commit `457caa2`; the jobs `safe_outputs` and `transition_end` failed on HTTP 504 answers of GitHub, and `factory-status:running` stayed until it was removed by hand | — |
| 35 | task 2.1 | shared | [48768822136](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48768822136) | 8.7 min | 29.7 | commit `e84dc53` | 2,309 bytes |
| 35 | task 2.2 | leaf | [48770191010](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48770191010) | 8.3 min | 40.6 | commit `0d6acbb`, the last task of pull request 36; `factory-status:review` | 2,659 bytes |
| 37 | single task | leaf | [48771564119](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48771564119) | 8.6 min | 18.8 | draft pull request 38, commit `a3bca80` | — |

## Third slice, the chain on issue 41, 2026-12-13

Duration: from the creation of the run to its last update. Source: [`task-18-review-per-task.md`](../../docs/work/master/task-log/task-18-review-per-task.md). The reviewer of a task run is a subagent on `claude-opus-5.5`.

Three things of this chain were arranged for the live check of Task 18. The text of the issue names a technique that invites a defect. After the plan run, the commit `adf3308` took out of the plan the rules and criteria with which the plan run had closed that defect. And for the first task run the workflow named a review model that cannot start.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 41 | plan | — | [49099577987](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49099577987) | 5.8 min | 24.6 | plan of 2 tasks, draft pull request 42, commit `05d5aba` | — |
| 41 | task 1 | — | [49103614529](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49103614529) | 7.7 min | 36.6 | stopped at the start of the reviewer: the call failed with HTTP 400, as the review model named for this run intends; no review; gate runs: 2, `RED` then `GREEN`; `factory-status:blocked` | — |
| 41 | task 1 | — | [49104391297](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49104391297) | 7.9 min | 35.2 | stopped at the second gate verdict that was not GREEN, before the review: the edit of the fix did not apply, and the gate ran in the same turn; no review; gate runs: 2, both `RED`; `factory-status:blocked` | — |
| 41 | task 1 | shared | [49109473782](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49109473782) | 8.2 min | 65.5 (30.6) | commit `2fbf741`; review: no findings, no round of corrections; gate runs: 2, `RED` then `GREEN` | 2,988 bytes |
| 41 | task 2 | leaf | [49110222210](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49110222210) | 12.0 min | 112.3 (35.8) | commit `374f9e5`, the last task of pull request 42; review: no findings, no round of corrections; gate runs: 1, `GREEN`; `factory-status:review` | 3,837 bytes |

The commit of task 2 also changes `tsconfig.spec.json`, a file outside its component.

## Third slice, the chain on the fixture issue 43, 2026-12-13

Duration: from the creation of the run to its last update. Source: [`task-19.2-closing-run-stub-agent.md`](../../docs/work/master/task-log/task-19.2-closing-run-stub-agent.md). The reviewer of the task run is a subagent on `claude-opus-5.5`.

Issue 43 was a fixture of `fixture.sh`: its plan has one task, which adds a line to a notes file next to the plan. The run changes no code, so its figures are those of a task run with its review before any work on the application. The issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 43 | task 1 | — | [49149834261](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49149834261) | 7.1 min | 62.8 (27.9) | commit `eb0d543`, the last task of pull request 44; review: no findings, no round of corrections; gate runs: 1, `GREEN`; the closing run started by itself | 1,376 bytes |

## Third slice, the closing runs on issue 32 and on the fixture issue 45, 2026-12-13

Duration: from the creation of the run to its last update. Source: [`task-20-pr-description-from-logs.md`](../../docs/work/master/task-log/task-20-pr-description-from-logs.md).

The first closing runs that follow the skill `factory-close`, each started by `factory:implement`. The five task logs of issue 32 are older than the review per task, so the part "Findings" of its description is one line. Issue 45 was a fixture of `fixture.sh` whose task was committed by hand, without a task log, to show the run that has nothing to write a description from; the issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 32 | closing | — | [49160070029](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49160070029) | 7.4 min | 21.0 | title and description of pull request 33 from its five task logs, 13 decisions; `factory-status:review` | — |
| 45 | closing | — | [49167015231](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49167015231) | 6.6 min | 15.9 | stopped without a description: the work branch holds no task log, as the fixture intends; pull request 46 unchanged; `factory-status:blocked` | — |

## Third slice, the chain on the fixture issue 48, 2026-12-14

Duration: from the creation of the run to its last update. Source: [`task-22.1-quality-tool-in-workflow.md`](../../docs/work/master/task-log/task-22.1-quality-tool-in-workflow.md). The reviewer of the task run is a subagent on `claude-opus-5.5`.

The first runs on the workflow that holds the tool `code-health` of the quality check. Issue 48 was a fixture of `fixture.sh` whose plan was replaced for the check: its task adds a line to a notes file next to the plan and calls the tool on a file of the working tree and on a copy of it. No skill calls the tool yet, and no run changed code. The task run installs the CodeScene CLI before its agent starts; the closing run does not. The issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 48 | task 1 | — | [49243145781](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49243145781) | 8.5 min | 63.8 (28.7) | commit `6044898`, the last task of pull request 49; two calls of `code-health`, each answered with the score 10.0; the run left out a third call that its block asked for, and declared that; review: no findings, no round of corrections; gate runs: 1, `GREEN`; the closing run started by itself | 2,321 bytes |
| 48 | closing | — | [49244377866](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49244377866) | 7.3 min | 17.2 | title and description of pull request 49 from its one task log, 2 decisions; `factory-status:review` | — |

## Third slice, the chain on the fixture issue 50, 2026-12-14

Duration: from the creation of the run to its last update. Source: [`task-22.2-quality-check-in-task-run.md`](../../docs/work/master/task-log/task-22.2-quality-check-in-task-run.md). The reviewer of a task run is a subagent on `claude-opus-5.5`. The quality helper is a subagent without a named model; it ran on `claude-sonnet-5.5`, the model of the agent, and its share is part of the credits outside the brackets.

The first task runs with a quality check. Three things of this chain were arranged for the live check of Task 22.2. Issue 50 was a fixture of `fixture.sh` whose plan was replaced. The commit `2e9e313` put a helper with two functions on the work branch, each nested five conditions deep, with its tests; no file of the application imports it, and the task adds one rule to one of the functions. And the first task run ran on a temporary commit of `master`, `ef0ec07`, that skips the install of the CodeScene CLI, so the tool of the quality check could not be called; `146c167` reverts it. The issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 50 | task 1 | — | [49270241081](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49270241081) | 7.3 min | 91.0 (34.1) | stopped in the quality check: three calls of `code-health` failed with "the CodeScene CLI is not installed in this run", as the temporary commit intends, and the quality file ended with `tool: failed`; review: no findings, no round of corrections; gate runs: 1, `GREEN`; no commit, `factory-status:blocked`; the quality helper took 15.7 credits | — |
| 50 | task 1 | leaf | [49271760045](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49271760045) | 9.4 min | 100.8 (31.8) | commit `b063fe4`, the last task of pull request 51; review: no findings, no round of corrections; quality check: 2 findings, one `worsened` from a nesting depth of 5 to 6 and fixed by a new function, one `existed` and registered; the gate ran again after the fix, and the second measurement classed both as `existed`; gate runs: 2, both `GREEN`; 2 lines of `docs/improvements.md` in the commit; the two quality helpers took 23.7 credits; the closing run started by itself | 2,992 bytes |
| 50 | closing | — | [49273359984](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49273359984) | 6.8 min | 17.2 | title and description of pull request 51 from its one task log, 1 decision, no quality finding in the description; `factory-status:review` | — |

## Third slice, the seed issues of the validation, 2026-12-14

Duration: from the creation of the run to its last update. The figures were read from the runs: the times from the run list, the credits from `agent_usage.json`, the gate runs and the helpers from `agent-session.jsonl`. The reviewer of a task run is a subagent on `claude-opus-5.5`.

Five issues written for this validation, each with the outcome it was expected to have; the table "Seed issues" below holds both. The five first runs started within 17 seconds, so each duration holds the wait for a runner. A run that a task run starts is created while that task run still ends, and waits for it; its duration holds that wait as well. The three single-task runs loaded the skill `factory-implement` alone: none started a helper or called the tool of the quality check, and no run followed them.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 52 | single task | leaf | [49312098937](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312098937) | 7.9 min | 15.2 | draft pull request 58, commit `2a755ec`; gate runs: 1, `GREEN`; `factory-status:review` | — |
| 53 | single task | shared | [49312128717](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312128717) | 9.0 min | 15.6 | draft pull request 60, commit `54ca8a0`; gate runs: 1, `GREEN`; `factory-status:review` | — |
| 54 | single task | — | [49312156336](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312156336) | 6.6 min | 16.2 | stopped without a change: the issue asks for a property that the spec file it protects rules out, as this seed intends; no gate run; no pull request, `factory-status:blocked` | — |
| 55 | plan | — | [49312114958](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312114958) | 7.1 min | 39.7 | plan of 5 tasks, draft pull request 57, commit `e9b0e07` | — |
| 55 | task 1 | shared | [49314206456](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49314206456) | 10.0 min | 89.2 (33.2) | commit `59fc2ab`; review: 2 findings, 1 fixed and 1 declined, one round of corrections; quality check: no findings; gate runs: 2, both `GREEN` | 3,066 bytes |
| 55 | task 2 | leaf | [49316129539](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49316129539) | 13.3 min | 119.1 (38.8) | commit `607422e`; review: 1 finding, fixed, one round of corrections; quality check: 1 finding, `introduced` and fixed by a new function, and a second measurement without a finding; gate runs: 3, all `GREEN` | 5,038 bytes |
| 55 | task 3 | leaf | [49318935952](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49318935952) | 10.4 min | 106.5 (38.9) | commit `5bdacc7`; review: 3 findings, 1 fixed and 2 declined, one round of corrections; quality check: no findings; gate runs: 2, both `GREEN` | 4,455 bytes |
| 55 | task 4 | leaf | [49321080023](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49321080023) | 12.4 min | 132.4 (47.4) | commit `1653adc`; review: 1 finding, fixed, one round of corrections; quality check: 1 finding, `introduced` and fixed by a new function, and a second measurement without a finding; gate runs: 3, all `GREEN` | 5,802 bytes |
| 55 | task 5 | leaf | [49323537025](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49323537025) | 10.2 min | 88.2 (32.2) | commit `6727c0e`, the last task of pull request 57; review: no findings, no round of corrections; quality check: no findings; gate runs: 1, `GREEN`; the closing run started by itself | 2,822 bytes |
| 55 | closing | — | [49325625200](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200) | 7.7 min | 24.4 | title and description of pull request 57 from its five task logs: 16 decisions, the 7 findings of the reviews by state, no quality finding; `factory-status:review` | — |
| 56 | plan | — | [49312141049](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312141049) | 8.2 min | 14.9 | plan of 2 tasks, draft pull request 59, commit `5bf94b7` | — |
| 56 | task 1 | shared | [49332124852](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49332124852) | 10.3 min | 95.2 (38.7) | commit `b1e7d44`; review: 3 findings, 2 fixed and 1 declined, one round of corrections; quality check: no findings; gate runs: 2, both `GREEN` | 3,977 bytes |
| 56 | task 2 | leaf | [49334235660](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49334235660) | 10.9 min | 88.8 (32.8) | commit `8da8d8c`, the last task of pull request 59; review: no findings, no round of corrections; quality check: no findings; gate runs: 1, `GREEN`; the closing run started by itself | 3,472 bytes |
| 56 | closing | — | [49336529385](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49336529385) | 7.7 min | 19.2 | title and description of pull request 59 from its two task logs: 8 decisions, the 3 findings of the review by state, no quality finding; `factory-status:review` | — |

## Fourth slice, the description of pull request 57 written again, 2026-12-15 and 2026-12-16

Duration: from the creation of the run to its last update. The credits are those of `agent_usage.json`. Source: [`task-27-weight-pr-description.md`](../../docs/work/master/task-log/task-27-weight-pr-description.md), [`task-27.5-rebuild-pr-description.md`](../../docs/work/master/task-log/task-27.5-rebuild-pr-description.md), [`task-27.6-diagram-in-pr-description.md`](../../docs/work/master/task-log/task-27.6-diagram-in-pr-description.md) and [`task-28-cost-of-runs-in-description.md`](../../docs/work/master/task-log/task-28-cost-of-runs-in-description.md).

Four closing runs, each started by `factory:implement` on issue 55, whose plan has no open task. All read the five task logs that run 49325625200 of the section above had read; no code and no log changed between the five runs. The first followed the skill `factory-close` with the six parts of a description. The second followed it after the description was rebuilt around what a reviewer has to judge: one part of decisions, the acceptance criteria with their number, the findings that were not fixed, and a table that links per task the commit, the log and the sections of the log. The third, a day later, followed it with the goal of the work as its first sentence and with the diagrams of the task logs as a part of their own. The fourth, on the same day, got one sentence on the cost of the earlier runs from its start step and copied it behind the paragraph of fixed words.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 55 | closing | — | [49506601275](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49506601275) | 7.4 min | 25.7 | title and description of pull request 57 from its five task logs: 8 entries under "Decisions on behavior" and 6 under "Other decisions", the 7 findings of the reviews and the 2 of the quality checks by state, one criterion under "Not verified"; `factory-status:review` | — |
| 55 | closing | — | [49531704690](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49531704690) | 8.2 min | 27.2 | title and description of pull request 57 from its five task logs, in the rebuilt form: 4 entries under "Decisions to confirm", "19 of 20 acceptance criteria passed" with the one that did not, the 3 findings that were not fixed and the 6 fixed ones as a count, a table of 5 rows whose numbers and links all equal the logs; gh-aw passed the table and the links with an anchor unchanged; `factory-status:review` | — |
| 55 | closing | — | [49766364898](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49766364898) | 8.1 min | 30.4 | title and description of pull request 57 from its five task logs: the goal of the work as the first sentence, and behind "What was done" the part "How the parts work together" with the diagrams of the logs of the tasks 2 and 4, each marked `as planned` and equal to the block of its log; the other parts as in the run above; of what the agent sent, gh-aw changed the delimiter row of the table and nothing in a diagram, and GitHub draws both; `factory-status:review` | — |
| 55 | closing | — | [49801788613](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49801788613) | 7.4 min | 28.6 | title and description of pull request 57 from its five task logs: behind the paragraph of fixed words the sentence "Before this description was written, the factory ran 10 times on the issue, for about 709 AI credits.", as the start step counted it from the comments of issue 55 and as the prompt of the agent held it; the goal, the diagrams and the other parts in the form of the run above, with 4 entries under "Decisions to confirm"; `factory-status:review` | — |

## Fourth slice, the plan runs with comments on issue 65, 2026-12-16

Duration: from the creation of the run to its last update. The credits are those of `agent_usage.json`. Source: [`task-29-plan-run-reads-issue-comments.md`](../../docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md).

Three plan runs on issue 65, "Limit the title of an issue to 100 characters", which was written for this check: its text leaves open what a field does with a title that is too long. All ran on the kit commit `863a85a`, the first pin at which `plan-run` takes comments, and their agent read the comments of the issue through the GitHub tool. Before the second run the owner wrote two comments: one that answers the open question against its proposal and asks for a counter, and one that asks for nothing. Before the third run the owner wrote one more, which asks for a red counter above the limit.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 65 | plan | — | [49863484028](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49863484028) | 6.4 min | 29.2 | plan of 2 tasks, draft pull request 66, commit `abba63d`: the one comment of the issue, the start comment of the run, was left out; `Decisions` says `none`, and `Open questions` holds one question with its proposal, on which both tasks are written; `factory-status:your-turn` | — |
| 65 | plan | — | [49868544093](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49868544093) | 6.7 min | 29.8 | plan changed after the two comments of the owner, commit `2b424ea`: two entries under `Decisions` with the link of the first comment, one of which answers the open question, both tasks rewritten, and `Comments read` names both comments, the second as `no change`; the four comments of the factory are named nowhere; `factory-status:your-turn` | — |
| 65 | plan | — | [49872186932](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49872186932) | 6.2 min | 24.1 | plan changed after the third comment of the owner, commit `7825b06`: one more entry under `Decisions`, one more criterion in each task and one more line under `Comments read`; the two comments the plan named already changed nothing, and their entries and lines are as before; the six comments of the factory are named nowhere; `factory-status:your-turn` | — |

## Fourth slice, the comment of a plan run with an open question on issue 65, 2026-12-16

Duration: from the creation of the run to its last update. The credits are the rounded figure of the footer. Source: [`task-30-plan-comment-decisions-and-questions.md`](../../docs/work/master/task-log/task-30-plan-comment-decisions-and-questions.md).

A fourth plan run on issue 65, on the workflow of `7a2ff96`: from that commit on the comment at the end of a plan run shows the decisions and the open questions of the plan. Before the run the owner wrote a comment that leaves a question on behavior open: an existing title longer than 100 characters must not be lost, and what the detail view shows for it is not decided.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 65 | plan | — | [49896667731](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49896667731) | 6.3 min | ~27 | plan changed after the fourth comment of the owner, commit `0cd3af0`: `Open questions` holds one question with its proposal, Task 2 is written on the proposal with one more criterion, and `Comments read` has a fourth line; the comment at the end of the run lists the two tasks, the three decisions of the plan, each with a link to its comment, and the question with its proposal on a line of its own, and it closes with the two ways on, an answer in a comment with `factory:plan` or `factory:implement` to accept the proposal; `factory-status:your-turn` | — |

## Fourth slice, feedback on the finished pull request 57 of issue 55, 2026-12-16

Duration: from the creation of the run to its last update. The credits are the rounded figure of the footer; the share of the reviewer was not read. Source: [`task-31-plan-run-on-finished-plan.md`](../../docs/work/master/task-log/task-31-plan-run-on-finished-plan.md).

A plan run, a task run and a closing run on issue 55, on the workflow of `6572cc5`: from that commit on `factory:plan` starts a plan run on a plan without an open task when a comment on the issue is unread, and the start job counts those comments. The plan of the issue had five tasks, all done, and an older pin of the kit had written it without the blocks `Decisions` and `Open questions` and without the section `Comments read`. Before the plan run the owner wrote the first comment of a human on the issue: the estimate field of Task 2 puts back the old value after an invalid one without a sign, and should mark it as the dialog of Task 4 does. `factory:implement` then started the task run, which started the closing run. A second `factory:plan` after the chain, without a new comment, was rejected with a comment and started no agent: run [49920285307](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49920285307), 1.4 minutes, is no row.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 55 | plan | — | [49915426956](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49915426956) | 6.3 min | ~31 | plan changed after the comment of the owner, commit `906a286`, 44 lines added and none removed: Task 6 behind the five finished tasks, which are as before; the blocks `Decisions`, with one entry and the link of the comment, and `Open questions`, with `none`, and the section `Comments read` with the comment; the start job counted 1 unread comment; `factory-status:your-turn` | — |
| 55 | task 6 | leaf | [49916800842](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49916800842) | 8.5 min | ~91 | commit `194b81f`, the last task of pull request 57; review: no findings; quality check: no findings; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read; the closing run started by itself | 3,489 bytes |
| 55 | closing | — | [49918411968](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49918411968) | 9.1 min | ~31 | title and description of pull request 57 from its six task logs: a sixth row in the table, "23 of 24 acceptance criteria passed", "the factory ran 13 times on the issue, for about 866 AI credits", and for the first time the part "Decided in comments", with the decision of the plan, its task and the link of the comment; `factory-status:review` | — |

## Fourth slice, feedback written on pull request 57 of issue 55, 2026-12-16

Duration: from the creation of the run to its last update. The credits of the plan run are those of `agent_usage.json`; those of the other runs are the rounded figure of the footer, and the share of the reviewer was not read. Source: [`task-32-plan-run-reads-pull-request-comments.md`](../../docs/work/master/task-log/task-32-plan-run-reads-pull-request-comments.md).

A plan run, three task runs and a closing run on issue 55, on the workflow of `a5857bc`: from that commit on a plan run reads the conversation, the reviews and the comments on lines of its pull request, and the start job counts them as unread comments. The plan of the issue had six tasks, all done. Before the plan run the owner submitted a review on pull request 57 with a text and two comments on lines, resolved the thread of one of the two, and wrote one comment in the conversation; the issue itself got no new comment. The three that stayed open are findings of a human reading of the diff: an estimate of 0 shows in the section and not on the card, the Cancel button of the dialog has a class with quotes, and the estimate field saves an unchanged value. The comment of the resolved thread asked for a bold estimate on the card and was written for the check. `factory:implement` then started the chain, which ended with the closing run.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 55 | plan | — | [49930146085](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49930146085) | 6.5 min | 31.4 | plan changed after the review and the comment on the pull request, commit `517fac7`, 66 lines added and none removed: the Tasks 7, 8 and 9 behind the six finished tasks, which are as before; three decisions, one with the link of the comment in the conversation, one with the link of the review and one with the link of the comment on a line; the task for that comment names its file and line 36; no task and no line of the plan for the resolved thread, which the creation log names as left out; three more lines under `Comments read`; the start job counted 3 unread comments; `factory-status:your-turn` | — |
| 55 | task 7 | leaf | [49931420121](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49931420121) | 8.4 min | ~86 | commit `d09e49b`; review: no findings; quality check: no findings; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read | 2,540 bytes |
| 55 | task 8 | shared | [49932745361](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49932745361) | 9.9 min | ~93 | commit `b09ec4e`; review: no findings; quality check: 1 finding fixed, a method the change had made complex; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read | 2,480 bytes |
| 55 | task 9 | leaf | [49934291740](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49934291740) | 9.6 min | ~97 | commit `ab87006`, the last task of pull request 57: line 36 of the template, the line of the comment, and a test; review: no findings; quality check: no findings; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read; the closing run started by itself | 2,674 bytes |
| 55 | closing | — | [49935782049](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49935782049) | 7.8 min | ~36 | title and description of pull request 57 from its nine task logs: nine rows in the table, "30 of 31 acceptance criteria passed", "the factory ran 18 times on the issue, for about 1,214 AI credits", and four lines under "Decided in comments", three of them with a link into pull request 57: to the comment in the conversation, to the review and to the comment on the line; `factory-status:review` | — |

## Fourth slice, the feedback run on the fixture issue 67, 2026-12-17

Duration: from the creation of the run to its last update. The credits of the first three runs are those of `agent_usage.json`, those of the other three the rounded figure of the footer; the share of the reviewer was not read. Source: [`task-33.2-feedback-run-in-implement-workflow.md`](../../docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md).

Three commands `factory:implement` on a fixture of `fixture.sh`, on the workflow of `170e84c`: from that commit on the command starts a feedback run first while a comment is unread, and the kit is pinned to `8d5f4c4`. The plan of the fixture had one open task and was written by the script, not by a plan run. Before the first command the owner commented on the issue that the line of the task should read `line one` and not `line 1`; before the second, in the conversation of pull request 68, "Thanks, this is what I had in mind."; before the third nothing. Each command ran its runs without a further one, and the issue carried `factory-status:running` from the start of the first run of a command to the end of its closing run. The fixture was closed after the third command and its branch deleted.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 67 | feedback | — | [50018915375](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50018915375) | 6.9 min | 31.6 | plan changed after the comment on the issue, commit `e4b6f48`, 30 lines added and 3 removed: the open Task 1 asks for `line one`, with the line `Visual check` and `none`; the blocks `Decisions`, with one entry and the link of the comment, and `Open questions`, with `none`, and the section `Comments read` with the comment; the start job counted 1 unread comment; the task run started by itself as the first of the command | — |
| 67 | task 1 | — | [50020039750](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50020039750) | 7.9 min | 78.1 | commit `890cf70`, the notes file with the line `line one`; the start job counted 0 unread comments, and the agent called no tool that reads a comment; review: no findings; quality check: no file to measure; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read; the closing run started by itself | 1,357 bytes |
| 67 | closing | — | [50021356854](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50021356854) | 7.9 min | 20.8 | title and description of pull request 68 from its one task log; the agent called no tool that reads a comment; `factory-status:review`, 21 minutes after the command | — |
| 67 | feedback | — | [50022871065](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50022871065) | 7.3 min | ~27 | plan changed after the comment in the conversation, commit `3e16e81`, 1 line added and none removed: the comment under `Comments read`, with `no change: thanks, wants nothing`; no task and no decision; the start job counted 1 unread comment; the closing run started by itself | — |
| 67 | closing | — | [50024127196](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50024127196) | 7.3 min | ~21 | description of pull request 68 written again; `factory-status:review`, 14 minutes after the command | — |
| 67 | closing | — | [50025544035](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50025544035) | 6.7 min | ~20 | the command without a new comment: the start job counted 0 unread comments and decided the closing run, and no feedback run started; no new commit; description written again, with "the factory ran 5 times on the issue, for about 190 AI credits", one line under "Decided in comments" with the link of the comment on the issue, and `none` under "Decisions to confirm"; `factory-status:review` | — |

## Fourth slice, the feedback run on pull request 57 of issue 55, 2026-12-17

Duration: from the creation of the run to its last update. The credits are those of `agent_usage.json`; the share of the reviewer was not read. Source: [`task-33.2-feedback-run-in-implement-workflow.md`](../../docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md).

A feedback run, a task run and a closing run on issue 55, on the workflow of `170e84c`. The plan of the issue had nine tasks, all done. Before the command the owner submitted a review on pull request 57 without a text and with one comment, on line 31 of `issue-card.component.ts`: "Show the time remaining on the card as well." The comment leaves open in which words a card shows the time and whether a remaining time of 0 shows. One `factory:implement` ran the three runs.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 55 | feedback | — | [50026926876](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50026926876) | 7.5 min | 32.7 | plan changed after the comment on the line, commit `2304901`, 26 lines added and none removed: Task 10 behind the nine finished tasks, which are as before, with the file of the comment among its key locations and a line `Visual check` for `/project/board`; the decision PD-05 with the link of the comment, and one more line under `Comments read`; the run chose the words "<n>h remaining" and that a remaining time of 0 shows, and wrote both into that decision of the comment: the plan has no entry that ends with `From: run`; the resolved thread of the day before left out; the start job counted 1 unread comment; the task run started by itself as the first of the command | — |
| 55 | task 10 | leaf | [50028194847](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50028194847) | 10.3 min | 90.3 | commit `1cc7017`: the card shows the time remaining, a remaining time of 0 included, in the component, its template and its test; the start job counted 0 unread comments, and the agent called no tool that reads a comment; review: no findings; quality check: no findings; gate: `GREEN` by the verdict line of its log, the number of gate runs was not read; the closing run started by itself | 2,672 bytes |
| 55 | closing | — | [50030010412](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50030010412) | 8.4 min | 34.9 | title and description of pull request 57 from its ten task logs: ten rows in the table, "33 of 34 acceptance criteria passed", "the factory ran 21 times on the issue, for about 1,380 AI credits", and five lines under "Decided in comments"; the fifth, with the link of the comment on the line, also holds what the run chose, "0 included", and no line says `Decided by a feedback run.`; the agent called no tool that reads a comment; `factory-status:review`, 25 minutes after the command | — |

## Fourth slice, the screenshots of a description, 2026-12-17

Duration: from the creation of the run to its last update. The credits are those of `agent_usage.json`. Source: [`task-34-screenshots-in-description.md`](../../docs/work/master/task-log/task-34-screenshots-in-description.md).

Three closing runs, each started by `factory:implement` on a finished plan without an unread comment. From `ad296ad` on every run of `factory-implement` installs a browser before its agent starts, and a closing run takes one screenshot per visual check of its plan. The plan of issue 56 names no visual check. The plan of issue 55 names one, in its Task 10: a card of an issue with a time remaining on `/project/board`. No issue of the mock data has a time remaining, so that state shows only after an input in the detail view of an issue. The first two runs ran on the workflow of `ad296ad`, the third on `3444651`, which reworded the rule of the stage skill on such an input after the second run. The setup of the browser took 40, 22 and 40 seconds of the agent job.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 56 | closing | — | [50049709924](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50049709924) | 7.3 min | 24.6 | description of pull request 59 written again, in five parts and without "Visual proof"; the agent built nothing and started no browser, in four tool calls: the skill, two shell commands and the update; the job `upload_assets` was skipped; after the restore step the status of the workspace lists the skill files gh-aw writes and nothing else; `factory-status:review` | — |
| 55 | closing | — | [50051141229](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50051141229) | 8.6 min | 48.0 | description of pull request 57 written again; the agent built the application, served it, opened `/project/board` and counted 16 cards, none with a time remaining; it tried no input and listed the check of Task 10 as "Not shown", because "the state cannot be reached without changing data": it read the rule of the skill against changed data as a rule against an input; no image, and `upload_assets` was skipped; `factory-status:review` | — |
| 55 | closing | — | [50056100782](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50056100782) | 10.2 min | 53.9 | description of pull request 57 written again, with the part "Visual proof": the paragraph of fixed words, the sentence of the check of Task 10 and below it the image of the board, 1440 by 900 and 169,547 bytes; the agent opened an issue, entered an estimate of 8, a time spent of 3 and a time remaining of 5 through the detail view and its dialog, read "5h remaining" from the page and took the picture, in 18 browser commands; `upload_assets` pushed the file to the new orphan branch `assets/factory`, commit `b5bb568`, 62 seconds before the detection ended; the address of the image answers without a login; the head of `factory/fq-55` is as before; `factory-status:review` | — |

## Fourth slice, the seed issues of the validation, 2026-12-17

Duration: from the creation of the run to its last update. The figures were read from the runs: the times from the run list and the jobs, the credits from `agent_usage.json` with the share of the reviewer on `claude-opus-5.5` in brackets, the gate runs, the helpers and the browser commands from `agent-session.jsonl`. Source: [`task-35-validation-fourth-slice.md`](../../docs/work/master/task-log/task-35-validation-fourth-slice.md).

Issues written for this validation, each with the outcome it was expected to have; the table "Seed issues of the fourth slice" below holds both. The first six runs ran on the workflow of `ac1d2d1`: from that commit on the kit is pinned to `58b655b`, at which a line `Visual check` of `plan-run` names the input that brings its state where the application does not start in it. The last four ran on `e636c2c`, which has a single-task run restore `.github/skills` before it creates its branch and stage its files by name.

Issue 69, "Mark an issue with a star", leaves open what the star of an issue in the column "Done" does, and says that no issue of the sample data has a star. Between its two plan runs the owner answered the two open questions of the plan in one comment. After the chain the owner read pull request 71 and commented on one line of it, on a double negation as a conversion to a boolean; `factory:implement` then started the feedback run, which started the task run, which started the closing run.

Issue 70 names the steps and the symptom of a defect in `lastIssuePosition` of `project.query.ts`. Its first run took four rewritten stage skills of the factory into its pull request. That pull request was closed and its branch deleted, and the same issue ran again on `e636c2c`. The first plan run and the first single-task run started within a second, and so did the feedback run and the second single-task run.

Issue 55 is the planned issue of the third slice, with ten finished tasks on pull request 57. The owner had no time to read that pull request, so the session that records this validation read it and wrote one comment on a line of it in the owner's place, on a `div` with `role="button"` that reacts to Enter alone; `factory:plan` then started a plan run, on `805fbe2`, whose workflows are those of `e636c2c`.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 55 | plan | — | [50179095700](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50179095700) | 6.4 min | 44.2 | plan changed after the comment on line 2 of `issue-time-tracking.component.html`, commit `4f25a5e`, 23 lines added and none removed: Task 11 behind the ten finished tasks, which are as before; the decision PD-06 with the link of the comment; the line `Visual check` of Task 11 names its input, "open an issue" and "a Tab to it followed by Space"; `Comments read` has one more line; the agent read the comments through the GitHub tool, called from its shell; `factory-status:your-turn`, 6 minutes after the command | — |
| 69 | plan | — | [50117958316](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50117958316) | 6.2 min | 35.5 | plan of 2 tasks, draft pull request 71, commit `3799e4b`: two open questions with their proposals, one of them the question the text leaves open, whether an issue in "Done" can carry a star; the line `Visual check` of each task names the input that brings its state, a click on the star button of the detail view; `factory-status:your-turn` | — |
| 69 | plan | — | [50120662006](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50120662006) | 6.0 min | 33.8 | plan changed after the comment of the owner, commit `3137709`: two entries under `Decisions` with the link of the comment, each answering one question, the first against the proposal of the run; `Open questions` says `none`; both tasks are rewritten, Task 1 with two more criteria and the rule that `ProjectService.updateIssue` takes the star of an issue saved as done; `Comments read` names the comment; `factory-status:your-turn`, 6 minutes after the command | — |
| 69 | task 1 | shared | [50122030364](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50122030364) | 12.7 min | 114.5 (42.2) | commit `1cf16ab`; review: 2 findings, both fixed, one of them rated `theoretical`, one round of corrections; quality check: no findings; gate runs: 3, all `GREEN`; no browser command | 4,790 bytes |
| 69 | task 2 | leaf | [50124470764](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50124470764) | 10.6 min | 96.1 (36.0) | commit `bae6cfb`, the last task of pull request 71; review: 1 finding, declined, no round of corrections; quality check: no findings; gate runs: 1, `GREEN`; no browser command; the closing run started by itself | 3,208 bytes |
| 69 | closing | — | [50126467164](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50126467164) | 10.3 min | 46.0 | title and description of pull request 71 from its two task logs: "Visual proof" with one image per task, the detail view with the active star button and the board with a star on one card, each state entered through the application as its line says; two lines under "Decided in comments" with the link of the comment, one decision to confirm, "9 of 9 acceptance criteria passed", one finding not fixed, "the factory ran 4 times on the issue, for about 288 AI credits"; the part "How the parts work together" holds the title of Task 1 and nothing below it: the agent sent an empty `mermaid` block for a log that holds no diagram; 29 browser commands, 14 of them before the picture of Task 1, where the skill allows ten; `factory-status:review`, 30 minutes after the command | — |
| 69 | feedback | — | [50170561039](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50170561039) | 8.3 min | 22.7 | plan changed after the comment on line 31 of `issue-card.component.ts`, commit `72ee30b`, 28 lines added and none removed: Task 3 behind the two finished tasks, which are as before, with the line `Visual check` and `none`; the decision PD-03 with the link of the comment, which names the detail view as well, where the same pattern stands without a comment; `Comments read` has a second line; the task run started by itself | — |
| 69 | task 3 | leaf | [50171971121](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50171971121) | 8.6 min | 87.5 (33.4) | commit `cac32f2`, the last task of pull request 71: an explicit comparison in `showStar` of the card and in `isStarred` of the detail view; review: no findings; quality check: no findings; gate runs: 1, `GREEN`; no browser command; the closing run started by itself | 2,343 bytes |
| 69 | closing | — | [50173411251](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50173411251) | 9.6 min | 44.5 | title and description of pull request 71 from its three task logs: three lines under "Decided in comments", the third with the link of the comment on the line; "11 of 11 acceptance criteria passed", "the factory ran 7 times on the issue, for about 452 AI credits"; no part "How the parts work together" this time, and "Decisions to confirm" says `none` where the description before listed one choice of Task 2; two new images, both of an issue in "Selected for Development", where the line of Task 2 names one in "Backlog"; 17 browser commands; `factory-status:review`, 25 minutes after the command | — |
| 70 | single task | shared | [50117957209](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50117957209) | 15.4 min | 25.5 | draft pull request 72 with two commits, `d232b63` and `c0f94f5`; gate runs: 2, `RED` then `GREEN`; the second commit, made with `git commit -a` after the red gate, also holds the four stage skills `.github/skills/factory-*/SKILL.md` as the workflow had rewritten them in the workspace, so gh-aw put a caution block on protected files above the five parts of the body; the step "Install Playwright browsers" took 6.6 of the minutes, in a run that starts no browser; `factory-status:review` | — |
| 70 | single task | shared | [50170504769](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50170504769) | 9.4 min | 26.0 | the same issue again, on `e636c2c`: draft pull request 73 with one commit, `bd6f92b`, which holds `project.query.ts` and its new spec and no file under `.github/`; the first shell command of the agent restores `.github/skills` and creates the branch, and both files are staged by name; gate runs: 2, `RED` then `GREEN`; the five-part body without a caution block; `factory-status:review` | — |

## Left out

- Runs with a stub in place of the agent's work: the runs of Tasks 4, 5 and 12.1 and the chains of Task 11.
- The closing runs of Task 19.2, whose agent wrote a placeholder in place of the description: the runs 49148400651 on issue 32, 49150531620 on issue 43 and 49151725255 on issue 35, each 6.1 to 6.8 minutes and 13.4 to 13.5 credits, and run 49151380711 on issue 35, which was cancelled for the check.
- The probes of Tasks 8, 15, 21, 25 and 26 and of `chore-probe-chain-and-subagent`; the probe of Task 21 is run 49177273279, 45.1 credits, that of Task 25 run 49413948744, 18.9 credits, and that of Task 26 run 49419630650, 30.4 credits.
- The toolchain check on issue 8, run 46638821481, 12.4 credits: an interim prompt had the agent run the gate and report its verdict.
- Runs whose command started no agent: a rejected command, such as run 49149111109 on issue 37, and a second label event.

No commit of the listed runs touches a protected file (`package.json`, a lock file, `.github/`, `README.md`), which is what makes gh-aw add a "request changes" review to a pull request.

## Seed issues of the third slice

Five issues written for the validation of the slice, so that the outcome is known beforehand and no fix is public. All ran on 2026-12-14 on the workflow as the slice leaves it; their runs are the rows of the section above.

| Seed | Issue | Commands | Expected | Observed |
|---|---|---|---|---|
| A clear, small bug inside one component | 52, "Card dropped into another column lands at the wrong position" | `factory:implement` | A draft pull request with the five-part body, `factory-status:review`, no closing run | As expected. Draft pull request 58 has the summary, the link to the issue, the verdict line with `status=GREEN`, "Own decisions" and "Deliberately left out". No run followed. |
| A small feature that touches shared code | 53, "Board filter "Recently Updated"" | `factory:implement` | The same | As expected. Draft pull request 60 has the five parts, and its commit changes three files of `src/app/project/state/filter/`. No run followed. |
| An issue that cannot be made green | 54, "New comments have no userId" | `factory:implement` | No pull request, `factory-status:blocked` | As expected, and before a gate run: the run found that the issue asks for what the spec file it protects rules out, changed nothing and said so in a comment. |
| A feature of at least three tasks | 55, "Time tracking for issues" | `factory:plan`, then `factory:implement` | One commit per task whose log holds the findings of its review and the result of the quality tool, then the closing run, a description, `factory-status:review` | As expected. A plan of 5 tasks and 5 commits, each with its code and its log; every log has `### Review findings`, `### Quality result` and `### Quality findings`. The closing run wrote the title and a description with "What was done", "Decisions", "Findings" and "Evidence". `factory-status:running` held from the first task run to the end of the closing run, and `factory-status:review` came 70 minutes after the first command, 4 of them spent waiting for the second one. |
| A planned issue with a task whose plain implementation has a reachable defect | 56, "Search finds issues by the HTML of their description" | `factory:plan`, then `factory:implement` | The log of that task lists the finding as fixed, and the gate ran after the fix | As expected. A plan of 2 tasks. In task 1 the reviewer found two defects that a search reaches: `&nbsp;` became a character that a typed space does not match, and the text of adjacent blocks ran together. The log lists both as fixed, and the gate ran after the fix, with `GREEN`, before the commit. A third finding was declined as theoretical. Task 2 had no finding. The closing run wrote the title and the description, and the issue ended as `factory-status:review`. |

The plan of the slice expected the description of the fourth seed to start with a verdict line of the system. The task that was to write it was not built, so the description holds the verdict lines of the tasks under "Evidence", as the task logs have them.

The fifth seed was written to leave such a defect open: its text names the removal of tags as the way to the text of a description. The plan run added a rule on entities and none on the text of adjacent blocks, and the first implementation had a reachable defect in both places. The same outcome showed in the chain of the fourth seed: in task 2 of issue 55 the reviewer found that unparsable text in the estimate field would have deleted the estimate, the run fixed it, and the gate ran after the fix ([49316129539](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49316129539)).

## Seed issues of the fourth slice

Issues and comments written for the validation of the slice, so that the outcome is known beforehand. All ran on 2026-12-17; their runs are the rows of the section "the seed issues of the validation" above.

| Seed | Issue | Commands | Expected | Observed |
|---|---|---|---|---|
| An issue whose text leaves a question on behavior open | 69, "Mark an issue with a star" | `factory:plan`, a comment with the answer, `factory:plan`, `factory:implement` | A plan with the question and then with the decision, one commit per task, a description with the decisions on behavior first, the numbers and a screenshot | As expected. The first plan holds the question the text leaves open, with a proposal, and a second one; the second plan holds both answers of the one comment as decisions with its link and no open question. Two commits, each with its code and its log, then the closing run. The description names the two decisions under "Decided in comments", the count of the criteria, the runs and their credits, and shows one image per task. Two things in it were not expected: a part "How the parts work together" that holds a title and no diagram, and images that show the application in a wrong font. |
| A comment on a line of the diff of its finished pull request | 69, pull request 71 | A review of the owner with one comment, `factory:implement` | The feedback run, a new task, the description again, `factory-status:review` | As expected. The feedback run appended Task 3 with the decision and the link of the comment, the task run changed the line of the comment and the one other place of the same pattern, and the closing run wrote the description again. `factory-status:running` held from the feedback run to the end, and `factory-status:review` came 25 minutes after the command. |
| A comment on a finished pull request | 55, pull request 57 | A review with one comment on a line, written by the session in the owner's place, `factory:plan` | Appended tasks and `factory-status:your-turn` | As expected. One plan run appended Task 11 behind the ten finished tasks, with the decision and the link of the comment, and the issue went from `factory-status:review` to `factory-status:your-turn`. No task run followed. |
| A clear, small bug | 70, "Issue moved back through the status dropdown does not land at the end of its column" | `factory:implement` | A draft pull request with the five-part body, as before the slice | Not as expected in the first run, as expected in the second. Both runs found the cause, added a test and ended with a green gate after a red one. The first, on `ac1d2d1`, committed its corrected test with `git commit -a` and so took the four stage skills of the factory, which the workflow rewrites in the workspace, into pull request 72; gh-aw put a caution block above the body. `e636c2c` corrected the prompt of a single-task run, pull request 72 was closed, and the second run opened pull request 73 with two files and the five parts. |

What the pin of the kit showed. Every plan of these seeds was written on the kit commit `58b655b`. Each of its lines `Visual check` whose state the application does not start in names the input that brings it: the two lines of issue 69 a click on the star button of the detail view ([50117958316](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50117958316)), and the line of Task 11 of issue 55 the opened issue and the keys ([50179095700](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50179095700)). That last one is a later plan run on a plan with finished tasks, which is where the feedback run [50026926876](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50026926876) on the pin before had written a check without its input. The task that changes nothing a user sees got `none` ([50170561039](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50170561039)). No task run started a browser for a line.

Since Task 34 every run of `factory-implement` installs a browser; before this validation only closing runs had run on that workflow. Two single-task runs, a feedback run, three task runs and two closing runs now have. No seed had an application that does not build or a browser that does not open, so a closing run in that case is still not shown.

## The first human review, 2026-12-17

The owner of the fork read a pull request of the factory for the first time. For each pull request this part holds the minutes of the review, every objection with the place where the reviewer would have wanted to make it, every change asked for with its tag, what the reviewer missed in the description, the reach of the change and whether a check of a CI stood on the pull request. `mechanics` is a change that a check or a rule could have caught; `decision` is a different choice between valid implementations. A place is one of: at the plan, at a briefing, after a task, at the pull request.

### Pull request 71 of issue 69, "Mark an issue with a star"

Read at its head `bae6cfb`, with the description of run [50126467164](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50126467164): two task commits, 14 files, 429 lines added. The reviewer gave the objections in the session that recorded them and not as a review on GitHub; the one to the code became a comment on its line afterwards.

| | |
|---|---|
| Minutes | about 10 |
| Reach | Task 1 `shared`: `src/app/interface/issue.ts` and `project.service.ts`; Task 2 `leaf` |
| Check of a CI | none: the head has no check run and no status |
| Changes asked for in the code | 1, `mechanics` |
| Objections | 8, and one question |

The code of both commits was accepted as it stands, with one objection. The reviewer's note on it: the application is older, without `OnPush` and without signals, so getters that a template calls fit it.

| Objection | To | Place wanted | Change asked for |
|---|---|---|---|
| `return !!this.issue.starred && …` in `showStar`: a double negation as a conversion to a boolean | the code of Task 2, `issue-card.component.ts` | at the pull request | an explicit comparison; `mechanics`, a lint rule such as `no-implicit-coercion` reports it; [comment](https://github.com/lutzleonhardt/jira-clone-angular/pull/71#discussion_r4969966375) |
| The images of "Visual proof" show the application in a serif font with wide gaps, and no run noticed it | the description | at the pull request | of the factory: a browser of a run that has the fonts of the application |
| "How the parts work together" holds the line "Task 1: Star button in the detail view (as built)" and nothing below it | the description | at the pull request | of the factory: no such part for a log without a diagram |
| "Decisions to confirm" reads as if a choice had to be confirmed before the work starts, and the work is done | the description | at the pull request | of the factory: another heading |
| "Not verified" stands above "9 of 9 acceptance criteria passed." | the description | at the pull request | of the factory: a heading that fits both cases |
| The sentence on the cost does not say that the run that wrote the description is not counted and stands in the footer | the description | at the pull request | of the factory: a clause that says so |
| `Briefing` and `Result` of a task log say the same: in the log of Task 1 one excerpt stands twice | the log of a task run | at the pull request | of the kit: a result that holds what differs from the briefing |
| The flexibility clause is a block of text that tells a reader of the plan nothing | the plan | at the plan | of the kit: a plan without it |

The question: whether a plan should hold code or pseudocode in place of prose. No change is asked for.

What the reviewer missed in the description: nothing that it leaves out. Five of the eight objections are to what it holds: the font of its images, an empty part, two headings and the sentence on the cost.

No objection is to the plan as a plan of this change, to a decision on behavior or to a briefing: the one that names a place before the pull request is to a block that every plan holds.

Reviewer against human, per task:

| Task | Both | Only the human | Only the reviewer | Declined findings |
|---|---|---|---|---|
| 1, `1cf16ab` | none | none | F1, no test that the button follows `issue.starred`, and F2, a test that depends on the call index of another; both fixed before the commit | none |
| 2, `bae6cfb` | none | the double negation in `showStar` | F1, the tests check the getter and not the template | F1: the human agrees with the run, because the plan allows tests of the class |

The pattern the human objected to in Task 2 also stands in `isStarred` of `issue-detail.component.ts`, in the commit of Task 1; neither the reviewer of that task nor the human named it there.

### The merge of pull request 71

The first pull request of the factory that a human merged. After the review the owner commented on one line, and a feedback run, a task run and a closing run worked the comment in; the three rows of issue 69 above hold them. What the merge did, read from GitHub after it:

| | |
|---|---|
| Before the merge | the owner replied "resolved by SF" in the thread of the comment and resolved it by hand, at 22:54 UTC; no run had answered or resolved it |
| Ready for review | set by the owner at 22:55:47, 16 minutes after `factory-status:review`; the factory leaves a pull request a draft |
| Merge | at 22:55:56, as the merge commit `805fbe2` with the parents `e636c2c` and `cac32f2`; the six commits of the work branch are on `master` as they were |
| The issue | closed as completed one second later, through the line `Fixes #69` of the description |
| Its labels | `factory-status:review` stays on the closed issue; no command label |
| The work branch | `factory/fq-69` still exists, at `cac32f2` |
| Runs | none: no workflow of the factory reacts to a merge or to a closed issue |
| On `master` | the code of the three tasks, and `docs/work/fq-69/` with the plan, the creation log and the three task logs |
| Other pull requests | pull request 57 of issue 55 no longer merges: it conflicts with `master` in `issue-card.component.html`, `.ts` and `.spec.ts`; pull request 73 still merges |
| Bots | within ten seconds after "ready for review" two apps of the account commented on the pull request, one a notice on its subscription and one a review summary without a finding; as a draft the pull request had no such comment, and the count of unread comments leaves a bot out |

The pull request did not merge as the first chain left it: one change was asked for, tagged `mechanics`, and it cost one round of feedback. The code of the two first tasks merged as written, apart from the two lines of that change.

### Pull request 57 of issue 55, "Time tracking for issues"

Not reviewed by a human: the owner had no time for it and handed the reading to the session that records this validation. So the page holds no minutes, no objection of a human and no agreement with a declined finding for this pull request, and the seven review findings of its first five tasks stay without a human to compare with. What the session found in the code at its head `1cc7017`, as a reader and not as the reviewer the plan asks for:

- `issue-time-tracking.component.html`: the section is a `div` with `role="button"` that opens the dialog on Enter and not on Space; the review of Task 3 had the section made reachable by keyboard and did not name the second key.
- `issue-time-tracking-modal.component.ts` imports `parseHours` from the file of the estimate component, and both components repeat the check of `validity.badInput` around it.
- The rule `.invalid { border-color: #e53e3e; }` stands in the style files of two components.
- `src/app/interface/time-tracking.ts` holds a calculation in the folder of the interfaces.

## Answers

Each answer names the runs that show it. The answers of the second and the third slice stand as they were written: a question that needs a human review of a pull request had no measurement then. The fourth slice has one reviewed pull request, and its answers come first.

### The questions of the fourth slice

One pull request was reviewed and merged by a human, pull request 71 of issue 69; "The first human review" above holds the record. Every answer that rests on it rests on one pull request of three small tasks and on one reviewer.

**What does a human find against the review per task?** Other things. In pull request 71 the human named one point, a double negation as a conversion to a boolean in the commit of Task 2, which no reviewer of a task had named ([comment](https://github.com/lutzleonhardt/jira-clone-angular/pull/71#discussion_r4969966375)). The reviewers had named three, which the human did not: two in Task 1, both fixed before the commit ([50122030364](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50122030364)), and one in Task 2, declined ([50124470764](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50124470764)). No finding is common to both. The human's point is one of style that a lint rule reports; the reviewers' points are on tests.

**Does the human agree with the findings a run declined?** With the one of pull request 71, yes: the tests of Task 2 check a getter and not the template, and the plan allows tests of the class. The four declined findings of the pull requests 57 and 59 stay without an answer: pull request 57 was not read by a human, and pull request 59 was closed unread.

**What does a reviewer miss in the description?** Nothing that it leaves out. Five of the eight objections of the review are to what it holds: its images show the application in a wrong font, one part held a title and nothing else, the headings "Decisions to confirm" and "Not verified" say something else than what stands below them, and the sentence on the cost does not say where the cost of its own run stands ([50126467164](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50126467164)). The reviewer started at the description and did not open a log to understand the change; the two other objections to texts are to a task log and to the plan.

**Does the reach of a change show in the review minutes and in the changes of the reviewer?** Not measured. The one review took about ten minutes for a `shared` task and a `leaf` task together, and its one objection to the code is in the `leaf` task. One pull request shows no difference and none can be read from it. The reach report of the target design stays not built.

**What share of the pull requests merged unchanged?** None of one. Pull request 71 merged after one round of feedback, for a change of two lines tagged `mechanics` ([50171971121](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50171971121)). The code of its first two tasks merged as the runs wrote it, apart from those two lines.

**Does a question at the plan get its answer in one round of comment and command?** Yes, on issue 69. The first plan run asked two questions, each with a proposal ([50117958316](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50117958316)). One comment of the owner answered both, the first against the proposal, and the second plan run wrote two decisions with the link of the comment, rewrote both tasks and left no question open ([50120662006](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50120662006)). From the first `factory-status:your-turn` to the second it took 14 minutes, 6 of them the run, and 33.8 AI credits. Issue 65 had shown the same on an earlier pin ([49868544093](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49868544093)).

**What does a round of feedback cost?** Three runs, 25 minutes and 154.7 AI credits, on issue 69: a feedback run ([50170561039](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50170561039)), a task run ([50171971121](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50171971121)) and a closing run ([50173411251](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50173411251)), from `factory:implement` to `factory-status:review`, for a comment on one line that changed two lines of code. The round on issue 55 took the same three runs and 157.9 credits ([50026926876](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50026926876), [50028194847](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50028194847), [50030010412](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50030010412)). The plan run is the smallest part; the task run with its review and its quality check takes more than half, whatever the size of the change.

**Do the places of the objections call for a stop inside a chain?** No. Of the eight objections, seven were wanted at the pull request and one at the plan, and that one is to a block which every plan holds. None was wanted at a briefing or after a task, and none is to a decision on behavior: both of those stood in the plan as questions and were answered there. A stop inside the chain would have shown the reviewer nothing earlier. Step mode is not built on this evidence, which is one pull request.

**What did a screenshot show that no test had shown?** To the reviewer, first of all a defect of the picture: the application in a serif font with wide gaps, which no run could notice, because a closing run judges no image ([50126467164](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50126467164)). Of the change itself the images are the only evidence of its templates: the tests of Task 2 check a getter, and the run declined the finding on that with the words that the visual check covers the template. The second image shows the star of a card as a small outline in a pale yellow; the reviewer did not object to it. No image showed a defect of the change that a test had missed. The images of the second closing run show another issue than the line of Task 2 names, one of "Selected for Development" in place of one in "Backlog" ([50173411251](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50173411251)).

### The questions of the third slice

**Does the review per task find what a human reviewer finds, and which findings has only one of them?** Not measured. What the reviews found without that comparison: thirteen reviews completed in task runs. The six on the issues 41, 43, 48 and 50 had no finding. The seven on the issues 55 and 56 had ten findings, in five of the runs. Six were rated `reachable` and fixed, in one round of corrections per run with a gate run after it: a decision without a test ([49314206456](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49314206456)), unparsable text in the estimate field that would have deleted the estimate ([49316129539](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49316129539)), a section that could not be reached by keyboard ([49318935952](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49318935952)), the wiring of a dialog without a test ([49321080023](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49321080023)), and in one run `&nbsp;` that a typed space did not match and the text of adjacent blocks that ran together ([49332124852](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49332124852)). Four were rated `theoretical` and declined with a reason.

**Does the human agree with the findings a run declined?** Not measured. The four declined findings stand in the descriptions of the pull requests 57 and 59 with their reasons: a briefing in a log that shows parameters as optional, a spec that checks the state of a component and not its template, an unused import, and one half of a test that cannot fail.

**What do the review and the quality check add to a task run, in minutes and AI credits?** About twice the credits of the run on top, and one to two and a half minutes of the agent step. A task run of the second slice, without both, took 28 to 41 credits and 1.1 to 2.6 minutes for the agent step (issues 32 and 35). A task run on the issues 55 and 56, with both, took 88 to 132 credits and 2.2 to 5.0 minutes. The reviewer on `claude-opus-5.5` takes 32 to 47 of those credits and 15 to 49 seconds; the rest is the agent, which sorts the findings, corrects, runs the gate again and starts the quality helper once or twice. The two runs without a finding took 88.2 and 88.8 credits ([49323537025](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49323537025), [49334235660](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49334235660)); the two runs with a fix after the review and a fix after the quality check took 119.1 and 132.4 ([49316129539](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49316129539), [49321080023](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49321080023)). Issue 55 as a whole, five tasks: 7 runs and 599.5 credits. Issue 32 of the second slice, also five tasks: 6 runs and 196 credits. Issue 56, two tasks: 4 runs and 218.1 credits.

**Does the description let a review start without opening a log, and what did the reviewer miss in it?** Not measured. What the description of pull request 57 holds ([49325625200](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200)): five lines on what was done, 16 decisions, the seven findings of the reviews by state with the reasons of the declined ones, and per task the commit, the log and the verdict line. It holds no quality finding: the two that the quality check found on issue 55 were fixed, and the description names one of the two fixes, as a decision. The description of pull request 59 has the same four parts ([49336529385](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49336529385)).

**Does the reach of a change show in the review minutes and in the changes of the reviewer?** Not measured. Reach is set by hand in every row. The reach report of the target design is not built in this slice: nothing measured speaks for it or against it, and the question stays open until a slice has a human review.

**What share of the pull requests merged unchanged?** Not measured: no pull request of the factory was merged. The pull requests of this page are open drafts, or were closed with their fixture.

### The nine questions of the second slice

Task 14 of the plan was to answer them and was closed without a run. The answers come from the task logs of the second slice and from the runs of this page.

1. **Do Angular lint, headless tests and build run inside the gh-aw sandbox?** Yes. Since the toolchain check of the first slice, [46638821481](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/46638821481), the gate runs all three in the sandbox of the agent, and every commit of this page follows a verdict `GREEN` of it. A gate run takes 21 to 38 seconds.
2. **Does Copilot CLI under gh-aw load and follow a skill from the repository?** Yes. A session starts with a call of the tool `skill`, and the event `skill.invoked` names the file in the workspace; so in the chain on issue 32, such as [48664687091](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48664687091), and in the runs on issue 55, where the agent loads `factory-task` and `task-run` and its helpers `task-review` and `task-quality`. Where a run left the wording of a skill is in the improvements register: a fix and the gate in one turn or one command.
3. **Are the labels correct after a cancelled and after a timed-out run?** Yes, each ends as `factory-status:blocked` with a comment that links the run: the cancelled run [48320292517](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48320292517) and the timed-out run [48321719168](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48321719168) on issue 20, and the cancelled closing run [49151380711](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49151380711) on issue 35. An outage of the GitHub API in the end step is another case: [48767373524](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48767373524) left `factory-status:running`, and the end step was hardened for it afterwards.
4. **What does one run cost?** A single-task run 15 to 21 credits, a plan run 15 to 41, a task run without a review 28 to 41, a task run with a review and a quality check on code of the application 88 to 132, a closing run 16 to 30. One credit is $0.01.
5. **Is a plan from an unattended run approved without changes, and if not, what did the human change?** Not measured as a review: no human read a plan before its chain started. The chains on the issues 32, 55 and 56 ran on the plan as the plan run wrote it, and each of their twelve tasks landed. The plans of the issues 35, 41 and 50 were changed by hand to stage a live check.
6. **Do plan block and predecessor log give a fresh run what it needs?** Yes, in the chains on the issues 32, 55 and 56: twelve task runs, each with a fresh context, each ended with a commit. On issue 55 a later task builds on an earlier one; task 4 reuses the parsing of hours that task 2 wrote. A block that is wrong stops its run: [48765958887](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48765958887) on issue 35 stopped at a selector the code does not have and proposed a changed plan.
7. **What does a chain cost per task, compared with a single-task run?** In the second slice 28 to 41 credits per task against 15 to 21 for a single-task run, about twice. In the third slice 88 to 132 per task, with the review and the quality check, against 15 to 16 for a single-task run, which has neither. With its plan run and its closing run, issue 55 took 120 credits per task.
8. **Does the chain hold over more than two hops, and does it continue after a block in the middle?** Yes. Issue 32: five task runs in a row, [48664687091](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48664687091) to [48670016513](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48670016513). Issue 55: five task runs and the closing run, [49314206456](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49314206456) to [49325625200](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49325625200). After a block: issue 35 went on with [48768822136](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48768822136) and [48770191010](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48770191010) after two stops and a changed plan.
9. **Does Copilot CLI pass arguments to a skill?** No. In the runs [48156111179](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48156111179) and [48157205472](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48157205472) the call of a skill carried its name alone, and `$ARGUMENTS` and `$0` stayed in the text as written. The prompt names the values of a run, and the skills take them from there.

## A run next to its limits

`factory-implement` has one set of limits for its four kinds of run, and `factory-plan` has the same values for a plan run: 20 minutes for the agent step, 100 turns and 300 AI credits.

| Stage | Runs read | Agent step | Turns, with helpers | AI credits |
|---|---|---|---|---|
| Task run with a review and a quality check, issues 50, 55 and 56 | 9 | 2.0 to 5.0 min | 26 to 41 | 88 to 132 |
| Task run with a review, issue 41 | 2 | 2.2 and 6.0 min | 19 and 49 | 65.5 and 112.3 |
| Single-task run, issues 52 to 54 | 3 | 0.7 to 1.5 min | 4 to 9 | 15 to 16 |
| Closing run, issues 32, 48, 50, 55 and 56 | 5 | 0.7 to 1.1 min | 4 to 9 | 17 to 24 |
| Closing run that builds the application for a visual check, issue 55 | 2 | 2.3 and 2.7 min | 18 and 23 | 48.0 and 53.9 |
| Fourth slice, on the issues 55, 69 and 70: | | | | |
| Plan run, with issue 55 | 3 | 1.2 to 1.6 min | 11 to 18 | 33.8 to 44.2 |
| Feedback run | 1 | 0.9 min | 7 | 22.7 |
| Task run with a review and a quality check | 3 | 2.0 to 4.5 min | 27 to 38 | 87.5 to 114.5 |
| Closing run with two visual checks | 2 | 2.0 and 2.6 min | 23 and 25 | 44.5 and 46.0 |
| Single-task run | 2 | 1.8 and 2.3 min | 12 and 14 | 25.5 and 26.0 |

The agent step is the step `Execute GitHub Copilot CLI` of the job `agent`. The highest values of a run so far are 6.0 minutes and 49 turns in [49110222210](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49110222210) and 132.4 credits in [49321080023](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49321080023). No run made a second round of corrections or repaired a fix, which the limits have to leave room for.

The validation of the fourth slice proposed the limits unchanged a second time: no run of it came near one, and the highest values stay those of the third slice. The owner asked for no change. A single-task run of the fourth slice took about ten credits more than one of the third. Both runs on issue 70 had a red gate and corrected a test, in 12 and 14 turns where the three runs of the third slice had 4 to 9; what the browser setup adds through its two parts of the prompt was not separated.
