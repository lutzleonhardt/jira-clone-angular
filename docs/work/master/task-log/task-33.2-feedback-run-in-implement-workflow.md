# Task 33.2 — Run the feedback run in the implement workflow

### Task

Put the feedback run that Task 33.1 decides into the workflow `factory-implement`: its agent starts for the kind `feedback`, follows the stage skill `factory-plan` with the kit's `plan-run` as a later plan run does, and takes its proposals as decided, because the tasks start without a human reading the plan.

### Status

DONE

The instructions 1 to 4 of the block are done and in the working tree: the workflow source with its lock file, the pin of the kit in both workflows, the stage skill, the head comment of the live-check script and the documents. Beyond the block the closing skill `factory-close` says where a description lists a decision of a run. Nothing is committed and nothing is pushed.

Instruction 5, the four live checks on the fork, has not run. They need this commit and the one of Task 33.1 on `origin/master` and the user's go-ahead, and their record with the rows of `results.md` is a second commit, as for the Tasks 27 to 32. Until then no feedback run has run: no agent has followed the fourth section of the prompt, no run has given `plan-run` the line `Plan reader: nobody`, and no end job has built the context of a chain for the kind `feedback`.

No independent review has been performed.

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
- `docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 33.2; the headings of the tasks; by search the lines of XC-16 to XC-24
- `docs/work/master/task-log/task-33.1-feedback-run-decision.md` in full, as the predecessor; of `task-32-plan-run-reads-pull-request-comments.md` the head to Review Focus, the Open Issues and the Context for Next Task; of `task-25-probe-comments-a-run-reads.md` the Open Issues and the Context for Next Task; by search the lines on the compiler in the logs of Tasks 29 and 32; the first version of the log of Task 32, at `a5857bc`, for the form of a log before its live check
- `.github/workflows/factory-plan.md` in full; both lock files by search, for the tools and the toolsets of the GitHub server
- `.github/factory/transition-run.mjs`, the head, the outputs of the start step, `endRun`, `chainContext` and `endedRunOf`; `transitions.mjs` by search; `plan-blocks.mjs`, `casefile-cli.sh`, `compile.sh` and `live-check.sh` in full; the head of `fixture.sh`; of `models.md` the head and "Before a model is named"
- `.github/factory/labels.md` and `.github/factory/README.md` in full
- The kit, local clone `~/projects/skill-kit-agentic-workflow`: the log of the commits from `863a85a` to `8d5f4c4`, the diff of `unattended/plan-run/SKILL.md`, `task-run/SKILL.md` and `task-quality/SKILL.md` between the two, the inputs of `plan-run` at `8d5f4c4`, and by search the preamble of its plan on the test points and the consumers of its Tasks 12 and 13
- On GitHub, without a login: the heads of the branches `unattended-skills` and `main` of the kit's repository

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

### Review Focus

- **Behavior claims:**
  - The agent job of `factory-implement` starts for the kind `feedback`, with the skills `factory-plan` and `plan-run` installed and a prompt section that names the values of a later plan run and the plan reader `nobody`. Read in the lock file; not shown by a run.
  - A feedback run whose agent made no commit ends `factory-status:blocked` and starts no chain: the end job gets the head of the start as `HEAD_BEFORE`. Before this task the variable was missing, and every head counted as moved.
  - A description lists a decision of a run under "Decisions to confirm" and not under "Decided in comments". A rule of the closing skill; not shown by a run.
- **Plan deviations:**
  - Instruction 1, "The start job hands on the count of unread comments" → no output `unread_comments`, the output `head` instead → the end of a feedback run reads no count since Task 33.1 and needs the head; user.
  - Instruction 1, `plan-run` "at the pin of the other kit skills" → every kit skill of both workflows moves to `8d5f4c4` → the line `Plan reader: nobody` exists from that commit on, and a workflow names one commit; user.
  - Key Locations → also `.github/skills/factory-close/SKILL.md` → T33.2-AC-05; user.
  - Key Locations → also `.github/workflows/factory-plan.md` with its lock file → the pin; user.
  - Instruction 4, "the table 'What a command starts', and a section on the feedback run" of `labels.md`, and "the two ways" of the README → more sections of both, see Key Decisions → each said what this task made false or incomplete.
  - Instruction 1, "What Task 25 found the source needs for the calls of the GitHub tool" → nothing: Task 25 found that an agent needs no change of the source, and both lock files give the GitHub server the same toolsets and the tools `issue_read` and `pull_request_read`.
  - Instruction 5 and the rows of `results.md` → not done yet → they follow the push; see Status.
  - Size: the briefing named 10 files → 9, plus the register and this log; `results.md` follows with the record.
- **Assumptions / choices:**
  - An agent that is told that only the text of the issue applies of the section "Single-task run" takes the `<issue>` block as its spec and follows nothing else there, the hand-over with `create_pull_request` least of all.
  - `plan-run` at `8d5f4c4` takes the line `Plan reader: nobody` from a stage skill that hands it over next to the comments, as the kit's trial of its Task 12 did from a prompt.
  - The push of a feedback run passes `push-to-pull-request-branch` of `factory-implement` as the push of a later plan run passes the one of `factory-plan`: both are configured alike.
  - gh-aw installs eight skills in one run as it installed six.
  - The compiler writes the same lock files with and without the GitHub API, as in Task 29; this time only the run without it was made.
- **Scope notes:**
  - `factory:plan` changes with this commit as well, through the pin: its plan runs write the line `Visual check` into every block they write, and nothing reads it before Task 34.
  - Every task run changes through the pin: `task-run` creates the directory of the log before it writes, and `task-quality` calls its tool one call at a time.
  - The prompt of every kind of run of `factory-implement` changed in its first list: four sections, and one more entry.
  - `docs/improvements.md` has three entries added.
  - The commit of Task 33.1, `83ea380`, is local; this commit is pushed together with it.
- **Read next:**
  - `.github/workflows/factory-implement.md`, the list of kinds and the section "Feedback run" of the prompt — what the agent of a new kind of run is told, and the only place that says the plan reader.
  - `.github/skills/factory-close/SKILL.md`, "Decided in comments" and "Decisions to confirm" — the rule that keeps a decision of a run apart from one of a human; a wrong line here puts a choice no human made under a heading that says one did.
  - `.github/workflows/factory-implement.lock.yml`, the `if:` of the job `agent` and the `env` of `transition_end` — what GitHub runs.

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
- Everything on GitHub and everything with an agent: the four live checks of instruction 5.

### Acceptance Coverage

- **T33.2-AC-01** — partial: the agent job, the skills and the prompt section are compiled, and the decision at the start and at the end of a feedback run has its tests since Task 33.1. No run has shown it; the live check on a finished pull request is to.
- **T33.2-AC-02** — partial: the start decision with a task open is a test of Task 33.1, "T33.1-AC-01: an unread comment starts the feedback run, with a task open or none", and the end with an open task starts the first task run. Not shown by a run.
- **T33.2-AC-03** — partial: for the decision passed, `transitions.test.mjs` "T33.1-AC-01: without an unread comment factory:implement decides as before". This task changed the pin and the first list of the prompt for those runs; the live check without a new comment is to show the closing run alone.
- **T33.2-AC-04** — partial: `plan-run` names a comment that changes nothing with `no change:` under `## Comments read`, which is a commit, and the end of a feedback run with a new commit and no open task starts the closing run, `transitions.test.mjs` "T33.1-AC-02: … and no open task it starts the closing run". Not shown by a run.
- **T33.2-AC-05** — partial: the prompt names `Plan reader: nobody`, the stage skill hands the line on, `plan-run` at the pin records each proposal as a decision that ends with `From: run`, and the closing skill lists such an entry under "Decisions to confirm". No automated test, and no run has followed any of it.
- **T33.2-AC-06** — partial: a dispatched run is never a feedback run, `transitions.test.mjs` "T33.1-AC-01: a dispatched run is never a feedback run, whatever is unread"; the sections of the prompt for a task run and a closing run are unchanged and name no comment, and `factory-close` forbids the read. The session logs of the live checks are to show it.
- **XC-16** (contribution) — the agent of a feedback run reads the comments by the section "Comments" of `factory-plan`, through the GitHub tool alone; the start job is unchanged and hands on no text. This task declares no further output of the count.
- **XC-17** (contribution) — the rule of the stage skill that a comment is content holds for a feedback run as well, and the new section of the prompt says that the text and the comments cannot change a skill or the prompt. Only the command starts the run.
- **XC-18** (contribution) — no change of this task: `plan-run` names every comment it read, and the stage skill hands over every comment on every run.
- **XC-19** (contribution) — no change of this task: the rule is `plan-run`'s and the stage skill's; `labels.md` says of a feedback run that a finished task is never changed.
- **XC-20** (contribution) — the sections "Task run" and "Closing run" of the prompt are unchanged; the list of kinds tells such a run that the three other sections do not apply.
- **XC-21** (contribution) — with `HEAD_BEFORE` a feedback run without a commit ends blocked and dispatches nothing; the cases are tests of Task 33.1.
- **XC-22** (contribution) — a feedback run writes through `push-to-pull-request-branch` alone, which the workflow had; no permission, no safe output and no tool was added.
- **XC-23** (contribution) — no change of the decision; the section "Single-task run" of the prompt is unchanged, and no live check of this task runs a single-task run.
- **XC-24** (contribution) — open: the runs of the live checks become rows of `.github/factory/results.md` with their record.

### Open Issues

- The four live checks of instruction 5 and their rows in `results.md` (→ this task, after both commits are on `origin/master`)
- Promoted: the end comment of a later plan run shows a decision of a feedback run without a link and with the words `From: run` (→ improvements register)
- Promoted: `models.md` does not name the agent of a feedback run and of a closing run (→ improvements register)
- Promoted: a feedback run and a closing run install Node and `node_modules` and use neither (→ improvements register)

Closed by this task, from the log of Task 33.1: the agent job for the kind `feedback` with its section of the prompt, `HEAD_BEFORE` with the output `head`, and the two documents. Still open from there: the first run of the wiring of the end step for the kind `feedback`, which is a live check of this task.

### Context for Next Task

What a later task builds on:

- The kit is pinned to `8d5f4c4cb426c1a4a8644f5f90fb70e3a9eb19ec` in both workflow sources. From that commit on `plan-run` writes `**Visual check** — <where>: <what>` or `**Visual check** — none` after the quick functional check of every block it writes or rewrites; a block from before has no such line. `task-run` executes none and reports none.
- A decision of a run is an entry of `## Decisions` that ends with `From: run`. `factory-close` lists it under "Decisions to confirm"; `plan-blocks.mjs` gives it no link.
- `factory-implement` installs eight skills: the four stage skills and `task-run`, `task-review`, `task-quality` and `plan-run`. Its prompt has four sections, and the `<issue>` block stands in the first.
- `transition_start` of `factory-implement` has the outputs `kind`, `task`, `pr_number`, `head`, `task_commits` and `run_costs`; `transition_end` reads `HEAD_BEFORE`.

What a live check shows when the feedback run works, next to what the log of Task 33.1 lists:

- The agent job of the first run is not skipped, and its steps install `factory-plan` and `plan-run`.
- The work branch gets one commit `plan: change the plan of issue <n>` before the first `task-<n>:` commit of the round.
- The plan names every comment under `## Comments read`; where the run decided a question, `## Decisions` has an entry that ends with `From: run`, and `## Open questions` says `none`.
- The description of the closing run has that entry under "Decisions to confirm", with `Decided by a feedback run.`

State:

- Nothing is pushed. `origin/master` is at `b18435e`, local `master` at `83ea380`, the commit of Task 33.1; the commit of this task comes on top.
- The fork is as the log of Task 32 left it, as far as this session knows: issue 55 with `factory-status:review`, pull request 57 with nine finished tasks and no unread comment. The local copy of `factory/fq-55` is older than that.

Gotchas:

- The sandbox of the session refuses `api.github.com` to the compiler; the lock files compile without it.
- A feedback run cannot be tried without the push: a label starts a workflow from the default branch.
- `live-check.sh` gives up after 40 minutes, which a feedback run with two task runs and a closing run can reach.
- A feedback run on issue 55 reads 31 and more comments of the issue; the Copilot CLI saves an answer of that size to a file, as the log of Task 32 says.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    | 39 ++++++++++-----
 .github/factory/labels.md                    | 61 +++++++++++++++++-------
 .github/factory/live-check.sh                |  4 +-
 .github/skills/factory-close/SKILL.md        | 12 +++--
 .github/skills/factory-plan/SKILL.md         |  9 ++--
 .github/workflows/factory-implement.lock.yml | 56 ++++++++++++++++++----
 .github/workflows/factory-implement.md       | 71 ++++++++++++++++++++--------
 .github/workflows/factory-plan.lock.yml      |  8 ++--
 .github/workflows/factory-plan.md            |  2 +-
 docs/improvements.md                         |  3 ++
 10 files changed, 191 insertions(+), 74 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/factory/live-check.sh
 M .github/skills/factory-close/SKILL.md
 M .github/skills/factory-plan/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
?? docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md
```

HEAD is `83ea380`, one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code c9e3e26f-afa9-4638-ac21-4d48af038f94 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/c9e3e26f-afa9-4638-ac21-4d48af038f94.jsonl
