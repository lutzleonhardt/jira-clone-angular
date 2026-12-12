# Task 17 — Let the end step survive a short outage of the GitHub API

### Task

Made the start and the end step of both factory workflows repeat a read that GitHub answers with a server error, and gave the job `transition_end` a last step that sets `factory-status:blocked` when the end step fails all the same.

### Status

DONE

The code, the tests, both compiled workflows and `labels.md` are in the working tree. No independent review has been performed. Nothing is pushed, so no run on GitHub has used the change; the plan asks for no live check, because an outage cannot be staged.

The session changed nothing on GitHub. The user ran two `gh` calls for it: a removal of a label that issue 35 did not carry, and a read of the events of that issue.

### Runtime model

```mermaid
flowchart TD
    E["step: Decide and mark the end<br/>timeout 8 of the job's 10 minutes"] --> R{"a read of a fact"}
    R -- "HTTP 502, 503 or 504,<br/>and a pause is left" --> P["pause: 10, 30, 60, 90 s"]
    P --> R
    R -- "every fact answered" --> W["decide, start the next run,<br/>write the labels and the comment"]
    W --> S(["the status of the outcome"])
    R -- "client error,<br/>or no pause left" --> F["the step fails"]
    W -- "a write fails" --> F
    E -- "the step timeout passes" --> F
    F --> L["step: Mark a failed end step<br/>if: failure(), reads no fact"]
    L -- "both writes arrive" --> B(["factory-status:blocked,<br/>a comment with the run link"])
    L -- "a write fails" --> K(["factory-status:running stays:<br/>removed by hand, labels.md"])
```

The start step repeats its reads the same way and has no last step. The next run of a chain waits in the concurrency group of its issue; after a last step it finds `factory-status:blocked` and starts no agent.

### Files Modified

- `.github/factory/github-access.mjs` (modified) — `read` tries a call again after HTTP 502, 503 or 504, with the pauses of `READ_PAUSES_MS`; the five reads go through it, the three writes do not. A new option `pause` replaces the wait in a test. The plan read names its path before `-H`.
- `.github/factory/github-access.test.mjs` (modified) — the stand-in for `gh` answers a list one call after the other, records the pauses and has a kind `write`; six tests of the repeated read.
- `.github/factory/transition-run.mjs` (modified) — a third step `end-failed` and its function `markEndFailed`; `main` hands the run of the end step to the new `endedRunOf`.
- `.github/factory/transition-run.test.mjs` (modified) — three tests: the end step after reads that failed, and the last step.
- `.github/factory/run-comments.mjs` (modified) — `endFailedComment`, the comment of the last step.
- `.github/factory/transitions.mjs` (modified) — `STATUS_LABELS` is exported.
- `.github/workflows/factory-implement.md`, `.github/workflows/factory-plan.md` (modified) — `transition_start` and `transition_end` have a timeout of ten minutes; the end step has one of eight; the step `Mark a failed end step` follows it.
- `.github/workflows/factory-implement.lock.yml`, `.github/workflows/factory-plan.lock.yml` (modified) — recompiled.
- `.github/factory/labels.md` (modified) — "When a status label is stuck": what the factory does by itself, and the four cases that still need a hand.
- `docs/improvements.md` (modified) — the entry of Task 13.2 on this outage is closed; one new entry, see Open Issues.
- `docs/work/master/task-log/task-17-end-step-survives-api-outage.md` (new) — this log.

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 17; by search the line of XC-10 and every line that names "five minutes".
- `docs/work/master/task-log/task-16-results-file-first-two-slices.md` in full, as the predecessor.
- `docs/work/master/task-log/task-13.2-task-run-blocked-path.md` — the lines 104 to 111 and 213 to 219, the record of the outage. By search for the end step and the outage: the logs of Task 10 and of the spec and plan of the third slice.
- `.github/factory/transitions.mjs` — the constants and `decideDispatchedStart`; `.github/factory/compile.sh`; `.github/factory/README.md` by search.
- One web search on what `gh issue edit --remove-label` does with a label the issue does not carry. It named no source that settles it.

### Key Decisions

Decided by the user:

- **The briefing was approved as recommended** (2026-12-12): repeated reads with a timeout on the end step, a last step that removes every other status label, a comment that names no command, the last step as a step of the script and not as `gh` calls in the workflow.
- **The user asked whether 50 seconds are enough.** The window of about three minutes below is the session's answer. The session named it before it wrote code and listed it in its report; the user has not commented on it.

Made by the session:

- **A read is tried five times, with pauses of 10, 30, 60 and 90 seconds.** The briefing had 5, 15 and 30 seconds, from the lower bound of the outage alone. The log of Task 13.2 bounds it on both sides: `safe_outputs` got HTTP 504 at 10:55:36, `transition_end` at 10:56:13, and the API answered from 10:59:09. After the read that failed, the API was back within 2 minutes 56 seconds at the latest; 190 seconds of pauses and the time of five calls cover that. Rejected: 10, 30 and 60 seconds inside the five-minute job, which stops short of that bound.
- **The repetition is the defence against an outage, the last step against everything else.** The last step writes through the same API and its writes are not repeated, so it mostly fails with the reads during an outage. It holds for a client error, a failed write, a timeout and a fault of the script. That is why the window uses the time the job can give.
- **Both transition jobs have a timeout of ten minutes, the end step one of eight.** One read can now wait more than three minutes, which the five minutes of the plan do not hold together with a last step. A step that exceeds its own timeout fails, and `if: failure()` then runs the last step; a job that exceeds its timeout is cancelled. `transition_start` got the same ten minutes because its reads use the same layer.
- **The pauses belong to a read, not to the process.** A budget shared by all reads would bound the total wait, but needs state between calls. The step timeout bounds the case in which several reads each use their pauses.
- **Only HTTP 502, 503 and 504 are repeated,** as the plan names them, matched in the error output of `gh`. HTTP 500 and a network error without a status are not.
- **Each repetition is a line of the job log:** `read repeated in <n> s after HTTP <status>: gh <first two arguments>`. The plan has later live checks note every run with a repeated read; this is the line they look for.
- **The plan read names its path before `-H`.** The line of the log shows the first two arguments, which were `api -H` before. `gh api <endpoint> [flags]` is the form the manual gives.
- **The last step is a third step of `transition-run.mjs`.** It is tested and worded in one place. Its cost: the step needs the checkout of the job. Rejected: two `gh` calls in each workflow, which survive a failed checkout and are untested and written twice.
- **The last step removes every other status label and both command labels in its one call.** The failed end step may have written its status already, and the issue would carry two. A command that was applied during the run stays on the issue otherwise, and a label that is on the issue cannot be applied again. The command labels were not in the briefing.
- **The label comes before the comment.** A comment that arrived without the label would name a status the issue does not have.
- **The comment names no command.** After the outage of 2026-12-11 the commit of the plan run was on the work branch, so `factory:implement` came next and not the `factory:plan` of the failed run.
- **`if: failure()`, not `always()`.** The plan asks for a step after an end step that failed. A cancelled job stays the case of the reconciler in the improvements register.
- **`main` requires the variables of the run link before it reads the facts.** The last step needs the link and no fact, so the link is built first; an end step with a missing variable now fails before its reads and not after them.
- **The test of the end step has a stand-in of its own.** `accessWithOutage` in `transition-run.test.mjs` repeats about twenty lines of the stand-in of `github-access.test.mjs`. Rejected: a shared helper module for two tests.
- **No plan amendment.** Only the block of Task 17 names the five minutes; no later block builds on them.

### Review Focus

- **Behavior claims:**
  - A read that `gh` fails with HTTP 502, 503 or 504 is tried up to five times, with pauses of 10, 30, 60 and 90 seconds. Every other failure of a read, and every write, is tried once.
  - After reads that failed once or twice and then answered, the end step makes the same writes as without an error.
  - After a failed end step the job runs `transition-run.mjs end-failed`, which makes two `gh` calls and no read: `issue edit` with `--add-label factory-status:blocked` and five `--remove-label`, then `issue comment` with the link to the run.
- **Plan deviations:**
  - Instruction 1, "within the five minutes of the job" → the jobs `transition_start` and `transition_end` have ten minutes, the end step eight → the outage that caused the task may have lasted three and a half minutes; session, after the user's question.
  - Instruction 2, "replaces `factory-status:running` by `factory-status:blocked`" → the step also removes `factory-status:your-turn`, `factory-status:review` and both command labels → the end step may have failed after its label write; the status labels were approved in the briefing, the command labels are the session's.
  - Key Locations → two more files, `run-comments.mjs` for the wording and `transitions.mjs` for the exported list.
  - Key Discoveries, "its reads get the repetition through the same layer, and nothing more" for `transition_start` → its timeout changed as well.
  - Size: the briefing named 9 files → 11, with `transitions.mjs` and both test files counted; 13 with `docs/improvements.md` and this log.
- **Assumptions / choices:**
  - A step that exceeds its `timeout-minutes` ends as failed, so a later step with `if: failure()` runs. Taken from what the session knows of the runner; not seen on GitHub.
  - `gh issue edit --remove-label` for a label the issue does not carry exits 0 and changes nothing. Checked by the user with `gh` 2.106.0, see Test Evidence. The version of `gh` on the runner was not read.
  - The six labels of that call exist in the repository. `gh` refuses a label name the repository does not have, and the call would fail as a whole.
  - `gh` writes `HTTP <status>` into its error output for every command the layer calls. The session has one sample from GitHub, `HTTP 504: 504 Gateway Timeout` of `gh issue view`, and the form of `gh api` from the existing handling of HTTP 404.
  - "It reads no fact" holds for the script. `gh issue edit` itself looks up the issue and the labels before it writes.
- **Scope notes:**
  - The timeout of `transition_start` changed in both workflows, which the block does not ask for.
  - The order of the arguments of the plan read changed, a call that every run makes.
  - The last step runs after any failed step of the job. After a failed checkout it fails itself, because the script is missing.
- **Read next:**
  - `.github/factory/github-access.mjs`, `read` — four pauses make five tries, and the error of the last try passes.
  - `.github/workflows/factory-implement.lock.yml`, the job `transition_end` — the timeout of the step and `if: failure()` are the only evidence of the wiring.
  - `.github/factory/transition-run.mjs`, `markEndFailed` — what it does to an issue whose end step had already set `factory-status:review`.

### Test Evidence

All commands ran in the session sandbox on 2026-12-12, on the code as it is now, unless a line says otherwise.

- `node --test .github/factory/github-access.test.mjs .github/factory/transition-run.test.mjs` → `tests 70`, `pass 70`, `fail 0`. Before the task: 61. This is the quick functional check of the block.
- `node --test .github/factory/*.test.mjs` → `tests 139`, `pass 139`, `fail 0`.
- The nine new tests:
  - `github-access.test.mjs`, "reads during an outage of the API": "T17-AC-01: a read that fails with a server error and then answers reads the same"; "every read is repeated, the comments of the pull request included"; "a read that keeps failing gives up after the last pause, with the error"; "T17-AC-02: a read that fails with a client error is not repeated"; "a missing plan is a fact after one call"; "a write that fails with a server error is not repeated".
  - `transition-run.test.mjs`, "end step during an outage of the API": "T17-AC-01: reads that fail once or twice and then answer end the run as without"; "T17-AC-03: after an end step that gave up the issue is blocked, with the run link"; "T17-AC-03: the last step reads no fact, so it holds while every read fails".
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compilation and for the validation. The sandbox refused the compiler two connections to `api.github.com`. `git diff` of the two lock files against HEAD: the hash of the front matter, `timeout-minutes: 5` to `10` in two jobs, `timeout-minutes: 8` on the end step, and the three lines of the new step.
- `node -e` with the call of `sleep`, `Atomics.wait(…, 200)` → `waited ms: 200`.
- `node .github/factory/transition-run.mjs finish` → the error `usage: transition-run.mjs <start|end|end-failed>`.
- Lines longer than 100 characters, with `awk`: none in the five changed `.mjs` files. Prettier was not run: the sandbox has no `node_modules` and no way to the registry.
- `casefile check` → `no checks in …/docs/checks`, exit 0, after the last edit.
- Run by the user, with `gh` 2.106.0:
  - `gh issue edit 35 --repo lutzleonhardt/jira-clone-angular --remove-label factory:plan; echo "exit $?"` → the address of the issue and `exit 0`.
  - `gh api "repos/lutzleonhardt/jira-clone-angular/issues/35/events?per_page=100" --jq '.[-1] | {event, label: .label.name, created_at}'` → `{"created_at":"2026-12-11T11:15:57Z","event":"labeled","label":"factory-status:review"}`. The call before it left no event, so the issue did not carry the label, and its removal still exited with 0.

Not tested: anything on GitHub. No run has used the changed workflows; `if: failure()`, the timeout of the step and the plan read with its new order of arguments are unseen there.

Temporary probes: one. A stand-in for `gh` in the temporary directory of the session, a shell script that appends its arguments to a file, ahead of the real `gh` on the `PATH`. `ISSUE=35 GITHUB_REPOSITORY=owner/repo GITHUB_WORKFLOW='Factory plan' GITHUB_RUN_NUMBER=12 RUN_URL=https://github.com/owner/repo/actions/runs/1 node .github/factory/transition-run.mjs end-failed` → exit 0 and two calls: `gh issue edit 35 --repo owner/repo --add-label factory-status:blocked --remove-label factory-status:running --remove-label factory-status:your-turn --remove-label factory-status:review --remove-label factory:plan --remove-label factory:implement`, then `gh issue comment 35 --repo owner/repo --body` with the text of `endFailedComment` and `Run: [Factory plan #12](https://github.com/owner/repo/actions/runs/1)`. The probe is gone; it was never in the working tree.

### Acceptance Coverage

- **T17-AC-01** — passed: `github-access.test.mjs`, "T17-AC-01: a read that fails with a server error and then answers reads the same", and `transition-run.test.mjs`, "T17-AC-01: reads that fail once or twice and then answer end the run as without".
- **T17-AC-02** — passed: `github-access.test.mjs`, "T17-AC-02: a read that fails with a client error is not repeated", for HTTP 401, 403 and 404.
- **T17-AC-03** — partial: the two tests "T17-AC-03: …" of `transition-run.test.mjs` cover what the last step writes and that it reads nothing. That the job runs the step after a failed end step is read from the lock files only; no end step has failed on GitHub since.
- **XC-10** (contribution) — partial, with the gap of T17-AC-03. Not covered by design: an outage that outlasts the job.

### Open Issues

- The changed workflows have not run on GitHub: the first real run shows whether both jobs still pass with the new step and the plan read in its new order (→ Task 18)
- Promoted: the last step of `transition_end` has not been seen on GitHub after a failed end step (→ improvements register)

### Context for Next Task

- **Push before the next live check.** `master` is three commits ahead of `origin/master` before the commit of this task, and a label starts the workflows of the default branch.
- **What to look for in a job log:** a line `read repeated in <n> s after HTTP <status>: gh …` in `transition_start` or `transition_end`. The plan asks the log of a live check to note every run that has one.
- **After a failed end step** the issue carries `factory-status:blocked` and a comment that starts with "The end step of this run failed". The status says nothing about the run then: read the work branch and the pull request before the next command.
- **Interfaces:**
  - `createGitHubAccess({ repo, issue, gh, pause })` — `pause(milliseconds)` is optional and waits between two tries of a read.
  - `markEndFailed(writer, runLink)` of `transition-run.mjs`, with a writer that has `changeLabels` and `comment`.
  - `endFailedComment(runLink)` of `run-comments.mjs`; `STATUS_LABELS` of `transitions.mjs`.
  - `node .github/factory/transition-run.mjs end-failed` needs `ISSUE`, `GITHUB_REPOSITORY`, `GITHUB_WORKFLOW`, `GITHUB_RUN_NUMBER`, `RUN_URL` and `GH_TOKEN`.
- **A job that adds a step after the end step** has to stay inside the ten minutes of `transition_end`, of which the end step may use eight.
- **A new read of the access layer** goes through `read`, a new write through `gh`. A write that is safe to repeat is still not repeated today.
- **Still by hand,** as `labels.md` lists it: an outage that outlasts the job, a `transition_end` that does not run or cannot check out, a `transition_start` that fails after it set the label, and a next run that never reaches `transition_start`.

### Git State

`git diff --stat`:

```
 .github/factory/github-access.mjs            | 46 +++++++++++---
 .github/factory/github-access.test.mjs       | 89 ++++++++++++++++++++++++++--
 .github/factory/labels.md                    | 13 +++-
 .github/factory/run-comments.mjs             | 10 ++++
 .github/factory/transition-run.mjs           | 77 +++++++++++++++++-------
 .github/factory/transition-run.test.mjs      | 86 ++++++++++++++++++++++++++-
 .github/factory/transitions.mjs              |  2 +-
 .github/workflows/factory-implement.lock.yml | 10 +++-
 .github/workflows/factory-implement.md       | 13 +++-
 .github/workflows/factory-plan.lock.yml      | 10 +++-
 .github/workflows/factory-plan.md            | 13 +++-
 docs/improvements.md                         |  3 +-
 12 files changed, 323 insertions(+), 49 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/labels.md
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/factory/transitions.mjs
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
?? docs/work/master/task-log/task-17-end-step-survives-api-outage.md
```

HEAD is `c599fdd`, three commits ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 6203c659-e7b0-401a-9fd4-92aa193cea32 (2026-12-12) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/6203c659-e7b0-401a-9fd4-92aa193cea32.jsonl
