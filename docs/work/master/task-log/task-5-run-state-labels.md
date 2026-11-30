# Task 5 — Track run state with issue labels

### Task

Add two jobs of the workflow's own to `factory-implement`: `label_start` sets `factory:in-progress` before the agent, and `label_finish` replaces it with `factory:blocked` and a comment that links the run after every outcome. Duplicate label events are dropped by a filter on the event payload and by a live read of the labels.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. It was checked locally only: from the compiled workflow and with the two label scripts run against a stand-in for `gh`. No run on GitHub has happened yet. The live checks of the plan need the commit on `origin/master` and the user's `gh` login; the user decided to commit and push first, as in Task 4, and to record the live checks in a second wrap-up. Until then `T5-AC-01` to `T5-AC-06` rest on the compiled file and the stand-in. Independent review has not been performed.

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
  LF --> C["conclusion, issues: write<br/>end comment after a successful agent"]
```

The job chain and its conditions are read from the compiled workflow; none of it has been observed in a run. `label_finish` starts whenever `label_start` succeeded and changes something only when `started` is `true`. After an ignored event the agent is skipped, so `conclusion` does not run either. The lifecycle of the labels as a maintainer sees it is in `.github/factory/labels.md`.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — the frontmatter `if` on the event payload, the gate on the agent job, the jobs `label_start` and `label_finish`, and a corrected comment in `safe-outputs` that still said a failed run leaves no trace on the issue
- `.github/workflows/factory-implement.lock.yml` (modified, generated) — recompiled: 2438 lines, eight jobs, 132 steps
- `.github/factory/live-check.sh` (new) — applies the label to an issue and prints the label changes, the runs and the new comments; four scenarios for the live checks of this task
- `.github/factory/labels.md` (new) — what the four labels mean, a diagram of the states, how to retry, which label events are ignored, what to do with a stuck label
- `docs/improvements.md` (modified) — one promoted item
- `docs/work/master/task-log/task-5-run-state-labels.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 5 block; additionally the three lines that define `XC-01`, `XC-02` and `XC-04`
- `docs/work/master/task-log/task-4-workflow-shell.md` — read in full; `docs-plan-creation.md` and `task-3-bootstrap-github-config.md` — only the lines matching the task's terms
- `.github/workflows/factory-implement.lock.yml` — the job headers and the step `Remove trigger label`
- `.github/factory/bootstrap.sh`, `compile.sh`, `gates.sh`, `gates.md` (head and the Mermaid block), `README.md` (head), `docs/improvements.md`
- External, fetched on 2026-11-30 from the tag `v1.2.2` of `github/gh-aw`: `docs/src/content/docs/reference/steps-jobs.md` in full; `reference/frontmatter.md`, the sections on `if` and on custom steps and jobs; the entry `jobs` of `pkg/parser/schemas/main_workflow_schema.json`; of `actions/setup/js/remove_trigger_label.cjs` the lines that handle errors. Four more reference pages were downloaded and only searched for `detection-gate`, without a hit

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

### Review Focus

- **Behavior claims:**
  - A label event on an issue without a state label, or on a blocked one, sets `factory:in-progress` after the role check; when the run has ended, the issue carries `factory:blocked` and a comment with the link to the run, whatever the result of the agent. Read from the compiled workflow, not observed.
  - A label event on an issue that is in progress or awaiting review starts no agent job and changes no state label, whether the state was on the issue when the label was applied or came between the event and the start of the run.
  - Label commands exist in `label_start` and `label_finish` only; they name `factory:in-progress`, `factory:blocked` and `factory:implement`. The agent job has read permissions only.
- **Plan deviations:**
  - "The final job runs only if the start job set `factory:in-progress`" as a job condition → the job starts when `label_start` succeeded and ends in its first line unless `started` is `true` → the compiler refuses the output in the `if` of a status-only job.
  - Instruction 1 describes the live read only → additionally a frontmatter `if` on the event payload, which the Key Discoveries name as an option → `T5-AC-02` needs it for a run that ends blocked.
  - "Decide whether the final job clears [the command label]" → it does.
  - "The built-in status comment in its final state, or an explicit comment" → always an explicit comment; it stands before gh-aw's end comment, because the compiler makes `conclusion` wait for `label_finish`.
  - Not in the plan: the comment of `label_start` for an ignored event.
  - Instructions 4 and 5, the live checks and their record → not done yet → they need the commit on `origin/master`; the user decided the order.
  - Not in the plan: a sixth live check, `review`, for the live read.
  - Key Locations: `.github/factory/live-check.sh` and `.github/factory/labels.md` are not named in the block.
- **Assumptions / choices:**
  - `gh issue edit --remove-label` succeeds for a label that is not on the issue. The first live run decides this for `label_start` (no `factory:blocked` on a fresh issue) and for `label_finish` (no `factory:implement`).
  - A job with `if: always()` runs its steps after a cancellation and after a timeout of the agent job. This is the statement of the GitHub and gh-aw documentation that the plan cites; the checks `cancel` and timeout are there to observe it.
  - The filter relies on the event payload carrying the labels of the issue at the moment of the event.
  - Applying a label that is already on the issue creates no event. `live-check.sh` refuses to start in that case.
  - The diagram in `labels.md` was not rendered; its syntax follows the diagram in `gates.md`.
  - The stand-ins for `gh` encode the expected behavior of GitHub and of the workflow; they prove the flow of the scripts, not the behavior of GitHub.
- **Scope notes:**
  - `labels.md` and `live-check.sh` are outside the task block; both at the user's request.
  - The `workflow_dispatch` path now fails in `label_start` instead of running the stub with empty input.
  - `docs/improvements.md` changed outside the task surface.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the jobs `label_start` and `label_finish` — the two scripts and the guard are the whole mechanism.
  - `.github/workflows/factory-implement.lock.yml`, the `needs` and `if` of `label_start`, `agent`, `label_finish` and `conclusion` — whether a job with `issues: write` can run before the role check or after a denied one is decided there.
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

### Acceptance Coverage

- **T5-AC-01** — partial: from the compiled workflow and the stand-in, `label_start` removes `factory:blocked` and adds `factory:in-progress` in one command before the agent may start. Between the label event and `label_start` the issue carries the command label and, on a retry, still `factory:blocked`. Live check pending.
- **T5-AC-02** — partial: the filter stands in the conditions of `pre_activation` and `activation`; the live read was run against the stand-in for both states. One gap is accepted, see Key Decisions. Live checks `again` and `review` pending.
- **T5-AC-03** — partial: condition and script of `label_finish` verified from the lock file and against the stand-in; the comment ends with the link to the run. Live check pending.
- **T5-AC-04** — partial: rests on `always()` in the condition of `label_finish`. Not observed; live check `cancel` pending.
- **T5-AC-05** — partial: rests on the same condition. Not observed; the timeout check needs two temporary commits and is pending.
- **T5-AC-06** — partial: the stand-in case "blocked issue is a retry"; the filter does not look at `factory:blocked`. Live check pending.
- **T5-AC-07** — partial: verified from the compiled workflow only. `label_start` needs `activation`, which requires `activated == 'true'`; `label_finish` requires the success of `label_start`. No second account, so no live case, as for `T4-AC-02`.
- **T5-AC-08** — partial: verified from the lock file by a one-time script. The label commands of the workflow stand in `label_start` and `label_finish` and name three of the four factory labels; `activation` removes the command label with a generated step; the agent job has read permissions only. No automated test.
- **XC-01** (contribution) — `label_finish` runs with `always()` after every result of agent, detection and safe outputs. Not covered: a forced cancellation, and a failure of `label_start` after its label write or of `label_finish`; `factory:in-progress` stays then. Nothing observed yet.
- **XC-02** (contribution) — the only write permission of the workflow is still `issues`; the label writes are limited to the factory labels; no job can merge, approve or push.
- **XC-04** (contribution) — both jobs exchange the state label in one `gh issue edit` command. If `gh` sends two mutations for it, the issue carries two state labels or none for a moment; not checked.

### Open Issues

- The live checks of this task are pending: `plain` on a fresh and on a blocked issue, `again`, `cancel`, `review` and the timeout with two temporary commits. They also show whether `gh issue edit` accepts the removal of an absent label and how `labels.md` renders; record each run with its link in this log (→ Task 5)
- The throwaway issues 1 and 2 are open on the fork; they serve the live checks (→ Task 5)
- `label_finish` knows one end state. With a pull request it has to set `factory:awaiting-review` instead; `labels.md` then loses the sentences "No run sets this label yet" and "Until runs open pull requests, every run ends there" and gains an edge in the diagram (→ Task 6)
- On an issue that awaits review, `factory:implement` stays after an ignored event, because no run is active that could clear it; relevant once runs set that state (→ Task 6)
- `label_start` fails on the `workflow_dispatch` path, where the event has no issue number; decide with the real prompt whether that path is served (→ Task 6)
- Promoted: no reconciliation of stale state labels after a forced cancellation or a failed label job (→ improvements register)

### Context for Next Task

- The state labels are written in two places only: the step `Claim the issue` of `label_start` and the step `Mark the issue as blocked` of `label_finish`. Both are inline scripts in the frontmatter of `.github/workflows/factory-implement.md`.
- `label_start` has the output `started`: `true` when this run set `factory:in-progress`, `false` when it ignored the event. The agent job requires `true`.
- `label_finish` has `detection-gate: status-only`. Such a job may read job results (`needs.<job>.result`) anywhere, the outputs of `safe_outputs`, and the outputs of jobs that run before the agent only through `env`. It may not download artifacts or read agent output files, and no other job may depend on it. For Task 6 this means: whether a pull request exists has to come from an output of `safe_outputs`, passed through `env`.
- The compiler adds every custom job to the `needs` of `conclusion`. `conclusion` therefore runs after `label_finish`, and its end comment is the last comment of a run.
- When the agent job is skipped, `detection`, `safe_outputs` and `conclusion` are skipped too.
- The frontmatter `if` lands on `pre_activation` and on `activation`. An event it drops shows as a run in which every job is skipped.
- The compiler adds a step `Configure GH_HOST for enterprise compatibility` to every custom job. `gh` is available in a custom job without a checkout and without an action; it needs `GH_TOKEN: ${{ github.token }}` in `env`.
- Inside a double-quoted shell string backticks start a command. The two comment texts are built with `printf` from a single-quoted format for that reason.
- To try a variant of the workflow outside the repository: copy the source and `.github/aw/actions-lock.json` into a scratch directory and run `gh aw compile .github/workflows/factory-implement.md --strict` there. Without the file argument the compiler demands a git repository.
- `./.github/factory/live-check.sh <owner/repo> <issue> [plain|again|cancel|review]` starts a real run and prints label changes with UTC times, the runs with their jobs, and the first line of each new comment. It exits with 1 when no run ended within 20 minutes or when `factory:implement` is already on the issue.
- Measured values of Task 4 that still apply: a stub run ends about four and a half minutes after the label and uses up to 13 credits. The token `COPILOT_GITHUB_TOKEN` expires on 2026-12-28.
- Local `master` is ahead of `origin/master`, which stands at `2420feb`: the log commit `2c295e4` of Task 4 and the commit of this task are not pushed. Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Git State

```
$ git diff --stat -- .github docs/improvements.md
 .github/workflows/factory-implement.lock.yml | 97 +++++++++++++++++++++++++---
 .github/workflows/factory-implement.md       | 64 +++++++++++++++++-
 docs/improvements.md                         |  1 +
 3 files changed, 151 insertions(+), 11 deletions(-)

$ git status --short -uall -- .github .gitattributes docs
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/improvements.md
?? .github/factory/labels.md
?? .github/factory/live-check.sh
?? docs/work/master/task-log/task-5-run-state-labels.md
```

HEAD is `2c295e4`, 1 commit ahead of `origin/master` (`2420feb`). Nothing is staged. Both commands are limited to the paths of the change set; the unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code e32afd35-03cd-47da-b285-a1505eb4899a (2026-11-30) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/e32afd35-03cd-47da-b285-a1505eb4899a.jsonl
