# Factory labels

A maintainer starts a factory run by applying the label `factory:implement` to an issue. Three more labels show where the issue stands. The workflow [`factory-implement`](../workflows/factory-implement.md) sets them in two jobs of its own, `label_start` and `label_finish`; the agent has no permission to change labels.

| Label | Kind | Meaning |
|---|---|---|
| `factory:implement` | command | Starts a run. The run removes the label again. |
| `factory:in-progress` | state | A run is active. |
| `factory:awaiting-review` | state | The last run opened a draft pull request that waits for human review. |
| `factory:blocked` | state | The last run ended without a pull request. A comment on the issue links the run log. |

An issue carries at most one state label.

## States

```mermaid
flowchart LR
    none(["no state label"]) -- "factory:implement" --> progress["factory:in-progress"]
    blocked["factory:blocked"] -- "factory:implement" --> progress
    progress -- "run opens a<br/>draft pull request" --> review
    progress -- "run ends without<br/>a pull request" --> blocked
    progress -. "factory:implement:<br/>ignored" .-> progress
    review["factory:awaiting-review"] -. "factory:implement:<br/>ignored" .-> review
```

`factory:blocked` does not say that the agent failed. It says that the run produced no pull request, whatever the result of the agent, and that a human has to act.

No run removes `factory:awaiting-review`. To let the factory work on such an issue again, for example after closing its pull request, remove the label by hand and apply `factory:implement`.

## Starting and retrying

Apply `factory:implement` to an issue without a state label, or to a blocked one to retry. Once the run has passed the role check, it removes `factory:blocked` and sets `factory:in-progress`. Until then the issue shows the start comment of the run but not yet `factory:in-progress`; when GitHub has no runner free, that can last minutes.

Only actors with the role admin, maintainer or write start a run. A label event from anyone else starts nothing and leaves the labels as they are.

## Label events that are ignored

Runs for one issue never overlap: a second run waits until the first has ended. Two checks then decide whether the waiting event still counts.

- **The issue was in progress or awaiting review when the label was applied.** No job runs for that event. `factory:implement` stays on the issue, because only a run removes it; the active run clears it when it ends. On an issue that awaits review no run is active, so the label stays until someone removes it by hand.
- **The issue came into one of the two states between the event and the start of its run.** The run posts a comment that it ignored the event and ends without starting the agent.

One gap remains: a label applied in the seconds after a run has removed `factory:implement` and before it has set `factory:in-progress` passes the first check. If the first run ends blocked, the second one runs as a retry.

## When a state label is stuck

`factory:in-progress` outlives its run when `label_finish` does not run or fails, which a forced cancellation of the run can cause. Every later label event is ignored then. Remove `factory:in-progress` by hand and apply `factory:implement` again.

## Live checks

`live-check.sh` is a tool for checking the workflow on GitHub, not a part of the factory. It applies the label to an issue, or with `new` to a throwaway issue it creates, and prints the label changes, the runs and the new comments.

```sh
./.github/factory/live-check.sh <owner/repo> <issue|new>           # apply the label and watch
./.github/factory/live-check.sh <owner/repo> <issue|new> again     # second label while the run is active
./.github/factory/live-check.sh <owner/repo> <issue|new> cancel    # cancel the run once it is in progress
./.github/factory/live-check.sh <owner/repo> <issue|new> review    # issue awaits review when the run starts
```

Every call starts a real run, and a run that reaches the agent costs AI credits.
