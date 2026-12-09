# Factory labels

A maintainer gives the factory a command by applying a label to an issue. The factory answers with a status label that shows where the issue stands. Commands are set by a human only, status labels by the system only: the workflow [`factory-implement`](../workflows/factory-implement.md) writes them in its jobs `transition_start` and `transition_end`, and the agent has no permission to change labels.

| Label | Kind | Meaning |
|---|---|---|
| `factory:plan` | command | Starts a plan run. |
| `factory:implement` | command | Starts a single-task run, or the task runs of a plan one after the other. The first run removes the label again. |
| `factory-status:running` | status | A run is active, or the next run of a chain is about to start. |
| `factory-status:your-turn` | status | The factory has stopped and waits for the next command. |
| `factory-status:blocked` | status | The last run did not reach its result. A comment on the issue links the run log. |
| `factory-status:review` | status | A draft pull request waits for human review. |

An issue carries at most one status label.

## What a command starts

A status label reports and authorizes nothing. What a command starts is read from the issue's work: the open pull request from the branch `factory/fq-<issue>`, and the plan `docs/work/fq-<issue>/plan.md` on that branch. A task of the plan is open while the branch has no commit whose subject starts with `task-<number>:`.

| Where the issue stands | `factory:plan` | `factory:implement` |
|---|---|---|
| No open pull request | plan run | single-task run |
| Open pull request, plan with an open task | plan run | task run for the first open task |
| Open pull request without a plan | rejected | rejected |
| Open pull request, plan without an open task | rejected | rejected |

While the issue carries `factory-status:running`, every command is ignored, wherever the issue stands. A rejected command changes no label; a comment on the issue names the cause and what can be done.

The decision is the script [`transitions.mjs`](transitions.mjs). Today only `factory:implement` has a workflow: `factory:plan` starts nothing, so a plan reaches a work branch by hand. The agent of a task run is a stub for now: it does what the block of its task in the plan says and runs no gate.

## The chain of task runs

On an issue whose pull request holds a plan with an open task, one `factory:implement` starts a chain of task runs. Each run does the first open task, adds one commit whose subject starts with `task-<number>:` to the pull request and leaves one comment on the issue that names its outcome. Nobody has to act between two runs: the job `transition_end` starts the next one, and the issue keeps `factory-status:running` in between.

| How a task run ends | Status | What follows |
|---|---|---|
| Its commit is on the work branch and a task is open | stays `factory-status:running` | The next run starts by itself. |
| Its commit is on the work branch and no task is open | `factory-status:review` | The chain is finished. Review the pull request. |
| Its commit is on the work branch, a task is open, and it was the tenth task run of the command | `factory-status:your-turn` | Apply `factory:implement` to continue. |
| Its commit is missing | `factory-status:blocked` | No run follows, and the commits of earlier tasks stay on the pull request. Apply `factory:implement` to run the same task again. |

The outcome is read from the work branch: the commit of the task is there or it is not. Why it is missing makes no difference, so a cancelled run and a run that hit its timeout end as blocked like one whose agent gave up.

Two more things stop a chain, both as `factory-status:blocked` with a comment: the pull request was closed between two runs, or the next run could not be started. When someone finishes the last task by hand between two runs, the next run starts no agent and sets `factory-status:review`.

Every run of a chain passes the role check of the first one: it validates the person who set the label, not the workflow that started the run.

## Status of an issue

```mermaid
flowchart LR
    idle(["no status label,<br/>or any but running"]) -- "command starts a run" --> running["factory-status:running"]
    running -- "single-task run: a pull request is open<br/>task run: its task is done, none is open" --> review["factory-status:review"]
    running -- "task run: its task is done, a task<br/>is open: the next run starts" --> running
    running -- "tenth task run of a command:<br/>its task is done, a task is open" --> turn["factory-status:your-turn"]
    running -- "the run did not<br/>reach its result" --> blocked["factory-status:blocked"]
    running -. "command: ignored" .-> running
    review -. "command: rejected while<br/>the pull request is open" .-> review
```

The status at the end of a run is read from the pull request and the work branch, not from a report of the agent. `factory-status:blocked` does not say that the agent failed. It says that the run did not reach its result, a pull request in the case of a single-task run and the commit of its task in the case of a task run, and that a human has to act.

Every run that starts an agent comments the issue itself: `transition_start` says what started, `transition_end` what the run reached, and both link the run log. The comments gh-aw would add at the start and the end of a run are switched off in the workflow: a run the chain starts would get neither, so the issue would show a different picture for the first run than for the others.

One comment of gh-aw stays, because its footer names the model and the AI credits of the run. After a push it stands on the pull request, one per commit of a task, and the end comment of that task run repeats its usage figures on the issue; a run without a push shows none. After a new pull request it stands on the issue and names that pull request; a single-task run gets no end comment of `transition_end` for that reason.

The usage figures read like `copilot · auto (Claude Sonnet 5.5) · ~16 AIC · ⌖ ~1 AIC · ⊞ 5.2K`: the engine and the model, then the AI credits of the agent, behind `⌖` the AI credits of gh-aw's threat detection, a model call of its own that checks the result of the agent, and behind `⊞` the tokens of the first request of the run, which is the weight of the prompt and the tools before any work. One AI credit (AIC) is 0.01 USD.

No label locks an issue. After a pull request was merged or closed, `factory-status:review` stays on the issue and means nothing for the next command: with no open pull request, `factory:implement` starts a new single-task run.

## Starting and retrying

Apply `factory:implement` to an issue without an open pull request, or to one whose pull request holds a plan with an open task, whatever its status label; on a blocked issue that is the retry. Once the run has passed the role check, it sets `factory-status:running` in place of any other status label. Until then the issue shows only that the command label is gone; when GitHub has no runner free, that can last minutes. The comment that links the run comes together with `factory-status:running`.

Only actors with the role admin, maintainer or write start a run. A label event from anyone else starts nothing and leaves the labels as they are.

## Commands that are ignored

Runs for one issue never overlap: a second run waits until the first has ended, and every waiting run is kept in the order of arrival. Two checks decide whether a command counts.

- **The issue carried `factory-status:running` when the label was applied.** No job runs for that event. The command label stays on the issue, because only a run removes it; the active run clears it when it ends. During a chain this holds from its first run to its last, and the chain continues with the run that was waiting.
- **The issue carries `factory-status:running` when the run of the event starts.** The run posts a comment that it ignored the command and ends without starting the agent.

A command applied in the seconds after a run has removed the command label and before it has set `factory-status:running` passes the first check and waits. When its turn comes, it is decided like any other command: after a run that opened a pull request it is rejected, after a blocked run it is the retry.

## When a status label is stuck

`factory-status:running` outlives its run when `transition_end` does not run or fails, which a forced cancellation of the run can cause. It also stays when the next run of a chain was started and never reaches `transition_start`. Every later command is ignored then, and its label stays on the issue. Remove `factory-status:running` and the command label by hand, then apply the command again.

## Live checks

`live-check.sh` is a tool for checking the workflow on GitHub, not a part of the factory. It applies `factory:implement` to an issue, or with `new` to a throwaway issue it creates, and prints the label changes, the runs and the new comments.

```sh
./.github/factory/live-check.sh <owner/repo> <issue|new>           # apply the label and watch
./.github/factory/live-check.sh <owner/repo> <issue|new> again     # second label while the run is active
./.github/factory/live-check.sh <owner/repo> <issue|new> cancel    # cancel the first run once it is running
```

Called for an issue whose pull request is open and holds no plan, it shows a rejected command. Every call starts a real run, and a run that reaches the agent costs AI credits.

`fixture.sh` prepares an issue for a check of the chain: a throwaway issue, its work branch with a plan of four trivial tasks, and the draft pull request. A fourth argument tells `live-check.sh` how many runs to expect; the watch also ends when no run was open for a minute, because a blocked chain starts no next run.

```sh
./.github/factory/fixture.sh <owner/repo> new                      # prints the number of the issue
./.github/factory/live-check.sh <owner/repo> <issue> plain 4       # follow the chain of four runs
./.github/factory/fixture.sh <owner/repo> clean <issue>            # close the fixture, delete its branch
```

A chain of four runs takes about thirty minutes.
