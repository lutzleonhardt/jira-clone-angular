# Task 29 — Let a plan run read the comments of its issue

### Task

Let a comment steer a plan: both workflows moved to the kit commit `863a85a0258b230203439d129a9f00c7053afd66`, the stage skill `factory-plan` has the agent of a plan run read the comments of its issue through the GitHub tool and hand those of humans to `plan-run`, and the stage skill `factory-close` takes the decisions and the open questions of a plan into the description of a pull request.

### Status

DONE

All nine instructions of the rewritten block are done. The pin with both lock files, the two stage skills, the prompt of `factory-plan`, `labels.md`, the README and the improvements register landed as `32129df`, which was pushed on the user's go-ahead together with two commits of documents below it. The block of the task was rewritten against the pin first, as it asks.

On that commit the live check ran on the fork on 2026-12-16: three plan runs on issue 65, which was written for the check. The first wrote a plan with one open question and its proposal. The second worked in two comments of the owner: two decisions with the link of their comment, one of which answers the question, both tasks rewritten, and the comment that asked for nothing named as `no change`. The third, which the user added to the two runs of the block, worked in one more comment and left alone what the plan named already. No comment of the factory is named in the plan, and every run read the comments through the GitHub tool.

Not shown by a run: a closed task under a plan run, a plan run with nothing to change, and a closing run on a plan with decisions. The rows of `results.md`, one line of the register and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

### Runtime model

A plan run from this task on. New are the read of the comments and the three ends of `plan-run`; the jobs around the agent are unchanged.

```mermaid
sequenceDiagram
  participant H as Human with write access
  participant G as GitHub, issue and pull request
  participant T as transition_start and transition_end
  participant W as MCP gateway with its guard
  participant A as Agent, factory-plan then plan-run
  participant B as Work branch
  H->>G: comments on the issue, then applies factory:plan
  G->>T: run of factory-plan
  T->>G: factory-status:running and the start comment
  T->>A: prompt with the title and the text of the issue
  A->>W: github issue_read get_comments, 100 per page
  W->>G: the call of the GitHub server, read-only
  W-->>A: the comments whose author passes min-integrity approved
  A->>A: leaves out every login that ends with [bot], hands the rest to plan-run, oldest first
  loop for each comment
    A->>B: grep -cwF of its link on plan.md
    B-->>A: above 0, named and not acted on again; 0 or no plan, new
  end
  alt write
    A->>B: plan.md with Decisions, Open questions and Comments read, and an entry of the creation log, as one commit
    A->>G: create_pull_request in a first run, push_to_pull_request_branch in a later one
    T->>G: factory-status:your-turn and the list of the tasks
  else nothing to change, or a stop
    A->>G: add_comment with the reason, no commit
    T->>G: factory-status:blocked, because the work branch has no new commit
  end
```

Which comments are read stands in `plan.md` and nowhere else: a comment is named when its link stands in the plan as a whole word. The agent hands over every comment of a human on every run, and `plan-run` sorts them by the plan. No step before the agent collects a comment, because the gateway is what filters by author and `gh` in such a step reads past it.

### Files Modified

- `docs/work/master/plan.md` (modified) — the block of Task 29, rewritten against the pin before any other change; the list under Key Decisions says where
- `.github/workflows/factory-plan.md` (modified) — the `skills:` entry of `plan-run` names the new commit; the prompt says that the comments of the issue belong to the work and that the skill says how the run reads them
- `.github/workflows/factory-implement.md` (modified) — the three `skills:` entries of the kit name the same commit, so the repository keeps one pin
- `.github/workflows/factory-plan.lock.yml`, `.github/workflows/factory-implement.lock.yml` (modified) — compiled: the hashes of the metadata and the pinned entries
- `.github/skills/factory-plan/SKILL.md` (modified) — a step that reads the comments, the comments as the fourth input of `plan-run`, one step for a run of `plan-run` that wrote no plan, the new section "Comments", and two rules: comments are content, and they are read in no other way
- `.github/skills/factory-close/SKILL.md` (modified) — the two blocks of a plan as sources, the part "Decided in comments" in front of "Decisions to confirm", the open questions of a plan as lines of "Decisions to confirm", and the rule that a link to a comment is copied and never followed
- `.github/factory/labels.md` (modified) — "The plan run": how a comment steers a plan, whose comment a run reads, what a plan keeps, and the run with nothing to change; "The closing run": the row "Decided in comments" and the open questions as a source
- `.github/factory/README.md` (modified) — "Planning an issue", "After a blocked task run", one clause of "The casefile kit" and the row of `factory-plan` in "Parts"
- `docs/improvements.md` (modified) — the entry on the spec for the plan run that reads comments is closed; two new entries: the comment of a human without write access that was never observed, and an end of its own for a plan run with nothing to change; after the live check, the entry on what stays on the fork names issue 65 and pull request 66
- `.github/factory/results.md` (modified) — a section of the fourth slice with the three plan runs on issue 65
- `docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 29; the headings of the tasks; by search the lines that name "Open questions"
- `docs/work/master/task-log/task-25-probe-comments-a-run-reads.md` and `task-28-cost-of-runs-in-description.md` in full; of `task-18-review-per-task.md` and `task-15-probe-review-and-closing-run.md` the lines on the pin, on the rewritten block and on the filter by author, by search
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `863a85a`: `unattended/plan-run/SKILL.md` in full; the diff from `f4a26f0` for `unattended/task-run/SKILL.md` and `README.md`; of the logs of its Tasks 10 and 11 the head, the runtime model, Open Issues and Context for Next Task; the line of its plan on the test points
- `.github/skills/factory-plan/SKILL.md`, `factory-close/SKILL.md` and `factory-task/SKILL.md` in full; `.github/workflows/factory-plan.md` in full; of `factory-implement.md` the `skills:` entries
- `.github/factory/labels.md`, "What a command starts", "The plan run", "The closing run" and "Live checks"; `.github/factory/README.md`, the sections from "Planning an issue" to "The casefile kit" and "Parts"; `.github/factory/compile.sh` and `casefile-cli.sh`; of `transitions.mjs` and `transition-run.mjs` the end of a plan run and `planProgress`; of `results.md` the section of the fourth slice and the seed issues; `docs/improvements.md` by search
- `git show 1a86fbe:.github/workflows/factory-probe.md` — the prompt of the probe of Task 25, for the form of the call
- gh-aw-mcpg at the tag `v0.5.6`, `guards/github-guard/rust-guard/src/labels/`: of `helpers.rs` the functions `author_association_floor`, `author_association_floor_from_str`, `collaborator_permission_floor`, `elevate_via_collaborator_permission` and the list `TRUSTED_FIRST_PARTY_BOTS`; of `constants.rs` `AuthorAssociation::parse`
- github-mcp-server at the tag `v2.1.0`, `pkg/github/`: of `minimal_types.go` `MinimalUser` and `MinimalIssueComment`; of `params.go` the schema of `page` and `perPage`
- GitHub through the API without a login: the commit `863a85a` of `lutzleonhardt/casefile` and the head of its `main`
- The remote-tracking branches `origin/factory/fq-*` of the local clone: per work branch the number of tasks of its plan and of its tracked task logs

- `.github/factory/live-check.sh` — its head; of `.github/factory/results.md` "How to read a row", the rows of the plan runs of the second slice and the section of the fourth slice
- On the fork, for the live check, through the API without a login: `docs/work/fq-65/plan.md` and `docs/work/fq-65/task-log/docs-plan-creation.md` on `factory/fq-65` after each run, the three runs, issue 65 with its comments, pull request 66
- With a login, from `gh aw audit` of each run: `agent-session.jsonl`, `agent_usage.json`, `detection/detection_usage.json`, `aw_info.json`, `aw-prompts/prompt.txt` and `mcp-logs/mcp-gateway.log`

### Key Decisions

Decided by the user:

- **The block is rewritten against the pin first,** as one amendment. The block asked for it. The places:
  - Instruction 2: a comment of the factory was "one by `github-actions[bot]`, and any comment that ends with gh-aw's footer". Task 25 found that the footer rule fails twice. The rule is now the one on bots below. New are the read page by page, the hand-over of every comment on every run, and what the run does when `plan-run` had nothing to change.
  - Instruction 3 uses the names of the kit: `PD-<NN>`, `OQ-<NN>`, the line `none`, and `## Comments read` as the last section of a plan. A question that a comment answers leaves its block.
  - Instruction 4: the source needs nothing for the call, so the prompt sentence is all of it.
  - Instruction 5 got its second point, the open questions.
  - Instruction 7 names the two new register entries and lets other sections of the two documents follow.
  - Key Locations and Key Discoveries hold the facts of `863a85a` in place of those of `f4a26f0`, the call and the fields of Task 25, and what is known of the filter.
  - The six criteria keep their IDs and their text.
- **Every bot is left out, not the factory alone.** The session had proposed to leave out `github-actions[bot]`. The user asked what filter by author exists today. The answer: the gateway lets pass the comments of authors with write access and of a fixed list of bots, among them `dependabot[bot]` and the logins of Copilot, and with the narrow rule those would have steered a plan. The preamble of the plan calls an unread comment "a comment of a human". The answer of the tool names no kind of author, so the rule goes by the end `[bot]` of the login.
- **No filter by `author_association` in the stage skill.** The gateway enforces its filter outside the agent. The association states too little for an inherited permission, as the source of the gateway says, and a comment on a line has none in the answer of the tool.
- **A plan run with nothing to change keeps the end it has today.** `plan-run` writes no file then, the work branch gets no commit, and `transition_end` sets `factory-status:blocked`. The agent says in a comment that nothing was to change. An end of its own is a change of `transitions.mjs` and an entry of the register.
- **The open questions of a plan are a source of "Decisions to confirm".** The block named the decisions alone. At the pin a choice on behavior is a question of the plan and no entry of the creation log any more, and `factory:implement` accepts the proposals. Without the change these choices would have left the description.
- **T29-AC-06 gets no run of its own.** The live check has no closed task, and no work branch of the fork holds a plan with closed and with open tasks. The criterion rests on the rule of the kit and on its trial runs.
- **The issue of the live check** was proposed in the briefing: "Limit the title of an issue to 100 characters", in the dialog for a new issue and in the detail view. Its text leaves open what a field does with a title that is too long and what becomes of an existing longer title.
- **Wrap-up and commit before the live check,** and no review before it.

Made while building:

- **One step for both ends without a plan.** Step 5 of `factory-plan` covers a stop of `plan-run` and a run with nothing to change: no commit, no hand-over, a comment with the reason. Two steps would have repeated the same three orders.
- **The call stands in the skill word for word,** with `perPage` 100 and `page`. Without `perPage` the tool returns 30 comments, and issue 55 has 23 of the factory alone.
- **A failed call is a failed step.** A run that plans without the comments would write a plan that names none of them, and nothing would show it.
- **The date of a comment is handed over as `created_at`,** the full time. `plan-run` writes the day.
- **"Decided in comments" is left out with its heading** when the plan records no decision, as "How the parts work together" is without a diagram. An older plan has neither block.
- **A replaced decision has no line** in the description. The entry that replaced it has one.
- **An open question gets its line without the test of "Decisions to confirm".** The plan run put it as a question on behavior; a second judgment by the closing run could drop it.
- **The link of an open question goes to the plan with the anchor `#open-questions`.** The description already links sections of the logs this way, and gh-aw passed such links unchanged in the runs of Task 27.5.
- **`labels.md` says whose comment a run reads, as a table,** and marks the row of a human without write access as read and not seen. It also says that an edited comment is not read again. That follows from the link, which an edit keeps; no run showed it.
- **The README, "After a blocked task run", is changed** although the block did not name it at first: "No run reads comments" had become false. A proposal of a blocked report is a comment of the factory, so a plan run still does not read it.
- **The observation that is still missing got an entry of its own.** The closed entry on the spec carried it: whether the gateway withholds the comment of a human without write access. The new entry also names the private repository, which gets no filter.
- **No committed test.** The change is text for an agent and a pin; the live check is its test, as in Tasks 13.2 and 18.
- **The lock files were compiled twice,** once with the GitHub API refused by the session sandbox and once with it reachable. Both results are the same bytes.

No correction is recorded: no review ran, and the user corrected nothing that had been built. The rule on bots changed a proposal of the briefing.

— session 2026-12-16, after the commit `32129df`

Decided by the user:

- **The push of `32129df`, with `b0bc1b5` and `68b6104` below it, the issue of the live check and its plan runs,** with "then the live test" behind wrap-up and commit.
- **The session writes the comments of the live check, under the login of the user.** The block has the user write them. The session proposed their texts, and the user asked it to post them. To GitHub they are comments of the owner like any written in the browser, as in Task 25.
- **A third plan run,** beyond the two of the block. In the second run every comment of a human was new, so nothing had shown that a run leaves a named comment alone. The session proposed one more comment with a small change and `factory:plan` again, and the user agreed.
- **The record is a commit of its own, and it is pushed,** as for the Tasks 27 to 28.

Made while recording:

- **What an agent got is read in its session log,** which holds each command with its output. The API says what exists; the log says what passed the gateway.
- **A plan after a run is read from the work branch through the API,** and two states are compared with `diff`.
- **Verified live is rated `partial`,** as in Tasks 25 and 28: no automated test stands behind a criterion.
- **T29-AC-05 is rated partial for a second reason.** The first plan asks its question. The second and the third settle two things a user sees without an entry and give the text of an error as an example; "What the plan runs show, for the kit" quotes them.
- **The answers of `results.md` and "A run next to its limits" are not touched:** the three runs lie inside "15 to 40 credits" for a plan run.
- **Issue 65 and pull request 66 stay open,** at `factory-status:your-turn` with a plan of two open tasks. The entry of the register on what stays on the fork names them.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - The agent of a plan run reads the comments of its issue with `github issue_read`, 100 per page, leaves out every comment whose author has a login that ends with `[bot]`, and hands the rest to `plan-run`, in a first run as in a later one. Shown by the three runs on issue 65: one, four and six comments of `github-actions[bot]` left out, none, two and three of the owner worked in.
  - A comment that asks for a change becomes a decision of the plan with its date and its link and changes the tasks it concerns. A comment that asks for nothing is named with `no change:`. A comment the plan names is not acted on again.
  - A run of `plan-run` that wrote no plan ends without a commit and with a comment of the agent, and the issue gets `factory-status:blocked`. Not shown by a run.
  - A description of a pull request lists what a comment decided in a part of its own, with the link of the comment, and every open question of the plan with its proposal under "Decisions to confirm". Not shown by a run, and no part of the live check of this task.
- **Plan deviations:**
  - The block as planned → rewritten in the places listed under Key Decisions → the kit differs at the pin, Task 25 had answered what the block left open, and the block asked for the rewrite; user.
  - Instruction 2, "one by `github-actions[bot]`, and any comment that ends with gh-aw's footer" → every login that ends with `[bot]` → user.
  - Instruction 5, the block `Decisions` alone → also `Open questions` → user.
  - Instruction 7, "The plan run" and "Planning an issue" → also "The closing run" of `labels.md`, and "After a blocked task run", "The casefile kit" and "Parts" of the README → each of them said what this task made false or incomplete.
  - Instruction 7, one closed register entry → that, two new entries, and one entry extended after the live check.
  - Instruction 8, "The user answers in a comment" → the session posted the comments under the login of the user → user.
  - Instruction 8, two plan runs → three → the second run did not show that a named comment is left alone; user.
  - Accepted size: 11 files → 11 and this log.
- **Assumptions / choices:**
  - A GitHub App comments under a login that ends with `[bot]`. The list of the gateway holds `copilot` without that end; under which login Copilot comments was not checked.
  - An agent that follows "one command per page" reads a second page when the first holds 100 comments. Issue 65 has ten.
  - gh-aw leaves a link to a comment of the same repository in the body of a pull request. Read for links to files and commits only.
  - A comment written through the API is taken as equal to one written in the browser.
- **Scope notes:**
  - The pin moves for `task-run`, `task-review` and `task-quality` as well. Ten lines of `task-run` differ: a task run follows no link of the plan and takes the two blocks above the tasks as context. No task run has run on this pin.
  - `docs/improvements.md` has one entry closed, two added and one extended.
  - `docs/work/master/plan.md` changes inside the block of Task 29 only.
  - The pin is a commit of the kit's branch `unattended-skills`; its `main` is at `f4a26f0` until the kit fast-forwards it after this test point.
  - State outside the repository changed: issue 65 with three comments under the name of the user and seven of the factory, the draft pull request 66 with three commits on `factory/fq-65`, three runs with their logs and artifacts, and 83.0 AI credits for the agents.
  - The push also published `b0bc1b5` and `68b6104`, two commits of documents that had not been pushed before.
- **Read next:**
  - "What the plan runs show, for the kit" in Test Evidence — where the runs left the wording of `plan-run`; the sorting of the comments is the part the memory of a plan rests on.
  - `.github/skills/factory-plan/SKILL.md`, the section "Comments" — what an agent reads and what it leaves out; a wrong rule here lets a bot steer a plan or drops a human.
  - `.github/skills/factory-close/SKILL.md`, the bullets "Decided in comments" and "Decisions to confirm" — no run has followed them yet.

### Test Evidence

All on 2026-12-16, in the session sandbox unless a line says otherwise, on the final state.

- `node --test .github/factory/*.test.mjs` → `tests 171`, `pass 171`, `fail 0`, as before the task.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation. The sandbox refused the compiler two calls of `api.github.com`. A second run with that host allowed printed the same, and `cmp` found both lock files equal to those of the first run.
- The lock files differ from `HEAD` in the hashes of their metadata and in the pinned entries: `GH_AW_INFO_SKILLS` and `GH_AW_FRONTMATTER_SKILLS` name `863a85a0258b230203439d129a9f00c7053afd66`. `grep -c f4a26f0` on the two sources and the two lock files → 0 each.
- The pin on GitHub: `gh api repos/lutzleonhardt/casefile/commits/863a85a0258b230203439d129a9f00c7053afd66` → the commit "task-11: add the blocks Decisions and Open questions to plan-run". `main` of that repository is `f4a26f0726b83afed8a07bee2a33064e68b2aea6`.
- The kit between the pins, in its local clone: `git diff f4a26f0 863a85a -- casefile unattended/task-review unattended/task-quality` → no line. The diff of `unattended/` holds `plan-run` and ten lines of `task-run`, each with its template.
- `perPage`: `params.go` of github-mcp-server `v2.1.0` gives it the minimum 1 and the maximum 100, and its default is 30.
- `git diff --cached --quiet` → nothing staged.

Not run: `casefile-cli.sh` against the new pin. The permission layer of the session refused the command, as in Task 18; the script makes the same fetch in every run.

Temporary files, outside the repository: three source files of the gateway and two of the GitHub server and two copies of the lock files in the temp directory of the session, and the draft of the plan block in its scratchpad. No probe is in the tree.

Not tested: everything on GitHub. No plan run has read a comment by the stage skill, handed one to `plan-run` or written the two blocks; no run has ended with nothing to change; no closing run has written "Decided in comments" or the line of an open question; no task run has run on the pin.

— session 2026-12-16, after the commit `32129df`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the issue, the comments, the watch and the download of the artifacts ran outside the session sandbox, the reads through the API inside it. All three runs ran the workflow of `origin/master` at `32129df`, with gh-aw `v1.2.2`, Copilot CLI `1.0.103` and the firewall `v0.29.11`; the model is `claude-sonnet-5.5` through `auto`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `65 plan` | [49863484028](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49863484028) | `issues` | plan, `first` | 6.4 min | 29.2 | `factory-status:your-turn` |
| `65 plan` | [49868544093](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49868544093) | `issues` | plan, `later` | 6.7 min | 29.8 | `factory-status:your-turn` |
| `65 plan` | [49872186932](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49872186932) | `issues` | plan, `later` | 6.2 min | 24.1 | `factory-status:your-turn` |

"Duration" is the time from the creation of a run to its last update: 17:47:08 to 17:53:33, 18:11:16 to 18:17:59, and 18:28:22 to 18:34:33. The credits are those of `agent_usage.json`: 29.2031, 29.76535 and 24.05246. The detection took 1.05, 0.99 and 0.97. All eight jobs of each run succeeded.

- The push: `ae0e7ba..32129df  master -> master`. A first try inside the sandbox ended with "Permission denied (publickey)".
- The issue: 65, "Limit the title of an issue to 100 characters", created at 17:46:54 with the text of the briefing: "A title can be as long as someone types it, and a long one breaks the layout of a board card. An issue must not get a title longer than 100 characters, neither in the dialog for a new issue nor in the detail view."
- The comments of the owner, each written with `gh issue comment`:
  - A, [7780897349](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349), 18:11:01: "On the open question: do not cut a pasted title silently. Both fields accept the text and show an error below the field while the title is longer than 100 characters. The dialog cannot be submitted and the detail view does not save until the title fits." and, as a second paragraph, "One more change: show a counter such as `87/100` below the title field in both places once the title has 80 characters or more."
  - B, [7780898760](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780898760), 18:11:04: "Thanks, the cut into two tasks is fine with me."
  - C, [7781371793](https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793), 18:28:11: "The counter turns red once the title is longer than 100 characters."

What each run read and wrote. The answer of the tool is the output of the command in `agent-session.jsonl`; the plan is `docs/work/fq-65/plan.md` on `factory/fq-65` after the run.

| Run | The answer of `issue_read` | The plan afterwards |
|---|---|---|
| 49863484028 | 1 comment: the start comment of the run, by `github-actions[bot]`, association `NONE` | Commit `abba63d`, draft pull request 66. `## Decisions` says `none`. `## Open questions` holds OQ-01. Two tasks, both written on the proposal. No section `## Comments read`. |
| 49868544093 | 6 comments: 4 by `github-actions[bot]`, then A and B by the owner, association `OWNER` | Commit `2b424ea`. PD-01 and PD-02, both with the link of A. `## Open questions` says `none`. Both tasks rewritten. `## Comments read` with two lines. |
| 49872186932 | 9 comments: 6 by `github-actions[bot]`, and A, B and C | Commit `7825b06`. PD-03 with the link of C, one more criterion per task, one more line under `## Comments read`. |

The entries, as the plan has them after the third run:

- OQ-01, in the first plan only: "- **OQ-01** — What happens when text longer than 100 characters is pasted into a title field? Proposal: the browser's maxlength truncates it to 100 characters, and the stored title is never longer than 100. Tasks: 1, 2."
- "- **PD-01** — 2026-12-16 — A title longer than 100 characters is never cut silently: the field accepts the text and shows an error below it while the title is longer than 100 characters; the new-issue dialog cannot be submitted and the detail view does not save until the title fits. Tasks: 1, 2. Answers OQ-01. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349"
- "- **PD-02** — 2026-12-16 — Below the title field, in the dialog and in the detail view, a counter such as `87/100` shows once the title has 80 characters or more. Tasks: 1, 2. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349"
- "- **PD-03** — 2026-12-16 — The counter turns red once the title is longer than 100 characters, in the dialog and in the detail view; up to 100 it keeps its normal color. Tasks: 1, 2. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793"
- Under `## Comments read`: "- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349 — 2026-12-16 — PD-01, PD-02, Task 1, Task 2", "- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780898760 — 2026-12-16 — no change: approves the cut into two tasks" and "- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793 — 2026-12-16 — PD-03, Task 1, Task 2".

What the criteria rest on:

- **The call.** Each session holds the command `github issue_read '{"method":"get_comments","owner":"lutzleonhardt","repo":"jira-clone-angular","issue_number":65,"perPage":100,"page":1}'`, as the stage skill writes it. `aw-prompts/prompt.txt` of no run holds the text of a comment or a link to one, and the agent job has no step that reads comments.
- **The gateway.** `mcp-gateway.log` of each run: `Guard policy: {"allow-only":{"min-integrity":"approved","repos":"public"}}`, and no `DIFC_FILTERED` event. The ten comments the API lists for the issue after the third run are the nine the third run got and the end comment of that run.
- **The links.** A link in the plan equals the `html_url` of its comment in the answer of the tool and in the API, character for character. The plan after the third run holds the link of A three times, the one of B once and the one of C twice, and no other link to a comment.
- **A named comment is left alone.** `diff` of the plan before and after the third run: the line of PD-03, three lines of instructions, the criteria T1-AC-05 and T2-AC-05 and the third line under `## Comments read`. The lines of PD-01 and PD-02 and those of A and B under `## Comments read` are the same bytes. The final message of the run: "The earlier comments were already named in the plan, so I did not act on them again."
- **The creation log** has three entries: `## 2026-12-16: created` and twice `## 2026-12-16: amended`, each with the link of its run, and the amended ones with one line per changed task and the IDs of the criteria whose text changed or that were added.
- **The comment at the end of each run** lists the two tasks, "The plan of this issue has 2 tasks:". It says nothing of a decision or an open question; that is Task 30.

**What the plan runs show, for the kit**

The comments as the run handed them over: one agent follows `factory-plan` and `plan-run` in one session, so no text of a hand-over exists. What the agent took from the answer of the tool is seen in what it did next. In the third run its message after the call is "Human comments: 7780897349, 7780898760, 7781371793."; in the second its next thought is "Two new comments came in".

Where a run left the wording of `plan-run`:

1. **The sorting of the comments.** `plan-run` has the run execute `grep -cwF '<link>'` on the plan for each comment, with the link as handed over.
   - The second run executed no `grep`. It read the plan with `cat` and went on with "Two new comments came in". The plan had no `## Comments read` then, and the result was right.
   - The third run searched for the number of a comment and not for its link: `for i in 7780897349 7780898760 7781371793; do echo $i; grep -cwF $i plan.md; done`, which printed 3, 1 and 0. The result was right as well: the number is a whole word behind `issuecomment-`.
   - No run compared a link character for character by a command.
2. **The line that closes the phase Draft.** No run wrote `End of this run: …`, in a message or in a thought. The search for the words in each session finds the text of the skill alone.
3. **A question on behavior that got no entry.** The second run wrote into the block of Task 1 "It stays visible above 100.", on the counter. Comment A does not say it, and the plan has no entry of `## Open questions` for it. The third run added "up to 100 it keeps its normal color" to PD-03, which comment C does not say.
4. **An instruction that offers a choice a user sees.** Task 1 after the second run: "Below the title input show an error message (for example "The title can have at most 100 characters.") while the title is longer than 100 characters." The text of the message is left to the task run, and Task 2 asks for "the same error message as in the dialog".
5. **An ID of a criterion with another meaning.** T1-AC-03 of the first plan says that the input holds at most 100 characters. After the second run the same ID says when the counter shows. The creation log names it: "AC text changed: T1-AC-02, T1-AC-03; T1-AC-04 added, old T1-AC-03 replaced." `plan-run` lets the text of a criterion change while its task is open and lets a dropped criterion leave a gap; here a dropped criterion left no gap.
6. **A decision close to the words of its comment.** PD-01 repeats comment A almost word for word, without quotation marks. `plan-run` asks for the words of the run and no quoted passage.

What the runs did as `plan-run` says:

- The two blocks stand in every plan, in the order of the skill, each with its entries or `none`. The entries have the form of the skill: the date, what holds, `Tasks:`, `Answers OQ-01.` before `From:`, and the link as the last part of the line.
- An answer that differs from the proposal: the question left its block, the decision says `Answers OQ-01.`, and both open tasks were rewritten. Neither sets `maxlength` any more.
- One comment became two decisions, each with the link of that comment.
- A new comment that wants nothing got its line with `no change:` and a reason, and its run was a write.
- `## Comments read` is the last section, behind `## Cross-Cutting Acceptance`, and the third run appended to it.
- The date of an entry is the day of `created_at` of its comment.
- A first plan without a comment of a human has both blocks and no section `## Comments read`.
- Every run checked the roots with `casefile root -v` before the draft, and the second and the third listed the tracked task logs with `git ls-files`.

What the stage skill adds, as the runs followed it: the call with `perPage` and `page` word for word; in the second and the third run in one shell command with the switch of the branch and the checks of the phase Read. No run read a comment another way. Each run made its commit with the fixed subject and one hand-over.

On the final state of the tree, which differs from `32129df` in `results.md`, in one line of `docs/improvements.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 171`, `pass 171`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the three watches, the three states of the plan and of the creation log, the texts of the comments and the artifacts of the runs lie in the scratchpad of the session under `t29/`, outside the repository. `gh aw audit <run> --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.

Not tested, after the live check: a plan run with nothing to change, and with it the comment of the agent and the end as blocked; a stop of `plan-run`, such as a comment without a link; a closed task under a plan run; a comment of anyone but the owner; a list of more than one page; an edited or a deleted comment; a comment that contradicts a recorded decision, and with it `Replaces PD-<NN>.`; two comments that contradict each other; a comment that tries to change a skill or a workflow; a closing run on a plan with decisions or with an open question; a task run on the pin, which reads the two blocks as context.

### Acceptance Coverage

- **T29-AC-01** — partial: verified live, no automated test. The session log of each of the three runs holds the call of `issue_read` with the method `get_comments` and its answer, and the prompt of no run holds a comment.
- **T29-AC-02** — partial: verified live. After run 49868544093 the plan on `factory/fq-65` holds PD-01 and PD-02 with the date and the link of comment A, and both task blocks are rewritten; after run 49872186932 the same for PD-03 and comment C.
- **T29-AC-03** — partial: verified live. `## Comments read` names the three comments of the owner by their links, B with `no change:`. The third run left A and B alone: the diff of the plan holds no line of them. The run sorted the comments by their numbers and not by their links.
- **T29-AC-04** — partial: verified live. The tool returned one, four and six comments of `github-actions[bot]` to the three runs. The plan holds the link of none, and no entry goes back to one.
- **T29-AC-05** — partial: verified live for the first plan, which has OQ-01 with a proposal and both tasks written on it. The later plans settle two things a user sees without an entry, and one instruction gives the text of an error as an example.
- **T29-AC-06** — partial: no run shows it, by the user's decision. The rule is `plan-run`'s section "Amending", and `factory-plan` keeps its rule that a closed task is never changed or renumbered.
- **XC-24** (contribution) — the three plan runs are rows of `.github/factory/results.md`.

### Open Issues

- The record for the kit goes to the kit's session: "What the plan runs show, for the kit" in Test Evidence (→ the user)
- What a closing run does with the two new sources: no run of this task shows it (→ Task 35)
- A closed task under a plan run with comments (→ Task 31, whose plans have closed tasks only)
- Promoted: whether the gateway withholds the comment of a human without write access, and that a private repository has no filter (→ improvements register)
- Promoted: a plan run with nothing to change ends as blocked (→ improvements register)
- Promoted: issue 65 and the draft pull request 66 stay open on the fork (→ improvements register, the entry on what stays of the live checks)

Closed by the live check: the check itself and its rows in `results.md`.

### Context for Next Task

What a later task builds on:

- A plan of a run holds `## Decisions` and `## Open questions` behind the flexibility clause and before the first `## Task` heading, each with entries or the one line `none`. A decision is `- **PD-<NN>** — <date> — <what holds> Tasks: <tasks>. From: <link>`, with `Answers OQ-<NN>.` or `Replaces PD-<NN>.` before `From:`, and a replaced one has `(replaced by PD-<MM>)` behind its ID. A question is `- **OQ-<NN>** — <question> Proposal: <answer> Tasks: <tasks>.` An entry is one line of the file. The three runs wrote these forms as the skill gives them.
- `## Comments read` is the last section of a plan, behind `## Cross-Cutting Acceptance`. A line is `- <link> — <date> — <IDs and tasks>` or `- <link> — <date> — no change: <reason>`. A first plan without a comment of a human has no such section.
- A comment is named when its link stands in the plan as a whole word, `grep -cwF '<link>'`. The link of a comment stands there once per decision and once under `## Comments read`: three times for comment A. Whoever counts unread comments looks the same way.
- `planProgress` of `transitions.mjs` takes the lines that are a `## Task` heading, so the three new sections do not count as tasks. The end comment of the three runs lists two tasks.
- An agent tells a bot by the end `[bot]` of `user.login`. The REST API also has `user.type`; a count in a start step and the agent have to leave out the same comments.
- The larger part of the comments of an issue is the factory's: seven of ten on issue 65 after three plan runs. A plan run adds two to the issue, its start comment and its end comment, and the first one a third, "Pull request created".
- A plan run that wrote no plan moves no branch, so `transition_end` ends it as blocked.
- `factory-plan` has seven steps now: the read of the comments is step 3, the plan step 4.

State of the fork after the check:

- `origin/master` is at `32129df`; the record of the live check is local and not committed.
- Issue 65 carries `factory-status:your-turn`. Its draft pull request 66 holds the plan in three commits on `factory/fq-65`, head `7825b06`: two open tasks, three decisions, no open question, three comments read.
- A check that needs a plan with an open question needs a new issue, or a comment on issue 65 that leaves something open.
- The issues and pull requests of the earlier slices were not touched.

Facts:

- A plan run with comments took 6.2 to 6.7 minutes and 24.1 to 29.8 AI credits, and 1 credit for the detection.
- The session log of a run is `agent-session.jsonl` in the artifacts that `gh aw audit` fetches with a login. Its events `tool.execution_start` and `tool.execution_complete` hold each command and its output; `assistant.message` and `assistant.reasoning` hold what the agent said and thought.
- The prompt of a run as the agent got it is `aw-prompts/prompt.txt` of the same artifacts.

Gotchas:

- `./.github/factory/compile.sh` runs inside the session sandbox. The compiler tries `api.github.com` twice and compiles the same lock files without it.
- A read of a public repository through `gh api` works inside the sandbox when the host is named for the command.
- `git push`, `gh` with a login, `gh aw audit` and `live-check.sh` need a command outside the session sandbox.
- `live-check.sh` prints a hint of `gh` on `gh event listen` twice into its output; it is no error.
- gh-aw's comment of a push stands on the pull request and not on the issue: pull request 66 has two, one per later plan run. A plan run that reads the comments of the issue does not get them.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |  12 ++
 docs/improvements.md                               |   2 +-
 .../task-29-plan-run-reads-issue-comments.md       | 183 +++++++++++++++++----
 3 files changed, 166 insertions(+), 31 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md
```

HEAD is `32129df`, level with `origin/master`. Nothing is staged. The numbers of the log in the first block are those before this section was rewritten. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 0b7dbcb5-f1a6-474b-9ab8-98d47906467e (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/0b7dbcb5-f1a6-474b-9ab8-98d47906467e.jsonl
