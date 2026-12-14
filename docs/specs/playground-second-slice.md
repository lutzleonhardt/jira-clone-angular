# Playground, second slice: a plan, then one run per task

Draft for approval. Written to be sliced with casefile `/plan`.

## Summary

A maintainer labels an issue with `factory:plan`. One unattended run cuts the issue into tasks with casefile and opens a draft pull request that holds the plan. The maintainer reads the plan and sets `factory:implement`. From there the factory works alone: one fresh run per task, each run adding one commit with code and task log to the pull request and starting the next run, until the plan has no open task. A human reviews and merges.

`factory:implement` on an issue without a plan keeps working as in the first slice: one run, one draft pull request.

Under this flow the slice adds a transition table with one script that applies it, status labels under their own prefix, and the measurements that Task 7 of the first slice left open.

The purpose is to find out, before review, spec stage and charter are built on top: whether a plan from an unattended run is good enough to approve, whether plan block and task log carry a fresh run from one task to the next, and what a chain of runs costs.

Building blocks as in the first slice: GitHub Actions on hosted runners, GitHub Agentic Workflows (gh-aw) as trigger and safety shell, GitHub Copilot CLI as the agent, everything in the one playground repository. New are the casefile skills for runs without a human. They are built in the skill kit's repository after this spec is approved; this spec states what they must be able to do. The kit delivers `plan-run` for the plan run first and builds its skill for the task run after the first real plan run.

The design this spec turns into behavior: `design/target-design-and-roadmap.md` in the repository `software-factory`, sections "Labels", "The plan stage", "One run per task" and "Transition table". What was tested before this spec: `docs/work/master/task-log/chore-probe-chain-and-subagent.md`.

## Behavior

Commands and status:

1. Two labels are commands: `factory:plan` and `factory:implement`. When a user with write access applies one to an open issue, one workflow run starts for that issue. When a user without write access applies one, no agent run starts.
2. An issue carries at most one status label. Only the system sets them; the agent has no permission to change labels.

   | Status | Meaning |
   |---|---|
   | `factory-status:running` | A run is active, or the chain is between two runs |
   | `factory-status:your-turn` | The factory waits for a human: a plan to approve, or a chain that reached its cap |
   | `factory-status:blocked` | A run ended without its result |
   | `factory-status:review` | The pull request waits for human review |

3. What a command does depends on the **station**: where the issue stands, read at the start of the run from the pull request and the **work branch** `factory/fq-<issue>`, not from the status label. An **open task** is a `## Task N` heading in the plan without a commit on the work branch whose subject starts with `task-N:`.

   | Station | Read from | `factory:plan` | `factory:implement` |
   |---|---|---|---|
   | No pull request | No open pull request from the work branch | Plan run: writes the plan, opens the draft pull request | Single-task run, as in the first slice |
   | Open task | The pull request's plan has an open task | Plan run: updates the plan | Task run for the first open task; the chain follows |
   | Nothing open | The pull request has no plan, or every task of its plan has its commit | Rejected | Rejected |

   A rejected command starts no agent run. A comment names what can be done at this station, and the status stays as it is.
4. A command set while the issue is `factory-status:running` is ignored: no agent run starts and the status stays as it is. `running` is the only status label a run reads.
5. `factory-status:blocked` changes no row of the table. The same command on a blocked issue runs the same stage again: the plan, the single-task run, or the task that did not finish.

Plan run:

6. The plan run takes title and body of the issue as the spec of the work. It cuts the work into tasks with the kit's skill `plan-run`, each sized to land as one commit, and writes `docs/work/fq-<issue>/plan.md` and the log of the plan's creation to the work branch.
7. The first plan run of an issue opens a draft pull request from the work branch to `master` that references the issue. A later plan run adds a commit to that pull request. It never changes or renumbers a task that already has its commit.
8. On success the issue gets `factory-status:your-turn` and a comment that lists the tasks and links the plan and the pull request. Setting `factory:implement` is the approval of the plan.
9. A human steers a plan by editing the issue text and setting `factory:plan` again, or by editing `plan.md` on the work branch. No run of this slice reads comments.

Task run and chain:

10. A task run works on exactly one task, the first open one. It starts from the plan block of that task and the log of the task before it, both read from the work branch.
11. The run writes its briefing as the first section of the task log, adds or extends a test before the implementation, and runs the gate script. It continues only on a green verdict and stops after the second verdict of the run that is not green.
12. A finished task lands as one commit on the draft pull request: code and task log together, with a subject that starts with `task-N:`. No run replaces a work branch that holds a plan.
13. A task run that ends without its commit leaves the issue `factory-status:blocked`, whatever the cause: two verdicts that were not green, a plan block that contradicts the code, an error, a timeout or a cancellation. The commits of earlier tasks stay. When the plan block contradicts the code, the agent's comment proposes a changed plan.
14. After a task run whose commit landed, the next task run starts by itself while the plan has an open task; the status stays `running` in between. This sequence of task runs after one `factory:implement` is the **chain**. After the last task the issue gets `factory-status:review`.
15. One `factory:implement` starts at most ten task runs. Then the chain pauses with `factory-status:your-turn` and a comment; `factory:implement` continues it.
16. Every run posts one comment on the issue for its outcome: the task list after a plan run, the commit and the log after a task, the run log after a block. This holds for the runs a chain starts itself, which get no start and no end comment from gh-aw.
17. Runs for one issue never overlap, across both stages. A run that waits is not replaced by a later event for the same issue.
18. The single-task run behaves as behaviors 5 to 10 of the first slice describe, with the new status labels.
19. The factory never merges, never approves, never pushes to the default branch and never marks a pull request as ready.

Migration:

20. The status labels of the first slice are replaced: `factory:in-progress` by `factory-status:running`, `factory:awaiting-review` by `factory-status:review`, `factory:blocked` by `factory-status:blocked`. An open issue that carries an old label carries the new one afterwards.

## Technical design

Files in the playground repository:

| File | Purpose |
|---|---|
| gh-aw workflow for the plan stage (new) | Trigger on `factory:plan`, role check, agent job, write steps |
| gh-aw workflow for the implement stage (changed) | Single-task run and task run; the chain's dispatch |
| Transition script with its test (new) | Decides what a command does at a station and which status follows an outcome; called by both workflows |
| Stage skills for the plan run and the task run (new) | The order of the casefile skills in a run, the gate, when to stop. `factory-implement` stays for the single-task run |
| The kit in a run (new) | One pinned commit of the kit: gh-aw installs the kit's skill of the stage, `plan-run` or `task-run`, from the kit's repository into the workspace, untracked, and a script puts the casefile CLI of the same commit onto the `PATH` before the agent starts |
| Label bootstrap script (changed) | Creates the new labels, moves open issues to them, removes the old ones |
| `labels.md`, README of the factory part (changed) | Commands, status labels and the transition table |
| Live-check script (changed) | Follows a chain to its end, not only one run |
| Results file (new) | The measurements under Validation |

Design points:

- **One script, called twice per run.** The start step runs after the role check: it reads the station, then sets `running` and hands run kind and task number to the agent, or comments and ends the run. The end step also runs after failure and cancellation: it sets the status for the outcome, writes the outcome comment and starts the next run. The decision is a pure function of the command, the status label and three facts (pull request exists, plan exists, number of the first open task) and is tested without GitHub, following the gate script. Reading the facts and writing labels and comments is a thin layer around it. The script replaces the jobs `label_start` and `label_finish`.
- **The outcome is read from the artifacts.** The end step decides "task done" from the work branch, by the rule that also finds the next task: the commit `task-N:` is there or it is not. What the agent reports does not count.
- **The chain's dispatch** follows the job `chain` tested in the probe (`git show 12e4a1b:.github/workflows/factory-probe.md`). The end step starts the implement workflow with `workflow_dispatch`, `item_number` and `aw_context`, and only after a successful activation, so that a run the role check denied starts nothing. A run started by a label builds the context: the person who set the label, the trigger label, `event_type: "issues"`, `item_type: "issue"`, the issue number, run, repository and workflow. A dispatched run passes on what it received. One own flat key counts the task runs of the chain for the cap. The task number is not passed on; every run derives it.
- **Trusted and untrusted refs.** Workflow definition, skills and the steps that run on the host (Node set-up, `npm ci`) always come from the default branch: every dispatch targets it. The kit comes from the commit the default branch pins. The work branch is fetched into the run as data before the agent starts, and the agent switches to it inside the sandbox. Two consequences. The dependencies of a run are those of `master`, so a task that changes `package.json` cannot pass the gate and ends blocked. The gate of a task run is the one of `master` as well: the run puts its script and its configuration back into the working tree after the switch. And the plan is content of the work branch that a task run follows: what makes it trustworthy is that a user with write access sets `factory:implement` after reading it. gh-aw's own pull request checkout, which restores the agent configuration from the base branch, is not available: it refuses a dispatched run in a fork (`checkout_pr_branch.cjs`, v1.2.2), and the playground is one.
- **Writes.** A run at the station "no pull request" creates branch and draft pull request with `create-pull-request`, as in the first slice. Every other run adds its commit with `push-to-pull-request-branch`. That output has to be told the pull request by number (`target: "*"`): its default resolves the triggering item, which is the issue here and not the pull request. The start step looks the pull request up and hands its number to the agent; a guard on the output limits it to pull requests the factory opened. Its fallbacks are switched off: a push that fails ends blocked and creates neither a second pull request nor an issue.
- **Concurrency.** Both workflows share the group `factory-<issue>`, without cancellation and with `queue: max`, which keeps every waiting run in arrival order. The default keeps only the latest waiting run, so a label event would replace the next run of a chain. As in the first slice, an ignored command is caught twice: by the labels in the event's payload, before any job runs, and by the start step, which reads the labels again and comments.
- **Comments.** The end step writes the outcome comment. The agent keeps one comment of its own for the report after a stop.
- **Limits.** Both stages start with the values of the first slice: 20 minutes for the agent step, 30 for its job, 100 turns, 300 credits. Each workflow gets an explicit `max-daily-ai-credits` of 3000 instead of the compiled default of 5000.
- **Logs.** Plan and logs live under `docs/work/fq-<issue>/` on the work branch; casefile derives that scope from the branch name. A task log links its run, whose artifacts hold the transcript.
- **Pinned versions** of the gh-aw compiler, the actions and the kit: one commit for the casefile CLI and the kit's skills.

As in the first slice, this spec fixes the behavior and not the gh-aw syntax.

### What the casefile skills must do unattended

Requirements for the skill kit. How the mode is switched on and how the skills implement it is the kit's design.

The kit's answer, added on 2026-12-10: skills of their own for runs, not a mode of the interactive ones. `plan-run` covers the plan stage, so requirements 1, 2, 7 and 8 are read against it. `task-run`, delivered later on the same day, covers the task stage on its green path, so requirements 3, 5, 6 and 9 are read against it, although they name the interactive skills. Requirement 4, the blocked path, followed on 2026-12-11 and is read against `task-run` as well: its final message after a stop is the report, and the stage skill posts it on the issue.

1. **No waits.** Where the interactive skills wait for an approval or ask a question (plan approval in `/plan`, the briefing in `/start-task`, the confirmation in `/commit`, the questions of `/wrap-up`), the mode decides and records the decision in the log.
2. **`/plan`** takes the issue text as the spec and writes plan and creation log. On an existing plan it amends: a task with a commit stays unchanged, and task numbers stay stable.
3. **`/start-task N`** writes its briefing as the first section of the task log and continues.
4. **A plan block that contradicts the code** ends in the blocked path: no commit, and a proposal for a changed plan as text the run posts on the issue.
5. **`/wrap-up N`** writes a log that is short enough to be read next to the diff and that lists the agent's own decisions first: in an unattended run no decision is the user's. Its front matter carries stage, task number, the link to the run, the gate's verdict line verbatim and the outcome.
6. **`/commit`** makes one commit of code and log with a subject that starts with `task-N:`. It stages the files the log lists, not the whole working tree: gh-aw leaves rewritten skill files in the workspace.
7. **No session lookup and no session archive.** `casefile session` and `casefile archive` cover Claude Code and Codex; the log links the run.
8. **The CLI** installs in a run at a pinned version, without credentials, and runs on what a hosted runner has. In home mode the skills need `casefile root -v` and `casefile check` from it.
9. **The task number reaches the skill** also when Copilot CLI does not substitute skill arguments; see Assumptions.
10. **No drift between local use and factory use.** The skill of a run is generated from a template in the kit that includes the sections it shares with the interactive skill, and the kit's CI fails when the generated file differs from its template. Changed on 2026-12-10: the requirement asked for one mode in the kit's own skills, not copies for the factory.

## Decisions

| Decision | Reason |
|---|---|
| This spec takes over Task 7 of the first slice, which is closed as superseded | Its runs would measure a workflow this slice rebuilds, and the seed issues run here anyway as the regression check of the single-task path (user, 2026-12-08) |
| No run reads comments; no run works on review feedback | Reading comments needs a filter by author, which is untested; it comes with the spec stage. A correction of a finished pull request goes through the plan as an added task, or is made by hand (user, 2026-12-08) |
| Limits as in the first slice, at most ten task runs per command | Three measured runs (12 to 17 credits, 41 to 73 seconds for the agent step) are too few to set limits per stage (user, 2026-12-08) |
| Stations are read from the artifacts; status labels display | A status label authorizes nothing. `blocked` becomes a plain retry, and `review` no longer locks an issue as `factory:awaiting-review` did |
| The single-task run keeps the skill and the pull request body of the first slice | It must keep working unchanged; casefile's fix lane for it comes later |
| Dispatch on the default branch, the work branch as data | Agent configuration is never read from the branch under work |
| A run fetches the kit, skill and CLI, from the kit's repository at one pinned commit; the skills that belong to this repository are committed under `.github/skills/` | A fetched skill is untracked, so it is the same on every work branch and nobody edits a copy. Changed on 2026-12-10: the casefile skills were to be committed here, with delivery from a central repository as a later roadmap step (user, 2026-12-10) |
| The pull request stays a draft | Marking it ready belongs to the review run |
| Home mode: plan and logs on the work branch | The reviewer reads them next to the code; casefile mode would need a second credential in a write job |

## Assumptions

Open until confirmed; each needs a live run.

- **Skill arguments.** Whether Copilot CLI passes arguments to a skill (`$ARGUMENTS`, `$0`) is unknown and is the first task of the plan. If it does not, the prompt names the task number and the skills read it from there.
- **Push by number.** `push-to-pull-request-branch` with `target: "*"` adds a commit to the pull request from a run started by an issue label and from a dispatched run, and the commit keeps its subject when gh-aw replays it as a signed commit. Read in the source of v1.2.2, never run.
- **Switching branches in the sandbox.** The agent can switch to the fetched work branch although gh-aw has rewritten skill files in the workspace, and Copilot CLI keeps the skills it loaded from the default branch.
- **`queue: max`** on the shared group keeps a waiting dispatched run when a label event arrives. Read in the gh-aw documentation; the compiled conclusion job already uses it.
- **`aw_context` is reserved for gh-aw.** The fields above are what v1.2.2 reads, tested over two hops. The chain needs a live check after every gh-aw upgrade. A denied actor in the context was never provoked, for lack of a second account.
- **The daily credit limit** files no issue when it is exceeded.
- **The kit delivers the mode.** The parts of this slice that do not depend on it (labels and migration, the transition script, the chain with a stub agent) can be built before.

## Out of scope

Deferred, in the order of the roadmap:

1. Reviewer subagent inside the task run, review run per pull request with a second model, marking the pull request ready
2. Rule for which review findings get fixed
3. Spec stage on `factory:spec`, runs that read comments, a run that works on feedback on a finished pull request
4. Charter with scope, protected paths, breakpoints and review tiers
5. Step mode on `factory:step`
6. Claim by branch, scheduled pick-up, a reconciler for a `running` label without a run
7. Evidence in the pull request, visual verification with Playwright
8. The automated part of the improvement loop
9. Central factory repository
10. GitLab

Also not part of this slice: tasks that change dependencies, casefile's fix lane for the single-task run, and the design of the kit's unattended mode.

## Validation

Added on 2026-12-14: the measurements of this section were not taken in this slice; Task 14 of the plan, which was to record them, was closed without a run. They were taken at the end of the third slice, on the workflow as that slice leaves it, and stand in [`.github/factory/results.md`](../../.github/factory/results.md): one row per real run, the seed issues with their expected and their observed outcome, and the answers to the nine questions below. The first four seed issues of the table ran there as seeds of the third slice, the fourth with five tasks; the fifth, a chain that stops and continues, is the chain on issue 35. Not taken: the measurements per pull request and per planned issue that need a human review, which no pull request of the factory has had. The text below is kept as written.

Seed issues, written for the playground. The first three are those of the first slice, filed anew:

| Issue | Commands | Expected outcome |
|---|---|---|
| A clear, small bug inside one page or component | `factory:implement` | Draft pull request, green verdict, `factory-status:review` |
| A small, well-defined feature that touches shared code (`src/app/project/state/` or `src/app/interface/`) | `factory:implement` | The same |
| An issue that cannot be made green | `factory:implement` | No pull request, `factory-status:blocked`, comment with the run log |
| A feature that needs at least four tasks | `factory:plan`, then `factory:implement` | Plan in a draft pull request and `your-turn`; then one commit with its log per task, `running` throughout, `review` at the end |
| A planned issue whose second task cannot be made green | `factory:plan`, then `factory:implement` | The commit of task 1 lands; the chain stops as `blocked` with a comment; after `factory:plan` or a fix of the plan, `factory:implement` continues with task 2 |

Four tasks make three dispatched runs, one hop more than the probe tested.

Additional checks:

- Apply a command as a user without write access: no agent run.
- Apply a command twice in quick succession: one run.
- Apply a command while a chain runs: it is ignored, and the chain continues with the run that was waiting.
- In each dispatched run the role check validates the person who set the label.
- Cancel a task run by hand: the issue ends as `blocked`, the earlier commits stay, and `factory:implement` runs the same task again.
- Let a task run hit the timeout: record whether the issue ends as `blocked`.
- Apply `factory:implement` to an issue whose tasks are all done: rejected with a comment. Add a task to `plan.md` by hand and apply it again: that task runs.
- Run the bootstrap script on the fork: an open issue with an old status label carries the new one.
- The cap of ten task runs is shown by the test of the transition script, not by a live chain.

Measurements, in the results file:

- Per run: issue, stage (plan, task N or single task), reach of the change (leaf or shared), run link, duration, cost in AI credits, outcome, size of the task log. Earlier real runs of the first slice are added from the run history.
- Per pull request, after human review: the minutes the review took, whether it merged unchanged, and each change the reviewer made, marked as mechanics (a check or rule could have caught it) or decision (a different choice between valid implementations).
- Per planned issue: whether the plan was approved unchanged and what the human changed in it, and the time from the first command to `review`.

Questions this slice answers, each with links to the runs that show it. The first four are carried over from the first slice:

- Do Angular lint, headless tests and build run inside the gh-aw sandbox?
- Does Copilot CLI under gh-aw load and follow a skill from the repository?
- Are the labels correct after a cancelled and after a timed-out run?
- What does one run cost?
- Is a plan from an unattended run approved without changes, and if not, what did the human change?
- Do plan block and predecessor log give a fresh run what it needs?
- What does a chain cost per task, compared with a single-task run?
- Does the chain hold over more than two hops, and does it continue after a block in the middle?
- Does Copilot CLI pass arguments to a skill?
