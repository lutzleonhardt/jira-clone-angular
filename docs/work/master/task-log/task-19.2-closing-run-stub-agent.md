# Task 19.2 — Run the closing run with a stub agent

### Task

Put the closing run that Task 19.1 decides into the workflow `factory-implement`: its agent job starts for the kind `close` and replaces title and body of the pull request with a placeholder, through a new safe output.

### Status

DONE

The implementation landed as `4f6e554` and was pushed on the user's go-ahead, together with the commits `f4b69f0` and `00079e6`. On it the live checks of instruction 4 ran on the fork on 2026-12-13, six runs on four issues: a closing run by label on issue 32, a rejected command on issue 37, a task run and the closing run it dispatched on the fixture issue 43, and on issue 35 a cancelled closing run and its retry. Every check ended as expected. Not seen live: a chain that stops at its cap of ten task runs, which stays with its test, and a closing run on a pull request that is no draft of the factory any more.

The record of the checks is in the working tree and not committed: `results.md`, one sentence of `labels.md`, one entry of `docs/improvements.md` and this log. No independent review has been performed.

### Runtime model

The end of a chain, as it stands with this task. The decisions of both transition jobs are Task 19.1's and unchanged.

```mermaid
sequenceDiagram
  participant T as Last task run, transition_end
  participant S as Closing run, transition_start
  participant A as Closing run, agent
  participant O as Closing run, safe_outputs
  participant P as Pull request
  participant E as Closing run, transition_end
  T->>S: dispatch with the context of the chain, the status stays running
  Note over S: or factory:implement on a pull request whose plan has tasks and none open
  S->>A: outputs kind=close and pr_number, the job agent starts for this kind
  A->>O: one call of update_pull_request with the number, a fixed title and a fixed body
  O->>P: replaces title and body when the old title starts with the prefix, gh-aw adds its footer with the link to the run
  E->>P: reads title, body, draft state and base
  alt a draft against master whose title has the prefix, and the body has the footer of this run
    E->>E: review
  else anything else
    E->>E: blocked
  end
```

The agent of a closing run reads nothing and commits nothing. `safe_outputs` skips an update whose target lost the prefix while the tool has answered the agent "success", which is why the end step reads the pull request.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — the `if:` of the job `agent` names the kind `close`; `safe-outputs` gets `update-pull-request` with `target: "*"`, `required-title-prefix: "[factory] "` and `max: 1`; the prompt lists three kinds and has the section "Closing run" with the placeholder
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled from the source by `compile.sh`
- `.github/factory/live-check.sh` (modified) — the usage text of `runs` says one run more than the open tasks; the summary prints title, draft state, base and the first line of the body of the pull request
- `.github/factory/fixture.sh` (modified) — the plan has one task in the form a plan run writes; the printed call of `live-check.sh` expects two runs; the loop over tasks and `task_count` are gone
- `.github/factory/labels.md` (modified) — the section "The closing run"; the table of commands, the table of the ends of a task run, the status diagram, the paragraphs on the outcome, on gh-aw's comment, on starting and retrying, and "Live checks"; after the live checks the durations of a task run and of a closing run
- `.github/factory/README.md` (modified) — the intro, the list under "A plan and its chain of task runs" and the section "Labels"
- `.github/factory/results.md` (modified) — the section of the chain on the fixture issue 43 with the row of its task run; the closing runs of this task under "Left out"
- `docs/improvements.md` (modified) — the entry on the plan of `fixture.sh` is closed
- `docs/work/master/task-log/task-19.2-closing-run-stub-agent.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 19.2; by search the items XC-10, XC-11, XC-13 and XC-15
- `docs/work/master/task-log/task-19.1-closing-run-decision.md` in full, as the predecessor; of `task-15-probe-review-and-closing-run.md` the lines 95 to 112, 236 to 265 and 296 to 359; by search what `task-13.1-task-run-green-path.md`, `task-12.2-plan-run-real-planner.md` and `task-18-review-per-task.md` say on the fixture; the section `Status` of the log of Task 18
- `.github/factory/transitions.mjs` and `run-comments.mjs` in full; of `transition-run.mjs` the lines on the kind `close` and on the count of task runs; `results.md`; `compile.sh`; the head of `.github/skills/factory-task/SKILL.md`
- `git show 4585744:.github/workflows/factory-probe.md`, the probe of Task 15: its `update-pull-request` and how its prompt names the values of the call
- `git show origin/factory/fq-41:docs/work/fq-41/plan.md`, lines 1 to 75: the form of a plan a plan run wrote
- `unattended/task-run/SKILL.md` of the kit at the pin `c852292`, read through the API of GitHub: its phase Brief and the list `## What stops a run`
- `docs/improvements.md` — the entry on the plan of `fixture.sh`
- A search for stale sentences on the end of a chain also printed single lines of the three specs under `docs/specs/`; nothing of them went into the change
- On the fork, for the live checks, through the API without a login: the six runs and the jobs of the cancelled one, the label events of issue 43, the comments of the issues 32 and 43, the rename events of pull request 33, the bodies of the pull requests 33, 36 and 44, the list of open pull requests before the first check and after the checks, the commit `eb0d543` and the task log it added
- With a login: the artifact `agent` of the runs 49148400651, 49149834261, 49150531620 and 49151725255 (`agent_usage.json`, `agent-session.jsonl`), the artifact `usage` of run 49149834261 (`agent/token_usage.jsonl`), the job logs of the runs 49148400651, 49149834261 and 49150531620, and the log of the job `transition_end` of the cancelled run 49151380711

### Key Decisions

Decided by the user, who approved the three recommendations of the briefing:

- **The chain for T19.2-AC-01 runs on a fixture, and the fixture is aligned first.** Its plan said "Change no other file" and had no acceptance, while a task run commits the log of its task and works with AC IDs. Rejected: a small planned issue, which costs a plan run, has no fixed number of tasks and leaves the fixture stale.
- **The fixture has one task instead of four.** A task run with its review took 65.5 and 112.3 AI credits in Task 18. One task is a chain already, because its task run dispatches the closing run, and the dispatch from task run to task run was seen on issue 41 on 2026-12-13.
- **A further live check on issue 35:** cancel a closing run, expect `factory-status:blocked`, then apply `factory:implement` again and expect `factory-status:review`. It shows the second half of T19.2-AC-03 and the retry, and runs the end step of a closing run on a pull request without its footer. Issue 37, whose pull request has no plan, shows the rejection of T19.2-AC-04.
- **The live checks come after the commit and the push,** each push and each label with the user's go-ahead.

Made while building:

- **The prompt calls the update "the real update of this run"** and the body a placeholder. gh-aw's part of the prompt forbids safe outputs for probing; the log of Task 15 has that gotcha. The values of the call stand in code spans, as in the probe, whose title arrived without the backticks.
- **`update-pull-request` gets no `title:` and no `body:` key.** The compiled handler config has `allow_title` and `allow_body` as `true` without them.
- **The `if:` of the job `agent` is a folded scalar** with one kind per line. The compiler writes the same condition into the lock file.
- **Nothing is skipped for a closing run before the agent.** Node, `npm ci` and the casefile CLI are set up as for every kind, although the placeholder needs none of them. A condition per kind on those steps would be a guess at what Task 20 needs.
- **`fixture.sh` lost its loop and `task_count`,** instead of keeping both with the value 1. Rejected: an argument for the number of tasks, which has no caller.
- **The block of the fixture has Instructions, Acceptance with one ID, a quick functional check and Key Locations.** It says that the task changes no behavior and needs no test, so that the run does not look for one. The quoted clause on commit and log that a plan run puts into the preamble is not copied: `task-run` knows it without the plan.
- **`live-check.sh` prints the pull request,** beyond instruction 2: T19.2-AC-02 is read from title, draft state and base, and "Repeatable steps as scripts" holds for that read. The first line of the body is enough to tell the placeholder; the footer is judged by the end step, whose job log has the line `closing`.
- **`live-check.sh` computes no number of runs.** It does not know the plan of an issue; the number stays an argument, and `fixture.sh` prints the call with it.
- **`labels.md` gets a section of its own for the closing run,** with a table of its ends like the plan run and the task run have. In the table of commands, "without a plan" and "a plan that names no task" share one row: both commands are rejected for both.
- **`labels.md` names a third cause that stops a chain:** a task run that cannot tell which task run of its command it is. The page never had it, and since Task 19.1 it also holds for the last task run.
- **`labels.md` says "eight to twelve minutes" for a task run with its review,** from the two runs of Task 18. The duration of a closing run is not known yet and not stated.
- **`README.md` changes outside its section "Labels":** "It ends with `factory-status:review` after the last task" would be false.
- **`results.md` is untouched** until a run of this task exists.

— session 2026-12-13, after the commit `4f6e554`

Decided by the user:

- **The push of the three commits, then the checks in two stages:** first issue 32 and issue 37, which cost one run with an agent; the fixture and issue 35 only after issue 32 had ended `factory-status:review`.
- **The fixture is removed once its chain was read.**

Made while recording:

- **The closing runs of this task are no rows of `results.md`.** The page counts a run as real when its agent was to start on the final skill of its stage, and it lists runs with a stub under "Left out". The four closing runs stand there, with their runs, durations and credits. The task run on the fixture is a row: its agent ran `factory-task` and `task-run` with a review. The Key Locations say "the rows of the live checks"; read by the rule of the page that is this one row. The user has not confirmed this reading.
- **The entry of `docs/improvements.md` on the plan of `fixture.sh` is closed,** now that a chain ran on the new plan. This supersedes the scope note of the first wrap-up that left it open.
- **`labels.md` states the duration of a closing run,** six to seven minutes, and that of a task run with its review as seven to twelve, with the run on the fixture. This supersedes "not known yet and not stated" above.

### Review Focus

- **Behavior claims:**
  - A run of `factory-implement` whose start step decides the kind `close` starts its agent, and that agent has one way to write: one update of title and body of a pull request whose title starts with `[factory] `. Seen in three runs, each with exactly one tool call.
  - The last task run of a chain leaves `factory-status:running` and dispatches the closing run, and the issue gets `factory-status:review` when the closing run has ended. Seen on the fixture issue 43, whose plan `fixture.sh new` wrote.
  - A closing run that ends without its description leaves `factory-status:blocked`, and `factory:implement` runs it again. Seen on issue 35.
- **Plan deviations:**
  - Instruction 2, "A chain is expected to start one run more than its open tasks" → the usage text of `live-check.sh` and the call that `fixture.sh` prints; the script itself counts nothing → it takes the number as an argument. Added: the summary prints the pull request.
  - Instruction 3 names two sections of `labels.md` and "Labels" of `README.md` → more passages of both changed, see Files Modified → they described the end of a chain as it was.
  - Instruction 4 names two live checks and two free issues → four checks: issue 32, issue 37 for the rejection, a fixture, and issue 35 with a cancelled closing run and its retry; user.
  - Key Locations, `results.md`, "the rows of the live checks" → one row, of the task run; the closing runs under "Left out" → the rule of the page for runs with a stub; session, not confirmed by the user.
  - Key Discoveries, "align the fixture first if the live check uses it" → aligned, and cut from four tasks to one; user.
  - Size: the briefing named 7 files → 7, plus `docs/improvements.md` and this log.
- **Assumptions / choices:**
  - `target: "*"` lets the call reach every pull request with the prefix, not only the one of the issue. That the update goes to the right one rests on the number in the prompt; a wrong number would leave the issue `factory-status:blocked`, because its own pull request lacks the footer, and would change another draft of the factory. In the three runs the update went to the pull request of the issue, and no other open pull request changed.
  - Four assumptions of the first wrap-up held in the live checks, and Test Evidence has each: the agent sends title and body as written, without the backticks of their code spans; the number of the issue resolves in a dispatched run; `task-run` at the pin `c852292` takes the block of the fixture; `gh pr view --jq` prints the three strings of the new filter one per line.
- **Scope notes:**
  - The plan and the output of `fixture.sh` changed for everyone who uses it, not only for this live check.
  - No `.mjs` file and no skill changed. The decisions and comments of a closing run are those of Task 19.1.
  - The placeholder replaced the bodies of the pull requests 33 and 36 on the fork; the body of pull request 33 held `Fixes #32` before.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the list of kinds and the section "Closing run" — the whole behavior of the agent of a closing run is these lines, and no test runs them.
  - `.github/factory/results.md`, the new section and "Left out" — whether the closing runs with the placeholder belong there or in rows.
  - `.github/factory/labels.md`, "The closing run" and the status diagram — the statements a maintainer acts on.

### Test Evidence

All commands ran on 2026-12-13 in the session sandbox, on the final state unless noted.

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for `compile` and for `validate`. Run three times: without access to `api.github.com`, with it, and once more after the last edit of the source. The lock file of the first two runs is identical byte for byte, and the third run changed neither lock file (`sha256sum -c`). `factory-plan.lock.yml` has no diff.
- Read in the new lock file: the condition of the job `agent` ends with `|| needs.transition_start.outputs.kind == 'close'`; the handler config has `"update_pull_request":{"allow_body":true,"allow_title":true,"max":1,"required_title_prefix":"[factory] ","target":"*","update_branch":false,"update_branch_stacks":true}`; the tool list of the prompt names `update_pull_request`.
- `node --test .github/factory/*.test.mjs` → `tests 159`, `pass 159`, `fail 0`; unchanged, no `.mjs` file changed.
- `bash -n` on `live-check.sh` and `fixture.sh` → no error. `shellcheck` is not installed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Checked by hand, each with a one-off command that left no file:

- `plan_text` of `fixture.sh`, evaluated alone for issue 99: the plan prints as intended. `planProgress` of `transitions.mjs` finds one task, "Add a line to the notes". On that text `decideStart` gives the task run for task 1; `decideEnd` after a commit `task-1: …` gives `factory-status:running` with `nextRun: {kind: 'close'}`; the dispatched start gives the kind `close`.
- The filter of the new summary of `live-check.sh`, with `jq -r` on a sample object whose body has `\r\n` line ends: three lines, `title: …`, `draft: true  base: master` and `body, first line: …` without the `\r`.

Temporary probes:

- `unattended/task-run/SKILL.md` of the kit at the pin, fetched through `gh api` into `$TMPDIR` to read what a plan block has to hold. The file is removed.
- Two copies of lock files and a file of checksums under `$TMPDIR`, for the comparisons above. They are removed.

Not tested at that point: everything on GitHub. The live checks below ran it.

— session 2026-12-13, after the commit `4f6e554`

The live checks, on the fork, on 2026-12-13. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Each watch is one call of `./.github/factory/live-check.sh`; the push and the `gh` calls that need a login ran outside the session sandbox. Every run ran the workflow of `origin/master` at `4f6e554`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `32 implement` | 49148400651 | `issues` | close | 6.1 min | 13.5 | `factory-status:review` |
| `37 implement` | 49149111109 | `issues` | none: rejected | about 1 min | none | unchanged, `factory-status:review` |
| `43 implement plain 2` | 49149834261 | `issues` | task 1 | 7.1 min | 62.8, of them 27.9 the reviewer | stays `factory-status:running` |
| | 49150531620 | `workflow_dispatch` | close | 6.4 min | 13.4 | `factory-status:review` |
| `35 implement cancel` | 49151380711 | `issues` | close, cancelled | 2.8 min | not read | `factory-status:blocked` |
| `35 implement` | 49151725255 | `issues` | close | 6.8 min | 13.4 | `factory-status:review` |

"Duration" is the time from the creation of a run to its last update, the credits those of `agent_usage.json`.

Issue 32, pull request 33:

- The issue went from `factory-status:review` to `factory-status:running` and back to `factory-status:review`; all eight jobs succeeded.
- Job logs: `decision: {"action":"run","kind":"close"}` in `transition_start`; in `transition_end` `closing: {"descriptionWritten":true,"factoryDraft":true}`, then `decision: {"status":"factory-status:review","nextRun":null,"comment":null}`. This is the first run of the end step for the kind `close`.
- The session has one tool call, `safeoutputs-update_pull_request`.
- Pull request 33: at 18:46:47 `github-actions[bot]` renamed it from "[factory] Plan of issue 32" to "[factory] Closing run of issue #32". Its body is the sentence of the placeholder, then `> Generated by [Factory implement](<run url>) for #32 · copilot · sonnet55 · \~14 AIC · ⌖ \~1 AIC · ⊞ 5.5K · [◷](<link to a search>)`, the line `> <sub>Add label <em>factory:implement</em> to run again</sub>` and two HTML comments. It is a draft against `master`. This is the footer of a labeled run with ` for #<issue>`, which the log of Task 19.1 left to read.
- Before the run the body was "Holds the plan of issue #32.", a line `- Fixes #32` and the footer of the plan run.
- The six other open pull requests, 42, 38, 36, 23, 17 and 11, have the same `updated_at` after the run as before.
- Comments on the issue: "Started the closing run." with the link to the run, then "The closing run wrote the description of pull request #33. Review the pull request." with `Usage: copilot · sonnet55 · \~14 AIC · ⌖ \~1 AIC · ⊞ 5.5K` and the link.

Issue 37, pull request 38, which has no plan:

- `transition_start` and `transition_end` succeeded; `agent`, `detection`, `safe_outputs` and `conclusion` were skipped.
- Comment: "The factory started no run: the open pull request of this issue has no plan, so there is no task to implement and no plan to update. …". The command label is gone, the status label and pull request 38 are unchanged.

The fixture issue 43, pull request 44, branch `factory/fq-43` from `master` at `4f6e554`:

- Label events of the issue: 18:55:09 `factory:implement` set, 18:55:48 removed, 18:56:02 `factory-status:running` set; then nothing until 19:07:43, when `factory-status:review` was set and `factory-status:running` removed.
- The task run: `decision: {"action":"run","kind":"task","task":{"number":"1","title":"Add a line to the notes"}}`, and at its end `decision: {"status":"factory-status:running","nextRun":{"kind":"close"},"comment":null}`. Its comment: "Task 1 is done: eb0d543…", the link to the log, "The plan has no open task left. The closing run starts by itself and writes the description of the pull request.", the usage and the link to the run.
- The commit `eb0d543`, "task-1: Add a line to the notes", adds `docs/work/fq-43/notes.txt` with one line and `docs/work/fq-43/task-log/task-1-add-notes-line.md`, 1,376 bytes. The log has the verdict line of a green gate, `Own decisions` and `Review findings` with `none`, and T1-AC-01 as passed. The hand-written block of the fixture went through `task-run` on its first try.
- The session of the task run has the events `subagent.started` and `subagent.completed` for `general-purpose` on `claude-opus-5.5`. `token_usage.jsonl`: 5 requests on `claude-opus-5.5` with 27.9 credits, 17 on `claude-sonnet-5.5` with 34.8.
- The closing run was created at 19:01:46, before the run of the task had its last update at 19:02:16, and waited as `pending` in between. Its job logs have the same three lines as on issue 32, and its session has one tool call. The footer of the body of pull request 44 has no ` for #<issue>`, as for a dispatched run.
- Pull request 44 afterwards: "[factory] Closing run of issue #43", a draft against `master`, with the commits `cee4b45` and `eb0d543`.
- `fixture.sh <repo> clean 43` closed pull request 44 and issue 43; the ref `factory/fq-43` answers 404.

Issue 35, pull request 36:

- The cancelled run: `factory-status:running` at 19:10:40, cancelled by the script at 19:10:41. The jobs `agent` and `safe_outputs` are cancelled; `detection`, `transition_end` and `conclusion` succeeded. Log of `transition_end`: `closing: {"descriptionWritten":false,"factoryDraft":true}`, then `decision: {"status":"factory-status:blocked","nextRun":null,"comment":null}`. Comment: "This run ended without its description on the open pull request of this issue, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry." Pull request 36 kept its title "[factory] Plan of issue 35" and its `updated_at` of 2026-12-11.
- The retry: `factory-status:blocked`, then `factory-status:running`, then `factory-status:review`; all eight jobs succeeded and the session has one tool call. Pull request 36 is "[factory] Closing run of issue #35", a draft against `master`, and its body has the footer of the run with ` for #35`.

At the end the issues 32, 35, 37 and 41 carry `factory-status:review`. Of the open pull requests only 33 and 36 changed, once each.

On the scripts, seen in these calls:

- The new summary of `live-check.sh` printed title, draft state, base and the first line of the body in every check.
- `gh` writes a hint on `gh event listen` to its error stream after each read of a pull request in a script; it stands in the summary twice when both streams go to one file.

On the final state of the tree, which differs from `4f6e554` in four Markdown files only: `casefile check` → `no checks in …/docs/checks`, exit 0. The tests of the scripts were not run again; no file they read changed.

Temporary files: the artifacts and job logs of the runs lie under `$TMPDIR/run-<run>/`, outside the repository, as do the outputs of the six watches in the job directory of the session.

Not tested: a chain that stops at its cap, live; a closing run on a pull request without the prefix or the draft state, live; the Mermaid diagram of `labels.md` was not rendered.

### Acceptance Coverage

- **T19.2-AC-01** — passed: by test, `transitions.test.mjs` "T19.1-AC-01: a task run that did the last open task dispatches the closing run" and `transition-run.test.mjs` "T19.1-AC-04: the last task starts the closing run with the context of its chain"; and live on issue 43: run 49149834261 ended with `nextRun: {"kind":"close"}`, run 49150531620 started by `workflow_dispatch` as the kind `close`, and the issue has no label event between `factory-status:running` at 18:56:02 and `factory-status:review` at 19:07:43.
- **T19.2-AC-02** — partial: verified live, no automated test replaces a title. The runs 49148400651, 49150531620 and 49151725255 each replaced title and body of the pull request of their issue, 33, 44 and 36. Each is an open draft against `master` afterwards whose title starts with `[factory] `, and of the other open pull requests none has a later `updated_at`.
- **T19.2-AC-03** — passed: by test, `transition-run.test.mjs` "T19.1-AC-03: with its description on the draft it ends as review, with its usage", "T19.1-AC-03: without its description on the pull request it ends blocked" and "T19.1-AC-03: on a pull request that is no draft of the factory it ends blocked"; and live: `factory-status:review` after the three runs with `descriptionWritten: true`, `factory-status:blocked` after the cancelled run 49151380711 with `descriptionWritten: false`. A pull request that is no draft of the factory was not seen live.
- **T19.2-AC-04** — passed: by test, `transition-run.test.mjs` "T19.1-AC-02: the command on a plan whose tasks are done starts the closing run" and "T10-AC-04: an open pull request without a plan rejects the command with a comment"; and live: the closing runs by label on the issues 32 and 35, the rejection with its comment on issue 37.
- **T19.2-AC-05** — passed: `transitions.test.mjs` "T9-AC-04: after the tenth task run with a task open nothing is dispatched", with `factory-status:your-turn`. Not seen live: it would take ten task runs.
- **XC-10** (contribution) — live: no issue kept `factory-status:running` after its last run, neither after the dispatched closing run on issue 43 nor after the cancelled one on issue 35.
- **XC-11** (contribution) — live for what a closing run does: the three pull requests stayed open drafts with the prefix, and no other pull request changed. That the end step ends blocked on a pull request without the prefix or the draft state is by the tests of Task 19.1.
- **XC-13** (contribution) — live for a pull request without a plan: issue 37 got no closing run. A single-task run on an issue without a pull request was not part of the checks; its section of the prompt is unchanged.
- **XC-15** (contribution) — the task run 49149834261 is a row of `.github/factory/results.md`. The four closing runs stand under "Left out" with their figures, see Key Decisions.

### Open Issues

- The description is a placeholder (→ Task 20)
- The placeholder replaced a body with the line `Fixes #32` on pull request 33, so a merge no longer closes the issue. Pull request 36 began with the same sentence as 33; its old body was not read in full before the run. The description of a closing run has to name the issue in that form again (→ Task 20)
- Whether the closing runs with the placeholder stay under "Left out" of `results.md` or become rows is the user's call; the closing runs with a real description are rows either way (→ Task 20)

### Context for Next Task

The interface Task 20 builds on:

- The work order of a closing run is the section "Closing run" at the end of the prompt of `factory-implement.md`. It names the pull request through `needs.transition_start.outputs.pr_number` and the issue through `github.event.issue.number`; both resolved in a labeled and in a dispatched run.
- The title the run sends has to start with `[factory] `: nothing adds the prefix, and a pull request without it takes no further update and no further push.
- `update-pull-request` allows one call per run. The body replaces the old one, and gh-aw adds its footer below it; the end step looks for that footer.
- The agent of a closing run has Node, `node_modules` and the casefile CLI, and the work branches are fetched into its workspace, as for a task run. `skills:` has no skill for a closing run.
- The prompt of every kind holds the title and the text of the issue, in the section of the single-task run.

Measured, as the floor of a closing run: with one tool call and nothing read it took 6.1 to 6.8 minutes and 13.4 to 13.5 AI credits, in three runs. A task run with its review on a task that changes no code took 7.1 minutes and 62.8 credits.

State of the fork after the checks:

- `origin/master` is at `4f6e554`. The record of the checks is local and not committed.
- The issues 32 and 35 carry `factory-status:review`; their pull requests 33 and 36 have the title and the body of the placeholder. `factory:implement` on either runs the closing run again, which makes them targets for a live check of the description: 33 holds five task commits with their logs, 36 three.
- Issue 41 with pull request 42 is untouched: "[factory] Plan of issue 41", with the body of its plan run.
- Issue 37 with pull request 38 is untouched. The fixture issue 43 and pull request 44 are closed, and the branch `factory/fq-43` is deleted.

Gotchas:

- The dispatched closing run is created while the run of the last task is still open; it waits as `pending` until that run has ended. `live-check.sh` shows both runs open for some seconds.
- `gh run view <run> --log` fails with "log not found: <job id>" for a run with a cancelled job; `gh run view --job <job id> --log` reads the log of one job.
- `compile.sh` works inside the session sandbox without access to `api.github.com`; the lock file is the same with it.
- `gh pr view` needs a login, so the summary of `live-check.sh` cannot be tried in the sandbox.

### Git State

`git diff --stat`:

```
 .github/factory/labels.md                          |   2 +-
 .github/factory/results.md                         |  11 ++
 docs/improvements.md                               |   2 +-
 .../task-log/task-19.2-closing-run-stub-agent.md   | 184 ++++++++++++++-------
 4 files changed, 137 insertions(+), 62 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/labels.md
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-19.2-closing-run-stub-agent.md
```

HEAD is `4f6e554`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code 89a41269-2ac4-40df-8e61-9710d9497f74 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/89a41269-2ac4-40df-8e61-9710d9497f74.jsonl
