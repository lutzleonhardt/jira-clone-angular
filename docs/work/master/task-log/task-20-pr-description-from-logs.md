# Task 20 — Write the pull request description from the logs

### Task

Replace the placeholder of the closing run by a description of the pull request that is written from the plan and the task logs of the work branch: a new stage skill `factory-close`, the prompt section that loads it, and the commits of the tasks as a value the start step hands to the agent.

### Status

DONE

The implementation landed as `6becac9` and was pushed on the user's go-ahead. On it the two live checks of this task ran on the fork on 2026-12-13, and both ended as expected: a closing run on issue 32 wrote the title and the description of pull request 33 from its five task logs, and a closing run on the fixture issue 45, whose task commit has no log, changed nothing on its pull request and ended `factory-status:blocked`.

Not done: the user's reading of that description against its logs, which instruction 4 asks for. It is an entry of the improvements register now. The record of the checks is in the working tree and not committed: `results.md`, one sentence of `labels.md`, three entries of `docs/improvements.md` and this log. No independent review has been performed.

### Runtime model

The closing run as it stands with this task. The decisions of both transition jobs are those of Task 19.1 and unchanged.

```mermaid
sequenceDiagram
  participant S as Closing run, transition_start
  participant A as Closing run, agent
  participant O as Closing run, safe_outputs
  participant P as Pull request
  participant I as Issue
  participant E as Closing run, transition_end
  S->>A: outputs kind=close, pr_number and task_commits, one <task>=<sha> per task of the plan
  A->>A: loads factory-close and switches to the work branch, which the workspace holds at depth 1
  alt the work root holds a task log
    A->>A: reads plan.md above its first task, the task headings, the creation log and the task logs
    A->>O: one call of update_pull_request with the number, the title and the body
    O->>P: replaces title and body when the old title starts with the prefix, gh-aw adds its footer
  else no task log
    A->>I: add_comment, the work branch holds no task log
  end
  E->>P: reads title, body, draft state and base
  alt a draft against master whose title has the prefix, and the body has the footer of this run
    E->>E: review
  else anything else
    E->>E: blocked
  end
```

The agent reads only: no commit and no push. The commits of the tasks reach it through the prompt, because git shows it the newest commit of the work branch only.

### Files Modified

- `.github/skills/factory-close/SKILL.md` (new) — the procedure of the agent of a closing run: reach the work branch, stop without a task log, the sources, the title, the four parts of the body with the last line, the rules of writing and the hand-over
- `.github/workflows/factory-implement.md` (modified) — `skills:` lists `factory-close`; the job `transition_start` has the output `task_commits`; the prompt section "Closing run" loads the skill and names the values of the run in place of the placeholder
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled from the source by `compile.sh`
- `.github/factory/transition-run.mjs` (modified) — `taskCommitsOf` and the output `task_commits` of the start step: for a closing run the commit of every task of the plan
- `.github/factory/transition-run.test.mjs` (modified) — the six expected outputs of a start have the new field; one new test for a task that was committed twice
- `.github/factory/README.md` (modified) — the end of a chain without the placeholder; a paragraph that starts the review at the description; `factory-close` in the section on the kit and in the table of parts
- `.github/factory/labels.md` (modified) — "The closing run": what each part of the description holds and where it comes from, and what happens on a work branch without a task log; after the live checks the duration of a closing run
- `.github/factory/results.md` (modified) — the stage `closing`; the section of the two closing runs of this task with their rows; the closing runs of Task 19.2 under "Left out" in the past tense
- `docs/improvements.md` (modified) — the entry on the description is closed without the screenshots, which get an entry of their own; the user's reading of the description as a new entry
- `docs/work/master/task-log/task-20-pr-description-from-logs.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 20; the list of task headings; by search the items XC-11 and XC-15. A search for `shallow` and `depth` also printed three single lines of the blocks of Tasks 12.1 and 12.2
- `docs/work/master/task-log/task-19.2-closing-run-stub-agent.md` in full, as the predecessor; by search single lines of the logs of Tasks 6, 8, 10, 11, 12.1, 12.2, 13.1, 13.2, 15, 18 and 19.1: on `Fixes #`, on the footer and `update_pull_request`, and on the depth of the workspace
- `.github/skills/factory-task/SKILL.md` and `.github/skills/factory-plan/SKILL.md` in full; of `factory-implement/SKILL.md` the format of the result
- `.github/factory/`: `results.md`, `fixture.sh`, `casefile-cli.sh`, `compile.sh` and `gates.conf` in full; the head of `live-check.sh`; of `transitions.mjs` the lines on task headings, `isTaskCommit` and `planProgress`; of `github-access.mjs` the comparison and the two link helpers; of `run-comments.mjs` single lines by search
- `.github/workflows/factory-implement.lock.yml` — the checkout and the step "Fetch additional refs", the tool list, the config of `update_pull_request`, the part of gh-aw's prompt on the checkout
- `origin/factory/fq-32`: the head of `plan.md`, the creation log, the log of task 2 in full, the headings of the four other task logs and the own decisions of task 1. `origin/factory/fq-35`: the log of task 2.2 and the creation log
- The kit at the pin `c852292`, through the API of GitHub: `unattended/task-run/SKILL.md`, lines 200 to 434, which hold the sorting of the findings and the layout of a task log
- gh-aw at the tag `v1.2.2`, through the API of GitHub: of `actions/setup/js/sanitize_content_core.cjs` the function `neutralizeBotTriggers` and, by search, the allowed domains; `update_pull_request.cjs` by search; of `safe_outputs_tools.json` the tool `update_pull_request`
- `docs/improvements.md` — its head and the entry on the description of a pull request
- On the fork, for the live checks, through the API without a login: the runs 49160070029 and 49167015231 with their jobs, pull request 33 before and after its run, pull request 46, the list of open pull requests before and after each check, the comments of the issues 32 and 45, the comparison and the tree of `factory/fq-45`, and the head of `master` with the skill file on it
- With a login: the issues that pull request 33 closes; the job logs of both runs for their lines `facts`, `decision` and `closing`; the artifact `agent` of both runs (`agent_usage.json`, `agent-session.jsonl`, `safeoutputs.jsonl`)
- `origin/factory/fq-32` after a fetch: the sections `Own decisions` and `Result` of the logs of the tasks 3, 4 and 5

### Key Decisions

Decided by the user, who approved the five recommendations of the briefing:

- **The last line is `Fixes #<issue>`.** The block says "references the issue"; the placeholder of Task 19.2 had replaced a body with `Fixes #32`, so a merge no longer closed the issue. gh-aw `v1.2.2` leaves the first ten such references of a text unchanged (`MAX_BOT_TRIGGER_REFERENCES`).
- **The skill does not name a quality tool.** User clarification: the factory has no quality tool today, nothing like `/cs` or CodeScene; the block of Task 20 names one as a forward reference to Tasks 21 and 22. At the pin a task log has no section for it.
- **A second live check for T20-AC-04,** on a fixture whose `task-1:` commit is made by hand without a log.
- **A dry run before the push:** a subagent with a fresh context follows the skill in a throwaway clone and writes title and body to a file.
- **`results.md`:** the closing runs of Task 19.2 with the placeholder stay under "Left out"; a closing run with a real description becomes a row with a stage of its own. This settles the reading that the log of Task 19.2 marked as not confirmed.
- **The sources are those of the block.** User clarification: the description has to rest on the tasks or the task logs. The closing run reads the plan and the logs on the work branch, and the description links every log and the plan. Offered and not taken: the blocks of the tasks and the section `Briefing` of the logs as further sources.

Made while building:

- **The commits of the tasks come from the start step,** as the output `task_commits`, and not from `git log`. The workspace of a run holds the work branch at depth 1, so git shows the agent the newest commit only; the first dry run ran in a full clone and hid that. The start step has the commits already: it reads the comparison of the work branch with `master` to find the open tasks. Rejected: the agent's GitHub tool, whose list of commits of a branch includes the history of `master`, where subjects `task-<n>:` occur as well; a shell step before the agent, which would be untested and need a token; Evidence without commits, because the block asks for the commit per task and the README reads a log next to the diff of its commit. This goes against the briefing, which named no script. It was decided in the session without asking first and stood in the result report the user read before asking for this wrap-up.
- **Of several commits of one task the newest counts.** A task that was committed again is its later commit.
- **`taskCommitsOf` has no branch for a task without a commit.** A closing run is decided from the same facts only when every task has one.
- **The value is one line,** `<task>=<sha>` joined by `, `: a step output is a line, and a subject could hold anything.
- **Links to files go through the hash of the head of the work branch,** as `taskLogUrl` does for the comment of a task run. A link through the branch name dies when the branch is deleted after a merge.
- **The stop without a task log comes before the read of the sources.** The dry run on a branch without a log reported the order as ambiguous.
- **Findings use the words of the kit,** `open`, `declined` and `fixed`, where the block says "accepted". Open findings come first, because no run reads them again. The ratings of a finding stay in the log.
- **Decisions leave out an entry that holds no choice,** such as one on where the Key Locations were found, and an entry is shortened without adding to it. The second sentence came after the dry run in the shallow workspace, which turned "both used" of a log into "instead of".
- **A task without a log gets its commit and `no log`** under "Evidence", and nothing else is said about it: anything else would come from the diff.
- **The call passes three arguments.** The tool also takes `operation`, `draft` and `update_branch` at `v1.2.2`; the skill forbids them by name. The compiled config has `update_branch` as `false`.
- **The skill says plain Markdown without HTML and no link but those of its template.** gh-aw turns HTML tags into brackets and removes a link to a host outside its list.
- **The prompt names the link to the run,** as the block says. The skill uses it nowhere: gh-aw's footer links the run.
- **The end comment of a closing run without a task log is unchanged:** "Apply `factory:implement` to retry", next to the comment of the agent that names the cause. `labels.md` says that a retry changes nothing then. Rejected: an outcome of its own in `transitions.mjs`, for which the end step would have to read the task logs of the branch.
- **`README.md` gets a paragraph that starts the review at the description,** in front of the one on the task logs.
- **`results.md` and `docs/improvements.md` are untouched** until a run with the skill exists, as in Task 19.2.
- **Three dry runs instead of one:** issue 32 in a full clone, a branch without a task log, and issue 32 again in a workspace of depth 1 after the commits had moved into the prompt.

— session 2026-12-13, after the commit `6becac9`

Decided by the user:

- **The push of `6becac9`, then the two live checks one after the other,** each with its own go-ahead: issue 32 first, the fixture after that run had ended `factory-status:review`.

Made while recording:

- **Both closing runs are rows of `results.md`,** with a stage `closing`. The run on the fixture stopped without a description and is a row all the same: its agent started on the final skill of its stage, which is the rule of the page.
- **`labels.md` says "about seven" minutes for a closing run,** from 7.4 and 6.6 minutes with the skill. This supersedes "six to seven" of Task 19.2, which was measured with the placeholder.
- **The entry of `docs/improvements.md` on the description is closed without the screenshots,** and the screenshots are an entry of their own, with the three questions that were open before.
- **The user's reading of the description is not part of this log.** The user closed the task without it. It went to the improvements register together with the two things the first run showed, so that the data the plan asks for is not lost.
- **The session read the description against the logs,** which does not replace that reading: every decision against `Own decisions` of its log or the creation log, and the bullets of the tasks 2 to 5 against `Result`.
- **The fixture was removed** once its run was read, as agreed for the check.

### Review Focus

- **Behavior claims:**
  - A closing run on a finished chain replaces the title and the description of the pull request of its issue with a description built from the plan and the task logs: four parts, every entry with its task or the plan, per task the commit, the log and the verdict line, and a last line that makes a merge close the issue. Seen on pull request 33.
  - The start step of a closing run hands the commit of every task of the plan to the agent, which takes no hash from git. Tested, and seen in run 49160070029.
  - On a work branch without a task log a closing run changes nothing on the pull request, its agent says why in a comment, and the issue ends `factory-status:blocked`. Seen on the fixture issue 45.
- **Plan deviations:**
  - Instruction 1, read "the result of the quality tool" → not in the skill → the factory has none and the log has no section for it; user.
  - Instruction 1, Evidence "per task its commit", and Key Locations without a script → `transition-run.mjs` hands the commits over, with its test → the workspace holds the work branch at depth 1.
  - Instruction 1, "A last line that references the issue" → `Fixes #<issue>` → a merge closes the issue again; user.
  - Instruction 1, findings "accepted" → `fixed`, and open ones first → the words of the kit's log.
  - Instruction 2, the values of the run → also the commits of the tasks.
  - Instruction 3, `README.md` "A plan and its chain of task runs" and "Parts" → also the section on the kit → it names the stage skills.
  - Instruction 4, one live check → two: issue 32 and a fixture without a task log; user.
  - Instruction 4, "Record what the user would change in it" → not recorded; an entry of the improvements register → the user closed the task before reading the description.
  - Key Locations, "the six logs" of issue 32 → five task logs and the creation log.
  - Size: the briefing named 7 files → 9, the two scripts beyond it, plus this log.
- **Assumptions / choices:**
  - A link `blob/<full hash>/<path>` still resolves after the work branch is deleted, because the pull request keeps its commits. Not seen: no pull request of the factory was merged.
  - One description is all the evidence for how the agent of a real run follows the skill. Its part "Findings" is the one line for logs without a review; no run wrote a finding by state or the line `no findings`.
  - The three sentences the skill got after the last dry run were exercised only as far as that one description goes: its entry of Task 1, D1 agrees with the log, and its shared line reads "Tasks 1, 2, 3, 4 and 5: no review recorded".
  - `git rev-parse HEAD` in the workspace is the head of the work branch on GitHub. True in run 49160070029, where nothing pushed to the branch.
- **Scope notes:**
  - `transition-run.mjs` is the start step of both workflows. Every start now writes a line `task_commits=` to its outputs; `factory-plan.md` maps no such output and is unchanged. The file grew from 454 to 471 lines.
  - `transitions.mjs` and `run-comments.mjs` are unchanged: the decisions and the comments of a closing run are those of Task 19.1.
  - On the fork pull request 33 has the description of the run and closes issue 32 on a merge again. Pull request 36 still has the placeholder.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, the sections "Body" and its list "How to write it" — the whole behavior of the agent is these lines, and no test runs them.
  - `.github/factory/transition-run.mjs`, `taskCommitsOf` — it relies on the decision for the fact that every task has a commit.
  - `.github/factory/results.md`, the section of the two closing runs — whether a closing run that stopped belongs in a row.

### Test Evidence

All commands ran on 2026-12-13 in the session sandbox, on the final state unless noted.

- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. Before the change it had 159 tests.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for `compile` and for `validate`. Run without and with access to `api.github.com`; a further run on the final source left both lock files unchanged (`sha256sum -c`). `factory-plan.lock.yml` has no diff.
- Read in the new lock file: a step "Install frontmatter skill: .github/skills/factory-close"; `GH_AW_INFO_SKILLS` lists the skill; the output `task_commits` of the job `transition_start`, and a deferred value bound to `needs.transition_start.outputs.task_commits`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Checked by hand, with one-off commands that left no file in the repository:

- `startRun` of `transition-run.mjs` on the real plan and the six commits of `origin/factory/fq-32`, with a command `factory:implement` on the status `factory-status:review`: the decision is `{"action":"run","kind":"close"}`, and `task_commits` holds the five pairs `1=81c1b06…` to `5=6f2ef93…` with full hashes.

The dry runs. Each is a subagent of the session on Claude Sonnet with a fresh context. Its prompt is the head of the workflow prompt and the section "Closing run" with the values filled in; it writes the arguments of `update_pull_request` or `add_comment` to a file in place of the call.

| Dry run | Workspace | Skill | Outcome |
|---|---|---|---|
| issue 41 | a full clone, on the local ref of `factory/fq-41`, which holds a plan and no task log | first version | no update; one comment: "the work branch factory/fq-41 holds no task log … The pull request was not updated." |
| issue 32 | a full clone | first version, hashes from `git log` | one update, title `[factory] Add optional due dates to issues`; overtaken by the next row |
| issue 32 | depth 1, built as the checkout builds it: `git init`, `remote add`, two fetches with `--depth=1` | hashes from the prompt | one update, title `[factory] Optional due dates for issues`, a body of 38 lines and 4,619 characters |

- The body of the third dry run, checked by a script against the branch: each of the five lines under "Evidence" has the hash of its task from the prompt, a link to its log through the head `6f2ef93…`, a path that exists on the branch, and the verdict line of the log verbatim. The last line is `Fixes #32 · [plan](…/blob/6f2ef93…/docs/work/fq-32/plan.md)`.
- Its parts: five bullets under "What was done", one per task; 13 entries under "Decisions", four of them `(plan)`; one line under "Findings", "Tasks 1, 2, 3, 4, 5: no review recorded".
- One entry is wrong against its log. Task 1, D1 says in the log that both files of the Key Locations were used; the body says "instead of the helper files the Key Locations named". The skill got a sentence against that afterwards.
- After the third dry run the skill changed in three sentences: the one on shortening a decision, the form of a shared line under "Findings", and where an entry names its source. No dry run ran on them.

Temporary probes: the three workspaces, the outputs of the dry runs, the fetched files of the kit and of gh-aw, and checksums lie under the temp directory of the session, outside the repository. They are not removed; the body of the third dry run is `…/t20/out-32b/update_pull_request.json` there.

Not tested at that point: everything on GitHub. The live checks below ran it.

— session 2026-12-13, after the commit `6becac9`

The live checks, on the fork, on 2026-12-13. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Each watch is one call of `./.github/factory/live-check.sh`; the push, the watches, the fixture and the reads that need a login ran outside the session sandbox. Both runs ran the workflow of `origin/master` at `6becac9`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `32 implement` | 49160070029 | `issues` | close | 7.4 min | 21.0 | `factory-status:review` |
| `45 implement` | 49167015231 | `issues` | close, stopped | 6.6 min | 15.9 | `factory-status:blocked` |

"Duration" is the time from the creation of a run to its last update, the credits those of `agent_usage.json`.

Issue 32, pull request 33:

- The issue went from `factory-status:review` to `factory-status:running` and back; all eight jobs succeeded. The job `agent` took 3.2 minutes.
- Job logs: `facts: {"labels":["factory-status:review"],"pullRequest":33,"plan":true,"commits":6}`, `decision: {"action":"run","kind":"close"}` and `Set output 'task_commits'` in `transition_start`; in `transition_end` `closing: {"descriptionWritten":true,"factoryDraft":true}`, then `decision: {"status":"factory-status:review","nextRun":null,"comment":null}`.
- The session has four tool calls: `skill` with `factory-close`; a shell call that switches to the work branch, prints the head and lists the work root; a shell call that reads the plan, the creation log and the task logs; and `safeoutputs-update_pull_request` with the number 33, the title and a body of 4,238 characters. It has no call of `git log`.
- Pull request 33 afterwards: "[factory] Add optional due dates to issues", an open draft against `master`. Its body has 5,233 characters with gh-aw's footer: five bullets under "What was done", 13 entries under "Decisions" of which four are `(plan)`, the line "Tasks 1, 2, 3, 4 and 5: no review recorded" under "Findings", five lines under "Evidence" and the last line.
- Checked by a script against the branch: each line under "Evidence" has the hash of the commit of its task, a link to its log through the head `6f2ef93…`, a path that exists on the branch, and the verdict line of the log's `gate` verbatim. The last line is `Fixes #32 · [plan](…/blob/6f2ef93…/docs/work/fq-32/plan.md)`, and the body has no HTML and no redacted link.
- `gh pr view 33 --json closingIssuesReferences` lists issue 32: the closing keyword passed gh-aw's sanitizer.
- Read by the session against the logs: the 13 decisions agree with `Own decisions` of their logs and with the creation log, and the entries "Key Locations match the code" of the tasks 4 and 5 are left out, as the skill says. The bullets of the tasks 2 to 5 agree with `Result` of their logs. The bullet of task 1 was read against its decisions and the plan, not against its `Result`.
- The six other open pull requests have the same `updated_at` after the run as before.
- Comments on the issue: "Started the closing run." and "The closing run wrote the description of pull request #33. Review the pull request." with `Usage: copilot · sonnet55 · \~22 AIC · ⌖ \~2 AIC · ⊞ 5.5K`, each with the link to the run.

The fixture issue 45, pull request 46, branch `factory/fq-45` from `master` at `6becac9`:

- `fixture.sh <repo> new` wrote the plan of one task. One call of the API then added `docs/work/fq-45/notes.txt` with the subject `task-1: Add a line to the notes`, commit `3941075`. The work root held `plan.md` and `notes.txt` and no `task-log/`.
- The issue went from no status label to `factory-status:running` and to `factory-status:blocked`; all eight jobs succeeded.
- Job logs: `decision: {"action":"run","kind":"close"}` in `transition_start`; in `transition_end` `closing: {"descriptionWritten":false,"factoryDraft":true}`, then `decision: {"status":"factory-status:blocked","nextRun":null,"comment":null}`.
- The session has three tool calls: `skill`, one shell call that switches to the work branch and lists the work root, and `safeoutputs-add_comment`. It has no call of `update_pull_request`.
- Comments on the issue: "Started the closing run."; the comment of the agent, "Closing run for #45: the work branch `factory/fq-45` holds no task log (`docs/work/fq-45/task-log/task-*.md`), so the pull request description was not updated.", with gh-aw's footer; and "This run ended without its description on the open pull request of this issue, so the issue is now `factory-status:blocked`. Apply `factory:implement` to retry." The agent passed the number of the pull request, and the comment stands on the issue.
- Pull request 46 kept its title, its body and its `updated_at` of 21:35:24, and the seven other open pull requests are unchanged as well.
- `fixture.sh <repo> clean 45` closed pull request 46 and issue 45; the ref `factory/fq-45` answers 404.

On the final state of the tree, which differs from `6becac9` in three Markdown files and this log: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the artifacts of the two runs and the outputs of the two watches lie in the job directory of the session, the lists of pull requests under its temp directory, all outside the repository.

Not tested: a description with a finding by state or with the line `no findings`, live; a task that was committed twice, live; a link of a description after its work branch was deleted; a retry of the blocked closing run on the fixture.

### Acceptance Coverage

- **T20-AC-01** — partial: verified live, no automated test. The description that run 49160070029 wrote on pull request 33 states what was done, 13 decisions with their reasons and the findings line, and every entry names its task or the plan. Findings that were declined, accepted or left open were not exercised: no log of issue 32 has a review.
- **T20-AC-02** — partial: verified live by the reading of the session, no automated test. The description has no account per file, and no entry was found that its log does not hold; the bullet of task 1 was not read against its `Result`. The user's reading has not happened.
- **T20-AC-03** — partial: verified live, no automated test. The title is "[factory] Add optional due dates to issues". A title without the prefix ends the run blocked, by `transition-run.test.mjs` "T19.1-AC-03: on a pull request that is no draft of the factory it ends blocked".
- **T20-AC-04** — partial: verified live on the fixture issue 45. Run 49167015231 made no update, pull request 46 kept its title, its body and its `updated_at`, and the issue ended `factory-status:blocked`. The end step is also by `transition-run.test.mjs` "T19.1-AC-03: without its description on the pull request it ends blocked"; no automated test runs the agent.
- **XC-11** (contribution) — live: pull request 33 stayed an open draft against `master` whose title starts with `[factory] `, the call passed the number, the title and the body and nothing else, and no other pull request changed in either run.
- **XC-15** (contribution) — both closing runs are rows of `.github/factory/results.md`.

### Open Issues

- Promoted: the user's reading of the description of pull request 33 against its five logs, with the two things the first run showed (→ improvements register)
- The result of the quality tool as a source of the description (→ Task 22)
- The verdict line of a gate outside the agent at the head of the body (→ Task 23)
- No run has written a description with a finding by state (→ Task 24, by its heading the validation of the slice; its block was not read)

### Context for Next Task

What the later tasks build on:

- The work order of a closing run is the skill `factory-close`; the prompt section "Closing run" only loads it and names the values. A change of the skill needs no recompile: the lock file holds its path only.
- `needs.transition_start.outputs.task_commits` is `<task>=<full sha>` per task of the plan, joined by `, `, and empty for every run that is no closing run.
- The body has the headings `## What was done`, `## Decisions`, `## Findings` and `## Evidence` and ends with `Fixes #<issue> · [plan](<link>)`. Task 23 puts a line of the system in front of it; the end step finds gh-aw's footer by its own line and does not depend on the parts.
- The agent reads `plan.md` above its first task and the task headings, `task-log/docs-plan-creation.md`, and of each task log the front matter and the sections `Own decisions`, `Result` and `Review findings`.

Measured: a closing run that read five task logs and wrote the description took 7.4 minutes and 21.0 AI credits, 3.2 minutes of them in the job `agent`; one that stopped at a work branch without a task log 6.6 minutes and 15.9 credits. With the placeholder of Task 19.2 it was 13.4 to 13.5 credits.

How the fixture without a task log was made, on 2026-12-13:

```sh
./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new        # prints the issue
gh api -X PUT repos/lutzleonhardt/jira-clone-angular/contents/docs/work/fq-<issue>/notes.txt \
  -f branch=factory/fq-<issue> -f message='task-1: Add a line to the notes' \
  -f content="$(printf 'line 1\n' | base64 -w 0)"
./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> implement
./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular clean <issue>
```

State of the fork after the checks:

- `origin/master` is at `6becac9`. The record of the checks is local and not committed.
- Issue 32 carries `factory-status:review`. Pull request 33 has the description of run 49160070029 and closes the issue on a merge; `factory:implement` on the issue writes the description again.
- Issue 35 carries `factory-status:review`, and its pull request 36 still has the placeholder; its three task logs have no review.
- Issue 41 with pull request 42, "[factory] Plan of issue 41", is untouched. By `results.md` its two task runs had a review without findings, so a closing run there would write the line `no findings`.
- Issue 37 with pull request 38 is untouched. The fixture issue 45 and pull request 46 are closed, and the branch `factory/fq-45` is deleted.

Gotchas:

- A dry run of a skill in a full clone hides what a run cannot see. Build the workspace as the checkout does: `git init`, `git remote add`, then `git fetch --depth=1` of `master` and of the work branch.
- The comment of an agent stands on the issue also when the agent passes the number of the pull request.
- The end comment of a closing run that ended blocked has no usage line; the usage stands in gh-aw's footer below the comment of the agent.
- `git push` inside the session sandbox fails with `Permission denied (publickey)`; the push ran outside it.
- The local ref `origin/factory/fq-41` is older than the branch on GitHub: it holds the plan and no task log.
- `gh api` reads of public repositories work inside the session sandbox with `api.github.com` allowed.

### Git State

`git diff --stat`:

```
 .github/factory/labels.md                          |   2 +-
 .github/factory/results.md                         |  15 +-
 docs/improvements.md                               |   4 +-
 .../task-log/task-20-pr-description-from-logs.md   | 153 ++++++++++++++-------
 4 files changed, 124 insertions(+), 50 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/labels.md
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-20-pr-description-from-logs.md
```

HEAD is `6becac9`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code f606bb25-1550-4574-b4a5-058ba4875742 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/f606bb25-1550-4574-b4a5-058ba4875742.jsonl
