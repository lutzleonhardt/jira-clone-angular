# Task 6 — Open a draft PR via the factory-implement skill

### Task

Replace the stub agent of `factory-implement` with the real procedure: the agent loads the skill `factory-implement`, changes code and a test on the branch `factory/fq-<issue>`, proves the change with the gate and requests a draft pull request; `label_finish` then sets `factory:awaiting-review`, and `factory:blocked` as before when no pull request exists.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. It was built in two stages. Stage A, the toolchain in the agent job with an interim prompt that only runs the gate, is committed as `6b13a76` and pushed; its live run on 2026-12-01 reported `status=GREEN` inside the agent sandbox, which is the first live goal of the plan. Stage B, everything else, is uncommitted and has not run on GitHub: no run has loaded the skill, opened a pull request or set `factory:awaiting-review` yet. The live checks for `T6-AC-01` to `T6-AC-07` need this state on `origin/master` and are pending. One change made after the stage A run is unverified as well: the toolchain steps moved to `pre-agent-steps` so that the sandbox uses the Node of `.nvmrc`. Independent review has not been performed.

This log lands with the second commit of the task. The first commit carries none, because the user approved it as an intermediate commit for the live run.

### Runtime model

```mermaid
flowchart TD
  L["Label factory:implement added to issue N"] --> PRE["Concurrency group, payload filter, role check,<br/>activation and label_start: unchanged from Task 5"]
  PRE -- "started=true" --> TC["agent job, read only<br/>before the agent, outside the sandbox:<br/>Node from .nvmrc, npm ci --ignore-scripts"]
  TC --> AG["Agent in the sandbox<br/>loads the skill factory-implement,<br/>branch factory/fq-N, change and test"]
  AG --> GT{"Verdict of gates.sh"}
  GT -- "GREEN" --> RP["Requests create_pull_request<br/>body: the five-part result"]
  GT -- "not GREEN, first time" --> FX["Fix, rerun the failing check,<br/>run the gate again"]
  FX --> GT
  GT -- "not GREEN, second time" --> RC["Requests add_comment<br/>report of the stop"]
  RP --> DT["detection"]
  RC --> DT
  DT -- success --> SO["safe_outputs<br/>contents, issues and pull-requests: write<br/>pushes factory/fq-N and opens the draft pull request,<br/>or posts the comment"]
  DT -- "no success" --> LF
  SO --> LF{"label_finish, issues: write, always()<br/>created_pr_number set?"}
  LF -- yes --> AR["factory:awaiting-review"]
  LF -- no --> BL["factory:blocked<br/>and a comment with the run link"]
  AR --> C["conclusion<br/>end comment of gh-aw"]
  BL --> C
```

The job chain and its conditions are read from the compiled workflow. What the agent does between the start of the sandbox and its request is an instruction of the skill and of the prompt, not something a job enforces: nothing checks that the gate ran or that the verdict in the pull request body is the real one. Observed live is only the part up to the gate, with the interim prompt of stage A. The lifecycle of the labels as a maintainer sees it is in `.github/factory/labels.md`.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — `skills:` for the procedure, `pre-agent-steps` that set up Node from `.nvmrc` and run `npm ci --ignore-scripts`, `safe-outputs.create-pull-request`, the second end state in `label_finish`, and the real prompt in place of the stub; the stage A state of this file is in `6b13a76`
- `.github/workflows/factory-implement.lock.yml` (modified, generated) — recompiled: 2583 lines, eight jobs, 140 steps
- `.github/skills/factory-implement/SKILL.md` (new) — the procedure of a run without anything of the platform: smallest change, a test, the gate with the limit of two verdicts that are not `GREEN`, the rules, the five-part result and the report after a stop
- `.github/factory/README.md` (new) — how to start a run and how it ends, the labels with a pointer to `labels.md`, the retry, `gh repo set-default`, the parts of the factory, and how to recompile
- `.github/factory/labels.md` (modified) — `factory:awaiting-review` is now set by a run: the table row, a new edge in the diagram, and a paragraph that no run removes the label
- `docs/improvements.md` (modified) — four promoted items
- `docs/work/master/task-log/task-6-draft-pr-skill.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 6 block; additionally the four lines that define `XC-01` to `XC-04`
- `docs/work/master/task-log/task-5-run-state-labels.md` and `task-4-workflow-shell.md` — read in full; `task-2-gate-script.md` — Open Issues and Context for Next Task; the other logs — only the lines matching the task's terms
- `.github/factory/gates.sh`, `gates.conf`, `gates.md`, `compile.sh`, `bootstrap.sh`, `live-check.sh`, `labels.md`, `.github/aw/actions-lock.json`, `.nvmrc`, `.npmrc`, `package.json` (scripts and Angular version), `docs/improvements.md`
- For the seed issues: `src/app/project/components/issues/issue-comment/issue-comment.component.ts` and `.html`, `src/app/interface/comment.ts` and `comment.spec.ts`, `src/app/project/utils/issue.ts`, `src/app/project/state/project/project.service.ts` (`updateIssueComment`), and five more components and three specs that were looked at and not chosen
- External, fetched on 2026-12-01 from the tag `v1.2.2` of `github/gh-aw`: `docs/src/content/docs/reference/safe-outputs-pull-requests.md` (pull request creation, branch naming, how it works, code-push failures, protected files); of `safe-outputs.md` the output dependencies and the table of output names; of `frontmatter.md` the sections on custom steps, checkout, skills and runtimes; of `steps-jobs.md` the step hooks, built-in jobs and job outputs; `sandbox.md`, searched for `PATH` and the tool cache; `actions/setup/md/temp_folder_prompt.md`; `actions/setup/sh/install_copilot_cli.sh`, searched for Node and `GITHUB_PATH`. `network.md` and the schema were downloaded and not read
- The artifacts of run 46638821481, downloaded by the user with `gh aw audit` into the session's scratch directory: the log of the agent job, `agent-session.jsonl`, `sandbox/firewall/logs/access.log`
- Through the public GitHub API, without a login: the comments of issue 8, the jobs and steps of run 46638821481, the open issues of the fork

### Key Decisions

- **Two stages, with an intermediate commit on `master` (user chose it).** The plan wants the gate `GREEN` inside the sandbox before the skill is written, and a label-triggered workflow runs only from the default branch. Stage A is therefore a commit of its own, `6b13a76`: the toolchain steps and a prompt that runs the gate once and posts the verdict line. Rejected: everything in one pass, where a gate that does not run in the sandbox would have shown only after the skill work.
- **The agent runs the gate itself; nothing enforces it (user decided, after asking whether that is deterministic).** The gate script is deterministic, its use is not: whether the agent runs it, stops on red and copies the verdict line truthfully depends on the model. What catches a miss is the human review of a draft and a comparison with the run log. Two alternatives were named and not built: the gate as a fixed step after the agent, which would run code the agent wrote outside the firewall sandbox, and the gate as a required check on the pull request, which the plan names as a re-plan and which needs a trigger token. The second is promoted to the improvements register.
- **The skill is text for the agent and is not compiled (user asked why a second file needs compiling).** The compiler turns the frontmatter into jobs. The lock file contains neither the prompt nor the skill: for the prompt it records a hash of the body, for the skill only its path, and the activation job copies the skill folder at run time. A change of `SKILL.md` therefore does not change the lock file.
- **Prompt and skill are split along the platform.** The skill holds the procedure and names no branch, no tool of gh-aw and no label; the prompt holds the branch name, the temporary directory, and which of the two requests ends the run. The plan wants skill and gate to carry over to another platform unchanged.
- **Node and `npm ci` have nothing to do with the skill (user asked).** They exist for the gate: lint, tests and build need Node and `node_modules`, and a fresh checkout on a runner has neither.
- **Node comes from a step of its own with `node-version-file: .nvmrc`, not from `runtimes.node`.** `runtimes.node.version: "20"` was announced in the briefing and compiled first. Four variants compiled side by side showed what else that key does: it switches the Node setup of the detection job from 24 to 20 and opens the firewall of the detection job from no host to the 24 hosts of the node ecosystem. The own step leaves the detection job byte for byte as it was, reuses the pin of `actions/setup-node` the compiler already had, and keeps the version in `.nvmrc` alone.
- **The toolchain steps are `pre-agent-steps`, not `steps` (user chose it from three options).** In the stage A run the steps stood under `steps`. `Set up Node` installed 20.20.2 and `npm ci` ran with it, but the shell of the agent reported `v24.22.3`. The cause is in the job log: gh-aw's installer of the Copilot CLI runs later and adds `/usr/local/bin` to the path, in front of what was set up before, and the runner image has its own Node there; the sandbox takes over the path of the job. Under `pre-agent-steps` the two steps run after the installer. Rejected: leaving it, which keeps install and gate on different Node versions and the verdict of the factory on another version than a local run; and Node 24 everywhere, which departs from `.nvmrc`. Not verified: that the path order is then as intended, and that gh-aw's harness runs on Node 20. If a run fails at the start of the agent, this change is the first suspect and `steps` is the way back.
- **`safe_outputs` and `conclusion` now hold `contents: write` and `pull-requests: write`.** The compiler gives both jobs the permissions of the pull request output. A variant with `jobs.conclusion.permissions` compiled without a message and with the same permissions, so the key is ignored for that job. Accepted: the agent job stays read only, `conclusion` got no new step, and that no run pushes to the default branch rests on the handler of gh-aw, whose documentation says that it rejects the default branch as a target, and on `allowed-branches`.
- **The recompile needed no `--approve`.** The manifest of the lock file gained the name of the secret `GH_AW_CI_TRIGGER_TOKEN`. It is referenced by the generated workflow and not set in the repository.
- **The skill is loaded through the frontmatter key `skills:`.** The prompt tells the agent to load it before anything else and, when it is not available, to report that with a comment and end the run instead of working from memory. A run without the skill then ends visibly, which is the evidence `T6-AC-06` asks for.
- **A rule beyond the plan: the gate must not be made to pass by weakening a check.** No deleted or skipped test, no disabled lint rule, no raised build budget; an existing test changes only when the issue changes the behavior it describes, and then appears under "Own decisions". The plan forbids editing the gate script and its configuration only, which would leave these ways to a green verdict open. Offered to the user for removal in the result report.
- **Shape of the result.** The verdict line stands in a fenced code block, so that Markdown cannot alter it. A missing test is reported under "Deliberately left out". The report after a stop has a format of its own with both verdict lines.
- **Recommendations of Task 2 taken over into the skill.** The gate log goes to a file outside the repository and its last line is read; after a verdict that is not `GREEN` the failing check is rerun alone until it passes; only runs of the gate count toward the limit of two.
- **`label_finish` sets only the label after a pull request and posts no comment.** The pull request references the issue, and gh-aw's end comment follows. Whether a pull request exists is read from `needs.safe_outputs.outputs.created_pr_number` through `env`, as Task 5 prepared.
- **The README names no gh-aw version and repeats no label table.** The version stands in `compile.sh` alone (Task 4), and what the labels mean stands in `labels.md` (Task 5). The README points to both.
- **Open points of the earlier tasks, closed as accepted limits.** The `workflow_dispatch` path stays unserved; `label_start` fails there. `factory:implement` stays on an issue that awaits review after an ignored event; `labels.md` says so. The policy for protected files stays at its default, which opens the pull request and adds a review that requests changes.
- **`network.allowed` is unchanged.** In the stage A run the agent container made no outbound request. That is one run of the gate without a code change; the narrowing is promoted with this observation.
- **Seed issues (user approved both texts and created them).** Issue 9, "Comment shortcut "M" only works with Shift held": a real bug in `issue-comment.component.ts`, where `keyEvent` compares `event.key` with `'M'`; it leaves open how to compare and whether the shortcut should fire while the user types in another field. Issue 10, "New comments have no userId": the constructor of `JComment` shall set `userId` as an own property, while `comment.spec.ts` asserts exactly five own properties and must stay unchanged. Issue 10 lies in `src/app/interface/`; the plan fixes the place for the bug issue only.
- **The interim prompt put the verdict line first in the comment.** `live-check.sh` prints the first line of each new comment, so the report showed the verdict without a change of the script. The interim prompt is replaced by the real one.
- **No committed test for the step of `label_finish`,** as decided in Task 5. It was run from the lock file against a stand-in for `gh`, recorded under Test Evidence.
- **The task stayed one task.** Seven files with this log; the briefing named five and the register as a possible sixth.

### Review Focus

- **Behavior claims:**
  - A run that ends with a pull request leaves the issue with `factory:awaiting-review`; every other run leaves it with `factory:blocked` and a comment that links the run. Shown from the compiled workflow and against a stand-in, not on GitHub.
  - The only job that can push or open a pull request is `safe_outputs`, and its handler is limited to one draft pull request per run from a branch `factory/fq-*` to `master`, without an issue as a fallback. Read from the compiled handler configuration.
  - On an unmodified checkout the gate reports `GREEN` inside the agent sandbox. Observed in run 46638821481, on Node 24.22.3 and with the steps under `steps`.
- **Plan deviations:**
  - "Add steps that run before the agent: Node as named in `.nvmrc`" → the steps are `pre-agent-steps` → under `steps` the sandbox used the Node of the runner image, not that of `.nvmrc`.
  - "First live goal: the gate reports GREEN inside the agent sandbox" → met on Node 24.22.3 → the cause was found only after that run; the goal is not yet shown with the Node of `.nvmrc`.
  - Skill rules as listed in instruction 2 → one more rule against weakening a check → the listed rules leave that way to a green verdict open.
  - "After a stop report through the comment safe output" → additionally a comment and the end of the run when the skill is not available.
  - README: "the pinned gh-aw version" → the README points to `compile.sh` instead of naming the version → one place for the pin.
  - README: "what the four labels mean" → the README names their roles in two sentences and points to `labels.md` → one place for the meaning.
  - Seed issue 2 is placed in `src/app/interface/` → the plan names a place for the bug issue only.
  - Not in the plan: the paragraph in `labels.md` that no run removes `factory:awaiting-review`.
  - Not in the plan: the task landed as two commits, the first without this log → the live run of stage A needed the commit on `origin/master`.
  - Key Locations: `.github/factory/labels.md` and `docs/improvements.md` are not named in the block; `.npmrc` and `gates.sh` were used and not changed, as the block says.
- **Assumptions / choices:**
  - `created_pr_number` is empty whenever no pull request was created, and set whenever one was. Taken from the name and the documentation; no run has shown either case. A pull request that exists while the output is empty would leave the issue blocked with an open pull request.
  - The Copilot CLI finds the skill where the activation job installs it, and "load the skill" is an instruction the agent can follow. The plan names this as unconfirmed.
  - The agent supplies the branch name; the handler accepts it only when it matches `factory/fq-*`. That a branch for another issue number would also match is not prevented.
  - Commits made in a checkout of depth 1 reach the handler as a bundle; taken from the documentation.
  - The stand-in for `gh` encodes the expected behavior of the script, not that of GitHub.
- **Scope notes:**
  - `labels.md` and `docs/improvements.md` changed outside the Key Locations.
  - State outside the repository changed: issue 8 was created by the live check and ended with `factory:blocked`; the issues 9 and 10 are open and unlabeled; one run of the workflow was started; `origin/master` is at `6b13a76`.
  - Between `6b13a76` and the next push, `origin/master` runs the interim prompt: a label on any issue starts a toolchain check, not work on the issue.
  - The detection job is unchanged by this task; the two write permissions on `conclusion` are new.
- **Read next:**
  - `.github/skills/factory-implement/SKILL.md` — it is the whole behavior of the agent and nothing enforces it; check the stop rule and the rule against weakening a check for loopholes.
  - `.github/workflows/factory-implement.md`, the prompt and `safe-outputs.create-pull-request` — whether prompt and handler agree on the branch and on what ends a run.
  - `.github/workflows/factory-implement.lock.yml`, the job `label_finish` and the permissions of `safe_outputs` and `conclusion` — the end state of every issue and the only write access to code are decided there.

### Test Evidence

Checks on the final code, 2026-12-01:

- `./.github/factory/compile.sh` with access to `api.github.com` → for compile and for validate each `✓ .github/workflows/factory-implement.md` and `✓ Compiled 1 workflow: 1 succeeded, 0 warnings`, plus the info tip about `permissions.copilot-requests`. The SHA-256 of the lock file starts with `87cbcbe9b33e7bc1`; `.github/aw/actions-lock.json` (`5b1413c22f5042b9`) and `.gitattributes` (`a8301f0868de1d8d`) are unchanged since Task 5.
- The lock file, parsed with one-time scripts (PyYAML and regular expressions):
  - Write permissions: `issues` in `activation`, `label_start` and `label_finish`; `contents`, `issues` and `pull-requests` in `safe_outputs` and `conclusion`; none in `pre_activation`, `agent` and `detection`. Top level `permissions: {}`.
  - `agent`: `Install GitHub Copilot CLI` at index 11, `Set up Node` at 17 with `node-version-file: .nvmrc` and `package-manager-cache: false`, `Install dependencies` at 18 with `npm ci --ignore-scripts`, `Start MCP Gateway` at 23, `Execute GitHub Copilot CLI` at 28 with `timeout-minutes: 20`; `Restore inline skills from activation artifact` is present. 53 allowed hosts, as before.
  - `activation`: the steps `Install frontmatter skill: .github/skills/factory-implement`, `Collect skill install failures` and `Inventory installed skills`; `Compute current body text` is back.
  - `detection`: `Setup Node.js` with `node-version: '24'` and no allowed host, as before the task.
  - `safe_outputs`: outputs `created_pr_number` and `created_pr_url`; handler `create_pull_request` with `allowed_branches: ["factory/fq-*"]`, `base_branch: master`, `draft: true`, `fallback_as_issue: false`, `max: 1`, `preserve_branch_name: true`, `recreate_ref: true`, `protected_files_policy: request-review` and 41 protected files; handler `add_comment` with `max: 1`.
  - `label_finish`: `needs: [agent, detection, label_start, safe_outputs]`, `if: always() && needs.label_start.result == 'success'`, `PR_NUMBER: ${{ needs.safe_outputs.outputs.created_pr_number }}` in `env`, the steps `Configure GH_HOST for enterprise compatibility` and `Set the end state`.
  - Label commands in `label_start` (`factory:blocked`, `factory:in-progress`) and `label_finish` (`factory:in-progress`, `factory:implement`, `factory:awaiting-review`, `factory:blocked`) only.
  - 76 `uses:` lines, six distinct actions, each pinned to a 40-digit commit SHA. Secrets in the manifest: the six of Task 5 and `GH_AW_CI_TRIGGER_TOKEN`. Skills in the manifest: `.github/skills/factory-implement`.
- The step `Set the end state`, taken from the final lock file and run with `bash -e` against a stand-in for `gh` that records its arguments → 6 of 6 cases as expected:
  - `STARTED=true`, `PR_NUMBER=12` → one `issue edit … --remove-label factory:in-progress --remove-label factory:implement --add-label factory:awaiting-review`, no comment, exit 0.
  - `STARTED=true`, `PR_NUMBER` empty → the same edit with `factory:blocked`, then the comment that ends with `Run log: <url>`, exit 0.
  - `STARTED=false` with a pull request number, and `STARTED` empty → no call, exit 0.
  - A failing edit, with and without a pull request number → exit 1, no comment.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed.
- `casefile check` → `no checks in docs/checks`, exit 0.
- The gate on this machine, in the form the interim prompt used (`.github/factory/gates.sh > <file> 2>&1; echo "exit=$?"`), Node 20.20.2 → `exit=0`, `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`, 21 seconds, 483 lines. The application code has not changed since.

Live run of stage A on the fork, started by the user on 2026-12-01 with `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular new`; it ran the workflow of commit `6b13a76`, with the toolchain steps under `steps`. Times are UTC.

- Issue 8, run 46638821481 (`https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/46638821481`). Label applied at 11:41:07; labels over time: 11:41:14 `factory:implement` · 11:42:04 none · 11:42:18 `factory:in-progress` · 11:47:35 `factory:blocked`. All eight jobs succeeded.
- Comment of the agent, 11:47:21: first line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none` in backticks, then "Toolchain check for issue #8", `gate exit code: 0`, `node: v24.22.3`. Before it the start comment (11:41:57), after it the comment of `label_finish` (11:47:33) and gh-aw's "completed successfully" (11:47:50).
- Jobs, from the public API: `agent` 11:42:18 to 11:45:38, 200 seconds; in it `Set up Node` 4 seconds, `Install dependencies` 58 seconds, `Execute GitHub Copilot CLI` 66 seconds. `detection` 87 seconds, `activation` 40 seconds, the other jobs 5 to 18 seconds.
- From the artifacts of the run (`gh aw audit`, started by the user):
  - The agent made one shell call, `.github/factory/gates.sh > /tmp/gh-aw/agent/gates.log 2>&1; echo "exit=$?"; tail -n 1 /tmp/gh-aw/agent/gates.log; node --version`, which ran from 11:44:52 to 11:45:18 and returned `exit=0`, the verdict line and `v24.22.3`; then `add_comment` and `noop`.
  - Job log: `Resolved .nvmrc as 20`, `Acquiring 20.20.2`, `node: v20.20.2`, `npm: 10.8.2`; `added 907 packages, and audited 909 packages in 58s`; later, in the step that installs the Copilot CLI, `Exporting /usr/local/bin to GITHUB_PATH`; at the start of the sandbox `Using host PATH for chroot`, `Node.js available via GH_AW_NODE_BIN: /usr/local/bin/node` and `[copilot-harness] starting: … nodeVersion=v24.22.3`.
  - Firewall log: 12 connections, all from the API proxy, to `api.github.com` and `api.githubcopilot.com`; none refused, none from the agent container.
  - Summary of the audit: model `claude-sonnet-5.5` through `auto`, 12.44 credits for the agent, 169 thousand tokens, detection on `claude-haiku-5.5` with two requests.
- The verdict `GREEN` also answers the open question of Task 2: the sandbox allows the process groups the gate uses; without them the verdict would be `MISCONFIGURED`.

Temporary probes, all outside the repository in the session's scratch directory:

- Before the briefing: the workflow source with `skills:`, `runtimes.node`, a `steps` entry, the pull request output and `PR_NUMBER` in `label_finish`, compiled with `gh aw compile <file> --strict` → `1 succeeded, 0 warnings`; outputs `created_pr_number` and `created_pr_url` on `safe_outputs`; compiled once more over a copy of the lock file of Task 5 → exit 0 without `--approve`.
- The same source with `jobs.conclusion.permissions: {actions: read, issues: write}` → compiles; `conclusion` keeps `contents: write` and `pull-requests: write`.
- Four variants of the stage A source: only the `npm ci` step → Node 24 in `agent` and `detection`, no host for detection; only `runtimes.node` → Node 20 in both, 24 hosts for detection; the own `setup-node` step → the Node of `.nvmrc` in `agent`, detection unchanged; neither → no Node setup in `agent`.
- The stage B source with the two steps under `pre-agent-steps` → compiles; the steps stand at index 17 and 18. This variant became the source.
- The skill text and the prompt text are in no compiled lock file: a search for a sentence of each found nothing.

The probes are gone from the repository: none was ever written into it.

Earlier runs that later edits have overtaken: the compiles of the stage A state (lock file hashes `d9badd7e88397622`, `6d24bd9e1eae1f7c` and `db6d3d4908ef1c4b`) and of the stage B state before the move to `pre-agent-steps` (`e090ce999b074112`); each printed `1 succeeded, 0 warnings`. A compile of the stage A state inside the sandbox, where two calls to `api.github.com` were refused, and one with that host allowed gave the same lock file.

Not tested: any run of the final workflow on GitHub. That covers the loading of the skill, the branch and the pull request, the body of the pull request, `factory:awaiting-review`, the stop after two verdicts that are not `GREEN`, a retry onto an existing branch, a pull request that touches protected files, the Node version in the sandbox after the move to `pre-agent-steps`, and gh-aw's harness on Node 20. Also not tested: the `workflow_dispatch` path, and how GitHub renders the diagrams in `labels.md` and in this log.

### Acceptance Coverage

- **T6-AC-01** — partial: not shown live. The compiled handler allows one draft pull request per run from `factory/fq-*` to `master`, keeps the branch name and has `auto-close-issue` at its default, which adds the reference to the issue; the prompt names the branch `factory/fq-<issue number>`. The live check on issue 9 is pending.
- **T6-AC-02** — partial: not shown live. The skill prescribes the five parts and the verbatim verdict line; nothing enforces them. Pending with issue 9.
- **T6-AC-03** — partial: not shown live. The skill demands a test that fails without the change, or a statement under "Deliberately left out". Pending with issue 9.
- **T6-AC-04** — partial: verified against a stand-in. With a pull request number the step replaces `factory:in-progress` by `factory:awaiting-review` in one command. Not shown live.
- **T6-AC-05** — partial: not shown live. The skill stops after the second verdict that is not `GREEN` and forbids a hand-over; without a pull request `label_finish` sets `factory:blocked`, which the stand-in shows. Pending with issue 10; the agent may see the contradiction of that issue before the gate has run twice.
- **T6-AC-06** — partial: not shown live. The compiled workflow installs the skill from `.github/skills/factory-implement` and restores it in the agent job; the prompt makes a run without the skill end with a comment. Pending with the first run.
- **T6-AC-07** — partial: verified from the compiled workflow. `draft: true` is a policy of the handler, no merge or review output is configured, and the agent job is read only. Two jobs hold `contents: write`; that the default branch is refused as a target is taken from the documentation of gh-aw. Not shown live.
- **T6-AC-08** — partial: checked by reading. `README.md` explains how to start a run, the retry and `gh repo set-default`; what each of the four labels means stands in `labels.md`, which the README links.
- **XC-01** (contribution) — `label_finish` removes `factory:in-progress` in both branches; the stand-in shows it. A failing label command leaves the label, as in Task 5.
- **XC-02** (contribution) — at most one draft pull request per run by the handler configuration; label writes still in `label_start` and `label_finish` only, now with all four factory labels. Write access to code exists in `safe_outputs` and `conclusion`.
- **XC-03** (contribution) — the skill has the verdict line copied verbatim into a code block. Nothing compares it with the run; the comparison is a manual step against the run log.
- **XC-04** (contribution) — both branches of `label_finish` exchange the state label in one `gh issue edit` command.

### Open Issues

- The live checks of the final workflow are pending: the bug issue 9 (expected: a draft pull request and `factory:awaiting-review`) and issue 10 (expected: no pull request and `factory:blocked`), each with `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue>` after the push (→ Task 6, second wrap-up)
- The Node version inside the sandbox after the move to `pre-agent-steps` is unverified, and so is gh-aw's harness on Node 20; the job log of the next run shows both in the line `[copilot-harness] starting: … nodeVersion=` (→ Task 6, second wrap-up)
- Whether the agent, given issue 10, stops after the second verdict or before the first; in the second case the wording of `T6-AC-05` is not shown and the issue text needs sharpening (→ Task 6, second wrap-up)
- The limits of the workflow (20 and 30 minutes, 100 turns, 300 credits) and the 300 seconds per check were chosen before any real run; tune them from the measured runs (→ Task 7)
- Promoted: enforce the gate outside the agent (→ improvements register)
- Promoted: narrow `network.allowed`, carried from Task 4 (→ improvements register)
- Promoted: clear `factory:awaiting-review` when its pull request is merged or closed (→ improvements register)
- Promoted: look at the Mermaid diagrams on GitHub once, carried from Task 2 (→ improvements register)

### Context for Next Task

- The procedure of a run is `.github/skills/factory-implement/SKILL.md`; the prompt in `.github/workflows/factory-implement.md` adds the branch, the temporary directory `/tmp/gh-aw/agent/` and the two ways a run ends. A change of the skill needs no recompile; a change of the workflow source does, with `./.github/factory/compile.sh`.
- A run ends with `create_pull_request` or with `add_comment`. `label_finish` decides by `needs.safe_outputs.outputs.created_pr_number` and knows nothing else about the run.
- The pull request body is the result of the skill: one sentence, `Issue: <link>`, the verdict line in a code block, `## Own decisions`, `## Deliberately left out`. gh-aw adds "Fixes #N" and a footer of its own.
- Protected files (`package.json`, lock files, `.github/`, top-level dot-folders, `README.md` and more, 41 entries) do not stop a pull request; the handler adds a review that requests changes.
- A retry of a blocked issue replaces the branch `factory/fq-<issue>` of the earlier run (`recreate-ref`). An issue with `factory:awaiting-review` takes no new run until the label is removed by hand.
- Order of the agent job: gh-aw's installer of the Copilot CLI puts `/usr/local/bin` in front of the path; anything that has to win over the runner's own tools must be set up after it, in `pre-agent-steps`. The sandbox runs the agent in the file system of the runner with the path of the job.
- The runner image has Node 24.22.3 at `/usr/local/bin/node` (2026-12-01). `runtimes.node` changes the detection job as well: its Node version and its firewall.
- The gate inside the sandbox took about 25 seconds and needed no network. `npm ci --ignore-scripts` took 58 seconds outside the sandbox and installed 907 packages.
- Measured with the interim prompt: 12.44 credits for the agent, about 1 for detection, six and a half minutes from the label to `factory:blocked`. A run that changes code will cost more; no such run exists yet.
- To see what a run did: `gh aw audit <run-id> --repo lutzleonhardt/jira-clone-angular -o <directory>` with the user's login. `workflow-logs/4_agent.txt` is the log of the agent job, `agent-session.jsonl` holds every tool call of the agent with its result, `sandbox/firewall/logs/access.log` the connections. The command also downloads four earlier runs as a baseline.
- The public API answers without a login for jobs and steps of a run and for issues and their comments; the logs of a job need a login.
- `live-check.sh` prints only the first line of each new comment, and it does not show pull requests. For the checks of this task, look at the pull request on GitHub or read `https://api.github.com/repos/lutzleonhardt/jira-clone-angular/pulls`.
- To try a variant of the workflow outside the repository, copy the source, `.github/aw/actions-lock.json`, `.nvmrc` and `.github/skills/` into a scratch directory and run `gh aw compile .github/workflows/factory-implement.md --strict` there.
- State of the fork on 2026-12-01: `origin/master` at `6b13a76` with the interim prompt; the issues 1 to 7 closed; issue 8 open with `factory:blocked`; the seed issues 9 and 10 open without a label. The token `COPILOT_GITHUB_TOKEN` expires on 2026-12-28.
- Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set.

### Git State

```
$ git diff --stat
 .github/factory/labels.md                    |   7 +-
 .github/workflows/factory-implement.lock.yml | 205 +++++++++++++++++++++++----
 .github/workflows/factory-implement.md       |  75 ++++++----
 docs/improvements.md                         |   4 +
 4 files changed, 240 insertions(+), 51 deletions(-)

$ git status --short -uall -- .github .gitattributes docs
 M .github/factory/labels.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/improvements.md
?? .github/factory/README.md
?? .github/skills/factory-implement/SKILL.md
?? docs/work/master/task-log/task-6-draft-pr-skill.md
```

HEAD is `6b13a76`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; the unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code 1df52708-a223-4082-a790-6d7a5a40f5b5 (2026-12-01) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/1df52708-a223-4082-a790-6d7a5a40f5b5.jsonl
