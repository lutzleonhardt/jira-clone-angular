# Task 11 — Chain task runs with a stub agent

### Task

Built the chain of task runs in `factory-implement`: a task run adds one commit to the pull request of its issue through `push-to-pull-request-branch`, and the end job starts the next run until the plan has no open task; the agent of a task run is a stub, and a new script creates the plan it works on.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The live checks of instruction 8 ran on GitHub on 2026-12-09 and ended as expected: a chain of four task runs with a second command applied while it ran, a task run cancelled by hand, a task run that hit its timeout, and the command again after each block. After the first check the user had gh-aw's own comments replaced by a start and an end comment of the factory; the later checks ran on that code. A single-task run closed the checks, for XC-09. After all checks the user asked for the usage figures of a run back, which gh-aw's link comment carries; that comment is switched on again, and a last check showed it on the pull request for a labeled and for a dispatched task run. A single-task run has not run on GitHub in this final mode. In a follow-up session the user asked for a named link to the run in the factory's comments and for the usage figures on the issue as well; both are built, and a live check with a labeled and a dispatched task run showed them on issue 24. No independent review has been performed.

The code landed in five commits, because every live check needs its code on `origin/master`: `2bdcef2` the chain, `f72a5f2` the end comments, `d330e20` the start comment, `443b48d` gh-aw's link comment, `86c8ebc` the named run link and the usage line. The temporary commit of the timeout check, `0ceb182`, is reverted by `84bd502`.

### Runtime model

One `factory:implement` on an issue whose pull request holds a plan with an open task. The state of a chain lives in three places: the commits of the work branch (which task is open), `factory-status:running` (the chain is active) and the count in the context of a run (which task run of the command it is).

```mermaid
sequenceDiagram
  participant U as Maintainer
  participant G as GitHub
  participant R1 as Run 1, event issues
  participant Rn as Run 2 to n, workflow_dispatch
  U->>G: label factory:implement
  G->>R1: pre_activation checks the role of the person who set the label
  R1->>G: activation removes the command label
  R1->>G: transition_start reads labels, pull request, plan and commits
  Note over R1: kind task, task 1, pr_number, factory-status:running
  R1->>R1: agent, the stub: switch to factory/fq-N, do task 1, commit task-1, push_to_pull_request_branch
  R1->>G: safe_outputs replays the commit signed onto the work branch
  R1->>G: transition_end reads the work branch again, not the agent
  R1->>G: transition_end reads gh-aw's comment of this run on the pull request, for its usage
  R1->>G: gh workflow run on master with aw_context, count 2
  R1->>G: comment with the commit of task 1, factory-status:running stays
  G->>Rn: pre_activation validates the actor the context names
  Rn->>G: transition_start: a dispatched run needs factory-status:running, task 2
  Rn->>Rn: agent and safe_outputs as in run 1
  alt commit there, a task open, count below ten
    Rn->>G: dispatch of the next run, comment, status stays running
  else commit there, no task open
    Rn->>G: factory-status:review and a comment
  else commit there, a task open, tenth run
    Rn->>G: factory-status:your-turn and a comment
  else commit missing, or the dispatch failed
    Rn->>G: factory-status:blocked and a comment with the run link, no dispatch
  end
```

A dispatched run that finds no open pull request, or no open task, starts no agent: `transition_start` sets `factory-status:blocked` or `factory-status:review` with a comment.

gh-aw posts no start and no end comment. A run that starts an agent is commented by the factory, by `transition_start` when it begins and by `transition_end` with its outcome; both comments end with the link to the run, named after the workflow and the number of the run. gh-aw's link comment with the model and the credits of a run stays: after a push on the pull request, after a new pull request on the issue, where it stands in for the end comment of a single-task run. The end comment of a task run repeats the usage figures of gh-aw's comment for that run; a run without a push has no such comment and shows none.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — `checkout.fetch` for the work branches, the agent gated on `single-task` or `task`, `needs: [activation]` on `transition_start`, `transition_end` with `actions: write` and the context of a dispatched run, `title-prefix` on `create-pull-request`, `push-to-pull-request-branch`, a prompt with a kind line and one section per kind of run, gh-aw's start and end comment switched off (`status-comment: false`), and `RUN_URL` for `transition_start`
- `.github/workflows/factory-implement.lock.yml` (modified) — recompiled
- `.github/factory/transition-run.mjs` (modified) — the end step supplies the count of task runs, starts the next run and writes the end comment of a run with its run link; the start step posts the start comment of a run and the comment of a settled run; `chainContext` builds or passes on the context; every comment links the run by its name, and `usageOf` takes the usage of a run from gh-aw's comment for the end comment of a task run
- `.github/factory/transition-run.test.mjs` (modified) — 35 tests, 19 of them new and 2 of Task 10 replaced: the outcomes of a task run, the usage of a run and the context of a chain
- `.github/factory/github-access.mjs` (modified) — the facts carry `commits` with `sha` and `subject`; `dispatchTaskRun` calls `gh workflow run` on the default branch; `readBotComments` reads what the Actions bot commented on a pull request
- `.github/factory/github-access.test.mjs` (modified) — the new shape of the facts, the dispatch call and the read of the bot's comments, 7 tests
- `.github/factory/transitions.mjs` (modified) — a settled run carries a comment; `isTaskCommit` is exported; still no import
- `.github/factory/transitions.test.mjs` (modified) — the two settle tests expect the comment
- `.github/factory/fixture.sh` (new) — `new` creates a throwaway issue, its work branch with a plan of four trivial tasks and the draft pull request, all through the API; `clean` removes a fixture
- `.github/factory/live-check.sh` (modified) — an expected number of runs, the end after a minute without an open run, run changes while watching, the commits of the pull request in the report
- `.github/factory/labels.md` (modified) — the chain: what continues by itself, what stops it, how to continue; the one comment of a run, its usage line and how the figures of that line read; the diagram and the live-check section
- `.github/factory/README.md` (modified) — a section on a plan and its chain, the retry sentence, the comment after a pull request, `fixture.sh` in the table of parts
- `docs/improvements.md` (modified) — one entry added
- `docs/work/master/task-log/task-11-chain-task-runs.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the block of Task 11 for the briefing; the lines of XC-05 to XC-09 at wrap-up
- `docs/work/master/task-log/task-10-workflow-on-transition-script.md`, `task-9-transition-script.md` and `task-8-probe-runtime-assumptions.md` in full; the hits of a search for the chain, the push and the timeout in `task-4`, `task-5`, `task-6`, `chore-probe-chain-and-subagent` and `docs-second-slice-spec-and-plan`
- `git show af512ac:.github/workflows/factory-probe.md` and `git show af512ac:.github/factory/probe.sh` — the jobs `fixture` and `chain`, the watch and `clean`, as run in Task 8
- `.github/factory/compile.sh`, `.github/skills/factory-implement/SKILL.md`, `.prettierrc`, `handoff.md`
- gh-aw at the tag `v1.2.2`, the clone an earlier session left in its scratch directory, `docs/src/content/docs/reference/`: `workflow-linters.md` (prompt references to job outputs, late binding), `templating.md` (conditions in a prompt), `triggers.md` and `glossary.md` (`on.needs`), `safe-outputs-pull-requests.md` (push to a pull request branch), `checkout.md` (fetching additional refs)

### Key Decisions

Decided by the user in the briefing:

- **`transition_start` stays behind `activation`, and the prompt takes kind, task and pull request number through late binding.** With `needs: [activation]` on the job, the compiler leaves the placeholders in the prompt and adds a step to the agent job that fills them in. The order of Task 10, checked live, stays: role check, start comment, start job. The price: gh-aw binds no template condition late, so the prompt holds both procedures, and a line with the kind says which one applies. Rejected: the start job in front of `activation` with `{{#if}}` sections, the recipe of the log of Task 8. It would write labels and comments before gh-aw removes the command label and posts its start comment, a rejected command would be followed by "started processing" as the last word on the issue, and the dispatch would need a check of `activation` of its own.
- **Which skill text a task run follows after the switch stays with Task 13.** After `git switch`, Copilot CLI reads skills from the work branch (Task 8). The stub loads no skill, so nothing in this task depends on it, and Task 13 loads the first skill after a switch, where a fix can be checked.
- **One task with 13 files instead of a split into 11.1 (scripts and tests) and 11.2 (workflow, fixture, documents).** Only the live checks show the chain as a whole.

Made while building:

- **The title prefix is `[factory] `.** `create-pull-request` sets it, the push requires it, and `fixture.sh` sets the same one.
- **The count travels as `factory_task_run`, a string.** A run started by a label is run 1 and builds the context from the environment of the job; a dispatched run passes on what it received with the count raised. `GITHUB_ACTOR` is the actor of the context, for a label event the person who set the label.
- **A context that cannot be used does not fail the job.** The end step then has no count, and a task run that would start a next run ends as `factory-status:blocked` with a comment. A failing job would leave `factory-status:running` on the issue.
- **The dispatch comes before the label write, and a failed dispatch ends the chain as blocked with a comment.** The status a run leaves depends on whether the next run started. Without this, `factory-status:running` would stay with no run behind it and every command would be ignored.
- **A settled run carries its comment in the decision,** like a rejection: "the chain stopped" without a pull request, "the chain ended" without an open task.
- **`isTaskCommit` is exported from `transitions.mjs`,** so the end step finds the commit it names by the rule that decides whether the task is done. Of several commits with the prefix, the latest one is named.
- **The facts carry `commits` with `sha` and `subject` in place of `commitSubjects`.** The comment of a finished task needs the SHA.
- **The comment of a task run is "Task N is done: <sha>" and one sentence on what follows.** A run without its commit gets the blocked comment, which now names the task. A single-task run that opened its pull request still gets none.
- **`transition_end` names `activation` in its `needs` and `if`,** although the success of `transition_start` implies it. The condition of T11-AC-05 can then be read in the lock file.
- **The agent job lists the two kinds it runs for** instead of "not `none`": a kind added later starts no agent by accident.
- **One prompt, three branches.** `single-task` and `task` each have a section; any other value of the kind makes the agent report it and stop, which is also what happens if late binding leaves a placeholder. The text of the single-task run is unchanged and stands one heading level deeper.
- **The stub may report a failed step with `add_comment`.** The plan asks "for exactly this"; the report costs nothing and says why a run ended as blocked.
- **The push call names `pull_request_number`, `repo`, `branch` and `message`,** the four fields that worked in Task 8.
- **`fixture.sh` writes through the API and has a `clean` command.** `clean` refuses an issue whose title is not the one of a fixture, because it closes a pull request and deletes a branch. The number of tasks is fixed at four.
- **`live-check.sh` takes the expected number of runs as a fourth argument,** ends the watch after twelve polls without an open run, waits up to forty minutes instead of twenty, and prints every change of the runs. `cancel` cancels the first run; a later run is cancelled by hand.
- **No committed test for `fixture.sh` and `live-check.sh`,** as decided in Tasks 3, 5 and 10.
- **The live checks follow the commit and the push,** as in Tasks 5 and 10.

— session 2026-12-09

The lines below were added after the first live check, in the same session as the lines above.

Decided by the user after the first live check:

- **gh-aw's own comments are switched off, and every run leaves one comment of the factory.** The user read issue 18 while the chain ran and found it confusing: the first run showed four comments (gh-aw's start comment, its "Commit pushed", the comment of `transition_end`, gh-aw's "completed successfully"), every later run one, and "completed successfully" stood in the middle of a chain that went on. gh-aw comments a run started by a label and no dispatched run. `on.status-comment: false` removes the start and the end comment, `safe-outputs.activation-comments: false` the link comments after a pull request and a push. Rejected: an entry in the improvements register with the comments left as they are.
- **Every run that starts an agent gets a start comment with the link to its run.** With gh-aw's comments gone, the user missed the message that a run began, because it carried the link to follow the run. `transition_start` posts "Started task N.", or "Started a single-task run.", and `Run log:` with the link, in the step that sets `factory-status:running`, for a labeled and for a dispatched run alike. The comment names the number of the task and not its title: a title is text of the work branch and could mention a user.
- **The second `factory:implement` on issue 18 came from `live-check.sh … again`,** not from the user: the script runs under the user's `gh` login, so the timeline names the user. No change followed.

Decided by the user after all live checks:

- **gh-aw's link comment is switched on again, for its footer.** With `activation-comments: false` the user missed the line that names the model, the AI credits of the agent and of detection, and the size of the context; it stood under gh-aw's "Pull request created" and "Commit pushed". `transition_end` cannot write those figures itself: a status-only job may not read the outputs of the agent job, and a compile with `needs.agent.outputs.aic` in its `env` fails with that message. So the key is removed again. By the source of gh-aw `v1.2.2` (`update_activation_comment.cjs`, `push_to_pull_request_branch.cjs`, `create_pull_request.cjs`), with no start comment and without the append-only setting the comment after a push goes to the pull request the push names, for a labeled and for a dispatched run, and the comment after a new pull request goes to the issue of the event. This supersedes the part of the first decision of this block that switched `activation-comments` off. Rejected: an entry in the improvements register.
- **A single-task run that opened its pull request gets no end comment of `transition_end` again,** as in Task 10: gh-aw's "Pull request created" names the pull request on the issue and would stand next to it. This supersedes the line on that comment further down in this block.

Made while building the change:

- **Every end comment ends with `Run log: <url>`,** like the start comment, so the outcome of a run can be followed back without scrolling to its start.
- **A single-task run that opened its pull request now gets a comment of `transition_end`:** "Pull request #N is open. Review it." It replaces gh-aw's "Pull request created". This supersedes the decision of Task 10 that such a run gets no comment of the end step, and the last sentence of the comment decision further up in this log.
- **`messages.append-only-comments` is removed.** It decided how gh-aw's end comment is written, and that comment no longer exists.
- **The reaction on the issue stays.** gh-aw adds it in `activation`, for a run started by a label only; it is the first sign that a command was seen.
- **The comment of an ignored command stays,** although its reason of Task 10, gh-aw's start comment as the last word, is gone: without it an ignored command would leave nothing on the issue.

— session 2026-12-09

The lines below are of a follow-up session on the same day, after the check of gh-aw's link comment.

Decided by the user:

- **The factory's comments link the run by its name: `Run: [Factory implement #57](<url>)`.** The user asked for a link "like gh-aw's Factory implement" in place of the bare URL. The anchor is the name of the workflow and the number of the run, from `GITHUB_WORKFLOW` and `GITHUB_RUN_NUMBER`, which is what GitHub calls the run in its list. This supersedes "Every end comment ends with `Run log: <url>`" and the `Run log:` of the start comment.
- **The end comment of a task run repeats the usage figures on the issue.** The user saw them on the pull request only and follows a chain on the issue. `transition_end` reads the comments of the pull request, takes the footer of the one gh-aw wrote for this run and adds it as `Usage: …` above the `Run:` line. A run without a push has no such comment and no usage line; the user accepted that gap.
- **`labels.md` says how the usage figures read.** After the live check the user asked why the line has two credit figures and what `5.2K` stands for.
- **The single-task run in the final mode is checked with Task 13,** not now; it stays the Open Issue it was.

Made while building:

- **Only comments of `github-actions[bot]` are read, and a usage passes only as plain text.** Anyone can comment on a pull request of a public repository, and the text is copied into a comment of the factory. The comment of this run is the one whose "Generated by" link ends with the URL of the run and its closing bracket, so run 1 does not match run 12. The text behind that link passes when it holds nothing but letters, digits, spaces and `. ( ) ~ \ · ⌖ ⊞ -`. A footer that gh-aw changes later drops the line and nothing else.
- **A read that fails costs the usage line only.** `usageOfRun` logs to standard error and returns null, like `chainContextOrEmpty`: the end step has to settle the labels.
- **The usage line is added to every end comment of a task run whose comment of gh-aw is found,** not to "Task N is done" only. A run that pushed and still ends as blocked shows it too.
- **One page of comments, the oldest 100.** `gh api --paginate` with `--jq` prints one array per page and would need a second parse. A pull request with more than 100 comments loses the usage line for its later runs.
- **`endRun` takes the usage as a field of the run,** so it stays testable without `gh`; `main` reads it for a task run with a pull request.
- **No workflow change.** `GITHUB_WORKFLOW` and `GITHUB_RUN_NUMBER` are default variables of a job, `RUN_URL` is in the `env` of both transition jobs, and `transition_end` has `pull-requests: read`.

### Review Focus

- **Behavior claims:**
  - A task run whose commit is on the work branch starts the next run while a task is open and the count is below ten, and the issue keeps `factory-status:running`; without an open task it ends as `factory-status:review`, as the tenth run as `factory-status:your-turn`.
  - A task run without its commit, and one whose next run cannot be started, ends as `factory-status:blocked` with a comment and starts nothing.
  - Every dispatched run receives the context of the first run with only the count changed, so its role check names the person who set the label.
  - Every task run leaves two comments of the factory on the issue, one when it begins and one with its outcome, both with the link to its run, named after the workflow and the number of the run. gh-aw adds its link comment with the usage footer: on the pull request after a push, on the issue after a new pull request.
  - The end comment of a task run that pushed carries the usage of gh-aw's comment for that run as a line `Usage: …`; without that comment, with a footer that is more than plain text, or after a failed read the line is missing and nothing else changes.
- **Plan deviations:**
  - Instruction 2 and the Key Discovery "It cannot change the skills or the prompt" → after the switch the working tree holds the skills of the work branch, and the stub loads none → settled in Task 13; user.
  - Instruction 3, "asks for exactly this" → the stub may also report a failed step with `add_comment`; its switch is two commands, as Task 8 found.
  - Instruction 5, "the commit after a finished task, the run after a block" → also a comment for a settled run and for a failed dispatch, and every comment links its run.
  - Not in the plan: gh-aw's start and end comment are switched off, and `transition_start` posts a start comment → one picture on the issue for every kind of start; user.
  - Not in the plan: the run link has a text anchor, and the end comment of a task run shows the usage of the run → user.
  - Instruction 8, "a task run cancelled by hand" → cancelled by a script of the session's scratch directory, which called `gh run cancel` for the second run once its agent job was in progress → the cancelled run had to be the second one, so that a commit of an earlier task was on the pull request.
  - Not in the plan: a failed dispatch and an unusable context end as blocked; `fixture.sh clean`; the export `isTaskCommit`; `commits` in place of `commitSubjects`; the longer wait and the run lines of `live-check.sh`.
  - Key Locations: complete; `github-access.test.mjs` and `transition-run.test.mjs` are the tests of the access layer.
- **Assumptions / choices:**
  - The model picks its section by the kind line. A wrong pick in a task run ends as blocked, because the commit of the task is missing. All eight task runs whose agent ran picked the right one.
  - The cancelled run was stopped while its agent job installed Copilot CLI. A cancellation after the agent has committed and before its push was not provoked; the end step reads the work branch, so it would end as blocked as well.
  - The comparison of the API lists commits oldest first, so the last match is the latest commit.
  - A dispatch counts as failed when `gh workflow run` fails. A run GitHub accepts and never starts is not seen.
  - `findLast` needs Node 18; the scripts ran with Node 20.20.2, the runner has Node 24.
  - gh-aw's comment is written by `github-actions[bot]`, the default token of `safe_outputs`, and `transition_end` needs `safe_outputs`, so the comment exists when the end step reads. A repository that gives gh-aw another token gets no usage line.
  - The usage is matched against the text gh-aw `v1.2.2` writes; an upgrade can drop the line without an error.
- **Scope notes:**
  - The single-task run changes in five places: its pull request gets the title prefix, its prompt has the kind line and the task-run section, its agent job has the new step, its checkout fetches the work branches, and its start comment comes from `transition_start` instead of gh-aw. A run on issue 22 showed them, at a time when `transition_end` also wrote its end comment; since then gh-aw's "Pull request created" is back in that place, in a mode no run has shown yet.
  - `docs/improvements.md`: one entry added.
  - `transition-run.mjs` has 394 lines, close to the size that calls for a look at its responsibilities. Nothing was moved out; the parts that know gh-aw, `chainContext` and `usageOf`, are the candidates.
- **Read next:**
  - `.github/factory/transition-run.mjs`, `endRun` and `dispatchNextRun` — the order of dispatch, labels and comment, and what a failed dispatch leaves.
  - `.github/factory/transition-run.mjs`, `usageOf` with `USAGE_TEXT`, and `BOT_COMMENT_BODIES` in `github-access.mjs` — what passes from a comment of the pull request into a comment of the factory.
  - `.github/workflows/factory-implement.md`, the prompt — whether a task run can be read as a single-task run.
  - `.github/workflows/factory-implement.lock.yml`, the jobs `transition_start` and `transition_end` — `needs`, `if` and the permission `actions: write`.

### Test Evidence

All on the final code, Node 20.20.2, gh 2.106.0, gh-aw v1.2.2, inside the session sandbox, which has no `gh` login.

- `node --test .github/factory/*.test.mjs` → `tests 106`, `suites 15`, `pass 106`, `fail 0`: 47 in `transitions.test.mjs`, 31 in `transition-run.test.mjs`, 6 in `github-access.test.mjs`, 22 in `gates.test.mjs`. Before the task: 92.
- `PATH=/nonexistent GH_TOKEN= <node> --test .github/factory/transitions.test.mjs` → `pass 47`, `fail 0`; `grep -n -E '^\s*import |require\(|process\.|fetch\(' .github/factory/transitions.mjs` → no match. T9-AC-06 still holds.
- `awk 'length > 100'` over the six `.mjs` files of the change → no line. Formatted by hand after `.prettierrc`.
- `bash -n` passes for `fixture.sh` and `live-check.sh`.
- `./.github/factory/compile.sh` → `Compiled 1 workflow: 1 succeeded, 0 warnings` for compile and for validate. The sandbox denied two requests to `api.github.com` during the compile, as in Task 10.
- The lock file, 2720 lines:
  - `transition_start`: `needs: activation`. `agent`: `needs` `activation` and `transition_start`, `if` with `kind == 'single-task' || kind == 'task'` next to the daily-limit condition. `transition_end`: `needs` `activation`, `agent`, `detection`, `safe_outputs`, `transition_start`; `if: always() && needs.activation.result == 'success' && needs.transition_start.result == 'success'`; `AW_CONTEXT: ${{ inputs.aw_context }}` and `COMMAND` in `env`.
  - Write permissions: `issues` in `activation` and `transition_start`; `actions` and `issues` in `transition_end`; `contents`, `issues` and `pull-requests` in `safe_outputs` and `conclusion`. `actions: write` appears in no other job.
  - The agent job has the step `Resolve deferred prompt expressions` with `needs.transition_start.outputs.kind`, `task` and `pr_number`; the lock file of `HEAD` has no such step.
  - Fetch step in `agent` and in `safe_outputs`: `+refs/heads/factory/fq-*:refs/remotes/origin/factory/fq-*`.
  - Push handler: `target: "*"`, `title_prefix: "[factory] "`, `max: 1`, `fallback_as_pull_request: false`, `if_no_changes: warn`, `protected_files_policy: request-review`. `create_pull_request` has `title_prefix: "[factory] "` and keeps `recreate_ref: true`.
  - Top-level group `factory-<issue>` with `cancel-in-progress: false` and `queue: max`, unchanged. Every `uses:` is pinned to a commit SHA.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probes, all in the session's scratch directory and never in the repository:

- Two copies of the workflow source, compiled with `gh aw compile --strict` before the briefing, each `1 succeeded, 0 warnings`:
  - The start job with `needs: [pre_activation]` and a prompt with `{{#if needs.transition_start.outputs.kind == 'task'}}` and `{{#else}}` → `activation` needs `pre_activation` and `transition_start`, and the condition is evaluated in `activation`.
  - The start job with `needs: [activation]` and the three outputs named directly → the graph of Task 10, the placeholders `__GH_AW_DEFERRED_…__` in the prompt and the resolving step in the agent job. This is the variant that was built.
- A stand-in executable for `gh` that logs its arguments and answers from files through the real `jq`, and scripts that ran the entry point, `fixture.sh` and `live-check.sh` against it:
  - `end`, label event, task 1 done, a task open → `workflow run factory-implement.lock.yml --repo owner/repo --ref master -f item_number=7 -f aw_context=…` with the nine fields and `"factory_task_run":"2"`, then the comment "Task 1 is done: <sha>" with "The next task run starts by itself."; no label call.
  - `end`, dispatched as run 3, last task done → `issue edit … --add-label factory-status:review --remove-label factory-status:running`, then the comment; no dispatch.
  - `end`, dispatched as run 3, a command label on the issue → the dispatch with count 4, `issue edit … --remove-label factory:implement`, the comment.
  - `end`, task 2 without its commit → blocked and "This run ended without the commit of task 2 …" with the run link.
  - `end`, `workflow run` answering with HTTP 403 → blocked and "Task 1 is done … The chain stopped: the next task run could not be started. …" with the run link; exit 0.
  - `end`, dispatched with an empty `AW_CONTEXT` → blocked and "… this run cannot tell which task run of its command it is. …"; exit 0.
  - `start`, dispatched with `factory-status:running` and task 2 open → no write; outputs `kind=task`, `task=2`, `pr_number=14`. The same facts by a label on a blocked issue → `issue edit … --add-label factory-status:running --remove-label factory-status:blocked` and the same outputs.
  - `start`, dispatched without an open pull request → blocked and "The chain stopped: this issue has no open pull request any more …". Without an open task → review and "The chain ended: …". `kind=none` in both.
  - `fixture.sh … new` → `issue create`, the ref of `master`, `POST git/refs` for `factory/fq-20`, `PUT contents/docs/work/fq-20/plan.md` with the subject `docs: add the plan of the chain fixture`, `POST pulls` with `draft=true` and the title `[factory] Chain fixture for issue 20`. The uploaded plan decodes to four blocks `## Task 1` to `## Task 4`, each appending one line to `docs/work/fq-20/notes.txt`.
  - `fixture.sh … clean 20` → `pr close`, `DELETE git/refs/heads/factory/fq-20`, `issue close`. For an issue with another title → "issue 9 is no chain fixture …", exit 1, no write. Six usage errors → exit 2.
  - `live-check.sh … 20 plain 3` with three simulated runs → the watch ends when the third run has completed and prints each change of the runs, the runs with their event, and the commits of the pull request. With four runs expected and one cancelled run → it ends after twelve polls without an open run. Without the fourth argument → it ends with the first completed run. Four usage errors → exit 2.

— session 2026-12-09

The lines below were added after the first live check, in the same session as the lines above. Some lines above describe the code of `2bdcef2` and are overtaken: the lock file no longer has the top-level steps of gh-aw's comments, and a single-task run with a pull request now gets a comment.

The first live check, on the fork against `2bdcef2`, the head of `origin/master`. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`.

- `./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new` → issue 18, the branch `factory/fq-18` from `master` at `2bdcef2` with the plan of four tasks, the draft pull request 19.
- `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 18 again 4` → exit 0.
  - Labels: none at 13:14:54; `factory:implement` applied at 13:14:55 and gone at 13:15:34; `factory-status:running` at 13:15:54; `factory:implement` applied again at 13:15:56 and gone at 13:21:13, with `factory-status:running` still set; `factory-status:review` alone at 13:44:17.
  - Task runs: 48310178893 (event `issues`), then 48311316883, 48312847739 and 48314274539 (event `workflow_dispatch`). All eight jobs of each succeeded. Seen completed at 13:22:30, 13:30:07, 13:37:37 and 13:45:03: about seven and a half minutes per run, thirty for the chain.
  - Run 48310371141, the second label event: every job skipped. It waited as `pending` behind the first run, and the first dispatched run behind it.
  - `transition_start` of the four runs: decision `{"action":"run","kind":"task"}` with the tasks 1, 2, 3 and 4; the facts show 1, 2, 3 and 4 commits. The first run found no status label, the three dispatched runs `factory-status:running`.
  - `transition_end`: `nextTaskRun` 2, 3 and 4 with `factory-status:running`, then `{"status":"factory-status:review","nextTaskRun":null}`. The first one found the labels `factory:implement` and `factory-status:running`.
- Late binding, in the job logs of the runs 48310178893 and 48311316883: the step `Resolve deferred prompt expressions` of the agent job has the values `19`, the task number and `task`, and prints `[substitutePlaceholders] 3 substitution(s)`. A placeholder `__GH_AW_DEFERRED_…__` appears in steps of `activation` only, where the prompt is printed before the binding.
- The push calls: `push_to_pull_request_branch` with `pull_request_number` "19", `repo`, `branch` `factory/fq-18` and `message` `task-1: add line 1 to notes`, and the same with `task-2` in the second run.
- Role check: "Validating centralized workflow_dispatch against originating actor 'lutzleonhardt'" in each of the three dispatched runs; "Repository permission level: admin" in the first run.
- Pull request 19: draft, open, `factory/fq-18`. Commits `f72d08a` "docs: add the plan of the chain fixture", `b252fab` "task-1: add line 1 to notes", `9f2e740` "task-2: add line 2 to notes", `73a0173` "task-3: add line 3 to notes", `dad2df7` "task-4: add line 4 to notes". Files: `docs/work/fq-18/notes.txt` and `plan.md`; `notes.txt` holds `line 1` to `line 4`.
- Comments on issue 18: 13:15:30 gh-aw's start comment; 13:20:52 gh-aw's "Commit pushed: `b252fab`"; 13:21:10 "Task 1 is done: b252fab…"; 13:22:13 gh-aw's "completed successfully"; 13:29:28, 13:37:03 and 13:44:15 "Task 2", "Task 3" and "Task 4 is done". The web interface shows the SHA of these comments as a link to the commit (screenshot of the user).
- The newest issue or pull request of the fork after the check is number 19: the chain filed nothing.
- Credits: about 16 for the agent and about 1 for detection in the first run, from the footer of gh-aw's comment; the dispatched runs were not read.
- `gh` 2.106.0 prints a hint about `gh event listen` after a call for a pull request; it lands in the report of `live-check.sh` behind the commits.

On the code after the comment change, inside the session sandbox:

- `node --test .github/factory/*.test.mjs` → `tests 106`, `pass 106`, `fail 0`. `awk 'length > 100'` over the six `.mjs` files → no line.
- `./.github/factory/compile.sh` → `Compiled 1 workflow: 1 succeeded, 0 warnings` for compile and for validate.
- The lock file against the one of `2bdcef2`: the steps `Add comment with workflow run link` in `activation` and `Update reaction comment with completion status` in `conclusion` are gone, every mention of the append-only setting is gone, and the handler configuration carries the activation-comments setting. `activation` keeps `Add eyes reaction for immediate feedback` and `Remove trigger label`. The write permissions per job are unchanged.
- `casefile check` → `no checks in docs/checks`, exit 0.

The other live checks, on a second fixture: `fixture.sh … new` → issue 20, the branch `factory/fq-20` from `master` at `f72a5f2`, the draft pull request 21.

- **A task run cancelled by hand,** against `f72a5f2`. `live-check.sh … 20 plain 4`, with a script that cancelled the second run.
  - Labels: none; `factory:implement` applied at 14:02:22 and gone at 14:03:13; `factory-status:running` at 14:03:39; `factory-status:blocked` at 14:13:23.
  - Run 48319066848 (event `issues`): all eight jobs succeeded. `transition_start`: task 1. `transition_end`: `nextTaskRun` 2. Its only comment, at 14:08:41: "Task 1 is done: 589ecb1…", "The next task run starts by itself.", `Run log:` with the link. The log of `safe_outputs` has the line "activation-comments is disabled: skipping activation comment update", and gh-aw posted no comment.
  - Run 48320292517 (event `workflow_dispatch`): `gh run cancel` at 14:10:48, while the agent job installed Copilot CLI ("The operation was canceled." at 14:10:59). `agent` and `safe_outputs` cancelled; `detection`, `transition_end` and `conclusion` succeeded. `transition_end`: two commits as at the start, decision `factory-status:blocked`. Comment at 14:13:21: "This run ended without the commit of task 2, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry." and the run link.
  - No run followed; the watch ended after a minute without an open run. Pull request 21 kept `916ea61` (the plan) and `589ecb1` "task-1: add line 1 to notes".
- **A task run that hits its timeout,** against the temporary commit `0ceb182`: `jobs.agent.timeout-minutes: 2` and a step `sleep 600` in front of the agent, as in Task 5. `live-check.sh … 20 plain`.
  - Labels: `factory-status:blocked`; `factory:implement` applied at 14:15:48 and gone at 14:16:59; `factory-status:running` at 14:17:31; `factory-status:blocked` at 14:21:51.
  - Run 48321719168 (event `issues`): `transition_start` found `factory-status:blocked` and decided task 2 again. `agent` ran from 14:17:31 to 14:19:54 and ended as cancelled; `detection`, `safe_outputs` and `transition_end` succeeded; `conclusion` failed in its step `Handle agent failure` ("Agent reported that it could not complete the task") and filed nothing. The run as a whole is `cancelled`.
  - Comments: 14:17:25 "Started task 2." with the run link, the first start comment on GitHub; 14:21:45 the blocked comment with the same link.
  - `84bd502` reverts `0ceb182`; `git diff d330e20 84bd502` is empty.
- **The command again,** against `84bd502`, which is the code of `d330e20`. `live-check.sh … 20 plain 3` → exit 0.
  - Labels: `factory-status:blocked`; `factory:implement` applied at 14:22:40 and gone at 14:23:32; `factory-status:running` at 14:24:05; `factory-status:review` at 14:45:47.
  - Runs 48323095688 (event `issues`), 48324611968 and 48326296308 (event `workflow_dispatch`): all eight jobs of each succeeded. Seen completed at 14:31:13, 14:38:56 and 14:46:28.
  - Pull request 21, a draft: `916ea61`, `589ecb1` "task-1: add line 1 to notes", `5686927` "task-2: append line 2 to notes", `52ff50d` "task-3: append line 3 to notes", `a52fa09` "task-4: add line 4 to notes". `notes.txt` holds `line 1` to `line 4`.
  - Comments, two per run: "Started task 2." at 14:24:03 and "Task 2 is done: 5686927…" at 14:30:15; the same for task 3 at 14:33:04 and 14:38:25 and for task 4 at 14:40:55 and 14:45:47. The last one says "The plan has no open task left. Review the pull request." Every comment ends with the link to its run. No comment of gh-aw on the issue.
- The newest issue or pull request of the fork after these checks is number 21: no run filed anything, the failed `conclusion` included. `master` of the fork is at `84bd502`.
- **A single-task run,** against `84bd502`. Issue 22 is a copy of issue 15, made with `gh issue create`. `live-check.sh … 22 plain` → exit 0.
  - Labels: none; `factory:implement` applied at 14:52:44 and gone at 14:54:03; `factory-status:running` at 14:54:22; `factory-status:review` at 15:01:17.
  - Run 48329263715: all eight jobs succeeded. `transition_start`: no pull request, decision `{"action":"run","kind":"single-task"}`. The step `Resolve deferred prompt expressions` has the kind `single-task` and empty values for task and pull request. `transition_end`: `"pullRequest":23`, decision `factory-status:review`.
  - Pull request 23: draft, open, `factory/fq-22` → `master`, title `[factory] Comment shortcut "M" works without Shift`, one commit `f5aca98`, two files under `src/app/project/components/issues/issue-comment/`. Its body: one sentence, the link to issue 22, the verdict line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`, "Own decisions" with one entry, "Deliberately left out" with `none`; then gh-aw's "Fixes #22" and its footer, which names about 21 credits for the agent and about 1 for detection.
  - Comments: 14:54:21 "Started a single-task run." and 15:01:10 "Pull request #23 is open. Review it.", each with the link to the run. No comment of gh-aw.
- The fixtures are removed: `fixture.sh … clean 18` and `clean 20` closed the pull requests 19 and 21 and the issues 18 and 20, and the branches `factory/fq-18` and `factory/fq-20` are gone from the branch list.

- **gh-aw's link comment,** against `443b48d`. `fixture.sh … new` → issue 24, the branch `factory/fq-24`, the draft pull request 25. `live-check.sh … 24 plain 4`, with a script that cancelled the third run to save credits.
  - Runs 48333155294 (event `issues`) and 48334621318 (event `workflow_dispatch`): all eight jobs of each succeeded. Run 48336164486 (event `workflow_dispatch`): `gh run cancel` at 15:27:50 while its agent job was in progress; `transition_end` set `factory-status:blocked` at 15:29:59.
  - Comments on pull request 25, both of gh-aw: 15:18:04 "Commit pushed: `91cd33f`" and 15:25:20 "Commit pushed: `036db3b`", each with the footer "Generated by Factory implement · copilot · auto (Claude Sonnet 5.5) · ~16 AIC · ⌖ ~1 AIC · ⊞ 5.2K", whose first part links the run. One is of the labeled run, one of the dispatched run.
  - Comments on issue 24, all of the factory: "Started task 1." at 15:12:45, "Task 1 is done: 91cd33f…" at 15:18:28, "Started task 2." at 15:20:13, "Task 2 is done: 036db3b…" at 15:25:44, "Started task 3." at 15:27:36, the blocked comment for task 3 at 15:29:54. No comment of gh-aw on the issue.
  - Pull request 25 after the check: the plan commit `8dc0b2b`, `91cd33f` "task-1: add line 1 to notes", `036db3b` "task-2: add line 2 to notes".
- On the code of `443b48d`, inside the session sandbox: `node --test .github/factory/*.test.mjs` → `tests 106`, `pass 106`, `fail 0`; `compile.sh` → `1 succeeded, 0 warnings` twice; the lock file has no activation-comments setting any more; `casefile check` → `no checks`, exit 0.
- A compile probe in the scratch directory, before that change: `AGENT_AIC: ${{ needs.agent.outputs.aic }}` in the `env` of `transition_end` → "status-only jobs cannot read needs.agent.outputs; only outputs of pre-agent custom jobs or detection-gated compiler-owned jobs are permitted".

Temporary probes of these checks, in the session's scratch directory and never in the repository: the scripts that cancelled a run of a chain. The first is the script that cancelled the second run. It polled `gh run list` for a new run of the event `workflow_dispatch` and called `gh run cancel` once the job `agent` of that run was in progress.

Not tested: a single-task run in the final mode, where gh-aw's "Pull request created" has no start comment to hang on and is expected on the issue; a cancellation after the agent has committed; a push that cannot be applied; the cap of ten runs, which no check of the plan covers; a failed dispatch and a dispatched run without its pull request on GitHub; a label event from a user without write access; the rendering of `labels.md`.

— session 2026-12-09

The follow-up session, on the code with the named run link and the usage line. Earlier lines that quote `Run log:` describe the code before it.

- `node --test .github/factory/*.test.mjs` → `tests 111`, `pass 111`, `fail 0`, inside the session sandbox. `awk 'length > 100'` over the four changed `.mjs` files → no line. Prettier is not installed in the working copy and was not run.
- The read and the parser against GitHub, outside the sandbox: `createGitHubAccess(…).readBotComments(25)` → the two comments of `github-actions[bot]` on pull request 25; `usageOf` with the URL of run 48333155294 and of run 48334621318 → `copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K` for each. The two footers are equal on GitHub as well.
- A temporary probe: `node .github/factory/transition-run.mjs end` as the end step of run 48334621318, task 2, with a stand-in for `gh` on the `PATH` that answered with the comments and the commits of pull request 25 as read from GitHub.
  - Comments readable → the calls in order: labels, pull request, plan, comparison, `api repos/…/issues/25/comments?per_page=100`, the dispatch with the count 3, then the comment "Task 2 is done: 036db3b…", "The next task run starts by itself.", `Usage: copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K` and `Run: [Factory implement #57](…/actions/runs/48334621318)`. Exit 0.
  - The read of the comments fails with HTTP 403 → `no usage of this run: gh: Resource not accessible by integration (HTTP 403)` on standard error, the same dispatch, the same comment without the usage line. Exit 0.
  - The probe lived in the session's scratch directory, never in the repository, and is deleted.
- `casefile check` → `no checks in docs/checks`, exit 0.
- **The named run link and the usage line,** live against `86c8ebc`, the head of `origin/master`, on the fixture of the last check: issue 24 with `factory-status:blocked`, the tasks 3 and 4 open, the draft pull request 25. `live-check.sh … 24 plain 2`, outside the sandbox → exit 0. Times are UTC.
  - Labels: `factory-status:blocked`; `factory:implement` applied at 16:45:39 and gone at 16:46:54; `factory-status:running` at 16:47:34; `factory-status:review` alone at 17:00:49.
  - Runs 48353126673 (event `issues`, task 3, run number 42) and 48354698332 (event `workflow_dispatch`, task 4, run number 43): all eight jobs of each succeeded. Seen completed at 16:53:46 and 17:01:22.
  - Comments on issue 24, all of `github-actions[bot]`: 16:47:28 "Started task 3." and `Run: [Factory implement #42](…/actions/runs/48353126673)`; 16:53:14 "Task 3 is done: d849ea8…", "The next task run starts by itself.", `Usage: copilot · auto (Claude Sonnet 5.5) · \~16 AIC · ⌖ \~1 AIC · ⊞ 5.2K` and the same `Run:` line; 16:55:12 "Started task 4." and `Run: [Factory implement #43](…/actions/runs/48354698332)`; 17:00:44 "Task 4 is done: 72e4c4b…", "The plan has no open task left. Review the pull request.", the same `Usage:` line and the `Run:` line of run 43. The web interface shows the anchor as a link and the tildes without their backslash (screenshot of the user for task 3).
  - gh-aw's comments on pull request 25, the source of the two usage lines: 16:52:55 for run 48353126673 and 17:00:26 for run 48354698332, each 18 to 19 seconds before the end comment of its run. Their footers equal those of the two earlier runs.
  - Pull request 25 after the check: `8dc0b2b` the plan, `91cd33f`, `036db3b`, `d849ea8` "task-3: add line 3 to notes", `72e4c4b` "task-4: add line 4 to notes".
  - No permission change was needed: the read of the comments ran with `pull-requests: read` of `transition_end`.
- The fixture is removed after the check: `fixture.sh … clean 24` closed pull request 25 and issue 24, and `factory/fq-24` is gone from the branch list.
- Not tested for this change beyond the unit tests and the probe: a footer outside the pattern, a failed read on GitHub, a pull request with more than 100 comments, a task run that pushed and ends as blocked.

### Acceptance Coverage

- **T11-AC-01** — partial: verified live. Issue 18: the runs 48310178893, 48311316883, 48312847739 and 48314274539 followed each other without a human, each added one commit `task-1:` to `task-4:` in the order of the plan, the issue carried `factory-status:running` from 13:15:54 to the end of the last run and ended with `factory-status:review`. Tests with the ID in `transition-run.test.mjs`; the chain as a whole has no automated test.
- **T11-AC-02** — partial: verified live. Every task run on the issues 18 and 20 left one comment that names its outcome, the three dispatched runs of each chain included: "Task N is done" with the commit, or the blocked comment with the run link for the runs 48320292517 and 48321719168. Since `d330e20` a run also leaves a start comment. The test with the ID covers five outcomes; a second one covers the usage line in that comment, which the runs 48353126673 and 48354698332 showed on issue 24.
- **T11-AC-03** — partial: verified live. Issue 20: the cancelled run 48320292517 and the timed-out run 48321719168 ended without their commit, the issue got `factory-status:blocked`, no run followed, the commit of task 1 stayed on pull request 21, and `factory:implement` ran task 2 again, in the runs 48321719168 and 48323095688. Test with the ID.
- **T11-AC-04** — partial: verified live. Run 48310371141 of the second label event skipped every job, and the chain continued with the run that waited behind it. Test with the ID for the removal of the command label.
- **T11-AC-05** — partial: verified live for the role check: each of the three dispatched runs validated the actor `lutzleonhardt`. That a run without a successful activation dispatches nothing is read from the `if` of `transition_end` in the lock file; no second account. Tests with the ID for the context and the dispatch call.
- **T11-AC-06** — passed: Test Evidence records the run 48321719168. Its agent job was cancelled by the limit of two minutes, `transition_end` set `factory-status:blocked` and posted the comment with the run link, no run followed, and gh-aw's `conclusion` job failed without filing anything.
- **T11-AC-07** — partial: verified live for eight successful pushes: the pull requests 19 and 21 keep their commits in order, pull request 21 across a cancelled and a timed-out run, and nothing was filed after them. A push that cannot be applied was not provoked; `fallback_as_pull_request: false` and the reporters without an issue are read from the lock file. That no task run replaces its work branch rests on the prompt; see Open Issues.
- **XC-05** (contribution) — the start and the end step stay the only writers of status labels; a task run that goes on changes no status label. Tests of Task 10 with the ID still pass. Live: at the five seconds between two polls issue 18 never showed two status labels.
- **XC-06** (contribution) — three tests with the ID: a run without its result, a finished task without a readable count, a next run that cannot be started. Live: after a cancellation and after a timeout issue 20 carried `factory-status:blocked`, not `factory-status:running`. Not covered: a dispatched run that never reaches `transition_start`, and a forced cancellation.
- **XC-07** (contribution) — the push is limited to pull requests with the title prefix, opens no pull request instead, and its only branches are `factory/fq-*`; nothing marks a pull request as ready. Read from the lock file. Live: pull request 19 is still a draft after four pushes.
- **XC-08** (contribution) — partial: the dispatch names `--ref master`, the checkout stays the default branch, and the work branch is fetched as data. The skills in the working tree after the switch are those of the work branch; the stub loads none (→ Task 13).
- **XC-09** (contribution) — verified live for this task: issue 22, run 48329263715, one draft pull request, 23, with the five-part body and the verdict line of the gate. New against the first slice: the title prefix `[factory] ` and the two comments of the factory in place of gh-aw's.

### Open Issues

- After the switch a task run reads skills from the work branch (→ Task 13)
- A single-task run was not seen on GitHub since gh-aw's link comment is on again without a start comment: by the source, "Pull request created" with the usage footer lands on the issue, and `transition_end` writes no end comment for such a run (→ Task 13, the next live check of a single-task run)
- The push handler has `protected_files_policy: request-review` and protects top-level dot folders; a task that changes `README.md`, `package.json` or a file under `.github/` was not tried (→ Task 13)
- Promoted: a task run is kept from replacing its work branch by its prompt only (→ improvements register)

### Context for Next Task

The interface:

- `node .github/factory/transition-run.mjs end` reads, in addition to Task 10: `AW_CONTEXT` in a dispatched run; `COMMAND`, `GITHUB_ACTOR`, `GITHUB_RUN_ID` and `GITHUB_WORKFLOW_REF` in a run started by a label.
- `endRun(facts, { kind, task, runLink, usage, context }, writer)` → the decision as carried out. `runLink` is the Markdown link to the run, `usage` a string or null. `writer` has `changeLabels`, `comment` and `dispatchTaskRun(context)`.
- `usageOf(commentBodies, runUrl)` → the usage text of gh-aw's comment for that run, or null. `createGitHubAccess(...).readBotComments(pullRequest)` → the bodies of the comments of `github-actions[bot]`.
- `node .github/factory/transition-run.mjs` reads `GITHUB_WORKFLOW` and `GITHUB_RUN_NUMBER` for the name of the run, in both steps.
- `chainContext(env)` → the context of a run; it throws when the context cannot carry a chain. The count is the key `factory_task_run`.
- `createGitHubAccess(...).readFacts()` → `{ labels, pullRequest, planText, commits }`, `commits` as `{ sha, subject }`, oldest first. `dispatchTaskRun(context)` starts `factory-implement.lock.yml` on `master`.
- `decideStart` returns `{ action: 'settle', status, comment }`. `isTaskCommit(subject, taskNumber)` is exported.
- The prompt names `needs.transition_start.outputs.kind`, `task` and `pr_number` directly. A template condition on them does not compile to a late binding; it would move the start job in front of `activation`.

What the live checks showed:

- A task run takes seven and a half to eight minutes from its start to its end, about 17 credits for the first one of a chain. A chain of four needs about thirty minutes. The single-task run on issue 22 took eight and a half minutes and about 22 credits.
- Late binding works for a labeled and for a dispatched run. It shows in the step `Resolve deferred prompt expressions` of the agent job; the prompt printed in `activation` still has the placeholders, by design.
- After a cancellation and after a timeout `detection` still runs, so the end status appears two to three minutes later.
- gh-aw's `conclusion` job fails after a timeout and succeeds after a cancellation; it files nothing in either case.
- The usage figures of a task run stand on the pull request, in gh-aw's "Commit pushed" comment; a custom job that must run after a failed detection cannot read them from the agent job, so `transition_end` copies them from that comment into its end comment.
- How the footer reads, by `messages_footer.cjs` and the glossary of gh-aw `v1.2.2`: the first figure is the AI credits of the agent job, and 1 AIC is 0.01 USD; `⌖` marks the credits of the detection job, a model call of its own; `⊞` is the ambient context, the size of the first request of the run in tokens, counted as its input tokens plus a tenth of its cached tokens. Earlier lines of this log call the last one "the size of the context".
- A second label applied during a chain waits as a run of its own behind the active run, skips every job, and the dispatched run behind it starts next.

Gotchas:

- A plan run (Task 12) ends as blocked in this end step: it supplies no `branchMoved`. Its blocked comment says "Apply `factory:implement` to retry".
- The fetch pattern `factory/fq-*` brings every work branch of the repository into the agent's workspace at depth 1, and into `safe_outputs`.
- `fixture.sh clean` recognizes a fixture by the title of its issue.
- The stand-in for `gh` of this session needs the real `jq`; the entry point passes `--jq` expressions that only `gh` or `jq` can evaluate.
- State of the fork after the checks: `master` at `86c8ebc`, the last code commit, with the later commits of this log and of the usage sentence in `labels.md` on top; issue 22 with `factory-status:review` and the draft pull request 23 from `factory/fq-22`, both open, next to the issues and pull requests the log of Task 10 lists. The fixtures 18, 20 and 24 with their pull requests 19, 21 and 25 are closed and their branches deleted.

### Git State

`git diff --stat`:

```
 .github/factory/labels.md                            |  2 ++
 docs/work/master/task-log/task-11-chain-task-runs.md | 16 ++++++++++------
 2 files changed, 12 insertions(+), 6 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M .github/factory/labels.md
 M docs/work/master/task-log/task-11-chain-task-runs.md
```

HEAD is `d62099d`, the record of the live check, one commit ahead of `origin/master` at `86c8ebc`, the fifth code commit of this task. Changed are `labels.md`, by the sentence on the usage figures, and this log. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`. The handoff file of the session before this one is deleted.

### Sessions

- claude-code 5194b1b3-ff94-47ea-806c-6f88c13b6b78 (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/5194b1b3-ff94-47ea-806c-6f88c13b6b78.jsonl
- claude-code 097a00a5-8194-474a-93f4-03e202f52720 (2026-12-09) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/097a00a5-8194-474a-93f4-03e202f52720.jsonl
