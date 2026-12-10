# Task 12.2 — Replace the stub planner with the kit's `plan-run`

### Task

Replaced the stub of the plan run: a run of `factory-plan` cuts the text of its issue into tasks with the casefile skill `plan-run`, which gh-aw installs from the kit's repository at a pinned commit, and commits the plan with the log of its creation. The session also amended the plan and the spec to the kit's answer, a skill of its own for runs.

### Status

DONE

The implementation is complete, and the live checks of instruction 5 ran on GitHub on 2026-12-10. The code landed as `0ab165c` and, after the first live run failed in the step that installs the CLI, as the fix `e8b3fa0`; both were pushed on the user's word. On `e8b3fa0` three plan runs reached the agent and ended as expected: a first plan on the throwaway issue 28, a first plan on the feature issue 30, and a later plan on issue 30 after its text changed. T12.2-AC-01, 03, 04 and 05 were seen live; of T12.2-AC-02 the half about finished tasks was not exercised. No independent review has been performed.

### Runtime model

One `factory:plan` on an issue. The start job, the end job and the labels are those of Task 12.1; this is what changed between them. The pin of the kit lives in one place, the `skills:` entry of the workflow, and the lock file holds it.

```mermaid
sequenceDiagram
  participant G as GitHub
  participant K as Kit repository at the pin
  participant H as Host jobs of factory-plan
  participant A as Agent in the sandbox
  G->>H: label factory:plan, activation and transition_start as in Task 12.1
  H->>K: activation: gh skill install of plan-run at the commit of the skills entry
  H->>H: agent job: factory-plan (tracked, rewritten) and plan-run (untracked) restored into .github/skills
  H->>K: pre-agent step: casefile-cli.sh reads the commit of the skills entry from the workflow source and fetches it
  H->>H: casefile into the tool cache, its directory onto the PATH
  H->>A: prompt: the values of the run and the issue text as the spec
  A->>A: loads factory-plan, then plan-run, before any git command
  A->>A: git checkout of .github/skills, then git switch to factory/fq-N, with -c in a first plan run
  A->>A: plan-run: casefile root -v, then Read, Draft, Write of plan.md and docs-plan-creation.md
  A->>A: git add of the two files by path, commit "plan: add or change the plan of issue N"
  alt first plan run
    A->>G: create_pull_request
  else later plan run
    A->>G: push_to_pull_request_branch
  end
  G->>H: transition_end as in Task 12.1: reads the work branch, not the agent
```

A run whose skill install or CLI step fails starts no planner and ends as `factory-status:blocked` through the end job.

### Files Modified

- `.github/workflows/factory-plan.md` (modified) — `skills:` lists the stage skill and `plan-run` at the pin; a step under `pre-agent-steps` installs the CLI; the prompt holds the values of the run and the issue text in place of the stub procedure
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled
- `.github/skills/factory-plan/SKILL.md` (new) — the procedure of a plan run: load `plan-run`, reach the work branch, plan, commit the two files by path, hand over; the rules of a run
- `.github/factory/casefile-cli.sh` (new) — installs the casefile CLI into a directory, at the commit the `skills:` entries of a workflow source pin the kit to
- `.github/factory/README.md` (modified) — planning an issue with the real planner and how to steer it, a section on the kit and how to move the pin, two rows in the table of parts; the note on the stub is gone
- `.github/factory/labels.md` (modified) — what a plan run does, how to steer a plan, the limit for a changed plan with finished tasks; the notes on the stub planner are gone, and the live-check section no longer promises a plan of fixed size
- `docs/work/master/plan.md` (modified) — the block of Task 12.2 rewritten; in Task 13 the start condition and three lines; XC-08
- `docs/specs/playground-second-slice.md` (modified) — the kit's skills for runs in the summary, behavior 6, the table of files, the design points on refs and pinned versions, a note above the kit requirements, requirement 10, one decision row
- `docs/work/master/task-log/task-12.2-plan-run-real-planner.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 12.2; for the amendment the block of Task 13 and the lines of XC-07 and XC-08
- `docs/work/master/task-log/task-12.1-plan-run-stub-planner.md` in full; by search the lines on skills, the switch, `PATH` and the sandbox in the logs of Tasks 4, 6, 8, 10 and 11 and in `chore-probe-chain-and-subagent.md`; lines 196 to 202 of the log of Task 8
- `docs/specs/playground-second-slice.md` in full, for the amendment
- `.github/workflows/factory-plan.md`, `.github/workflows/factory-implement.md` (the pre-agent steps and the prompt of the single-task run), `.github/workflows/factory-implement.lock.yml` (the step order of the agent job, the call of the sandbox and its `PATH`), `.github/skills/factory-implement/SKILL.md`, `compile.sh`, `bootstrap.sh`, `live-check.sh` (how it creates an issue)
- The kit, local clone `~/projects/skill-kit-agentic-workflow` at `ad3e80b`: `unattended/plan-run/SKILL.md` in full; of the CLI `casefile` the head, `derive_scope`, `Ctx` and `cmd_root`
- gh-aw at the tag `v1.2.2`, read from `raw.githubusercontent.com` into the session's temporary directory: `docs/src/content/docs/reference/frontmatter.md` (the section on `skills:`) and `glossary.md` (frontmatter skills), `actions/setup/js/install_frontmatter_skills.cjs`, `actions/setup/sh/restore_inline_skills.sh` and `audit_pre_agent_workspace.sh`, and by search `generate_git_patch.cjs` and `safe_outputs_handlers.cjs`
- `gh skill install --help` of gh 2.106.0
- After the first live run, gh-aw at the tag `v1.2.2`: `actions/setup/js/substitute_placeholders.cjs`, `markdown_metadata.cjs` and `prompt_literal_values.cjs`, for how the agent job rewrites skill files
- The artifacts `activation` and `agent` and the job logs of the runs 48575297489, 48588128368, 48591312683 and 48593163084; `docs/work/fq-30/plan.md` and `docs/work/fq-30/task-log/docs-plan-creation.md` on `factory/fq-30`
- The directory tree of `src/app` and `src/app/interface/issue.ts`, for the proposal of the feature issue

### Key Decisions

Decided by the user:

- **No file of the kit is committed here; a run takes skill and CLI from the kit's repository at one pinned commit.** Plan and spec had the casefile skills copied into `.github/skills/`. The user's rule: global skills, here the casefile tooling, are loaded from their repository at a pin; skills and other agent configuration that belong to this repository are committed under `.github/`. A skill that is not tracked stays in place through `git switch`, so no work branch can carry another version of it. Rejected: the committed copy, restored after the switch with `git restore --source=origin/master`, the first proposal of Task 8.
- **gh-aw installs the skill, through `skills:`.** This supersedes the first build of the session, a script `casefile-kit.sh` that fetched skill and CLI with git and held the pin. `skills:` takes a reference to another repository with a commit, found in the docs of gh-aw during the build. The user asked for the built-in way and ran the test that decided it, `gh skill install` of the kit's path at the pin. Reasons: it is the platform's way, the pin shows in the workflow and in the lock file, gh-aw reports a failed install, and the unchecked assumption that Copilot CLI loads a skill `skills:` does not list falls away.
- **The CLI is fetched in the run, not copied into the repository.** This is instruction 2 of the block as planned. Named to the user: the pin is a commit of a branch that is not merged, so every plan run ends blocked once the kit stops serving that commit, until the pin moves.
- **The amendment of plan and spec came before the code,** as in Task 12.1, and is one change: the kit delivers `plan-run`, not a mode of its four interactive skills.
- **The first live check is a plan run on a throwaway issue,** before the feature issue. It shows whether the skill install, the CLI and Python work in a run.
- **Correction:** user — the briefing planned "load every skill before the switch" as if it were settled. The log of Task 8 lists three proposals for the skill text after a switch, none of them run, and Task 11 left the choice to Task 13 — the history step had read the log of Task 8 by its search hits only — `no check: the mistake is in a briefing, which no script reads`.

Made while writing the amendment:

- **The instructions of Task 12.2 are five, not six.** Bringing the skill in and installing the CLI became one instruction, the kit in a run. T12.2-AC-03 keeps its ID and its intent, one pinned kit commit; its second half now says that the repository holds no copy.
- **Task 13 gets a start condition and three corrected lines, and keeps its procedure.** The kit has no skill for a task run yet, so the instructions still name `/start-task`, `/wrap-up` and `/commit`; the block says so and names the rewrite.
- **XC-08 names the kit:** it comes from the commit the default branch pins. Its second half, nothing from a work branch is executed as configuration, is unchanged.
- **Requirement 10 of the spec is rewritten, the others stay.** A note above the list says which requirements are read against `plan-run` and which wait for the skill of the task run.

Made while building:

- **The script reads the pin from the installed skill.** `gh` records the commit in the front matter of the skill it installs, as `github-pinned`. The CLI is fetched at that commit, so the pin stands in one place and skill and CLI cannot differ. Without that line the script fails and names the cause. Rejected: a second literal in the script, with or without a comparison.
- **The repository of the kit is a literal in the script.** Only the commit is read from the skill: the script fetches from one known repository.
- **`git fetch` of the commit itself, at depth 1.** No branch name is involved, so the pin holds when the kit's branches move, and the fetched content is the commit the hash names.
- **The CLI goes into the tool cache, `$RUNNER_TOOL_CACHE/casefile/bin`, and that directory onto `GITHUB_PATH`.** The lock file shows the sandbox as a chroot with the host's `PATH` that also appends every `bin` directory below the tool cache, and the Node of `factory-implement` runs from there (Task 6). No other host directory outside the workspace is known to be visible.
- **The commit subject is fixed:** `plan: add the plan of issue <number>` in a first plan run, `plan: change the plan of issue <number>` in a later one. `plan-run` proposes `plan: <spec title>`. The title of an issue is text of the issue's author and would become part of a shell command the agent builds.
- **The stage skill loads `plan-run` before the switch and no skill after it.** The stage skill itself is a tracked file and would be the one of the work branch after the switch (Task 8). One rule covers both skills.
- **The prompt holds the values of a run, the skill the procedure.** A skill takes no arguments under Copilot CLI (Task 8). The values: repository, issue, work branch, work root, kind of plan run, pull request, the links to the issue and to the run, and the spec.
- **`casefile root -v` has to report the work root the prompt names.** `plan-run` checks the mode; the work root is the stage's check that the switch happened.
- **No ignore entry for `.github/skills/plan-run/`.** The file exists only in the workspace of a run, the stage skill stages by path, and gh-aw builds the patch of a hand-over from commits. Whether Copilot CLI would still load an ignored skill file is unknown.
- **`labels.md` names the limit of this pin.** `plan-run` finds finished tasks in the git history of its workspace, which holds only the newest commit of the work branch. A maintainer who changes a plan with finished tasks has to compare.
- **The script is named `casefile-cli.sh`.** After the change to `skills:` it installs the CLI only.
- **No committed test for the script,** as decided for the shell scripts of Tasks 3, 5, 10, 11 and 12.1. A temporary probe ran it.
- **The live checks follow the commit and the push,** as in Tasks 5, 10, 11 and 12.1.

— session 2026-12-10

The lines below were added after the first live run, in the same session as the lines above.

- **Correction:** live check, run 48575297489 — `casefile-cli.sh` read the pin from the line `github-pinned` of the installed skill and found none in the run — gh-aw renders the front matter of every skill file as one line of JSON in the agent job, before it restores the files into the workspace; the probe of this task had used the file as `gh` writes it — `no check: the format shows only in a run on GitHub, and the script no longer reads that file`.
- **The script reads the pin from the workflow source.** This supersedes "The script reads the pin from the installed skill" above. The workflow source is its second argument, and it takes the commit of the `skills:` entries that name the kit's repository. The source is a file of this repository in a format gh-aw's compiler prescribes, and the pin still stands in one place. A source without such an entry, with a branch name in it, or with two entries at different commits ends the step. Rejected: the pin as a second literal in the step, and the lock file as the source, which is a generated format.
- **One value names the kit in the script,** `lutzleonhardt/casefile`: it selects the entries and is the repository to fetch from.
- **The fix is a commit of its own with the task prefix,** as the follow-up commits of Tasks 11 and 12.1: the first commit was pushed before the live run.
- **The retry runs on issue 28.** `factory:plan` on a blocked issue is the retry, and the issue is a throwaway one.

The lines below were added after the live checks, in the same session as the lines above.

- **The feature issue is "Labels for issues", issue 30.** Proposed in the session and approved by the user: labels as project data, chips on the card, adding and removing in the detail view, a choice in the dialog for a new issue, a label choice in the board filter, no new dependency. It touches the model, the seed data, the store and four places of the interface.
- **The change of the issue text for the later plan run is one rule:** the board filter shows the issues that carry all chosen labels, not at least one. It concerns one task of five, so the changed plan can be compared line by line.
- **Issue 30 and pull request 31 stay open,** on the user's word: the live check of Task 13 applies `factory:implement` to this planned feature issue.
- **Issue 28, pull request 29 and the branch `factory/fq-28` are closed and deleted,** on the user's word: they belong to the throwaway issue.
- **That a run reads no comments becomes an open issue for Task 13,** not a change of the stage skill now (user). The later plan run tried to read the comments of its issue.
- **The record of the live checks is a commit of its own,** as in Tasks 10, 11 and 12.1.

### Review Focus

- **Behavior claims:**
  - A plan run plans the title and text of its issue with `plan-run` and commits exactly `plan.md` and `task-log/docs-plan-creation.md` of `docs/work/fq-<issue>/`, with a subject that starts with `plan:`.
  - Skill and CLI of a run are of one kit commit: the CLI is fetched at the commit of the `skills:` entry in the workflow source, and a run whose source names no single full commit for the kit ends before the agent starts.
  - The repository holds no file of the kit, and no commit of a run does.
- **Plan deviations:**
  - The block as approved before this session: copies of `plan`, `start-task`, `wrap-up` and `commit` committed under `.github/skills/` by a script that records the pin → `plan-run` alone, installed by gh-aw at the pin of the `skills:` entry, nothing committed → the kit's answer and the user's rule for global skills; user. The block was amended first.
  - Instruction 2, a subject that does not start with `task-`, and `plan-run`'s proposal `plan: <spec title>` → two fixed subjects without text of the issue → the title is untrusted text in a shell command.
  - Instruction 1 as first written, the script reads the pin from the installed skill → it reads it from the workflow source → gh-aw rewrites the front matter of the skill in a run; the block was changed with the fix.
  - Instruction 5, the live checks → run as written, after a first run that failed before the agent → the fix of the script came in between.
- **Assumptions / choices:**
  - The workflow source is in the workspace when the step runs, as the script itself is: both come with the checkout of the default branch.
  - gh-aw's check for a stale lock file keeps source and lock file, and with them the pin read and the skill installed, the same.
  - Confirmed by the live checks: Copilot CLI loads the restored, untracked `plan-run`; the sandbox has `python3` and sees the tool cache, where the job may write; a runner fetches the pinned commit over HTTPS without credentials; the agent loaded both skills before its first git command in all three runs.
  - Not confirmed: that a later plan leaves finished tasks alone. No check had a finished task, and a run sees one commit of the work branch.
- **Scope notes:**
  - `docs/work/master/plan.md` changed outside the block of this task: four lines of Task 13 and XC-08.
  - `docs/specs/playground-second-slice.md` changed in seven places, one of them a decision row.
  - `labels.md`: the sentence that a plan run on a throwaway issue can be followed by `implement plain 2` is replaced; the plan of such an issue no longer has a fixed number of tasks.
  - `factory-implement` is untouched, and its lock file is unchanged.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, steps 1, 2 and 5 — the order of loading and switching, and what a run stages.
  - `.github/factory/casefile-cli.sh` — how the pin is read and what happens without it.
  - `.github/workflows/factory-plan.md`, `skills:`, `pre-agent-steps` and the prompt — the one place of the pin, and what of the issue reaches the agent.

### Test Evidence

All on the final code, Node 20.20.2, gh 2.106.0, gh-aw v1.2.2, inside the session sandbox unless noted. The sandbox has no `gh` login.

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. `git diff --quiet` on `factory-implement.md` and its lock file → unchanged.
- The lock file `factory-plan.lock.yml`:
  - `GH_AW_INFO_SKILLS` lists `.github/skills/factory-plan` and `lutzleonhardt/casefile/unattended/plan-run/SKILL.md@ad3e80b6c14d54e04a9c4d8fd8980c269ceb4978`, and the activation job has one install step for each.
  - In the agent job, `Restore inline skills from activation artifact` (line 888) stands before `Install the casefile CLI` (line 892), which calls `.github/factory/casefile-cli.sh "$bin"`.
  - The prompt maps `steps.sanitized.outputs.text`, `github.run_id`, `github.server_url`, `github.repository` and the issue number; `plan_run` and `pr_number` of the start job are deferred values of the agent job.
- `node --test .github/factory/*.test.mjs` → `tests 123`, `pass 123`, `fail 0`. No script under test changed.
- `casefile check` → `no checks in docs/checks`, exit 0.
- `awk 'length > 100'` over `casefile-cli.sh` and the frontmatter of `factory-plan.md` → no line. `bash -n casefile-cli.sh` passes; `shellcheck` is not installed.
- `git status --short -- .github docs` → the six modified and two new paths of the change set; `git diff --cached --stat` is empty. `ls .github/skills` → `factory-implement`, `factory-plan`.

The kit at the pin, checked without credentials for it:

- `git -C ~/projects/skill-kit-agentic-workflow branch -a --contains ad3e80b…` → `unattended-skills` and `remotes/origin/unattended-skills`. `git ls-tree -l` → `casefile` 30806 bytes, blob `4944632`; `unattended/plan-run/SKILL.md` 15693 bytes, blob `d5ae8b2`.
- `curl` of both files from `raw.githubusercontent.com/lutzleonhardt/casefile/<pin>/…` → HTTP 200, 30806 and 15693 bytes, the same two blob IDs.
- `git init` of an empty repository and `git fetch --depth 1 https://github.com/lutzleonhardt/casefile.git <pin>` with the credential helper switched off → exit 0, `FETCH_HEAD` is the pin, and `git show FETCH_HEAD:<file> | git hash-object --stdin` gives the two blob IDs.
- Run by the user, outside the sandbox: `gh skill install lutzleonhardt/casefile unattended/plan-run/SKILL.md --pin <pin> --agent github-copilot --dir <scratch> --force` → "Installed plan-run (from lutzleonhardt/casefile@ad3e80b…)", one file `plan-run/SKILL.md`. `diff` against the kit's file: only the front matter differs. `gh` writes the description on one line and adds `metadata` with `github-path`, `github-pinned` and `github-ref` (both the pin), `github-repo`, `github-repo-id` and `github-tree-sha`.

Read in the source of gh-aw v1.2.2:

- `install_frontmatter_skills.cjs`: a reference with three or more path parts becomes `gh skill install <owner/repo> <rest of the path> --pin <ref> --agent github-copilot --dir /tmp/gh-aw/.github/skills --force`.
- `restore_inline_skills.sh`: copies `/tmp/gh-aw/.github/skills/*` into `.github/skills` of the workspace and deletes nothing.
- `audit_pre_agent_workspace.sh`: lists `.github/skills` of the workspace into `/tmp/gh-aw/pre-agent-audit.txt` after the pre-agent steps; its step has `continue-on-error`.
- `generate_git_patch.cjs`: the patch of a hand-over comes from `git format-patch <base>..<tip>`, so from commits; a search for staging of untracked files found none.

Temporary probes. All of them lie in the session's temporary directory under `/tmp/claude-1000/`, never in the repository. The session's attempt to delete them was declined by the permission check; the working tree holds nothing of them.

- A compile of a copy of the workflow source in a scratch repository, with the kit's skill as a reference and before the source itself was changed → `Compiled 1 workflow: 1 succeeded, 0 warnings`, with the two install steps.
- A script that simulated a first and a later plan run in a scratch clone of this repository. It committed the new script and the stage skill on `master` there, cut `factory/fq-99` before that commit, put the skill as `gh` installed it into `.github/skills/plan-run/`, and appended a line to the stage skill as gh-aw's rewrite does:
  - `casefile-cli.sh` without an argument and with two → usage, exit 2. Without an installed skill, and with one that has no `github-pinned` line → "…names no pinned commit; the workflow has to list the skill under skills:", exit 1, and no CLI written.
  - `casefile-cli.sh <dir>`, twice → "casefile CLI of kit commit ad3e80b…", exit 0 both times; `git hash-object <dir>/casefile` → `4944632…`, mode `-rwxr-xr-x`.
  - `git status --short` on `master` → ` M .github/skills/factory-plan/SKILL.md` and `?? .github/skills/plan-run/`.
  - `git switch factory/fq-99` → refused, the stage skill would be overwritten. `git checkout -- .github/skills`, then the switch → succeeds; `plan-run/SKILL.md` is byte for byte the installed file; `.github/skills` holds `factory-implement` and `plan-run`, so the stage skill is not on that branch.
  - `casefile root -v` on the work branch, with the installed CLI first on the `PATH` → `mode: home`, `scope: fq-99`, `work root: docs/work/fq-99`. Python is the workstation's, not the sandbox of a run.
  - `git add` of `plan.md` and `task-log/docs-plan-creation.md` by path, commit → the commit holds those two files; `git status --short` still shows only `?? .github/skills/plan-run/`.
  - From `master`, `git checkout -- .github/skills` and `git switch -c factory/fq-98` → succeeds; `casefile root -v` → `scope: fq-98`.
- An earlier version of that script ran the first build, `casefile-kit.sh`, the same way; the change to `skills:` has overtaken it.

Not tested: every run on GitHub. In particular the install of the kit's skill in the activation job, the fetch of the commit from a runner, writing into the tool cache, Python inside the sandbox, the load of `plan-run` by Copilot CLI, a real plan and its creation log, and both hand-overs with the real planner.

— session 2026-12-10

The lines below were added after the first live run, in the same session as the lines above. The simulation above ran the script while it read `github-pinned`; the checks of the fix below are on the final code.

The first live check, on the fork against `0ab165c`, outside the session sandbox. Times are UTC.

- `git push origin master` → `8cbf20e..0ab165c`.
- `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular new plan` → issue 28, run 48575297489 (event `issues`), `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48575297489`; the script ended with exit 0.
  - Labels: none; `factory:plan` applied at 15:02:48 and gone at 15:03:53; `factory-status:running` at 15:04:26; `factory-status:blocked` at 15:07:41.
  - Jobs: `pre_activation`, `activation`, `transition_start`, `detection`, `safe_outputs` and `transition_end` succeeded; `agent` and `conclusion` failed.
  - `activation`: `gh skill install lutzleonhardt/casefile unattended/plan-run/SKILL.md --pin ad3e80b… --agent github-copilot --dir /tmp/gh-aw/.github/skills --force` → "Installed plan-run (from lutzleonhardt/casefile@ad3e80b…)", then "Installed 2 skill file(s)".
  - `agent`: step 20, `Restore inline skills from activation artifact`, lists `factory-implement`, `factory-plan` and `plan-run` in `.github/skills` of the workspace. Step 21, `Install the casefile CLI` → "casefile-cli.sh: .github/skills/plan-run/SKILL.md names no pinned commit; the workflow has to list the skill under skills:", exit 1. Steps 22 to 31 skipped, the Copilot CLI among them. gh-aw's failure handling: "Skill install failure count: 0", "AI credits: (none)".
  - Comments: 15:04:19 "Started a plan run."; 15:07:40 "This run ended without a new commit that holds the plan on the branch of an open pull request, so the issue is now `factory-status:blocked`. Apply `factory:plan` to retry."
  - The artifact `activation`: `.github/skills/plan-run/SKILL.md` has the line `github-pinned: ad3e80b…`, and its sha256 `c23946bd…` is the digest of `plan-run` in `skill_inventory.json`. The extraction of the script, run on that file locally, yields the pin. The file as it stood in the workspace is in no artifact.
- Read in the source of gh-aw v1.2.2: step 12 of the agent job, `Resolve deferred prompt expressions`, passes `.github/skills` as `inlineArtifacts` to `substitute_placeholders.cjs`. It writes every `<name>/SKILL.md` of the downloaded activation artifact back through `restoreInlineMetadata` and `editMarkdownMetadata`, and `renderMetadata` in `markdown_metadata.cjs` is `JSON.stringify`. The restore of step 20 copies those files.

The fix, on the final code, inside the session sandbox:

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings` for compile and for validate. Line 895 of `factory-plan.lock.yml` calls `.github/factory/casefile-cli.sh "$bin" .github/workflows/factory-plan.md`; `factory-implement.lock.yml` is unchanged.
- `node --test .github/factory/*.test.mjs` → `pass 123`, `fail 0`. `casefile check` → `no checks in docs/checks`, exit 0. `bash -n casefile-cli.sh` passes; `awk 'length > 100'` → no line.
- Temporary probe, a script in the session's temporary directory that ran `casefile-cli.sh` against variants of a workflow source:
  - No argument, one argument, a source that does not exist → usage, exit 2.
  - A source without an entry of the kit, one with `@main`, one with two entries at different commits → "… has to pin the skills of lutzleonhardt/casefile to one full commit", exit 1.
  - Two entries at the same commit → exit 0.
  - `.github/workflows/factory-plan.md` of the repository, twice → "casefile CLI of kit commit ad3e80b…", exit 0 both times; the CLI has the blob ID `4944632…` and the mode `-rwxr-xr-x`.

Not tested yet: the fetch of the commit from a runner, writing into the tool cache, Python inside the sandbox, the load of `plan-run` by Copilot CLI, a real plan and its creation log, and both hand-overs with the real planner.

— session 2026-12-10

The lines below were added after the live checks, in the same session as the lines above. The two paragraphs "Not tested" above are overtaken by them.

The live checks, on the fork against `e8b3fa0`, the head of `origin/master`, outside the session sandbox, which has no `gh` login. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`. Every call of `live-check.sh` ended with exit 0. The sessions were read from the artifact `agent` of each run, `gh run download <run> -n agent`.

- `git push origin master` → `0ab165c..e8b3fa0`.
- **A first plan on the throwaway issue.** `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular 28 plan`, the retry on the blocked issue.
  - Labels: `factory-status:blocked`; `factory:plan` applied at 16:04:33 and gone at 16:05:38; `factory-status:running` at 16:06:14; `factory-status:your-turn` at 16:10:28.
  - Run 48588128368 ("Factory plan #8", event `issues`): all eight jobs succeeded; seen completed at 16:11:07.
  - Step `Install the casefile CLI`: "casefile CLI of kit commit ad3e80b6c14d54e04a9c4d8fd8980c269ceb4978: /opt/hostedtoolcache/casefile/bin/casefile".
  - `pre-agent-audit.txt` lists `factory-plan/SKILL.md`, `plan-run/SKILL.md` and `factory-implement/SKILL.md` under `.github/skills` of the workspace.
  - `agent-session.jsonl`, five tool calls: `skill` with `factory-plan` and `skill` with `plan-run`, each followed by `skill.invoked` with `source: "project"` and the path in the workspace; one shell call `git checkout -- .github/skills; git switch -c factory/fq-28 && casefile root -v; …`; one shell call that writes both files and commits them by path; `create_pull_request`.
  - `casefile root -v` inside the sandbox: `mode: home`, `scope: fq-28`, `doc root: docs`, `work root: docs/work/fq-28`.
  - Pull request 29: a draft, open, `factory/fq-28` → `master`, title `[factory] Plan of issue 28`. One commit, `d91a641` "plan: add the plan of issue 28", two files: `docs/work/fq-28/plan.md` with 39 lines and `docs/work/fq-28/task-log/docs-plan-creation.md` with 7.
  - The plan has one task, "Record the factory live check", that changes no application code; the creation log names that as the run's own decision, because the issue describes no work. The plan of this run was not judged.
  - Comments on issue 28: 16:06:01 "Started a plan run."; 16:10:01 gh-aw's "Pull request created: #29" with the footer `copilot · auto (Claude Sonnet 5.5) · \~20 AIC · ⌖ \~1 AIC · ⊞ 5.2K`; 16:10:25 "The plan of this issue has 1 task:" with the title as a code span, the links to the plan and the pull request, and the run link.
  - `agent_usage.json`: 19.2 AI credits, model `claude-sonnet-5.5`.
- **A first plan on the feature issue.** `gh issue create --title 'Labels for issues' --body-file …` → issue 30, then `live-check.sh … 30 plan`.
  - Labels: none; `factory:plan` applied at 16:19:34 and gone at 16:20:26; `factory-status:running` at 16:20:46; `factory-status:your-turn` at 16:26:16. One poll of the watch failed with "no route to host" and was skipped.
  - Run 48591312683 ("Factory plan #9"): all eight jobs succeeded; seen completed at 16:26:48. The CLI step printed the line quoted above.
  - `agent-session.jsonl`, 15 tool calls in 14 turns: the two skill loads; `git checkout -- .github/skills && git switch -c factory/fq-30 && git status --short`, whose status shows only `?? .github/skills/plan-run/`; `casefile root -v` with `scope: fq-30` and `work root: docs/work/fq-30`; five shell calls that list and print files of the repository; one that checks that the new paths are free; `mkdir`; two `create` calls, for the plan with 13,219 characters and the creation log with 1,110; `git add` of the two paths with `git commit`, after which the status again shows only `?? .github/skills/plan-run/`; `create_pull_request`.
  - Pull request 31: a draft, open, `factory/fq-30` → `master`, title `[factory] Plan of issue 30`. One commit, `8a54aa0` "plan: add the plan of issue 30", two files: `docs/work/fq-30/plan.md` with 180 lines and `docs/work/fq-30/task-log/docs-plan-creation.md` with 16.
  - The plan: a preamble of 19 lines with the `Spec:` line, a scope paragraph, the commands of the gate and the clause of a run; five tasks, "Add the label model and seed labels to the project state", "Show labels as colored chips on the board card", "Add and remove labels in the issue detail view", "Choose labels in the new-issue dialog" and "Filter the board by labels"; each with instructions, four or five criteria with IDs, a quick functional check, key locations with symbols and key discoveries; three cross-cutting criteria.
  - Comments on issue 30: 16:20:43 "Started a plan run."; 16:25:47 "Pull request created: #31" with `\~41 AIC · ⌖ \~2 AIC · ⊞ 5.2K`; 16:26:13 "The plan of this issue has 5 tasks:" with the five titles as code spans.
- **A later plan after the issue text changed.** `gh issue edit 30 --body-file …`: in the last bullet, "carry at least one of them" became "carry all of them". Then `live-check.sh … 30 plan`.
  - Labels: `factory-status:your-turn`; `factory:plan` applied at 16:28:23 and gone at 16:29:24; `factory-status:running` at 16:29:43; `factory-status:your-turn` at 16:34:12.
  - Run 48593163084 ("Factory plan #10"): all eight jobs succeeded; seen completed at 16:34:38. The CLI step printed the line quoted above.
  - `agent-session.jsonl`, seven tool calls: the two skill loads; `git checkout -- .github/skills; git switch factory/fq-30 && casefile root -v; …`, which switches to the fetched branch and reports `scope: fq-30`; `cat` of the plan and the creation log; `gh issue view 30 --json comments`, which fails with "To use GitHub CLI in a GitHub Actions workflow, set the GH_TOKEN environment variable"; one shell call that edits the plan with a Python script, appends the log entry and commits the two paths; `push_to_pull_request_branch` with `pull_request_number` 31.
  - Pull request 31 is still the only pull request of the branch, a draft. Its second commit `0cc2499` "plan: change the plan of issue 30", the agent's local commit `5afce96` replayed by gh-aw, changes `plan.md` by 4 added and 3 removed lines and adds 17 lines to the creation log: the scope paragraph and the rule in Task 5 say "all chosen labels", T5-AC-02 is reworded, T5-AC-06 is appended. The blocks of Tasks 1 to 4 are unchanged.
  - The creation log has a second entry, `## 2026-12-10: amended`, with the run link, two own decisions and one line per task: Tasks 1 to 4 "kept (open, unchanged)", Task 5 "changed (filter rule OR to AND)".
  - gh-aw's "Commit pushed: `0cc2499`" on pull request 31 with `\~22 AIC · ⌖ \~1 AIC · ⊞ 5.2K`; the end comment on issue 30 at 16:34:10 lists five tasks and repeats that usage above the run link.
- The commits of the pull requests are by `github-actions[bot]`. Copilot CLI added the line `Co-authored-by: Copilot <…>` to each commit message; the subjects are the fixed ones.
- Usage of the checks, from the footers of gh-aw: about 21, 43 and 23 AI credits for the three runs that reached the agent, about 87 in all; the failed run shows none.

What the plan runs show, for the kit. The six points instruction 5 asks for:

1. **A question or a wait:** none. The three sessions have 5, 15 and 7 tool calls and end with the hand-over; no event is a question to a user. Copilot CLI is started with `--no-ask-user`.
2. **Own decisions:** eight in the first entry of issue 30, for a spec of six bullets and two sentences; the kit's trial had 13 for five sentences. Five are choices the spec left open: labels as project data that issues reference by id, the optional field on an issue, a chip component of its own, the interface pattern at each of the three places, and that managing the list of labels is not planned. One hands a choice on to the implementer, which seed labels. One restates the filter rule of the spec and adds what follows for issues without labels. One is a note on the branch history, see point 6. The amended entry has two: the changed rule, and that the rest was not planned again.
3. **Reading code:** the first plan run on issue 30 read implementations, against "this is an existence check; do not read implementations". Five of its 15 calls print files with `cat`, `head` or `sed`: `issue.ts` and `project.ts` of `src/app/interface`, the three files of `state/filter`, `project.service.ts`, `project.query.ts`, `project.store.ts`, the seed data `project.json`, and templates and classes of the issue card, the issue detail, the board filter, the add-issue modal, the assignee components and `board-dnd-list.component.ts`. Beyond code it read `package.json`, `.github/factory/gates.conf` and the first 20 lines of `docs/work/master/task-log/docs-plan-creation.md`, the creation log of another scope. The key discoveries of the plan are facts from that reading, for example that `submitForm` spreads `issueForm.getRawValue()` into the new issue. The later run read the plan and the creation log only; the run on the throwaway issue read no file.
4. **Size, and tasks without the spec:** the size fits: five tasks for six bullets, 13 KB. Each block carries the facts of the spec it needs and names three to eight locations with symbols, so a task can be done without the spec. Weak points:
   - Tasks 3 and 5 say "Depends on Task 1" and "reuse `label-chip` if Task 2 has landed; otherwise render the chip markup directly". That is a second dependency written as a condition; in a chain Task 2 has always landed.
   - The quick functional checks of Tasks 2 to 5 are "Run `npm start` and open the board …". Nobody does that in a task run.
   - XC-03, "the gate passes after every task", is the generic kind of criterion the rules exclude.
   - The scope paragraph of the preamble repeats the spec almost in full, about 110 words.
5. **Where the skill was unclear or had no rule,** by its sections:
   - "Phases", Read, and "Task-sizing rules", "Read the branch's own history": no rule for commits of the default branch. A fresh work branch shows them, and in this repository their subjects start with `task-`. The run decided by itself that the commit is "on a different scope".
   - "Phases", Draft: the existence check against what "Task entry schema" asks of Key Discoveries. The run read implementations, and the plan is better for it.
   - "Task-sizing rules", "At most one explicit dependency": it produced the conditional reuse of point 4.
   - "Task entry schema", Quick functional check: written for a user who tries the result; it has no reading for a run.
   - "Amending", "AC IDs of a kept task … are append-only": the later run changed the text of T5-AC-02 under its ID and appended T5-AC-06. Whether the text of an ID may change is not said.
   - "Phases", Write, "End with the list of the files written and a subject": inside one session with a stage skill there is no such end; the run went on to commit. The proposed subject `plan: <spec title>` is not used by this factory.
   - Outside the skill: Copilot CLI adds a `Co-authored-by` line to the commit message, and the later run tried to read the comments of the issue.
6. **`git log` on the work branch:** a run sees one commit.
   - First plan on issue 28: `git log --oneline --grep='^task-'` → `e8b3fa0 task-12.2: read the kit's pin from the workflow source`, the head of the default branch.
   - First plan on issue 30: `git log --oneline | head -3` → the same single line; `git log --oneline --grep='^task-' | wc -l` → `1`. The creation log says: "The branch has one earlier `task-` commit on a different scope; no sizing history applies."
   - Later plan on issue 30: `git log --format=%s | head -20` → one line, `plan: add the plan of issue 30`. After its own commit `git log --oneline` shows two lines.
   - `git log --format=%s`, the command the skill names for finished tasks, was run by the later plan run only.

After the checks, on the user's word: `gh pr close 29`, `DELETE git/refs/heads/factory/fq-28` and `gh issue close 28` → pull request 29 and issue 28 are closed, the issue still with `factory-status:your-turn`, and the branch list of the fork holds `factory/fq-9`, `factory/fq-15`, `factory/fq-22` and `factory/fq-30`. Issue 30 stays open with `factory-status:your-turn`, pull request 31 open as a draft with its two commits.

The downloaded artifacts and job logs of the four runs lie in the session's temporary directory, outside the repository.

Not tested: a later plan on a plan with finished tasks; a plan run whose `plan-run` stops; a skill install that fails in the activation job; a plan run that hits its timeout; a spec too large for one plan; a kit commit that is no longer served; a run on a work branch whose stage skill differs from the one of the default branch.

### Acceptance Coverage

- **T12.2-AC-01** — partial: verified live. Issue 30 had no pull request; run 48591312683 opened the draft pull request 31, which holds a plan of five tasks and the log of its creation under `docs/work/fq-30/`. No automated test covers a run.
- **T12.2-AC-02** — partial: verified live for its first half. After the issue text changed, run 48593163084 added `0cc2499` with the changed plan to the same pull request 31. No task had its commit, so that such a task keeps its number and its text was not exercised; the four tasks the change did not concern are unchanged. Open Issues names the limit of the pin.
- **T12.2-AC-03** — partial: verified live. The activation job of run 48575297489 installed `plan-run` "from lutzleonhardt/casefile@ad3e80b…", and in the three runs on `e8b3fa0` the CLI step installed the "casefile CLI of kit commit ad3e80b…", the commit the script read from the `skills:` entry. `.github/skills` of the repository holds `factory-implement` and `factory-plan` only. The install step of the three later runs was not read again; their sessions loaded `plan-run`.
- **T12.2-AC-04** — partial: verified live. The sessions of the three runs that reached the agent have 5, 15 and 7 tool calls, none of them a question to a user, and end with the hand-over.
- **T12.2-AC-05** — partial: verified live. `d91a641`, `8a54aa0` and `0cc2499` change `plan.md` and `task-log/docs-plan-creation.md` under `docs/work/fq-<issue>/` and nothing else, while `git status` in the run showed `?? .github/skills/plan-run/`.
- **XC-07** (contribution) — live: pull requests 29 and 31 are drafts, after a new pull request and after a push; nothing was merged, approved or marked as ready.
- **XC-08** (contribution) — live: in each run the two skills are loaded before the first git command, and the later plan run loads none after its switch to `factory/fq-30`; the CLI is of the commit the workflow source of the default branch names. The work branches of these checks were cut from the same `master`, so a run on a branch with another stage skill was not seen.

### Open Issues

- `plan-run` finds finished tasks with `git log --format=%s`, and a run sees one commit: the newest of the work branch in a later plan run, the head of the default branch in a first one, and the subjects of this repository's default branch start with `task-`. A later plan on a plan with finished tasks is untested and has no protection at this pin; the fix is the kit's (→ Task 13, with the pin that has it)
- The six points for the kit under Test Evidence go to the kit's session through the user; the kit builds its skill for a task run from them (→ Task 13)
- The later plan run tried to read the comments of its issue. No skill and no prompt of the factory says that a run reads no comments, and the agent has the GitHub tools (→ Task 13)
- The quick functional checks of the plan on issue 30 ask for `npm start` and a look at the board, which a task run cannot do (→ Task 13, whose runs meet them)
- The pin names a commit of the kit's branch `unattended-skills`, which is not merged; it has to move before that branch is deleted or merged as a squash (→ Task 13, which moves the pin)
- The instructions of Task 13 still name the interactive skills and wait for the kit's skill for a task run (→ Task 13)

### Context for Next Task

The interface:

- The pin of the kit is the commit in the `skills:` entry of `.github/workflows/factory-plan.md`. To move it: change the commit, run `./.github/factory/compile.sh`, commit the source with its lock file.
- `.github/factory/casefile-cli.sh <bin-dir> <workflow-source>` reads the commit of the `skills:` entries `- lutzleonhardt/casefile/<path>@<commit>` of that source. Exit 2 for a wrong call, 1 when the entries do not name one full commit.
- The prompt of `factory-plan` names: repository, issue, work branch, work root, kind of plan run, pull request, link to the issue, link to the run, and the spec between `<issue>` and `</issue>`.
- The commit of a plan run has the subject `plan: add the plan of issue <n>` or `plan: change the plan of issue <n>` and holds `docs/work/fq-<n>/plan.md` and `docs/work/fq-<n>/task-log/docs-plan-creation.md`.

For Task 13:

- Issue 30, "Labels for issues", is the planned feature issue for its live check: `factory-status:your-turn`, the draft pull request 31 on `factory/fq-30` with the commits `8a54aa0` and `0cc2499`, a plan of five open tasks.
- A task run gets the kit the same way: a `skills:` entry at the pin in `factory-implement.md` and the same script with that source as its second argument. All entries of the kit in one source have to name one commit.
- A task run loads its skills after the switch unless its stage skill says otherwise; the rule of this task is to load every skill first.
- Evidence of a run is in its artifact `agent`: `agent-session.jsonl` for the tool calls and `skill.invoked`, `pre-agent-audit.txt` and `skill_inventory.json` for the skills, `agent_usage.json` for the AI credits. The line of the CLI step is in the job log.

Gotchas:

- A plan run on a real issue takes six to seven minutes from its label to its status and costs 23 to 43 AI credits; a later plan costs about half of a first one.
- `gh` has no token inside the sandbox of a run; Python and git work there.
- The plan of a throwaway issue has no fixed number of tasks; use `fixture.sh` for a check of the chain.
- `gh` rewrites the front matter of an installed skill; only the body equals the kit's file. gh-aw rewrites it once more in the agent job, as one line of JSON, so a script in a run cannot rely on its lines.
- A probe on a workstation sees the skill as `gh` writes it, not as a run has it in its workspace.
- `compile.sh` tries to reach `api.github.com`; inside the session sandbox that is denied and the compile still succeeds.
- A run that fails before the agent costs no AI credits and ends as `factory-status:blocked` about five minutes after its label.
- `gh` prints a hint about `gh event listen` after some calls on a pull request; it is no output of the factory.
- State of the fork: `master` at `e8b3fa0` before the commit that records these checks. Issue 28 and pull request 29 are closed and `factory/fq-28` is deleted. Issue 30 and pull request 31 are open. The work branches `factory/fq-9`, `factory/fq-15` and `factory/fq-22` of earlier checks are left.

### Git State

`git diff --stat`:

```
 .../task-log/task-12.2-plan-run-real-planner.md    | 123 +++++++++++++++++----
 1 file changed, 99 insertions(+), 24 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M docs/work/master/task-log/task-12.2-plan-run-real-planner.md
```

HEAD is `e8b3fa0`, the fix after the first live run, level with `origin/master`. Changed is this log, by the record of the live checks, of the findings for the kit and of the cleanup. The line count of the log in the stat is the one before this section was replaced. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 94bdb59f-893e-4d54-ae18-eee0c8edd239 (2026-12-10) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/94bdb59f-893e-4d54-ae18-eee0c8edd239.jsonl
