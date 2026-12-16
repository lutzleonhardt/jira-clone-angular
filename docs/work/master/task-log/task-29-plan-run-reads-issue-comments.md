# Task 29 — Let a plan run read the comments of its issue

### Task

Let a comment steer a plan: both workflows moved to the kit commit `863a85a0258b230203439d129a9f00c7053afd66`, the stage skill `factory-plan` has the agent of a plan run read the comments of its issue through the GitHub tool and hand those of humans to `plan-run`, and the stage skill `factory-close` takes the decisions and the open questions of a plan into the description of a pull request.

### Status

DONE

The instructions 1 to 7 of the rewritten block are done: the pin with both lock files, the two stage skills, the prompt of `factory-plan`, `labels.md`, the README and the improvements register. The block of the task was rewritten against the pin first, as it asks. The tests of the factory scripts and `casefile check` pass; no script and no test changed.

Pending: the live check on the fork (instruction 8), its rows in `results.md` and the record for the kit (instruction 9). All six acceptance criteria are checked there, and a label starts a workflow only from the default branch, so the check needs this commit on `origin/master`. No run has met the changed texts yet. No independent review has been performed.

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
- `docs/improvements.md` (modified) — the entry on the spec for the plan run that reads comments is closed; two new entries: the comment of a human without write access that was never observed, and an end of its own for a plan run with nothing to change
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

### Review Focus

- **Behavior claims:**
  - The agent of a plan run reads the comments of its issue with `github issue_read`, 100 per page, leaves out every comment whose author has a login that ends with `[bot]`, and hands the rest to `plan-run` with link, text, author and date, in a first run as in a later one. Not shown by a run yet.
  - A run of `plan-run` that wrote no plan ends without a commit and with a comment of the agent, and the issue gets `factory-status:blocked`.
  - A description of a pull request lists what a comment decided in a part of its own, with the link of the comment, and every open question of the plan with its proposal under "Decisions to confirm". Not shown by a run, and no part of the live check of this task.
- **Plan deviations:**
  - The block as planned → rewritten in the places listed under Key Decisions → the kit differs at the pin, Task 25 had answered what the block left open, and the block asked for the rewrite; user.
  - Instruction 2, "one by `github-actions[bot]`, and any comment that ends with gh-aw's footer" → every login that ends with `[bot]` → user.
  - Instruction 5, the block `Decisions` alone → also `Open questions` → user.
  - Instruction 7, "The plan run" and "Planning an issue" → also "The closing run" of `labels.md`, and "After a blocked task run", "The casefile kit" and "Parts" of the README → each of them said what this task made false or incomplete.
  - Instruction 7, one closed register entry → that, and two new entries.
  - Instructions 8 and 9 → pending, see Status.
  - Accepted size: 11 files → 10 and this log; `results.md` follows with the live check.
- **Assumptions / choices:**
  - A GitHub App comments under a login that ends with `[bot]`. The list of the gateway holds `copilot` without that end; under which login Copilot comments was not checked.
  - The agent hands a link over character for character. `plan-run` compares by `grep -cwF`, so a link that was changed on its way reads as a new comment on every run.
  - An agent that follows "one command per page" reads a second page when the first holds 100 comments. No issue of the fork has that many.
  - gh-aw leaves a link to a comment of the same repository in the body of a pull request. Read for links to files and commits only.
- **Scope notes:**
  - The pin moves for `task-run`, `task-review` and `task-quality` as well. Ten lines of `task-run` differ: a task run follows no link of the plan and takes the two blocks above the tasks as context. No task run has run on this pin.
  - `docs/improvements.md` has one entry closed and two added.
  - `docs/work/master/plan.md` changes inside the block of Task 29 only.
  - The pin is a commit of the kit's branch `unattended-skills`; its `main` is at `f4a26f0` until the kit fast-forwards it after this test point.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, the section "Comments" — what an agent reads and what it leaves out; a wrong rule here lets a bot steer a plan or drops a human.
  - `.github/skills/factory-close/SKILL.md`, the bullets "Decided in comments" and "Decisions to confirm" — whether an agent can build both parts from a plan of the kit without a second look.
  - `.github/factory/labels.md`, "The plan run", the table "Whose comment" — it states the filter of the gateway, of which one row was read and not seen.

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

### Acceptance Coverage

- **T29-AC-01** — skipped: pending, the live check after this commit is on `origin/master`.
- **T29-AC-02** — skipped: pending, the second plan run of the live check.
- **T29-AC-03** — skipped: pending, the second plan run of the live check, with its comment that asks for nothing.
- **T29-AC-04** — skipped: pending, the second plan run of the live check: the issue then holds the comments of the first run.
- **T29-AC-05** — skipped: pending, the first plan run of the live check.
- **T29-AC-06** — partial: no run shows it, by the user's decision. The rule is `plan-run`'s section "Amending", and `factory-plan` keeps its rule that a closed task is never changed or renumbered.

The five pending criteria are a deliberate order and no gap of the task: a label starts a workflow from the default branch only.

### Open Issues

- The live check, its rows in `results.md` and the record for the kit (→ Task 29, after the push)
- What a closing run does with the two new sources: no run of this task shows it (→ Task 35)
- Promoted: whether the gateway withholds the comment of a human without write access, and that a private repository has no filter (→ improvements register)
- Promoted: a plan run with nothing to change ends as blocked (→ improvements register)

### Context for Next Task

What a later task builds on:

- A plan of a run holds `## Decisions` and `## Open questions` behind the flexibility clause and before the first `## Task` heading, each with entries or the one line `none`. A decision is `- **PD-<NN>** — <date> — <what holds> Tasks: <tasks>. From: <link>`, with `Answers OQ-<NN>.` or `Replaces PD-<NN>.` before `From:`, and a replaced one has `(replaced by PD-<MM>)` behind its ID. A question is `- **OQ-<NN>** — <question> Proposal: <answer> Tasks: <tasks>.` An entry is one line of the file.
- `## Comments read` is the last section of a plan, behind `## Cross-Cutting Acceptance`. A line is `- <link> — <date> — <IDs and tasks>` or `- <link> — <date> — no change: <reason>`.
- A comment is named when its link stands in the plan as a whole word, `grep -cwF '<link>'`. The link of a comment with a decision stands there twice. Whoever counts unread comments looks the same way.
- `planProgress` of `transitions.mjs` takes the lines that are a `## Task` heading, so the three new sections do not count as tasks.
- An agent tells a bot by the end `[bot]` of `user.login`. The REST API also has `user.type`; a count in a start step and the agent have to leave out the same comments.
- A plan run that wrote no plan moves no branch, so `transition_end` ends it as blocked.
- `factory-plan` has seven steps now: the read of the comments is step 3, the plan step 4.

For the live check:

- `HEAD` is two commits ahead of `origin/master`: `b0bc1b5` and `68b6104`, both documents. A push of this task publishes them as well.
- A plan run takes 15 to 40 AI credits and six to eight minutes.
- The record for the kit wants the comments as the run handed them over, the entries the plan got, and every place where the run left the wording of `plan-run`, with quotes from the session. The session log is in the artifact `agent` of a run, which `gh aw audit` fetches with a login.

Gotchas:

- `./.github/factory/compile.sh` runs inside the session sandbox. The compiler tries `api.github.com` twice and compiles the same lock files without it.
- A read of a public repository through `gh api` works inside the sandbox when the host is named for the command.
- `git push`, `gh` with a login and `live-check.sh` need a command outside the session sandbox.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    | 19 ++++++----
 .github/factory/labels.md                    | 25 +++++++++++--
 .github/skills/factory-close/SKILL.md        | 32 ++++++++++++----
 .github/skills/factory-plan/SKILL.md         | 41 +++++++++++++++++----
 .github/workflows/factory-implement.lock.yml | 12 +++---
 .github/workflows/factory-implement.md       |  6 +--
 .github/workflows/factory-plan.lock.yml      |  8 ++--
 .github/workflows/factory-plan.md            |  6 +--
 docs/improvements.md                         |  4 +-
 docs/work/master/plan.md                     | 55 +++++++++++++++++++---------
 10 files changed, 147 insertions(+), 61 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-close/SKILL.md
 M .github/skills/factory-plan/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/task-29-plan-run-reads-issue-comments.md
```

HEAD is `68b6104`, two commits ahead of `origin/master` at `ae0e7ba`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 0b7dbcb5-f1a6-474b-9ab8-98d47906467e (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/0b7dbcb5-f1a6-474b-9ab8-98d47906467e.jsonl
