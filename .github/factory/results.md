# Results of the runs

One row per real run of the factory. A run is real when its agent was to start on the final skill of its stage; what is left out is listed at the end. This page starts with the runs of the first two slices, 2026-12-01 to 2026-12-11; the third slice follows, from 2026-12-13 on. The numbers of the first two slices come from the task logs under [`docs/work/master/task-log/`](../../docs/work/master/task-log/); nothing was read from GitHub again for them. The numbers of the third slice were read from the runs.

No run of the first two slices had a reviewer; from the third slice on a task run has its change reviewed before the commit, and the row says what the review found. No human has reviewed a pull request of this page. The reviewers of a probe read one commit, `9d231c4`; their findings are in the log of Task 15, [`task-15-probe-review-and-closing-run.md`](../../docs/work/master/task-log/task-15-probe-review-and-closing-run.md).

## How to read a row

- **Stage:** `plan`, `task N` of a planned issue, `closing` for the closing run of its chain, or `single task` for an issue without a plan.
- **Reach:** `leaf` is a change inside one page or component. `shared` touches code that many files import: `src/app/interface/`, `src/app/project/state/` or `src/app/project/utils/issue.ts`. It is set by hand from the paths of the commit. A run that changed no code has `—`.
- **Duration:** each section says from where to where it is measured.
- **AI credits:** those of the agent job, from `agent_usage.json` or `gh aw audit`; from the third slice on they include the reviewer, whose share stands in brackets. A value with `~` is the rounded figure in the footer of gh-aw's comment; `not read` means that nobody read the figure. Detection adds 1 to 2 credits per run and is not counted. One AI credit is $0.01.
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
| 41 | task 1 | — | [49103614529](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49103614529) | 7.7 min | 36.6 | stopped at the start of the reviewer: the call failed with HTTP 400, as the review model named for this run intends; `factory-status:blocked` | — |
| 41 | task 1 | — | [49104391297](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49104391297) | 7.9 min | 35.2 | stopped at the second gate verdict that was not GREEN, before the review: the edit of the fix did not apply, and the gate ran in the same turn; `factory-status:blocked` | — |
| 41 | task 1 | shared | [49109473782](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49109473782) | 8.2 min | 65.5 (30.6) | commit `2fbf741`; review: no findings | 2,988 bytes |
| 41 | task 2 | leaf | [49110222210](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49110222210) | 12.0 min | 112.3 (35.8) | commit `374f9e5`, the last task of pull request 42; review: no findings; `factory-status:review` | 3,837 bytes |

The commit of task 2 also changes `tsconfig.spec.json`, a file outside its component.

## Third slice, the chain on the fixture issue 43, 2026-12-13

Duration: from the creation of the run to its last update. Source: [`task-19.2-closing-run-stub-agent.md`](../../docs/work/master/task-log/task-19.2-closing-run-stub-agent.md). The reviewer of the task run is a subagent on `claude-opus-5.5`.

Issue 43 was a fixture of `fixture.sh`: its plan has one task, which adds a line to a notes file next to the plan. The run changes no code, so its figures are those of a task run with its review before any work on the application. The issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 43 | task 1 | — | [49149834261](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49149834261) | 7.1 min | 62.8 (27.9) | commit `eb0d543`, the last task of pull request 44; review: no findings; the closing run started by itself | 1,376 bytes |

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
| 48 | task 1 | — | [49243145781](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49243145781) | 8.5 min | 63.8 (28.7) | commit `6044898`, the last task of pull request 49; two calls of `code-health`, each answered with the score 10.0; the run left out a third call that its block asked for, and declared that; review: no findings; the closing run started by itself | 2,321 bytes |
| 48 | closing | — | [49244377866](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49244377866) | 7.3 min | 17.2 | title and description of pull request 49 from its one task log, 2 decisions; `factory-status:review` | — |

## Third slice, the chain on the fixture issue 50, 2026-12-14

Duration: from the creation of the run to its last update. Source: [`task-22.2-quality-check-in-task-run.md`](../../docs/work/master/task-log/task-22.2-quality-check-in-task-run.md). The reviewer of a task run is a subagent on `claude-opus-5.5`. The quality helper is a subagent without a named model; it ran on `claude-sonnet-5.5`, the model of the agent, and its share is part of the credits outside the brackets.

The first task runs with a quality check. Three things of this chain were arranged for the live check of Task 22.2. Issue 50 was a fixture of `fixture.sh` whose plan was replaced. The commit `2e9e313` put a helper with two functions on the work branch, each nested five conditions deep, with its tests; no file of the application imports it, and the task adds one rule to one of the functions. And the first task run ran on a temporary commit of `master`, `ef0ec07`, that skips the install of the CodeScene CLI, so the tool of the quality check could not be called; `146c167` reverts it. The issue, its pull request and its branch were removed after the check.

| Issue | Stage | Reach | Run | Duration | AI credits | Outcome | Task log |
|---|---|---|---|---|---|---|---|
| 50 | task 1 | — | [49270241081](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49270241081) | 7.3 min | 91.0 (34.1) | stopped in the quality check: three calls of `code-health` failed with "the CodeScene CLI is not installed in this run", as the temporary commit intends, and the quality file ended with `tool: failed`; review: no findings; no commit, `factory-status:blocked`; the quality helper took 15.7 credits | — |
| 50 | task 1 | leaf | [49271760045](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49271760045) | 9.4 min | 100.8 (31.8) | commit `b063fe4`, the last task of pull request 51; review: no findings; quality check: 2 findings, one `worsened` from a nesting depth of 5 to 6 and fixed by a new function, one `existed` and registered; the gate ran again after the fix, and the second measurement classed both as `existed`; 2 lines of `docs/improvements.md` in the commit; the two quality helpers took 23.7 credits; the closing run started by itself | 2,992 bytes |
| 50 | closing | — | [49273359984](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49273359984) | 6.8 min | 17.2 | title and description of pull request 51 from its one task log, 1 decision, no quality finding in the description; `factory-status:review` | — |

## Left out

- Runs with a stub in place of the agent's work: the runs of Tasks 4, 5 and 12.1 and the chains of Task 11.
- The closing runs of Task 19.2, whose agent wrote a placeholder in place of the description: the runs 49148400651 on issue 32, 49150531620 on issue 43 and 49151725255 on issue 35, each 6.1 to 6.8 minutes and 13.4 to 13.5 credits, and run 49151380711 on issue 35, which was cancelled for the check.
- The probes of Tasks 8 and 15 and of `chore-probe-chain-and-subagent`.
- The toolchain check on issue 8, run 46638821481, 12.4 credits: an interim prompt had the agent run the gate and report its verdict.
- Runs whose command started no agent: a rejected command and a second label event.

No commit of the listed runs touches a protected file (`package.json`, a lock file, `.github/`, `README.md`), which is what makes gh-aw add a "request changes" review to a pull request.
