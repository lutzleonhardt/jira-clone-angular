# Task 5 — Track run state with issue labels

### Task

Add two jobs of the workflow's own to `factory-implement`: `label_start` sets `factory:in-progress` before the agent, and `label_finish` replaces it with `factory:blocked` and a comment that links the run after every outcome. Duplicate label events are dropped by a filter on the event payload and by a live read of the labels.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The six live checks ran on GitHub on 2026-11-30: five against the commit `d9e4f5f`, the timeout check against the temporary commit `aebf8f6`. Every check ended as expected, so `T5-AC-01` to `T5-AC-06` are shown live; `T5-AC-07` rests on the compiled workflow. Two findings of the runs changed no code: a label job once waited almost eight minutes for a runner, and after a timeout the comment of `label_finish` is the only end signal on the issue. After the checks `live-check.sh` got the option `new` and `labels.md` two small changes; they belong to the second commit of the task. Independent review has not been performed. The commits `d9e4f5f`, `aebf8f6` and its revert `a0010fa` are pushed.

### Runtime model

```mermaid
flowchart TD
  L["Label factory:implement added to issue N"] --> G{"Run active in group<br/>factory-implement-N?"}
  G -- yes --> P["Run waits as pending<br/>until the active run has ended"]
  P --> F
  G -- no --> F{"Event payload shows factory:in-progress<br/>or factory:awaiting-review?"}
  F -- yes --> D1["No job runs;<br/>factory:implement stays on the issue"]
  F -- no --> PA["pre_activation<br/>role check: admin, maintainer, write"]
  PA -- "actor has none of the roles" --> X["All later jobs are skipped,<br/>labels untouched"]
  PA -- activated --> A["activation, issues: write<br/>reaction, start comment, factory:implement removed"]
  A --> LS["label_start, issues: write<br/>reads the labels of the issue live"]
  LS -- "in-progress or awaiting-review" --> D2["Comment: event ignored;<br/>started=false, agent skipped, no label change"]
  LS -- otherwise --> IP["factory:blocked removed,<br/>factory:in-progress added; started=true"]
  IP --> AG["agent, read only"]
  AG --> DT["detection"]
  DT -- success --> S["safe_outputs, issues: write<br/>at most one comment"]
  AG -- "any result" --> LF
  DT -- "any result" --> LF
  S -- "any result" --> LF["label_finish, issues: write, always()<br/>factory:in-progress and factory:implement removed,<br/>factory:blocked added, comment with the run link"]
  LF --> C["conclusion, issues: write<br/>end comment after a successful agent and after a cancellation,<br/>none after a timeout or a failed agent"]
```

The job chain and its conditions are read from the compiled workflow. The live checks of 2026-11-30 showed every path of the diagram except the denied role. `label_finish` starts whenever `label_start` succeeded and changes something only when `started` is `true`. After an ignored event the agent is skipped, so `conclusion` does not run either. The lifecycle of the labels as a maintainer sees it is in `.github/factory/labels.md`.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — the frontmatter `if` on the event payload, the gate on the agent job, the jobs `label_start` and `label_finish`, and a corrected comment in `safe-outputs` that still said a failed run leaves no trace on the issue; changed for the timeout check by `aebf8f6` and restored by its revert `a0010fa`
- `.github/workflows/factory-implement.lock.yml` (modified, generated) — recompiled: 2438 lines, eight jobs, 132 steps; the same temporary change and revert
- `.github/factory/live-check.sh` (new) — applies the label to an issue and prints the label changes, the runs and the new comments; four scenarios for the live checks of this task; in the second round the option `new`, which creates a throwaway issue for the check
- `.github/factory/labels.md` (new) — what the four labels mean, a diagram of the states, how to retry, which label events are ignored, what to do with a stuck label; in the second round the section on the script renamed to "Live checks", and a sentence on the time before `factory:in-progress` appears
- `docs/improvements.md` (modified) — one promoted item in the first round, one in the second
- `docs/work/master/task-log/task-5-run-state-labels.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 5 block; additionally the three lines that define `XC-01`, `XC-02` and `XC-04`
- `docs/work/master/task-log/task-4-workflow-shell.md` — read in full; `docs-plan-creation.md` and `task-3-bootstrap-github-config.md` — only the lines matching the task's terms
- `.github/workflows/factory-implement.lock.yml` — the job headers and the step `Remove trigger label`
- `.github/factory/bootstrap.sh`, `compile.sh`, `gates.sh`, `gates.md` (head and the Mermaid block), `README.md` (head), `docs/improvements.md`
- External, fetched on 2026-11-30 from the tag `v1.2.2` of `github/gh-aw`: `docs/src/content/docs/reference/steps-jobs.md` in full; `reference/frontmatter.md`, the sections on `if` and on custom steps and jobs; the entry `jobs` of `pkg/parser/schemas/main_workflow_schema.json`; of `actions/setup/js/remove_trigger_label.cjs` the lines that handle errors. Four more reference pages were downloaded and only searched for `detection-gate`, without a hit
- Second round. External, fetched on 2026-11-30: from the branch `main` of `github/docs` the pages `content/actions/reference/limits.md` and `content/actions/reference/runners/github-hosted-runners.md`, searched for queueing, concurrency and the runner `ubuntu-slim`; the status summary of `githubstatus.com`; runs, jobs and issues of the fork through the public GitHub API, without a login
- The output of the six `live-check.sh` runs and a screenshot of issue 5, both from the user

### Key Decisions

- **Two checks for duplicates, because runs of one issue never overlap.** A second label event waits in the concurrency group until the first run has ended. A live read alone then finds `factory:blocked` and would run the event as a retry, so `T5-AC-02` cannot be met with it for a run that ends blocked, which every stub run does. The frontmatter `if` reads the labels of the event payload, a snapshot from the moment the label was applied, and drops such an event. The compiler puts the condition on `pre_activation` and on `activation`.
- **The live read stays although the filter catches the normal case (user asked).** The filter sees the moment of the event, `label_start` the moment the run starts, and minutes can lie between them. The case that needs the live read: an event passes the filter, waits behind a run, and that run ends with a pull request and `factory:awaiting-review`; without the live read a second agent would start on an issue under review. In this task that case is reachable only through a stale `factory:in-progress` or a label set by hand, because no run opens a pull request yet. Kept because the plan instructs it, `T5-AC-02` names `factory:awaiting-review`, it is four lines, and Task 6 needs the output and the gate on the agent anyway. The scenario `review` of `live-check.sh` reaches the branch without Task 6.
- **No transaction; the lock is the concurrency group (user asked).** Reading and writing the labels in `label_start` are separate API calls. They are safe against a second run because GitHub lets one run per issue be active. Not covered: `gh issue edit` most likely sends adding and removing as two mutations, so the swap is not atomic and has no rollback (from memory of the `gh` source, not checked); and a human who changes state labels during a run is not detected.
- **Accepted gap of the two checks.** A label applied in the seconds after `activation` has removed `factory:implement` and before `label_start` has set `factory:in-progress` has a clean payload. When the first run ends blocked, the second one runs as a retry. The plan accepts this. Closing it would need a comparison with the issue timeline; not built.
- **`label_finish` removes `factory:implement` (user).** An event dropped by the filter never reaches `activation`, the only place that removes the command label. A label that stays cannot be applied again, so every retry would need a removal by hand first. A later run is not disturbed when the label is already gone: `remove_trigger_label.cjs` treats a 404 as non-fatal. Limit: the clean-up happens at the end of an active run. On an issue that awaits review no run is active, and the label stays until someone removes it.
- **Rejected: checking the payload inside `label_start` instead of in the frontmatter (user chose the filter).** `activation` would then run for every event, consume the command label in every state and let `label_start` answer with a comment. The price: gh-aw's start comment "started processing" before each such answer, both only after the active run has ended, and three jobs per duplicate. The variant was not compiled.
- **`label_finish` always posts a comment of its own when it sets `factory:blocked` (user).** It does not depend on gh-aw, which skips its end comment after a failed agent. Rejected: commenting only when agent, detection or safe outputs did not succeed, which leans on gh-aw internals. Consequence while the agent is a stub: a successful run shows "ended without a pull request" and after it gh-aw's "completed successfully".
- **`label_start` comments when it ignores an event.** `activation` has already posted "started processing" at that point; without an answer that would be the last word on the issue. Part of the recommendation the user accepted; the plan does not ask for it.
- **The guard of `label_finish` goes through `env`, as the compiler demands.** A job with `detection-gate: status-only` may not read the output of a job that runs before the agent in its `if`; the compiler stops with "status-only jobs must pass pre-agent custom outputs through env instead of interpolating them into executable or other fields". The job condition is therefore `always() && needs.label_start.result == 'success'`, and the step ends at once when `STARTED` is not `true`. After a denied role `label_start` is skipped, so `label_finish` does not start at all.
- **The guard stays positive, as the plan says: act only when this run set the label.** Considered and not built: letting `label_finish` also act when `label_start` failed or was cancelled. That would repair a cancellation in the middle of `label_start`, but could add `factory:blocked` next to `factory:awaiting-review` when the label read itself failed. Accepted limits: when `label_start` fails, neither the agent nor `label_finish` nor `conclusion` runs and the issue shows only the start comment; when the run is cancelled between the label write and the output, or `label_finish` fails, `factory:in-progress` stays.
- **`factory:blocked` does not mean that the agent failed (user expected something like "implemented").** It means that the run produced no pull request and a human has to act; the success state of the vocabulary is `factory:awaiting-review`, which Task 6 sets. Until then every run ends blocked, a successful one included. `labels.md` says this in its own paragraph.
- **The steps are inline `run:` scripts, not a script file.** A script file would need a checkout in a job that holds `issues: write`. Inline, the two jobs run no code of the repository, use no action and add no pin, so the recompile needed no approval. The scripts are tested by taking them out of the lock file.
- **`gh issue view` and `gh issue edit` instead of REST calls,** for readability. Both jobs pass `--repo "$GITHUB_REPOSITORY"`, as the plan demands for every `gh` call. Whether `gh issue edit` accepts the removal of a label that is not on the issue shows only in a run on GitHub.
- **The issue number comes from `github.event.issue.number` only.** On the `workflow_dispatch` path it is empty and `label_start` fails. That path was not served before either (Task 4).
- **`labels.md` holds the states of the labels; the job chain stays in this log (user asked whether the diagram belongs in the README).** The label states are the stable contract for a maintainer. The job chain mirrors the compiled workflow and changes again with Task 6. The file lies next to `gates.md`; the root `README.md` is the upstream's description of the app. The diagram is a Mermaid flowchart with quoted labels like the one in `gates.md`, because the label names contain colons.
- **`live-check.sh` is a committed script (user).** The hand-built wait loop of Task 4 was faulty, and the user wants repeatable steps as scripts. It reports and judges nothing: what a run should end with changes in Task 6. It recognizes new runs by their ids, not by timestamps, so the clock of the machine plays no part, and a failed request skips one poll instead of ending the watch. The scenario `review` is an addition to the five checks of the plan.
- **The timeout check will use a fixed `sleep` step before the agent (user agreed with the recommendation),** not a prompt that asks the model to sleep: repeatable and without credits. It needs two temporary commits on `master`.
- **No committed test for the label steps and for `live-check.sh`,** as decided for `bootstrap.sh` and `compile.sh`. Both were run against stand-ins for `gh`, recorded under Test Evidence.
- **The task stayed one task.** The file count grew from the briefed two to four through the script and the document, both asked for by the user.

— session 2026-11-30

The lines below were added after the live checks, in the same session as the lines above.

- **New throwaway issues instead of cleaned ones (user asked for a clean base).** The log of Task 4 cites the comments of the issues 1 and 2 as evidence, and deleted comments cannot be restored. `live-check.sh` therefore takes `new` in place of an issue number and creates an issue "Factory live check: <scenario>" for the check; only the retry check needs the number of an existing, blocked issue. The issues 1 and 2 before the checks and 3 to 7 after them were closed with a comment, not deleted; the agent ran `gh issue close` outside the sandbox on the user's instruction.
- **`live-check.sh` is a tool for checks, not a part of the factory (user asked whether it is a test artifact).** Nothing of the workflow calls it. `plain` is useful beyond tests; the other three scenarios provoke edge cases. `labels.md` had presented it under "Watching a run" like a tool for maintainers; the section is now called "Live checks" and says what the script is.
- **The timeout check ran from a temporary commit on `master` and covers the limit of the agent job only (user approved the commit).** `aebf8f6` set `jobs.agent.timeout-minutes` to 2 and added a `pre-agent-steps` entry `sleep 600`; `a0010fa` reverts it. The limit of the agent step (`timeout-minutes: 20`) and a timeout in the middle of the agent's work were not provoked.
- **No change after a label job waited almost eight minutes for a runner.** In the cancel check `label_start` was queued for 7 minutes 41 seconds, while the two jobs before it had got their runners within four seconds and GitHub's status page showed no incident. GitHub names no start time for hosted runners: its documentation lists a queue limit for self-hosted runners only. `timeout-minutes: 5` of the job counts execution, not waiting. During the wait the issue showed the start comment and no state label. `runs-on: ubuntu-slim` stays, because one observation does not show that another runner type starts sooner. `labels.md` names the state; watching it is promoted.
- **The comment of `label_finish` stays unconditional; the timeout run confirms that decision.** After the timeout the generated `conclusion` job failed and posted nothing, as after the failed agent of Task 4, so the comment of `label_finish` was the only end signal on the issue. After the cancellation gh-aw did post "was cancelled", and the issue carries both comments.

### Review Focus

- **Behavior claims:**
  - A label event on an issue without a state label, or on a blocked one, sets `factory:in-progress` after the role check; when the run has ended, the issue carries `factory:blocked` and a comment with the link to the run. Observed after a successful agent, after a cancellation and after a timeout of the agent job.
  - A label event on an issue that is in progress starts no job, and one on an issue that came to await review after the event ends without an agent and with a comment. In both cases the state label does not change. Both observed.
  - Label commands exist in `label_start` and `label_finish` only; they name `factory:in-progress`, `factory:blocked` and `factory:implement`. The agent job has read permissions only. Read from the compiled workflow; the runs changed nothing on the issues but factory labels, comments and a reaction.
- **Plan deviations:**
  - "The final job runs only if the start job set `factory:in-progress`" as a job condition → the job starts when `label_start` succeeded and ends in its first line unless `started` is `true` → the compiler refuses the output in the `if` of a status-only job.
  - Instruction 1 describes the live read only → additionally a frontmatter `if` on the event payload, which the Key Discoveries name as an option → `T5-AC-02` needs it for a run that ends blocked.
  - "Decide whether the final job clears [the command label]" → it does.
  - "The built-in status comment in its final state, or an explicit comment" → always an explicit comment; it stands before gh-aw's end comment, because the compiler makes `conclusion` wait for `label_finish`.
  - Not in the plan: the comment of `label_start` for an ignored event.
  - "Run cancelled by hand" → `live-check.sh` cancels the run as soon as `factory:in-progress` appears, which was before the agent job had a runner → a cancellation during the agent's work was not provoked.
  - "Temporarily set a limit of one or two minutes and let the stub sleep longer" → a `sleep` step before the agent and the limit of the agent job → repeatable and without credits; approved.
  - Not in the plan: a sixth live check, `review`, for the live read.
  - The live checks ran on issues the script created, not on the issues 1 and 2 → the user wanted a clean base.
  - Key Locations: `.github/factory/live-check.sh` and `.github/factory/labels.md` are not named in the block.
- **Assumptions / choices:**
  - "Whatever the result of the agent" rests on three results: success, cancellation and timeout. A failed agent was not provoked with the label jobs in place.
  - The filter on the payload was observed for `factory:in-progress`; for `factory:awaiting-review` it is the same expression and was not provoked.
  - That a forced cancellation can leave `factory:in-progress` behind is taken from the gh-aw documentation; it was not tried.
  - The label times have a resolution of about five seconds. At that resolution no check showed two state labels or a half-done swap; that does not prove the swap to be atomic.
  - The diagram in `labels.md` was not looked at on GitHub; its syntax follows the diagram in `gates.md`.
  - The stand-ins for `gh` encode the expected behavior of GitHub and of the workflow; they prove the flow of the scripts, not the behavior of GitHub.
- **Scope notes:**
  - `labels.md` and `live-check.sh` are outside the task block; both at the user's request.
  - `master` carries two commits that cancel each other, `aebf8f6` and `a0010fa`.
  - State outside the repository changed: the issues 1 to 7 of the fork are closed, 3 to 7 were created by the checks, and eight runs of the workflow were started.
  - The `workflow_dispatch` path now fails in `label_start` instead of running the stub with empty input.
  - `docs/improvements.md` changed outside the task surface.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the jobs `label_start` and `label_finish` — the two scripts and the guard are the whole mechanism.
  - `.github/workflows/factory-implement.lock.yml`, the `needs` and `if` of `label_start`, `agent`, `label_finish` and `conclusion` — whether a job with `issues: write` can run before the role check or after a denied one is decided there, and no run could show it.
  - `.github/factory/labels.md`, the section on ignored label events — it states the gap and the limit of the clean-up; check it against the two scripts.

### Test Evidence

Checks on the final code, 2026-11-30:

- `./.github/factory/compile.sh` → for compile and for validate each `✓ .github/workflows/factory-implement.md` and `✓ Compiled 1 workflow: 1 succeeded, 0 warnings`, plus the info tip about `permissions.copilot-requests`. Run inside the agent sandbox, where two calls to `api.github.com` were refused. A second run with that host allowed left the three generated files unchanged; their SHA-256 values start with `eea533a1448d7ea3` (lock file), `5b1413c22f5042b9` (`actions-lock.json`) and `a8301f0868de1d8d` (`.gitattributes`). `gh` has no login in the sandbox, so whether the two calls were answered in the second run is not known.
- The lock file, parsed with a one-time script (PyYAML and regular expressions):
  - `pre_activation`: its `if` starts with the two `!contains(github.event.issue.labels.*.name, …)` terms, joined by `&&` to the generated condition. `activation`: `needs.pre_activation.outputs.activated == 'true' &&` the same terms.
  - `label_start`: `needs: activation`, no `if`, `runs-on: ubuntu-slim`, permission `issues: write`, `timeout-minutes: 5`, output `started`.
  - `agent`: `needs: [activation, label_start]`, `if: (needs.activation.outputs.daily_ai_credits_exceeded != 'true') && (needs.label_start.outputs.started == 'true')`; permissions `contents`, `issues` and `pull-requests` at `read`.
  - `label_finish`: `needs: [agent, detection, label_start, safe_outputs]`, `if: always() && needs.label_start.result == 'success'`, permission `issues: write`, `timeout-minutes: 5`, `STARTED` in `env`.
  - `conclusion`: `label_finish` and `label_start` are added to its `needs`; its `if` is unchanged.
  - Each of the two jobs has two steps: the generated `Configure GH_HOST for enterprise compatibility` and the authored one. Neither uses an action.
  - Top level `permissions: {}`. Write permissions in the whole file: `issues` only, in `activation`, `conclusion`, `label_finish`, `label_start` and `safe_outputs`.
  - `--add-label` and `--remove-label` occur in `label_start` (`factory:blocked`, `factory:in-progress`) and in `label_finish` (`factory:in-progress`, `factory:implement`, `factory:blocked`); no other job has a `run` step with a label command.
  - 71 `uses:` lines, six distinct actions, each pinned to a 40-digit commit SHA, as before the change.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed (the existing self-test of the gate, unaffected).
- `bash -n` on the four scripts in `.github/factory/` → no error; all have the file mode 755. `shellcheck` is not installed.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probes, all outside the repository in the session's scratch directory:

- The two authored scripts, taken from the final lock file and run with `bash -e` (what GitHub uses for a `run` step without `shell`) against a stand-in for `gh` that records its arguments and never talks to GitHub → 12 of 12 cases as expected:
  - `label_start` with no labels, with `bug` and `factory:blocked`, and with the near misses `xfactory:in-progress` and `factory:in-progress-old` → one read, one `issue edit … --remove-label factory:blocked --add-label factory:in-progress`, output `started=true`.
  - `label_start` with `factory:in-progress`, with `factory:awaiting-review`, and with both → one read, one comment "Ignored this `factory:implement` event: the issue already carries `<state>`." (backticks intact, the first state named), no edit, output `started=false`.
  - `label_start` with a failing read → exit code not 0, no edit, no output. With a failing edit → exit code not 0, no output.
  - `label_finish` with `STARTED=true` → `issue edit … --remove-label factory:in-progress --remove-label factory:implement --add-label factory:blocked`, then a comment that ends with `Run log: <url>`. With `STARTED=false` and with an empty `STARTED` → no call, exit 0. With a failing edit → exit code not 0, no comment.
- `live-check.sh` against a second stand-in that simulates one issue and the workflow (runs of one issue in sequence, the filter, the live read, the final swap) with a `sleep` that returns at once:
  - `plain` → labels `factory:in-progress`, then `factory:blocked`; one run, `completed success`; two new comments; exit 0.
  - `again` → the second label is applied when `factory:in-progress` appears; labels `factory:implement factory:in-progress`, then `factory:blocked`; two runs, the second `completed skipped`; exit 0.
  - `cancel` → `cancelled run 101` when `factory:in-progress` appears; the run ends `completed cancelled`, label `factory:blocked`; exit 0.
  - `review` → `factory:awaiting-review` applied after the label; one run, a comment that the event was ignored, the label still on the issue in the report and removed by the exit trap afterwards; exit 0.
  - Six wrong argument lists → usage on stderr, exit 2, no call of `gh`. `factory:implement` already on the issue → one read, a message, exit 1. A run that never ends → `gave up after 1200 seconds`, the report, exit 1.
- Two variants of the workflow source compiled in a scratch directory before the implementation, with `gh aw compile <file> --strict` (outside a git repository the compiler wants the file as an argument). With the output of `label_start` in the `if` of `label_finish` → the error quoted under Key Decisions. With the output passed through `env` → `1 succeeded, 0 warnings`; this variant became the source.

The probes are gone from the repository: none was ever written into it.

Not tested: any run on GitHub, so nothing of the label behavior is observed; the role denial as a provoked case; the `workflow_dispatch` path; how GitHub renders the diagram in `labels.md`; `live-check.sh` against the real `gh`.

— session 2026-11-30

Live checks on the fork, started by the user on 2026-11-30 with `live-check.sh`. The first five ran the workflow of commit `d9e4f5f`, the sixth that of the temporary commit `aebf8f6`. Times are UTC; label times come from a poll every five seconds, comment times from GitHub. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`.

| Check | Arguments | Issue | Run | Result | Labels of the issue over time |
|---|---|---|---|---|---|
| fresh issue | `new` | 3 | 46425355919 | success | 13:08:22 `factory:implement` · 13:09:06 none · 13:09:24 `factory:in-progress` · 13:13:26 `factory:blocked` |
| retry | `3` | 3 | 46432126417 | success | 13:48:14 `factory:blocked` · 13:48:22 `factory:blocked` and `factory:implement` · 13:49:12 `factory:blocked` · 13:49:37 `factory:in-progress` · 13:53:15 `factory:blocked` |
| second label | `new again` | 4 | 46439289768 and 46439448754 | success and skipped | 14:28:15 `factory:implement` · 14:28:47 none · 14:29:00 `factory:in-progress` · 14:29:08 `factory:implement` and `factory:in-progress` · 14:32:38 `factory:blocked` |
| cancel | `new cancel` | 5 | 46445190507 | cancelled | 15:00:05 `factory:implement` · 15:00:58 none · 15:08:53 `factory:in-progress` · 15:10:23 `factory:blocked` |
| awaiting review | `new review` | 6 | 46447670365 and 46447674856 | success and skipped | 15:12:50 `factory:awaiting-review` and `factory:implement` · 15:13:22 `factory:awaiting-review` |
| timeout | `new` | 7 | 46523613644 | cancelled | 22:06:15 `factory:implement` · 22:07:45 none · 22:08:11 `factory:in-progress` · 22:12:41 `factory:blocked` |

- **Fresh issue.** Label set at 13:08:16. All eight jobs succeeded. Comments: 13:09:02 the start comment, 13:13:14 "Stub run for issue #3: Factory live check: plain", 13:13:25 "This run ended without a pull request, so the issue is now `factory:blocked`. Re-apply `factory:implement` to retry." with the link to the run, 13:13:47 gh-aw's "completed successfully". Neither `factory:blocked` at the start nor `factory:implement` at the end was on the issue, so `gh issue edit` accepts the removal of an absent label.
- **Retry.** Label set at 13:48:16 on the blocked issue 3. All eight jobs succeeded. `factory:blocked` stayed until `label_start` and was replaced by `factory:in-progress` between two polls. Four comments in the same order: 13:49:08, 13:53:01, 13:53:11, 13:53:30.
- **Second label.** First label at 14:28:09, second at 14:29:01, one second after `factory:in-progress` had appeared. In the run of the second event all eight jobs were skipped, `pre_activation` included; it was created at 14:29:04 and ended at 14:33:31, two seconds after the first run. The first run removed the command label together with `factory:in-progress`. Four comments, all of the first run (14:28:43, 14:32:21, 14:32:34, 14:33:21); nothing on the issue tells of the dropped event.
- **Cancel.** Label set at 14:59:59. `pre_activation` and `activation` started 3 and 4 seconds after they were created. `label_start` was queued from 15:01:07 and ran from 15:08:48 to 15:08:54, a wait of 7 minutes 41 seconds. The job log in the web interface announced the runner `GitHub Actions 1000000344` while the API showed none; the job later ran on `GitHub Actions 1000000345`. The script cancelled the run at 15:08:55, two seconds after it had seen `factory:in-progress`; the agent job ended as cancelled in the same second, without a runner. `detection` started at 15:08:58 and succeeded, `safe_outputs` ended as cancelled, `label_finish` and `conclusion` succeeded. Comments: 15:00:51 the start comment, 15:10:17 the comment of `label_finish`, 15:10:36 gh-aw's "❌ Factory implement was cancelled. Please review the logs for details." From the cancellation to `factory:blocked` 88 seconds.
- **Awaiting review.** Label set at 15:12:42, `factory:awaiting-review` set by the script at 15:12:44. In the run of the label event (46447670365) `pre_activation`, `activation`, `label_start` and `label_finish` succeeded; `agent`, `detection`, `safe_outputs` and `conclusion` were skipped. Comments: 15:13:15 the start comment, 15:13:32 "Ignored this `factory:implement` event: the issue already carries `factory:awaiting-review`." The second run (46447674856) belongs to the event of the label `factory:awaiting-review` itself, which the script set with the user's token; all its jobs were skipped. After the script the issue carried no label (public API, 15:14:21): the exit trap had removed the state label.
- **Timeout.** Label set at 22:06:08. `agent` ended as cancelled, which is how GitHub reports the job limit; `detection`, `safe_outputs` and `label_finish` succeeded, `conclusion` failed, and the run as a whole counts as cancelled. Comments: 22:07:37 the start comment, 22:12:40 the comment of `label_finish`; no end comment of gh-aw and no stub comment. From `factory:in-progress` to `factory:blocked` 4 minutes 30 seconds.

Across the runs:

- From the label to `factory:in-progress`: 68, 81, 51 and 123 seconds, and 8 minutes 54 seconds in the cancel check.
- Between the removal of the command label by `activation` and `factory:in-progress` the issue showed no new label for 18, 25, 13 and 26 seconds, and for 7 minutes 55 seconds in the cancel check.
- A successful stub run reached `factory:blocked` 5 minutes 10 seconds, 4 minutes 59 seconds and 4 minutes 29 seconds after the label.
- A screenshot of issue 5 from the user: the comment of `label_finish` shows the label names as code and the link as a link. GitHub merges the label changes of `github-actions` into a single timeline entry with one time, so the order and the times of the label changes cannot be read from the issue; the comments carry them.

Looked up during the wait in the cancel check:

- `githubstatus.com` at 15:07 UTC: all systems operational, Actions included.
- GitHub documentation, branch `main` of `github/docs`: for hosted runners the limits page lists a job concurrency per plan (Free 20, Pro 40) and a job execution time of 6 hours; a queue limit, 24 hours, is listed for self-hosted runners only. `ubuntu-slim` is a single-CPU runner that runs the job in a container, follows the same concurrency model and has a job timeout of 15 minutes. Standard hosted runners are free on public repositories.

Checks on the final code, after the live checks:

- The workflow source and the lock file are those of the first block: `git diff --stat d9e4f5f HEAD -- .github/workflows` prints nothing, and the SHA-256 of the lock file starts with `eea533a1448d7ea3` as before. The checks of the first block on the compiled workflow therefore still apply.
- For the temporary commit: `./.github/factory/compile.sh` → `1 succeeded, 0 warnings` for compile and for validate; in the lock file the agent job had `timeout-minutes: 2`, and the step `Sleep past the job timeout` stood at index 17, before the agent step at index 27.
- `live-check.sh` with the option `new`: `bash -n` → no error, file mode 755. Against the simulating stand-in: each of the four scenarios with `new` → exit 0, one `issue create`, every later call with the number of the new issue; an issue number as before → exit 0; `newer` as second argument → usage, no call of `gh`. The four scenarios also ran against GitHub, see above.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed. `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probes of the second round, outside the repository in the session's scratch directory: the variant with the sleep step, compiled before the temporary commit; the two pages of the GitHub documentation. The temporary commit is reverted. Nothing of the probes is in the repository.

Not tested: a failed agent together with the label jobs; a cancellation while the agent step runs; a forced cancellation; the limit of the agent step; the filter on the payload for `factory:awaiting-review`; the role denial as a provoked case; the `workflow_dispatch` path; how GitHub renders the diagram in `labels.md`.

### Acceptance Coverage

- **T5-AC-01** — partial: verified live. In five runs the issue carried `factory:in-progress` and no other state label from `label_start` to `label_finish`. Before `label_start` runs, the issue carries no state label, or on a retry still `factory:blocked`; that phase lasted 51 to 123 seconds after the label and once almost nine minutes. No automated test.
- **T5-AC-02** — partial: verified live for both checks. A second label during a run started a run with skipped jobs only and left the state label alone (issue 4). On an issue that awaited review when the run started, no agent job ran, a comment said so, and the state label stayed (issue 6). Not provoked: a label applied to an issue that already awaits review. One gap is accepted, see Key Decisions. No automated test.
- **T5-AC-03** — partial: verified live. After three successful stub runs the issue changed from `factory:in-progress` to `factory:blocked`, and a comment of `label_finish` linked the run. No automated test.
- **T5-AC-04** — partial: verified live (issue 5). The cancelled run ended with `factory:blocked` and the comment, 88 seconds after the cancellation. The cancellation came before the agent job had a runner. No automated test.
- **T5-AC-05** — partial: verified live (issue 7) for the limit of the agent job, reached in a step before the agent. The issue ended in `factory:blocked` with the comment; GitHub prevented nothing. No automated test.
- **T5-AC-06** — partial: verified live. The second run on issue 3 started from `factory:blocked` and replaced it with `factory:in-progress`. No automated test.
- **T5-AC-07** — partial: verified from the compiled workflow only. `label_start` needs `activation`, which requires `activated == 'true'`; `label_finish` requires the success of `label_start`. No second account, so no live case, as for `T4-AC-02`.
- **T5-AC-08** — partial: verified from the lock file by a one-time script. The label commands of the workflow stand in `label_start` and `label_finish` and name three of the four factory labels; `activation` removes the command label with a generated step; the agent job has read permissions only. In the eight runs the only label changes were of factory labels. No automated test.
- **XC-01** (contribution) — after a successful agent, a cancellation and a timeout no issue kept `factory:in-progress`. Not covered: a forced cancellation, and a failure of `label_start` after its label write or of `label_finish`.
- **XC-02** (contribution) — the only write permission of the workflow is still `issues`; the label writes are limited to the factory labels; no job can merge, approve or push. The eight runs wrote labels, comments and a reaction.
- **XC-04** (contribution) — both jobs exchange the state label in one `gh issue edit` command. At a resolution of five seconds no issue showed two state labels. Whether `gh` sends two mutations for the exchange was not checked.

### Open Issues

- `label_finish` knows one end state. With a pull request it has to set `factory:awaiting-review` instead; `labels.md` then loses the sentences "No run sets this label yet" and "Until runs open pull requests, every run ends there" and gains an edge in the diagram (→ Task 6)
- On an issue that awaits review, `factory:implement` stays after an ignored event, because no run is active that could clear it; relevant once runs set that state (→ Task 6)
- `label_start` fails on the `workflow_dispatch` path, where the event has no issue number; decide with the real prompt whether that path is served (→ Task 6)
- Promoted: no reconciliation of stale state labels after a forced cancellation or a failed label job (→ improvements register)
- Promoted: the time a label job waits for a runner, during which the issue shows no state label (→ improvements register)

### Context for Next Task

- The state labels are written in two places only: the step `Claim the issue` of `label_start` and the step `Mark the issue as blocked` of `label_finish`. Both are inline scripts in the frontmatter of `.github/workflows/factory-implement.md`.
- `label_start` has the output `started`: `true` when this run set `factory:in-progress`, `false` when it ignored the event. The agent job requires `true`.
- `label_finish` has `detection-gate: status-only`. Such a job may read job results (`needs.<job>.result`) anywhere, the outputs of `safe_outputs`, and the outputs of jobs that run before the agent only through `env`. It may not download artifacts or read agent output files, and no other job may depend on it. For Task 6 this means: whether a pull request exists has to come from an output of `safe_outputs`, passed through `env`.
- The result of the agent job is no measure for the end state. After the timeout the agent job was `cancelled` and `safe_outputs` still ran and succeeded; after the cancellation by hand `safe_outputs` ended as cancelled.
- `detection` runs after a cancelled agent as well and took about a minute with nothing to check. `label_finish` waits for it, so the end state appears one to two minutes after a cancellation or a timeout.
- gh-aw's end comment: "completed successfully" after a successful agent, "was cancelled" after a cancellation by hand, nothing after a timeout or a failed agent, where `conclusion` fails. The comment of `label_finish` is there in every one of these cases.
- The compiler adds every custom job to the `needs` of `conclusion`. `conclusion` therefore runs after `label_finish`, and its end comment is the last comment of a run.
- When the agent job is skipped, `detection`, `safe_outputs` and `conclusion` are skipped too.
- The frontmatter `if` lands on `pre_activation` and on `activation`. An event it drops shows as a run in which every job is skipped.
- Every label event on an issue that comes from a user's token starts a run of the workflow, whatever the label; for another label than `factory:implement` all jobs are skipped. Label changes made with the workflow token started no run.
- GitHub gives no start time for a job. A label job once waited 7 minutes 41 seconds for an `ubuntu-slim` runner; `timeout-minutes` of a job does not count that wait.
- The compiler adds a step `Configure GH_HOST for enterprise compatibility` to every custom job. `gh` is available in a custom job on `ubuntu-slim` without a checkout and without an action; it needs `GH_TOKEN: ${{ github.token }}` in `env`. `gh issue edit --remove-label` accepts a label that is not on the issue.
- Inside a double-quoted shell string backticks start a command. The two comment texts are built with `printf` from a single-quoted format for that reason.
- To try a variant of the workflow outside the repository: copy the source and `.github/aw/actions-lock.json` into a scratch directory and run `gh aw compile .github/workflows/factory-implement.md --strict` there. Without the file argument the compiler demands a git repository.
- `./.github/factory/live-check.sh <owner/repo> <issue|new> [plain|again|cancel|review]` starts a real run and prints label changes with UTC times, the runs with their jobs, and the first line of each new comment. With `new` it creates the issue itself. It exits with 1 when no run ended within 20 minutes or when `factory:implement` is already on the issue. A run takes longer than the two minutes a command may run in the foreground of the session; started by the user with `!`, it moves to the background and its report arrives when it has ended.
- A temporary change of the workflow for a live check needs two commits on `master`, the change and its revert, each pushed by the user. While the change is on `origin/master`, every label event runs it.
- The state of a run can be read without a login through the public API: `https://api.github.com/repos/<owner/repo>/actions/runs/<run>/jobs`. `gh` has no login inside the sandbox; a call that needs one runs outside the sandbox, on the user's instruction.
- Measured with the stub: `factory:in-progress` appears about one to two minutes after the label, and a successful run reaches `factory:blocked` after four and a half to five minutes. The token `COPILOT_GITHUB_TOKEN` expires on 2026-12-28.
- State of the fork on 2026-11-30: the issues 1 to 7 are closed; 3, 4, 5 and 7 carry `factory:blocked`. `live-check.sh … new` creates a fresh issue for the next check.
- Local `master` and `origin/master` are both at `a0010fa`; the second commit of this task comes on top. Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Git State

```
$ git diff --stat -- .github docs
 .github/factory/labels.md                          |  16 ++-
 .github/factory/live-check.sh                      |  15 +-
 docs/improvements.md                               |   1 +
 .../master/task-log/task-5-run-state-labels.md     | 155 +++++++++++++++------
 4 files changed, 132 insertions(+), 55 deletions(-)

$ git status --short -uall -- .github .gitattributes docs
 M .github/factory/labels.md
 M .github/factory/live-check.sh
 M docs/improvements.md
 M docs/work/master/task-log/task-5-run-state-labels.md
```

HEAD is `a0010fa`, level with `origin/master`. Nothing is staged. Both commands are limited to the paths of the change set; the unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code e32afd35-03cd-47da-b285-a1505eb4899a (2026-11-30) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/e32afd35-03cd-47da-b285-a1505eb4899a.jsonl
