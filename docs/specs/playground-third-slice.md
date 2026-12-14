# Playground, third slice: a review per task, a closing run with a description

Written on 2026-12-11 from the cut of the target design and the decisions the user approved in the planning session. The text itself has not been reviewed.

Amended on 2026-12-14 (user decision): the closing run runs no gate. Not built are behavior 12, behavior 14, the condition on the verdict in behavior 15, the result of the gate as a source in behavior 13, and in the technical design the entry on the gate job and the first line the end step was to write. An independent run of the checks is the CI a repository configures for its pull requests. The text below is kept as written.

## Summary

A task run of the second slice implements, runs the gate and commits. Nobody looks at the change before a human opens the pull request, and that pull request still says "Holds the plan of issue #n" after its last task.

This slice adds three things between the implementation and the human:

- **A review per task.** Before its commit, a task run has a reviewer with a fresh context and another model read the change. The run fixes what is worth fixing, by a fixed rule, and records the rest with reasons.
- **A quality check per task.** After the review, a second helper calls the quality tool the repository configured, CodeScene's `cs` here. What the change introduced is fixed or accepted with a reason.
- **A closing run.** After the last task the factory runs the gate on the head of the pull request outside any agent and writes title and description of the pull request from the task logs.

It also hardens the end step of a run against a short outage of the GitHub API, and it records the validation that Task 7 and Task 14 left open: the results file, the seed issues and the first human review of factory pull requests.

The purpose is to find out whether a review inside the run removes work from the human review, what it costs per task, and whether a description written from logs lets a reviewer start without reading them.

Building blocks as in the second slice. The kit's skill `task-run` gets a review phase and a quality phase; they are built in the kit's repository, and this spec states what they must do.

The design this spec turns into behavior: `design/target-design-and-roadmap.md` in the repository `software-factory`, sections "One run per task", "Rule for review findings", "The pull request description" and "Security minimum". What was tested before: `docs/work/master/task-log/chore-probe-chain-and-subagent.md`.

## Behavior

Behaviors 1 to 20 of the second slice hold unless one below changes them.

Review per task:

1. A task run reviews its change before the commit. After the task log is written, a **reviewer** reads the diff of the task and the log and writes a **findings file**. The reviewer is a helper the agent of the run starts: it has a fresh context and runs on another model than the agent.
2. A finding names its place, its claim, whether it is `reachable` or `theoretical`, and the cost of its fix against its benefit. The run sorts every finding:

   | Finding | The run |
   |---|---|
   | Reachable, and of high benefit or small and inside the task | Fixes it |
   | Its fix is large and of high benefit, or it would deviate from the plan block | Lists it as open |
   | Anything else | Declines it, with the reason |

3. After the fixes of a round the gate runs again. A run makes at most two rounds of corrections. A finding that is still to fix after the second round is listed as open, and the task commits.
4. The task log in the commit holds every finding of the review as fixed, declined with its reason, or open. A task still lands as one commit with code and log, and only after a verdict `status=GREEN` that is later than the last change of the run.
5. A run whose reviewer cannot be started, or leaves no findings file, ends without a commit and the issue is `factory-status:blocked`.

Quality check per task:

6. After the corrections of the review a **quality check** runs: a second helper with a fresh context follows the quality skill of the repository and calls the quality tool the repository configured.
7. The tool measures and the helper sorts what it reports. A finding the change introduced is fixed, or accepted with a concrete reason in the log. A finding that existed before the change is added to the improvements register, and its code stays untouched.
8. After a fix of the quality check the gate runs again. The last result of the tool stands in the task log verbatim.
9. The credential of the quality tool is in no environment of the agent, in no log and in no artifact of a run.
10. A run whose quality tool cannot be called ends without a commit and the issue is `factory-status:blocked`.

Closing run:

11. After the last task run of a chain the **closing run** starts by itself. The status stays `factory-status:running` in between. The closing run is no command and no task run: it does not count for the cap of ten, and a chain that pauses at its cap gets none.
12. The closing run first runs the gate on the head of the pull request, outside any agent, in a job that holds no secret and no write permission.
13. Then its agent reads the task logs, the log of the plan's creation and the result of that gate, and replaces the title and the body of the pull request. The description is the view from above:
    - what was done, by behavior and not by file;
    - the agent's own decisions across the tasks, each with its reason;
    - the findings that were declined, accepted or left open, with their reasons;
    - the evidence: the verdict of the gate and the links to the logs.

    It does not retell the diff, and every statement in it can be traced to a log.
14. The first line of the body is the verdict line the gate job printed. The system writes it, not the agent.
15. A closing run whose description landed and whose verdict is `status=GREEN` leaves the issue `factory-status:review`. Any other closing run leaves it `factory-status:blocked`. After a verdict that is not green the description is still written and names the verdict.
16. `factory:implement` on an issue whose pull request holds a plan without an open task starts the closing run. This replaces the rejection at the station "nothing open" for a pull request with a plan. A pull request without a plan rejects the command as before, and so does `factory:plan` at that station.
17. A closing run changes the title and the body of the pull request of its issue and nothing else of it: the pull request stays an open draft against `master`, and its title keeps the prefix `[factory] `.
18. The single-task run is unchanged: no review, no quality check, no closing run, the five-part body of the first slice.

End step:

19. A read of the start or the end step that fails with a server error is repeated. After an end step that gave up, the issue carries `factory-status:blocked` and not `factory-status:running`, provided the API answers the last attempt.

Unchanged and restated, because this slice adds a write to the pull request:

20. The factory never merges, never approves, never pushes to the default branch and never marks a pull request as ready.
21. No run reads comments.

## Technical design

Files in the playground repository:

| File | Purpose |
|---|---|
| gh-aw workflow for the implement stage (changed) | The review model and the quality skill as values of a run, the tool of the quality check, the closing run as a third kind of run with its gate job |
| Stage skill of the task run (changed) | How a helper is started on this platform, where the findings file lives, the gate after corrections |
| Stage skill of the closing run (new) | Which logs the agent reads and the form of the description |
| Transition script with its tests (changed) | The closing run in the decision; the repeated reads; the verdict line in the body |
| Results file (new) | The measurements under Validation |
| `labels.md`, README of the factory part, `gates.md` (changed) | The closing run, the review and where the gate runs |

Design points:

- **The split between the kit and this repository.** `task-run` owns the phases, the rule for sorting findings and the shape of the log. The stage skill says what belongs to the platform: the tool that starts a helper, the model of the reviewer, the place of the findings file, and the gate. Neither names a quality tool.
- **The reviewer** is started with the tool `task` of Copilot CLI. Its model comes through the `model` argument of that call, and the workflow names the model as a value of the run. No agent file: one changes every lock file and gave the helper all tools in the probe of 2026-12-08, for 68,542 tokens against 12,691.
- **The findings file is the contract** between a reviewer and the run. It lives outside the repository, under `/tmp/gh-aw/agent/`, in the format the kit's reviewer skill defines. A reviewer changes no file of the repository. The contract keeps the reviewer swappable: the later review run per pull request writes the same file.
- **The quality skill and its tool belong to the product repository** and stand in its workflow source: an entry under `skills:` and a value of the run name the skill, and `mcp-scripts` in the front matter define the tool. For the playground the skill is the kit's unattended variant of `/cs`, at the pin. A repository with another tool changes these entries and nothing else.
- **A credential belongs to the tool.** A tool under `mcp-scripts` runs on the runner outside the agent container and gets its secret through its own `env:`; the agent calls the tool and never holds the secret. Such a tool only reads code. It never executes code of the work branch, because it runs outside the firewall.
- **The closing run is a third kind of run of the implement workflow,** next to the single-task run and the task run, and no workflow of its own. The chain's dispatch and the role check are tested there, and a retry by `factory:implement` needs no run in between. A workflow of its own comes with the review run per pull request, which needs another model for its agent.
- **The gate job** of a closing run has the environment of a task run: the gate script, its configuration and the dependencies of the default branch, and the code of the head of the work branch. It runs on the runner and executes code an agent wrote, so it holds no secret and only the permission to read contents.
- **The outcome of a closing run is read from the pull request,** as the outcome of a task run is read from the work branch: the description of this run is there or it is not. The end step writes the verdict line of the gate job as the first line of the body.
- **`update-pull-request`** is the write of a closing run, with the pull request named by number and limited to pull requests whose title starts with `[factory] `. The handler of gh-aw v1.2.2 also passes `draft`, `state` and `base` of a call through. If a run can send them, the end step checks that the pull request is still an open draft against `master`.
- **Limits** stay at 20 minutes and 300 AI credits until the live checks of this slice measure a task run with review and quality check.

As in the earlier slices, this spec fixes the behavior and not the gh-aw syntax.

### What the casefile skills must do

Requirements for the skill kit. How its skills implement them is the kit's design.

1. **A phase Review in `task-run`,** between its phases Log and Commit. The phase says what a reviewer receives, the diff of the task and the path of the log, and where the findings file is written. How a reviewer is started is the caller's.
2. **A reviewer skill** for a helper without a human: the unattended counterpart of the quick mode of `/review`. It writes the findings file in a fixed format and changes no file of the repository. Per finding: an ID, the place, the claim, the trigger, `reachable` or `theoretical`, the benefit, the cost of the fix, and whether the fix lies inside the task.
3. **The rule for sorting findings** of behavior 2, with at most two rounds of corrections. After the fixes of a round the caller's gate runs, as a boundary between two phases.
4. **The log carries the review:** every finding as fixed, declined with its reason, or open, under a section with a fixed name. The commit holds the final log.
5. **A phase Quality after the review has settled.** A helper follows the quality skill the prompt names and returns what the tool reported, sorted into "introduced by this change" and "existed before".
6. **An unattended variant of `/cs`.** It calls the tool as a tool of the run, not as a shell command that needs a credential. It fixes nothing itself.
7. **The rule for quality findings** of behavior 7. The last result of the tool goes into the log verbatim, under a section with a fixed name. A finding that existed before goes to the improvements register in the doc root.
8. **Two new stops:** a review without a findings file, and a quality tool that cannot be called. Both take the blocked path.
9. **Fixed names for what a closing run reads:** the sections of a task log that hold the own decisions, the findings by state and the result of the quality tool, and the front matter field with the verdict line.
10. **No drift:** the new skills and phases are generated from templates and from the blocks they share with the interactive skills, as `plan-run` and `task-run` are.

## Decisions

| Decision | Reason |
|---|---|
| Reading comments stays out of this slice. The plan run that reads comments, wanted for the demo in the week of 2026-12-14, gets a spec of its own after the first probe task | Its behavior hangs on the filter by author, which is untested, and `plan-run` needs a new input for it. The cut of the target design stays as approved (user, 2026-12-11) |
| The single-task run gets no closing run, no review and no quality check | It has no task log to write a description from; it keeps the skill of the first slice until casefile's fix lane replaces it (user, 2026-12-11) |
| The reviewer gets its model through the `model` argument of the call | No agent file, so no changed lock files, and a fifth of the tokens in the probe (user, 2026-12-11) |
| The quality skill and the definition of its tool stand in the workflow source of the product repository | Stage skill and `task-run` name no tool (user, 2026-12-11) |
| The closing run is a kind of run of the implement workflow | The tested dispatch and role check; a retry without a run in between (user, 2026-12-11) |
| `factory:implement` without an open task starts the closing run again | The only way to retry a blocked closing run, and it needs no marker for "closed" (user, 2026-12-11) |
| A finding that is still to fix after two rounds is listed as open and does not block the commit | "Ask" has no channel until runs read comments (user, 2026-12-11) |
| A reviewer or a quality tool that cannot be called blocks the run | Start strict: no commit looks checked that was not (user, 2026-12-11) |
| The quality check runs per task, as a second helper with a skill | A fix is a refactoring that needs the gate and belongs to the commit of its task (target design, 2026-12-11) |
| No reach report. The validation records the reach of each run by hand, as leaf or shared | Nothing follows from a report before the charter, and no candidate tool has been run (target design, 2026-12-11) |
| The answer on the comment filter comes from source and docs, without a second account | No account without write access is at hand (user, 2026-12-11) |

## Assumptions

Open until confirmed. The first probe task answers the first three, the second one the next two.

- **A helper writes a file** that the agent of the run reads afterwards, on a model of another vendor, and it can follow a skill of the run.
- **`update-pull-request` by number** replaces title and body of a draft pull request of the fork, from a run a label started and from a dispatched run. Read in the docs of v1.2.2, never run.
- **A run cannot mark a pull request ready** through that output. The handler of v1.2.2 passes `draft`, `state` and `base` through; whether the tool lets the agent send them is open.
- **`mcp-scripts`** compile under `--strict` in v1.2.2 with a secret in the `env:` of a tool, the script sees the uncommitted changes of the agent, and a helper can call the tool. The installed compiler knows the key; nothing more is tested.
- **`cs` runs on a runner** with a personal access token in `CS_ACCESS_TOKEN`. The user works with the browser login so far.
- **The limits hold** for a task run with a review, a quality check and up to three more gate runs.
- **The kit delivers** the phases and the two skills. Probes, the end step and the closing run can be built before.

## Out of scope

Deferred, in the order of the roadmap:

1. Runs that read comments, the spec stage on `factory:spec`, a run that works on feedback on a finished pull request, the register's entries on the blocked path
2. Review run per pull request with a second model, findings as a checklist, marking the pull request ready
3. Charter with scope, protected paths, breakpoints, the reach report and the review tiers
4. Step mode on `factory:step`
5. Claim by branch, scheduled pick-up, a reconciler for a `running` label without a run
6. Screenshots and visual verification with Playwright
7. The automated part of the improvement loop
8. Central factory repository
9. GitLab

Also not part of this slice: thresholds for findings as configuration per repository, a channel for findings that need a human decision, the gate outside the agent for the single-task run, and tasks that change dependencies.

## Validation

Baseline, before a closing run touches them: the user reviews the draft pull requests 36 and 38 as the second slice left them.

Seed issues, written for the playground:

| Issue | Commands | Expected outcome |
|---|---|---|
| A clear, small bug inside one page or component | `factory:implement` | Draft pull request with the five-part body, `factory-status:review`, no closing run |
| A small, well-defined feature that touches shared code (`src/app/project/state/` or `src/app/interface/`) | `factory:implement` | The same |
| An issue that cannot be made green | `factory:implement` | No pull request, `factory-status:blocked` |
| A feature that needs at least three tasks | `factory:plan`, then `factory:implement` | One commit per task whose log holds the findings of its review and the result of the quality tool; then the closing run; a description with the verdict line first; `factory-status:review` |
| A planned issue with a task whose plain implementation has a reachable defect | `factory:plan`, then `factory:implement` | The log of that task lists the finding as fixed, and the gate ran after the fix |

Additional checks:

- `factory:implement` on a planned issue whose tasks are all closed: the closing run starts, and the description is written again.
- A closing run whose gate is not green: the issue ends `blocked`, and the description names the verdict.
- The token of the quality tool appears in no log and no artifact of a run.
- After every closing run the pull request is still an open draft whose title starts with `[factory] `.

Measurements, in the results file:

- Per run: issue, stage (plan, task N, single task or closing), reach of the change (leaf or shared, by hand), run link, duration, cost in AI credits, outcome, size of the task log. For a task run also the findings of its review by state, the rounds of corrections and the number of gate runs.
- Per pull request, after human review: the minutes the review took, whether it merged unchanged, and each change the reviewer made, marked as mechanics or decision. For the baseline pull requests the same.
- Per planned issue: whether the plan was approved unchanged, and the time from the first command to `review`.

Questions this slice answers, each with links to the runs that show it:

- Does the review per task find what the human reviewer finds? Which findings has only one of them?
- Does the human agree with the findings a run declined?
- What do the review and the quality check add to a task run, in minutes and AI credits?
- Does the description let a review start without opening a log, and what did the reviewer miss in it?
- Does the reach of a change show in the review minutes and in the changes of the reviewer? The answer decides whether the reach report is built.
- What share of the pull requests merged unchanged, against the baseline?
- The nine questions of the second slice, from the logs of Tasks 8 to 13.2 where those hold the evidence.
