# docs-fifth-slice-plan

### Task

Added the task plan of the factory's fifth slice: Tasks 36.5 to 43 in eight blocks, and the cross-cutting criteria XC-25 to XC-30.

### Status

DONE

Documentation only. No independent review has been performed. Nothing under `.github/` changed and nothing ran on GitHub.

- The slice has no spec file. The record of its decisions is the part "Decided on 29 December 2026" of `design/target-design-and-roadmap.md` in the repository `software-factory`, written in the same session; the log `docs-fifth-slice-decisions` of that repository belongs to it.
- The user approved the cut from summaries in German and said that he would not read the whole plan. The text of the eight blocks has not been read by the user.
- What the blocks say of gh-aw, of the gateway and of Angular was read in sources and through the public API on 2026-12-29 and never run. Each block says so where it matters, and Tasks 37 and 38 are the probes for it.

### Root Cause

Not a defect. The user wanted to know what the factory lacks to fix a real bug of a repository of others, angular/angular#72009, and to have a pull request merged there as evidence of the factory. The bug has a history: two closed pull requests, one withdrawn by its author because a test of the other fails on it. Three things stood in the way, as read in the repository on that day:

- **Reading.** The stage skill `factory-plan` forbids its agent every issue and pull request but its own. The gateway of the GitHub tool would hand over the pull request of the team member and withhold the issue and the withdrawn pull request with its reason. The firewall of a run has no host of GitHub, and gh-aw's sanitizer replaces the address of a foreign host in the text of an issue.
- **The template.** It is tied to this repository in places nobody lists: `base-branch: master`, `DEFAULT_BRANCH` in `github-access.mjs`, `npm ci` with `.nvmrc`, the three checks of `gates.conf`, the browser of every run.
- **The result.** A work branch holds commits of `github-actions[bot]` with code and log together, on a base that carries the factory. None of that can go upstream.

The cut did not stand at once. The session was corrected five times before it did; Key Decisions holds each correction, because a later reader of the blocks will meet the traces.

### Files Modified

- `docs/work/master/plan.md` (modified):
  - Title and `Spec:` line name the fifth slice and its source; a paragraph on the slice; the terms *source*, *upstream* and *the fork*
  - Task 36.5: the fork of Angular prepared with the bootstrap script, which gets a part for a fork, and a script that takes up upstream's changes
  - Tasks 37 and 38, the two probes: Angular's gate in the sandbox, and the way of a linked issue or pull request to the agent
  - Task 39: a plan run reads the issues and pull requests its issue links, through a step before the agent
  - Task 40: the values of a repository named in one place of the template
  - Task 41: the factory installed on the fork
  - Task 42: the export of a work branch as the branch of a pull request upstream
  - Task 43: the fix of upstream's issue 72009, from the issue on the fork to the pull request upstream, and its record
  - Cross-Cutting Acceptance: XC-25 to XC-30
- `docs/improvements.md` (modified) — a new entry on the missing pointer from a commit upstream to its logs; the entry on a review outside the factory got the user's decision of the day
- `docs/work/master/task-log/docs-fifth-slice-plan.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md`: the preamble, the blocks of Tasks 25 and 36, the cross-cutting criteria; `docs/improvements.md`, every open entry by its first line and thirteen in full; of `docs/specs/playground-third-slice.md` the part "Out of scope"
- `docs/work/master/task-log/task-25-probe-comments-a-run-reads.md` by grep; `docs-fourth-slice-plan.md`, its first forty lines, as the model of this log
- `.github/workflows/factory-plan.md` in full, `factory-implement.md` to line 120 and its section "Feedback run"; `factory-plan.lock.yml` by grep: the toolsets of the GitHub tool, the guard policy, the domains of the sanitizer and of the firewall
- `.github/skills/factory-plan/SKILL.md` in full; `.github/skills/factory-task/SKILL.md` by grep
- `.github/factory/`: `bootstrap.sh`, `compile.sh`, `gates.conf`, `gates.sh` and `unread-comments.mjs` in full; the head of `gates.mjs`; `github-access.mjs`, its constants and typedefs; of `labels.md` the part on the plan run; of `results.md` the first human review and the merge of pull request 71; the headings of `README.md`
- gh-aw at the tag `v1.2.2`, fetched: `sanitize_content_core.cjs` (`buildAllowedDomains`, `extractDomainsFromUrl`, `sanitizeContentCore`), `sanitize_incoming_text.cjs`, `determine_automatic_lockdown.cjs`
- gh-aw-mcpg at the tag `v0.5.6`, fetched: `helpers.rs` of the GitHub guard (`author_association_floor_from_str`, `PolicyContext`)
- The public API of GitHub, without a login: upstream's issue 72009 with its timeline, the pull requests 72013 and 72014 with files, comments and reviews, issue 72423, the commit `fd3031344b` with its pull request 72431, the commits of `signal_form_control.ts` since November
- Upstream's `main`, fetched: `signal_form_control.ts`, `CONTRIBUTING.md`, `contributing-docs/spam.md`, `AGENTS.md`, the heads of `ci.yml` and `pr.yml`
- The clone `~/projects/angular`, read only: remotes and branches, `.nvmrc`, `package.json`, `.bazelversion`, `.bazelrc` by grep, `packages/forms/signals/test/node/BUILD.bazel`
- The casefile of `angular/angular`, `~/casefile/angular/angular`: `issue-kandidaten.md`, `pr-leitfaden.md` (sections 1, 7, 8 and 9), `improvements.md`, the head of the plan of `select-option-text-resync` and of `docs-pr-merge-phase.md` its first sixty lines and "Context for Next Task"
- The repository `software-factory`: `design/target-design-and-roadmap.md` from line 342, its head, and the log `docs-roadmap-bot-review-and-issue-images.md`
- The kit at `58b655b`, local clone: `unattended/plan-run/SKILL.md`, the sections "Inputs" and "Comments read"; `unattended/task-quality/SKILL.md` by grep

### Key Decisions

Who decided is named with each entry: the user, or the session with the user's approval of a summary.

- **The slice is a fix for a repository of others, and Angular is its first target** (user). The user wants a merged pull request in `angular/angular` as evidence, and names it as material for a post. The session added what the slice does not give: data from larger runs, since the fix is one or two tasks.
- **A step before the agent loads linked issues and pull requests, and the agent itself reads none** (session, approved in summary; the user decided that a run reads them at all).
  - Rejected: the agent reads them through the GitHub tool. The threshold of the gateway holds for a whole run. With `approved` an agent gets of this issue only what a member of the team wrote, and not the comment that says why the first pull request was withdrawn, which is the one fact a plan needs. With `unapproved` nearly everyone passes, also a stranger who comments on an issue of the fork.
  - The trust is the link: a human with access wrote it. The linked text is material and steers nothing.
  - The roadmap already proposed this step for the images of an issue, on 16 December. The session found that only after it had described the same step as its own idea; the task block of Task 39 and the design document now name the two as one mechanism.
- **What a task run needs of a source stands in the plan** (session). The session first leaned towards committing the loaded files into the work root, so that a task run could read the tests of pull request 72014. The rule of the fourth slice decided against it: the plan is the memory, and a task run reads the plan alone. Whether a plan can carry enough of a test file of 439 lines is not known; Task 43 records it.
- **The kit has to change before Task 39** (session, from the source). `plan-run` at `58b655b` has no input for material and says that a run fetches no linked page. The session had listed this as an open question; reading the skill answered it. Task 39 starts with a hand-over.
- **The export happens at the border, and the factory stays in home mode** (session, approved; the user called the detour bearable). Rejected: casefile mode, which keeps the logs out of a repository. The plan on the work branch is the state of a chain and what a human reads and comments on, and both stage skills stop when `casefile root -v` reports another mode.
- **The pull request upstream is the owner's, opened by hand** (user). That an agent wrote the first version is no obstacle in his view: the Angular team uses agents itself, and what counts is that the work is reviewed and steered. The session had argued that the team would read such a pull request as agent-driven; see the corrections.
- **No announcement in the issue upstream** (user, against his own guide for pull requests to Angular). Task 43 keeps the check that the issue is open and has no open pull request.
- **A review by a bot is no run of the factory** (user): an external reviewer or the CI of a repository does it. Step 4 of the roadmap keeps its number and is no slice any more.
- **The record goes into the design document of `software-factory`, and no spec file is written** (user). The session had proposed a new spec under `docs/specs/`. The design document names itself the place where decisions outlive the conversation, and the fourth slice was planned the same way.
- **Eight tasks, where the approved summary had six** (session, then user):
  - "The template on the fork" held two goals. Task 40 names the values of a repository in the template; Task 41 installs it on the fork.
  - The user asked for the preparation of the fork as a task of its own, with the scripts of the factory. It has to come before Task 37, so it is Task 36.5: an inserted task gets a point number in this plan, and no block was renumbered.
- **A default branch of its own on the fork, proposed name `factory-base`** (session, a proposal; the user decides it in Task 36.5). A label starts the workflow of the default branch, and `main` has to stay the mirror of upstream, because the export starts there.
- **XC-25 narrows XC-16** (session). Since Task 29 no job outside the agent reads the text of a comment. The step of Task 39 reads the text of the issue and of comments of humans with access, to find links by a fixed pattern. The narrowing is written into the criterion, so that nobody finds it by surprise.
- **Whether the slice is still the factory** (user's question at the end). The session's answer, which the user accepted: Tasks 38, 39 and 40 serve the factory on any repository; Tasks 36.5 and 42 serve only a contribution through a fork, and are scripts outside the runs. No run learns of upstream.

Corrections of the session:

- Correction: the user — the session read "the pull request we got merged" as pull request 71 of the playground and derived the open ends from it; the user meant his pull request #72147 in `angular/angular` — the session had reasoned about an Angular issue for many turns without looking for the user's own notes on Angular, which stand in `~/casefile/angular/angular` — no check: a reading error that no script detects; a note in the agent's memory points to that casefile.
- Correction: the user — the session wrote that a pull request of the factory would be visibly agent-driven upstream and that the question in the issue had to name the pipeline — it had taken the traces on the public fork for the pull request upstream, which shows one commit and the texts of the owner — no check: a judgment, not a pattern.
- Correction: the session itself — it wrote that the Angular team had fixed issue 72423 in the same file within six days; the fix was pull request 72431 of the author of that issue, an outside contributor — it had read the list of commits without their author — no check: a claim about another repository.
- Correction: the user — the session drafted a comment for the issue upstream without being asked — the owner writes every text upstream himself, as his guide says — no check: a rule of working, recorded in the block of Task 43.
- Correction: the session itself — its first sketch of the export took whole files from the work branch (`git checkout <branch> -- <path>`), which would undo what upstream changed since the fork last took up its changes — it had sketched before thinking of a base that moves — no check: Task 42 holds the rule as T42-AC-02.

### Review Focus

- **Behavior claims:**
  - `/start-task 36.5` to `/start-task 43` each load one block that can be worked without this conversation: every fact a block needs stands in it.
  - No block has the factory write anything upstream; XC-27 says so for runs and for scripts.
  - A plan run on an issue that links nothing is unchanged by the slice (T39-AC-08, XC-28).
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - The caps of Task 39, ten sources per run and 200 KB per file, are the session's starting values and rest on no measurement.
  - A source counts only when a human with access wrote its link, also in the text of the issue: an issue of a stranger loads nothing, even after a maintainer set the label. The user has not seen this rule in these words.
  - A source that does not exist is named as not loaded and does not stop a run, while an outage of the API does. The fourth slice stops a run without its comments; the session chose the softer rule for a missing source on its own.
  - The checks of the gate on the fork, format, lint and the tests of the forms package, are a proposal in Task 41 and wait for the durations of Task 37.
  - Task 43 depends on three tasks, against the rule of at most one dependency. It is the run that validates the slice, as Tasks 24 and 35 were.
- **Scope notes:**
  - The session also wrote two notes into the agent's memory of this project: where the user's Angular casefile is, and that the pull request upstream is manual.
  - `docs/improvements.md`: the note on the entry about a review outside the factory changes no checkbox.
  - The repository `software-factory` changed in the same session; its log holds that.
- **Read next:**
  - `docs/work/master/plan.md`, Task 39 — the largest block: the dependency on the kit, the rule on whose link counts, and what the step may read.
  - `docs/work/master/plan.md`, Task 36.5 — written last, at the user's request, and read by nobody.
  - XC-25 next to XC-16 — the one place where the slice loosens a rule of the fourth.

### Test Evidence

Documentation only: no code changed and no test ran.

- `grep -n -E '^## Task (36\.5|37|38|39|40|41|42|43)' docs/work/master/plan.md` → eight headings, in order, each once, all before `## Cross-Cutting Acceptance`.
- `grep -c -E 'T(36\.5|37|38|39|40|41|42|43)-AC-' docs/work/master/plan.md` → 49 lines: every block has its criteria under its own number.
- Key Locations checked for existence before writing: the two workflow sources with `pre-agent-steps`, `base-branch` and the section "Feedback run"; `DEFAULT_BRANCH`, `readPullRequestComments`, `REVIEW_THREADS_QUERY` and `AuthoredComment` in `github-access.mjs`; `isOfHumanWithAccess` and `inputComments` in `unread-comments.mjs`; the sections "Comments" and "Rules" of the stage skill; the commits `3e2bbcb`, `1a86fbe` and `f574a9a` of earlier probes; the target `test` in the clone of Angular.
- `casefile check` → `no checks in /home/lutz/projects/jira-clone-angular/docs/checks`.
- No probe was run. The facts read and not run are marked in the blocks.

### Open Issues

- Whether Angular's gate runs in the sandbox, within the limits of a run (→ Task 37)
- Under which path a file of a step reaches the agent, and whether a link in a code span leaves no entry upstream (→ Task 38)
- `plan-run` of the kit takes no sources (→ Task 39, step 1)
- The name of the default branch of the fork (→ Task 36.5)
- Whether a plan carries enough of a large source for a task run (→ Task 43)
- Promoted: the commit of an exported change carries no pointer to its logs (→ improvements register)

### Context for Next Task

- Tasks 36.5, 38, 40 and 42 depend on nothing and can start at once. Task 37 waits for Task 36.5, Task 39 for Task 38 and for the kit, Task 41 for Task 40 and for the answers of Task 37, Task 43 for Tasks 39, 41 and 42.
- Task 37 decides whether Angular stays the target. A "no" there changes the blocks of Tasks 41 and 43 before they start.
- The user contributes to Angular from `~/projects/angular`, whose remote `origin` is upstream: a `gh` call without a repository goes to `angular/angular` there. His notes are in `~/casefile/angular/angular`; read `pr-leitfaden.md` and `issue-kandidaten.md` before a session touches an issue of Angular.
- The fork `lutzleonhardt/angular` exists. Its `main` stood at a commit of 2026-11-20 on the day of this log.
- Upstream's issue 72009 was open on 2026-12-29 and had no open pull request. The user's own list calls it the only open candidate. If it is fixed before Task 43, the block holds for the next candidate.
- Every text upstream is the owner's: a session drafts one only when he asks.
- This repository is public, and so are the plan and the logs of the fork: quote from a pull request of others what a plan needs and no more.

### Git State

`git diff --stat`:

```
 docs/improvements.md     |   3 +-
 docs/work/master/plan.md | 454 ++++++++++++++++++++++++++++++++++++++++++++++-
 2 files changed, 454 insertions(+), 3 deletions(-)
```

`git status --short`, without the placeholders that the sandbox of the session puts into the root (`.bashrc`, `.mcp.json`, `.vscode` and others, which are no files of the repository):

```
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-fifth-slice-plan.md
```

### Sessions

- claude-code 33874e06-82cf-4178-8568-0c0b6494b507 (2026-12-29) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/33874e06-82cf-4178-8568-0c0b6494b507.jsonl
