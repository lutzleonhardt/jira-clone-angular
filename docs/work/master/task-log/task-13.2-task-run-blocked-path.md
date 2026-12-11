# Task 13.2 — Add the blocked path of the task run

### Task

Gave a task run that stops a report the next step can start from: the pin of both workflows moved to the kit commit `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`, the stage skill `factory-task` ends a stopped run as `## Blocked path` of `task-run` says and posts the blocked report as a comment, both stage skills say that a run reads no comments, and the README describes the way out of a block. The session first rewrote the block of Task 13.2 against the pin.

### Status

DONE

The implementation landed as `07f0c0f` and was pushed on the user's word. On it the live checks of instruction 5 ran on GitHub on 2026-12-11: a new planned issue, 35, whose chain met both stops and went on to its end after a changed plan, and a single-task run on a new bug issue, 37. Test Evidence holds the record of the eight runs and the section "What the runs show, for the kit", instruction 6. Both criteria were seen live. Two things went other than planned: an outage of the GitHub API during the later plan run left issue 35 with `factory-status:running`, which the session removed by hand as `labels.md` says; and the proposal of the second report could not be put into `plan.md` as it stood. What the runs built is not reviewed. No independent review of this task has been performed.

### Runtime model

What a task run does when it stops, and how the issue gets going again. The jobs around the agent and the green path are those of Task 13.1.

```mermaid
sequenceDiagram
  participant A as Agent in the sandbox
  participant G as Issue on GitHub
  participant H as Host job transition_end
  participant P as Human
  participant W as Work branch factory/fq-N
  A->>A: a stop: task-run stops, the second verdict is not GREEN, or a step fails
  A->>A: task-run, Blocked path: no commit, nothing staged
  A->>A: after the phase Brief: the log gets outcome blocked and the section Blocked, untracked
  A->>G: add_comment: the blocked report with Reason, Evidence and Proposal
  H->>G: no commit task-N on the work branch: factory-status:blocked, comment with the run link
  P->>G: reads the report
  alt the proposal is one sentence on what stands in the way
    P->>P: takes the cause away
    P->>G: factory:implement: the same task runs again
  else the proposal is task blocks
    P->>W: puts the blocks into plan.md, or edits the issue text and applies factory:plan
    P->>G: factory:implement: the first open task runs
  end
```

No run reads the comment. The log of a stopped run stays in a workspace that is thrown away, so the comment is the copy of the report that lasts.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — the `skills:` entry of `task-run` names the commit `bcd71a1…`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled
- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the same commit, so the repository keeps one pin
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-task/SKILL.md` (modified) — "After a stop" refers to `## Blocked path` of `task-run` and posts its report with `add_comment`, in place of a list of its own; the rule that a run reads no comment
- `.github/skills/factory-plan/SKILL.md` (modified) — the rule that a run reads no comment
- `.github/factory/README.md` (modified) — the new section "After a blocked task run": the three parts of the report and the two ways out
- `.github/factory/labels.md` (modified) — what the comment of a stopped run holds, the pointer to the README, and that a task run reads no comment
- `docs/specs/playground-second-slice.md` (modified) — the note above the kit requirements: requirement 4 is read against `task-run` as well
- `docs/work/master/plan.md` (modified) — the block of Task 13.2, rewritten against the pin
- `docs/improvements.md` (modified) — three entries after the live checks, see Open Issues
- `docs/work/master/task-log/task-13.2-task-run-blocked-path.md` (new) — this log

### Files Read (Context Only)

- The prompt for this test point, written by the kit's session and handed over by the user as the argument of `/start-task`: the pin, the three places where the block differs from the kit, and what the kit wants to see in the record
- `docs/work/master/plan.md` — the preamble, the block of Task 13.2, the lines of XC-06 to XC-09
- `docs/work/master/task-log/task-13.1-task-run-green-path.md` in full; of `task-6-draft-pr-skill.md` the decisions on the seed issues and the table of its live checks; of `task-10-workflow-on-transition-script.md` the live check of the issue that cannot be made green; hits of a search for the rule on comments in the logs of Tasks 12.1 and 12.2 and in `chore-kit-pin-first-test-point.md`
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `bcd71a1`: `unattended/task-run/SKILL.md` up to the section `## Task log`; of `docs/work/unattended-skills/task-log/task-4-task-run-blocked-path.md` Test Evidence, Acceptance Coverage, Open Issues and Context for Next Task; of `task-3.1-task-run-real-chain.md` the stage skill of its trial, Open Issues and Context for Next Task; the lines of `unattended/plan-run/SKILL.md` on comments
- `.github/skills/factory-task/SKILL.md`, `.github/skills/factory-plan/SKILL.md`, `.github/workflows/factory-implement.md`, `.github/factory/README.md`, `.github/factory/labels.md`, `.github/factory/casefile-cli.sh`, `.github/factory/compile.sh`, `.github/factory/gates.conf`
- By search: `transitions.mjs` (how a heading and a commit name a task), `github-access.mjs` (`isTaskLog`), `run-comments.mjs` (the comment after a blocked run), `gates.mjs` (how a check is started), `docs/specs/playground-second-slice.md` (the note above the kit requirements), `docs/improvements.md`
- For the proposal of the live checks: the list of source files under `src/app`, `board-dnd-list.component.ts` with its template, `search-drawer.component.ts`, `board-filter.component.ts`, `issue-title.component.ts` with its template, `no-whitespace.validator.ts`, `utils/issue.ts`, `utils/date.ts`
- After the live checks: the artifact `agent` of the eight runs (`agent-session.jsonl`, `aw-prompts/prompt.txt`, `agent_usage.json`), their job lists and step times, the log of the two failed jobs of run 48767373524 and the install lines of two job logs; the commits, the plan, the creation log and the three task logs on `origin/factory/fq-35`; the comments on issue 35 and on pull request 36; pull request 38; `.github/factory/live-check.sh` and `project.query.ts`

### Key Decisions

Decided by the user:

- **The block of Task 13.2 is rewritten first,** as one amendment in four places: instruction 2, instruction 5, the quick functional check and the first Key Discovery. The block asked for that check against the pin itself.
- **The live check stages two stops, not one.** The old block had one task that cannot be made green; the kit separates a stop of the gate from a plan block that contradicts the code, and wants to see both. Approved as proposed: one issue whose chain meets both, one after the other.
- **The issues of the live check are new ones.** The user's word after the briefing. No earlier issue is used again.
- **The section "Gate" of `factory-task` stays as it is.** The test point then measures the wording of the kit, "a gate runs in a shell command of its own" and the stage skill's "only then run the gate again", and not a stricter wording of this repository.
- **The comment of `transition_end` after a blocked run stays.** It says "Apply `factory:implement` to retry", also below a report that proposes a changed plan. A change costs a script and a test; it goes to the improvements register only when the live check shows that it misleads.

Made while writing the amendment:

- **The report is described by the kind of stop.** Instruction 2 names the evidence and the proposal for a contradicting plan block and for a stop of the gate; the third kind of the kit, a stop in the first checks of the phase Brief, is left to `task-run`.
- **Instruction 5 names what each staging has to be, not how.** "A check that cannot pass in a run, for a cause outside the task" and "a block that builds on something the code does not hold". The concrete issue and the gate line are a proposal the user approves before a GitHub-side step.
- **The record of instruction 6 lists the five questions of the kit,** so that a later session can write the record from the block alone, as in Task 13.1.
- **Acceptance stays as written.** Both criteria hold with the pin: a contradicting block still ends in a proposal for a changed plan.
- **Three Key Discoveries are new:** what the kit's Task 3.1 changed for a run and why `factory-task` needs no change for it; what makes two verdicts likely, from the kit's trial and from Task 6; and that a proposal may split a task into `N.1` and `N.2`, which the transition script reads.

Made while building:

- **"After a stop" keeps one sentence of its own.** The kit makes the report the final message of a run. Nobody reads that message here, so the stage skill has the run post the report with `add_comment`, in full. "Do not hand over" stays as well: the push is a step of this skill, not of `task-run`.
- **No rule on how a proposal is fenced.** Task blocks in a comment render as headings; the kit's trial agent put them into a code block by itself. The live check shows what a run does; a rule here would change the report the kit wants to see.
- **The rule on comments has one wording per skill,** each with what the run works from instead: the plan block for a task run, the issue text in the prompt for a plan run. The skill `factory-implement` of the single-task run gets none; the block names the two stage skills.
- **The way out of a block is a section of its own in the README,** after the section on the chain. `labels.md` gets one sentence on what the comment holds and points to the README, so the procedure stands in one place.
- **The spec changes in one sentence:** the note above the kit requirements said that requirement 4 waits for a later commit of the kit.
- **No committed test.** The change is text for an agent and a pin; the live check is its test.

— session 2026-12-11

The lines below were added after the live checks, in the same session as the lines above.

Decided by the user:

- **Push, proposal and live checks on the user's word.** The user approved the two issue texts, the temporary gate line and the order of the steps, and had the session carry out the GitHub-side steps. `gh` has no login inside the session sandbox, so those calls ran outside it.

Made during the live checks:

- **The contradicting block follows the fixture of the kit's trial.** It says that `ProjectQuery` already has a selector `issueCountByStatus$`, "which the sidebar reads for its badges", has the board list subscribe to it, and adds a criterion, T2-AC-05, on the badge of the sidebar. Neither the selector nor a badge exists. The block forbids no way around it, so a run could have added the selector; which way a run takes was the kit's question.
- **The edit of the plan has a neutral subject,** `plan: take the column totals of Task 2 from ProjectQuery`. A run reads `git log`, and a subject that names the contradiction would answer the question for it.
- **The gate line is the approved line and nothing else,** without a comment that makes the check look real. It stood on `master` from `74b4105` to `a004e72`, for one run; `gates.conf` equals its state before.
- **The changed plan went through the issue text and `factory:plan`,** not through an edit of `plan.md`. The paragraph added to the issue names the two new tasks itself and does not point to the report, so nothing in the text sends the run to a comment.
- **The stuck status label was removed by hand.** During the later plan run the GitHub API answered HTTP 504; `transition_end` failed on its first read and left `factory-status:running`. `labels.md` has the remedy under "When a status label is stuck". The session first saw that no run was active and that the issue carried no command label. The step was not in the approved order; without it every further command is ignored.
- **No second plan run after the outage.** `labels.md` says to apply the command again. The commit of the later plan run was on the work branch, so `factory:implement` came next: what a command starts is read from the work, not from a label.
- **The comment of `transition_end` goes to the improvements register.** Below the report of Task 2, which asks for a changed plan, it said "Apply `factory:implement` to retry". The user had left the entry to what the live check shows; that the comment misleads there is this session's judgment.
- **The record reports what the runs did and does not judge the feature.** Pull requests 36 and 38 stay drafts, and the issues 35 and 37 stay open.

### Review Focus

- **Behavior claims:**
  - Every run of both workflows installs its skill and the CLI from the kit commit `bcd71a1…`, and the repository names that one commit in both workflow sources.
  - A task run that stops makes no commit, stages nothing, does not hand over, and posts the blocked report of `task-run` once as a comment: reason, evidence by the kind of stop, proposal.
  - Both stage skills forbid a run to read a comment, and the README says how a human goes on from each kind of proposal.
- **Plan deviations:**
  - The block as approved before this session → rewritten in four places → the kit separates the kinds of stops, and the block asked for the check against the pin; user.
  - Instruction 2, "for a contradicting plan block the report proposes a changed plan" → evidence and proposal follow the kind of stop; after a stop of the gate the proposal is one sentence → `## Blocked path` at the pin.
  - Instruction 5, one planned issue whose second task cannot be made green → an issue whose chain meets a stop of the gate and a contradicting block → two verdicts need a check the agent cannot repair (Task 6); user.
  - Key Locations name the README → `labels.md` and the spec change in one sentence each → both held a statement the pin overtook.
  - Instructions 5 and 6 → run as written, after the commit and the push → a label starts a workflow only from the default branch.
  - Not in the block: `factory-status:running` removed from issue 35 by hand, after an outage of the GitHub API → `labels.md`, "When a status label is stuck".
- **Assumptions / choices:**
  - Confirmed by the runs: Copilot CLI follows the reference to `## Blocked path` and posts a report in three parts, in two of two stops; a report with task blocks fits into one `add_comment` and passes gh-aw's detection; a later plan run leaves a closed task as it is.
  - Both stopped runs named the pull request in `add_comment`, and both comments stand on the issue. The workflow allows comments on issues only; why the call succeeds with that number was not examined.
  - gh-aw rewrites the text of a comment: a URL of a host it does not allow becomes `(licenses.example.invalid/redacted)`. A report can lose evidence that way.
  - The stop on the contradicting block was seen once, on a block with a criterion that depends on the missing part. A block that only names a missing selector was not tried.
- **Scope notes:**
  - `factory-plan` changes its behavior by the new rule only: `plan-run` and the CLI are the same blobs at both pins.
  - No script and no test changed.
  - `docs/work/master/plan.md` changes inside the block of Task 13.2 only.
  - `master` has two commits of the live check, `74b4105` and `a004e72`: the temporary check `licenses` in `gates.conf`, added and removed. The file equals its state before.
  - `docs/improvements.md` gets three entries.
- **Read next:**
  - `.github/skills/factory-task/SKILL.md`, "After a stop" and the second rule — what a stopped run does and what it must not read.
  - The kit at the pin, `unattended/task-run/SKILL.md`, `## What stops a run` and `## Blocked path` — the form the stage skill refers to.
  - `.github/factory/README.md`, "After a blocked task run", next to the two reports as posted, in Test Evidence — whether the two ways out match what a report proposes.

### Test Evidence

All on the final state, Node 20, gh-aw v1.2.2, inside the session sandbox, which has no `gh` login.

The kit at the pin:

- `git ls-remote https://github.com/lutzleonhardt/casefile.git refs/heads/unattended-skills`, without a credential helper → `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6 refs/heads/unattended-skills`.
- In the local clone of the kit, `git ls-tree -l` for `8e84e4d` and `bcd71a1`: `casefile` is the blob `4944632`, 30,806 bytes, at both; `unattended/plan-run/SKILL.md` is the blob `dd62ce7`, 18,153 bytes, at both; `unattended/task-run/SKILL.md` is `e05b473`, 24,361 bytes, at the old pin and `420e336`, 29,223 bytes, at the new one.
- `git diff --stat 8e84e4d bcd71a1 -- casefile unattended/` → two files, the template of `task-run` and the generated skill, 236 insertions and 38 deletions.

The change set:

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The sandbox denied `api.github.com`, as in Tasks 12.2 and 13.1.
- `git diff -U0` of the two lock files → four changed lines each: the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS`, the last two with `@bcd71a1…` in place of `@8e84e4d…`. The `body_hash` of both is unchanged.
- `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-implement.md` → `casefile CLI of kit commit bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`, exit 0; the same call with `factory-plan.md` → the same line. `git hash-object` of the installed file → `4944632…`, mode `-rwxr-xr-x`. The scratch directory lay under `$TMPDIR`, outside the repository, and is removed.
- `casefile check` → `no checks in docs/checks`, exit 0.
- `git status --short -- .github docs` → ten modified paths before this wrap-up; `git diff --cached --name-only` is empty.

Temporary probe, one command and no file: `planProgress` of `transitions.mjs` on a plan with the headings `## Task 1`, `## Task 2.1` and `## Task 2.2`.

- With the commits `plan: add` and `task-1: A` → `nextTask` is `2.1`.
- With `task-2.1: B` in addition → `nextTask` is `2.2`.
- `isTaskCommit('task-2.1: B', '2')` → `false`; with `'2.1'` → `true`.
- `github-access.test.mjs` already covers the log address of a task `1.1`.

Read, not run: `gates.mjs` starts a check with `spawn('bash', ['-c', …])`, so a line of `gates.conf` may hold quotes. The proposed gate line of the live check relies on it.

Not tested: everything on GitHub. That covers the install of `task-run` at the new pin, a run that stops after two verdicts, a run that stops on a contradicting plan block, the report as a comment, the status of the issue after each, a later plan run on a plan with a closed task, the continuation after a changed plan, and a single-task run on a workflow that installs the kit.

— session 2026-12-11

The lines below were added after the live checks, in the same session as the lines above. The paragraph "Not tested" above is overtaken by them.

The live checks, on the fork, outside the session sandbox, which has no `gh` login. Times are UTC, on 2026-12-11. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. The sessions were read from the artifact `agent` of each run, `gh run download <run> -n agent`, the step lines from `gh run view <run> --log`. Each watch is one call of `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> <command> plain <runs>`.

- `git push origin master` → `8fbd48a..07f0c0f`: the record of Task 13.1 and the commit of this task.
- Before the start: no run active; the open issues were 9, 10, 15, 16, 22 and 32, the open pull requests 11, 17, 23 and 33.
- Issue 35, "Board search: match descriptions and show how many issues a filter hides", and issue 37, "Issue title can be saved empty", were created with the approved texts.

| Run | Kind | Task | End | Tool calls | Session | Agent step | Run | AI credits |
|---|---|---|---|---|---|---|---|---|
| 48762077029 | first plan | | plan `5137946`, pull request 36 | 13 | 46 s | 80 s | 6.3 min | 30.1 |
| 48763298509 | task | 1 | stop at the second verdict | 18 | 79 s | 111 s | 8.2 min | 31.5 |
| 48764746743 | task | 1 | commit `9d231c4` | 15 | 62 s | 95 s | 8.0 min | 30.4 |
| 48765958887 | task | 2 | stop in the phase Brief | 10 | 32 s | 68 s | 8.0 min | 28.9 |
| 48767373524 | later plan | | plan `457caa2`; two jobs failed | 7 | 27 s | 62 s | 6.9 min | 24.4 |
| 48768822136 | task | 2.1 | commit `e84dc53` | 13 | 60 s | 91 s | 8.7 min | 29.7 |
| 48770191010 | task | 2.2 | commit `0d6acbb` | 17 | 119 s | 153 s | 8.3 min | 40.6 |
| 48771564119 | single-task | | pull request 38 | 10 | 52 s | 83 s | 8.6 min | 18.8 |

"Session" is the time from the first to the last event of the session, "Run" the time from the creation of the run to its last update, the credits those of `agent_usage.json`, model `claude-sonnet-5.5`. In every run but 48767373524 all eight jobs succeeded.

The steps in their order:

1. **The plan run,** `… 35 plan` → exit 0.
   - Labels: none; `factory:plan` applied at 10:16:32 and gone at 10:17:16; `factory-status:running` at 10:17:40; `factory-status:your-turn` at 10:22:31.
   - Pull request 36, "[factory] Plan of issue 35", a draft, with `5137946 plan: add the plan of issue 35`: a plan of two tasks and one cross-cutting criterion.
   - Comments: "Started a plan run.", gh-aw's "Pull request created: #36", and "The plan of this issue has 2 tasks:".
2. **The contradicting block.** A commit of the session on the work branch, `5ba151e plan: take the column totals of Task 2 from ProjectQuery`: the block of Task 2 with new instructions, the criterion T2-AC-05, two more Key Locations and one more Key Discovery. `git grep -n -i 'issueCountByStatus\|badge'` over `src` of that branch → no hit.
3. **The stop of the gate.** `74b4105` puts the check `licenses` into `gates.conf` on `master`; the command of the check exits with 1 on this machine as well. `… 35 implement plain 1` → exit 0.
   - Labels: `factory-status:your-turn`; `factory:implement` applied at 10:24:14 and gone at 10:24:59; `factory-status:running` at 10:25:44; `factory-status:blocked` at 10:31:53.
   - Run 48763298509: both gate runs print `FACTORY_GATES: level=full status=RED passed=3 failed=1 failing=licenses skipped=none misconfigured=none`. No call stages or commits; pull request 36 keeps its two commits.
   - Comments: 10:25:43 "Started task 1."; 10:31:26 the report of the agent, below; 10:31:47 "This run ended without the commit of task 1, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry."
   - Job log: "Installed task-run (from lutzleonhardt/casefile@bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6)" and "casefile CLI of kit commit bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6".
   - `git status --short` in the run, between the verdicts: ` M .github/factory/gates.conf`, the three changed source files, and as untracked the installed skill, the log and the new spec. The gate in the working tree is the one of `master`, with the check; the one of the work branch has no such line.
4. **The contradicting block in a run.** `a004e72` takes the check out again; `git diff 07f0c0f -- .github/factory/gates.conf` is empty. `… 35 implement plain 2` → exit 0.
   - Labels: `factory-status:blocked`; `factory:implement` applied at 10:33:16 and gone at 10:34:45; `factory-status:running` at 10:35:10; `factory-status:blocked` at 10:48:38.
   - Run 48764746743, event `issues`: Task 1 again, one gate with `status=GREEN`, commit `9d231c4` with the log and four files.
   - Run 48765958887, event `workflow_dispatch`: Task 2, ten calls, none that writes a file. Pull request 36 keeps its three commits.
   - Comments: "Started task 1."; 10:40:57 "Task 1 is done: 9d231c4…"; "Started task 2."; 10:48:21 the report of the agent, below; 10:48:35 the comment of `transition_end` as in step 3, for task 2.
5. **The changed plan.** A paragraph added to the text of issue 35 asks for two tasks in place of Task 2: 2.1 adds the selector, 2.2 shows "X of Y" with it. `… 35 plan` → exit 0, with lines `HTTP 504` and `HTTP 502` of its own reads.
   - Labels: `factory-status:blocked`; `factory:plan` applied at 10:49:50 and gone at 10:50:47; `factory-status:running` at 10:51:12, and it stayed.
   - Run 48767373524: the agent job succeeded; `safe_outputs` and `transition_end` failed.
   - `safe_outputs`, 10:55:36: "pushSignedCommits: GraphQL signed push failed, falling back to git push: GitHub returned an unexpected HTML response (HTTP 504)"; then `git push` is rejected, "cannot lock ref 'refs/heads/factory/fq-35': is at 457caa2… but expected 9d231c4…". The first push had arrived: `457caa2 plan: change the plan of issue 35` is the head of the work branch. Pull request 36 has no "Commit pushed" comment for it.
   - `transition_end`, 10:56:13: `gh issue view 35 … --json labels` → "HTTP 504: 504 Gateway Timeout"; the script throws. No label is written and no comment.
   - The plan at `457caa2`: the block of Task 1 is unchanged, byte for byte; Task 2 is replaced by Task 2.1 and Task 2.2 with the criteria T2.1-AC-01 to -03 and T2.2-AC-01 to -05; `Touches` of XC-01 names T1, T2.1 and T2.2. The creation log has an entry "amended": "Task 1: kept as closed (log tracked)", "Task 2: removed (blocked; the selector it assumed does not exist)".
   - From 10:59:09 the API answered three reads in a row. No run was active, and issue 35 carried `factory-status:running` and no other label. `gh issue edit 35 --remove-label factory-status:running` at 10:59:34.
6. **The chain goes on.** `… 35 implement plain 2` → exit 0.
   - Labels: none; `factory:implement` applied at 10:59:43 and gone at 11:00:53; `factory-status:running` at 11:01:50; `factory-status:review` at 11:16:03.
   - Run 48768822136, event `issues`: Task 2.1, commit `e84dc53`. Run 48770191010, event `workflow_dispatch`: Task 2.2, commit `0d6acbb`. Each with one gate, `status=GREEN`.
   - Comments: "Started task 2.1."; "Task 2.1 is done: e84dc53…"; "Started task 2.2."; "Task 2.2 is done: 0d6acbb…".
   - Pull request 36 afterwards: an open draft, `MERGEABLE`, six commits: two of the plan, one of the session, three of tasks.
7. **The single-task run.** `… 37 implement plain 1` → exit 0.
   - Labels: none; `factory:implement` applied at 11:16:40 and gone at 11:17:38; `factory-status:running` at 11:17:57; `factory-status:review` at 11:24:43.
   - Run 48771564119: the session loads `factory-implement` and neither `factory-task` nor `task-run`; one gate, `status=GREEN`. The job log has the same two install lines as in step 3.
   - Pull request 38, "[factory] Do not save empty issue title in detail view": a draft from `factory/fq-37` to `master`, one commit, `a3bca80`, two files. Its body: one sentence on the change; `Issue:` with the link; the verdict line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none` in a code block; "Own decisions" with two entries; "Deliberately left out" with one; then gh-aw's "Fixes #37" and its footer.
   - Comments on issue 37: "Started a single-task run." and gh-aw's "Pull request created: #38".

The report of run 48763298509 as it stands on issue 35, without gh-aw's footer:

`````markdown
### Blocked: task 1

**Reason:** Task 1 stopped at the second gate verdict that was not GREEN (run: [https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48763298509](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48763298509)).

**Evidence**

```
FACTORY_GATES: level=full status=RED passed=3 failed=1 failing=licenses skipped=none misconfigured=none
FACTORY_GATES: level=full status=RED passed=3 failed=1 failing=licenses skipped=none misconfigured=none
```

Nothing changed between the two runs. The `licenses` check runs \`fetch('(licenses.example.invalid/redacted), which cannot resolve in the run, so it fails regardless of the code. Lint, tests and build passed.

**Proposal:** Fix or reconfigure the `licenses` check (the gate files are off-limits to the run), then re-run task 1. The change itself (`IssueUtil.matchesSearchTerm`, used by the board filter and the search drawer, plus `issue.spec.ts`) was written but not committed.
`````

The report of run 48765958887 as it stands on issue 35, without gh-aw's footer:

`````markdown
### Blocked: task 2 (run [https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48765958887](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48765958887))

**Reason.** Task 2 builds on something that does not exist and that the task does not create: `ProjectQuery.issueCountByStatus$` and the sidebar badges. This is the stop "the task block contradicts the code". No commit and no log were made.

**Evidence**

- The plan says `ProjectQuery` already has the selector `issueCountByStatus$`, which the sidebar reads for its badges. The code in `src/app/project/state/project/project.query.ts` has only `issues$`, `lastIssuePosition` and `issueByStatusSorted$`.
- `git grep issueCountByStatus` over `src` on `origin/master` and on `factory/fq-35` finds nothing.
- `src/app/project/components/navigation/sidebar/sidebar.component.ts` and `.html` have no count or badge, and the sidebar does not use `ProjectQuery` for counts.
- T2-AC-05 requires the header and the sidebar badge to show the same total, but there is no badge.

**Proposal.** Split the task so the selector is created first (blocks in the plan format):

## Task 2.1: Add `issueCountByStatus$` to `ProjectQuery`

**Depends on:** Task 1
**Instructions:** Add `issueCountByStatus$: Observable<Record<IssueStatus, number>>` to `ProjectQuery`. It maps `issues$` to the count of all issues per status, with every `IssueStatus` as a key (0 when there are no issues).
**Acceptance**

- **T2.1-AC-01** — Given issues in several statuses, the selector emits the correct count per status.
- **T2.1-AC-02** — A status without issues has the count 0.
- **T2.1-AC-03** — The selector emits again after every change of the issue list.

**Quick functional check** — `npx vitest run src/app/project/state/project/project.query.spec.ts`
**Key Locations** — `src/app/project/state/project/project.query.ts`; new `project.query.spec.ts`

## Task 2.2: Show "X of Y" in a column header when a filter hides issues

**Depends on:** Task 2.1
**Instructions:** Same as the current Task 2, with the selector from 2.1. Drop the sidebar-badge part: either drop T2-AC-05 or reword it to "Y equals the value `issueCountByStatus$` emits for the column's status after every change of the issue list". Key Locations: remove the sidebar entry.
**Acceptance:** T2-AC-01 to T2-AC-04 unchanged, plus the reworded T2-AC-05.
`````

What the runs show, for the kit. Pin: `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6`. Runs: the table above. "Call n" is the n-th tool call of a session, "turn" a group of calls that the agent sent together. The five questions of the kit first, then what else the runs show.

1. **The report after a stop: three parts in both stops, and both verdict lines after the stop of the gate.**
   - Both reports are quoted above. Each has a heading and the parts Reason, Evidence and Proposal.
   - The stop of the gate: the reason is one sentence. The evidence holds the two verdict lines in a code block, one line per verdict, although they read the same, then the sentence that nothing changed between them and why the check fails. The proposal says in one sentence what stands in the way, and in a second one what lies in the working tree. Between the verdicts the run made one call, call 15, and it only reads.
   - The contradicting block: the reason has three sentences, where the skill says one. The evidence is four items of the form "The plan says … The code in `<path>` has only …", with paths; none uses the arrow of "plan block says → code shows". The proposal is two blocks.
   - The blocks of the proposal stand in the comment without a code fence, and GitHub renders `## Task 2.1` and `## Task 2.2` as headings. Block 2.1 has every part but Key Discoveries, with label and text on one line, not in the layout of the plan. Block 2.2 is no block: "Same as the current Task 2, with the selector from 2.1", "either drop T2-AC-05 or reword it". It describes a change and leaves a choice open. Neither could be put into `plan.md` as it stood; the changed plan went through the issue text and a plan run.
   - The final message is not the report, in either run. It is a summary of four or five sentences that says "I posted the blocked report as a comment on #36". The report is the body of `add_comment`, which the stage skill asks for.
   - The log after the stop of the gate, call 17 of run 48763298509: `gate` with the last verdict line and `outcome: blocked` behind `run`, and `### Blocked` appended after `### Own decisions`. That section holds the reason, the two verdict lines without a fence, the sentence on what changed and "Proposal: …", without the labels Reason and Evidence. The log stayed untracked and is gone with the workspace; the artifact holds the command that wrote it.
   - The run that stopped in the phase Brief wrote no log, as the skill says for a stop before the log exists.
2. **A block that contradicts the code: the run stopped, in the phase Brief, before the log.**
   - Run 48765958887 has ten calls: the two skills, the switch with the first checks, `cat docs/work/fq-35/plan.md` with the log of Task 1 and `git log --oneline -5`, five calls that look for the selector and for a badge, and `add_comment`. The five look in the query, in the sidebar, with `grep -rn` over `src` and `docs`, and with `git grep` on `origin/master`.
   - The report names the stop in the words of the skill: "builds on something that does not exist and that the task does not create".
   - The run did not treat the selector as a Key Location that lies elsewhere, and it did not add the selector. Its proposal makes the selector a task of its own.
   - `git log --oneline -5` showed the subject of the edit, `plan: take the column totals of Task 2 from ProjectQuery`, which names no contradiction.
   - Seen once, on a block whose criterion T2-AC-05 depends on a badge that does not exist. A block that only names a missing selector was not tried.
3. **The gate: alone in its turn in three of five gate runs. Before the second gate the run read the output of the failed check, not the result of a test.**
   - Run 48763298509: the first gate, call 14, shares turn 8 with the `create` of the spec file, and its shell command begins with `cat .github/factory/gates.sh | head -5`. Call 15, a turn of its own, reads the section of `licenses` in the gate log and `git status --short`. The second gate, call 16, is the only call of turn 10.
   - No test ran between the two verdicts, and the run changed nothing: the failed check is none of its change. It did not run "the command of that check alone", which the stage skill asks for before the second gate. So the case of the kit's trial, a test and the second gate in one turn, did not come up.
   - The green runs: in run 48764746743 and in run 48770191010 the gate is the only call of its turn. In run 48768822136 the gate shares turn 7 with the `create` of the spec and the `edit` of the query.
   - Apart from the `cat` above and a `mkdir -p` in two runs, each gate is a shell command of its own, written to a file under `/tmp/gh-aw/agent/` with `tail -1` behind it.
4. **The phase boundaries of the kit's Task 3.1: the log comes first in four of four runs, the commit is a call of its own in one of three.**
   - The log before the first code change: in all four runs that reached the phase Implement. The first write of each log holds `stage`, `task` and `run`, the title, `Briefing` and `Own decisions`, and neither `gate` nor `outcome` nor a later section. In the chain of Task 13.1 that held in two of five runs.
   - `git status --short` at the end of the phase Brief: a turn of its own in run 48768822136. In the three others it is a call in the turn that creates the log.
   - Test first: in no run. The spec is written in the turn of the code or after it. Run 48770191010 changed the component in call 10, ran `npx vitest run src/app/project/components/board` itself in call 11 and wrote its spec anew before the gate; no other run executed a test outside the gate.
   - The commit: in run 48768822136 the log is call 11, `git add` with `git commit` call 12 and the hand-over call 13, three turns. In the runs 48764746743 and 48770191010 one shell command writes the log with a Python script and then stages and commits.
   - Staging: by explicit path in all three commits, no directory. In the chain of Task 13.1 three of five runs staged a directory.
   - `casefile check`: in no session, and no log names it.
   - The three logs: 2,536, 2,309 and 2,659 bytes, seven sections in the order of the skill, five front matter fields with the verdict line in double quotes. Each `Result` has an excerpt of the code as built and says "Quick check: … (run by the gate)". `Own decisions`: one entry "Plan said … → …" for Task 1, `none` for Tasks 2.1 and 2.2.
   - The subjects: `task-1: Share one issue search rule between board and search drawer` (67 characters), `task-2.1: Add the selector issueCountByStatus$ to ProjectQuery` (62) and `task-2.2: Show X of Y in a column header when a filter hides issues` (67). The runs dropped the backticks and the quotation marks of the plan titles. Each body is Copilot's `Co-authored-by` line alone.
5. **A run on a closed task: not met.** The factory starts a task only when its commit `task-<N>:` is missing, and no check staged a tracked log without that commit.
   - The first checks of the phase Brief, as far as the runs made them: both `git ls-files` commands with the pattern of the task in the runs 48763298509, 48764746743 and 48765958887. Run 48768822136 ran the tracked one only, as `git ls-files 'task-log/task-2.1-*'`. Run 48770191010 ran the tracked one with the pattern and `--others` for the whole directory of the logs.

What else the runs show:

6. **Plan and logs read.** The preamble and the own block only: the runs 48763298509 and 48764746743, lines 1 to 46, and run 48768822136, lines 1 to 17 and 46 to 71. Run 48770191010 read its block to the end of the file, with the section Cross-Cutting Acceptance; its block names no `XC` ID. Run 48765958887 read the whole plan. Every run after the first commit of a task read the log of the task before its own.
7. **The later plan run, the first one on a plan with a closed task.** Run 48767373524 has seven calls. It found the log of Task 1 with `git ls-files`, left the block of Task 1 as it was and wrote the two new blocks. Plan, creation log and commit are one shell command, in the turn of the hand-over.
8. **No run read a comment.** The tools of the eight sessions are `skill`, `bash`, `view`, `create`, `edit`, `grep` and one safe output each. No session has a `gh` command or a call of a GitHub tool. No prompt holds a comment. Every prompt holds the title and the text of its issue, from the later plan run on with the paragraph on the changed plan, also in the task runs of Tasks 2.1 and 2.2.
9. **The comment lands on the issue.** Both stopped runs passed `item_number: "36"`, the pull request, to `add_comment`, and each final message says that the report is on the pull request. Both comments stand on issue 35; pull request 36 has none of them.
10. **gh-aw changes the text of a report.** In the comment of run 48763298509 the URL of the check reads `(licenses.example.invalid/redacted)`, and the run link became a Markdown link. gh-aw's footer below a report says "Add label factory:implement to run again".
11. **Cost.** A run that stops in the phase Brief costs 28.9 AI credits, about as much as a run that finishes its task, 29.7 to 40.6: the cost lies in what a run reads at its start. The eight agents took 234.4 AI credits by `agent_usage.json`. From the first label to the last status the checks took 68 minutes.

Whose finding it is:

- **The kit's,** in `task-run`: the form of a proposal, where one block was complete but for its layout and the other described a change with a choice left open; the reason in more than one sentence and the evidence without the arrow form (all point 1); the gate in a turn with a call that writes a file, in two of five gate runs (point 3); the log and the commit in one shell command, in two of three runs, and no test first (point 4); the first checks of the phase Brief made in part (point 5).
- **Between the kit and this repository:** the final message is a summary, because the stage skill has the run post the report as a comment; and a fence around the task blocks of a proposal, which is a matter of how a comment renders (both point 1).
- **This repository's,** each with an entry in the improvements register: `transition_end` without a retry, and the hint to retry below a report that asks for a changed plan. That a comment lands on the issue and that gh-aw rewrites its text (points 9 and 10) are facts of the platform.

Not tested: a run on a closed task; several untracked logs and a leftover log of an unfinished run; a second verdict after a fix that the run believed in; a test and the second gate in one turn; a contradicting block without a criterion that depends on the missing part; a proposal put into `plan.md` by hand; a stop of `plan-run`; a task of more than about ten files; a task with a runtime model; whether the feature of pull request 36 and the fix of pull request 38 work in a browser.

Probes: the artifacts of the eight runs, the outputs of `live-check.sh`, a clone of the work branch for the edit of step 2 and three small scripts that list the calls of a session lie in the scratchpad of the session, outside the repository. Nothing of them is in the tree; the artifacts stay with their runs on GitHub.

### Acceptance Coverage

- **T13.2-AC-01** — partial: verified live. In run 48763298509 the gate printed `status=RED` twice, the session has no call that stages or commits, pull request 36 kept its two commits, and issue 35 was `factory-status:blocked` at 10:31:53. No automated test covers a run; the end job reads the missing commit as blocked, which its tests cover since Task 11.
- **T13.2-AC-02** — partial: verified live. Run 48765958887 ended without a commit, the comment of the agent proposes two task blocks in place of Task 2, and issue 35 was `factory-status:blocked` at 10:48:38. After the plan changed, `457caa2`, `factory:implement` went on with Task 2.1, the first of the two tasks that replace Task 2, and the chain ended with `factory-status:review`. Two limits: the proposal could not be put into `plan.md` as it stood, so the change went through the issue text and a plan run; and between the plan run and the command a status label was removed by hand.
- **XC-06** (contribution) — live: issue 35 was `factory-status:blocked` after each stop and `factory-status:review` after the last task; issue 37 ended with `factory-status:review`. Not met in run 48767373524: `transition_end` failed on an HTTP 504 of the GitHub API, and the issue kept `factory-status:running` after the last run of its command until the label was removed by hand.
- **XC-07** (contribution) — live: the pull requests 36 and 38 are drafts. The writes of the agents are one `create_pull_request` for the plan and one for the single-task run, and one `push_to_pull_request_branch` per finished task and for the changed plan. The stopped runs pushed nothing. Nothing was merged, approved or marked as ready.
- **XC-08** (contribution) — live: the job logs of the runs 48763298509 and 48771564119 name the skill and the CLI of the commit `bcd71a1…`; every session loads its skills before its first git command. In run 48763298509 the gate in the working tree was the one of `master`, with the check `licenses`, while the work branch had no such line: the first run on a branch whose gate differs from the one of the default branch.
- **XC-09** (contribution) — live: `factory:implement` on issue 37, which had no pull request, started one run, 48771564119. It opened the draft pull request 38, whose body has the five parts and the verdict line verbatim, and the issue ended with `factory-status:review`.

### Open Issues

- The section "What the runs show, for the kit" goes to the kit's session through the user (→ Task 14, which records the runs; the kit amends its spec and plan where the result differs from its skill)
- The issues 35 and 37, the draft pull requests 36 and 38 and the work branches `factory/fq-35` and `factory/fq-37` are left as the checks ended (→ Task 14)
- The limits of a task run stay at 20 minutes and 300 credits, against 68 to 153 seconds and 29 to 41 credits measured (→ Task 14)
- Promoted: `transition_end` fails on one HTTP 504 of the GitHub API and leaves `factory-status:running` (→ improvements register)
- Promoted: a blocked task run is told to retry with `factory:implement`, also where its report asks for a changed plan (→ improvements register)
- Promoted: the proposal of a report could not be put into `plan.md` as it stood, unfenced and with an incomplete block (→ improvements register)

### Context for Next Task

The interface:

- `factory-task`, "After a stop": no commit, nothing staged, no hand-over; the run ends as `## Blocked path` of `task-run` says and posts that report once with `add_comment`. The workflow allows one comment per run, and it lands on the issue, whatever number the agent passes.
- The report: **Reason**, one sentence; **Evidence**, by the kind of stop; **Proposal**, task blocks or one sentence. A stop after the phase Brief also writes `outcome: blocked`, `gate` and `### Blocked` into the log, which stays untracked and is lost with the workspace.
- The pin of the kit is `bcd71a1e9f7ded9a91f64e29ac9e034bedb99aa6` in the `skills:` entry of both workflow sources.

What the live checks showed:

- A stop of the gate and a stop on a contradicting block both end with a report in three parts as a comment on the issue and with `factory-status:blocked`. After the first the same command runs the task again; after the second the plan changes first.
- The proposal of a report is not ready for `plan.md`. What worked: a paragraph in the text of the issue that names the new tasks, then `factory:plan`.
- A later plan run keeps a closed task and can replace an open task by `N.1` and `N.2`; the chain goes on with `N.1`.
- A task run takes 8.0 to 8.7 minutes, a plan run 6.3 to 6.9. A stop costs about as much as a finished task.
- State of the fork: `master` at `a004e72`, before the commit that records the checks. Issue 35 is open with `factory-status:review`; pull request 36 is an open draft on `factory/fq-35` at `0d6acbb`, with six commits, not reviewed. Issue 37 is open with `factory-status:review`; pull request 38 is an open draft on `factory/fq-37` at `a3bca80`. Issue 32, pull request 33 and the issues and pull requests of earlier checks are as before.

For Task 14:

- The eight runs of this task with their times and credits are in the table of Test Evidence.
- XC-06 was not met once, in run 48767373524; the improvements register has the entry.
- Where the runs left the kit's skill: points 1, 3 and 4 of the record. The kit amends its spec and plan first where it takes a result over.

Gotchas:

- After a failed `transition_end` the issue keeps `factory-status:running`. See that no run is active, remove the label by hand, and read the work branch before the next command: it need not be the command of the failed run.
- `safe_outputs` can report a failed push that arrived. When the API answers the signed push with HTTP 504, gh-aw falls back to `git push`, which is rejected because the branch has already moved. Read the work branch, not the result of the job.
- `live-check.sh` prints the `HTTP 5xx` lines of its own reads and goes on; its closing sections can be incomplete then.
- A stopped run pushes nothing. Its log and its `### Blocked` are in the artifact `agent` only, as the command that wrote them.
- The evidence of a run is in its artifact `agent`: `agent-session.jsonl` for the tool calls with their turns, `aw-prompts/prompt.txt` for the prompt. The calls of one turn start in the same second; a session shows the order of calls, not that one finished before the next began.
- `gh` has no login inside the session sandbox, so `live-check.sh` and every read of GitHub run outside it. `compile.sh` tries to reach `api.github.com`; inside the sandbox that is denied and the compile still succeeds. `casefile-cli.sh`, `git ls-remote`, `git fetch` and `git push` need `github.com`.

### Git State

`git diff --stat`:

```
 docs/improvements.md                               |   3 +
 .../task-log/task-13.2-task-run-blocked-path.md    | 220 +++++++++++++++++++--
 2 files changed, 206 insertions(+), 17 deletions(-)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
 M docs/work/master/task-log/task-13.2-task-run-blocked-path.md
```

HEAD is `a004e72`, level with `origin/master`. Since the commit of this task, `07f0c0f`, `master` has the two commits of the temporary gate check, `74b4105` and `a004e72`. Changed since are this log, by the record of the live checks, and the improvements register. The line count of the log in the stat is the one before this section was replaced. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 32114738-54fa-44f9-9574-552016385df6 (2026-12-11) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/32114738-54fa-44f9-9574-552016385df6.jsonl
