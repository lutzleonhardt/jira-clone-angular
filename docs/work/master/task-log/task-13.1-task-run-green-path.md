# Task 13.1 — Replace the stub of the task run with the kit's `task-run`

### Task

Replaced the stub of the task run: a task run follows the new stage skill `factory-task`, which hands the task to the casefile skill `task-run` at the kit commit `8e84e4d33910c2ad3a673a58cb1b8c67eaca3c06` and adds the work branch, the gate and the hand-over; the comment after a finished task links the task log. The session first cut Task 13 into Tasks 13.1 and 13.2 in the plan.

### Status

DONE

The implementation is complete and checked locally: the tests of the factory scripts pass, both workflows compile, and a simulation of a run's workspace shows the switch and the restore of the gate. Nothing is committed or pushed. Two instructions of the block have not run: the live check, the chain on issue 32 (instruction 5), and the record for the kit (instruction 6). Both need the commits of this task on `origin/master` and the user's go-ahead; a second wrap-up adds them to this log. No independent review has been performed.

### Runtime model

One task run of a chain. The jobs around the agent, the labels and the dispatch of the next run are those of Task 11; this is what the run does between them.

```mermaid
sequenceDiagram
  participant H as Host jobs of factory-implement
  participant K as Kit repository at the pin
  participant A as Agent in the sandbox
  participant W as Work branch factory/fq-N
  participant G as GitHub
  H->>G: transition_start: kind task, task number, pull request, factory-status:running
  H->>K: activation: gh skill install of task-run at the commit of the skills entry
  H->>K: pre-agent step: casefile-cli.sh fetches the CLI of the same commit
  H->>A: prompt: the values of the run
  A->>A: loads factory-task, then task-run, before any git command
  A->>W: git checkout of .github/skills, git switch, git restore of the three gate files from origin/master
  A->>W: task-run, Brief: the log file with front matter, Briefing and Own decisions, untracked
  A->>W: task-run, Implement: test first, smallest change, casefile check
  A->>A: factory-task: gates.sh, the verdict line
  alt status=GREEN
    A->>W: task-run, Log: Result, the four shared sections, gate and outcome
    A->>W: task-run, Commit: task-N with the log and the listed files, staged by path
    A->>G: push_to_pull_request_branch with the pull request number
  else second verdict that is not GREEN, or a stop of task-run
    A->>G: add_comment with the reason, no commit and no push
  end
  H->>G: transition_end: reads the work branch, comments the commit and the link to the log
```

### Files Modified

- `.github/skills/factory-task/SKILL.md` (new) — the stage skill of a task run: load `task-run`, reach the work branch, restore the gate of the default branch, run the gate between the phases Implement and Log, hand over; what a run does after a stop; the rules of a run
- `.github/workflows/factory-implement.md` (modified) — `skills:` lists `factory-task` and `task-run` at the pin; a step under `pre-agent-steps` installs the CLI; the prompt section "Task run" loads the stage skill and names the values of the run in place of the five steps of the stub
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the same commit, so the repository has one pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/factory/github-access.mjs` (modified) — the comparison of the work branch also yields the paths of its files; `taskLogUrl` finds the log of a task among them and gives its address
- `.github/factory/github-access.test.mjs` (modified) — the new fact and five tests of the log address
- `.github/factory/run-comments.mjs` (modified) — the comment after a finished task has a second line: the link to the log, or the sentence that the work branch holds none
- `.github/factory/transition-run.mjs` (modified) — the end step hands the address of the log to the comment
- `.github/factory/transition-run.test.mjs` (modified) — two tests of the new line; six assertions follow the changed comment
- `.github/factory/README.md` (modified) — what a task run does and how its log is read; both skills of the kit, the stage skills and the pin in both workflow sources; a row for `factory-task`. The note on the stub is gone
- `.github/factory/labels.md` (modified) — the procedure of a task run, its log, the gate of the default branch, the stop of a run. The two notes on the stub are gone
- `docs/work/master/plan.md` (modified) — the block of Task 13 replaced by the blocks of Tasks 13.1 and 13.2; Task 14 depends on Task 13.2; the `Touches` lists of XC-06 to XC-09
- `docs/specs/playground-second-slice.md` (modified) — the kit's skill per stage in the table of files, the gate of a task run under "Trusted and untrusted refs", and the note above the kit requirements
- `docs/improvements.md` (modified) — two entries, see Open Issues
- `docs/work/master/task-log/task-13.1-task-run-green-path.md` (new) — this log

### Files Read (Context Only)

- The prompt for this test point, written by the kit's session and handed over by the user as the argument of `/start-task`
- `docs/work/master/plan.md` — the preamble and the block of Task 13; the lines of XC-06 to XC-09; for the amendment the block of Task 12.2 as the model of the format and the first lines of the block of Task 14
- `docs/work/master/task-log/task-12.2-plan-run-real-planner.md` and `chore-kit-pin-first-test-point.md` in full; of `task-11-chain-task-runs.md` the runtime model, Open Issues and Context for Next Task; of `task-8-probe-runtime-assumptions.md` Open Issues and Context for Next Task; one line of `task-6-draft-pr-skill.md` on the duration of the gate in a run
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `8e84e4d`: `unattended/task-run/SKILL.md` in full; of `docs/work/unattended-skills/task-log/task-3-task-run-green-path.md` everything but the second and third trial log; of `docs/specs/unattended-skills.md` the lines on the caller, on stops and the follow-ups outside the kit, by search
- `.github/workflows/factory-implement.md`, `.github/workflows/factory-plan.md`, `.github/skills/factory-implement/SKILL.md`, `.github/skills/factory-plan/SKILL.md`, `.github/factory/transitions.mjs`, `transition-run.mjs`, `run-comments.mjs`, `github-access.mjs` with both tests, `README.md`, `labels.md`, `casefile-cli.sh`, `compile.sh`, `gates.sh`, `gates.conf`, the head of `gates.mjs`, `fixture.sh` and `live-check.sh`
- `docs/specs/playground-second-slice.md` — the behaviors of the task run, the table of files, the design points and the kit requirements
- `origin/factory/fq-32:docs/work/fq-32/plan.md` — the preamble, the headings, the `New:` and `Depends on` lines and the cross-cutting section; the tree of that branch under `docs/work` and `.github/skills`
- `.github/workflows/factory-implement.lock.yml` — how the prompt resolves the issue number in a dispatched run, and the order of the steps of the agent job
- `docs/improvements.md`

### Key Decisions

Decided by the user:

- **Task 13 is cut into two tasks along the test points of the kit.** 13.1 is the green path at the pin `8e84e4d…`, with the chain on issue 32; 13.2 is the blocked path at the kit's next pin. The user's starting point, approved as proposed. Not taken: the outcome comment as a task of its own in front, which costs one more round of start, wrap-up and commit.
- **Fourteen files are accepted for 13.1,** above the limit of about ten: eight hand-written files, two generated lock files and four documents. The session proposed to land the change with `/commit-split` in two slices, the comment of the end job and then the task run; at the commit the user chose one commit.
- **The gate of a task run is the one of the default branch.** After the switch the working tree holds the gate of the work branch, and XC-08 asks that nothing from a work branch is executed as configuration. The stage skill restores `gates.sh`, `gates.mjs` and `gates.conf` from `origin/master`. Named with it: the command has run in no run, and a failure blocks the first run of the chain. Rejected: running the gate of the work branch and noting XC-08 as open for it; a copy of the gate outside the repository, because `gates.mjs` takes the repository root from its own path and the gate is not to change.
- **The rule that a run reads no comments waits for Task 13.2,** as in the first test point. `task-run` has the rule itself; the chain shows whether it holds alone.
- **The single-task run is checked live in Task 13.2,** not here. The chain already shows the skill install and the CLI step of `factory-implement`.
- **Clarified with the user after the implementation: a stage skill stays.** "Stage" names a stage of the factory, not a test set-up. The split is by who knows what. `task-run` is the same for every repository: briefing, test first, log, commit. It leaves three gaps to its caller: which branch, which gate, how the commit leaves the sandbox. `factory-task` fills those three and holds no rule on how to brief or log. Between two runs the workflow decides. What went away is the stub, five steps in the prompt.

Made while writing the amendment:

- **New criterion IDs with "Takes over",** as Tasks 12.1 and 12.2 did: T13.1-AC-01 to -06 and T13.2-AC-01 and -02. T13-AC-04 is split into its two halves.
- **XC-09 is named in both blocks.** 13.1 changes the workflow of the single-task run, so the criterion touches it; the live check is 13.2's.
- **Point 1 of the record is reworded:** "the files the run did not list stay unstaged and unreverted", where the prompt said "the files gh-aw rewrote". The stage skill reverts the rewritten skill files before the switch, because git refuses the switch over them. At the commit only the untracked `.github/skills/task-run/` is left. The kit's trial had a modified stage skill in the tree; a run here does not.
- **The spec changes in three places,** not in one note: the row on the kit in the table of files, one sentence on the gate under "Trusted and untrusted refs", and the note above the kit requirements, which now reads requirements 3, 5, 6 and 9 against `task-run` and leaves requirement 4 to a later commit of the kit.
- **The 14 points of the record stand in the block of Task 13.1,** close to the wording of the prompt, so that a later session can write the record from the block alone.

Made while building:

- **Both skills are loaded before the switch, and none after it.** This settles what Tasks 8 and 11 left to Task 13, with the rule of Task 12.2. On `factory/fq-32`, cut before this task, the stage skill is not in the working tree after the switch at all.
- **The restore names three files and the literal `origin/master`.** `gates.md` is a document. The workflow names `master` as its base branch as well.
- **One pin for both workflows.** `plan-run` and the CLI are the same blobs at `987782f` and `8e84e4d`, so `factory-plan` moves with no change of behavior.
- **The CLI step runs in every run of `factory-implement`,** the single-task run included: `skills:` and `pre-agent-steps` belong to the workflow, not to a kind of run. A kit commit that is no longer served ends a single-task run as blocked too.
- **The prompt holds the values, the skill the procedure,** as in `factory-plan`: repository, issue, work branch, work root, task, pull request, link to the run.
- **The report after a stop is a plain list,** not a fixed form: the task, the reason in one sentence, the verdict lines, what stands in the way. The fixed form comes with the kit's blocked path in Task 13.2.
- **The rule "Never stage a file under `.github/`"** covers the installed skill and a restored gate file that differs from the one of the work branch.
- **The log is found in the comparison the end step already reads.** `compare/master...factory/fq-<issue>` lists the files of the work branch next to its commits, so the end step makes no further call and gains no new way to fail. Rejected: the files of the task commit, which is one more call.
- **The link names the head of the work branch, not the commit of the task.** The comparison says what the head holds; after a push in between, the commit `task-N:` need not hold the log. In a run the two are the same commit.
- **A name counts as the log of a task only as `task-<number>-<slug>.md` with a slug of letters, digits and hyphens.** The run chooses the slug, and the name becomes a link in a comment posted with the token of the job.
- **A missing log is named in the comment and changes no decision.** "The work branch holds no log `task-N-<slug>.md`." A task is still done by its commit `task-N:`, as the preamble of the plan defines it.
- **The line of the log stands directly under the line of the commit,** not with the usage and the link to the run at the end.
- **`fixture.sh` is not changed.** Its plan says "Change no other file", which a task run that commits a log does not follow. No check of this task uses a fixture; see Open Issues.
- **No committed test for the stage skill and the prompt.** They are text for an agent; the chain is their test. A temporary probe ran the git commands of step 2.

### Review Focus

- **Behavior claims:**
  - A task run commits only after a gate verdict `status=GREEN` of the same run, and the gate it runs is the one of the default branch.
  - Skill and CLI of every run of `factory-implement` are of the kit commit its `skills:` entry names, and the repository names one such commit in both workflows.
  - The comment after a finished task names the commit and, on the next line, links the log of that task at the head of the work branch, or says that the branch holds none.
- **Plan deviations:**
  - The block of Task 13 as approved before this session: one task with the green and the blocked path, written against `/start-task`, `/wrap-up` and `/commit` → two blocks, 13.1 written against `task-run` → the kit delivers the two paths at two pins; user. The block was amended first.
  - Instruction 1 of the old block, "Switch to the work branch" as the first step → the skill is loaded first, then the switch → after the switch a skill file is the one of the work branch (Tasks 8 and 12.2).
  - Not in the old block: the restore of the gate from `origin/master` → added as part of instruction 1 → XC-08; user.
  - Instruction 3, "links the commit and the task log" → the link of the log names the head of the work branch → the head is what the comparison describes.
  - Instructions 5 and 6, the live check and the record → not run yet → they follow commit and push, as in Tasks 10 to 12.2.
- **Assumptions / choices:**
  - `origin/master` is in the workspace of a run (Task 8), and `git restore --source` works there as in the simulation. No run has shown it.
  - Copilot CLI keeps both skill texts through a run of several minutes; the stage skill cannot be loaded again after the switch.
  - GitHub renders a full commit hash in a comment as a link, so "links the commit" needs no Markdown link. The comment had this form since Task 11.
  - The comparison lists at most 300 files. On a work branch with more, the log of a task can be missing from the list, and the comment then says that the branch holds none.
  - The limits stay at 20 minutes for the agent step and 300 credits. A task run with the real procedure is not measured.
- **Scope notes:**
  - `factory-plan` changes by its pin only; its lock file changes in four lines.
  - The single-task run keeps its skill and its prompt section. It now gets the kit's skill installed and the CLI on its `PATH`, which it does not use.
  - `docs/work/master/plan.md` changes outside the block: the `Depends on` line of Task 14 and the `Touches` lists of four cross-cutting criteria.
  - `docs/specs/playground-second-slice.md` changes in three places.
  - The facts of an issue gain the field `files`. The start step and the decision in `transitions.mjs` do not read it.
- **Read next:**
  - `.github/skills/factory-task/SKILL.md`, steps 2, 4 and 5 and "After a stop" — the order of switch, restore, gate and commit, and what a run does when it stops.
  - `.github/factory/github-access.mjs`, `isTaskLog` and `taskLogUrl` — which name counts as a log and which commit the link names.
  - `.github/workflows/factory-implement.md`, `skills:`, `pre-agent-steps` and the section "Task run" of the prompt — the one place of the pin, and what reaches the agent.

### Test Evidence

All on the final code, Node 20, gh-aw v1.2.2, inside the session sandbox, which has no `gh` login.

- The tests were written first: `node --test .github/factory/github-access.test.mjs .github/factory/transition-run.test.mjs` before the implementation → `tests 61`, `pass 47`, `fail 14`; the seven new tests and the seven that assert the changed fact or comment.
- `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`. Before this task the suite had 123 tests.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The sandbox denied `api.github.com`, as in Task 12.2.
- The lock file `factory-implement.lock.yml`:
  - `GH_AW_INFO_SKILLS` lists `.github/skills/factory-implement`, `.github/skills/factory-task` and `lutzleonhardt/casefile/unattended/task-run/SKILL.md@8e84e4d33910c2ad3a673a58cb1b8c67eaca3c06`, and the activation job has one install step for each.
  - In the agent job, `Restore inline skills from activation artifact` (line 913) stands before `Set up Node` (917), `Install dependencies` (922) and `Install the casefile CLI` (924), which calls `.github/factory/casefile-cli.sh "$bin" .github/workflows/factory-implement.md`.
  - `GH_AW_GITHUB_RUN_ID` occurs 11 times, as in `factory-plan.lock.yml`; before this task 9 times. The prompt now names the link to the run.
- `git diff` of `factory-plan.lock.yml` → four changed lines: the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS`, the last two with `@8e84e4d…` in place of `@987782f…`.
- `casefile check` → `no checks in docs/checks`, exit 0.
- `awk 'length > 100'` over the five changed scripts and tests → no line.
- `git status --short -- .github docs` → 13 modified paths and the new directory of the stage skill before this wrap-up; `git diff --cached --stat` is empty.

The kit at the pin:

- `git ls-remote https://github.com/lutzleonhardt/casefile.git`, without a credential helper → `8e84e4d33910c2ad3a673a58cb1b8c67eaca3c06 refs/heads/unattended-skills`.
- In the local clone of the kit: `git ls-tree -l 8e84e4d…` → `casefile` 30,806 bytes, blob `4944632`; `unattended/plan-run/SKILL.md` 18,153 bytes, blob `dd62ce7`; `unattended/task-run/SKILL.md` 24,361 bytes, blob `e05b473`. `git ls-tree -l 987782f` gives the same two blobs for the CLI and `plan-run`.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-implement.md` → `casefile CLI of kit commit 8e84e4d33910c2ad3a673a58cb1b8c67eaca3c06`, exit 0; `git hash-object` of the installed file → `4944632…`, mode `-rwxr-xr-x`. The same call with `factory-plan.md` → the same line, exit 0.

Temporary probe, a simulation of the workspace of a task run. It lies under `/tmp/claude-1000/task-run-switch-probe/`, with the installed CLI under `/tmp/claude-1000/casefile-probe-2/`, both outside the repository. The session's attempt to delete them was declined by the permission check; the working tree holds nothing of them.

- The set-up: a clone of this repository with the change set of this task as a scratch commit on `master`, the branch `factory/fq-32` at `14b8fdf`, and a branch `factory/fq-99` whose `gates.conf` has one more line. The workspace is built as the checkout action builds it: `git init`, `git remote add`, `master` at depth 1, then the branches `factory/fq-*` at depth 1. A line is appended to the tracked skills `factory-task` and `factory-implement`, and the kit's `task-run` is put into `.github/skills/task-run/` as an untracked file.
- Before the switch: `git status --short` → ` M .github/skills/factory-implement/SKILL.md`, ` M .github/skills/factory-task/SKILL.md`, `?? .github/skills/task-run/`.
- `git switch factory/fq-32` alone → refused, `.github/skills/factory-task/SKILL.md` would be overwritten.
- Step 2 of the stage skill, `git checkout -- .github/skills`, `git switch factory/fq-32`, then the restore of the three gate files → exit 0. `git status --short` → `?? .github/skills/task-run/` only. `.github/skills` holds `factory-implement`, `factory-plan` and `task-run`: the stage skill is not on that branch. `gates.sh` has the mode `-rwxr-xr-x`.
- `git log --oneline` → one line, `14b8fdf plan: add the plan of issue 32`. `git diff --stat HEAD~1` fails. `git ls-files 'docs/work/fq-32/task-log/task-1-*.md'` → no path.
- `casefile root -v`, with the CLI of the pin first on the `PATH` → `mode: home`, `scope: fq-32`, `work root: docs/work/fq-32`.
- A log file and one changed source file, added by path and committed as `task-1: scratch` → the commit holds those two files, `git status --short` still shows `?? .github/skills/task-run/` only, and the branch is one commit ahead of `origin/factory/fq-32`.
- On `factory/fq-99`: the last line of `gates.conf` is the one of the work branch; after the restore `git status --short` shows ` M .github/factory/gates.conf`, the last line is the `build` check, and `git diff --quiet origin/master` over the three files exits with 0.
- A first build of the probe used `git clone --depth 1` for the workspace. `git switch factory/fq-32` failed there with "invalid reference", although `origin/factory/fq-32` existed: such a clone has a refspec for one branch, and git guesses a branch from the refspec. That workspace is not the one of a run and was replaced.

Not tested: everything on GitHub. In particular the install of `task-run` in the activation job, the load of both skills by Copilot CLI, the restore of the gate in a run, the gate between the two phases, a log and a commit written by a run, the hand-over, and the comment with its link. The chain on issue 32 is that test.

### Acceptance Coverage

- **T13.1-AC-01** — skipped: seen only in a chain on GitHub. The chain follows commit and push, as the live checks of Tasks 10 to 12.2 did.
- **T13.1-AC-02** — skipped: as above. `task-run` at the pin prescribes the order and the five front matter fields.
- **T13.1-AC-03** — skipped: as above; the session of each run shows it.
- **T13.1-AC-04** — skipped: as above. The stage skill places the gate before the phases Log and Commit and says "Go on only when its verdict says `status=GREEN`".
- **T13.1-AC-05** — skipped: as above. In the simulation a commit staged by path leaves `.github/skills/task-run/` untracked.
- **T13.1-AC-06** — partial: the wording and the lookup are tested, `T13.1-AC-06: the comment after a finished task links the commit and the task log` in `transition-run.test.mjs` and `T13.1-AC-06: its address names the head of the work branch and makes no call` in `github-access.test.mjs`. The comment on an issue has not been seen.
- **XC-06** (contribution) — the decision at the end of a run is unchanged, and its tests pass. A run that stops commits nothing and ends as blocked through the end job; not seen live with the real procedure.
- **XC-07** (contribution) — a task run writes through `push_to_pull_request_branch` only; the stage skill forbids a merge, an approval, a push to the default branch, a new branch and `create_pull_request`. Live pending.
- **XC-08** (contribution) — both skills are loaded before the switch and none after it; skill and CLI are of the commit the default branch pins; the gate is restored from `origin/master`. All three are steps the agent carries out, and none was seen in a run.
- **XC-09** (contribution) — the section "Single-task run" of the prompt and the skill `factory-implement` are unchanged. Every run of the workflow now installs the kit's skill and the CLI; a single-task run on this workflow is the live check of Task 13.2.

### Open Issues

- The chain on issue 32 and the section "What the task runs show, for the kit" are open, instructions 5 and 6 of the block (→ Task 13.1, after commit, push and the user's go-ahead)
- No stage skill says that a run reads no comments (→ Task 13.2)
- A single-task run has not run on a workflow that installs the kit (→ Task 13.2)
- The limits of a task run, 20 minutes and 300 credits, are those of the stub; the chain gives the first figures (→ Task 13.1, point 14 of the record, and Task 14)
- Promoted: the plan of `fixture.sh` says "Change no other file", against the log of a task run, and the thirty minutes in `labels.md` are the figure of the stub (→ improvements register)
- Promoted: the pin names a commit of the kit's unmerged branch `unattended-skills` (→ improvements register)

### Context for Next Task

The interface:

- The prompt of a task run names: repository, issue, work branch, work root, task, pull request, link to the run. It loads `factory-task`; the five steps of the stub are gone.
- `createGitHubAccess(...).readFacts()` → `{ labels, pullRequest, planText, commits, files }`, `files` as the paths the work branch added or changed against the default branch.
- `createGitHubAccess(...).taskLogUrl(serverUrl, { commits, files }, task)` → the address of `docs/work/fq-<issue>/task-log/task-<task>-<slug>.md` at the head of the work branch, or null.
- `endRun(facts, run, writer)`: `run` has the new field `taskLogUrl`, a string or null.
- The comment after a finished task: `Task <n> is done: <sha>`, then `Log: [<file name>](<address>)` or ``The work branch holds no log `task-<n>-<slug>.md`.``, then a blank line and what follows.
- The pin of the kit stands in the `skills:` entry of both workflow sources. To move it: change both, run `./.github/factory/compile.sh`, commit the sources with their lock files.

For the live check and the record of this task:

- `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 32 implement plain 5`, after commit and push. Issue 32 has `factory-status:your-turn`, pull request 33 is a draft on `factory/fq-32` at `14b8fdf`, the plan has five open tasks.
- The 14 points of the record stand in the block of Task 13.1. The evidence of a run is in its artifact `agent`: `agent-session.jsonl`, `pre-agent-audit.txt`, `skill_inventory.json`, `agent_usage.json`; the line of the CLI step is in the job log.
- For point 11: the first run of the chain is started by a label and has the title and the text of the issue in its prompt, in the section of the single-task run. The comment with the search drawer is in no prompt.
- For point 1: at the commit the tree of a run holds `?? .github/skills/task-run/` and no modified skill file, because step 2 reverts them. A restored gate file shows as modified only on a work branch whose gate differs; on `factory/fq-32` it does not.
- A run of this chain that stops is a finding for the kit's Task 4. `factory:implement` then runs the same task again.

For Task 13.2:

- `factory-task` has a section "After a stop" with a plain report; the fixed form and the proposal for a changed plan replace it.
- The stop after the second verdict that is not `GREEN` already stands in the section "Gate".

Gotchas:

- A probe of a run's workspace has to be built with `git init` and `git remote add`. After `git clone --depth 1`, `git switch <work branch>` finds no branch to guess from.
- In zsh `$PIN:unattended/…` applies the modifier `:u` to the variable; write `${PIN}:…`.
- `compile.sh` tries to reach `api.github.com`; inside the session sandbox that is denied and the compile still succeeds.
- State of the fork, unchanged by this session: `master` at `2eea5a0`; issue 32 with pull request 33 open; the work branches `factory/fq-9`, `factory/fq-15`, `factory/fq-22` and `factory/fq-32`.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |  21 ++--
 .github/factory/github-access.mjs            |  45 ++++++--
 .github/factory/github-access.test.mjs       |  60 ++++++++++-
 .github/factory/labels.md                    |  10 +-
 .github/factory/run-comments.mjs             |  12 ++-
 .github/factory/transition-run.mjs           |   9 +-
 .github/factory/transition-run.test.mjs      |  37 +++++--
 .github/workflows/factory-implement.lock.yml |  49 ++++++++-
 .github/workflows/factory-implement.md       |  34 ++++--
 .github/workflows/factory-plan.lock.yml      |   8 +-
 .github/workflows/factory-plan.md            |   2 +-
 docs/improvements.md                         |   2 +
 docs/specs/playground-second-slice.md        |   6 +-
 docs/work/master/plan.md                     | 151 +++++++++++++++++++--------
 14 files changed, 343 insertions(+), 103 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/labels.md
 M .github/factory/run-comments.mjs
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
 M docs/specs/playground-second-slice.md
 M docs/work/master/plan.md
?? .github/skills/factory-task/
?? docs/work/master/task-log/task-13.1-task-run-green-path.md
```

HEAD is `2eea5a0`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 8f1d8d4a-3462-4456-82b8-1366a9841ffd (2026-12-10) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/8f1d8d4a-3462-4456-82b8-1366a9841ffd.jsonl
