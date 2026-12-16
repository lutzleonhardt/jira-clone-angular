# Factory gate

`gates.sh` is the single entry point for the deterministic checks of this repository. Humans and the agent run it the same way. Its last stdout line is the verdict; later stages parse and quote that line.

## Usage

```sh
npm ci                                    # the checks need the installed dependencies
./.github/factory/gates.sh                # runs the checks from gates.conf
./.github/factory/gates.sh <config-file>  # runs the checks from another configuration
node --test .github/factory/gates.test.mjs  # self-test of the gate with fixture configurations
```

`gates.sh` only starts [`gates.mjs`](gates.mjs), which holds the logic. Both need nothing beyond bash and Node.

[`gates.conf`](gates.conf) lists one check per line: name, `required` or `optional`, command. Its line `timeout-seconds` sets how long a single check may run; without the line the limit is 300 seconds. The checks run in that order from the repository root, with `CI=true`, `NG_CLI_ANALYTICS=false` and without stdin, so no tool can wait for an answer. A failed check does not stop the following ones.

Everything the gate and the checks print goes to stdout, error output included. stdout alone is the complete log, in order.

## Verdict

```
FACTORY_GATES: level=full status=<status> passed=<n> failed=<n> failing=<names|none> skipped=<names|none> misconfigured=<names|none>
```

| Status | Exit code | Meaning |
|---|---|---|
| `GREEN` | 0 | No check failed and every required check ran. |
| `RED` | 1 | At least one check ran and failed. |
| `MISCONFIGURED` | 2 | A required check did not run, or the configuration is unusable. |

`MISCONFIGURED` takes precedence over `RED`. `level` is always `full`, because only one level exists.

## How a run proceeds

Every path ends at the same place, so the verdict line is printed exactly once and last.

```mermaid
flowchart TD
    start(["gates.sh"]) --> load{"Configuration readable,<br/>valid and not empty?"}
    load -- no --> config_error["No check runs,<br/>misconfigured=config"]
    load -- yes --> next{"Another check<br/>in the list?"}
    next -- yes --> run["Run the command<br/>without stdin"]
    run -- "exit code 0" --> passed["passed"]
    run -- "exit code 126 or 127" --> not_run["stays not-run"]
    run -- "any other exit code" --> failed["failed"]
    run -- "time limit exceeded,<br/>check stopped" --> failed
    passed --> next
    not_run --> next
    failed --> next
    next -- no --> verdict["Count the results,<br/>print the verdict line"]
    config_error --> verdict
    run -. "SIGTERM, SIGINT or SIGHUP" .-> stop["Stop the check and its sub-processes,<br/>wait for the end of its output"]
    stop --> verdict
```

## How a check is counted

Every check starts as `not-run` and leaves that state only by running.

| Outcome of the command | State | Appears in |
|---|---|---|
| Exit code 0 | `passed` | `passed=` |
| Exit code 126 or 127: the shell could not start the command | `not-run` | `skipped=`, and `misconfigured=` if the check is required |
| Any other exit code | `failed` | `failed=` and `failing=` |
| Still running at the time limit: the check is stopped | `failed` | `failed=` and `failing=` |
| Stopped or never reached, because the run was terminated | `not-run` | `skipped=`, and `misconfigured=` if the check is required |

## Reading the verdict

- **Finding the cause.** The output of a check stands between `=== check: <name> ===` and `=== <name>: failed (exit <n>) ===`. The log is long, so write it to a file outside the repository and read the last line first: `./.github/factory/gates.sh > /tmp/gates.log; tail -n 1 /tmp/gates.log`.
- **Missing dependencies.** Without `node_modules`, `lint` and `test` end with exit code 127 and count as not run; `build` fails with exit code 1. The verdict is `MISCONFIGURED`.
- **`RED` can be an environment problem.** A partly broken installation lets a check start and fail. The output above the verdict line shows the actual error.
- **Exit code 127 is a heuristic.** The gate cannot tell a missing command from a tool that returns 127 itself. Both count as not run, never as passed.
- **Terminated runs.** On SIGTERM, SIGINT or SIGHUP the gate stops the running check together with its sub-processes, waits until its output has ended and then prints the verdict with the unfinished checks in `skipped=`. Whatever is left of the check's process group two seconds later is killed. The exit code follows the verdict: 2 when a required check is unfinished.
- **Time limit.** A check that exceeds `timeout-seconds` is stopped in the same way and counts as failed; its section ends with `=== <name>: failed (timeout after <n> s) ===`. The following checks still run.
- **Missing Node.** Without `node` on the path no check runs and the starter reports `misconfigured=node`.
- **Configuration problems.** A missing, empty or invalid configuration runs no check and reports `misconfigured=config`.

## Who runs the gate

In a run of the factory the agent starts the gate, because it needs the verdict to fix its change, and it copies the verdict line into the task log or the body of the pull request. The factory runs the gate no second time, so that line is the agent's word.

The independent run is the CI of the repository: a workflow that runs `gates.sh` for every pull request, as for the pull requests of humans. A pull request the factory opened with the workflow token starts no workflow, so on such a pull request the check needs another start. gh-aw has one, read in its source at `v1.2.2` and not tried on this repository: with the secret `GH_AW_CI_TRIGGER_TOKEN`, a token of a user who may write contents, it pushes an empty commit `ci: trigger checks` to the work branch after it opened a pull request and after a push of exactly one commit, and the push of that user starts the workflows. A work branch then gets such a commit after each run that pushed to it. Without the secret gh-aw skips that step.
