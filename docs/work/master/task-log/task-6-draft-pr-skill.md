# Task 6 — Open a draft PR via the factory-implement skill

### Task

Replace the stub agent of `factory-implement` with the real procedure: the agent loads the skill `factory-implement`, changes code and a test on the branch `factory/fq-<issue>`, proves the change with the gate and requests a draft pull request; `label_finish` then sets `factory:awaiting-review`, and `factory:blocked` as before when no pull request exists.

### Status

DONE

The implementation is complete and compiles with gh-aw v1.2.2 without warnings. It was built in two stages, each with live checks on GitHub on 2026-12-01. Stage A, the toolchain in the agent job with an interim prompt that only runs the gate, is commit `6b13a76`; its run reported `status=GREEN` inside the agent sandbox, which is the first live goal of the plan. Stage B, everything else, is commit `cb34279`; two runs of it worked on the seed issues. The run on issue 9 loaded the skill, opened the draft pull request 11 from `factory/fq-9` with the five-part body and left the issue with `factory:awaiting-review`. The run on issue 10 opened no pull request and left the issue with `factory:blocked`; the agent stopped before it ran the gate, so the stop after two verdicts that are not `GREEN` has not been observed. `T6-AC-01` to `T6-AC-04`, `T6-AC-06` and `T6-AC-07` are shown live, `T6-AC-05` in part. The move of the toolchain steps to `pre-agent-steps` is confirmed: the sandbox runs on Node 20.20.2. Independent review has not been performed. Both commits are pushed; pull request 11 is open as a draft and waits for the user's review.

The first commit carries no log, because the user approved it as an intermediate commit for the live run. The log came with the second commit, the live checks of the final workflow with a third.

### Runtime model

```mermaid
flowchart TD
  L["Label factory:implement added to issue N"] --> PRE["Concurrency group, payload filter, role check,<br/>activation and label_start: unchanged from Task 5"]
  PRE -- "started=true" --> TC["agent job, read only<br/>before the agent, outside the sandbox:<br/>Node from .nvmrc, npm ci --ignore-scripts"]
  TC --> AG["Agent in the sandbox<br/>loads the skill factory-implement,<br/>branch factory/fq-N, change and test"]
  AG --> GT{"Verdict of gates.sh"}
  AG -- "the issue cannot be done as written" --> RC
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

The job chain and its conditions are read from the compiled workflow. What the agent does between the start of the sandbox and its request is an instruction of the skill and of the prompt, not something a job enforces: nothing checks that the gate ran or that the verdict in the pull request body is the real one. The live checks of 2026-12-01 showed both end states: the path through a `GREEN` verdict to a pull request, and a stop before the gate with a comment. The loop after a verdict that is not `GREEN` was not observed. The lifecycle of the labels as a maintainer sees it is in `.github/factory/labels.md`.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — `skills:` for the procedure, `pre-agent-steps` that set up Node from `.nvmrc` and run `npm ci --ignore-scripts`, `safe-outputs.create-pull-request`, the second end state in `label_finish`, and the real prompt in place of the stub; the stage A state of this file is in `6b13a76`
- `.github/workflows/factory-implement.lock.yml` (modified, generated) — recompiled: 2583 lines, eight jobs, 140 steps
- `.github/skills/factory-implement/SKILL.md` (new) — the procedure of a run without anything of the platform: smallest change, a test, the gate with the limit of two verdicts that are not `GREEN`, the rules, the five-part result and the report after a stop
- `.github/factory/README.md` (new) — how to start a run and how it ends, the labels with a pointer to `labels.md`, the retry, `gh repo set-default`, the parts of the factory, and how to recompile
- `.github/factory/labels.md` (modified) — `factory:awaiting-review` is now set by a run: the table row, a new edge in the diagram, and a paragraph that no run removes the label
- `docs/improvements.md` (modified) — four promoted items in the first round; in the second a fifth, and a second observation added to the item on `network.allowed`
- `docs/work/master/task-log/task-6-draft-pr-skill.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 6 block; additionally the four lines that define `XC-01` to `XC-04`
- `docs/work/master/task-log/task-5-run-state-labels.md` and `task-4-workflow-shell.md` — read in full; `task-2-gate-script.md` — Open Issues and Context for Next Task; the other logs — only the lines matching the task's terms
- `.github/factory/gates.sh`, `gates.conf`, `gates.md`, `compile.sh`, `bootstrap.sh`, `live-check.sh`, `labels.md`, `.github/aw/actions-lock.json`, `.nvmrc`, `.npmrc`, `package.json` (scripts and Angular version), `docs/improvements.md`
- For the seed issues: `src/app/project/components/issues/issue-comment/issue-comment.component.ts` and `.html`, `src/app/interface/comment.ts` and `comment.spec.ts`, `src/app/project/utils/issue.ts`, `src/app/project/state/project/project.service.ts` (`updateIssueComment`), and five more components and three specs that were looked at and not chosen
- External, fetched on 2026-12-01 from the tag `v1.2.2` of `github/gh-aw`: `docs/src/content/docs/reference/safe-outputs-pull-requests.md` (pull request creation, branch naming, how it works, code-push failures, protected files); of `safe-outputs.md` the output dependencies and the table of output names; of `frontmatter.md` the sections on custom steps, checkout, skills and runtimes; of `steps-jobs.md` the step hooks, built-in jobs and job outputs; `sandbox.md`, searched for `PATH` and the tool cache; `actions/setup/md/temp_folder_prompt.md`; `actions/setup/sh/install_copilot_cli.sh`, searched for Node and `GITHUB_PATH`. `network.md` and the schema were downloaded and not read
- The artifacts of run 46638821481, downloaded by the user with `gh aw audit` into the session's scratch directory: the log of the agent job, `agent-session.jsonl`, `sandbox/firewall/logs/access.log`
- Through the public GitHub API, without a login: the comments of issue 8, the jobs and steps of run 46638821481, the open issues of the fork

- Second round. The artifacts of run 46650398297, downloaded by the user with `gh aw audit`: the log of the agent job, `agent-session.jsonl`, `skill_inventory.json`, the installed copy of `SKILL.md`, the logs of the steps that install and restore the skill, `sandbox/firewall/logs/access.log`
- Second round, through the public GitHub API, without a login: pull request 11 with its files, commits, reviews and diff; the jobs and steps of the runs 46650398297 and 46653018781; the issues 9 and 10 with their comments; the pull requests and branches of the fork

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

— session 2026-12-01

The lines below were added after the live checks of the final workflow, in the same session as the lines above.

- **`pre-agent-steps` is confirmed; this closes the "not verified" of the decision above.** In run 46650398297 the installer of the Copilot CLI exported `/usr/local/bin` before `Set up Node` ran, the sandbox reported `Node.js available via GH_AW_NODE_BIN: /opt/hostedtoolcache/node/20.20.2/x64/bin/node`, and gh-aw's harness started and ran with `nodeVersion=v20.20.2`.
- **`T6-AC-05` stays shown in part; no third seed issue (user agreed with the recommendation).** Given issue 10, the agent read the spec, saw that the issue contradicts its own constraint and stopped before it ran the gate. The end state is the expected one. Two verdicts that are not `GREEN` in one run need an agent that believes in a fix that then fails, and a seed issue cannot stage that reliably: without the constraint the agent may adapt the spec and reach `GREEN`, with it a careful agent stops at the latest after the first verdict, which the skill allows. A further attempt costs about 15 credits with an open outcome. The limit of two remains an instruction until a real issue reaches it.
- **gh-aw overwrites `SKILL.md` in the workspace of the agent; left as it is (user agreed with the recommendation).** `gh skill install … --from-local` rewrites the frontmatter of the skill: it adds `metadata.local-path` and moves `name`; the text is unchanged. The step `Restore inline skills from activation artifact` then copies that version over the tracked file. The working tree of the agent therefore shows `.github/skills/factory-implement/SKILL.md` as modified, and the skill inventory reports a `scope_collision` between the repository's copy and the installed one. The agent of run 46650398297 noticed the file, did not commit it and said so. An agent that commits everything would carry the file into the pull request, where the policy for protected files adds a review that requests changes. Not built: dropping the `skills:` key, because whether the Copilot CLI finds the skill in the repository on its own needs a run of its own. Promoted.
- **The change in pull request 11 is wider than the one-line fix; recorded, not judged here.** Besides accepting `m`, the agent made the shortcut ignore Ctrl, Meta and Alt and key presses that come from an input, a textarea, a select or an editable element, covered both with tests and listed the choice under "Own decisions"; "Deliberately left out" says `none`. The issue text left that question open on purpose. Whether this is still the smallest change is the reviewer's call and material for Task 7.
- **Pull request 11 stays open as a draft.** Reviewing and merging it is the user's step; this task merged nothing.
- **What gh-aw adds to a run, observed.** To the pull request body a line "Fixes #9" and a footer with the model and the credits; to the issue a comment "Pull request created: #11". The commit of the pull request is made by `github-actions[bot]` and signed; it keeps the message of the agent, a `Co-authored-by` line for Copilot included.
- **The limits of the workflow stay as they are.** Measured: 41 to 73 seconds for the agent step against a limit of 20 minutes, 12 to 17 credits against 300. Three runs on small issues are too few to lower a limit without risking a false timeout on a larger one.

### Review Focus

- **Behavior claims:**
  - A label on an issue that can be implemented ends with one draft pull request from `factory/fq-<issue>` to `master` and with `factory:awaiting-review` on the issue. Observed on issue 9.
  - A run without a pull request ends with `factory:blocked`, a comment of the agent that says why, and a comment that links the run. Observed on issue 10.
  - The only job that can push or open a pull request is `safe_outputs`, and its handler is limited to one draft pull request per run from a branch `factory/fq-*` to `master`, without an issue as a fallback. Read from the compiled handler configuration; the two runs wrote nothing beyond that, labels and comments.
- **Plan deviations:**
  - "Add steps that run before the agent: Node as named in `.nvmrc`" → the steps are `pre-agent-steps` → under `steps` the sandbox used the Node of the runner image, not that of `.nvmrc`.
  - "First live goal: the gate reports GREEN inside the agent sandbox" → first met on Node 24.22.3, in the stage A run → the cause was found only after that run; the runs of the final workflow show the gate `GREEN` on Node 20.20.2, on a checkout with the agent's change.
  - `T6-AC-05` "the agent stops after the second non-GREEN verdict" → the agent stopped before the first run of the gate → the seed issue shows its contradiction on reading; accepted by the user.
  - Skill rules as listed in instruction 2 → one more rule against weakening a check → the listed rules leave that way to a green verdict open.
  - "After a stop report through the comment safe output" → additionally a comment and the end of the run when the skill is not available.
  - README: "the pinned gh-aw version" → the README points to `compile.sh` instead of naming the version → one place for the pin.
  - README: "what the four labels mean" → the README names their roles in two sentences and points to `labels.md` → one place for the meaning.
  - Seed issue 2 is placed in `src/app/interface/` → the plan names a place for the bug issue only.
  - Not in the plan: the paragraph in `labels.md` that no run removes `factory:awaiting-review`.
  - Not in the plan: the task landed as three commits, the first without this log → each live check needed its state on `origin/master`.
  - Key Locations: `.github/factory/labels.md` and `docs/improvements.md` are not named in the block; `.npmrc` and `gates.sh` were used and not changed, as the block says.
- **Assumptions / choices:**
  - `created_pr_number` was set after a created pull request and empty after a run without one; one observation each. A pull request that exists while the output is empty has not occurred.
  - That the skill was loaded and that no gate ran on issue 10 is taken from the comment of the agent; the artifacts of that run were not downloaded.
  - The verdict line in the body of pull request 11 equals the output of the gate in that run. Shown for one run, by reading the session log; nothing compares the two automatically.
  - The agent supplies the branch name; the handler accepts it only when it matches `factory/fq-*`. That a branch for another issue number would also match is not prevented.
  - A retry onto an existing branch, a pull request that touches protected files and a run without the skill have not occurred.
  - The stand-in for `gh` encodes the expected behavior of the script, not that of GitHub.
- **Scope notes:**
  - `labels.md` and `docs/improvements.md` changed outside the Key Locations.
  - State outside the repository changed: issue 8 was created by the live check of stage A and carries `factory:blocked`; issue 9 carries `factory:awaiting-review`, issue 10 `factory:blocked`; pull request 11 is open as a draft on the new branch `factory/fq-9`; three runs of the workflow were started.
  - In every run the working tree of the agent contains one modified tracked file, `.github/skills/factory-implement/SKILL.md`, which gh-aw writes.
  - The detection job is unchanged by this task; the two write permissions on `conclusion` are new.
- **Read next:**
  - `.github/skills/factory-implement/SKILL.md` — it is the whole behavior of the agent and nothing enforces it; check the stop rule and the rule against weakening a check for loopholes.
  - Pull request 11 on GitHub — the first output of the factory: whether its body tells a reviewer where to look, and whether the guards it adds belong to the issue.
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

— session 2026-12-01

Live checks of the final workflow on the fork, started by the user on 2026-12-01 with `./.github/factory/live-check.sh lutzleonhardt/jira-clone-angular <issue>`; both ran the workflow of commit `cb34279`. Times are UTC. Run links: `https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/<run>`.

| Check | Issue | Run | Result | Labels of the issue over time |
|---|---|---|---|---|
| bug with an obvious fix | 9 | 46650398297 | success, pull request 11 | 12:51:56 `factory:implement` · 12:52:34 none · 12:52:53 `factory:in-progress` · 12:58:19 `factory:awaiting-review` |
| cannot be made green | 10 | 46653018781 | success, no pull request | 13:07:20 `factory:implement` · 13:07:59 none · 13:08:12 `factory:in-progress` · 13:13:17 `factory:blocked` |

- **Issue 9.** Label applied at 12:51:49. All eight jobs succeeded. Comments: 12:52:30 the start comment, 12:58:04 "Pull request created: #11", 12:59:02 gh-aw's "completed successfully"; no comment of `label_finish`.
  - Pull request 11, read through the public API: draft, open, head `factory/fq-9` and base `master`, both in the fork; title "Focus comment box on plain "m" key"; created at 12:58:03 by `github-actions[bot]`; one commit, `9681f39`, signed and verified; two files, `issue-comment.component.ts` (+9 −1) and the new `issue-comment.component.spec.ts` (+37); no review, no label. It is the only pull request of the fork.
  - Its body: the sentence "The comment shortcut now accepts `m` as well as `M`, so the comment box is focused without Shift."; `Issue:` with the link to issue 9; the verdict line `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none` in a code block; `## Own decisions` with one entry on the modifier keys and on key presses from input fields; `## Deliberately left out` with `none`; then, added by gh-aw, `Fixes #9` and a footer that names `auto (Claude Sonnet 5.5)`, about 18 credits for the agent and about 1 for detection.
  - Jobs: `agent` 12:52:56 to 12:56:08, 192 seconds; in it `Set up Node` 4 seconds, `Install dependencies` 43 seconds, `Execute GitHub Copilot CLI` 73 seconds. `detection` 85 seconds, `safe_outputs` 31 seconds, `conclusion` 43 seconds.
  - From the artifacts of the run (`gh aw audit`, started by the user), the session log of the agent: six tool calls. `skill` with `factory-implement` → "Skill "factory-implement" loaded successfully"; a shell call that creates the branch `factory/fq-9` and reads the component; one that reads an existing spec; one that writes the fix and the new spec and runs `.github/factory/gates.sh > /tmp/gh-aw/agent/gate.log 2>&1; tail -1 …`, 21 seconds, with the verdict line above as its output; `git add` of the component directory and `git commit`; `create_pull_request` with the branch `factory/fq-9` and the body above. The gate ran once. The verdict line of the body is the output of that call, character for character.
  - The last `git status --short` of the agent printed ` M .github/skills/factory-implement/SKILL.md`. The installed copy differs from the repository's file in the frontmatter only: `metadata.local-path` is added and `name` moved. `skill_inventory.json` lists the skill twice, with the scopes `repository` and `engine`, and a conflict `scope_collision`.
  - Job log: `Exporting /usr/local/bin to GITHUB_PATH` (line 618) before `Resolved .nvmrc as 20` (line 863); `node: v20.20.2`, `npm: 10.8.2`; `added 907 packages, and audited 909 packages in 42s`; `Node.js available via GH_AW_NODE_BIN: /opt/hostedtoolcache/node/20.20.2/x64/bin/node`; `[copilot-harness] starting: … nodeVersion=v20.20.2`.
  - Firewall log: 14 connections, all from the API proxy, to `api.github.com` and `api.githubcopilot.com`; none from the agent container.
  - Summary of the audit: 17.27 credits for the agent, six requests, 285 thousand tokens; `skill_activations: factory-implement: invoked`.
- **Issue 10.** Label applied at 13:07:14. All eight jobs succeeded. Comments: 13:07:50 the start comment; 13:13:00 the comment of the agent; 13:13:11 the comment of `label_finish` with the link to the run; 13:13:32 gh-aw's "completed successfully".
  - Comment of the agent, in the format of the skill for a stop: "Stopped without a change: the issue cannot be implemented as written, because it conflicts with its own constraint.", the link to the issue, a code block with `(gate not run)`, the explanation that `comment.spec.ts` asserts five own properties while the issue demands a sixth and forbids changing the spec, and the two ways out it sees. Its footer names about 15 credits for the agent and about 1 for detection.
  - After the run the issue carries `factory:blocked`; the fork has no branch `factory/fq-10` and no second pull request.
  - Jobs: `agent` 13:08:12 to 13:11:08, 176 seconds; in it `Install dependencies` 58 seconds and `Execute GitHub Copilot CLI` 41 seconds. `detection` 92 seconds.
  - The artifacts of this run were not downloaded. That the skill was loaded and that no gate ran is taken from the format and the wording of the comment.
- After both runs `master` of the fork is still at `cb34279`, the commit the user pushed.

Checks on the final code, after the live checks:

- The workflow, the skill and the lock file are those of commit `cb34279`: `git status` shows no change under `.github/`, and the SHA-256 of the lock file starts with `87cbcbe9b33e7bc1` as in the first block. The checks of the first block on the compiled workflow therefore still apply.
- `node --test .github/factory/gates.test.mjs` → 22 passed, 0 failed. `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probe of the second round: the diff of pull request 11, fetched through the public API and applied to the local checkout in two steps with `git apply`, then `./node_modules/.bin/vitest run` on the new spec. With the spec alone → `1 failed | 3 passed (4)`; the failing test is "focuses the comment box on lowercase m". With the spec and the fix → `4 passed (4)`. The diff was reverted with `git apply -R`; `git status` showed no change under `src/` afterwards. The probe is gone from the repository.

Not tested: the stop after two verdicts that are not `GREEN`, and any run in which the gate was red; a retry of a blocked issue onto an existing branch; a pull request that touches protected files; a run in which the skill is not available; the `workflow_dispatch` path; how GitHub renders the diagrams in `labels.md` and in this log. The merge of pull request 11, and what happens to the issue and its label after it, are outside this task.

### Acceptance Coverage

- **T6-AC-01** — partial: verified live. Run 46650398297 opened exactly one draft pull request, 11, from `factory/fq-9` to the fork's `master`; its body links issue 9 and carries "Fixes #9". No automated test.
- **T6-AC-02** — partial: verified live. The body of pull request 11 has the sentence, the issue link, the verdict line with `status=GREEN`, "Own decisions" with one entry and "Deliberately left out" with `none`; the verdict line equals the gate output in the session log of the run. Nothing enforces the format, and no automated test exists.
- **T6-AC-03** — partial: verified live and by a local probe. Pull request 11 adds `issue-comment.component.spec.ts` with four tests; without the fix one of them fails, with it all four pass. The case "the body says so when no test is possible" did not occur.
- **T6-AC-04** — partial: verified live. Issue 9 ended with `factory:awaiting-review` and without `factory:in-progress`. No automated test.
- **T6-AC-05** — partial: verified live for the end state. On issue 10 no pull request was opened and the issue ended with `factory:blocked`, with a comment of the agent that says why. The agent stopped before it ran the gate, so "after the second non-GREEN verdict" is not shown; accepted, see Key Decisions.
- **T6-AC-06** — partial: verified live for issue 9. The session log shows the call of the skill `factory-implement` as the first tool call and its loading, then the steps of the skill in order: branch, change with a test, gate, hand-over in the prescribed format. For issue 10 only the format of the comment speaks for it.
- **T6-AC-07** — partial: verified live and from the compiled workflow. Pull request 11 is a draft without a review and unmerged, and `master` of the fork is at the commit the user pushed. `draft: true` is a policy of the handler, and no merge or review output is configured.
- **T6-AC-08** — partial: checked by reading. `README.md` explains how to start a run, the retry and `gh repo set-default`; what each of the four labels means stands in `labels.md`, which the README links.
- **XC-01** (contribution) — after a run with a pull request and after one without, no issue kept `factory:in-progress`. A failing label command leaves the label, as in Task 5.
- **XC-02** (contribution) — the two runs wrote one draft pull request with its branch, factory labels, comments and a reaction; nothing was merged, approved or pushed to `master`. Write access to code exists in `safe_outputs` and `conclusion`.
- **XC-03** (contribution) — for run 46650398297 the verdict line of the pull request body is identical to the line the gate printed, compared by reading the session log. Nothing compares the two automatically.
- **XC-04** (contribution) — both branches of `label_finish` exchange the state label in one `gh issue edit` command; at the five seconds between two polls neither issue showed two state labels.

### Open Issues

- The stop after two verdicts that are not `GREEN` has not been observed in any run; the validation runs show it once an agent reaches it (→ Task 7)
- Pull request 11 is open as a draft; reviewing it, and recording what the reviewer changed, belongs to the validation (→ Task 7)
- The limits of the workflow (20 and 30 minutes, 100 turns, 300 credits) and the 300 seconds per check are unchanged; measured so far are 41 to 73 seconds for the agent step and 12 to 17 credits per run (→ Task 7)
- Promoted: gh-aw overwrites `SKILL.md` in the workspace of the agent (→ improvements register)
- Promoted: enforce the gate outside the agent (→ improvements register)
- Promoted: narrow `network.allowed`, carried from Task 4 (→ improvements register)
- Promoted: clear `factory:awaiting-review` when its pull request is merged or closed (→ improvements register)
- Promoted: look at the Mermaid diagrams on GitHub once, carried from Task 2 (→ improvements register)

Resolved since the first wrap-up: the live checks of the final workflow ran, and the Node version inside the sandbox is that of `.nvmrc`.

### Context for Next Task

- The procedure of a run is `.github/skills/factory-implement/SKILL.md`; the prompt in `.github/workflows/factory-implement.md` adds the branch, the temporary directory `/tmp/gh-aw/agent/` and the two ways a run ends. A change of the skill needs no recompile; a change of the workflow source does, with `./.github/factory/compile.sh`.
- A run ends with `create_pull_request` or with `add_comment`. `label_finish` decides by `needs.safe_outputs.outputs.created_pr_number` and knows nothing else about the run.
- What a run leaves on the issue. With a pull request: the start comment, gh-aw's "Pull request created: #N", gh-aw's end comment, and `factory:awaiting-review`. Without one: the start comment, the comment of the agent when it stopped by itself, the comment of `label_finish` with the run link, gh-aw's end comment, and `factory:blocked`.
- The pull request body is the result of the skill: one sentence, `Issue: <link>`, the verdict line in a code block, `## Own decisions`, `## Deliberately left out`. gh-aw adds "Fixes #N" and a footer with the model and the credits. The commit is made by `github-actions[bot]` and signed.
- The agent may stop before it runs the gate when the issue cannot be done as written; the skill allows it, and the comment then says `(gate not run)`.
- The agent did not stay with the smallest change on issue 9: it added guards the issue did not ask for and listed them under "Own decisions". Read that section first.
- In the working tree of the agent `.github/skills/factory-implement/SKILL.md` is always modified, because gh-aw copies its installed version over it. The prompt tells the agent to commit only the files of the change.
- Protected files (`package.json`, lock files, `.github/`, top-level dot-folders, `README.md` and more, 41 entries) do not stop a pull request; the handler adds a review that requests changes. Not yet seen in a run.
- A retry of a blocked issue replaces the branch `factory/fq-<issue>` of the earlier run (`recreate-ref`); not yet seen in a run. An issue with `factory:awaiting-review` takes no new run until the label is removed by hand.
- Order of the agent job: gh-aw's installer of the Copilot CLI puts `/usr/local/bin` in front of the path; anything that has to win over the runner's own tools must be set up after it, in `pre-agent-steps`. With that the sandbox runs on Node 20.20.2 from `.nvmrc`; the runner image has Node 24.22.3 at `/usr/local/bin/node` (2026-12-01). `runtimes.node` changes the detection job as well: its Node version and its firewall.
- Measured in three runs: six and a half minutes from the label to the end state; the agent job about three minutes, of which `npm ci` 42 to 58 seconds and the agent step 41 to 73 seconds; detection about a minute and a half; 12 to 17 credits for the agent and about 1 for detection. The gate inside the sandbox takes 21 to 25 seconds and needs no network.
- To see what a run did: `gh aw audit <run-id> --repo lutzleonhardt/jira-clone-angular -o <directory>` with the user's login. `workflow-logs/4_agent.txt` is the log of the agent job, with the line `[copilot-harness] starting: … nodeVersion=`; `agent-session.jsonl` holds every tool call of the agent with its result; `sandbox/firewall/logs/access.log` the connections. The command also downloads earlier runs as a baseline.
- The public API answers without a login for jobs and steps of a run, for issues with their comments and for pull requests with their files; with the header `Accept: application/vnd.github.v3.diff` a pull request comes as a diff that `git apply` takes. The logs of a job need a login.
- `live-check.sh` prints only the first line of each new comment, and it does not show pull requests.
- To try a variant of the workflow outside the repository, copy the source, `.github/aw/actions-lock.json`, `.nvmrc` and `.github/skills/` into a scratch directory and run `gh aw compile .github/workflows/factory-implement.md --strict` there.
- State of the fork on 2026-12-01: `origin/master` at `cb34279`, with the commit of this log to follow; the issues 1 to 7 closed; issue 8 open with `factory:blocked`; issue 9 open with `factory:awaiting-review`; issue 10 open with `factory:blocked`; pull request 11 open as a draft from `factory/fq-9`. The token `COPILOT_GITHUB_TOKEN` expires on 2026-12-28.
- Inside the sandbox `git status` additionally lists placeholder dotfiles and `.claude/`; they are not part of the change set. `casefile archive` writes outside the sandbox's writable paths and has to run without it.

### Git State

```
$ git diff --stat
 docs/improvements.md                               |   3 +-
 docs/work/master/task-log/task-6-draft-pr-skill.md | 157 ++++++++++++++-------
 2 files changed, 105 insertions(+), 55 deletions(-)

$ git status --short -uall -- .github .gitattributes docs
 M docs/improvements.md
 M docs/work/master/task-log/task-6-draft-pr-skill.md
```

HEAD is `cb34279`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; the unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code 1df52708-a223-4082-a790-6d7a5a40f5b5 (2026-12-01) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/1df52708-a223-4082-a790-6d7a5a40f5b5.jsonl
