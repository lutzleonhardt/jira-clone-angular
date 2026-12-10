# Task 12.2 — Replace the stub planner with the kit's `plan-run`

### Task

Replaced the stub of the plan run: a run of `factory-plan` cuts the text of its issue into tasks with the casefile skill `plan-run`, which gh-aw installs from the kit's repository at a pinned commit, and commits the plan with the log of its creation. The session also amended the plan and the spec to the kit's answer, a skill of its own for runs.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. The code landed as `0ab165c` and was pushed on the user's word. The first live check of instruction 5, a plan run on the throwaway issue 28, failed in the step that installs the CLI, before the agent started; the fix is the follow-up commit this change of the log belongs to. The retry and the other live checks follow its push. Every acceptance criterion is still partial. No independent review has been performed.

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

### Review Focus

- **Behavior claims:**
  - A plan run plans the title and text of its issue with `plan-run` and commits exactly `plan.md` and `task-log/docs-plan-creation.md` of `docs/work/fq-<issue>/`, with a subject that starts with `plan:`.
  - Skill and CLI of a run are of one kit commit: the CLI is fetched at the commit of the `skills:` entry in the workflow source, and a run whose source names no single full commit for the kit ends before the agent starts.
  - The repository holds no file of the kit, and no commit of a run does.
- **Plan deviations:**
  - The block as approved before this session: copies of `plan`, `start-task`, `wrap-up` and `commit` committed under `.github/skills/` by a script that records the pin → `plan-run` alone, installed by gh-aw at the pin of the `skills:` entry, nothing committed → the kit's answer and the user's rule for global skills; user. The block was amended first.
  - Instruction 2, a subject that does not start with `task-`, and `plan-run`'s proposal `plan: <spec title>` → two fixed subjects without text of the issue → the title is untrusted text in a shell command.
  - Instruction 1 as first written, the script reads the pin from the installed skill → it reads it from the workflow source → gh-aw rewrites the front matter of the skill in a run; the block was changed with the fix.
  - Instruction 5, the live checks → one run so far, which failed before the agent → the retry and the others follow the push of the fix.
- **Assumptions / choices:**
  - The workflow source is in the workspace when the step runs, as the script itself is: both come with the checkout of the default branch.
  - gh-aw's check for a stale lock file keeps source and lock file, and with them the pin read and the skill installed, the same.
  - Copilot CLI loads the restored, untracked `plan-run`. This is gh-aw's own path for a skill of another repository; not seen in a run.
  - The sandbox has `python3` and sees the tool cache, and the job may write there. Node is the evidence for the tool cache; Python has not run in the sandbox.
  - A runner can fetch the pinned commit over HTTPS without credentials. Checked from the workstation.
  - The agent keeps to "load no skill after the switch".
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

### Acceptance Coverage

- **T12.2-AC-01** — partial: not verified live; the check follows the push. Locally: the lock file installs both skills and the CLI step, the prompt carries the issue text, and the simulation of a first plan run reaches the work branch, resolves `docs/work/fq-98` and commits by path.
- **T12.2-AC-02** — partial: not verified live. The simulation of a later plan run switches to the existing branch and commits the two files on top. The second half, every task that had its commit keeps its number and its text, rests on `plan-run`'s rule and will not be exercised by the live check, which closes no task; the depth of the workspace limits it, see Open Issues.
- **T12.2-AC-03** — partial: the pin stands once, in the `skills:` entry, and the lock file holds it; the script fetches the CLI at the commit of that entry, and in the probe that CLI has the blob ID of the pin. `.github/skills` of the repository holds `factory-implement` and `factory-plan` only. Live: run 48575297489 installed the skill at the pin in its activation job; its CLI step failed, so no CLI of a run was seen.
- **T12.2-AC-04** — partial: `plan-run` shows no draft and asks no question by its own rules, the stage skill has no wait, and the lock file starts Copilot CLI with `--no-ask-user`. Not seen in a session.
- **T12.2-AC-05** — partial: in the probe the commit holds `plan.md` and the creation log although the stage skill was modified and `plan-run` untracked; gh-aw builds the patch of a hand-over from commits. Not seen on GitHub.
- **XC-07** (contribution) — the safe outputs of `factory-plan` are unchanged, and the stage skill repeats the rule: never merge, approve or push to the default branch.
- **XC-08** (contribution) — the workflow, the script on the host and the stage skill come from the default branch; the stage skill is loaded before the switch and no skill after it. `plan-run` comes from the commit the lock file of the default branch names, is untracked and stays the same through the switch. Not seen in a run.

### Open Issues

- The live checks of instruction 5 are open: the retry on the throwaway issue 28 after the first run failed before the agent, the feature issue with at least four tasks, the changed issue text, and the six points to record for the kit (→ Task 12.2, after the push of the fix)
- `plan-run` finds finished tasks with `git log --format=%s`, and the workspace holds the work branch at depth 1; on a first plan run the log shows a commit of the default branch, whose subjects in this repository start with `task-`. What the log prints in a run is the sixth point of the live checks; the fix is the kit's (→ Task 12.2 for the record, Task 13 for the pin that has it)
- The pin names a commit of the kit's branch `unattended-skills`, which is not merged; it has to move before that branch is deleted or merged as a squash (→ Task 13, which moves the pin)
- The instructions of Task 13 still name the interactive skills and wait for the kit's skill for a task run (→ Task 13)

### Context for Next Task

The interface:

- The pin of the kit is the commit in the `skills:` entry of `.github/workflows/factory-plan.md`. To move it: change the commit, run `./.github/factory/compile.sh`, commit the source with its lock file.
- `.github/factory/casefile-cli.sh <bin-dir> <workflow-source>` reads the commit of the `skills:` entries `- lutzleonhardt/casefile/<path>@<commit>` of that source. Exit 2 for a wrong call, 1 when the entries do not name one full commit.
- The prompt of `factory-plan` names: repository, issue, work branch, work root, kind of plan run, pull request, link to the issue, link to the run, and the spec between `<issue>` and `</issue>`.
- The commit of a plan run has the subject `plan: add the plan of issue <n>` or `plan: change the plan of issue <n>` and holds `docs/work/fq-<n>/plan.md` and `docs/work/fq-<n>/task-log/docs-plan-creation.md`.

For the live checks:

- `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular new plan` for the throwaway issue; for the feature issue create it by hand and pass its number.
- Evidence in the artifacts of a run (`gh aw audit <run-id> --repo <owner/repo> -o <directory>`): `skill_inventory.json` and `pre-agent-audit.txt` for the installed skills, the log of the step `Install the casefile CLI` for the commit, `agent-session.jsonl` for `skill.invoked`, the output of `casefile root -v` and of `git log --format=%s`.
- If the skill install fails, the activation job reports it and the agent starts without `plan-run`; the stage skill then stops at its first step with a comment.
- Issue 28 is the throwaway issue of the first run and carries `factory-status:blocked`; `live-check.sh … 28 plan` is the retry.

For Task 13:

- A task run gets the kit the same way: a `skills:` entry at the pin in `factory-implement.md` and the same script with that source as its second argument. All entries of the kit in one source have to name one commit.
- A task run loads its skills after the switch unless its stage skill says otherwise; the rule of this task is to load every skill first.

Gotchas:

- The plan of a throwaway issue has no fixed number of tasks any more; use `fixture.sh` for a check of the chain.
- `gh` rewrites the front matter of an installed skill; only the body equals the kit's file. gh-aw rewrites it once more in the agent job, as one line of JSON, so a script in a run cannot rely on its lines.
- A probe on a workstation sees the skill as `gh` writes it, not as a run has it in its workspace.
- `compile.sh` tries to reach `api.github.com`; inside the session sandbox that is denied and the compile still succeeds.
- A run that fails before the agent costs no AI credits and ends as `factory-status:blocked` about five minutes after its label.
- State of the fork: `master` at `0ab165c` before the fix. Issue 28 is open and blocked, without a pull request and without a work branch.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                          |  2 +-
 .github/factory/casefile-cli.sh                    | 42 ++++++-------
 .github/workflows/factory-plan.lock.yml            |  4 +-
 .github/workflows/factory-plan.md                  |  8 +--
 docs/work/master/plan.md                           |  4 +-
 .../task-log/task-12.2-plan-run-real-planner.md    | 69 ++++++++++++++++++----
 6 files changed, 86 insertions(+), 43 deletions(-)
```

`git status --short -- .github docs handoff.md`:

```
 M .github/factory/README.md
 M .github/factory/casefile-cli.sh
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/work/master/plan.md
 M docs/work/master/task-log/task-12.2-plan-run-real-planner.md
```

HEAD is `0ab165c`, the first commit of this task, level with `origin/master`. Changed are the files of the fix after the first live run and this log. The line count of the log in the stat is the one before this section was replaced. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 94bdb59f-893e-4d54-ae18-eee0c8edd239 (2026-12-10) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/94bdb59f-893e-4d54-ae18-eee0c8edd239.jsonl
