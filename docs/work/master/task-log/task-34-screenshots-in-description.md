# Task 34 — Show screenshots of the change in the description

### Task

Have the closing run take one screenshot of the application for every visual check of the plan and show it in a part "Visual proof" of the description, and give the workflow `factory-implement` the browser and the upload of an image for it.

### Status

DONE

The instructions 2 to 5 of the block are done and in the working tree: the workflow source with its lock file, the stage skill `factory-close` and the documents. Instruction 1, the pin of the kit, needed nothing: Task 33.2 moved both workflows to `8d5f4c4`. Nothing is committed and nothing is pushed.

Instruction 6, the live check on the fork, has not run. It needs this commit on `origin/master` and the user's go-ahead, and its record with the rows of `results.md` is a second commit, as for the Tasks 27 to 33.2. Until then no run of `factory-implement` has installed the browser, no agent has followed the section "Screenshots" of the skill, no image has reached the branch `assets/factory`, and no description holds the part "Visual proof". Every acceptance criterion waits for that check.

The block was built without the rewrite its first line asks for; see Key Decisions. No independent review has been performed.

### Runtime model

A closing run on a plan that names a visual check, from this task on. New against the closing run of Task 20 are the browser setup with the step that takes it back, the section "Screenshots" of the skill, and the job `upload_assets`.

```mermaid
sequenceDiagram
  participant S as transition_start
  participant H as Steps of the agent job, on the host
  participant A as Agent in the sandbox, factory-close
  participant U as upload_assets
  participant O as detection, then safe_outputs
  participant E as transition_end
  S->>A: kind close, pr_number, task_commits, run_costs, in the prompt
  H->>H: gh-aw: Playwright CLI, Chromium, skills of the CLI, in every run
  H->>H: restores .gitignore and removes .claude/skills/playwright-cli
  H->>H: Node, npm ci, casefile CLI
  A->>A: git switch to the work branch, reads the plan and the task logs
  A->>A: reads the line Visual check of every task block
  alt no task has a visual check
    A->>A: no build, no browser, no part
  else at least one
    A->>A: build command, server command on 127.0.0.1, waits with python3
    loop per check, at most eight
      A->>A: goto the route, reaches the state as a user would, checks it
      A->>A: screenshot to /tmp/gh-aw/agent/visual-n.png
      A->>H: upload_asset with the path, answered with the address of the image
    end
    A->>A: closes the browser, stops the server
  end
  A->>O: update_pull_request, once, the body with the part Visual proof
  par without waiting for the detection
    U->>U: pushes the files to the orphan branch assets/factory
  and
    O->>O: detection, then the body is written to the pull request
  end
  E->>E: reads the pull request, as before: review or blocked
```

`upload_assets` runs only when the agent called `upload_asset`. `transition_end` does not wait for it and reads none of its results; its decision is the one of Task 19.1.

### Files Modified

- `.github/workflows/factory-implement.md` (modified) — `tools.playwright`; a first step under `pre-agent-steps`, "Restore the workspace after the browser setup"; `upload-asset` under `safe-outputs`, with the branch `assets/factory` and `max: 8`; in the section "Closing run" of the prompt its first sentence, the sentence on the skill and three new values, the build command, the server command and the address of the application; the comments on the browser, on the restore step, on Node and on `update-pull-request`
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled: three steps of the Playwright setup and the restore step in the job `agent`, the browser path, two prompt parts of gh-aw, two more hosts in the firewall of the agent and a list of these two for the detection, the tool `upload_asset(max:8)`, the artifact `safe-outputs-assets`, the job `upload_assets` with `contents: write`, which `conclusion` now needs, and the hashes of the metadata
- `.github/skills/factory-close/SKILL.md` (modified) — step 4 "Take the screenshots" and the new section "Screenshots"; the line `**Visual check**` as a source; the part "Visual proof" in the template of the body, with its rules; four rules that named the logs as the only source or a diagram as the only block; the description and the head of the skill
- `.github/factory/labels.md` (modified) — "The closing run": its second paragraph, the row "Visual proof" of the table, and four new paragraphs on the visual check, on how a state is reached, on where an image lives and on the browser in every run
- `.github/factory/README.md` (modified) — the new section "The screenshots"; one clause each in "A plan and its chain of task runs", twice in its paragraph on the review; two rows of "Parts"
- `docs/improvements.md` (modified) — the entry on screenshots is closed; three new entries; the entry of Task 33.2 on Node in a closing run got a note
- `docs/work/master/task-log/task-34-screenshots-in-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 34; the headings of the tasks; by search the lines of XC-20, XC-22, XC-23 and XC-24
- `docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md` in full, as the predecessor, and its first version at `170e84c` for the form of a log before its live check; `task-26-probe-screenshot-into-pull-request.md` in full; by search single lines of the logs of Tasks 20, 27, 27.5 and 27.6 and of `docs-fourth-slice-plan.md`, on screenshots
- `.github/skills/factory-close/SKILL.md`, `.github/workflows/factory-implement.md`, `.github/factory/labels.md` and `.github/factory/README.md` in full; of `.github/skills/factory-task/SKILL.md` the steps 1 to 3; `compile.sh`; `.gitignore`; of `docs/improvements.md` the entries on screenshots and its last three; `transition-run.mjs` by search, for the end of a closing run; the lock file by search, before and after the compile
- `git show 3e2bbcb:.github/workflows/factory-probe.md` — the front matter and the prompt of the probe of Task 26
- The kit, local clone `~/projects/skill-kit-agentic-workflow`, at `8d5f4c4`: of `unattended/plan-run/SKILL.md` the rule "Visual check"; of `unattended/task-run/SKILL.md` the rule on a line `Visual check` and the phase Commit
- gh-aw at the tag `v1.2.2`, through the API without a login: `.claude/skills/playwright-cli/SKILL.md`, `actions/setup/md/playwright_prompt.md` and `actions/setup/md/playwright_awf_prompt.md`
- On the fork, through the API without a login: `src/assets/data/project.json` at the head of `factory/fq-55`, whose local copy is stale, at the commit of its Task 5; the open pull requests, and for the issues 32, 35, 41, 55, 56 and 65 the plan, the subjects of the commits, the labels and the authors of the comments; the branches `master` and `assets/factory`

### Key Decisions

Decided by the user:

- **The block is built as it stands, as one task, and its deviations are recorded here.** Its first line says to rewrite it first when Task 26 ended with "changed", and Task 26 ended with "build it with a changed block". The briefing proposed the rewrite and a cut into 34.1 and 34.2. The user asked why anything had to be rewritten. One sentence of the block is wrong, "for a closing run" in instruction 3; the four other points of Task 26 are things the block does not mention. The flexibility clause of the plan covers both. Rejected: the rewrite, and the cut.
- **The pictures stay with the closing run,** as decided on 2026-12-14. The user's objection: a task run that looked at its own check would find a mismatch before its commit, while it can still repair it, and not when the pull request is finished. That holds, and it is a second mechanism: the image of a description has to show the head of the work branch, so the closing run takes it in any case. The check in a task run is an entry of the register, and a block for it is to be proposed after this task.
- **A run never makes a state.** The user asked what happens when a check cannot be shown because the data is missing: whether the run builds itself a playground or says that it cannot. It says so: the check is listed as not shown, with the reason. It may reach a state as a user would, by clicks and input.
- **Who brings the data of a check:** the plan run, as an open question. The user's view: after the planning the comment of the plan run names, as an open question with a proposal, that a visual check cannot be shown with the data of the repository, and the user answers in a comment. That is a rule of `plan-run` and the kit's; this task builds none of it. See Open Issues.
- **With the go-ahead on the briefing, its recommendations:**
  - The browser through `tools.playwright`, which every run of the workflow installs, and a step that takes back what its setup leaves in the workspace. Rejected: a line `.playwright-cli/` in the `.gitignore` of the application, which was never seen to keep the setup from changing the file and does nothing about the skill folder; an install step of the workflow's own with an `if:`, with which the compiler sets neither the browser path nor the prompt parts and which no run has tried; a workflow of its own for the closing run.
  - What a screenshot lacks is a sentence of fixed words in the part: what the application loads from another host, and the fonts. Rejected: the host of the avatars on the network list, which opens it to the agent as well and belongs to this application alone.
  - The images live on the branch `assets/factory`. Accepted: an image is public before the threat detection has judged its run, and the branch only grows.
  - At most eight screenshots per run, and at most ten browser commands per check.
  - The build command, the server command and the address of the application are values of the prompt. After the switch to the work branch the scripts of the default branch are not in the working tree, so the agent has to hold the commands before; as values of the workflow source they stand next to the Node setup, and the stage skill names no command of this application.
  - The live check on issue 55, whose Task 10 has a visual check since Task 33.2, in place of a newly planned issue.

Made while building:

- **A cap for the whole run: fifty browser commands.** Eight checks of ten commands each, with their screenshots and uploads, come close to the 100 turns of the workflow, and a run that hits that limit writes no description at all. The briefing did not name this cap.
- **The restore step has no condition and removes the skill folder in a closing run as well.** A closing run switches branches too, and the commands it needs stand in `factory-close`, which says to load no other skill. Whether the Copilot CLI would have offered the folder to the agent was not seen.
- **The restore step prints `git status --short`.** That the setup leaves exactly these two changes is what the log of Task 26 says of one run; the status in the job log shows what another version of the setup leaves.
- **Every check starts with `goto`,** which loads the application anew, so no check starts from what an earlier one entered. The skill says that an input is gone after a `goto` or a `reload`, because a state behind an input has to be reached by the links and buttons of the application.
- **One file per check,** `/tmp/gh-aw/agent/visual-<task>.png`: `upload_asset` refuses a second call with the same path.
- **The part stands behind "What was done",** the images first, in the order of the tasks, and the checks that are not shown as one list behind them. The paragraph of fixed words stands only above an image.
- **What the agent sees in the browser stands in that part alone.** It changes no bullet, no count and no status, and the agent describes and judges no image: a description is still built from the logs.
- **The address of the application is named nowhere in a body.** gh-aw redacts an address that is not an `https://` one, as Task 26 saw in the report of the probe.
- **The wait for the server is one command of the skill, word for word,** with `python3`. The probe showed that the Copilot CLI refuses a `curl` with an address.
- **A failure of the build, of the server or of the browser ends as checks that are not shown,** with what failed as the reason of each. The rule of the skill that a failed step means no hand-over names step 4 as its exception.
- **`transition_end` is unchanged.** It does not wait for `upload_assets`. A failed push of that job would leave a description that names images that do not exist; the register has the entry.
- **The tool `upload_asset` is offered to the agent of every kind of run,** because a safe output has no condition either. Only `factory-close` names it.
- **No test was added.** The task changes a workflow source, a skill and documents; no script changed.
- **`models.md`, `live-check.sh` and the three other stage skills are unchanged.** The restore step runs before any of them reaches a work branch.
- **The README has a section of its own,** "The screenshots", built like "The quality check": the three parts a repository with another application looks at.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

### Review Focus

- **Behavior claims** — none is shown by a run yet:
  - A closing run on a plan with a visual check builds the application at the head of the work branch, takes one screenshot per check and shows each under "Visual proof", below the sentence of its check.
  - A check whose state the run cannot reach as a user would is a line "Not shown" with its reason, and a run whose build, server or browser fails still writes the description.
  - Every run of `factory-implement` installs the browser and reaches its agent with a workspace that holds neither the changed `.gitignore` nor the skill folder of the setup; a plan without a visual check gets no build, no browser and no part.
- **Plan deviations:**
  - The first line, "rewrite this block first when it ended with 'changed'" → the block is unchanged → one sentence of it is wrong and the rest is silence; user.
  - Instruction 1, the pin → nothing → Task 33.2 moved both workflows to `8d5f4c4`.
  - Instruction 3, "the browser and the upload … for a closing run" → the browser is installed in every run, and a restore step the block does not name follows its setup → `tools.playwright` takes no condition, as Task 26 found; user.
  - Instruction 4, "build and serve the application with the commands of Task 26" → the commands are values of the prompt, and the skill names none; the wait is `python3` and not `curl` → the skill is loaded before the branch changes, and the Copilot CLI refuses `curl`; user.
  - Instruction 4, "follow each check" → as a user would, within ten commands per check, fifty per run and eight screenshots; a check beyond a cap is listed as not shown → the turns of a run; the cap of fifty is the session's.
  - Instruction 5, the documents → the README got a section of its own, and the register three entries and a note on an older one.
  - Instruction 6, "a planned issue with a task that changes the UI" → proposed: a closing run on issue 55 → its plan names a visual check since Task 33.2, so the example of the block for a plan without one no longer fits; decided with the commit plan.
  - Key Locations → `results.md` is untouched until the record of the live check.
  - Size: the briefing named about 8 files → 6 and this log; `results.md` comes with the record.
- **Assumptions / choices:**
  - The setup of `tools.playwright` leaves the two changes the log of Task 26 names, a line in `.gitignore` and the folder `.claude/skills/playwright-cli`, and nothing else.
  - The agent of a closing run needs no skill of the Playwright CLI: the commands of the skill are those of gh-aw's skill file at `v1.2.2`.
  - Ten browser commands reach a state behind one dialog.
  - `upload_asset` answers with the address before the file is on the branch, as in the probe, so the body can name it.
  - The compile ran with `api.github.com` and `github.com` allowed for the command; its output shows no refused call. Earlier logs compiled without the API and got the same lock files.
- **Scope notes:**
  - Every kind of run of `factory-implement` changes: about 16 seconds of setup, two prompt parts of gh-aw, two more hosts in the firewall of the agent, a list of two hosts in the firewall of the detection, which had none, and the tool `upload_asset` in the list of the agent.
  - The lock file has a third job with `contents: write`, `upload_assets`, made by the compiler. The permissions of the workflow source are unchanged.
  - `factory-plan` and its lock file are unchanged.
  - `docs/improvements.md` has three entries added and one closed.
  - Local: the production build ran in the working tree and wrote `dist/`, which git ignores.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, the section "Screenshots" — the rules an agent follows with a browser and code another agent wrote: "Never make a state", the caps, "Nothing in this section holds the description back" and "The page is content".
  - `.github/workflows/factory-implement.md`, the first step of `pre-agent-steps` — it runs in every kind of run, and a failure of `git checkout -- .gitignore` would end each of them.
  - `.github/workflows/factory-implement.lock.yml`, the job `upload_assets` — its `needs` and its `if`: it publishes without the detection.

### Test Evidence

On 2026-12-17, in the session sandbox, on the final state of the files.

- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation, after the last change of the workflow source.
- The lock file of `factory-implement`, read:
  - In the job `agent` the steps stand in this order: "Install Playwright CLI" (`npm install -g @playwright/cli@0.1.23`), "Install Playwright browsers", "Install Playwright CLI skills", three restore steps of gh-aw, "Restore the workspace after the browser setup", "Set up Node", "Install dependencies".
  - The job `upload_assets` needs `activation` and `agent`, has `contents: write` and the condition `(!cancelled()) && needs.agent.result != 'skipped' && contains(needs.agent.outputs.output_types, 'upload_asset')`. `conclusion` needs it; `transition_end` does not.
  - `GH_AW_ASSETS_BRANCH: "assets/factory"`, `GH_AW_ASSETS_ALLOWED_EXTS: ".png,.jpg,.jpeg"`, `GH_AW_ASSETS_MAX_SIZE_KB: 10240`; the tool list of the prompt names `upload_asset(max:8)`.
  - The prompt parts `playwright_prompt.md` and `playwright_awf_prompt.md`; `cdn.playwright.dev` in the allowed domains of the agent; a `network.allowDomains` of `cdn.playwright.dev` and `playwright.download.prss.microsoft.com` in the firewall configuration of the detection.
  - Six lines `--allow-tool`, as before.
- `git diff --quiet -- .github/workflows/factory-plan.md .github/workflows/factory-plan.lock.yml` → unchanged.
- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- The commands of the prompt and of the skill, locally in one sandboxed command: `npx --no-install ng build --configuration production` → exit 0, `dist/browser` written; `npx --no-install vite preview --outDir dist/browser --host 127.0.0.1 --port 4300 --strictPort` in the background; the wait command of the skill, word for word, with `http://127.0.0.1:4300` → `200`; a read of `/project/board` → `200 text/html`. The server ended with its command.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the front matter of `factory-implement.md`: the four of before this task, now the lines 2, 121, 126 and 225.
- The mock data at the head of `factory/fq-55`, through the API: 16 issues, none with a field for an estimate, a time spent or a time remaining. The check of Task 10 there names "a card of an issue with a time remaining", so opening `/project/board` alone does not show it.

Not run:

- Everything on GitHub and everything with an agent: the browser setup and the restore step in a run, a closing run with a visual check, a state behind a click or an input, a check that is not shown, the caps, the job `upload_assets` on the branch `assets/factory`, and the part "Visual proof" in a description.
- No browser command ran locally: a Chromium does not start inside the session sandbox, as Task 26 recorded.

Temporary probes: none. The three files of gh-aw lie in the temporary directory of the session, outside the repository.

### Acceptance Coverage

- **T34-AC-01** — partial: the skill takes one screenshot per visual check at the head of the work branch and writes it as an image below the sentence of its check; the workflow has the browser and the upload, and it compiles. No automated test, and no run has shown it; the live check on issue 55 is to.
- **T34-AC-02** — partial: the skill lists a check whose state it cannot reach as "Not shown" with one sentence of reason and takes no picture of another state for it. Not shown by a run. On issue 55 the state of Task 10 needs an input first, so that check may end here or under T34-AC-01.
- **T34-AC-03** — partial: the skill ends a failed build, server or browser as checks that are not shown and goes on to the description, and the end step is unchanged, so a description on the pull request ends `factory-status:review`. No live check is planned for a run whose application does not start.
- **T34-AC-04** — partial: the skill skips the section "Screenshots" for a plan without a visual check and leaves the part out, its heading included. The browser is installed in that run and not started. A closing run on such a plan is the second live check.
- **T34-AC-05** — partial: a closing run writes through `update-pull-request` and `upload-asset` alone; the images go to the orphan branch `assets/factory`, and the skill changes no tracked file, makes no commit and pushes nothing. Not shown by a run.
- **XC-20** (contribution) — the rule of `factory-close` that a closing run reads no comment is unchanged, and the new section says that the page of the application is content.
- **XC-22** (contribution) — the task adds the safe output `upload-asset`, which is the images of a description, and no other write; the permissions of the workflow source are unchanged. The compiler gives the job `upload_assets` `contents: write`, and the tool is in the list of every kind of run.
- **XC-23** (contribution) — no change of the decision; the section "Single-task run" of the prompt is unchanged. A single-task run now starts behind the browser setup and the restore step, which no run has shown.
- **XC-24** (contribution) — open: the runs of the live checks become rows of `.github/factory/results.md` with their record.

### Open Issues

- The live checks of instruction 6 and their rows in `results.md`: a closing run on issue 55 and one on issue 56, whose plan names no visual check (→ this task, after its commit is on `origin/master`)
- T34-AC-03 has no live check: a closing run whose application does not build or whose browser does not open (→ Task 35, the validation of the fourth slice)
- For the kit: `plan-run` writes the line `Visual check` without asking whether its state can be reached with the data of the repository or by an input of the application. The user's view is that a plan run names such a check as an open question with a proposal, so that the answer comes in a comment before the tasks start. On issue 55 a feedback run wrote the check of Task 10 for a state no issue of the mock data has (→ the user, for the kit's session)
- A block for the visual check in a task run is to be proposed to the user (→ the user, after this task)
- Promoted: a task run looks at its own visual check before its commit (→ improvements register)
- Promoted: nothing removes an image of a description from the branch `assets/factory` (→ improvements register)
- Promoted: the end of a closing run does not see a failed upload of its screenshots (→ improvements register)

Closed by this task: the entry of the register on screenshots in the description, open since Task 20, and the five points the log of Task 26 handed to this task.

### Context for Next Task

What a later task builds on:

- The prompt of a closing run holds three values of the application: `Build command of the application`, `Server command of the application` and `Address of the application`. Nothing else in the factory names how the application is built and served.
- `factory-close` has six steps; step 4 is "Take the screenshots", and the section "Screenshots" holds the caps: ten browser commands per check, fifty per run, eight screenshots per run. The part "Visual proof" stands behind "What was done", and a body has eight parts.
- A task has a visual check when its block holds a line `**Visual check**` that does not say `none`. A block from before the pin `8d5f4c4` has no such line.
- `safe-outputs.upload-asset` of `factory-implement` names the branch `assets/factory` and `max: 8`. The job `upload_assets` exists in every run and runs only after a call of the tool.
- Every run of `factory-implement` has `playwright-cli` and Chromium. The first step under `pre-agent-steps` restores `.gitignore` and removes `.claude/skills/playwright-cli`.
- The status diagram of `labels.md` is unchanged: a closing run ends as before.

State:

- `origin/master` is at `4fc7fd1`; the change of this task is local and not committed.
- Issue 55 carries `factory-status:review`; its draft pull request 57 holds a plan of ten tasks, all done, and no comment is unread, so `factory:implement` starts a closing run there. Task 10 is the one block of that plan with a visual check, for `/project/board`; the mock data of the branch has no issue with a time remaining.
- Issue 56 carries `factory-status:review`; its draft pull request 59 holds a plan of two tasks, both done, without a line `Visual check`, and neither the issue nor the pull request holds a comment of a human. `factory:implement` starts a closing run there as well.
- The branch `assets/factory` does not exist on the fork.

Gotchas:

- A command of the session sandbox has its own process ids, and a server started in it ends with it. `pgrep -f` with a pattern that is part of the own command line finds the shell that runs it.
- The compiler reaches the GitHub API from the sandbox when the command names `api.github.com` and `github.com` as hosts it needs.
- `playwright-cli` writes the page it prints to a file under `.playwright-cli/` of the working directory and prints the path. After the restore step that folder is not ignored by git on a work branch; a closing run commits nothing.
- `git checkout -- .gitignore` fails in a repository that tracks no `.gitignore`, and a failed step under `pre-agent-steps` ends the run.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                    |  20 ++-
 .github/factory/labels.md                    |  11 +-
 .github/skills/factory-close/SKILL.md        |  99 ++++++++++++--
 .github/workflows/factory-implement.lock.yml | 186 ++++++++++++++++++++++++---
 .github/workflows/factory-implement.md       |  41 ++++--
 docs/improvements.md                         |   7 +-
 6 files changed, 314 insertions(+), 50 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/labels.md
 M .github/skills/factory-close/SKILL.md
 M .github/workflows/factory-implement.lock.yml
 M .github/workflows/factory-implement.md
 M docs/improvements.md
?? docs/work/master/task-log/task-34-screenshots-in-description.md
```

HEAD is `4fc7fd1`, "task-33.2: record the live check", level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 39757356-40e9-4bbb-bf45-a070c0d11437 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/39757356-40e9-4bbb-bf45-a070c0d11437.jsonl
