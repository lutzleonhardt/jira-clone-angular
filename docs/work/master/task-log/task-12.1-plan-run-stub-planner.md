# Task 12.1 — Add the plan run with a stub planner

### Task

Built the plan stage without the casefile kit: `factory:plan` has its workflow `factory-plan` with a stub planner, and the end job decides a plan run by the head of the work branch and comments the task list. The session also cut the former Task 12 of the plan into Tasks 12.1 and 12.2.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The code landed as `59a83cf` and was pushed by the user. The live checks of instruction 5 ran on GitHub on 2026-12-09, on issue 26 of the fork, and ended as expected: a first plan, a later plan, a cancelled plan run, the chain of task runs on the plan, and the command on the finished plan. A sixth check, a dispatched run of `factory-plan`, showed that a run without a label does nothing. No independent review has been performed.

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
- `docs/improvements.md` (modified) — one entry added: the spec of the later spec stage as a file on the work branch
- `docs/work/master/task-log/task-12.1-plan-run-stub-planner.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of the former Task 12; by search the lines that name Task 12 and the lines of XC-05 to XC-09
- `docs/work/master/task-log/task-11-chain-task-runs.md` in full; the hits of a search for the plan run, the kit and the daily limit in `task-8`, `task-9`, `task-10`, `chore-probe-chain-and-subagent` and `docs-second-slice-spec-and-plan`
- `.github/factory/transitions.mjs`, `.github/workflows/factory-implement.md`, `.github/factory/compile.sh`, `.prettierrc`
- The kit, local clone `~/projects/skill-kit-agentic-workflow`: `install.sh`, the command table and `cmd_skills` of the CLI file `casefile`, the workflow and the approval steps of `skills/plan/SKILL.md`, and by search the waits, the calls of `casefile session` and `casefile archive` and the uses of `$ARGUMENTS` in the skills `plan`, `start-task`, `wrap-up` and `commit`
- `docs/specs/playground-second-slice.md` and the design document `~/projects/software-factory/design/target-design-and-roadmap.md` — by search the lines on comments, the handoff comment and the spec stage, for the user's question after the live checks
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

— session 2026-12-09

The lines below were added after the live checks, in the same session as the lines above.

- **A dispatched run of `factory-plan` was started as a sixth check.** Instruction 5 does not name it. It costs no AI credits, because no agent runs, and it is the only way to see T12.1-AC-07 on GitHub.
- **The record of the live checks is a commit of its own,** as in Tasks 10 and 11: the code had to be on `origin/master` before the first run.
- **Issue 26 and its pull request 27 stay open on the fork** until the user decides; closing them is a change on GitHub.

After the live checks the user asked what a plan run and a task run read, with the example of a comment that asks for another order of the tasks:

- **No run reads comments in this slice, and Task 12.2 stays as planned.** A plan run of Task 12.2 takes title and text of the issue, a task run the block of its task. The target design has every run read the comments written since the factory's last comment; the spec of the second slice left that out on 2026-12-08, because the filter by author is untested and a comment of anyone would otherwise be carried out. Recommended in the session and not objected to: probe the author filter first, then add a task of its own for a plan run that reads comments. No task was added.
- **The spec of the later spec stage is to be a file on the work branch, not a comment updated in place.** Decided by the user and recorded in the improvements register. The user's example: a comment with the spec, a second comment that asks for a change, the command again; the updated spec would then stand above the comment it answers. It changes the target design of the spec stage and nothing in Tasks 12.2 to 14.
- **Issue 26 and pull request 27 are closed, and the branch `factory/fq-26` is deleted,** on the user's word after the record of the live checks. This supersedes the line above that keeps them open.

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an issue without a pull request, or with a plan that has an open task, starts an agent; on a plan without an open task or a pull request without a plan it is rejected with a comment and starts none.
  - A plan run ends as `factory-status:your-turn` only when the plan is on the branch of an open pull request and the head of that branch is another commit than at the start; every other end is `factory-status:blocked` with a comment that names `factory:plan` as the retry.
  - The comment after a plan run lists the tasks with their titles as literal text and links the plan and the pull request.
- **Plan deviations:**
  - The former Task 12 → cut into Tasks 12.1 and 12.2 before any code → its start condition did not hold and it touched about 19 files; user.
  - Key Locations of 12.1 → also `github-access.mjs` with its test, `fixture.sh` and the new `run-comments.mjs` → the path of the plan is owned by the access layer, the script prints a call of `live-check.sh`, and the block left the move of the wording to this task.
  - Instruction 3, "lists the tasks by number and title" → at most fifty tasks, a title cut after 120 characters → the limit of a comment.
  - Instruction 5, the live checks → run as written, and a dispatched run of `factory-plan` in addition → T12.1-AC-07 could not be seen otherwise.
  - Not in the plan: the context of a chain is built for a task run only; the outputs `plan_run` and `head`.
- **Assumptions / choices:**
  - gh-aw fills expressions in inside the fenced blocks of the prompt. Confirmed live: the plan of issue 26 names `#26` and `docs/work/fq-26/notes.txt`.
  - The concurrency group `factory-<issue>` holds across the two workflows, because a group is a name of the repository. Not seen on GitHub: no check started a run of one workflow while a run of the other was active.
  - The model copies the plan as given and appends a task with the next number. It did in the two plan runs that reached the agent; a wrong copy would show in the task list of the comment.
  - The newest commit of the comparison is the head of the work branch; the comparison lists at most 250 commits.
- **Scope notes:**
  - `transition-run.mjs` is shared with `factory-implement`: its end step no longer builds the context of a chain for a single-task run. The lock file of `factory-implement` is unchanged.
  - `live-check.sh` has a new required argument; every documented call changed.
  - `docs/work/master/plan.md` changed outside the block of this task: Task 12.2, the dependency of Task 13, four `Touches` lines.
  - `docs/improvements.md`: one entry added, by the user's decision on the spec stage.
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

— session 2026-12-09

The lines below were added after the live checks, in the same session as the lines above. The paragraph "Not tested" above is overtaken by them.

The live checks, on the fork against `59a83cf`, the head of `origin/master`, outside the session sandbox, which has no `gh` login. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Every call of `live-check.sh` ended with exit 0.

- **A first plan.** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular new plan` → issue 26.
  - Labels: none; `factory:plan` applied at 18:11:48 and gone at 18:12:29; `factory-status:running` at 18:12:49; `factory-status:your-turn` at 18:17:48.
  - Run 48370862891 (event `issues`, "Factory plan #1"): all eight jobs succeeded; seen completed at 18:21:00. `transition_start`: no pull request, no plan, no commit, decision `{"action":"run","kind":"plan"}`. The step `Resolve deferred prompt expressions` of the agent job has the values `first` and an empty pull request number and prints `[substitutePlaceholders] 2 substitution(s)`. `transition_end`: pull request 27, a plan, one commit, decision `factory-status:your-turn`.
  - Pull request 27: draft, open, `factory/fq-26` → `master`, title `[factory] Plan of issue 26`, body "Holds the plan of issue #26.", gh-aw's "Fixes #26" and its footer. One commit, `5e7ef7c` "docs: add the plan of issue 26", one file, `docs/work/fq-26/plan.md`.
  - The plan on the work branch equals the block of the prompt, with the expressions filled in: "# Plan: stand-in for issue #26" and `docs/work/fq-26/notes.txt` in both tasks.
  - Comments on issue 26: 18:12:51 "Started a plan run." with `Run: [Factory plan #1](…)`; 18:16:53 gh-aw's "Pull request created: #27" with the footer `copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K`; 18:17:51 "The plan of this issue has 2 tasks:", the two titles as code spans, "Read [the plan](…/blob/factory/fq-26/docs/work/fq-26/plan.md) in pull request #27. Apply `factory:implement` to approve the plan and start its open tasks." and the run link, without a usage line.
- **A later plan.** `live-check.sh … 26 plan`.
  - Labels: `factory-status:your-turn`; `factory:plan` applied at 18:21:22 and gone at 18:22:09; `factory-status:running` at 18:22:28; `factory-status:your-turn` at 18:26:45.
  - Run 48372806708 (event `issues`): all eight jobs succeeded. `transition_start`: `factory-status:your-turn`, pull request 27, one commit, decision plan. The deferred values are `later` and `27`. `transition_end`: two commits, decision `factory-status:your-turn`.
  - Pull request 27 is still the only pull request of the branch, a draft. Its second commit `79d2d79` "docs: add task 3 to the plan of issue 26" changes `plan.md` by four added lines and no removed one: the block of Task 3 behind the unchanged Tasks 1 and 2.
  - gh-aw's "Commit pushed: `79d2d79`" on pull request 27 at 18:26:27. The end comment on the issue at 18:26:47 lists three tasks and ends with `Usage: copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K` above the run link.
  - The watch read no status label once, at 18:26:46. The events of the issue have the removal of `factory-status:running` and the addition of `factory-status:your-turn` in the same second, 18:26:45; two status labels were never read.
- **A cancelled plan run.** `live-check.sh … 26 plan cancel`.
  - Labels: `factory-status:your-turn`; `factory:plan` applied at 18:27:49 and gone at 18:28:42; `factory-status:running` at 18:29:16; `gh run cancel` at 18:29:22; `factory-status:blocked` at 18:30:47.
  - Run 48374112317: `agent` and `safe_outputs` cancelled; `detection`, `transition_end` and `conclusion` succeeded; the run as a whole is `cancelled`.
  - Comments: 18:29:17 "Started a plan run."; 18:30:49 "This run ended without a new commit that holds the plan on the branch of an open pull request, so the issue is now `factory-status:blocked`. Apply `factory:plan` to retry." with the run link.
  - Pull request 27 kept its two commits.
- **The chain on the plan.** `live-check.sh … 26 implement plain 3`, on the blocked issue.
  - Labels: `factory-status:blocked`; `factory:implement` applied at 18:31:37 and gone at 18:32:25; `factory-status:running` at 18:32:57; `factory-status:review` at 18:53:16.
  - Runs 48374901903 (event `issues`), 48376227744 and 48377763600 (event `workflow_dispatch`), "Factory implement #47" to "#49": all eight jobs of each succeeded.
  - Pull request 27 after the chain: `5e7ef7c`, `79d2d79`, `f3cfb1f` "task-1: add line 1 to notes", `ef9f022` "task-2: add line 2 to notes", `131e471` "task-3: add line 3 to notes". Files: `docs/work/fq-26/notes.txt` and `plan.md`; `notes.txt` holds `line 1` to `line 3`.
  - Comments: "Started task 1." at 18:32:58 and "Task 1 is done: f3cfb1f…" at 18:38:13; the same for task 2 at 18:39:50 and 18:45:52 and for task 3 at 18:47:20 and 18:53:17. Each end comment has a usage line: about 16, 16 and 15 AI credits for the agent and about 1 for detection.
- **The command on the finished plan.** `live-check.sh … 26 plan`.
  - Labels: `factory-status:review`; `factory:plan` applied at 18:55:27 and gone at 18:56:01; `factory-status:review` stays.
  - Run 48379691257: `pre_activation`, `activation`, `transition_start` and `transition_end` succeeded; `agent`, `detection`, `safe_outputs` and `conclusion` skipped. `transition_start`: five commits, decision `reject`. `transition_end`: decision without a status.
  - Comment at 18:56:21: "The factory started no run: the plan of this issue has no open task. Review the pull request. To continue, add a task to the plan and apply `factory:implement`. To start over, close the pull request and apply `factory:plan` or `factory:implement`."
- **A run without a label.** `gh workflow run factory-plan.lock.yml --repo lutzleonhardt/jira-clone-angular --ref master -f item_number=26`.
  - Run 48380018685 (event `workflow_dispatch`): `pre_activation` and `activation` succeeded; `transition_start`, `agent`, `safe_outputs`, `detection`, `transition_end` and `conclusion` skipped.
  - Issue 26 before and after: `factory-status:review` and 14 comments. Pull request 27: open, a draft, five commits.
- The newest issue or pull request of the fork after the checks is number 27: no run filed anything.
- Usage of the checks, from the footers of gh-aw: about 17 AI credits for each of the five runs whose agent finished, about 84 in all; the cancelled run shows none.

Temporary probe of these checks: the one-time loop that found the dispatched run and waited for its end with `gh run watch`. It was typed as a command and is in no file.

After the checks, on the user's word: `gh pr close 27`, `DELETE git/refs/heads/factory/fq-26` and `gh issue close 26` → pull request 27 and issue 26 are closed, the issue still with `factory-status:review`, and the branch is gone from the branch list.

Not tested: a run of `factory-plan` behind an active run of `factory-implement` in the same group, and the reverse; a plan run that hits its timeout; a push of a later plan that cannot be applied; a first plan run on a work branch left without a pull request; a title with a mention on GitHub; a label event from a user without write access; the rendering of `labels.md`.

### Acceptance Coverage

- **T12.1-AC-01** — partial: verified live. Issue 26 had no pull request; run 48370862891 opened the draft pull request 27 from `factory/fq-26` to `master`, which references the issue and holds `docs/work/fq-26/plan.md`; the issue got `factory-status:your-turn` and the comment with the two tasks, the link to the plan and the pull request. Tests with the ID in `transition-run.test.mjs` and `github-access.test.mjs`; the run as a whole has no automated test.
- **T12.1-AC-02** — partial: verified live. Run 48372806708 added `79d2d79` to the same pull request 27, four lines of plan and nothing else; no second pull request; `factory-status:your-turn` again. Tests with the ID.
- **T12.1-AC-03** — partial: verified live for a cancelled run: run 48374112317 left `factory-status:blocked` and the comment that links the run and names `factory:plan`. A run without a plan on the branch was not provoked; the test with the ID covers four ends.
- **T12.1-AC-04** — partial: verified live. Run 48379691257 skipped the agent job, and the comment names what can be done. Test with the ID.
- **T12.1-AC-05** — passed: test with the ID: a mention, a link, markup and backticks in titles stay inside one code span each. On GitHub the titles of the stub were seen as code spans; none of them holds a mention.
- **T12.1-AC-06** — partial: verified live. After the plan runs on issue 26, `factory:implement` started the runs 48374901903, 48376227744 and 48377763600, one per task of the plan the stub wrote, and the issue ended as `factory-status:review`. The command came on `factory-status:blocked`, after the cancelled plan run, not on `factory-status:your-turn`; the start decision does not read the status.
- **T12.1-AC-07** — partial: verified live. The dispatched run 48380018685 skipped `transition_start`, the agent and `transition_end`; the labels and the 14 comments of issue 26 stayed. No automated test.
- **XC-05** (contribution) — the start and the end job of `factory-plan` are its only writers of status labels; the agent job has read permissions. The test of Task 10 with the ID still passes, and the start of a later plan run removes `factory-status:your-turn` in the call that sets `factory-status:running`. Live: issue 26 never showed two status labels at the five seconds between two reads; once it showed none.
- **XC-06** (contribution) — the test with the ID covers the kind `plan` with and without a pull request; every end of a plan run that is not `factory-status:your-turn` is `factory-status:blocked`. Live: after the cancellation issue 26 carried `factory-status:blocked`, not `factory-status:running`.
- **XC-07** (contribution) — read from the lock file: the pull request is a draft, its branch is limited to `factory/fq-*`, the push requires the title prefix and opens no pull request instead, and nothing merges, approves or marks as ready. Live: pull request 27 is still a draft after one new pull request and four pushes.
- **XC-08** (contribution) — the workflow, the prompt and the scripts of both jobs come from the default branch; the work branch is fetched as data, and the stub loads no skill.

### Open Issues

- The stub planner and its note in `README.md` and `labels.md` go; until then the text of a stub task exists twice, in the prompt of `factory-plan` and in `fixture.sh` (→ Task 12.2)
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
- A plan run takes about five minutes from its label to its status and about nine until the run is completed on GitHub; gh-aw's last job follows the end job. It costs about 17 AI credits, like a task run.
- Between the removal of the command label and `factory-status:running` with the start comment, the issue shows nothing new for twenty to thirty-five seconds.
- State of the fork: `master` at `59a83cf`. Issue 26 and its pull request 27 are closed and `factory/fq-26` is deleted. The work branches `factory/fq-9`, `factory/fq-15` and `factory/fq-22` of earlier checks are left.

### Git State

`git diff --stat`:

```
 docs/improvements.md                               |   1 +
 .../task-log/task-12.1-plan-run-stub-planner.md    | 128 +++++++++++++--------
 2 files changed, 84 insertions(+), 45 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M docs/improvements.md
 M docs/work/master/task-log/task-12.1-plan-run-stub-planner.md
```

HEAD is `59a83cf`, the code commit of this task, level with `origin/master`. Changed are this log, by the record of the live checks and of the decisions after them, and the improvements register, by one entry. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 27f3189e-0af7-4882-b2f2-e758f5dd558e (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/27f3189e-0af7-4882-b2f2-e758f5dd558e.jsonl
