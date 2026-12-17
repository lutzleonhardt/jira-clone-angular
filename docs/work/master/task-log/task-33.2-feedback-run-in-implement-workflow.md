# Task 33.2 — Run the feedback run in the implement workflow

### Task

Put the feedback run that Task 33.1 decides into the workflow `factory-implement`: its agent starts for the kind `feedback`, follows the stage skill `factory-plan` with the kit's `plan-run` as a later plan run does, and takes its proposals as decided, because the tasks start without a human reading the plan.

### Status

DONE

All five instructions of the block are done. The workflow part, instructions 1 to 4, landed as `170e84c`, which was pushed on the user's go-ahead together with the commit of Task 33.1, `83ea380`.

On that commit the four live checks of instruction 5 ran on the fork on 2026-12-17, nine runs in all: three checks on the fixture issue 67 with pull request 68, one on issue 55 with pull request 57. A plan with an open task and a comment on the issue got its plan changed first and its task run and closing run after it. A comment that asks for nothing was named in the plan, added no task, and the closing run followed. Without a new comment the command started the closing run alone. A comment on a line of pull request 57, in a submitted review, gave the finished plan a Task 10, which landed as a commit, and the description was written again. Every command ended `factory-status:review` without a further one.

One criterion was not shown, T33.2-AC-05. The feedback run on issue 55 chose two things its comment leaves open, the words on the card and that a remaining time of 0 shows, and wrote both into the decision of the comment. The plan has no entry that ends with `From: run`, and the description lists the choice under "Decided in comments". The cause is how `plan-run` at the pin reads its rule, and the fix is the kit's; see "What the runs show, for the kit" in Test Evidence.

Not shown by a run either: an open question of an earlier plan run under a feedback run, a feedback run that ends blocked, a failed dispatch after one, a feedback run on a plan that names no task, and a round with more than one appended task. The rows of `results.md` and this record are in the working tree and not committed. No independent review has been performed.

### Runtime model

`factory:implement` by label on a pull request with a plan and an unread comment, from this task on. New against the model in the log of Task 33.1 is the agent of the feedback run and the head of the work branch that the start job hands to the end job.

```mermaid
sequenceDiagram
  participant H as Human with write access
  participant S as transition_start
  participant A as Agent, factory-plan then plan-run
  participant G as GitHub tool, through the gateway
  participant E as transition_end
  participant N as Next run of the chain
  H->>S: applies factory:implement to the issue
  S->>S: counts the unread comments, more than 0: kind feedback
  S->>A: outputs kind and pr_number, in the prompt
  S-->>E: output head, as HEAD_BEFORE through env
  A->>A: loads factory-plan and plan-run, then switches to the work branch
  A->>G: issue_read and pull_request_read, as a later plan run
  A->>A: plan-run with the comments and the line "Plan reader: nobody"
  A->>A: every proposal becomes a decision that ends with "From: run", no open question
  A->>G: push_to_pull_request_branch, one commit "plan: change the plan of issue n"
  E->>E: compares the head of the work branch with HEAD_BEFORE
  alt the head is the same, or the pull request or its plan is gone
    E->>E: blocked, nothing is dispatched
  else a new head, the plan has an open task
    E->>N: dispatch of the first task run, running stays
  else a new head, the plan has tasks and none open
    E->>N: dispatch of the closing run, running stays
  else a new head, the plan names no task
    E->>E: review, nothing is dispatched
  end
  N->>N: a task run and the closing run read no comment
```

The agent of a feedback run and the agent of a plan run follow the same skill and differ in one value of their prompt, the plan reader. What the end job decides is unchanged since Task 33.1; this task gives it the head of the start.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — `skills:` gets the stage skill `factory-plan` and the kit's `plan-run`, and its four kit entries name the commit `8d5f4c4`; the `if:` of the job `agent` names the kind `feedback`; `transition_start` declares the output `head` and `transition_end` gets it as `HEAD_BEFORE`; the prompt names four sections and has the new one, "Feedback run"; three comments
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled: the two new skill installs, the pin, the condition of the agent job, the output and the variable, the hashes of the metadata
- `.github/workflows/factory-plan.md` (modified) — the pin of `plan-run` moves to `8d5f4c4`
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled: the pin and the hash of the front matter
- `.github/skills/factory-plan/SKILL.md` (modified) — the skill serves a plan run and a feedback run; step 4 hands `plan-run` the line `Plan reader: nobody` when the prompt names that plan reader, and only then
- `.github/skills/factory-close/SKILL.md` (modified) — an entry of `## Decisions` that ends with `From: run` is a decision of a run: it has no line under "Decided in comments" and one under "Decisions to confirm", with the words `Decided by a feedback run.`, its tasks and the link to the plan
- `.github/factory/live-check.sh` (modified) — the head comment on the argument `runs`: one more run while a comment is unread
- `.github/factory/labels.md` (modified) — the table of the labels and "What a command starts"; the new section "The feedback run"; in "The plan run" the two ways of feedback and the form of a decision of a run; one clause each in "The chain of task runs" and "The closing run", two rows of its table; one line of the status diagram and two sentences below it; "Live checks"
- `.github/factory/README.md` (modified) — "A plan and its chain of task runs"; "Asking for a change on a finished pull request", rewritten around the two ways; one sentence each in "After a blocked task run" and "Labels"; "The casefile kit"; one row of "Parts"
- `docs/improvements.md` (modified) — three new entries, see Open Issues
- `.github/factory/results.md` (modified) — the stage `feedback` in "How to read a row"; two sections of the fourth slice with the nine runs of the live checks
- `docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 33.2; the headings of the tasks; by search the lines of XC-16 to XC-24
- `docs/work/master/task-log/task-33.1-feedback-run-decision.md` in full, as the predecessor; of `task-32-plan-run-reads-pull-request-comments.md` the head to Review Focus, the Open Issues and the Context for Next Task; of `task-25-probe-comments-a-run-reads.md` the Open Issues and the Context for Next Task; by search the lines on the compiler in the logs of Tasks 29 and 32; the first version of the log of Task 32, at `a5857bc`, for the form of a log before its live check
- `.github/workflows/factory-plan.md` in full; both lock files by search, for the tools and the toolsets of the GitHub server
- `.github/factory/transition-run.mjs`, the head, the outputs of the start step, `endRun`, `chainContext` and `endedRunOf`; `transitions.mjs` by search; `plan-blocks.mjs`, `casefile-cli.sh`, `compile.sh` and `live-check.sh` in full; the head of `fixture.sh`; of `models.md` the head and "Before a model is named"
- `.github/factory/labels.md` and `.github/factory/README.md` in full
- The kit, local clone `~/projects/skill-kit-agentic-workflow`: the log of the commits from `863a85a` to `8d5f4c4`, the diff of `unattended/plan-run/SKILL.md`, `task-run/SKILL.md` and `task-quality/SKILL.md` between the two, the inputs of `plan-run` at `8d5f4c4`, and by search the preamble of its plan on the test points and the consumers of its Tasks 12 and 13
- On GitHub, without a login: the heads of the branches `unattended-skills` and `main` of the kit's repository

- `.github/factory/results.md` — "How to read a row" and the sections of the fourth slice; `fixture.sh` in full
- On the fork, for the live checks, through the API: the files and the diff of pull request 57 before the check; the plan and the creation log of `factory/fq-67` after the first and the second command, its task log and its notes file; the plan, the creation log and the log of Task 10 of `factory/fq-55`; the commits `e4b6f48`, `890cf70`, `3e16e81`, `2304901` and `1cc7017`; the comments of the issues 67 and 55 and of pull request 68; the descriptions of the pull requests 68 and 57
- With a login: the logs of the jobs `transition_start` and `transition_end` of the nine runs, and from `gh aw audit` of the three runs of the first check and the three of the fourth `agent_usage.json`, `detection/detection_usage.json`, `agent-session.jsonl`, `mcp-logs/mcp-gateway.log` and `skill_inventory.json`

### Key Decisions

Decided by the user, with the go-ahead on the briefing, which named five recommendations:

- **The pin of the kit moves to `8d5f4c4` in both workflows.** The user named the commit at the start of the task, from the kit's session: it is the one for the playground's Tasks 33.2 and 34. `factory-implement` needs it for the line `Plan reader: nobody`, and `casefile-cli.sh` refuses a workflow whose entries name two commits, so its three other kit skills move as well. `factory-plan` moves too: otherwise two versions of `plan-run` write the same plan. What comes with the pin: `factory:plan` writes a line `Visual check` into every task block it writes from now on, which is for Task 34, and `task-run` and `task-quality` are those of the kit's Task 9.1. Rejected: the pin in `factory-implement` alone.
- **The closing skill gets a rule for a decision of a run,** although the Key Locations do not name `factory-close`. T33.2-AC-05 asks that the description lists such a decision, and the skill built a link from what follows `From:`. A decision of a run stands under "Decisions to confirm", because no human made it. Rejected: a line under "Decided in comments" without a link, which is a wrong heading for it.
- **`transition_start` of `factory-implement` declares no output `unread_comments`.** Instruction 1 says that the start job hands on the count. Since Task 33.1 the end of a feedback run reads none, and the prompt names none. The output `head` is the one the end job needs.
- **The model of a feedback run stays the one of its workflow,** `claude-sonnet-5.5`, where a plan run of `factory-plan` takes `auto`. `labels.md` says so in the new section.
- **`live-check.sh` keeps its logic.** Its head comment and `labels.md` say that a feedback run is one run more. How many tasks a feedback run appends is not known before it ends, and the Key Discoveries give the way for a long chain: a loop of its own on the status label.

Made while building:

- **The plan reader is a value of the prompt, and the skill knows no third kind.** The section "Feedback run" names `Kind of plan run: later` as a fixed word and `Plan reader: nobody`; the stage skill hands the line to `plan-run` when the prompt names it, and only then. The prompt of `factory-plan` names no plan reader, so a plan run keeps its open questions. The output `plan_run` of the start step stays empty for a feedback run, as Task 33.1 left it.
- **The spec of a feedback run is the `<issue>` block of the section "Single-task run".** The new section points at it and says that nothing else of that section applies, and the list of kinds at the top says the same. The Key Discoveries name the block as the place every run has the text. Rejected: a section of its own for the text of the issue, which changes the prompt of the three other kinds, and a second copy of the text.
- **The line of a decision of a run in a description:** `- Plan: <what holds> Decided by a feedback run. (<its tasks>, [plan](…#decisions))`. It starts with `Plan:` as the open questions do and stands between them and the choices of the plan runs. Only a feedback run gives `plan-run` the line, so the words name it.
- **"Decided in comments" is left out when no entry is left to list,** which covers a plan whose decisions are all replaced or all of a run.
- **`plan-blocks.mjs` is unchanged.** For an entry that ends with `From: run` it finds no link of a comment and keeps the words as the end of the text, so the end comment of a later plan run shows the decision without a link. `labels.md` says so; the register has the entry.
- **The steps under `pre-agent-steps` are unchanged.** A feedback run installs Node and `node_modules` and uses neither, as a closing run does; the install of the CodeScene CLI was limited to the kind `task` before. The register has the entry.
- **`models.md` is unchanged.** It names the agent of a task run and of a single-task run; the register has the entry.
- **The status diagram of `labels.md` got one more line on the edge that stays `running`.** The end of a feedback run on a plan without a task, `review`, is not drawn. The diagram as a whole is the work of Task 34.5, by its title.
- **The documents changed in more places than the block names,** each where a sentence had become false or incomplete: of `labels.md` also the table of the labels, "The chain of task runs", "The closing run", "Status of an issue" and "Live checks"; of the README also "After a blocked task run", "Labels" and "The casefile kit".
- **No test was added.** The task changes a workflow source, two skills and documents; the decision and the wiring of the end step have their tests since Task 33.1.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

— session 2026-12-17, after the commit `170e84c`

Decided by the user:

- **Commit, push, the comments of the live checks and the four commands with one go-ahead,** given on the commit plan, which showed the three texts and the steps. The session posted the comments under the login of the user, as in Tasks 29 to 32.
- **Three of the four checks ran on a fixture of `fixture.sh`,** issue 67, and one on issue 55: a plan with an open task, a comment that asks for nothing and a command without a new comment need no real work, and a round on the fixture costs a third of one on issue 55.
- **T33.2-AC-05 is recorded as not shown, and no second round was run for it.** The session proposed that: the run did take its proposal as decided and wrote it where the rule of `plan-run` does not put it, so another comment would meet the same reading. The finding goes to the kit.

Made while recording:

- **The review of the fourth check has no text.** The API takes a review of the kind `COMMENT` with one comment on a line and no `body`. So one comment was unread, and the list of reviews has a second review of the owner, without a text.
- **The comment of the fourth check stands on line 31 of `issue-card.component.ts`,** the getter of the estimate, and not on line 24 of the template, where the resolved thread of Task 32 stands.
- **The fixture was closed after its third command,** with `fixture.sh clean`: pull request 68 and issue 67 are closed and the branch `factory/fq-67` is deleted. Its plan, its logs and its description were read before that; the commits stay reachable through the pull request.
- **A feedback run is the stage `feedback` in `results.md`,** a fifth value in "How to read a row".
- **What an agent read is taken from its session log and from the log of the gateway,** for six of the nine runs. The closing runs of the second and the third command were not fetched: their credits are the figures of the footer.
- **The thread on line 31 stays unresolved on GitHub,** as the one on line 36 does: the factory answers in no thread and resolves none.
- **The record is a commit of its own,** as for the Tasks 27 to 32.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - `factory:implement` on an open pull request with a plan and an unread comment starts a feedback run whose agent changes the plan in one commit, and the task runs and the closing run follow without a command: shown with an open task on issue 67 and with a finished plan on issue 55, where `factory-status:running` stood from 10:03:38 to 10:27:13 UTC.
  - Without an unread comment the command starts no feedback run: on issue 67 the start job counted 0 and decided the closing run. No run that a chain dispatched was a feedback run, and none of the four task runs and closing runs whose session was read called a tool that reads a comment.
  - A description lists a decision of a run under "Decisions to confirm". A rule of the closing skill that no run has followed: no plan held such an entry.
- **Plan deviations:**
  - Instruction 1, "The start job hands on the count of unread comments" → no output `unread_comments`, the output `head` instead → the end of a feedback run reads no count since Task 33.1 and needs the head; user.
  - Instruction 1, `plan-run` "at the pin of the other kit skills" → every kit skill of both workflows moves to `8d5f4c4` → the line `Plan reader: nobody` exists from that commit on, and a workflow names one commit; user.
  - Key Locations → also `.github/skills/factory-close/SKILL.md` → T33.2-AC-05; user.
  - Key Locations → also `.github/workflows/factory-plan.md` with its lock file → the pin; user.
  - Instruction 4, "the table 'What a command starts', and a section on the feedback run" of `labels.md`, and "the two ways" of the README → more sections of both, see Key Decisions → each said what this task made false or incomplete.
  - Instruction 1, "What Task 25 found the source needs for the calls of the GitHub tool" → nothing: Task 25 found that an agent needs no change of the source, and both feedback runs made their four calls.
  - Instruction 5, four checks on a finished pull request and on a plan with open tasks → three of them on a fixture of `fixture.sh`, and the session posted the comments under the login of the user → cost; user.
  - T33.2-AC-05 → not shown: the plan of issue 55 records the choice of the run inside the decision of the comment → `plan-run` at the pin; the fix is the kit's.
  - Size: the briefing named 10 files → 10, plus the register and this log.
- **Assumptions / choices:**
  - A comment that leaves a detail open is the case T33.2-AC-05 means: the block says "a proposal a feedback run took for an open question". The session reads the two choices of the run on issue 55 as such proposals.
  - The two closing runs whose session was not read called no tool that reads a comment either: they had the prompt and the skill of the two that were read.
  - A comment written through the API is taken as equal to one written in the browser, as in Tasks 25, 29 and 32.
  - The compiler writes the same lock files with and without the GitHub API, as in Task 29; this time only the run without it was made, and the nine runs ran on those files.
- **Scope notes:**
  - `factory:plan` changes with `170e84c` as well, through the pin: its plan runs write the line `Visual check` into every block they write, and nothing reads it before Task 34. No plan run of `factory-plan` ran on the new pin.
  - Every task run changes through the pin; two ran on it.
  - `docs/improvements.md` has three entries added.
  - State outside the repository changed: pull request 57 has a second review of the owner with one comment on a line, two more commits on `factory/fq-55`, two more comments of gh-aw and a new description; issue 55 has six more comments of the factory; issue 67 and pull request 68 were created and closed, with one comment of the owner each; nine runs with their logs and artifacts cost about 356 AI credits for the agents and about 10 for the detection.
  - The push published `83ea380` and `170e84c`; `origin/master` was at `b18435e` before it.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the list of kinds and the section "Feedback run" of the prompt — what the agent of a new kind of run is told, and the only place that says the plan reader.
  - `.github/skills/factory-close/SKILL.md`, "Decided in comments" and "Decisions to confirm" — the rule that keeps a decision of a run apart from one of a human. It rests on the plan telling the two apart, which the run on issue 55 did not.
  - The plan of `factory/fq-55` at `1cc7017`, the entry PD-05, next to the comment it links — the finding on T33.2-AC-05 in one line.

### Test Evidence

On 2026-12-17, in the session sandbox, on the final state of the files.

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation. The sandbox refused the compiler two calls of `api.github.com`; no second run with that host was made.
- `git diff` of `factory-implement.lock.yml`, read: the condition of the job `agent` ends with `|| needs.transition_start.outputs.kind == 'feedback'`; `transition_end` has `HEAD_BEFORE: ${{ needs.transition_start.outputs.head }}` and `transition_start` the output `head`; the steps "Install frontmatter skill" are eight, the new ones for `.github/skills/factory-plan` and for `plan-run`, and every kit entry names `8d5f4c4cb426c1a4a8644f5f90fb70e3a9eb19ec`. Of `factory-plan.lock.yml`: the pin in two lines and the two lines of the metadata.
- The pattern of `casefile-cli.sh` on both sources, by `sed` with `sort -u`: one commit each, `8d5f4c4cb426c1a4a8644f5f90fb70e3a9eb19ec`, from four entries of `factory-implement.md` and one of `factory-plan.md`.
- `git ls-remote https://github.com/lutzleonhardt/casefile.git` → `8d5f4c4cb426c1a4a8644f5f90fb70e3a9eb19ec refs/heads/unattended-skills`: GitHub serves the commit.
- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- `bash -n .github/factory/live-check.sh` → no error.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the front matter of `factory-implement.md`: the four of before this task, lines 2, 106, 111 and 210, by `awk 'length > 100'`.

Not run:

- `casefile-cli.sh` with the new pin into a temporary directory. The permission check of the session refused the command, and the session did not go around the refusal. The first install of the CLI at `8d5f4c4` is the one of a live check.
- Everything on GitHub and everything with an agent, at that time: the four live checks of instruction 5, which the part below records.

— session 2026-12-17, after the commit `170e84c`

The live checks, on the fork, on the workflow of `170e84c` and the pin `8d5f4c4`. Each command was applied by `live-check.sh <repo> <issue> implement plain <runs>`, which exited 0 four times. The lines of a start job and an end job are those of its log, `facts`, `unread comments` and `decision`.

| Check | Run | Started by | Start job: unread, decision | End job: decision | AI credits | Duration |
|---|---|---|---|---|---|---|
| 1, issue 67 | 50018915375 | label | 1, `feedback` | `running`, next run `task`, `taskRun` 1 | 31.6 | 6.9 min |
| 1 | 50020039750 | dispatch | 0, `task` 1 | `running`, next run `close` | 78.1 | 7.9 min |
| 1 | 50021356854 | dispatch | 0, `close` | `review` | 20.8 | 7.9 min |
| 2, issue 67 | 50022871065 | label | 1, `feedback` | `running`, next run `close` | ~27 | 7.3 min |
| 2 | 50024127196 | dispatch | 0, `close` | `review` | ~21 | 7.3 min |
| 3, issue 67 | 50025544035 | label | 0, `close` | `review` | ~20 | 6.7 min |
| 4, issue 55 | 50026926876 | label | 1, `feedback` | `running`, next run `task`, `taskRun` 1 | 32.7 | 7.5 min |
| 4 | 50028194847 | dispatch | 0, `task` 10 | `running`, next run `close` | 90.3 | 10.3 min |
| 4 | 50030010412 | dispatch | 0, `close` | `review` | 34.9 | 8.4 min |

Every job of the nine runs ended `success`. The credits without `~` are those of `agent_usage.json`, the others the figure of the footer; the detection took 1.1 to 1.2 credits in each run that was read. A duration is from the creation of a run to its last update.

- **Check 1, a plan with an open task and a comment on the issue.** `fixture.sh … new` made issue 67 with pull request 68 and a plan of one open task. The comment: "The line should read `line one`, not `line 1`." Labels: none, `factory-status:running` at 09:18:55 UTC, `factory-status:review` at 09:38:42. Commits of the pull request after it: `e4b6f48` "plan: change the plan of issue 67", then `890cf70` "task-1: Add a line to the notes". The plan after `e4b6f48`: Task 1 asks for `line one` in its instruction, its criterion and its quick functional check; `## Decisions` has PD-01 with the link of the comment; `## Open questions` says `none`; `## Comments read` names the comment with "PD-01, Task 1". `notes.txt` on the branch holds `line one`.
- **Check 2, a comment that asks for nothing.** The comment, in the conversation of pull request 68: "Thanks, this is what I had in mind." Labels: `review`, `running` at 09:41:38, `review` at 09:53:50. One new commit, `3e16e81`. `diff` of the plan before and after: one line added, under `## Comments read`, the link of the comment with "no change: thanks, wants nothing". The creation log: "Task 1: kept as closed; no change. One new comment read, which wants no change."
- **Check 3, no new comment.** Labels: `review`, `running` at 09:55:57, `review` at 10:01:04. One run, the closing run; no new commit. The description: "the factory ran 5 times on the issue, for about 190 AI credits", one line under "Decided in comments" with the link of the comment of check 1, `none` under "Decisions to confirm".
- **Check 4, a comment on a line of a finished pull request.** The review, submitted through the API without a text, with one comment on line 31 of `src/app/project/components/issues/issue-card/issue-card.component.ts`: "Show the time remaining on the card as well." Labels: `review`, `running` at 10:03:38, `review` at 10:27:13. Commits after it: `2304901` "plan: change the plan of issue 55", 26 lines added to the plan and none removed, then `1cc7017` "task-10: Show the time remaining on the board card", the component, its template, its test and the log. The plan: Task 10 behind the nine tasks, with the component next to `estimateText` among its Key Locations and a line `Visual check` for `/project/board`; PD-05 with the link of the comment; one more line under `## Comments read`; `## Open questions` says `none`. The description: ten rows, "33 of 34 acceptance criteria passed", "the factory ran 21 times on the issue, for about 1,380 AI credits", five lines under "Decided in comments". Pull request 57 is still a draft and not merged.
- **The comments of the factory,** as the log of Task 33.1 words them: "Started the feedback run, which works the unread comments into the plan."; "The feedback run worked the unread comments into [the plan](…)." with "The next task run starts by itself." in the checks 1 and 4, and with the sentence on the closing run in check 2; each end comment with the usage of the run and the link.
- **What an agent read,** from `agent-session.jsonl` and `mcp-logs/mcp-gateway.log` of the six runs of the checks 1 and 4. Each feedback run invoked the skills `factory-plan` and `plan-run`, in this order and before its first git command, called `issue_read` once and `pull_request_read` three times, with `get_comments`, `get_reviews` and `get_review_comments`, and `push_to_pull_request_branch` once. The two task runs and the two closing runs hold no line with `issue_read` or `pull_request_read`, in neither file.
- **The skills of a run:** `skill_inventory.json` of the first run lists the four stage skills and `plan-run`, `task-run`, `task-review` and `task-quality`.

Not read: the sessions of the closing runs 50024127196 and 50025544035, the share of the reviewer in the two task runs, the number of their gate runs, whether the quality helper called its tool one call at a time, and whether a task run ran `mkdir -p` before it wrote its log.

Not shown by a run: see Status.

**What the runs show, for the kit** (pin `8d5f4c4`, `plan-run` with the line `Plan reader: nobody`):

- **A choice of the run on a new comment went into the decision of that comment.** The comment of check 4 says "Show the time remaining on the card as well." The entry the run wrote: "PD-05 — 2026-12-17 — The board card also shows the time remaining, after the estimate and in the same style, as "<n>h remaining"; it shows it whenever the issue has a remaining time, a remaining time of 0 included, and nothing without one. Tasks: 10. From: <the link of the comment>". The session shows the question: "I'm deciding whether a zero remaining value should display at all, since the estimate hides zero. Remaining zero carries meaning (it's done), so I'll show it whenever the value isn't null or undefined." Its last message: "I took one unspecified detail as a decision (PD-05)". So the run took its proposal as decided, as the section "A plan nobody reads" asks, and wrote no entry of its own that ends with `From: run`. The section speaks of "a question the run would write"; the run wrote none and saw its choice as part of working in the comment. For the caller the two cannot be told apart afterwards: the description of pull request 57 says under "Decided in comments" that the card shows the time "whenever the issue has one, 0 included", with the link of a comment that says nothing on 0.
- **The same may hold with a reader.** No plan run of `factory-plan` ran on this pin. Whether a run without the line writes such a detail as an open question or decides it inside the decision of the comment was not seen.
- **The line `Visual check` is written as the skill says:** `**Visual check** — none` in the rewritten open block of the fixture, a route and one state in the new block of issue 55, "`/project/board`: a card of an issue with a time remaining shows "<n>h remaining" next to its issue key and estimate.", and no line in the nine closed blocks.
- **A plan that no plan run wrote was brought into the form of the skill.** The fixture's plan had a title, one sentence and a task block. The feedback run added the line `Spec:`, the two paragraphs on adjusting and closing a task, the two blocks and the section `Comments read`: 30 lines added and 3 removed, for a comment that changes two words of the task.
- **The log of Task 10 mentions the visual check under `Result`:** "the visual check was not run". `task-run` says that a run reports none there. One clause, and nothing was started for it.
- **The creation log says "Own decisions: none" for the run of check 4,** which is what the skill asks: a choice on behavior stands in the plan.
- **Cost of a feedback run:** 27 to 33 AI credits in 6.9 to 7.5 minutes, on a plan of one task as on one of nine with more than 40 comments on its issue.

### Acceptance Coverage

- **T33.2-AC-01** — passed: live check 4. After the comment on a line of pull request 57 and one `factory:implement`, the runs 50026926876, 50028194847 and 50030010412 gave the plan Task 10, landed it as `1cc7017` and wrote the description again; the issue carried `factory-status:running` from the start of the feedback run to the end of the closing run and ended `factory-status:review`.
- **T33.2-AC-02** — passed: live check 1. On the plan of issue 67 with its open task and one unread comment, the commit of the feedback run, `e4b6f48`, changed the task before the task run did it as `890cf70`.
- **T33.2-AC-03** — passed for the closing run: live check 3, where the start job counted 0 and the command started the closing run alone. The first open task without an unread comment is the test of Task 33.1, "T33.1-AC-01: without an unread comment factory:implement decides as before"; no command was applied to a plan with an open task and no unread comment on this commit.
- **T33.2-AC-04** — passed: live check 2. The plan gained one line under `## Comments read` with `no change:`, no task and no decision, and the closing run followed.
- **T33.2-AC-05** — partial: not shown. The prompt named `Plan reader: nobody`, and the feedback run of check 4 took its answer to what the comment leaves open as decided, but it wrote that answer into the decision of the comment; no plan holds an entry that ends with `From: run`, so no description had one to list. The rule of the closing skill for such an entry was followed by no run. See "What the runs show, for the kit".
- **T33.2-AC-06** — passed for the four runs whose session was read: the task runs 50020039750 and 50028194847 and the closing runs 50021356854 and 50030010412 hold no call of `issue_read` or `pull_request_read`, in the session log and in the log of the gateway. The start job of every dispatched run decided a task run or the closing run. The two other closing runs were not read.
- **XC-16** (contribution) — both feedback runs read the comments through the GitHub tool, four calls each in the log of the gateway; the nine start jobs logged a number and no text.
- **XC-17** (contribution) — no run started without a command, and the comments of the factory on issue 55 and on pull request 57 are in no line of the plan; the rule of the stage skill is unchanged.
- **XC-18** (contribution) — each of the three comments is named under `## Comments read` by its link, the one that changed nothing included; the next command on issue 67 counted 0 and started no feedback run.
- **XC-19** (contribution) — `2304901` adds 26 lines to the plan of issue 55 and removes none, and `3e16e81` adds one line: no closed task changed. The open task of issue 67 was changed, as a plan run may.
- **XC-20** (contribution) — see T33.2-AC-06.
- **XC-21** (contribution) — each of the four commands ended `factory-status:review`; no issue kept `factory-status:running`. A feedback run without a commit was not seen on GitHub; the cases are tests of Task 33.1.
- **XC-22** (contribution) — pull request 57 is a draft and not merged after the round; a feedback run wrote one push through `push-to-pull-request-branch`, and no permission, safe output or tool was added.
- **XC-23** (contribution) — no change of the decision; the section "Single-task run" of the prompt is unchanged, and no live check of this task ran a single-task run.
- **XC-24** (contribution) — the nine runs are rows of `.github/factory/results.md`, in two sections of the fourth slice.

### Open Issues

- T33.2-AC-05 is not shown: `plan-run` at `8d5f4c4` writes what a run decides on a new comment into the decision of that comment, so a plan holds no entry that ends with `From: run` and a description lists the choice under "Decided in comments". The fix is the kit's; after a new pin a feedback run on a comment that leaves a detail open is to show the entry and its line under "Decisions to confirm" (→ Task 35, the validation of the fourth slice)
- The record for the kit goes to the kit's session: "What the runs show, for the kit" in Test Evidence (→ the user)
- Promoted: the end comment of a later plan run shows a decision of a feedback run without a link and with the words `From: run` (→ improvements register)
- Promoted: `models.md` does not name the agent of a feedback run and of a closing run (→ improvements register)
- Promoted: a feedback run and a closing run install Node and `node_modules` and use neither (→ improvements register)

Closed by the live checks: the checks themselves, their rows in `results.md`, and from the log of Task 33.1 the first run of the wiring of the end step for the kind `feedback`, which built the context of a chain and read the usage in three runs.

### Context for Next Task

What a later task builds on:

- The kit is pinned to `8d5f4c4cb426c1a4a8644f5f90fb70e3a9eb19ec` in both workflow sources. From that commit on `plan-run` writes `**Visual check** — <where>: <what>` or `**Visual check** — none` after the quick functional check of every block it writes or rewrites; a block from before has no such line. `task-run` executes none.
- A decision of a run is an entry of `## Decisions` that ends with `From: run`. `factory-close` lists it under "Decisions to confirm"; `plan-blocks.mjs` gives it no link. No run has written one: at this pin a run writes its choice on a new comment into the decision of that comment.
- `factory-implement` installs eight skills: the four stage skills and `task-run`, `task-review`, `task-quality` and `plan-run`. Its prompt has four sections, and the `<issue>` block stands in the first.
- `transition_start` of `factory-implement` has the outputs `kind`, `task`, `pr_number`, `head`, `task_commits` and `run_costs`; `transition_end` reads `HEAD_BEFORE`.
- A feedback run is the stage `feedback` in `results.md`.

State:

- `origin/master` is at `170e84c`; the record of the live checks is local and not committed.
- Issue 55 carries `factory-status:review`. Its draft pull request 57, "[factory] Time tracking for issues", holds a plan of ten tasks, all done, in fourteen commits on `factory/fq-55`, head `1cc7017`. The plan has five decisions, no open question, and `## Comments read` with five comments. Task 10 is the first block of that plan with a line `Visual check`, for `/project/board`.
- Pull request 57 has two reviews of the owner, one with a text and one without, and three threads: line 36 of the dialog template and line 31 of `issue-card.component.ts` are unresolved and named in the plan, line 24 of the card template is resolved. No comment is unread: `factory:plan` is rejected there, and `factory:implement` starts a closing run.
- The description of pull request 57 is the one of the closing run 50030010412.
- Issue 67 and pull request 68 are closed and the branch `factory/fq-67` is deleted. Issue 61 and pull request 62, closed, still hold the fixture of Task 25.

Facts:

- A feedback run took 6.9 to 7.5 minutes and 27 to 33 AI credits; a round with one appended task on issue 55 took 25 minutes and about 158 credits, a round on the fixture 21 minutes and about 131.
- `live-check.sh` with `plain 3` watched a feedback run, one task run and a closing run to their end inside its 40 minutes.
- The API takes a review of the kind `COMMENT` with comments on lines and no `body`: `POST repos/<repo>/pulls/<n>/reviews` with `--input` and a JSON file.
- The Copilot CLI saved the answer of `issue_read` for the more than 40 comments of issue 55 to a file; the agent read it with a script.

Gotchas:

- The sandbox of the session refuses `api.github.com` to the compiler; the lock files compile without it.
- `gh api repos/<repo>/actions/jobs/<id>/logs` wrote an empty file; `gh run view --job <id> --log` returns the log of one job. Both need a login.
- `gh aw audit -o <dir>` puts a directory `run-<id>` per run there, with `baseline-<id>` directories of earlier runs inside.
- The local copy of a work branch is stale after a run: read a plan through the API, with `Accept: application/vnd.github.raw`.
- A new thread on a line that an old thread stands on is a thread of its own; the check used another line to keep the record easy to read.

### Git State

`git diff --stat`, before the commit of the record:

```
 .github/factory/results.md                         |  29 +++-
 ...task-33.2-feedback-run-in-implement-workflow.md | 175 +++++++++++++++------
 2 files changed, 152 insertions(+), 52 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md
```

HEAD is `170e84c`, "task-33.2: run the feedback run in the implement workflow", level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code c9e3e26f-afa9-4638-ac21-4d48af038f94 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/c9e3e26f-afa9-4638-ac21-4d48af038f94.jsonl
