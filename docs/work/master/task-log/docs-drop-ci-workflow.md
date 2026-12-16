# docs-drop-ci-workflow

### Task

Recorded the user's decision not to build Task 28.5, the CI workflow that was to run the gate on the pull requests of the fork: a note at the block of the task, in the preamble of the fourth slice and above its cross-cutting criteria, the sentence of `gates.md` on the trigger token corrected by the source of gh-aw, and the entry of the improvements register on the start of a CI check extended by what was read.

### Status

DONE

Documentation only. No independent review has been performed. The change closes an approved task block whose four acceptance criteria, T28.5-AC-01 to T28.5-AC-04, are not met and will not be; the user decided it in the session, after the briefing of `/start-task 28.5`. No workflow, no script and no skill changed, `.github/workflows/ci.yml` does not exist, and this session took no GitHub-side step.

### Root Cause

Not a defect. Task 28.5 adds a workflow of plain GitHub Actions to the fork: it knows no gh-aw, no label and no status, and it runs for the pull request of a human as for one of the factory. A repository that takes the factory brings its own CI and would not take this file.

The briefing named the two places where the task touches the factory:

- What starts a check on a pull request of the factory. Whatever the factory opens or pushes, it does with the token of its workflow, and that starts no workflow.
- The gate script. The planned workflow calls `gates.sh` of the default branch, so that the agent and the check measure the same.

The user's judgment: the workflow has nothing to do with the factory, so the task is skipped and the work goes to the factory.

### Files Modified

- `docs/work/master/plan.md` (modified) — three places:
  - the sentence on the fourth slice in the preamble names the CI workflow as not built, and "Tasks 25 to 28" need no new commit of the kit
  - the note "Not built" below the heading of Task 28.5, in the form of the note of Task 23
  - one sentence above XC-16 to XC-24
- `.github/factory/gates.md` (modified) — "Who runs the gate": the clause that a check needs the trigger token is replaced by what gh-aw does with the secret, marked as read and not tried
- `docs/improvements.md` (modified) — the entry of `docs-drop-gate-outside-agent` on the start of a CI check is extended by what was read and by what is still not tried; one new entry, see Open Issues
- `docs/work/master/task-log/docs-drop-ci-workflow.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 28.5 for the briefing. For the amendment, by search: the lines that name Task 28.5, a CI workflow or XC-22, the notes of Task 23, and the heads of the cross-cutting criteria
- `docs/work/master/task-log/task-28-cost-of-runs-in-description.md` and `docs-drop-gate-outside-agent.md` in full
- `.github/factory/`: `gates.sh` and `gates.conf` in full; of `gates.md` the sections from "Reading the verdict" on; of `README.md` the table "Parts"; of `github-access.mjs` the function `dispatchRun` and, by search, the lines on commits; of `transitions.mjs` `isTaskCommit`, by search; `fixture.sh` to its end; the heads of `live-check.sh` and `compile.sh`; of `labels.md` the section "Live checks"; of `results.md` the rows of the fixture issues 43 and 50
- `.github/workflows/factory-implement.md` — the head to the tool `code-health`, and the jobs `transition_start` and `transition_end`; of `factory-implement.lock.yml` the step `Process Safe Outputs` and the manifest line
- `.github/skills/factory-task/SKILL.md` and `factory-implement/SKILL.md` — the lines on the gate, by search
- `docs/improvements.md` — the entries that name a CI workflow or the trigger token, and its last lines; `.nvmrc`
- gh-aw at the tag `v1.2.2`, commit `399a445`, as a shallow clone outside the repository:
  - `actions/setup/js/extra_empty_commit.cjs` in full
  - the calls of `pushExtraEmptyCommit` in `create_pull_request.cjs` and `push_to_pull_request_branch.cjs`
  - `pkg/workflow/compiler_safe_outputs_steps.go`, `addCITriggerTokenEnvVar`, `getCITriggerTokenConfig` and `isCITriggerTokenDisabled`
  - `docs/src/content/docs/reference/triggering-ci.mdx`, its first 110 lines
- On the fork, through the API without a login: the open pull requests, the branches and the head of `master`

### Key Decisions

Decided by the user:

- **Task 28.5 is not built.** After the briefing the user asked whether the task has anything to do with the software factory, and after the answer decided: skip it, and concentrate on the factory.
- **Wrap-up and commit,** asked for together.

What the session said before that decision, because the decision rests on it:

- The briefing had the block as planned in five files and the log: the workflow, `gates.md`, `README.md`, `docs/improvements.md` and `results.md`. Its trials needed a fixture of `fixture.sh` with a task run and a closing run, about 80 to 130 AI credits by the rows of `results.md`.
- The session agreed that the workflow is the CI of a repository and no part of the factory, and named the two places of the Root Cause.
- A smaller cut was offered and not taken: the workflow without a row in the table of parts, and no way in which the end step of a run starts the check, because the factory would then have to know the CI of its repository.

Made by the session:

- **The amendment was written before the user confirmed it.** The user's message was "I would say we can skip it then, or we should concentrate on the factory". The session read it as the decision and edited three files in the same turn, unstaged, with the command that takes them back. The user then asked for this wrap-up and the commit.
- **Notes, and the text stays.** The block of Task 28.5 is kept as written under a dated note, as the plan does it for Tasks 7, 14 and 23.
- **`gates.md` is corrected, which the decision did not ask for.** The section said that a check needs a trigger token and that gh-aw reads a secret for it. The source says how: gh-aw pushes an empty commit with that token, and a work branch then holds such commits. `.github/factory/` is the template for other repositories, the sentence is what an adopter with CI reads, and what was read would otherwise stand in this session only.
- **The register entry stays open.** Instruction 3 of the block closes it; that rested on the trials, which did not run. It now says what was read and what is still not tried.
- **XC-22 keeps its clause on the CI workflow and `T28.5` among its tasks.** The sentence above the list takes both out, as the plan does it for XC-14 and Task 23.
- **"Tasks 25 to 28" in the preamble.** The sentence named 28.5 as the last task that needs no new commit of the kit.
- **`README.md` and `labels.md` are unchanged.** Neither names a CI workflow.
- **A note for later sessions, outside the repository:** a briefing says in its first lines what a task gives the factory itself.
- **No correction of this session is one a script could guard.** The user corrected the direction of the session, not a mistake in a file.

### Review Focus

- **Behavior claims:**
  - No behavior changed. No run of the factory does anything it did not do before.
  - The plan tells a session not to start Task 28.5.
  - `gates.md` says what gh-aw does with the secret `GH_AW_CI_TRIGGER_TOKEN`, and that it was read and not tried.
- **Plan deviations:** No plan (docs lane). The change is itself an amendment of the plan: Task 28.5 is not built, with its criteria T28.5-AC-01 to T28.5-AC-04. Instruction 3 of the block, "the entry … on the trigger of a CI workflow is closed" → the entry stays open and is extended → no trial ran.
- **Assumptions / choices:**
  - What `gates.md` says about the secret is read in the source of gh-aw `v1.2.2` and in its page "Triggering CI". Nothing of it was run: the fork does not hold the secret.
  - "A work branch then gets such a commit after each run that pushed to it" rests on two things. gh-aw pushes the empty commit only when a run pushed exactly one new commit, and a plan run and a task run each push one. How gh-aw counts the new commits was not read.
  - The register entry says that a start through `workflow_dispatch` takes the workflow file from the branch it runs on. That is how GitHub Actions is known to work; this session read no source for it and tried nothing.
  - That a push with the token of a workflow starts no workflow is taken from the block of the task, as before.
- **Scope notes:**
  - The correction of `gates.md` goes beyond the decision as the user stated it.
  - `docs/improvements.md` got one new entry, on the reference to the secret in the lock files.
  - Nothing on GitHub changed.
- **Read next:**
  - `.github/factory/gates.md`, "Who runs the gate" — whether the template should say this much about a way the factory does not use.
  - `docs/work/master/plan.md`, the note below the heading of Task 28.5 — whether it tells a later session enough to leave the block alone.
  - `docs/improvements.md`, the entry that starts with "Verify what a CI workflow needs" — whether what is read and what is not tried can be told apart.

### Test Evidence

All commands ran on 2026-12-16 in the session sandbox, on the final state.

- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --check -- .github docs` → no output, exit 0.
- `node --test .github/factory/*.test.mjs` → `tests 171`, `pass 171`, `fail 0`. No script changed.
- `ls .github/workflows/` → `factory-implement.md`, `factory-plan.md` and their two lock files; no `ci.yml`.
- `git diff --cached --stat` → empty: nothing is staged.

What was read in gh-aw at `v1.2.2`:

- `extra_empty_commit.cjs`, `pushExtraEmptyCommit`: without a value in `GH_AW_CI_TRIGGER_TOKEN` it logs "No extra empty commit token configured - skipping" and returns. With one it skips a target in another repository and a push of more or fewer than one new commit, then creates an empty commit `ci: trigger checks` on the branch, through `createCommitOnBranch` with a client of that token, or with `git commit --allow-empty` and a push when the API call fails. It skips a branch that holds 30 empty commits among its last 60.
- Its two callers: `create_pull_request.cjs` after the pull request exists, and `push_to_pull_request_branch.cjs` after a push that changed something.
- `addCITriggerTokenEnvVar` writes `GH_AW_CI_TRIGGER_TOKEN: ${{ secrets.GH_AW_CI_TRIGGER_TOKEN }}` into the step of the safe outputs by default, which is line 2895 of `factory-implement.lock.yml`. The value `none` for `github-token-for-extra-empty-commit` leaves the variable out.
- The page "Triggering CI": the token is one of a user, with the permission to read and write contents.

Temporary files, outside the repository: the shallow clone of gh-aw in the scratchpad of the session, under `gh-aw-src/`. No probe is in the tree.

Not tested: nothing on GitHub was tried. No CI workflow was added, so no event was seen to start or not to start one: not a push of a task run, not a start through `workflow_dispatch`, not a draft marked as ready, and not the empty commit of the trigger token.

### Open Issues

- Already in the improvements register, extended by this change: which event starts a CI check on a pull request of the factory is not tried.
- Promoted: both lock files name the secret `GH_AW_CI_TRIGGER_TOKEN` and hand it to a step, and the factory never uses it (→ improvements register)

### Context for Next Task

Task 29 is the next task: the first one of the slice that changes the factory itself.

- Task 28.5 is closed by its note. No task of the plan depends on it.
- `master` is one commit ahead of `origin/master` before the commit of this change: `b0bc1b5`, the record of the live check of Task 28, is not pushed. `origin/master` is at `ae0e7ba`.
- The state of the fork is the one of the log of Task 28. Its open pull requests are eleven drafts of the factory; pull request 57 on `factory/fq-55` is the newest finished one.

What the briefing found, should a CI workflow come back:

- A job without a kept credential cannot fetch the default branch in a private repository. A second checkout of `.github/factory` at the default branch, into a folder of its own, gets the gate files without one.
- For the event `pull_request` the checkout takes the merge of the pull request by default, for `workflow_dispatch` the head of the branch. Only the head is the tree the agent measured.
- A start through `workflow_dispatch` on a work branch needs the workflow file on that branch, so a work branch cut before the file existed cannot be used. Not tried.
- A fixture of `fixture.sh` opens its pull request with the login of whoever runs it, so its event `opened` is the one of a human; the push of its task run is the one of the factory.
- `actionlint` is not installed on this machine. A workflow of plain GitHub Actions is first validated by GitHub.

Gotchas:

- `git fetch` fails inside the session sandbox: the keys of SSH are hidden there. The public API answers `curl` when the host `api.github.com` is named for the command.
- The source of gh-aw is not on this machine, only its compiled extension. `git clone --depth 1 --branch v1.2.2 https://github.com/github/gh-aw.git` into the scratchpad works inside the sandbox with the hosts `github.com` and `codeload.github.com` named.

### Git State

`git diff --stat`:

```
 .github/factory/gates.md | 2 +-
 docs/improvements.md     | 3 ++-
 docs/work/master/plan.md | 6 ++++--
 3 files changed, 7 insertions(+), 4 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/gates.md
 M docs/improvements.md
 M docs/work/master/plan.md
?? docs/work/master/task-log/docs-drop-ci-workflow.md
```

HEAD is `b0bc1b5`, one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code e0a1af27-219c-4b64-9af1-447250fadae7 (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/e0a1af27-219c-4b64-9af1-447250fadae7.jsonl
