# Task 20 — Write the pull request description from the logs

### Task

Replace the placeholder of the closing run by a description of the pull request that is written from the plan and the task logs of the work branch: a new stage skill `factory-close`, the prompt section that loads it, and the commits of the tasks as a value the start step hands to the agent.

### Status

DONE

The implementation is complete in the working tree and not committed. Not done yet: the live checks of instruction 4, which need this change on `origin/master` and the user's go-ahead. Until they ran, every acceptance criterion rests on three local dry runs and on the tests of the scripts; `results.md` and `docs/improvements.md` follow with the record of the live checks. No independent review has been performed.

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
- `.github/factory/labels.md` (modified) — "The closing run": what each part of the description holds and where it comes from, and what happens on a work branch without a task log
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

### Review Focus

- **Behavior claims:**
  - The start step of a closing run hands the commit of every task of the plan to the later jobs, and every other run an empty value. Tested.
  - The agent of a closing run on a work branch with task logs makes one call of `update_pull_request`, with a title that starts with `[factory] ` and a body of four parts and a last line `Fixes #<issue>`. Seen in two dry runs, not live.
  - On a work branch without a task log it makes no update and one comment, and the run ends `factory-status:blocked`. The first half was seen in a dry run, the second is by the tests of Task 19.1.
- **Plan deviations:**
  - Instruction 1, read "the result of the quality tool" → not in the skill → the factory has none and the log has no section for it; user.
  - Instruction 1, Evidence "per task its commit", and Key Locations without a script → `transition-run.mjs` hands the commits over, with its test → the workspace holds the work branch at depth 1.
  - Instruction 1, "A last line that references the issue" → `Fixes #<issue>` → a merge closes the issue again; user.
  - Instruction 1, findings "accepted" → `fixed`, and open ones first → the words of the kit's log.
  - Instruction 2, the values of the run → also the commits of the tasks.
  - Instruction 3, `README.md` "A plan and its chain of task runs" and "Parts" → also the section on the kit → it names the stage skills.
  - Instruction 4, one live check → not run yet; two are agreed, issue 32 and a fixture without a task log; user.
  - Key Locations, `results.md` → untouched until the live check.
  - Key Locations, "the six logs" of issue 32 → five task logs and the creation log.
  - Size: the briefing named 7 files → 7 so far, with the two scripts in place of `results.md` and `docs/improvements.md`, which follow with the record; 9 in the end, plus this log.
- **Assumptions / choices:**
  - The agent of a real run, the Copilot CLI on `claude-sonnet-5.5` inside gh-aw, follows the skill as the subagents of the dry runs did. They ran on Claude Sonnet as subagents of the session, with files in place of the two tools.
  - `task_commits` reaches the prompt as `kind` and `pr_number` do. The lock file binds it as a deferred value like them; no run has shown it.
  - `Fixes #<issue>` passes gh-aw's sanitizer and links the issue. Read in the source of `v1.2.2`, not seen on a pull request.
  - A link `blob/<full hash>/<path>` still resolves after the work branch is deleted, because the pull request keeps its commits.
  - `git rev-parse HEAD` in the workspace is the head of the work branch on GitHub: nothing pushes to it during a closing run.
- **Scope notes:**
  - `transition-run.mjs` is the start step of both workflows. Every start now writes a line `task_commits=` to its outputs; `factory-plan.md` maps no such output and is unchanged. The file grew from 454 to 471 lines.
  - `transitions.mjs` and `run-comments.mjs` are unchanged: the decisions and the comments of a closing run are those of Task 19.1.
  - The pull requests 33 and 36 on the fork keep the placeholder until a closing run with the skill ran on them.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, the sections "Body" and its list "How to write it" — the whole behavior of the agent is these lines, and no test runs them.
  - `.github/factory/transition-run.mjs`, `taskCommitsOf` — it relies on the decision for the fact that every task has a commit.
  - `.github/factory/labels.md`, "The closing run" — the statements a maintainer acts on, with the case without a task log.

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

Not tested: everything on GitHub. No run has loaded the skill, and no pull request has a description by it.

### Acceptance Coverage

- **T20-AC-01** — partial: the third dry run. Its body states what was done, the decisions with their reasons and the findings line, and each entry names its task or the plan. No task log of issue 32 has a review, so findings by state were not exercised. The live check on issue 32 is pending.
- **T20-AC-02** — partial: the third dry run. The body has no account per file; one of its 13 decisions contradicts its log, see Test Evidence. The live check and the user's reading against the five logs are pending.
- **T20-AC-03** — partial: both dry runs on issue 32 wrote a title that starts with `[factory] ` and says what the work is. A title without the prefix ends the run blocked, by `transition-run.test.mjs` "T19.1-AC-03: on a pull request that is no draft of the factory it ends blocked". The live check is pending.
- **T20-AC-04** — partial: the dry run on a branch without a task log made no update and one comment; that such a run ends `factory-status:blocked` is by `transition-run.test.mjs` "T19.1-AC-03: without its description on the pull request it ends blocked". The live check on a fixture is pending.
- **XC-11** (contribution) — the skill passes neither a draft state nor a state or a base and forbids merge, approval and push; the config of `update-pull-request` with its required title prefix is unchanged since Task 19.2. Not seen live with the skill.
- **XC-15** (contribution) — pending: the closing run of the live check becomes a row of `results.md`.

### Open Issues

- The live check on issue 32: `factory:implement`, then the user reads the description of pull request 33 against its five logs and says what they would change (→ Task 20, after the commit and the push)
- The live check of T20-AC-04 on a fixture whose task commit has no log (→ Task 20, after the commit and the push)
- The record of the live checks: the row of the closing run in `results.md` with a stage of its own, the duration of a closing run in `labels.md`, and the entry of `docs/improvements.md` on the description, of which the screenshots stay open (→ Task 20, with the record)
- Two things the dry runs showed and the user has to judge on a real description: 13 decisions for five tasks, among them choices of test style, may be more detail than a view from above; and limits of the verification that the logs hold, such as "Not checked in a browser" and criteria that are `partial`, have no place in the description (→ Task 20, the user's reading)
- The result of the quality tool as a source of the description (→ Task 22)
- The verdict line of a gate outside the agent at the head of the body (→ Task 23)

### Context for Next Task

What the live checks and the later tasks build on:

- The work order of a closing run is the skill `factory-close`; the prompt section "Closing run" only loads it and names the values. A change of the skill needs no recompile: the lock file holds its path only.
- `needs.transition_start.outputs.task_commits` is `<task>=<full sha>` per task of the plan, joined by `, `, and empty for every run that is no closing run.
- The body has the headings `## What was done`, `## Decisions`, `## Findings` and `## Evidence` and ends with `Fixes #<issue> · [plan](<link>)`. Task 23 puts a line of the system in front of it; the end step finds gh-aw's footer by its own line and does not depend on the parts.
- The agent reads `plan.md` above its first task and the task headings, `task-log/docs-plan-creation.md`, and of each task log the front matter and the sections `Own decisions`, `Result` and `Review findings`.

The commands of the second live check, written down and not run:

```sh
./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular new        # prints the issue
gh api -X PUT repos/lutzleonhardt/jira-clone-angular/contents/docs/work/fq-<issue>/notes.txt \
  -f branch=factory/fq-<issue> -f message='task-1: Add a line to the notes' \
  -f content="$(printf 'line 1\n' | base64 -w 0)"
./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue> implement
./.github/factory/fixture.sh lutzleonhardt/jira-clone-angular clean <issue>
```

Expected: a closing run, a comment of the agent that the work branch holds no task log, an unchanged pull request and `factory-status:blocked`.

State of the fork: `origin/master` is at `382dff3`. The issues 32 and 35 carry `factory-status:review`, and their pull requests 33 and 36 have the title and the body of the placeholder.

Gotchas:

- A dry run of a skill in a full clone hides what a run cannot see. Build the workspace as the checkout does: `git init`, `git remote add`, then `git fetch --depth=1` of `master` and of the work branch.
- The local ref `origin/factory/fq-41` is older than the branch on GitHub: it holds the plan and no task log.
- `gh api` reads of public repositories work inside the session sandbox with `api.github.com` allowed; that is how the kit's skill and the sources of gh-aw were read.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |  9 ++++--
 .github/factory/labels.md                    | 15 ++++++++-
 .github/factory/transition-run.mjs           | 21 ++++++++++--
 .github/factory/transition-run.test.mjs      | 24 ++++++++++----
 .github/workflows/factory-implement.lock.yml | 48 +++++++++++++++++++++-------
 .github/workflows/factory-implement.md       | 30 ++++++++++-------
 6 files changed, 112 insertions(+), 35 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
?? .github/skills/factory-close/
?? docs/work/master/task-log/task-20-pr-description-from-logs.md
```

HEAD is `382dff3`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code f606bb25-1550-4574-b4a5-058ba4875742 (2026-12-13) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/f606bb25-1550-4574-b4a5-058ba4875742.jsonl
