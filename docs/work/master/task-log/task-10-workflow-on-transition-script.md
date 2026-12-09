# Task 10 — Put the implement workflow on the transition script

### Task

Replaced the inline state handling of `factory-implement` by two jobs that call a new entry point around the decision of `transitions.mjs`, and moved workflow, bootstrap, documents and the live-check tool to the labels `factory-status:*`.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The live checks of instruction 8 have not run: they need this commit on `origin/master`, so every acceptance criterion is verified locally only. No independent review has been performed.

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
  - Instruction 8 → not run yet.
  - Key Locations: `transitions.test.mjs` is unchanged; the two new test files are not named.
  - Not in the plan: the filter on pull requests from forks, the check of `ISSUE`, the renamed and the added register entries.
- **Assumptions / choices:**
  - `gh issue edit` with `--add-label` and `--remove-label` in one call was not checked for being one mutation; Task 5 saw no issue with two state labels at a resolution of five seconds.
  - `gh` writes its 404 as `HTTP 404` on standard error. Seen with gh 2.106.0 for the plan of issue 9 and the comparison of issue 10.
  - The comparison `master...factory/fq-<issue>` lists at most 250 commits.
  - `ubuntu-slim` ships Node 24; the scripts were run with Node 20.20.2 and use nothing newer.
- **Scope notes:**
  - Read access to the fork from this session, outside the sandbox: the four reads of `github-access.mjs` for the issues 9 and 10. Nothing was written.
  - `docs/improvements.md`: two entries closed, two renamed, two added.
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

Not tested: any run on GitHub; the writes `gh issue edit` and `gh issue comment` against GitHub; Node 24; the rendering of `labels.md` on GitHub.

### Acceptance Coverage

Every line waits for the live checks of instruction 8.

- **T10-AC-01** — partial: the start step sets `factory-status:running` and hands on `single-task`, the end step sets `factory-status:review` with a pull request open (tests with the ID in `transition-run.test.mjs`). The run itself, the draft pull request and its body are not verified.
- **T10-AC-02** — partial: tests with the ID for the end without a pull request (label, comment with the run link) and for the start on a blocked issue. No live run.
- **T10-AC-03** — partial: the `if:` in the lock file, and the test with the ID for the read at the start of a run. No live run.
- **T10-AC-04** — partial: test with the ID, and the stand-in run with the real `gh` arguments; the facts of issue 9 read from the fork give exactly this case. No live run.
- **T10-AC-05** — partial: `bootstrap.sh` creates `factory:plan` and the four status labels, shown against the stand-in. Dropped by the user's decision: deleting the three old labels and relabeling open issues.
- **T10-AC-06** — partial: read from the lock file only. `transition_start` needs `activation`, which requires `activated == 'true'`; `transition_end` requires the success of `transition_start`. No second account, as for T5-AC-07.
- **XC-05** (contribution) — test with the ID: one call sets the status and removes every other one. Label writes exist in `transition-run.mjs` only, called by the two transition jobs.
- **XC-06** (contribution) — two tests with the ID: no kind of run leaves `factory-status:running` at the end. Not covered, as in the first slice: a forced cancellation and a failing `transition_end`.
- **XC-07** (contribution) — the two new jobs have `contents: read`; `safe-outputs` is unchanged.
- **XC-09** (contribution) — not verified before the live check of T10-AC-01.

### Open Issues

- The live checks of instruction 8 have not run: bug issue, issue that cannot be made green and its retry, a second command during a run, the command on an issue with an open pull request (→ Task 10, after the push)
- The end step supplies no `taskRun`, dispatches nothing and does not post the comment of an end decision (→ Task 11)
- The end step supplies no `branchMoved`, which needs the head of the work branch at the start as an output of `transition_start` (→ Task 12)
- `labels.md` says that `factory:plan` starts nothing and that a task run ends as blocked; both sentences and the diagram change with the chain and the plan run (→ Task 11, Task 12)
- Promoted: a drawn SVG of the label flow in place of the Mermaid diagram (→ improvements register)
- Promoted: the three state labels of the first slice stay on the fork (→ improvements register)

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
- `gh issue edit` and `gh issue comment` have run against the stand-in only.
- The fork still has the labels `factory:in-progress`, `factory:awaiting-review` and `factory:blocked`; the issues 9 and 10 carry one each and no status label. `bootstrap.sh` has to run on the fork before the first label is applied: a run fails when it adds a label the repository does not have.
- `compile.sh` works inside the session sandbox although a request to `api.github.com` is denied.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |  10 +-
 .github/factory/bootstrap.sh                 |  10 +-
 .github/factory/labels.md                    |  69 ++++++----
 .github/factory/live-check.sh                |  19 +--
 .github/factory/transitions.mjs              |  10 +-
 .github/workflows/factory-implement.lock.yml | 181 +++++++++++++--------------
 .github/workflows/factory-implement.md       |  96 +++++++-------
 docs/improvements.md                         |  10 +-
 8 files changed, 211 insertions(+), 194 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M .github/factory/README.md
 M .github/factory/bootstrap.sh
 M .github/factory/labels.md
 M .github/factory/live-check.sh
 M .github/factory/transitions.mjs
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/improvements.md
?? .github/factory/github-access.mjs
?? .github/factory/github-access.test.mjs
?? .github/factory/transition-run.mjs
?? .github/factory/transition-run.test.mjs
?? docs/work/master/task-log/task-10-workflow-on-transition-script.md
?? handoff.md
```

HEAD is `59240b2`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`. `handoff.md` is the leftover of the spec session and no part of this task.

### Sessions

- claude-code 3cab3bef-e9cb-44d2-875e-610a6e6ddcc1 (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/3cab3bef-e9cb-44d2-875e-610a6e6ddcc1.jsonl
