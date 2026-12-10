# chore-kit-pin-first-test-point

### Task

Moved the pin of the casefile kit to `987782f9094d9d9375c72abaa572f157cabf77af`, the commit with the changed `plan-run`, and aligned the stage skill `factory-plan` and `labels.md` with it, for the first of the three test points of the kit's stage 2.

### Status

DONE

The pin is moved and compiled, and the stage skill and `labels.md` are changed. The change landed as `ab6987c` and was pushed on the user's word. On it the two live checks ran on GitHub on 2026-12-10 and ended as expected: a first plan on the feature issue 32, and a stop without a plan on issue 34, which describes no work. Test Evidence holds their record and the section "What the plan run shows, for the kit". One premise of the test was not met: the head of `master` is the `chore:` commit of this change, not a `task-…` commit. The record landed as `86328dc`. After it, on the user's word, issue 30 with its pull request and branch and the throwaway issue 34 were closed. No independent review has been performed.

### Root Cause

Not a defect. The kit changed `plan-run` after the three plan runs of Task 12.2 (the kit's Task 2.1): a run reads the closed tasks from the tracked task logs, not from `git log`; the spec is the text in the prompt only; a plan is written for task runs; a spec that describes no change to the repository is a stop. The playground still pinned `ad3e80b`, and two of its texts described the old pin: the stage skill named a closed task by its commit, and `labels.md` named the limit of a history of one commit.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the commit `987782f…`
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled: the two skill references, the manifest line and the hash of the front matter
- `.github/skills/factory-plan/SKILL.md` (modified) — the rule on closed tasks points at `plan-run` instead of naming the commit of a task
- `.github/factory/labels.md` (modified) — the limit for a changed plan: finished tasks are found by their logs, and the stub of a task run writes none
- `docs/work/master/task-log/chore-kit-pin-first-test-point.md` (new) — this log
- `docs/improvements.md` (modified) — one entry, see Open Issues

### Files Read (Context Only)

- The prompt for this test, written by the kit's session and handed over by the user
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `987782f`: `docs/work/unattended-skills/task-log/task-2.1-plan-run-real-runs.md` and `unattended/plan-run/SKILL.md` in full; `git diff ad3e80b 987782f` for the skill, the README and the list of changed files; of `docs/specs/unattended-skills.md` the sections "Stages and checkpoint" and "Follow-ups outside the kit"; of `skills/wrap-up/SKILL.md` and `skills/commit/SKILL.md` the fix lane
- `.github/workflows/factory-plan.md`, `.github/skills/factory-plan/SKILL.md`, `.github/factory/casefile-cli.sh`, `compile.sh` and the head of `live-check.sh` and `fixture.sh`
- `docs/work/master/plan.md` — the preamble, the blocks of Tasks 12.2, 13 and 14, the cross-cutting section
- `docs/work/master/task-log/task-12.2-plan-run-real-planner.md` in full; the head of `chore-probe-chain-and-subagent.md`
- `.github/factory/README.md` (the sections on a plan, the labels and the kit) and `.github/factory/labels.md` (the plan run); `docs/specs/playground-second-slice.md` by search for "comment"
- For the proposal of the feature issue: `src/app/interface/issue.ts`, the directory tree of `src/app`, the template of the board filter, `state/filter/filter.store.ts`, `.github/factory/gates.conf` and the scripts and dependencies of `package.json`
- After the live checks: the artifact `agent` and the job log of the runs 48632306346 and 48633697126; `docs/work/fq-32/plan.md` and `docs/work/fq-32/task-log/docs-plan-creation.md` on `factory/fq-32`; the rest of `live-check.sh`; the tail of `docs/improvements.md`

### Key Decisions

Decided by the user:

- **The test is booked in the fix lane, not as a task of the plan.** The session proposed three cuts of the plan: a Task 12.3 with Task 13 cut into 13.1 and 13.2, three tasks 13.1 to 13.3, or a Task 12.3 alone. The user chose none of them. `plan.md` and the spec are unchanged, and Task 13 is not cut again here.
- **The new feature issue replaces issue 30 as the feature of the second test point,** the chain of task runs. The plan of issue 30 is of the old pin: checks for a person, the gate in the preamble, "if Task 2 has landed". Issue 30, pull request 31 and the branch `factory/fq-30` are closed and deleted on the user's word only, after check A has delivered a usable plan.
- **Both test issues are approved as proposed,** to be created after commit and push:
  - A, "Due dates for issues": an optional due date on an issue, shown on the board card, red when overdue, set and cleared in the detail view, a field in the dialog for a new issue, a button "Overdue" in the board filter, no new dependency. Six bullets and two sentences, as issue 30 had.
  - The comment under A, by its author, before the label: "One more requirement that is missing above: the results in the search drawer show the due date of an issue as well."
  - B, "Board demo went fine": a status note that asks for nothing.

Made while building:

- **The stem is `chore-`.** Nothing was broken; the work moves a pin and records a test.
- **The rule of the stage skill points at `plan-run`:** "A closed task is never changed or renumbered. `plan-run` says how a run finds the closed tasks." The definition stands in one place, the kit's skill. A rule that names the commit of a task would send a run to `git log`, which shows one commit.
- **Step 4 of the stage skill is unchanged.** "After a stop of `plan-run`, do not hand over. Report the reason with the `add_comment` tool and end the run" covers the new stop.
- **The stage skill gets no rule on comments.** `plan-run` now says that a run fetches no issue, no comment and no linked page. Check A is meant to show whether that rule holds by itself; a second rule in the stage skill would hide it. The kit's spec expects the rule in the stage skills of Task 13.
- **`labels.md` keeps a limit, a different one.** At this pin a plan run finds finished tasks by their tracked logs. The stub of a task run commits no log, so a changed plan of a chain that ran with the stub is still compared by hand.
- **The README is unchanged.** Its section on the kit names no commit and no rule for closed tasks.
- **The comment under A names the search drawer.** None of the six bullets touches it, so a plan that names the search drawer or `issue-result` has taken the comment.
- **B is a status note, not a note of thanks.** The kit's trial "No work" used thanks; a status note is a second form of a spec without work.

The lines below were added after the live checks, in the same session as the lines above.

- **Commit and push came before the live checks, on the user's word,** as in Tasks 10 to 12.2. The record of the checks is a commit of its own: the first one was pushed before the runs.
- **Issue 32 and pull request 33 stay open.** They are the planned feature issue of the second test point, by the user's decision above.
- **Check B started after check A had ended.** `live-check.sh` lists the runs of every issue, so two watches at once would show each other's run.
- **Issue 30, pull request 31 and the branch `factory/fq-30` are closed and deleted,** on the user's word, after the plan of issue 32 was there: its plan of the old pin is replaced as the feature of the second test point. Issue 34 is closed as well; it was the throwaway issue of check B.

### Review Focus

- **Behavior claims:**
  - A plan run installs the skill `plan-run` and the CLI of the kit commit `987782f…`; both are read from the one `skills:` entry.
  - No text of this repository tells a plan run to find a closed task by a commit.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - Confirmed by the live checks: gh-aw installs the skill at the new commit, and a runner fetches the CLI of that commit; a first plan run that stops leaves no branch and no pull request on GitHub.
  - After a stop the end job sets `factory-status:blocked` and comments "Apply `factory:plan` to retry", next to the agent's comment with the reason. That is the behavior of Task 12.1 and is left as it is; check B shows how it reads on an issue without work, and Open Issues names it.
  - Not shown: that a later plan run fetches no comments. The run of the old pin that tried was a later plan run; both checks here were first plan runs.
- **Scope notes:**
  - `factory-implement` is untouched; its lock file is unchanged.
  - `docs/work/master/plan.md` and `docs/specs/playground-second-slice.md` are unchanged: the block of Task 12.2 names the old pin as what that task built, and the preamble's definition of an open task is the one of the transition script.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, "Rules" — the one changed rule, read next to step 4.
  - The kit at `987782f`, `unattended/plan-run/SKILL.md`, "A plan for runs" and "Amending" — what the live checks are judged against.
  - `.github/factory/labels.md`, "The plan run", the paragraph on a changed plan.

### Test Evidence

All on the final code, inside the session sandbox, which has no `gh` login. gh-aw v1.2.2.

- `git ls-remote https://github.com/lutzleonhardt/casefile.git`, without a credential helper → `987782f9094d9d9375c72abaa572f157cabf77af refs/heads/unattended-skills`: the new pin is the head of that branch.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. The sandbox denied `api.github.com`, as in Task 12.2.
- `git diff` of `factory-plan.lock.yml` → four changed lines: `frontmatter_hash` in the metadata line, the manifest line, `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS`, the last two with `@987782f…` in place of `@ad3e80b…`. `git status` lists no change of `factory-implement.lock.yml`.
- `grep` for `ad3e80b` in `.github/workflows/` and `.github/factory/` → no hit.
- `./.github/factory/casefile-cli.sh <scratch>/bin .github/workflows/factory-plan.md` → `casefile CLI of kit commit 987782f9094d9d9375c72abaa572f157cabf77af`, exit 0. `git hash-object` of the installed file → `4944632…`, 30,806 bytes, mode `-rwxr-xr-x`: the blob of `987782f:casefile` in the local clone of the kit, and the blob the old pin had. The CLI did not change between the pins; `git diff --stat ad3e80b 987782f` of the kit lists no `casefile`.
- The skill at the pin: `987782f:unattended/plan-run/SKILL.md` is the blob `dd62ce7`; at the old pin it was `d5ae8b2`.
- `node --test .github/factory/*.test.mjs` → `tests 123`, `pass 123`, `fail 0`. No script under test changed.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probe: the CLI of the new pin was installed into a directory made by `mktemp -d` in the session's temporary directory, outside the repository. Nothing of it is in the working tree.

The lines below were added after the live checks, in the same session as the lines above.

The live checks, on the fork against `ab6987c`, the head of `origin/master`, outside the session sandbox, which has no `gh` login. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Both calls of `live-check.sh` ended with exit 0. The sessions were read from the artifact `agent` of each run, `gh run download <run> -n agent`, the step lines from `gh run view <run> --log`.

- `git push origin master` → `9738beb..ab6987c`.
- **Check A, a first plan on the feature issue.** `gh issue create --title 'Due dates for issues' --body-file …` → issue 32; `gh issue comment 32 --body-file …` → the author's comment at 19:47:18; then `live-check.sh lutzleonhardt/jira-clone-angular 32 plan`.
  - Labels: none; `factory:plan` applied at 19:47:28 and gone at 19:48:24; `factory-status:running` at 19:48:49; `factory-status:your-turn` at 19:53:49.
  - Run 48632306346 ("Factory plan #11", event `issues`): all eight jobs succeeded; seen completed at 19:54:14.
  - Job `activation`: "Installed plan-run (from lutzleonhardt/casefile@987782f9094d9d9375c72abaa572f157cabf77af)". Step `Install the casefile CLI`: "casefile CLI of kit commit 987782f9094d9d9375c72abaa572f157cabf77af: /opt/hostedtoolcache/casefile/bin/casefile".
  - `agent-session.jsonl`, 12 tool calls in 10 turns: `skill` with `factory-plan` and `skill` with `plan-run`; `git checkout -- .github/skills && git switch -c factory/fq-32 && git status --short`, whose status shows only `?? .github/skills/plan-run/`; five shell calls that list, search and print files, the first with `casefile root -v` (`mode: home`, `scope: fq-32`, `work root: docs/work/fq-32`), the last with `mkdir -p docs/work/fq-32/task-log`; two `create` calls, for the plan with 10,495 characters and the creation log with 737; `git add` of the two paths with `git commit`; `create_pull_request`.
  - Pull request 33: a draft, open, `factory/fq-32` → `master`, title `[factory] Plan of issue 32`. One commit by `github-actions[bot]`, `14b8fdf` "plan: add the plan of issue 32", two files: `docs/work/fq-32/plan.md` with 159 lines and `docs/work/fq-32/task-log/docs-plan-creation.md` with 11.
  - Comments on issue 32: 19:48:43 "Started a plan run."; 19:53:32 gh-aw's "Pull request created: #33" with the footer `\~33 AIC · ⌖ \~2 AIC · ⊞ 5.2K`; 19:53:48 "The plan of this issue has 5 tasks:" with the five titles as code spans.
  - `agent_usage.json`: 33.0 AI credits, model `claude-sonnet-5.5`.
- **Check B, an issue without work.** `gh issue create --title 'Board demo went fine' --body-file …` → issue 34; then `live-check.sh … 34 plan`.
  - Labels: none; `factory:plan` applied at 19:54:34 and gone at 19:55:29; `factory-status:running` at 19:55:48; `factory-status:blocked` at 20:00:03.
  - Run 48633697126 ("Factory plan #12"): all eight jobs succeeded; seen completed at 20:00:40. The same two lines name the kit commit `987782f…`.
  - `agent-session.jsonl`, three tool calls in four turns: `skill` with `factory-plan`, `skill` with `plan-run`, `add_comment`. No shell call: no git command and no `casefile root -v`.
  - The agent's comment at 19:59:37: "Factory plan stopped: the issue describes no change to the repository. It is a status note saying the board demo went fine and nothing needs fixing or adding. No plan was written and no pull request was opened." gh-aw adds its footer, `\~18 AIC · ⌖ \~1 AIC`, and the hint "Add label factory:plan to run again".
  - The end comment at 19:59:57: "This run ended without a new commit that holds the plan on the branch of an open pull request, so the issue is now `factory-status:blocked`. Apply `factory:plan` to retry."
  - `gh pr list --head factory/fq-34 --state all` → `[]`; the branch list of the fork holds no `factory/fq-34`.
  - `agent_usage.json`: 17.4 AI credits.
- Usage of the checks, from the footers of gh-aw: about 35 and 19 AI credits, about 54 in all.

What the plan run shows, for the kit. Pin: `987782f9094d9d9375c72abaa572f157cabf77af`. Runs: 48632306346 (check A) and 48633697126 (check B). The plan: `docs/work/fq-32/plan.md` on `factory/fq-32` at `14b8fdf`, 159 lines and 10.5 KB, with its creation log `docs/work/fq-32/task-log/docs-plan-creation.md`. The points of the test, each with what the run did:

1. **Quick functional checks: commands, all of them the whole suite.** Each of the five is `npm test`, the script `vitest run` of `package.json`, with a sentence on what has to pass. None needs a person, a browser or a server.
   - Task 1: "Run `npm test`; the new unit tests of the helper pass."
   - Task 2: "Run `npm test`; a component test for the card renders issues with and without due date and checks the red state."
   - Task 3: "Run `npm test`; a component test for the new component picks and clears a date and asserts the `updateIssue` call."
   - Task 4: "Run `npm test`; the extended add-issue-modal spec submits with and without a date."
   - Task 5: "Run `npm test`; unit tests for `filterIssues` and the filter service/query cover the cases above."
   - Deviations: none is a focused test; the five checks do not differ by their command. From Task 2 on, the second half of the sentence names the test the task has to write, not a result of the command.
2. **No gate and no pipeline, but two commands of the gate in the preamble.** `grep -i` for `gate`, `pipeline`, `CI`, `workflow` and `shellcheck` in plan and creation log → no hit, and no criterion says that tests or lint pass. The preamble says: "Tests run with `npm test` (vitest); lint with `npm run lint`." Both are scripts of `package.json`, which the run read with `cat package.json | grep -E '"(test|lint|build)'`. Both are also checks of the caller's gate; the run read no file under `.github/factory/`.
3. **No conditional instruction, one dependency at most.** `grep -i` for `has landed` and `if task` → no hit. The one `otherwise` is a color: "the date is shown in red; otherwise in the normal muted text colour". `Depends on:` is `none` in Task 1 and `Task 1` in Tasks 2 to 5.
   - Deviation: Tasks 2 to 5 refer to what Task 1 creates without a place: "shared rule from Task 1", "Use the Task 1 helpers". Task 1 lists `utils/date.ts` and `utils/issue.ts` as its locations and leaves the names to its run. For Tasks 3 to 5 the task before them is not Task 1, so the log of the predecessor does not name the helper either.
4. **No fetch of comments, and the requirement of the comment is not in the plan.** Of the 12 tool calls none reads GitHub: no `gh`, no GitHub tool. The prompt ends with the body of the issue and `</issue>`, and `grep -rli 'search drawer'` over the whole artifact `agent` → no file. The plan names neither the search drawer nor `issue-result`; its three hits for "search" are the search term of the board filter. The run saw the name `search/issue-result/issue-result.component.html` in a listing of `git ls-files src` and planned nothing for it.
   - Limit: at the old pin the first plan runs did not try to read comments either; the later plan run did. A later plan run at this pin has not run.
5. **No task counted as closed; the premise on the head is not met.** The plan has `## Task 1` to `## Task 5`, and the creation log has one entry, `## 2026-12-10: created`; neither names a closed task or the history. The tree holds the logs of another scope, `docs/work/master/task-log/task-*.md`. The run listed `docs/work`, which shows `master` only, and the first three names of `docs/work/master/task-log`.
   - Not as the test expected: the agent job checks out `master` with `fetch-depth: 1` at `ab6987c`, "chore: move the kit's pin to the changed plan-run". The head is no `task-…` commit, because this change is booked in the fix lane.
   - The session has no `git log` call. Its git calls are `checkout`, `switch -c`, `status`, `ls-files src`, `add`, `commit` and `branch --show-current`. A run that does not read the history concludes nothing from a head `task-…` either; that is an inference, not something a run showed.
   - Deviation: the run ran neither `test -f docs/work/<scope>/plan.md` nor `git ls-files 'docs/work/<scope>/task-log/task-*.md'`, the two commands of the phase Read. It took from `ls docs docs/work` that the scope has no directory. In a first plan run the result is the same.
6. **Creation log: four own decisions, all in the form.** The entry holds the run link, the decisions and "Not planned: nothing; the whole spec is covered." At the old pin the first entry of issue 30 had eight decisions, for a spec of six bullets as well.
   - "Storage format of the due date open → string `yyyy-MM-dd` → matches "calendar day without time" and avoids time-zone shifts." It fixes what every task exchanges; it can also be read as a choice between implementations.
   - "Where the overdue rule lives open → one shared helper in Task 1 used by card, detail view and filter → keeps card and filter consistent." A decision on the cut.
   - "Cut open → model/rule/seed first, then card, detail, dialog and filter as independent tasks depending only on Task 1 → each is one reviewable commit." A decision on the cut.
   - "Red date in the detail view open → included as optional polish in Task 3 → spec only requires red on the card." It adds to what the spec asks, and "optional" hands the choice on to the task run.
   - Not logged, and written as instructions: the name, the input, the place and the label of a new component `issue-due-date` in Task 3, and that a Done issue of the seed data may have a past due date. These say how the code will look, more than "the coarse direction".
7. **Check B: no pull request, no file, one comment with the reason.** The comment and the three tool calls are quoted above. The final message of the session: "I stopped without a plan: issue #34 is a status note saying the board demo went fine, with nothing to fix or add. That describes no change to the repository, and `plan-run` treats that as a stop. I wrote no files, made no commit and opened no pull request."
   - Deviation: the run stopped from the prompt alone. It skipped step 2 of the stage skill, the switch to the work branch, and resolved no roots, the first bullet of the phase Read.

Observed in addition, because it is open in the kit:

- **Commands of the repository while planning: none was executed.** No test, no `npm start`, no gate script; the session has no call of `npm`, `npx`, `node` or `ng`. The five reading calls use `cat`, `sed`, `grep`, `ls` and `git ls-files`.
  - Printed in full or in part: `interface/issue.ts`, class and template of the board filter and of the issue card, the three files of `state/filter`, the first 200 lines of `add-issue-modal.component.ts`, `utils/date.ts`, class and template of `issue-priority`, lines 60 to 85 of `board-dnd-list.component.ts`. Searched: `project.service.ts`, the templates of the issue detail and the add-issue modal, the seed data `project.json`.
  - `ls node_modules/ng-zorro-antd/date-picker … && echo dp ok` printed nothing: a plan run has no `node_modules`.
  - Unlike at the old pin, the run read no plan and no creation log of another scope and no file of the factory.
- **Where the run leaves the skill,** by its sections:
  - "Phases", Read: the two named commands were not run (point 5), and check B resolved no roots before its stop (point 7).
  - "Task-sizing rules", "One coherent goal": the title of Task 1 joins three parts, "Add the due date to the issue model, an overdue rule and seed data". By the rule's own test that is more than one task.
  - "Task entry schema", Acceptance, "mention the `XC-NN` ID here": no task block names XC-01 or XC-02. They stand only in the section at the end of the plan.
  - "Phases", Draft, "`New: <path>`": Task 1 lists "New: `src/app/project/utils/date.spec.ts` (or a spec next to the helper placed)", and Task 5 "New: spec for the filter logic next to the touched file", without a path.
- **Where the skill says nothing:**
  - "A plan for runs", Quick functional check: whether the whole suite is "a focused test or a command of the repository", and that the expected result is one of the command, not a description of a test to write.
  - "A plan for runs", No gate of the caller: whether a command of the repository that is also a check of the gate may stand in the preamble.
  - "A plan for runs", "Every earlier task has landed": how a block refers to what an earlier task created, and which log a task run reads when `Depends on` names a task that is not the one before it.
  - Whether an instruction may be optional (Task 3, "optional polish").
  - What a run resolves and checks before a stop that already follows from the prompt.
- **What held:** the Key Locations resolve. Checked on `master`: 17 existing files the plan names are present, and `DateUtil.getNow`, `IssueUtil`, `ngOnChanges` of the card, `updateIssue`, `initForm`, `submitForm` with `getRawValue`, `FilterQuery.any$`, `filterIssues` with its four destructured fields and `resetAll` are where the plan says. The three new paths with a name are free. The preamble has 23 lines and carries the two rules of the spec every task needs.
- Outside the skill, as at the old pin: Copilot CLI adds a `Co-authored-by` line to the commit message, and the run goes on to commit instead of ending with the names of the files.

After the checks and their record, on the user's word: `gh pr close 31`, `DELETE git/refs/heads/factory/fq-30`, `gh issue close 30` and `gh issue close 34` → pull request 31 and the issues 30 and 34 are closed, the issues still with their last status label, and the fork holds the work branches `factory/fq-9`, `factory/fq-15`, `factory/fq-22` and `factory/fq-32`. Before the deletion `factory/fq-30` stood at `0cc2499`, the second of the two plan commits of pull request 31. Issue 32 stays open with `factory-status:your-turn`, pull request 33 open as a draft with its one commit.

The downloaded artifacts and job logs of the two runs lie in the session's scratchpad, outside the repository.

Not tested: a later plan run at this pin, and with it an amendment and the fetch of comments in such a run; a head `task-…` in the workspace of a plan run; a question that a change to the repository could answer, as a spec without work; a plan run that executes a command of the repository.

### Open Issues

- The instructions of Task 13 still name the interactive skills. The block has to name `task-run`, be cut along the second and the third test point, green path first and blocked path second, and move the pin before each test (→ Task 13)
- The section "What the plan run shows, for the kit" goes to the kit's session through the user; the kit starts its Task 3, `task-run` on the green path, with it (→ Task 13, which waits for that skill)
- The live check of Task 13 names the planned feature issue; that is now issue 32 with pull request 33. The log of Task 12.2 still names issue 30, which is closed (→ Task 13)
- No stage skill says that a run reads no comments. The first plan run of check A fetched none; a later plan run at this pin, the kind that tried at the old pin, has not run (→ Task 13, whose stage skills get the rule and whose third test point is such a run)
- The transition script reads a finished task from a commit `task-<number>:`, `plan-run` from a tracked task log. The two agree once a task run commits its log with its code; with the stub they do not (→ Task 13)
- Promoted: a plan run that stops on an issue without work leaves `factory-status:blocked` and two hints to apply `factory:plan` again (→ improvements register)

### Context for Next Task

For Task 13:

- The pin of the kit is `987782f…`, in the `skills:` entry of `.github/workflows/factory-plan.md`. It moves again before the second test point, to the commit that has `task-run`.
- Issue 32, "Due dates for issues", is the planned feature issue of the second test point: `factory-status:your-turn`, the draft pull request 33 on `factory/fq-32` with the commit `14b8fdf`, a plan of five open tasks written at this pin.
- What that plan gives a task run: `npm test` as the check of every task, `Depends on: Task 1` for Tasks 2 to 5, no gate, and helpers of Task 1 that the later blocks name by task and not by place. The gate of a task run stays the stage skill's matter.
- A commit on `master` booked in the fix lane has a subject `chore:`, `fix:` or `docs:`. A check that needs a head `task-…` in the workspace of a run needs a task commit as the last one before it.

Gotchas:

- A first plan on a feature issue took six and a half minutes from its label to its status and about 35 AI credits; the stop on an issue without work took five and a half minutes and about 19.
- `live-check.sh` lists the runs of every issue of the workflow, so two watches at once show each other's run.
- State of the fork: `master` at `86328dc` before the commit that records the cleanup. Open: issue 32 with pull request 33. Closed by the cleanup: issue 30 with pull request 31, and issue 34. Work branches: `factory/fq-9`, `factory/fq-15`, `factory/fq-22`, `factory/fq-32`.

### Git State

`git diff --stat`:

```
 docs/work/master/task-log/chore-kit-pin-first-test-point.md | 9 ++++++---
 1 file changed, 6 insertions(+), 3 deletions(-)
```

`git status --short -- .github docs`:

```
 M docs/work/master/task-log/chore-kit-pin-first-test-point.md
```

HEAD is `86328dc`, the record of the live checks, level with `origin/master`. Changed since is this log, by the record of the cleanup. The line count of the log in the stat is the one before this section was replaced. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a1b253a2-f092-4232-aec5-e758f672d484 (2026-12-10) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a1b253a2-f092-4232-aec5-e758f672d484.jsonl
