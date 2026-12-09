# Task 12.1 — Add the plan run with a stub planner

### Task

Built the plan stage without the casefile kit: `factory:plan` has its workflow `factory-plan` with a stub planner, and the end job decides a plan run by the head of the work branch and comments the task list. The session also cut the former Task 12 of the plan into Tasks 12.1 and 12.2.

### Status

DONE

The implementation is complete in the working tree and compiles with gh-aw v1.2.2 without warnings. The live checks of instruction 5 have not run: they need the code on `origin/master` and the user's go-ahead, so they follow the commit and the push, as in Tasks 5, 10 and 11. No run of `factory-plan` has been seen on GitHub. No independent review has been performed.

### Runtime model

One `factory:plan` on an issue. The state of a plan run lives in two places: the head of the work branch `factory/fq-<issue>`, which the start job hands to the end job, and `factory-status:running` while the run is active.

```mermaid
sequenceDiagram
  participant U as Maintainer
  participant G as GitHub
  participant R as Run of factory-plan, event issues
  U->>G: label factory:plan
  G->>R: pre_activation checks the role of the person who set the label
  R->>G: activation removes the command label
  R->>G: transition_start reads labels, pull request, plan and commits
  Note over R: kind plan, plan_run first or later, pr_number, head
  R->>G: factory-status:running and the comment "Started a plan run."
  alt plan_run first, the issue has no pull request
    R->>R: agent, the stub: create factory/fq-N, commit plan.md with two tasks, create_pull_request
    R->>G: safe_outputs opens the draft pull request
  else plan_run later, the pull request holds a plan with an open task
    R->>R: agent, the stub: switch to factory/fq-N, append one task, commit, push_to_pull_request_branch
    R->>G: safe_outputs replays the commit onto the work branch
  end
  R->>G: transition_end reads the work branch again, not the agent
  alt the plan is there, the pull request is open, the head is another commit than at the start
    R->>G: factory-status:your-turn and a comment with the task list, the plan link and the pull request
  else anything else
    R->>G: factory-status:blocked and a comment with the run link, retry with factory:plan
  end
  U->>G: label factory:implement, the approval of the plan, starts the chain of Task 11
```

A command that starts no plan run ends in `transition_start`: rejected with a comment when the pull request has no plan or no open task, ignored with a comment while the issue carries `factory-status:running`. A run of `factory-plan` that no label started skips `transition_start`, and with it the agent and `transition_end`.

### Files Modified

- `.github/workflows/factory-plan.md` (new) — the workflow of `factory:plan`: trigger, limits, the start and the end job on the transition script, `create-pull-request` and `push-to-pull-request-branch`, and a prompt that holds the stub planner for a first and for a later plan
- `.github/workflows/factory-plan.lock.yml` (new) — compiled
- `.github/factory/run-comments.mjs` (new) — the wording of the comments of a run, moved out of `transition-run.mjs`, with the comment of a plan run: the task list, the links, the blocked text that names `factory:plan`
- `.github/factory/transition-run.mjs` (modified) — the start step hands `plan_run` and `head` to the later jobs; the end step supplies `branchMoved` from `HEAD_BEFORE`, reads the usage of a plan run and builds the context of a chain for a task run only
- `.github/factory/transition-run.test.mjs` (modified) — 46 tests, 11 of them new for the start and the end of a plan run; four existing ones expect the two new outputs
- `.github/factory/github-access.mjs` (modified) — `planUrl`, the web address of the plan on the work branch; the path of the plan is one constant
- `.github/factory/github-access.test.mjs` (modified) — one test for `planUrl`, 8 tests
- `.github/factory/live-check.sh` (modified) — the command, `plan` or `implement`, is a third argument and decides the label and the watched workflow
- `.github/factory/fixture.sh` (modified) — the hint for the next call names the command
- `.github/factory/labels.md` (modified) — a section on the plan run, the diagram, the retry and the usage sentences, the live-check section
- `.github/factory/README.md` (modified) — a section on planning an issue, the retry sentence, the table of parts
- `docs/work/master/plan.md` (modified) — Task 12 cut into Tasks 12.1 and 12.2, the dependency of Task 13, the `Touches` of XC-05 to XC-08
- `docs/work/master/task-log/task-12.1-plan-run-stub-planner.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of the former Task 12; by search the lines that name Task 12 and the lines of XC-05 to XC-09
- `docs/work/master/task-log/task-11-chain-task-runs.md` in full; the hits of a search for the plan run, the kit and the daily limit in `task-8`, `task-9`, `task-10`, `chore-probe-chain-and-subagent` and `docs-second-slice-spec-and-plan`
- `.github/factory/transitions.mjs`, `.github/workflows/factory-implement.md`, `.github/factory/compile.sh`, `.prettierrc`
- The kit, local clone `~/projects/skill-kit-agentic-workflow`: `install.sh`, the command table and `cmd_skills` of the CLI file `casefile`, the workflow and the approval steps of `skills/plan/SKILL.md`, and by search the waits, the calls of `casefile session` and `casefile archive` and the uses of `$ARGUMENTS` in the skills `plan`, `start-task`, `wrap-up` and `commit`
- gh-aw at the tag `v1.2.2`, read from `raw.githubusercontent.com` into the session's temporary directory: `actions/setup/js/runtime_import.cjs` (`processExpressions`) and `markdown_metadata.cjs` (`transformMarkdownContent`)

### Key Decisions

Decided by the user in the briefing:

- **Task 12 is cut into 12.1 and 12.2, along the dependency on the kit.** Its start condition did not hold: the kit has no mode for unattended runs, neither on `origin/main` nor in the local clone. The task as written also touched about 19 files. 12.1 builds what needs nothing from the kit, with a stub planner, as Task 11 built the chain with a stub agent; 12.2 brings the skills and the CLI in and replaces the stub. Rejected: wait for the kit, which would have stopped the work in this repository.
- **The plan is amended before code is written,** and the user saw a summary of the change first.
- **A task title appears in the comment as a code span.** Task 11 kept titles out of comments, because a title is text of the work branch and the comment is posted with the token of the job. The former Task 12 asked for number and title; as a code span a title mentions nobody and forms no link.

Made while writing the amendment:

- **New criteria IDs per task, `T12.1-AC-NN` and `T12.2-AC-NN`,** and each criterion that takes over one of the former task names that ID.
- **No `max-daily-ai-credits`.** Task 8 found that gh-aw never evaluates it for a run started by a label command or by a dispatch, and Task 10 left it out of `factory-implement`.
- **Four criteria the former task did not have:** a title as literal text (T12.1-AC-05), the chain after a plan run (T12.1-AC-06), a run without a label event (T12.1-AC-07), and for 12.2 the commit that stays inside `docs/work/fq-<issue>/` (T12.2-AC-05).
- **The stub writes two tasks and appends one per later run.** A later plan run then moves the branch, and the chain of the live check stays short.
- **Task 13 depends on Task 12.2,** and the `Touches` of XC-05 to XC-08 name the two new tasks. The sentence "nothing creates a plan before Task 12" in the block of the finished Task 10 stays as written.

Made while building:

- **`plan_run` is an output of its own, `first` or `later`.** The decision knows one kind, `plan`; which hand-over a run uses follows from the pull request. The prompt takes outputs by value only, so it holds both procedures and a line that names the one that applies, as the prompt of `factory-implement` does with the kind. Rejected: let the model read an empty pull request number as "first".
- **`branchMoved` compares two heads.** The start step writes the newest commit of the comparison with the default branch as `head`; the workflow hands it to the end job as `HEAD_BEFORE`; the end step compares it with the head it reads. A branch without a commit of its own has the head "empty", before and after.
- **`transition_start` of `factory-plan` runs for a label event only.** `label_command` generates a dispatch trigger as well. For a dispatched run the script decides the next task run of a chain: on an issue with an active chain it would post "Started task N", no agent would work, and the end step would set `factory-status:blocked` and end that chain. With the `if` the job is skipped, and the agent and `transition_end` with it. Rejected: tell the script which workflow it serves.
- **The wording of comments moved to `run-comments.mjs`.** `transition-run.mjs` had 394 lines and two reasons to change: how a run proceeds and what the factory says. The comment of a plan run would have added about 45 lines of wording. After the move the entry point has 352 lines and the wording 128. The tests reach the wording through `startRun` and `endRun` and did not move.
- **`planUrl` lives in `github-access.mjs`.** The work branch and the path of the plan are known there; the entry point adds the address of GitHub from `GITHUB_SERVER_URL`.
- **The context of a chain is built for a task run only.** A plan run continues no chain, so its end job needs neither `COMMAND` nor `AW_CONTEXT`. For a single-task run nothing changes but a log line that no longer appears when the context cannot be built.
- **The usage of a plan run is read like the one of a task run.** A later plan run pushes, so gh-aw's comment stands on the pull request. A first plan run finds none there: gh-aw's comment after a new pull request stands on the issue.
- **The task list is bounded: fifty tasks, 120 characters per title.** A comment holds 65,536 characters, and the plan is text an agent wrote. A backtick in a title becomes an apostrophe, so no title ends its span.
- **A plan without a task heading ends as `factory-status:your-turn`,** as Task 9 decided; its comment says that `factory:implement` starts nothing.
- **The stub lives in the prompt and reads no issue text.** The workflow lists no skill and has no `pre-agent-steps`; the prompt does not include the sanitized text of the issue. Task 12.2 adds all three.
- **The content of the plan stands in fenced blocks of their own sections,** at the left margin, so the model copies no indentation of a list.
- **`transition_end` of `factory-plan` has no `actions: write`:** a plan run dispatches nothing.
- **`live-check.sh` takes the command as a required third argument.** The scripts are a template, so the old call without it is not kept.
- **No committed test for `live-check.sh` and `fixture.sh`,** as decided in Tasks 3, 5, 10 and 11.
- **The live checks follow the commit and the push,** as in Tasks 5, 10 and 11.

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an issue without a pull request, or with a plan that has an open task, starts an agent; on a plan without an open task or a pull request without a plan it is rejected with a comment and starts none.
  - A plan run ends as `factory-status:your-turn` only when the plan is on the branch of an open pull request and the head of that branch is another commit than at the start; every other end is `factory-status:blocked` with a comment that names `factory:plan` as the retry.
  - The comment after a plan run lists the tasks with their titles as literal text and links the plan and the pull request.
- **Plan deviations:**
  - The former Task 12 → cut into Tasks 12.1 and 12.2 before any code → its start condition did not hold and it touched about 19 files; user.
  - Key Locations of 12.1 → also `github-access.mjs` with its test, `fixture.sh` and the new `run-comments.mjs` → the path of the plan is owned by the access layer, the script prints a call of `live-check.sh`, and the block left the move of the wording to this task.
  - Instruction 3, "lists the tasks by number and title" → at most fifty tasks, a title cut after 120 characters → the limit of a comment.
  - Instruction 5, the live checks → not run yet → they need the commit on `origin/master`.
  - Not in the plan: the context of a chain is built for a task run only; the outputs `plan_run` and `head`.
- **Assumptions / choices:**
  - gh-aw fills expressions in inside the fenced blocks of the prompt. `processExpressionText` of `v1.2.2` replaces by a pattern over the whole text and knows no code fence; no run has shown it. If it does not hold, the stub writes a plan with a literal expression, and the task runs would name a wrong file.
  - The concurrency group `factory-<issue>` holds across the two workflows, because a group is a name of the repository. Not seen on GitHub.
  - A dispatched run of `factory-plan` does nothing: read from the conditions of `transition_start`, `agent` and `transition_end` in the lock file. What gh-aw's `conclusion` job does in such a run is not known.
  - The model copies the plan as given and appends a task with the next number. A wrong copy shows in the task list of the comment.
  - The newest commit of the comparison is the head of the work branch; the comparison lists at most 250 commits.
- **Scope notes:**
  - `transition-run.mjs` is shared with `factory-implement`: its end step no longer builds the context of a chain for a single-task run. The lock file of `factory-implement` is unchanged.
  - `live-check.sh` has a new required argument; every documented call changed.
  - `docs/work/master/plan.md` changed outside the block of this task: Task 12.2, the dependency of Task 13, four `Touches` lines.
- **Read next:**
  - `.github/workflows/factory-plan.md`, the `if` of `transition_start` and the prompt — whether a later plan can be read as a first one, and what a run without a label does.
  - `.github/factory/run-comments.mjs`, `planReadyText` and `titleSpan` — what passes from the plan into a comment of the factory.
  - `.github/factory/transition-run.mjs`, `endRun` and `headOf` — when a branch counts as moved.

### Test Evidence

All on the final code, Node 20.20.2, gh-aw v1.2.2, inside the session sandbox, which has no `gh` login.

- `node --test .github/factory/*.test.mjs` → `tests 123`, `suites 20`, `pass 123`, `fail 0`: 47 in `transitions.test.mjs`, 46 in `transition-run.test.mjs`, 8 in `github-access.test.mjs`, 22 in `gates.test.mjs`. Before the task: 111.
- `grep -n -E '^\s*import |require\(|process\.|fetch\(' .github/factory/transitions.mjs` → no match; the file is unchanged. T9-AC-06 still holds.
- `awk 'length > 100'` over the five changed or new `.mjs` files → no line. Formatted by hand after `.prettierrc`; Prettier is not installed in the working copy.
- `bash -n` passes for `live-check.sh` and `fixture.sh`. Six wrong calls of `live-check.sh` → exit 2 each: without the command, with a scenario in its place, with an unknown scenario, with zero runs, with an issue that is no number, with a sixth argument.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. `factory-implement.lock.yml` is unchanged.
- The lock file `factory-plan.lock.yml`, 2599 lines:
  - `name: "Factory plan"`; top-level group `factory-${{ github.event.issue.number || inputs.item_number }}` with `cancel-in-progress: false` and `queue: max`.
  - `transition_start`: `needs: activation`, `if: github.event_name == 'issues'`, the outputs `head`, `kind`, `plan_run` and `pr_number`.
  - `agent`: `needs` `activation` and `transition_start`, `if` with `needs.transition_start.outputs.kind == 'plan'` next to the daily-limit condition.
  - `transition_end`: `needs` `activation`, `agent`, `detection`, `safe_outputs`, `transition_start`; `if: always() && needs.activation.result == 'success' && needs.transition_start.result == 'success'`; `HEAD_BEFORE` and `KIND` in `env`.
  - Write permissions: `issues` in `activation`, `transition_start` and `transition_end`; `contents`, `issues` and `pull-requests` in `safe_outputs` and `conclusion`. No job has `actions: write`.
  - The agent job has the step `Resolve deferred prompt expressions` with `needs.transition_start.outputs.pr_number` and `plan_run`.
  - The prompt is not in the lock file: it names the workflow source as `author_file` and maps the expressions `github.event.issue.number` and `github.repository` to variables.
  - `create_pull_request` with `allowed_branches: ["factory/fq-*"]`, `base_branch: master`, `draft: true`, `fallback_as_issue: false`, `max: 1`, `preserve_branch_name: true`. The fetch step in `agent` and in `safe_outputs`: `+refs/heads/factory/fq-*:refs/remotes/origin/factory/fq-*`. Every `uses:` is pinned to a commit SHA.
- `casefile check` → `no checks in docs/checks`, exit 0.

The kit, checked before the briefing:

- `git ls-remote https://github.com/lutzleonhardt/casefile.git`, with the credential helper switched off → `refs/heads/main` at `a3f452f`, `refs/tags/v0.1.0` at `3faace2`. The local clone is at `bb52e35`, four commits ahead.
- The file `casefile` at `a3f452f` from `raw.githubusercontent.com` → HTTP 200, 29,473 bytes; its imports are `argparse`, `re`, `shutil`, `subprocess`, `sys` and `pathlib`.
- A search for an unattended mode in the four skills, the README, the migration notes and the CLI of the local clone → no match; no stash and no second worktree. The installed skills equal those of the clone.

Temporary probe, in the session's scratch directory and never in the repository; its files are deleted:

- A stand-in executable for `gh` that logs its arguments and answers from the environment, and a script that ran `node .github/factory/transition-run.mjs` against it as a run named "Factory plan #3":
  - `start`, `factory:plan`, no pull request → `issue edit … --add-label factory-status:running`, the comment "Started a plan run." with the run link; outputs `kind=plan`, `pr_number=` (empty), `plan_run=first`, `head=` (empty).
  - `start`, `factory:plan`, pull request 14 with a plan and an open task, `factory-status:your-turn` → `--add-label factory-status:running --remove-label factory-status:your-turn`; outputs `kind=plan`, `pr_number=14`, `plan_run=later`, `head=aaa1111`.
  - `end`, `KIND=plan`, empty `HEAD_BEFORE`, one commit → the read of the comments of pull request 14, then `--add-label factory-status:your-turn --remove-label factory-status:running` and the comment "The plan of this issue has 2 tasks:" with the two titles as code spans, one of them "Ask @octocat", the link to `…/blob/factory/fq-7/docs/work/fq-7/plan.md`, "pull request #14" and the run link.
  - `end`, `HEAD_BEFORE=aaa1111` with the same head → `--add-label factory-status:blocked` and "This run ended without a new commit that holds the plan on the branch of an open pull request … Apply `factory:plan` to retry."
  - `end`, `HEAD_BEFORE=aaa1111` with a second commit and a comment of gh-aw for the run → `factory-status:your-turn`, and the comment ends with `Usage: copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K` above the `Run:` line.
  - Exit 0 in all five.

Not tested: every run on GitHub. In particular the two hand-overs of the stub, the expressions inside the fenced blocks of the prompt, a run of `factory-plan` behind a run of `factory-implement` in the same group, a dispatched run of `factory-plan`, the rendering of a title as a code span and of `labels.md`.

### Acceptance Coverage

- **T12.1-AC-01** — partial: tests with the ID in `transition-run.test.mjs` (start as a first plan, end as `factory-status:your-turn` with the full comment) and in `github-access.test.mjs` (the address of the plan); the probe. The draft pull request and the run on GitHub wait for the live checks.
- **T12.1-AC-02** — partial: tests with the ID (start as a later plan with the head handed on, end with a new commit and the usage line); the probe. One more commit on the same pull request waits for the live checks.
- **T12.1-AC-03** — partial: test with the ID over four ends (the head unchanged, no plan, no pull request, no branch); the probe. A cancelled plan run waits for the live checks.
- **T12.1-AC-04** — partial: test with the ID (rejected, kind `none`, the comment names what can be done). That the agent job then does not run is read from its `if` in the lock file; live check pending.
- **T12.1-AC-05** — passed: test with the ID: a mention, a link, markup and backticks in titles stay inside one code span each. How GitHub renders the span was not seen.
- **T12.1-AC-06** — partial: the start of a task run on an issue with `factory-status:your-turn` is the test "a task run hands the number of its task and of the pull request to the later jobs" of Task 11. The chain on a plan the stub wrote waits for the live checks.
- **T12.1-AC-07** — partial: read from the lock file: `transition_start` has `if: github.event_name == 'issues'`, the agent needs it, and `transition_end` requires its success. No such run was started.
- **XC-05** (contribution) — the start and the end job of `factory-plan` are its only writers of status labels; the agent job has read permissions. The test of Task 10 with the ID still passes, and the start of a later plan run removes `factory-status:your-turn` in the call that sets `factory-status:running`.
- **XC-06** (contribution) — the test with the ID covers the kind `plan` with and without a pull request; every end of a plan run that is not `factory-status:your-turn` is `factory-status:blocked`. Live: pending.
- **XC-07** (contribution) — read from the lock file: the pull request is a draft, its branch is limited to `factory/fq-*`, the push requires the title prefix and opens no pull request instead, and nothing merges, approves or marks as ready.
- **XC-08** (contribution) — the workflow, the prompt and the scripts of both jobs come from the default branch; the work branch is fetched as data, and the stub loads no skill.

### Open Issues

- The live checks of instruction 5 have not run: `factory:plan`, again, once more with a cancellation, `factory:implement` to the end of the chain, `factory:plan` on the finished plan (→ this task, after commit and push)
- A dispatched run of `factory-plan` was never started; `gh workflow run factory-plan.lock.yml` with an issue number costs no AI credits and would show T12.1-AC-07 (→ this task, with the live checks)
- The stub planner and its note in `README.md` and `labels.md` go, and the text of the stub plan, which `fixture.sh` holds a second time, goes with it (→ Task 12.2)
- The kit's mode for unattended runs has to be built in the kit's repository; the block of Task 12.2 lists what it has to deliver and where the kit stands (→ Task 12.2)

### Context for Next Task

The interface:

- `node .github/factory/transition-run.mjs start` writes five outputs: `kind`, `task`, `pr_number`, `plan_run` (`first`, `later` or empty) and `head` (a commit SHA or empty).
- `node .github/factory/transition-run.mjs end` reads `HEAD_BEFORE` and `GITHUB_SERVER_URL` in addition to Task 11. It builds the context of a chain for the kind `task` only.
- `endRun(facts, { kind, task, headBefore, runLink, planLink, usage, context }, writer)`; `planLink` is the Markdown link to the plan.
- `run-comments.mjs` exports `startedComment(decision, runLink)`, `endComment(decision, run, facts)`, `IGNORED_COMMENT` and `DISPATCH_FAILED_COMMENT`.
- `createGitHubAccess(...).planUrl(serverUrl)` → the address of `docs/work/fq-<issue>/plan.md` on the work branch.
- `live-check.sh <owner/repo> <issue|new> <plan|implement> [plain|again|cancel] [runs]`.
- The prompt of `factory-plan` names `needs.transition_start.outputs.plan_run` and `pr_number`; the agent job runs for the kind `plan`.

For Task 12.2:

- The workflow has no `skills:`, no `pre-agent-steps` and no issue text in its prompt; all three come with the real planner. The section "In both kinds of run" of the prompt forbids loading a skill.
- The prompt reaches the run as `author_file`: the lock file names the workflow source and the expressions of the prompt, not its text.
- The kit on 2026-12-09: `origin/main` at `a3f452f`, the tag `v0.1.0`, the local clone four unpushed commits ahead; the repository and the CLI file at a commit are readable without credentials from a workstation.

Gotchas:

- The end comment of a plan run lists every task of the plan and does not say which ones are done.
- A first plan run on a work branch that was left without a pull request counts as moved by its new commit, because `recreate-ref` replaces the branch.
- The live checks cost about 17 AI credits per run that reaches the agent (Task 11): two plan runs, one cancelled one and a chain of three tasks.
- State of the fork: unchanged by this session; nothing was pushed and no run was started.

### Git State

`git diff --stat`:

```
 .github/factory/README.md               |  30 ++++--
 .github/factory/fixture.sh              |   3 +-
 .github/factory/github-access.mjs       |  14 ++-
 .github/factory/github-access.test.mjs  |  11 ++
 .github/factory/labels.md               |  45 +++++---
 .github/factory/live-check.sh           |  51 +++++----
 .github/factory/transition-run.mjs      | 134 ++++++++----------------
 .github/factory/transition-run.test.mjs | 180 +++++++++++++++++++++++++++++++-
 docs/work/master/plan.md                | 126 ++++++++++++++++------
 9 files changed, 420 insertions(+), 174 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M .github/factory/README.md
 M .github/factory/fixture.sh
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/labels.md
 M .github/factory/live-check.sh
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M docs/work/master/plan.md
?? .github/factory/run-comments.mjs
?? .github/workflows/factory-plan.lock.yml
?? .github/workflows/factory-plan.md
?? docs/work/master/task-log/task-12.1-plan-run-stub-planner.md
```

HEAD is `0c7ef4b`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 27f3189e-0af7-4882-b2f2-e758f5dd558e (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/27f3189e-0af7-4882-b2f2-e758f5dd558e.jsonl
