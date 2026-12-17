# Task 34 — Show screenshots of the change in the description

### Task

Have the closing run take one screenshot of the application for every visual check of the plan and show it in a part "Visual proof" of the description, and give the workflow `factory-implement` the browser and the upload of an image for it.

### Status

DONE

All six instructions of the block are done. The workflow part, the skill and the documents landed as `ad296ad`, and a correction of the skill after the second run of the live check as `3444651`; both are on `origin/master`.

The live check of instruction 6 ran on the fork on 2026-12-17, three closing runs: one on issue 56, whose plan names no visual check, and two on issue 55, whose Task 10 names one. The run on issue 56 built nothing, started no browser and wrote its description without the part. The first run on issue 55 built the application, opened the board, found no card with a time remaining and listed the check as not shown without trying an input: it read a rule of the skill against changed data as a rule against an input. After that rule was reworded, the second run on issue 55 entered the values through the detail view of an issue and its dialog and took the screenshot. The description of pull request 57 shows it under "Visual proof", from the new branch `assets/factory`.

One criterion was not shown by a run, T34-AC-03: no run had an application that did not build or a browser that did not open. Not shown either: more than one check in a run, a check beyond a cap, a state that no input of the application produces, a failed upload, and a task run, a feedback run or a single-task run on the workflow with the browser. The rows of `results.md` and this record are in the working tree and not committed. The block was built without the rewrite its first line asks for; see Key Decisions. No independent review has been performed.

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
- `.github/skills/factory-close/SKILL.md` (modified) — step 4 "Take the screenshots" and the new section "Screenshots"; the line `**Visual check**` as a source; the part "Visual proof" in the template of the body, with its rules; four rules that named the logs as the only source or a diagram as the only block; the description and the head of the skill; with `3444651` three sentences of the section on an input through the application
- `.github/factory/labels.md` (modified) — "The closing run": its second paragraph, the row "Visual proof" of the table, and four new paragraphs on the visual check, on how a state is reached, on where an image lives and on the browser in every run; with `3444651` the sentences on an input and the measured time of the browser setup; with the record the duration of a closing run in "Live checks"
- `.github/factory/README.md` (modified) — the new section "The screenshots"; one clause each in "A plan and its chain of task runs", twice in its paragraph on the review; two rows of "Parts"
- `docs/improvements.md` (modified) — the entry on screenshots is closed; four new entries, the fourth with the record; the entry of Task 33.2 on Node in a closing run got a note
- `.github/factory/results.md` (modified) — a section of the fourth slice with the three runs of the live check; a row in "A run next to its limits"
- `docs/work/master/task-log/task-34-screenshots-in-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 34; the headings of the tasks; by search the lines of XC-20, XC-22, XC-23 and XC-24
- `docs/work/master/task-log/task-33.2-feedback-run-in-implement-workflow.md` in full, as the predecessor, and its first version at `170e84c` for the form of a log before its live check; `task-26-probe-screenshot-into-pull-request.md` in full; by search single lines of the logs of Tasks 20, 27, 27.5 and 27.6 and of `docs-fourth-slice-plan.md`, on screenshots
- `.github/skills/factory-close/SKILL.md`, `.github/workflows/factory-implement.md`, `.github/factory/labels.md` and `.github/factory/README.md` in full; of `.github/skills/factory-task/SKILL.md` the steps 1 to 3; `compile.sh`; `.gitignore`; of `docs/improvements.md` the entries on screenshots and its last three; `transition-run.mjs` by search, for the end of a closing run; the lock file by search, before and after the compile
- `git show 3e2bbcb:.github/workflows/factory-probe.md` — the front matter and the prompt of the probe of Task 26
- The kit, local clone `~/projects/skill-kit-agentic-workflow`, at `8d5f4c4`: of `unattended/plan-run/SKILL.md` the rule "Visual check"; of `unattended/task-run/SKILL.md` the rule on a line `Visual check` and the phase Commit
- gh-aw at the tag `v1.2.2`, through the API without a login: `.claude/skills/playwright-cli/SKILL.md`, `actions/setup/md/playwright_prompt.md` and `actions/setup/md/playwright_awf_prompt.md`
- On the fork, through the API without a login: `src/assets/data/project.json` at the head of `factory/fq-55`, whose local copy is stale, at the commit of its Task 5; the open pull requests, and for the issues 32, 35, 41, 55, 56 and 65 the plan, the subjects of the commits, the labels and the authors of the comments; the branches `master` and `assets/factory`

- `.github/factory/results.md` — "How to read a row", the two sections of Task 33.2 and "A run next to its limits"; of `live-check.sh` the head
- The kit, for the question of the pin: the newest commits of the local clone and, without a login, the heads of the branches `unattended-skills` and `main` of its repository
- On the fork, for the live check, through the API without a login: the descriptions of the pull requests 59 and 57, stored and rendered; the branch `assets/factory` with its commit and its tree; the heads of `master`, `factory/fq-55` and `factory/fq-56`; the three runs and their jobs with the times of the steps; the image, fetched by its address
- With a login: the log of the job `agent` of run 50049709924, and from `gh aw audit` of the three runs `agent-session.jsonl`, `agent_usage.json`, `detection/detection_usage.json`, `pre-agent-audit.txt` and `safe-output-outcomes.jsonl`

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

— session 2026-12-17, after the commit `ad296ad`

Decided by the user:

- **Commit, push and both live checks with one go-ahead,** given on the commit plan, which showed the two commands and what they change on the fork. No comment was posted for these checks: `live-check.sh` applies the label under the login of the user.
- **No new pin of the kit before the live check.** The user asked whether the changes of the kit had to come first. They did not: a closing run follows `factory-close`, which has no skill of the kit behind it, the line `Visual check` exists at the pin `8d5f4c4`, and the kit's branch on GitHub is at that commit. A pin in the same commit would also leave a failed check with two possible causes.
- **The correction, its push and a third run,** with a go-ahead of its own, after the session had shown the cause and the reworded rule.

Made while recording:

- Correction: live check, run 50051141229 — the skill said "Never make a state. Change no file of the application and none of its data", and the agent took an input in a dialog of the application for changed data: it listed the check of Task 10 as not shown without trying an input, although the briefing and the user had agreed that a run reaches a state as a user would — the sentence meant files and scripts — reworded in `3444651`: the rule names files and scripts, says that an input through the application is allowed, and data the application does not start with is no reason for "Not shown" while an input can enter it; `labels.md` says the same — `no check: a script cannot tell how an agent reads a sentence of a skill; the third run is the evidence`
- **The cheaper check ran first,** the one on issue 56: it shows the browser setup and the restore step in a run that needs neither, before a run that starts the browser.
- **The correction is a commit of its own,** between the commit of the task and the record, so that each of the three runs names the commit it ran on.
- **`labels.md` states what the runs measured:** the browser setup took 40, 22 and 40 seconds, where the probe of Task 26 had 16, and a closing run with a screenshot took up to ten minutes.
- **The rule "every command as a shell command of its own" stays as written.** Both runs on issue 55 sent several browser commands in one shell command, one after another, and none failed. What the rule guards against is commands at the same time, which neither run did.
- **The cap of ten browser commands per check stays,** although the one check with an input took exactly ten before its screenshot. The register has the entry.
- **The session looked at the image.** It shows the board at 1440 by 900 with the first card of the backlog, "Angular Spotify", and below its title the key, "8 h" and "5 h remaining". Whether that is how the card should look is the reader's to judge: in the font of the runner the row of that card breaks into two lines.
- **A closing run with a visual check got a row of its own in "A run next to its limits"** of `results.md`: it takes more than twice the time and the credits of one without.

### Review Focus

- **Behavior claims:**
  - A closing run on a plan with a visual check builds the application at the head of the work branch, reaches the state of the check through the application and shows a screenshot of it under "Visual proof": run 50056100782 on issue 55, pull request 57.
  - A plan without a visual check gets no build, no browser and no part, and the browser setup with its restore step leaves such a run as it was: run 50049709924 on issue 56.
  - A check that is not reached is a line "Not shown" with its reason, and no image stands for it: run 50051141229 on issue 55, where the run did not try the input.
- **Plan deviations:**
  - The first line, "rewrite this block first when it ended with 'changed'" → the block is unchanged → one sentence of it is wrong and the rest is silence; user.
  - Instruction 1, the pin → nothing → Task 33.2 moved both workflows to `8d5f4c4`.
  - Instruction 3, "the browser and the upload … for a closing run" → the browser is installed in every run, and a restore step the block does not name follows its setup → `tools.playwright` takes no condition, as Task 26 found; user.
  - Instruction 4, "build and serve the application with the commands of Task 26" → the commands are values of the prompt, and the skill names none; the wait is `python3` and not `curl` → the skill is loaded before the branch changes, and the Copilot CLI refuses `curl`; user.
  - Instruction 4, "follow each check" → as a user would, within ten commands per check, fifty per run and eight screenshots; a check beyond a cap is listed as not shown → the turns of a run; the cap of fifty is the session's.
  - Instruction 5, the documents → the README got a section of its own, and the register four entries and a note on an older one.
  - Instruction 6, "a planned issue with a task that changes the UI … then a closing run on a plan without a visual check, for example on issue 55" → closing runs on issue 55, whose plan names a visual check since Task 33.2, and on issue 56 for the plan without one; no issue was planned for the check → cost; user.
  - Instruction 6, one round → a third run after a correction of the skill; user.
  - T34-AC-03 → not shown by a run.
  - Size: the briefing named about 8 files → 7 and this log, in three commits.
- **Assumptions / choices:**
  - An input through a form or a dialog of the application is "reaching a state as a user would" and no made state. The session log of run 50056100782 lists every command of that input.
  - The state the image shows is the one the check names: the session read "8 h" and "5 h remaining" on a card of the image; the agent had read "5h remaining" from the text of the page before the picture.
  - The ten browser commands of that check are the session's count from the session log, without `open` and `resize`, which the skill has once per run.
  - Whether the Copilot CLI would have offered the skill folder of the Playwright CLI to the agent was not seen; the restore step removes it in every run.
- **Scope notes:**
  - Every kind of run of `factory-implement` changes: 22 to 40 seconds of browser setup, two prompt parts of gh-aw, two more hosts in the firewall of the agent, a list of two hosts in the firewall of the detection, which had none, and the tool `upload_asset` in the list of the agent. Only closing runs ran on it.
  - The lock file has a third job with `contents: write`, `upload_assets`, made by the compiler. The permissions of the workflow source are unchanged.
  - State outside the repository changed: the descriptions of the pull requests 59 and 57 are new, the one of 57 written twice; the fork has the orphan branch `assets/factory` with one commit and one image that anyone can read; the issues 56 and 55 have two and four more comments of the factory; three runs with their logs and artifacts cost 126.5 AI credits for the agents and 3.9 for the detection.
  - The pushes published `ad296ad` and `3444651`; `origin/master` was at `4fc7fd1` before.
  - `docs/improvements.md` has four entries added and one closed.
- **Read next:**
  - The description of pull request 57 on GitHub, the part "Visual proof" — the first image the factory put into a description, next to the sentence it is to prove.
  - `.github/skills/factory-close/SKILL.md`, the section "Screenshots", the rules "A check is not shown" and "Never make a state behind the application" — the wording run 50051141229 read as a ban of input and run 50056100782 followed.
  - `.github/workflows/factory-implement.lock.yml`, the job `upload_assets` — it published the image 62 seconds before the detection of its run ended.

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

— session 2026-12-17, after the commit `ad296ad`

The live check, on the fork. Each command was applied by `live-check.sh <repo> <issue> implement plain 1`, which exited 0 three times. Every job of the three runs ended `success`, apart from `upload_assets`, which was skipped in the first two.

| Run | Issue | Workflow of | Running to review, UTC | Agent step | Turns | Tool calls | AI credits, agent and detection | Duration |
|---|---|---|---|---|---|---|---|---|
| 50049709924 | 56 | `ad296ad` | 12:12:08 to 12:17:57 | 0.9 min | 5 | 4 | 24.6 and 1.2 | 7.3 min |
| 50051141229 | 55 | `ad296ad` | 12:19:59 to 12:27:07 | 2.3 min | 18 | 18 | 48.0 and 1.5 | 8.6 min |
| 50056100782 | 55 | `3444651` | 12:47:45 to 12:55:29 | 2.7 min | 23 | 26 | 53.9 and 1.2 | 10.2 min |

A duration is from the creation of a run to its last update; the credits are those of `agent_usage.json` and `detection/detection_usage.json`; a turn is an event `assistant.turn_start` of the session log.

- **The browser setup and the restore step,** from the log of the job `agent` of run 50049709924 and the step times of all three:
  - "Install Playwright CLI", "Install Playwright browsers" and "Install Playwright CLI skills" took 40, 22 and 40 seconds together.
  - The step of the skills printed "Workspace initialized", "Added `.playwright-cli/` to `.gitignore`" and "Skill installed to `.claude/skills/playwright-cli`".
  - The restore step then printed, as its `git status --short`, four modified files `.github/skills/factory-*/SKILL.md` and the four untracked folders of the kit's skills, and no other line. `pre-agent-audit.txt` lists `.claude/skills` as an empty folder.
- **Run 50049709924, a plan without a visual check.** The agent called the skill, two shell commands, the switch to `factory/fq-56` and a read of the logs, and `update_pull_request`. The description of pull request 59 has the parts "What was done", "Decisions to confirm", "Not verified", "Findings not fixed" and "Where to find the rest", no image, and the footer of this run. No branch `assets/factory` existed after it.
- **Run 50051141229, the check that was not tried.** The agent built the application, started `vite preview` in the background with its process id in a file, waited with the command of the skill, opened the address, and in one shell command ran `resize`, `goto` for `/project/board` and an `eval` that counted the cards with "h remaining": 0 of 16. It then closed the browser and stopped the server. The part of the description: "Not shown, Task 10: `/project/board`: a card of an issue with a time remaining shows "(n)h remaining" next to its issue key and estimate. The board shows 16 cards and none has a time remaining, so the state cannot be reached without changing data." Its last message: "I could not reach that state without changing data." No paragraph of fixed words stands above the line, as the skill says for a part without an image.
- **Run 50056100782, the image.**
  - The commands of the agent, from the session log: the build; the server in the background; `playwright-cli open` on `/project/board`; `resize`; `click` on a card; `fill` of the estimate with 8, `press Tab`, `click` on the time tracking section; `fill` of the time spent with 3 and of the time remaining with 5, `click` on "Done", `snapshot`; `press Escape`, an `eval` that returned whether the text of the page includes "5h remaining", and the `screenshot` to `/tmp/gh-aw/agent/visual-10.png`; then `upload_asset`, `close` and the kill of the server. 18 calls of `playwright-cli` in 6 shell commands; ten of them lie between `resize` and the screenshot.
  - The part of the description: the paragraph of fixed words, the line "Task 10: `/project/board`: a card of an issue with a time remaining shows "(n)h remaining" next to its issue key and estimate.", and the image `![Screenshot of Task 10](https://github.com/lutzleonhardt/jira-clone-angular/blob/assets/factory/0a2f3443fb02cc71e3255d5cae18b32730da050b23d67b26a9e0400bb09f2af5.png?raw=true)`. No line "Not shown". The rendered body holds one `<img>` with that address.
  - The branch `assets/factory`: one commit, `b5bb568`, "[skip-ci] Add 1 asset(s)", by `github-actions[bot]`, without a parent; its tree is the one file, 169,547 bytes. The job `upload_assets` ran from 12:53:17 to 12:53:31, the detection ended at 12:54:33, and `safe_outputs` wrote the body by 12:54:58. `safe-output-outcomes.jsonl` has `upload_asset` as `delegated` and `update_pull_request` as `success`.
  - The address, fetched without a login: 200, `image/png`, 169,547 bytes after two redirects, 1440 by 900; its SHA-256 is the name of the file.
  - The image, looked at by the session: the board with its four columns; the first card of the backlog, "Angular Spotify", shows "STORY-2021", "8 h" and "5 h remaining" in two lines; no avatar on any card; the texts stand in a serif font with wide gaps.
  - The rest of the description: "33 of 34 acceptance criteria passed", "the factory ran 23 times on the issue, for about 1,467 AI credits", `Fixes #55`, and the footer of this run.
- **What the runs left as it was,** through the API after the third run: `factory/fq-55` at `1cc7017` and `factory/fq-56` at `8da8d8c`, their heads of before; `master` at `3444651`, the push of the session; the pull requests 57 and 59 open and drafts, with titles that start with `[factory] `.
- **No run read a comment:** the tools of the three sessions are `skill`, `bash`, `view`, `read_bash`, `upload_asset` and `update_pull_request`.
- **The comments of the factory,** on each issue: "Started the closing run." and "The closing run wrote the description of pull request #<n>. Review the pull request."

On the tree of the record: `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0. No script and no workflow source changed after `ad296ad`, so no compile followed.

Not read: the firewall logs of the two runs with a browser, for what the page asked of another host; the share of the build in the agent step.

Not shown by a run: see Status.

### Acceptance Coverage

- **T34-AC-01** — passed: live check, run 50056100782. The description of pull request 57 shows, below the sentence of the check of Task 10, an image of the board with a card that reads "5 h remaining", taken from the build of `factory/fq-55` at `1cc7017`, as a Markdown image in the body. No automated test.
- **T34-AC-02** — passed for the line and its reason: live check, run 50051141229. The check of Task 10 stands as "Not shown" with one sentence of reason, and the description holds no image. The run did not try the input that reaches the state, so a state that no input of the application produces was not seen.
- **T34-AC-03** — partial: not shown. The skill ends a failed build, server or browser as checks that are not shown and goes on to the description, and the end step is unchanged. No run had an application that did not start.
- **T34-AC-04** — passed: live check, run 50049709924. The description of pull request 59 has no part "Visual proof", and the session of the run holds no build, no server and no browser command. The browser was installed in that run and not started.
- **T34-AC-05** — passed: live check, run 50056100782. The run changed the title and the body of pull request 57 and added one image to the orphan branch `assets/factory`; the heads of `factory/fq-55` and of `master` are those of before the run.
- **XC-20** (contribution) — none of the three closing runs called a tool that reads a comment; see Test Evidence.
- **XC-22** (contribution) — the pull requests 57 and 59 are drafts and not merged after the runs. The one new write is the image on `assets/factory`; the permissions of the workflow source are unchanged, and the compiler gives the job `upload_assets` `contents: write`. The tool is in the list of every kind of run.
- **XC-23** (contribution) — no change of the decision; the section "Single-task run" of the prompt is unchanged. No single-task run ran on the workflow with the browser.
- **XC-24** (contribution) — the three runs are rows of `.github/factory/results.md`, in a section of the fourth slice.

### Open Issues

- T34-AC-03 has no live check: a closing run whose application does not build or whose browser does not open (→ Task 35, the validation of the fourth slice)
- No task run, feedback run or single-task run has run on the workflow with the browser setup and the restore step (→ Task 35, the validation of the fourth slice)
- For the kit: `plan-run` writes the line `Visual check` without asking whether its state can be reached with the data of the repository or by an input of the application. The user's view is that a plan run names such a check as an open question with a proposal, so that the answer comes in a comment before the tasks start. On issue 55 a feedback run wrote the check of Task 10 for a state no issue of the mock data has; the closing run reached it through an input (→ the user, for the kit's session)
- A block for the visual check in a task run is to be proposed to the user (→ the user, after this task)
- Promoted: a task run looks at its own visual check before its commit (→ improvements register)
- Promoted: nothing removes an image of a description from the branch `assets/factory` (→ improvements register)
- Promoted: the end of a closing run does not see a failed upload of its screenshots (→ improvements register)
- Promoted: the caps of a visual check, after a check with an input that took ten browser commands (→ improvements register)

Closed by the live check: the check itself with its rows in `results.md`, and the browser setup, the restore step, the upload and the part "Visual proof" in a run. Closed by this task: the entry of the register on screenshots in the description, open since Task 20, and the five points the log of Task 26 handed to this task.

### Context for Next Task

What a later task builds on:

- The prompt of a closing run holds three values of the application: `Build command of the application`, `Server command of the application` and `Address of the application`. Nothing else in the factory names how the application is built and served.
- `factory-close` has six steps; step 4 is "Take the screenshots", and the section "Screenshots" holds the caps: ten browser commands per check, fifty per run, eight screenshots per run. A run may enter a value through a form or a dialog of the application; it changes no file and runs no script that changes the page. The part "Visual proof" stands behind "What was done", and a body has eight parts.
- A task has a visual check when its block holds a line `**Visual check**` that does not say `none`. A block from before the pin `8d5f4c4` has no such line.
- `safe-outputs.upload-asset` of `factory-implement` names the branch `assets/factory` and `max: 8`. The job `upload_assets` exists in every run and runs only after a call of the tool.
- Every run of `factory-implement` has `playwright-cli` and Chromium. The first step under `pre-agent-steps` restores `.gitignore` and removes `.claude/skills/playwright-cli`.
- The status diagram of `labels.md` is unchanged: a closing run ends as before.

State:

- `origin/master` is at `3444651`; the record of the live check is local and not committed.
- The fork has the branch `assets/factory`, one commit `b5bb568` with one image, `0a2f3443…2af5.png`.
- Issue 55 carries `factory-status:review`. The description of its draft pull request 57 is the one of run 50056100782, with the image of Task 10; `factory/fq-55` is at `1cc7017`. The mock data of that branch still has no issue with a time remaining: the image shows a state the run entered.
- Issue 56 carries `factory-status:review`. The description of its draft pull request 59 is the one of run 50049709924, in the form of this skill; before, it was the one of Task 24.
- The kit's branch `unattended-skills` is at the pin `8d5f4c4` on GitHub. The local clone has one commit more, `bb1c51e`, whose subject names its spec and its plan.

Facts:

- A closing run with a visual check took 8.6 and 10.2 minutes, 2.3 and 2.7 of them the agent step, 18 and 23 turns and 48.0 and 53.9 AI credits; one without took 7.3 minutes, 0.9 for the agent step, and 24.6 credits.
- The browser setup took 22 to 40 seconds of the agent job, most of it the download of Chromium.
- The agent of both runs with a browser sent several `playwright-cli` commands in one shell command, one after another, and read the page from the newest file under `.playwright-cli/`.
- `upload_assets` took 14 seconds and ended 62 seconds before the detection.

Gotchas:

- A command of the session sandbox has its own process ids, and a server started in it ends with it. `pgrep -f` with a pattern that is part of the own command line finds the shell that runs it.
- The compiler reaches the GitHub API from the sandbox when the command names `api.github.com` and `github.com` as hosts it needs.
- The session sandbox hides the SSH key: `git push`, `live-check.sh`, `gh run view --log` and `gh aw audit` ran outside it. Reads of the public fork through `gh api` work inside it.
- The session shell is zsh, which does not split a variable into words: a loop over pairs such as `set -- $pair` needs `bash`.
- `playwright-cli` writes the page it prints to a file under `.playwright-cli/` of the working directory and prints the path. After the restore step that folder is not ignored by git on a work branch; a closing run commits nothing.
- `git checkout -- .gitignore` fails in a repository that tracks no `.gitignore`, and a failed step under `pre-agent-steps` ends the run.

### Git State

`git diff --stat`, before the commit of the record:

```
 .github/factory/labels.md                          |   2 +-
 .github/factory/results.md                         |  13 ++
 docs/improvements.md                               |   1 +
 .../task-log/task-34-screenshots-in-description.md | 157 +++++++++++++++------
 4 files changed, 129 insertions(+), 44 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/labels.md
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-34-screenshots-in-description.md
```

HEAD is `3444651`, "task-34: let a closing run enter the state of a check through the application", level with `origin/master`; below it stands `ad296ad`, "task-34: show screenshots of the change in the description". Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 39757356-40e9-4bbb-bf45-a070c0d11437 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/39757356-40e9-4bbb-bf45-a070c0d11437.jsonl
