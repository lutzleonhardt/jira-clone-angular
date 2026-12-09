# Factory labels

A maintainer gives the factory a command by applying a label to an issue. The factory answers with a status label that shows where the issue stands. Commands are set by a human only, status labels by the system only: the workflow [`factory-implement`](../workflows/factory-implement.md) writes them in its jobs `transition_start` and `transition_end`, and the agent has no permission to change labels.

| Label | Kind | Meaning |
|---|---|---|
| `factory:plan` | command | Starts a plan run. |
| `factory:implement` | command | Starts an implement run. The run removes the label again. |
| `factory-status:running` | status | A run is active. |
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

The decision is the script [`transitions.mjs`](transitions.mjs). Today only `factory:implement` has a workflow, and only its single-task run starts an agent: `factory:plan` starts nothing, and a task run ends as `factory-status:blocked`.

## Status of an issue

```mermaid
flowchart LR
    idle(["no status label,<br/>or any but running"]) -- "command starts a run" --> running["factory-status:running"]
    running -- "single-task run: a pull<br/>request is open" --> review["factory-status:review"]
    running -- "the run did not<br/>reach its result" --> blocked["factory-status:blocked"]
    running -. "command: ignored" .-> running
    review -. "command: rejected while<br/>the pull request is open" .-> review
```

The status at the end of a run is read from the pull request and the work branch, not from a report of the agent. `factory-status:blocked` does not say that the agent failed. It says that the run did not reach its result, a pull request in the case of a single-task run, and that a human has to act.

No label locks an issue. After a pull request was merged or closed, `factory-status:review` stays on the issue and means nothing for the next command: with no open pull request, `factory:implement` starts a new single-task run.

## Starting and retrying

Apply `factory:implement` to an issue without an open pull request, whatever its status label; on a blocked issue that is the retry. Once the run has passed the role check, it sets `factory-status:running` in place of any other status label. Until then the issue shows the start comment of the run but not yet `factory-status:running`; when GitHub has no runner free, that can last minutes.

Only actors with the role admin, maintainer or write start a run. A label event from anyone else starts nothing and leaves the labels as they are.

## Commands that are ignored

Runs for one issue never overlap: a second run waits until the first has ended, and every waiting run is kept in the order of arrival. Two checks decide whether a command counts.

- **The issue carried `factory-status:running` when the label was applied.** No job runs for that event. The command label stays on the issue, because only a run removes it; the active run clears it when it ends.
- **The issue carries `factory-status:running` when the run of the event starts.** The run posts a comment that it ignored the command and ends without starting the agent.

A command applied in the seconds after a run has removed the command label and before it has set `factory-status:running` passes the first check and waits. When its turn comes, it is decided like any other command: after a run that opened a pull request it is rejected, after a blocked run it is the retry.

## When a status label is stuck

`factory-status:running` outlives its run when `transition_end` does not run or fails, which a forced cancellation of the run can cause. Every later command is ignored then, and its label stays on the issue. Remove `factory-status:running` and the command label by hand, then apply the command again.

## Live checks

`live-check.sh` is a tool for checking the workflow on GitHub, not a part of the factory. It applies `factory:implement` to an issue, or with `new` to a throwaway issue it creates, and prints the label changes, the runs and the new comments.

```sh
./.github/factory/live-check.sh <owner/repo> <issue|new>           # apply the label and watch
./.github/factory/live-check.sh <owner/repo> <issue|new> again     # second label while the run is active
./.github/factory/live-check.sh <owner/repo> <issue|new> cancel    # cancel the run once it is running
```

Called for an issue whose pull request is open, it shows a rejected command. Every call starts a real run, and a run that reaches the agent costs AI credits.
