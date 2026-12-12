# Results of the runs

One row per real run of the factory. A run is real when its agent was to start on the final skill of its stage; what is left out is listed at the end. This page starts with the runs of the first two slices, 2026-12-01 to 2026-12-11. Their numbers come from the task logs under [`docs/work/master/task-log/`](../../docs/work/master/task-log/); nothing was read from GitHub again for this page.

No run of this page had a reviewer, and no human has reviewed its pull requests. The reviewers of a probe read one commit, `9d231c4`; their findings are in the log of Task 15, [`task-15-probe-review-and-closing-run.md`](../../docs/work/master/task-log/task-15-probe-review-and-closing-run.md).

## How to read a row

- **Stage:** `plan`, `task N` of a planned issue, or `single task` for an issue without a plan.
- **Reach:** `leaf` is a change inside one page or component. `shared` touches code that many files import: `src/app/interface/`, `src/app/project/state/` or `src/app/project/utils/issue.ts`. It is set by hand from the paths of the commit. A run that changed no code has `—`.
- **Duration:** each section says from where to where it is measured.
- **AI credits:** those of the agent job, from `agent_usage.json` or `gh aw audit`. A value with `~` is the rounded figure in the footer of gh-aw's comment; `not read` means that nobody read the figure. Detection adds 1 to 2 credits per run and is not counted. One AI credit is $0.01.
- **Task log:** the size of the log a task run committed with its task.

The runs whose usage was read ran on `claude-sonnet-5.5`, which `auto` resolved to.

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

## Left out

- Runs with a stub in place of the agent's work: the runs of Tasks 4, 5 and 12.1 and the chains of Task 11.
- The probes of Tasks 8 and 15 and of `chore-probe-chain-and-subagent`.
- The toolchain check on issue 8, run 46638821481, 12.4 credits: an interim prompt had the agent run the gate and report its verdict.
- Runs whose command started no agent: a rejected command and a second label event.

No commit of the listed runs touches a protected file (`package.json`, a lock file, `.github/`, `README.md`), which is what makes gh-aw add a "request changes" review to a pull request.
