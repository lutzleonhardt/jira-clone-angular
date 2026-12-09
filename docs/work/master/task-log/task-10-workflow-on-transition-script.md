# Task 10 — Put the implement workflow on the transition script

### Task

Replaced the inline state handling of `factory-implement` by two jobs that call a new entry point around the decision of `transitions.mjs`, and moved workflow, bootstrap, documents and the live-check tool to the labels `factory-status:*`.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The live checks of instruction 8 ran on GitHub on 2026-12-09 against the commit `e53a074` and ended as expected. T10-AC-06 is read from the compiled workflow only, and T10-AC-05 is reduced by a decision of the user. No independent review has been performed.

The code landed as `e53a074` before the checks, which need it on `origin/master`; their results land as a commit of their own.

### Runtime model

One run of `factory-implement`. The two transition jobs are the only writers of status labels; the decision itself is the diagram in the log of Task 9.

```mermaid
sequenceDiagram
  participant U as Maintainer
  participant G as GitHub
  participant S as transition_start
  participant A as agent, detection, safe_outputs
  participant E as transition_end
  U->>G: label factory:implement
  Note over G: payload shows factory-status:running, every job is skipped and the command label stays
  G->>G: pre_activation checks the role, activation removes the command label and posts the start comment
  G->>S: checkout of .github/factory, transition-run.mjs start
  S->>G: read labels, open pull request, plan and commit subjects
  alt decision run
    S->>G: factory-status:running in place of every other status label
    S->>A: kind single-task
    A->>G: draft pull request, or a comment of the agent
  else decision reject or ignore
    S->>G: a comment, no label change, kind none, the agent is skipped
  end
  S->>E: kind and task through env
  E->>G: read the same facts again
  E->>G: review when a pull request is open, else blocked and a comment with the run link
  E->>G: command labels still on the issue are removed in the same call
```

`transition_end` runs with `always()` whenever `transition_start` succeeded. After a denied role `activation` is skipped, and both transition jobs with it.

### Files Modified

- `.github/factory/transition-run.mjs` (new) — entry point `node transition-run.mjs <start|end>` with the steps `startRun` and `endRun`: facts in, decision of `transitions.mjs`, labels and comments out, outputs `kind`, `task`, `pr_number`
- `.github/factory/github-access.mjs` (new) — the `gh` calls: reads labels, open pull request, plan and commit subjects of an issue, writes labels and comments
- `.github/factory/transition-run.test.mjs` (new) — 18 tests of the two steps with handed-in facts and recorded writes
- `.github/factory/github-access.test.mjs` (new) — 5 tests against a stand-in function for `gh`: calls, parsing, a 404 as "nothing there", every other failure as an error
- `.github/factory/transitions.mjs` (modified) — exports `COMMAND_LABELS`, `STATUS_LABEL_PREFIX`, `RUNNING` and `BLOCKED` for the entry point; `decideStart` uses `COMMAND_LABELS`; no import added
- `.github/workflows/factory-implement.md` (modified) — `if:` on `factory-status:running`, group `factory-<issue>` with `queue: max`, the jobs `transition_start` and `transition_end` in place of `label_start` and `label_finish`, the agent gated on `kind == 'single-task'`
- `.github/workflows/factory-implement.lock.yml` (modified) — recompiled
- `.github/factory/bootstrap.sh` (modified) — creates `factory:plan`, `factory:implement` and the four status labels; the report lists both prefixes
- `.github/factory/labels.md` (modified) — rewritten around commands, status labels and the table of what a command starts
- `.github/factory/README.md` (modified) — outcomes and label section with the new names, three parts added to the table
- `.github/factory/live-check.sh` (modified) — watches for `factory-status:running`; the scenario `review` is gone
- `docs/improvements.md` (modified) — two entries closed, two renamed to the new jobs and labels, two added
- `docs/work/master/task-log/task-10-workflow-on-transition-script.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble, the block of Task 10 and the lines of XC-05, XC-06, XC-07 and XC-09
- `docs/work/master/task-log/task-9-transition-script.md` and `task-8-probe-runtime-assumptions.md` in full; `task-5-run-state-labels.md`, Key Decisions and Context for Next Task; the hits of a search for the job names in `task-4`, `task-6`, `chore-probe-chain-and-subagent` and `docs-second-slice-spec-and-plan`
- `.github/factory/transitions.test.mjs` (the table), `gates.mjs`, `gates.sh`, `compile.sh`
- `git show af512ac:.github/workflows/factory-probe.md` — a status-only job and a job in front of `activation`, as run
- `.github/aw/actions-lock.json`, `.prettierrc`, `.editorconfig`, `handoff.md`
- The screenshot of the design artifact "Factory label flow" the user showed
- Through `gh`, after the live checks: the job logs of `transition_start` and `transition_end` of the runs 48290821483, 48294028240, 48295732076 and 48297339522, pull request 17, the comments of issue 16, the label list and the open issues and pull requests of the fork; the bodies of the issues 9 and 10 before them

### Key Decisions

Decided by the user in the briefing:

- **No `max-daily-ai-credits`.** Task 8 found that gh-aw never evaluates the limit for a run started by a label command or by `workflow_dispatch`, which is every run of the factory. A value in the file would look like a cap and cap nothing. The register entry is closed with that reason.
- **The access layer lives in files of its own, not in `transitions.mjs`.** With `node:child_process` in the decision module, T9-AC-06 (a module without imports, tested without `gh`) would fall. `transition-run.mjs` holds the steps, `github-access.mjs` the `gh` calls.
- **An ignored command gets a one-line comment, for a label event only.** `activation` has posted "started processing" by then, and without an answer that would be the last word on the issue. An ignored dispatched run answers no command of a human and gets none.
- **The live checks follow the commit and the push,** as in Task 5: a label-triggered workflow runs from the default branch.

Decided by the user after the implementation:

- **`bootstrap.sh` migrates nothing and deletes nothing.** The first version moved open issues to the new labels and deleted the three old ones, as instruction 5 says. The user wants the script as the template for a new repository, where a migration of the first slice has no place, and the fork is a test project. Proposed by the user and not built: deleting all labels and creating them again in the script; a second run would then take the status label off every issue, an active one included. The old labels stay on the fork until the clean reinstall the user plans for the end of the slice. They do no harm: the workflow reads the prefix `factory-status:` and the two commands only.
- **The Mermaid diagram of `labels.md` gives way to a drawn SVG at the end of the slice,** when the flow no longer changes; it shows what is built. The design artifact the user showed is the target design: the spec stage, step mode and the review run are not part of this slice. Promoted to the register.

Made while building:

- **The steps take the facts as an argument; `main` reads them.** The tests need no stand-in for reads, and `main` prints the facts and the decision as one JSON line each into the job log.
- **Only a 404 means "no plan" or "no branch".** Every other failure of `gh api` ends the job: read as "nothing there", an expired token would start a single-task run on an issue that has a pull request or a plan.
- **A pull request from a fork does not count,** although it can carry the branch name `factory/fq-<issue>`: `isCrossRepository` is filtered out.
- **`ISSUE` must be a number.** On the dispatch path it is a free input, and it becomes part of API paths.
- **The checkout names no `ref`.** It takes the commit of the run, the one the workflow file comes from, so script and workflow always match. For a label event that is the head of the default branch. It is sparse (`.github/factory`) and keeps no credentials. The plan asks for a checkout "of the default branch"; an explicit ref could pair a newer script with an older workflow.
- **A status label is any label with the prefix `factory-status:`.** With several on an issue, `factory-status:running` wins, otherwise the first one counts; one outside the vocabulary reaches the decision and is rejected. Every status write removes all others in the same `gh issue edit` call.
- **The end step removes only the command labels the issue carries,** together with the status change, and makes no call when nothing changes.
- **The blocked comment names what is missing by kind of run:** "a pull request" for a single-task run, "its result" otherwise. A run that ends as review gets no comment of the end step; gh-aw posts "Pull request created".
- **The end step supplies neither `taskRun` nor `branchMoved`, and applies `status` only.** Without them a plan run and a task run with a task left end as blocked, which is what the plan block expects of this task. `nextTaskRun` and the comment of the cap belong to the chain.
- **The job names are `transition_start` and `transition_end`.** `kind` is `none` when no agent may run; the agent job requires `single-task`.
- **`labels.md` shows the whole table of the start decision and says in one sentence what no workflow serves yet.** Its diagram has only the edges a run can take today.
- **`live-check.sh` loses the scenario `review` without a successor.** The case is a plain call for an issue whose pull request is open.
- **Two open register entries got the new job and label names,** so that they do not point at things that no longer exist.
- **No committed test for `bootstrap.sh` and `live-check.sh`,** as decided in Tasks 3 and 5.

The user asked how the parts call each other. The workflow job calls `transition-run.mjs`; that reads and writes through `github-access.mjs` and asks `transitions.mjs`, which calls nothing.

— session 2026-12-09

The lines below were added after the live checks, in the same session as the lines above.

- **The bug issue and the second command during a run were one call:** `live-check.sh … 15 again`. Instruction 8 lists them as two checks; together they need one agent run instead of two.
- **New seed issues, as the plan says.** The issues 15 and 16 are copies of the issues 9 and 10, created by the user with `gh issue create`. Issue 9 with its open pull request 11 served the check of a rejected command as it was.
- **Who ran what.** The user ran `bootstrap.sh` in another session and started the first three checks from the prompt of this session. The check on issue 9 ran from the session outside the sandbox, after the user sent the command: inside it `gh` reaches no host and has no login.
- **No change after the checks.** Every run ended as the decision says. What the footer of gh-aw promises in a pull request body is promoted to the register.

### Review Focus

- **Behavior claims:**
  - `factory:implement` on an issue without an open pull request sets `factory-status:running`, runs the agent once and ends as `factory-status:review` with a pull request open, else as `factory-status:blocked` with a comment that links the run.
  - With an open pull request and no plan, the command starts no agent, changes no label and is answered with a comment. With `factory-status:running` it starts no agent either.
  - Only `transition_start` and `transition_end` write labels, each status write removes every other status label in the same call, and no run that started ends with `factory-status:running`.
- **Plan deviations:**
  - Instruction 3, "Add `max-daily-ai-credits: 3000`" → not added → the limit is never evaluated (Task 8); user.
  - Key Locations, "access layer added next to the decision" → two new modules next to `transitions.mjs` → keeps the decision without imports; user.
  - Instruction 5, "gives every open issue … the matching new label … and deletes the three old labels" → the script creates labels only → template for new repositories; user. T10-AC-05 is reduced accordingly.
  - Instruction 1, "posting the comment of a rejected or ignored command" → an ignored dispatched run gets no comment → it answers no command.
  - Key Discovery, "they need one of the default branch" → checkout without `ref` → the commit of the run, see Key Decisions.
  - Instruction 6, "replace it by a call on an issue that has one" → the scenario is removed and `labels.md` names the call.
  - Instruction 8, "A small bug issue …" and "The command twice in quick succession" as two checks → one call, with the second label applied while the run was active → one agent run less.
  - Key Locations: `transitions.test.mjs` is unchanged; the two new test files are not named.
  - Not in the plan: the filter on pull requests from forks, the check of `ISSUE`, the renamed and the added register entries.
- **Assumptions / choices:**
  - `gh issue edit` with `--add-label` and `--remove-label` in one call was not checked for being one mutation; Task 5 saw no issue with two state labels at a resolution of five seconds, and neither did the live checks of this task.
  - `gh` writes its 404 as `HTTP 404` on standard error. Seen with gh 2.106.0 for the plan of issue 9 and the comparison of issue 10.
  - The comparison `master...factory/fq-<issue>` lists at most 250 commits.
  - `ubuntu-slim` ships Node 24; the scripts were run with Node 20.20.2 and use nothing newer.
- **Scope notes:**
  - Read access to the fork from this session, outside the sandbox: the four reads of `github-access.mjs` for the issues 9 and 10. Nothing was written.
  - `docs/improvements.md`: two entries closed, two renamed, three added.
  - State outside the repository changed by the bootstrap and the live checks: six labels created; the issues 15 and 16; the draft pull request 17 with the branch `factory/fq-15`; comments of four runs, two of them on issue 9; about 22 credits for the run on issue 15, the two agent runs on issue 16 were not read.
- **Read next:**
  - `.github/factory/transition-run.mjs`, `startRun` and `endRun` — the whole mapping from a decision to writes.
  - `.github/factory/github-access.mjs`, `apiOrNull` — the line between "nothing there" and an error.
  - `.github/workflows/factory-implement.lock.yml`, the `needs` and `if` of `transition_start`, `agent` and `transition_end` — whether a job with `issues: write` can run before the role check is decided there.

### Test Evidence

All on the final code, Node 20.20.2, gh 2.106.0, gh-aw v1.2.2, inside the session sandbox unless stated.

- `node --test` over `transitions.test.mjs`, `transition-run.test.mjs`, `github-access.test.mjs` and `gates.test.mjs` → `tests 92`, `suites 12`, `pass 92`, `fail 0` (47, 18, 5 and 22).
- `PATH=/nonexistent GH_TOKEN= <node> --test .github/factory/transitions.test.mjs` → `pass 47`, `fail 0`; `grep -n -E '^\s*import |require\(|process\.|fetch\(' .github/factory/transitions.mjs` → no match. T9-AC-06 still holds.
- `awk 'length > 100'` over the five `.mjs` files of the change → no line. Formatted by hand after `.prettierrc`; Prettier is not installed.
- `./.github/factory/compile.sh` → `Compiled 1 workflow: 1 succeeded, 0 warnings` for compile and for validate. The sandbox denied a request to `api.github.com` during the compile; the lock file differs from the old one only where the source changed.
- The lock file:
  - Top-level group `factory-${{ github.event.issue.number || inputs.item_number }}` with `cancel-in-progress: false` and `queue: max`.
  - `activation` and `pre_activation` carry `!contains(github.event.issue.labels.*.name, 'factory-status:running')`.
  - `transition_start`: `needs: activation`. `agent`: `needs` `activation` and `transition_start`, `if: (needs.activation.outputs.daily_ai_credits_exceeded != 'true') && (needs.transition_start.outputs.kind == 'single-task')`. `transition_end`: `needs` `agent`, `detection`, `safe_outputs`, `transition_start`, `if: always() && needs.transition_start.result == 'success'`, `KIND` and `TASK` in `env`.
  - Write permissions: `issues` in `activation`, `transition_start` and `transition_end`; `contents`, `issues` and `pull-requests` in `safe_outputs` and `conclusion`, as before. Both transition jobs have `contents: read` and `pull-requests: read`.
  - No occurrence of `factory:in-progress`, `factory:awaiting-review`, `factory:blocked`, `label_start` or `label_finish`. `actions/checkout` is pinned to `3d3c42e5aac5ba805825da76410c181273ba90b1` in both jobs.
- The four reads against the fork, outside the sandbox with the user's `gh` login, through `createGitHubAccess(...).readFacts()`:
  - Issue 9 → `{"labels":["factory:awaiting-review"],"pullRequest":11,"planText":null,"commitSubjects":["Focus comment box on plain m key"]}`.
  - Issue 10 → `{"labels":["factory:blocked"],"pullRequest":null,"planText":null,"commitSubjects":[]}`. The branch `factory/fq-10` does not exist, so both API calls answered 404.
  - Inside the sandbox the same call fails: `gh` has no login there.
- `./.github/factory/live-check.sh owner/repo 1 review` → the usage line, exit 2. `bash -n` passes for `bootstrap.sh` and `live-check.sh`.

Temporary probes, all in the session's scratch directory and never in the repository:

- A copy of the workflow source with the planned jobs, compiled with `gh aw compile <file> --strict` before the briefing → `1 succeeded, 0 warnings`. It answered three questions: `queue: max` passes through at the top level, a status-only job may have a checkout step, and the outputs of the start job reach it through `env`.
- A stand-in executable for `gh` that logs its arguments and answers from environment variables, and a script that ran the entry point and `bootstrap.sh` against it:
  - `start`, label, labels `bug` and `factory-status:blocked`, no pull request → `issue edit 7 --repo owner/repo --add-label factory-status:running --remove-label factory-status:blocked`; outputs `kind=single-task`, `task=`, `pr_number=`.
  - `start`, label, `factory-status:review`, pull request 11, no plan → one `issue comment` with the text of the rejection, no `issue edit`; `kind=none`, `pr_number=11`.
  - `start`, label, `factory-status:running` → one `issue comment` "The factory ignored this command …"; `kind=none`.
  - `start`, dispatch, no status label → no write; `kind=none`.
  - `start` with a 401 for the plan → exit 1, no write. `start` with `ISSUE='7/../8'` → `Error: ISSUE is not a number`, exit 1, no call.
  - `end`, single-task, pull request 12, labels `factory-status:running` and `factory:implement` → `issue edit … --add-label factory-status:review --remove-label factory-status:running --remove-label factory:implement`, no comment.
  - `end`, single-task, no pull request → `issue edit … --add-label factory-status:blocked --remove-label factory-status:running`, then the comment that ends with `Run log: <url>`.
  - `end`, kind `none` → no write.
  - `bootstrap.sh`, with the old labels present and with them gone → the same six `label create … --force` calls, no `issue edit`, no `label delete`. Run again after the migration was removed.

`casefile check` → `no checks in docs/checks`, exit 0.

— session 2026-12-09

The lines below were added after the live checks, in the same session as the lines above. The checks ran on the fork against the commit `e53a074`, the head of `origin/master`; `bootstrap.sh` had run before. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. The decisions are the lines `facts:` and `decision:` of the job logs.

- **Bug issue, with a second command during the run.** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 15 again`.
  - Labels: none at 11:23:02; `factory:implement` applied at 11:23:04 and gone at 11:23:49; `factory-status:running` at 11:24:15; `factory:implement` applied again at 11:24:17; `factory-status:review` alone at 11:29:50.
  - Run 48290821483: all eight jobs succeeded. `transition_start`: facts `{"labels":[],"pullRequest":null,"plan":false,"commits":0}`, decision `{"action":"run","kind":"single-task"}`. `transition_end`: the labels `factory:implement` and `factory-status:running`, `"pullRequest":17`, decision `factory-status:review`.
  - Run 48291025368, the second label event: every job skipped.
  - Comments: 11:23:45 the start comment, 11:29:34 "Pull request created: #17", 11:30:05 gh-aw's "completed successfully"; none of `transition_end`.
  - Pull request 17: draft, open, `factory/fq-15` → `master`. Its body: one sentence, the link to issue 15, the verdict line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`, "Own decisions" with two entries, "Deliberately left out" with none; then gh-aw's "Fixes #15" and its footer, which names about 21 credits for the agent and about 1 for detection.
  - The timeline of issue 15 shows the label changes of `transition_start` and `activation` as one entry of `github-actions`: `factory-status:running` added, `factory:implement` removed (screenshot of the user).
- **Issue that cannot be made green.** `… live-check.sh … 16`.
  - Labels: none; `factory:implement` applied at 11:41:56 and gone at 11:42:35; `factory-status:running` at 11:43:01; `factory-status:blocked` at 11:48:30.
  - Run 48294028240: all eight jobs succeeded. `transition_start`: `single-task`. `transition_end`: the label `factory-status:running`, no pull request, decision `factory-status:blocked`.
  - Comments: 11:42:30 the start comment; 11:48:10 the agent, "Stopped without a change: the issue's requirements contradict each other, so no implementation can satisfy both."; 11:48:26 `transition_end`; 11:48:43 "completed successfully".
- **The command again on the blocked issue.** The same call.
  - Labels: `factory-status:blocked`; `factory:implement` applied at 11:52:01 and gone at 11:52:46; `factory-status:running` at 11:53:31, without `factory-status:blocked`; `factory-status:blocked` at 11:58:36.
  - Run 48295732076: all eight jobs succeeded. `transition_start`: the label `factory-status:blocked`, decision `single-task`. `transition_end`: `factory-status:blocked`.
  - The comment of `transition_end`, in full: "This run ended without a pull request, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry.", an empty line, "Run log: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48295732076".
- **The command on an issue whose pull request is open.** `… live-check.sh … 9`.
  - Labels: `factory:awaiting-review`; `factory:implement` applied at 12:01:35 and gone at 12:02:27; `factory:awaiting-review` at the end.
  - Run 48297339522: `pre_activation`, `activation`, `transition_start` and `transition_end` succeeded; `agent`, `detection`, `safe_outputs` and `conclusion` skipped. `transition_start`: facts `{"labels":["factory:awaiting-review"],"pullRequest":11,"plan":false,"commits":1}`, decision `reject`. `transition_end`: `{"status":null,"nextTaskRun":null,"comment":null}`.
  - Comments: 12:02:21 the start comment; 12:02:41 "The factory started no run: the open pull request of this issue has no plan, …". No end comment of gh-aw, because `conclusion` was skipped.
- The fork after the four checks, through `gh`:
  - Labels with the prefix `factory`: `factory:plan` 5319e7, `factory:implement` 1d76db, `factory-status:running` fbca04, `factory-status:your-turn` c5def5, `factory-status:blocked` d93f0b, `factory-status:review` 0e8a16, and the three of the first slice.
  - Open issues: 15 (`factory-status:review`), 16 (`factory-status:blocked`), 9 (`factory:awaiting-review`), 10 (`factory:blocked`). Open pull requests: 17 and 11, both drafts.
  - `master` is at `e53a074`.
- All four runs executed the scripts with the Node of `ubuntu-slim`; its version was not read.
- Inside the sandbox `live-check.sh` ends at its first request: `api.github.com` is denied there, and `gh` has no login.

Not tested: a cancelled run, a timeout and a failed agent under the new jobs; a command that passes the event filter and finds `factory-status:running` when its run starts; a dispatched run; a label event from a user without write access; the rendering of `labels.md` on GitHub.

### Acceptance Coverage

- **T10-AC-01** — partial: verified live. Issue 15, run 48290821483: one draft pull request, 17, from `factory/fq-15` with the five-part body, and the issue ended with `factory-status:review`. The label writes of both steps have tests with the ID in `transition-run.test.mjs`; the run as a whole has no automated test.
- **T10-AC-02** — partial: verified live. Issue 16 ended run 48294028240 with `factory-status:blocked` and a comment that links the run; the command again started run 48295732076. Tests with the ID for both steps.
- **T10-AC-03** — partial: verified live for a command applied during a run: run 48291025368 skipped every job, and the status stayed `factory-status:running` until the active run ended. The read at the start of a run is covered by the test with the ID only.
- **T10-AC-04** — partial: verified live. Issue 9, run 48297339522: no agent job, the comment of the rejection, the label unchanged. Test with the ID.
- **T10-AC-05** — partial: `factory:plan` and the four status labels exist on the fork with their fixed colors. Dropped by the user's decision: deleting the three old labels and relabeling open issues; the old labels are still there.
- **T10-AC-06** — partial: read from the lock file only. `transition_start` needs `activation`, which requires `activated == 'true'`; `transition_end` requires the success of `transition_start`. No second account, as for T5-AC-07.
- **XC-05** (contribution) — test with the ID: one call sets the status and removes every other one. Label writes exist in `transition-run.mjs` only, called by the two transition jobs. Live: at the five seconds between two polls no issue showed two status labels, the change from blocked to running included.
- **XC-06** (contribution) — two tests with the ID, and live for a successful and for a blocked run. Not covered: a cancellation, a timeout, a failed agent, a forced cancellation and a failing `transition_end`.
- **XC-07** (contribution) — the two new jobs have `contents: read`; `safe-outputs` is unchanged. Live: pull request 17 is a draft from `factory/fq-15`, and `master` of the fork is unchanged after the four runs.
- **XC-09** (contribution) — verified live for this task: pull request 17 has the five-part body with the verdict line of the gate.

### Open Issues

- The end step supplies no `taskRun`, dispatches nothing and does not post the comment of an end decision (→ Task 11)
- The end step supplies no `branchMoved`, which needs the head of the work branch at the start as an output of `transition_start` (→ Task 12)
- `labels.md` says that `factory:plan` starts nothing and that a task run ends as blocked; both sentences and the diagram change with the chain and the plan run (→ Task 11, Task 12)
- Promoted: a drawn SVG of the label flow in place of the Mermaid diagram (→ improvements register)
- Promoted: the three state labels of the first slice stay on the fork (→ improvements register)
- Promoted: gh-aw's footer in a pull request body says "Add label factory:implement to run again", and the factory rejects that command while the pull request is open (→ improvements register)

### Context for Next Task

The interface:

- `node .github/factory/transition-run.mjs start` reads `GITHUB_REPOSITORY`, `ISSUE`, `GITHUB_EVENT_NAME` and `COMMAND` and writes `kind`, `task` and `pr_number` to `GITHUB_OUTPUT`. `kind` is `plan`, `single-task`, `task` or `none`; `task` and `pr_number` are empty when there is none.
- `… end` reads `KIND`, `TASK` and `RUN_URL` in addition. `KIND` must be set; an unknown value ends as blocked.
- `startRun(facts, { trigger, command }, writer)` → `{ decision, outputs }`; `endRun(facts, { kind, task, runUrl }, writer)` → the end decision. `writer` has `changeLabels({ add, remove })` and `comment(body)`.
- `createGitHubAccess({ repo, issue, gh })` → `readFacts()` with `{ labels, pullRequest, planText, commitSubjects }`, plus the two writes. `gh` is a function from arguments to standard output and is replaced in the test.

What the chain has to add:

- `taskRun` as a number in the facts of the end, the dispatch for `nextTaskRun`, and the comment of an end decision. Today `endRun` ignores `nextTaskRun` and `comment`.
- A comment for `settle`, which the start step applies without one.
- The agent job is gated on `kind == 'single-task'`; a task run needs its own gate or job.

Gotchas:

- As soon as the prompt names an output of `transition_start`, the compiler makes `activation` wait for that job (Task 8). It then needs `needs: [pre_activation]` and `if: needs.pre_activation.outputs.activated == 'true'`, or a job with `issues: write` starts with the role check. It then also runs before gh-aw removes the command label and posts the start comment.
- The checkout has no `ref`: a dispatched run takes the scripts from the ref it was dispatched on. The chain has to dispatch on the default branch.
- The blocked comment says "Apply `factory:implement` to retry" for every kind of run; a plan run needs another text.
- State of the fork after the live checks: `master` at `e53a074`; the six labels of the bootstrap exist, next to the three of the first slice. Open are issue 15 (`factory-status:review`, draft pull request 17), issue 16 (`factory-status:blocked`), issue 9 (`factory:awaiting-review`, draft pull request 11) and issue 10 (`factory:blocked`).
- On another repository `bootstrap.sh` has to run before the first label is applied: a run fails when it adds a label the repository does not have.
- Measured: about six and a half minutes from the label to the end status of a run with an agent, a little over a minute for a rejected command; about 21 credits for the agent on the bug issue.
- A rejected or ignored run has no end comment of gh-aw, because `conclusion` is skipped with the agent; the comment of `transition_start` is the last word on the issue.
- `compile.sh` works inside the session sandbox although a request to `api.github.com` is denied. `live-check.sh` and every other `gh` call need a run outside it.

### Git State

`git diff --stat`:

```
 docs/improvements.md                               |   1 +
 .../task-10-workflow-on-transition-script.md       | 110 +++++++++++++--------
 2 files changed, 69 insertions(+), 42 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M docs/improvements.md
 M docs/work/master/task-log/task-10-workflow-on-transition-script.md
?? handoff.md
```

HEAD is `e53a074`, the commit of the code and of the first form of this log, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`. `handoff.md` is the leftover of the spec session and no part of this task.

### Sessions

- claude-code 3cab3bef-e9cb-44d2-875e-610a6e6ddcc1 (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/3cab3bef-e9cb-44d2-875e-610a6e6ddcc1.jsonl
