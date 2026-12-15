# docs-plan-description-rebuild

### Task

Added two tasks to the plan of the fourth slice, in front of Task 28: Task 27.5 rebuilds the description of a pull request around what a reviewer has to judge, and Task 27.6 shows the diagrams of the task logs in it. The preamble, one sentence of Task 29 and the item XC-24 follow.

### Status

DONE

The plan only. No skill, no script, no workflow source and no document of the factory changed, and nothing on GitHub changed for it. The user approved the breakdown in the session before the plan was written; one criterion, T27.5-AC-04, came with the answer to a question the user asked with that approval. No independent review has been performed.

### Root Cause

Task 27 built the description the plan of 2026-12-14 asked for, and its live check on 2026-12-15 gave the user the first such description to read on GitHub. The reading went against the structure and not against its wording:

- The findings looked unsorted: a line starts with its task while the list is sorted by state.
- The two parts of decisions could not be told apart, and the run put 8 of 14 entries into the first, where the user counts four.
- Nothing told a reader where the plan, the acceptance criteria and the content of a log are.
- The user was unsure whether the data helps a review or is noise.

Three of the four acceptance criteria of Task 27 describe what the reading wants gone: two parts of decisions, the fixed findings as lines, the criteria that did not pass without their number. A correction inside Task 27 would have left a log with two designs. The Tasks 28, 29 and 34 each add a part to a description, so the structure the user wants has to stand before them.

### Files Modified

- `docs/work/master/plan.md` (modified) — the blocks of Task 27.5 and Task 27.6 in front of Task 28; the line `Spec:` names the user's reading as their source; the paragraph of the fourth slice says what a description holds; instruction 5 of Task 29 puts the decisions of a human in front of "Decisions to confirm"; XC-24 names both tasks
- `docs/work/master/task-log/docs-plan-description-rebuild.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the blocks of the Tasks 28, 28.5, 34 and 34.5 in full; of Task 29 its instructions 3 to 9, its criteria and four of its discoveries; the cross-cutting items of the Tasks 25 to 35; by search every place from Task 28 on that names a part of a description or `factory-close`
- `docs/work/master/task-log/task-27-weight-pr-description.md`, written in this session: the two bodies of pull request 57, the user's reading and what its discussion settled; of `docs-drop-gate-outside-agent.md` the headings and the head, as the model of this log
- `origin/factory/fq-55`: the briefing of the log of task 4 and the Mermaid block of the log of task 2; a count of the Mermaid blocks in the task logs of the issues 32, 35, 41, 55 and 56
- `.github/factory/README.md` — its headings
- On the fork, through the API without a login: the log of task 4 of issue 55 as GitHub renders it, for the anchors of its headings

### Key Decisions

Decided by the user:

- **Tasks of their own, not a correction inside Task 27.** Offered and not taken: to rebuild the description in Task 27 and to close with one commit. Task 27 was pushed and measured against its own criteria.
- **The first reader of a description is a colleague who does not know the factory.** From it follow the paragraph of fixed words at the top and the table that says where the rest is.
- **One part of decisions, "Decisions to confirm".** The test is whether a user of the application would notice the result. The user weighed pairs of parts, important and unimportant or visible and invisible; any pair makes a reader learn where its border runs.
- **A number in place of what is done.** The fixed findings are a count, and "Not verified" starts with the criteria that passed, of all. Asked by the user and not taken: every criterion with the way it was verified, which for issue 55 would be 19 lines that repeat the logs.
- **A table "Where to find the rest" in place of "Evidence",** one row per task with counts that link into the sections of its log. The user had thought of a folded list of links; the table is short enough to stand open, and it needs no HTML.
- **A description does not follow the tasks.** The user asked whether the tasks should be its top structure, because a review of the code goes task by task. What a human has to judge is short and partly spans tasks. Within a part the lines stand in the order of the tasks, and the table is the path of a review commit by commit.
- **The diagrams of the logs, as a task of its own.** The idea is the user's. The session offered to drop the task at the approval; the user kept it.

Made while planning:

- **The numbers 27.5 and 27.6,** as the plan numbers a task that goes between two others: 12.1, 28.5.
- **T27.5-AC-04, on the order that shows,** was written with the answer to the user's question whether the parts are grouped by task: sorted by task, with the task or the state at the start of a line, and no heading per task. It was not in the breakdown the user approved.
- **Instruction 5 of Task 29 changed in one sentence.** It said that the decisions of a human stand "before the decisions of the runs"; that part gets another name. The block is open: no log of Task 29 exists. The part of the human's decisions gets no name here; Task 29 gives it one.
- **The Tasks 28 and 34 are unchanged.** "In numbers" stands behind "What was done", and "Visual proof" names no place.
- **No probe task for what gh-aw does to a table.** The live check of Task 27.5 shows it for 25.7 AI credits, and the block names the way back, the rows as lines of a list.
- **Task 27.6 reads the source of gh-aw before it builds,** because a diagram that the sanitizer changed does not render, and a closing run cannot see that.
- **No cap on the number of diagrams.** Whether many of them help is what the user's look in the live check is for.
- **The entry of the register on a mark for decisions stays open.** "Decisions to confirm" is still sorted by the closing agent from the text of the logs.

### Review Focus

- **Behavior claims:**
  - `/start-task 27.5` and `/start-task 27.6` each get one block, between Task 27 and Task 28.
  - Each block can be worked from itself and the preamble: the numbers of issue 55, the forms of a log and the rules that stay are in it.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - Whether a user of the application would notice a decision stays a judgment of the closing agent, as the sorting was in Task 27.
  - The closing agent counts the criteria and the findings; no script does. The blocks ask that each number equals what the logs hold.
  - A fenced `mermaid` block and a Markdown table reach a pull request through gh-aw. Neither was ever sent.
- **Scope notes:**
  - The block of Task 29 changed in one sentence.
  - The preamble still has 32 lines.
- **Read next:**
  - `docs/work/master/plan.md`, Task 27.5, instruction 1 and the seven criteria — whether they say what the reading asked for.
  - `docs/work/master/plan.md`, Task 27.6, instruction 2 — the one new source and what a run may not do.
  - `docs/work/master/plan.md`, Task 29, instruction 5 — the changed sentence.

### Test Evidence

All on 2026-12-15 in the session sandbox.

- The extraction of `/start-task`, `awk` on `^## Task <n>`: the block of Task 27.5 has 62 lines and ends in front of `## Task 27.6`, whose block ends in front of `## Task 28`. The headings stand in the order 27, 27.5, 27.6, 28, 28.5, 29. The preamble has 32 lines, as before.
- The Key Locations of both blocks, resolved: `.github/skills/factory-close/SKILL.md` has the sections "Sources" and "Body"; `.github/factory/labels.md` the section "The closing run"; `.github/factory/README.md` the section "A plan and its chain of task runs" with the paragraph that starts the review at the description; `.github/factory/results.md` and the log of Task 27 exist; `origin/factory/fq-55` holds `plan.md` and six logs. `actions/setup/js/sanitize_content_core.cjs` of gh-aw is named after the log of Task 20 and was not fetched.
- The Mermaid blocks, counted with `grep -c` on the task logs of five work branches: one each in the logs of the tasks 2 and 4 of issue 55, none in the 15 others. The block of task 2 is a `sequenceDiagram` of the estimate field, the one of task 4 of the dialog.
- The anchors: the log of task 4 of issue 55, rendered by GitHub through the API, has the headings `#own-decisions`, `#review-findings`, `#quality-findings` and `#acceptance-coverage`.
- The numbers of issue 55 in the block of Task 27.5 are those the session read in the five logs for Task 27: 20 criteria with 19 `passed`, nine findings with three declined and six fixed, and 3, 5, 3, 2 and 3 entries of `Own decisions`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Not checked: a link with an anchor opened in a browser; anything of the two tasks on GitHub.

### Open Issues

- Whether gh-aw passes a Markdown table and a link with an anchor unchanged (→ Task 27.5, its live check)
- What gh-aw changes inside a fenced `mermaid` block (→ Task 27.6, its instruction 1)

### Context for Next Task

- Task 27.5 is the next task of the plan. It starts from the block and from the log of Task 27, which holds the two bodies of pull request 57, the reading and the target the discussion settled.
- Task 27.6 depends on it. Its criterion on a diagram in `Result` cannot be seen on issue 55 and needs a dry run on a changed copy of the logs.
- The local `master` is ahead of `origin/master` by `b5e1a77`, the record of the live check of Task 27, and by the commit of this log. A live check needs the push; the work on the skill does not.
- Pull request 57 holds the description of run 49506601275 until the next closing run on issue 55.

### Git State

`git diff --stat`:

```
 docs/work/master/plan.md | 114 +++++++++++++++++++++++++++++++++++++++++++++--
 1 file changed, 110 insertions(+), 4 deletions(-)
```

`git status --short -- .github docs`:

```
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-plan-description-rebuild.md
```

HEAD is `b5e1a77`, one commit ahead of `origin/master` at `8eabf36`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 21df0e08-255a-416a-ab1e-7cd9c89b1852 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/21df0e08-255a-416a-ab1e-7cd9c89b1852.jsonl
