# Task 19.2 — Run the closing run with a stub agent

### Task

Put the closing run that Task 19.1 decides into the workflow `factory-implement`: its agent job starts for the kind `close` and replaces title and body of the pull request with a placeholder, through a new safe output.

### Status

DONE

The workflow, its lock file, the two scripts and the two documents are in the working tree. Nothing is committed and nothing is pushed. No independent review has been performed.

Not done yet: the live checks of instruction 4 and their rows in `results.md`. A label-triggered workflow runs from the default branch, so they need the commits of Task 19.1 and of this task on `origin/master`. Until they ran, every criterion that names a run on GitHub is `partial`. Their results come into this log with a second wrap-up, and land as a second commit, as for Task 18.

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
- `.github/factory/labels.md` (modified) — the section "The closing run"; the table of commands, the table of the ends of a task run, the status diagram, the paragraphs on the outcome, on gh-aw's comment, on starting and retrying, and "Live checks"
- `.github/factory/README.md` (modified) — the intro, the list under "A plan and its chain of task runs" and the section "Labels"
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

### Review Focus

- **Behavior claims:**
  - A run of `factory-implement` whose start step decides the kind `close` starts its agent, and that agent has one way to write: one update of title and body of a pull request whose title starts with `[factory] `.
  - `fixture.sh new` leaves a plan whose only task is open, so that `factory:implement` starts a task run that ends with a dispatched closing run; its printed call of `live-check.sh` waits for two runs.
  - `labels.md` and `README.md` say that `factory:implement` on a plan whose tasks are all done starts a closing run, and that the issue keeps `factory-status:running` from the last task run to the end of the closing run.
- **Plan deviations:**
  - Instruction 2, "A chain is expected to start one run more than its open tasks" → the usage text of `live-check.sh` and the call that `fixture.sh` prints; the script itself counts nothing → it takes the number as an argument. Added: the summary prints the pull request.
  - Instruction 3 names two sections of `labels.md` and "Labels" of `README.md` → more passages of both changed, see Files Modified → they described the end of a chain as it was.
  - Instruction 4, the live checks → not run in this session → they need the push; see Status.
  - Key Locations, `results.md` → not changed yet → no run of this task exists.
  - Key Discoveries, "align the fixture first if the live check uses it" → aligned, and cut from four tasks to one; user.
  - Beyond the block: the live check on issue 35 with a cancelled closing run; user.
  - Size: the briefing named 7 files → 6 so far, plus this log; `results.md` follows.
- **Assumptions / choices:**
  - The agent sends the title and the body as written, without the backticks of their code spans, as the agent of the probe of Task 15 did.
  - `${{ github.event.issue.number }}` in the new section resolves in a dispatched run as in a labeled one: the lock file binds it to `github.event.issue.number || inputs.item_number`, as for the section of a task run.
  - `target: "*"` lets the call reach every pull request with the prefix, not only the one of the issue. That the update goes to the right one rests on the number in the prompt; a wrong number would leave the issue `factory-status:blocked`, because its own pull request lacks the footer, and would change another draft of the factory.
  - `task-run` at the pin `c852292` takes the block of the fixture: its list of stops names nothing the block lacks. No run has tried it.
  - `gh pr view --jq` prints the three strings of the new filter one per line and unquoted, as `jq -r` did on sample data.
- **Scope notes:**
  - The plan and the output of `fixture.sh` changed for everyone who uses it, not only for this live check.
  - No `.mjs` file and no skill changed. The decisions and comments of a closing run are those of Task 19.1.
  - The entry of `docs/improvements.md` on the plan of `fixture.sh` is not ticked: the aligned plan has not been through a run.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the list of kinds and the section "Closing run" — the whole behavior of the agent of a closing run is these lines, and no test runs them.
  - `.github/factory/fixture.sh`, `plan_text` — a hand-written plan block that a real `task-run` has to accept on the first try.
  - `.github/factory/labels.md`, "The closing run" and the status diagram — the statements a maintainer acts on, written before any closing run ran.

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

Not tested: everything on GitHub. No closing run has started, the agent has not read the new section, no chain has run on the new fixture, and the new lines of `live-check.sh` have not called `gh`. The Mermaid diagram of `labels.md` was not rendered.

### Acceptance Coverage

- **T19.2-AC-01** — partial: the decisions by test, `transitions.test.mjs` "T19.1-AC-01: a task run that did the last open task dispatches the closing run" and `transition-run.test.mjs` "T19.1-AC-04: the last task starts the closing run with the context of its chain"; the plan of the fixture gives the same decisions by hand. That the dispatched run starts its agent and the status stays `running` is the live check on a fixture.
- **T19.2-AC-02** — partial: the config of the safe output is read in the lock file, target, prefix and `max: 1`. No run has replaced a title or a body; the live check on issue 32 reads pull request 33 and the other open pull requests.
- **T19.2-AC-03** — partial: by test, `transition-run.test.mjs` "T19.1-AC-03: with its description on the draft it ends as review, with its usage", "… without its description on the pull request it ends blocked" and "… on a pull request that is no draft of the factory it ends blocked". Live: issue 32 for `review`, issue 35 with a cancelled run for `blocked`.
- **T19.2-AC-04** — partial: by test, `transition-run.test.mjs` "T19.1-AC-02: the command on a plan whose tasks are done starts the closing run" and "T10-AC-04: an open pull request without a plan rejects the command with a comment"; the agent job now starts for that kind. Live: issue 32 and issue 37.
- **T19.2-AC-05** — passed: `transitions.test.mjs` "T9-AC-04: after the tenth task run with a task open nothing is dispatched", with `factory-status:your-turn`. No live check is planned: it would take ten task runs.
- **XC-10** (contribution) — by the tests of Task 19.1; the agent job of this task does not write a label. Live with the checks above: no issue keeps `factory-status:running`, the cancelled run included.
- **XC-11** (contribution) — the safe output is limited to pull requests with the prefix and to one update; the tool refuses `state` and `base`, and `draft: false` has no effect, by the log of Task 15. The end step ends a closing run blocked on a pull request that is no draft against `master` with the prefix. Not seen live.
- **XC-13** (contribution) — the agent job and the prompt of a single-task run are unchanged except for the wording of the list of kinds; a pull request without a plan gets no closing run, by test. Not seen live in this task.
- **XC-15** (contribution) — open: the rows of the runs of this task follow with the live checks.

### Open Issues

- The live checks of instruction 4, on issue 32, issue 37, a fixture and issue 35, and their rows in `results.md` (→ Task 19.2, after the push)
- The duration and the AI credits of a closing run are not in `labels.md`; "Live checks" there states a duration for a task run only (→ Task 19.2, with the live checks)
- The entry of `docs/improvements.md` on the plan of `fixture.sh` can be closed once a chain ran on the new fixture (→ Task 19.2, with the live checks)
- From the log of Task 19.1, still open until the first closing run: the end step for the kind `close` has not run, and the footer of a labeled run with ` for #<issue>` was not read from a real body (→ Task 19.2, the live check on issue 32)
- The description is a placeholder (→ Task 20)

### Context for Next Task

For the live checks of this task:

- Local `master` is two commits ahead of `origin/master`, `f4b69f0` and `00079e6`; the commit of this task is the third. All three have to be pushed first.
- The calls, with `<repo>` as `lutzleonhardt/jira-clone-angular`:
  - `./.github/factory/live-check.sh <repo> 32 implement` — one closing run by label; pull request 33 gets the placeholder; `factory-status:review`.
  - `./.github/factory/live-check.sh <repo> 37 implement` — rejected with a comment, no agent.
  - `./.github/factory/fixture.sh <repo> new`, then the call it prints, `… implement plain 2` — a task run and the closing run it dispatches; `fixture.sh <repo> clean <issue>` afterwards.
  - `./.github/factory/live-check.sh <repo> 35 implement cancel` — the closing run is cancelled once the issue is `factory-status:running`; `factory-status:blocked`. Then `… 35 implement` for the retry; `factory-status:review`.
- What shows that the mechanics work is listed in the log of Task 19.1 under "What a live check shows": the three comments and the line `closing` in the job log of `transition_end`.
- A first try of the fixture that ends blocked in its task run says something about the plan block of `fixture.sh`, not about the closing run. The closing run can then still be seen on the issues 32 and 35.

For Task 20:

- The work order of a closing run is the section "Closing run" at the end of the prompt of `factory-implement.md`. It names the pull request through `needs.transition_start.outputs.pr_number` and the issue through `github.event.issue.number`.
- The title the run sends has to start with `[factory] `: nothing adds the prefix, and a pull request without it takes no further update and no further push.
- `update-pull-request` allows one call per run. The body replaces the old one, and gh-aw adds its footer below it; the end step looks for that footer.
- The agent of a closing run has Node, `node_modules` and the casefile CLI, and the work branches are fetched into its workspace, as for a task run. `skills:` has no skill for a closing run.
- The prompt of every kind holds the title and the text of the issue, in the section of the single-task run.

Gotchas:

- `compile.sh` works inside the session sandbox without access to `api.github.com`; the lock file is the same with it.
- `gh pr view` needs a login, so the new lines of `live-check.sh` cannot be tried in the sandbox.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    | 10 ++---
 .github/factory/fixture.sh                   | 37 ++++++++++-------
 .github/factory/labels.md                    | 50 +++++++++++++++--------
 .github/factory/live-check.sh                | 15 +++++--
 .github/workflows/factory-implement.lock.yml | 59 ++++++++++++++++++++++++----
 .github/workflows/factory-implement.md       | 34 +++++++++++++---
 6 files changed, 152 insertions(+), 53 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/fixture.sh
 M .github/factory/labels.md
 M .github/factory/live-check.sh
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
?? docs/work/master/task-log/task-19.2-closing-run-stub-agent.md
```

HEAD is `00079e6`, two commits ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code 89a41269-2ac4-40df-8e61-9710d9497f74 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/89a41269-2ac4-40df-8e61-9710d9497f74.jsonl
