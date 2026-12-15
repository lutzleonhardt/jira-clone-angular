# Task 26 — Probe the path of a screenshot into a pull request

### Task

Answered with a throwaway workflow on the fork whether a run can open the application it built in a browser, take a screenshot and show it as an image in the body of a draft pull request, and what that costs.

### Status

DONE

One run on 2026-12-14, 49419630650, answered the questions A to D. A run gets a browser through `tools.playwright`, builds and serves the application inside its sandbox, opens `/project/board` and takes a screenshot. The safe output `upload-asset` puts the file on an orphan branch of the repository, and the body of a draft pull request shows it inline. The statement on Task 34 is: build it with a changed block. The fork is as before the probe. The plan is not amended: what the block of Task 34 has to change stands under Context for Next Task and waits for the user. No independent review has been performed.

The temporary commit and its revert are on `origin/master`, as the task prescribes. This log, a screenshot of the page of the pull request and two lines of the improvements register are the change that remains.

### Runtime model

The probe as it ran. Nothing of it is in the repository; it is the tested basis for the closing run that takes screenshots.

```mermaid
sequenceDiagram
  participant S as probe.sh, outside the sandbox, with the login of the user
  participant G as GitHub, the fork
  participant H as Jobs on the host
  participant A as Agent in the sandbox
  S->>G: new: label factory:probe, issue 63, branch factory/fq-63, draft pull request 64
  S->>G: run: label factory:probe on issue 63
  G->>H: run 49419630650, event issues
  H->>H: probe_start names the pull request
  H->>H: agent job, steps of the compiler: Playwright CLI, Chromium, skills of the CLI
  H->>H: agent job, steps of the workflow: Node, npm ci
  H->>A: prompt
  A->>A: ng build, vite preview on 127.0.0.1:4300
  A->>A: playwright-cli: open /project/board, reload, screenshot to /tmp/gh-aw/agent/board.png
  A->>H: upload_asset with the path, answered with the address of the image
  A->>H: update_pull_request with a body that holds the address
  A->>H: add_comment with the report
  par without waiting for the detection
    H->>G: upload_assets pushes the file to the orphan branch assets/factory-probe
  and
    H->>H: detection
  end
  H->>G: safe_outputs writes the body of pull request 64 and the report on issue 63
  S->>G: page: the body as stored and as rendered, every address fetched without a login
  S->>G: clean: pull request and issue closed, both branches and the label deleted
```

The image and the body reach GitHub through two jobs. The agent writes the address into the body before the file is on the branch; the address is computed from the checksum of the file.

### Files Modified

- `docs/work/master/task-log/task-26-probe-screenshot-into-pull-request.md` (new) — this log
- `docs/work/master/task-log/task-26-pr-page.png` (new) — the page of pull request 64 as a reader without a login saw it, taken before the cleanup: the evidence of question C
- `docs/improvements.md` (modified) — the entry on screenshots got what this task found; a new entry on the image in a private repository

Added by `3e2bbcb`, removed again by the revert `e97f2a4`:

- `.github/workflows/factory-probe.md` and `.github/workflows/factory-probe.lock.yml` — the throwaway workflow
- `.github/factory/probe.sh` — the modes `new`, `run`, `page` and `clean`

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 26; after the run the block of Task 34, for the statement on it
- `docs/work/master/task-log/task-25-probe-comments-a-run-reads.md` in full, as the predecessor; by search single lines of the logs of Tasks 15, 20 and 21, of `docs-close-second-slice.md` and of `docs-fourth-slice-plan.md`: on the word "probe" in a prompt, on `update_pull_request`, on the gotchas of a probe, on `playwright` and `upload-asset`
- `git show a3ab905:.github/workflows/factory-probe.md` and `git show a3ab905:.github/factory/probe.sh`, `git show 1a86fbe:.github/workflows/factory-probe.md` and `git show f574a9a:.github/factory/probe.sh` — the templates
- `.github/workflows/factory-implement.md`, the front matter in full; of `factory-implement.lock.yml` the tool flags, the prompt parts and the firewall configuration of the agent and of the detection; `.github/factory/fixture.sh` and `compile.sh`; `.github/skills/factory-close/SKILL.md` by search
- `package.json`, `angular.json`, `src/index.html`, `src/index.prod.html`, `src/app/app.routes.ts`, `src/app/project/project.routes.ts`, `src/environments/`, `src/assets/data/project.json`; the selectors of the board components by search
- gh-aw at the tag `v1.2.2`, single files: `pkg/parser/schemas/main_workflow_schema.json` (`tools.playwright`, `safe-outputs.upload-asset`), `docs/src/content/docs/reference/playwright.md`, `pkg/workflow/playwright_cli.go`, `pkg/workflow/playwright_validation.go` in part, `pkg/workflow/publish_assets.go`, `pkg/constants/version_constants.go` by search, `actions/setup/sh/install_playwright_browsers.sh`, `actions/setup/md/playwright_prompt.md` and `playwright_awf_prompt.md`, `actions/setup/js/upload_assets.cjs`, of `safe_outputs_handlers.cjs` the handler of `upload_asset`, of `safe_outputs_tools.json` the tools `upload_asset` and `update_pull_request`, `sanitize_content_core.cjs` by search, `.claude/skills/playwright-cli/SKILL.md`, the two sample workflows `test-copilot-playwright-screenshots.md` and `test-copilot-upload-asset.md`
- The artifacts of run 49419630650 from `gh aw audit`: `agent-session.jsonl`, `agent_usage.json`, `aw_info.json`, `pre-agent-audit.txt`, `safe-output-outcomes.jsonl`, `skill_inventory.json`, `aw-prompts/prompt.txt`, `detection/detection_result.json` and `detection_usage.json`, `sandbox/firewall/logs/access.log`; the job logs; the jobs of the run through the API
- GitHub through the API: issue 63, pull request 64 with its stored and its rendered body, the branch `assets/factory-probe`, the labels, the workflows and the contents of `.github/` on the fork

### Key Decisions

Decided by the user:

- **The four recommendations of the briefing,** approved together.
  - The session builds locally, makes the temporary commit, pushes and runs `gh` outside its sandbox, and asks again before the cleanup.
  - The evidence of the page is a PNG committed next to this log. After the cleanup nothing else shows what a reader saw.
  - One round. The way around a browser in every kind of run is read and not run; a second round only if the minutes of the setup called for it. They did not: 16 seconds.
  - Of the steps before the agent the probe takes Node and `npm ci` alone. The block of Task 34 is read after the run, for the statement on it.
- **Cleanup, wrap-up and commit,** asked for together after the result report.

Made by the session:

- **The probe is `factory-implement` without what a browser does not need.** It has its model, permissions, network list and limits, the two steps for Node and `node_modules`, and of the safe outputs `update-pull-request` as there, `add-comment` and the new `upload-asset`. It has no `skills:`, no `checkout:`, no casefile CLI, no CodeScene CLI and no `mcp-scripts`.
- **The network list stays `[defaults, node]`, without the ecosystem `playwright`.** The docs of gh-aw name that entry as what "enables browser downloads". The run shows that the download needs no entry: the three steps run on the host before the firewall starts. The compiler adds the two download hosts of Playwright to the firewall by itself.
- **The branch of the assets has a fixed name,** `assets/factory-probe`. The default is `assets/<name of the workflow>`, which the cleanup would have to derive. gh-aw creates an orphan branch only under the prefix `assets/`.
- **The application is served by `vite preview`,** which comes with `@angular/build` in `node_modules` and answers an unknown path with `index.html`. Rejected: `ng serve`, which builds a second time in the development configuration and shows another build than the one the gate checks; `python3 -m http.server`, which answers `/project/board` with 404.
- **The body holds the image three times:** as a Markdown image, as an HTML `<img>` with a width, and as a bare address. One update is allowed, and each form shows what gh-aw rewrites.
- **The prompt gives every command word for word and allows other forms in two steps.** In the steps of the server and of the browser the agent may try up to three other forms of a failing command, because the block asks for the commands that worked. Every other step keeps the rule of the earlier probes: no retry, no way around. The heading is "Fixture run of the factory", for the reason Task 15 recorded.
- **The screenshot is taken at 1440 by 900,** after `resize`, so that the size of the image does not depend on a default.
- **A mode `page` in `probe.sh`.** It prints the body as the API stores it and as GitHub renders it, and fetches every address in both without a login. It was rehearsed on the fresh fixture before the run was paid for.
- **The page of the pull request was photographed by a headless Chromium with a profile of its own, without a login.** The shared profile of the browser tool of the session was held by a process the session had not started; it was left alone. The image is what a reader without an account sees.
- **The reverts are one commit per temporary commit,** as in Tasks 15, 21 and 25. Here there is one of each.
- **The briefing named a fact that was wrong.** It said the board loads nothing from another host. The mock data names five avatars and a project image on `res.cloudinary.com`. The session found that before the run, and the run then showed what the firewall does with them.
- **The local rehearsal of the browser commands was dropped.** The install of `@playwright/cli` into a scratch folder reached for the registry of the user's npm configuration and was refused by the sandbox; a second attempt against the public registry was denied by the permission system. Nothing was installed. The commands of the prompt came from the skill file gh-aw ships, and all of them worked in the run.
- **The register entry on screenshots got the evidence,** and the question that stays open, the private repository, is an entry of its own.
- **No correction of this session is one a script could guard:** no review took place and the user corrected nothing.

### Review Focus

- **Behavior claims:**
  - A workflow with `tools.playwright` and the network list `[defaults, node]` compiles under `--strict` without a warning, and its agent has `playwright-cli` 0.1.23 and Chromium. It built the application, served it on `127.0.0.1`, opened `/project/board`, reloaded it and took a screenshot of 1440 by 900.
  - A file handed to `upload_asset` lands on an orphan branch of the repository, and a body that names the returned address shows the image inline, to a reader without a login, on a public repository.
  - After the task the repository and the fork hold nothing of the probe, the branch of the assets included.
- **Plan deviations:**
  - Instruction 1, "the steps before the agent ... of `factory-implement`" → Node and `npm ci` alone → the purpose the instruction names is the Node and the `node_modules` of a real run; user.
  - Instruction 1, "the tool flags of `factory-implement`" → four `--allow-tool` entries, without `mcpscripts` → the probe has no `mcp-scripts`.
  - Instruction 2, "whether it can be limited to one kind of run" → answered from the lock file and the source of the compiler; the way around the "no" is read and not run → user: one round.
  - Instruction 3, "Record the commands that worked" → the wait for the server ran through `python3` and not through `curl` → the Copilot CLI denied every `curl` with an address.
  - Instruction 3, "whether a route below the root loads after a reload" → seen in the run for `vite preview`, by a request of the path and by `playwright-cli reload`; the 404 of a server without a fallback was seen locally and not in the run.
  - Instruction 5, "what the browser adds to a run that does not use it" → read from the step times and the lock file of the one run; no run without the browser was made next to it.
  - Instruction 7, "delete ... the issue and the pull request of the fixture" → both closed → GitHub deletes no pull request; `fixture.sh clean` closes, as in the earlier tasks.
  - Quick functional check, "Open the pull request" → opened by a headless browser without a login before the cleanup; the screenshot is `task-26-pr-page.png`, and the user received it.
  - Accepted size: three throwaway files, the log, perhaps a PNG and a line of the register, one or two runs → the same three, one run, the log, the PNG and two lines of the register.
- **Assumptions / choices:**
  - That the step of the skills changes `.gitignore` is what its log says. No `git status` ran in the run.
  - "Inline" is what the rendered body of the API holds, an `<img>` with the address of the upload, and what the screenshot of the page shows.
  - The seconds per browser command are the ones the agent measured with `date` around each command, full seconds.
  - What the browser adds to the prompt of a run was read as two parts of gh-aw's prompt, not as a count of tokens.
- **Scope notes:**
  - State outside the repository changed: issue 63 and pull request 64, both closed; the body of the pull request still names the image, whose address answers 404 since the cleanup; the commit `f6867ba` of the deleted branch `assets/factory-probe`; run 49419630650 with its logs and artifacts, the screenshot among them; two commits on `origin/master` that cancel each other; 30.4 AI credits for the agent and 0.96 for the detection.
  - The first push also published `5ca9960`, the log of Task 25, which had not been pushed before.
  - `task-26-pr-page.png` is the first image in `docs/work/master/task-log/`, 276,647 bytes. It shows a public page with the login and the avatar of the user.
  - `factory-implement` and `factory-plan` and their lock files did not change at any commit of the probe.
  - Local: the production build ran in the working tree and wrote `dist/`, which git ignores.
- **Read next:**
  - "The answers" in Test Evidence — the four answers with their evidence, and the statement on Task 34.
  - Context for Next Task — what the block of Task 34 has to change.
  - `git show 3e2bbcb:.github/workflows/factory-probe.md` — the front matter that worked and the prompt with the commands word for word.

### Test Evidence

Versions in the run: gh-aw `v1.2.2`, Copilot CLI `1.0.103`, firewall `v0.29.11`, MCP gateway `v0.5.6`, GitHub MCP server `v2.1.0`, `@playwright/cli` `0.1.23` with Chrome for Testing and Chrome Headless Shell `157.0.8103.15`; the model is `claude-sonnet-5.5`, the detection ran on `claude-haiku-5.5`. Times are UTC on 2026-12-14. The repository is `lutzleonhardt/jira-clone-angular`.

**Before the push,** inside the session sandbox:

- `./.github/factory/compile.sh` → `Compiled 3 workflows: 3 succeeded, 0 warnings`, for compile and for validate, at the first try.
- `git diff --quiet HEAD` for the sources and the lock files of `factory-implement` and `factory-plan` → unchanged.
- `npx --no-install ng build --configuration production` → built in 9 seconds, output in `dist/browser`.
- `npx --no-install vite preview --outDir dist/browser --host 127.0.0.1 --port 4300 --strictPort`, then `curl` → ready at the second try; 200 `text/html` for `/`, `/project/board` and `/project/settings`; 200 `application/json` for `/assets/data/project.json`; 200 `text/html` also for `/no/such/file.js`, because every unknown path gets `index.html`.
- `python3 -m http.server 4301 --bind 127.0.0.1 --directory dist/browser`, then `curl` → 200 for `/`, 404 for `/project/board`.
- `bash -n .github/factory/probe.sh` → no error; the usage errors exit with 2. `shellcheck` is not installed.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.

**The fixture,** every command outside the sandbox with the login of the user:

- `git push origin master` → `b3ad662..3e2bbcb`. The workflow list of the fork then names `factory-probe.lock.yml` as active.
- `probe.sh … new` → issue 63, the branch `factory/fq-63` from `master` at `3e2bbcb`, the draft pull request 64 with the title "[factory] Chain fixture for issue 63".
- `probe.sh … page 63 <directory>`, the rehearsal → the body of `fixture.sh`, 87 bytes, no image, "no such branch" for `assets/factory-probe`.

**The run,** `probe.sh … run 63 <directory>`: the label at 23:28:11, run [49419630650](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49419630650), event `issues`, on `3e2bbcb`. All eight jobs succeeded; the last one ended at 23:34:54, 6 minutes 43 seconds after the label.

| Job | Start | Seconds |
|---|---|---|
| `pre_activation` | 23:28:17 | 13 |
| `activation` | 23:28:34 | 28 |
| `probe_start` | 23:29:06 | 4 |
| `agent` | 23:29:13 | 206 |
| `detection` | 23:32:43 | 84 |
| `upload_assets` | 23:32:43 | 23 |
| `safe_outputs` | 23:34:11 | 24 |
| `conclusion` | 23:34:39 | 15 |

The steps of the job `agent` that took a second or more:

| Step | Seconds | From |
|---|---|---|
| Install GitHub Copilot CLI | 11 | compiler |
| Install AWF binary | 11 | compiler |
| Install Playwright CLI | 1 | `tools.playwright` |
| Install Playwright browsers | 14 | `tools.playwright` |
| Install Playwright CLI skills | 1 | `tools.playwright` |
| Set up Node | 3 | workflow |
| Install dependencies | 42 | workflow |
| Download container images | 10 | compiler |
| Start MCP Gateway | 8 | compiler |
| Execute GitHub Copilot CLI | 88 | the agent |

The agent made 27 tool calls: the commands of the prompt, the other forms of the wait for the server and of the first `eval`, and two reads of the shell of the server. The session log has each call and its output. It ended with `upload_asset`, `update_pull_request` and `add_comment`. Its report is the comment 7717556777 on issue 63, of 23:34:31.

**The answers**

**Question A, a browser in a run: yes, and not for one kind of run alone.**

- **The compiler.** `tools.playwright:` without a value compiles under `--strict` with 0 warnings, next to `network.allowed: [defaults, node]`. The schema allows `version`, a pin of `@playwright/cli`, and `browsers`; the MCP mode is removed.
- **What the lock file gets,** against the one of `factory-implement`:
  - Three steps in the job `agent`, after "Install AWF binary" and before the steps of the workflow: `npm install -g @playwright/cli@0.1.23`, the script `install_playwright_browsers.sh chromium`, and `playwright-cli install --skills`. None has an `if`, and the front matter has no key for one.
  - `PLAYWRIGHT_BROWSERS_PATH`, a directory under the temp directory of the runner, for the browser step and for the step of the agent.
  - Two hosts more in the firewall of the agent, `cdn.playwright.dev` and `playwright.download.prss.microsoft.com`, 55 against 53. The firewall of the detection gets the same two; in `factory-implement` it has no list of its own.
  - Two parts more in gh-aw's prompt, `playwright_prompt.md` and `playwright_awf_prompt.md`: install nothing at run time, bind a server to `127.0.0.1`, wait for it before opening it, open nothing but it, stop it at the end.
  - The same four `--allow-tool` entries as before, `github`, `safeoutputs`, `shell`, `write`; `factory-implement` has `mcpscripts` on top.
- **What the agent has.** `/usr/local/bin/playwright-cli`, version 0.1.23. The browser directory holds `chromium-1252`, `chromium_headless_shell-1252` and `ffmpeg-1013`. `no_proxy` names `localhost` and `127.0.0.1`; `HTTP_PROXY` and `HTTPS_PROXY` are set.
- **What the setup does on the host.** The browser step installs system packages with `apt`, "20 upgraded, 10 newly installed", and downloads 193.6, 121.9 and 2.2 MiB. The step of the skills prints "Workspace initialized", "Added `.playwright-cli/` to `.gitignore`" and "Skill installed to `.claude/skills/playwright-cli`": it changes a tracked file of the workspace and adds a folder to it. The audit of the workspace before the agent lists that folder. The skill inventory of the run lists the four skills under `.github/skills` and not this one.
- **The way around the "no", read and not run.** Take the browser in every run of the workflow: 16 seconds, no AI credits, and the changed workspace in every kind of run. Or install the CLI and the browser in a step of the workflow's own with an `if:`, without `tools.playwright`: then the compiler sets neither the browser path for the agent nor the two prompt parts. Or give the closing run a workflow of its own.

**Question B, the application in the sandbox: yes.**

The commands that worked, in their order:

| Command | Result | Seconds |
|---|---|---|
| `npx --no-install ng build --configuration production` | exit 0 | 10 |
| `npx --no-install vite preview --outDir dist/browser --host 127.0.0.1 --port 4300 --strictPort > /tmp/gh-aw/agent/server.log 2>&1`, started with the mode `async` of the shell tool | running | |
| `python3 -c` with `urllib.request.urlopen` on three paths | 200 `text/html` for `/` and `/project/board`, 200 `application/json` for `/assets/data/project.json` | |
| `playwright-cli open http://127.0.0.1:4300/project/board` | "Browser `default` opened", the title of the application, "Console: 6 errors" | 2 |
| `playwright-cli resize 1440 900` | done | 1 |
| `playwright-cli reload` | the address is still `/project/board` | 1 |
| `playwright-cli --raw eval "JSON.stringify({url: location.href, title: document.title, cards: document.querySelectorAll('issue-card').length})"` | the address, the title, `"cards":16` | 0 |
| `playwright-cli requests` | the requests of the page; those to another host all failed | 0 |
| `playwright-cli console` | six errors | 0 |
| `playwright-cli screenshot --filename=/tmp/gh-aw/agent/board.png` | 166,867 bytes, PNG, 1440 by 900 | 0 |
| `playwright-cli close`, then `kill` of the four processes of the server | "Browser 'default' closed"; nothing left running | |

- **From the start of the build to the screenshot: 35 seconds,** 23:31:32 to 23:32:07. The mock data has 16 issues, and the page had 16 cards after the reload.
- **`curl` is denied.** The Copilot CLI asked for a permission of the kind `url` for each of three commands with `curl http://127.0.0.1:4300/…`, and answered itself: "Permission denied because no interactive user response was available." The session log has `denied-no-approval-rule-and-could-not-request-from-user`, three times. `python3` with the same address and `playwright-cli open` with it were not asked about.
- **The first `eval` failed with "Execution context was destroyed, most likely because of a navigation".** The agent had sent it in one turn with `resize` and `reload`; the three ended within 215 milliseconds. Alone, before and after the reload, the same command worked, with and without `--raw`.
- **What the firewall let through.** The page asked `res.cloudinary.com` for six images, the image of the project and five avatars, once per load. The browser reports each as `net::ERR_CERT_AUTHORITY_INVALID`; the log of the proxy has twelve lines `TCP_DENIED` for `res.cloudinary.com:443`. The screenshot shows the board without avatars. The proxy also denied `content-autofill.googleapis.com` six times and `www.gstatic.com` once, requests of the browser itself. Everything on `127.0.0.1` answered 200.
- **The fonts.** The application ships no web font. The screenshot shows the texts of the cards in a serif font of the runner with wide gaps between words; a desktop browser shows another font.
- **A server without a fallback** answers `/project/board` with 404, seen locally with `python3 -m http.server`.

**Question C, the image in a pull request: yes.**

- **The answer of `upload_asset`:** `{"result":"https://github.com/lutzleonhardt/jira-clone-angular/blob/assets/factory-probe/9070ce91d80136b9c30fc73294ca3bd9642ad25d16d8f03ad206b3da4b470bae.png?raw=true","output_id":"so_WC7ZlI_oQ1yF"}`, at 23:32:09. The name of the file is the SHA-256 of its content. The answer of `update_pull_request` is `{"result":"success",…}`.
- **Where the file lands.** The job `upload_assets` created the branch `assets/factory-probe` as an orphan, with one commit `f6867ba` of `github-actions[bot]`, "[skip-ci] Add 1 asset(s)", no parent, pushed at 23:33:03. Its tree is the one file, 166,867 bytes. The job has `contents: write`; the workflow source names no write permission.
- **The job does not wait for the detection.** In the lock file it needs `activation` and `agent` alone. It started with the detection at 23:32:43 and had pushed 64 seconds before the detection ended. `safe_outputs` waits for the detection and wrote the body at 23:34:30. The tool list in gh-aw's prompt says "assets are published after the workflow completes".
- **The body as stored,** 1,831 bytes:
  - The Markdown image `![Board of the application](<address>)` is unchanged.
  - The HTML image `<img src="<address>" alt="…" width="480">` is unchanged, the width included.
  - The bare address became a link, `[<address>](<address>)`.
  - gh-aw appended its footer: the line "> Generated by [Fixture run of the factory](<run>) for #63 · copilot · sonnet55 · \~31 AIC · ⌖ \~1 AIC · ⊞ 5.1K · …", a line `<sub>` on the label, and two HTML comments.
- **The body as rendered,** from the API with the media type for HTML: two `<img>`, each with the address of the upload as `src` and each inside a link to the same address; the second one has `width="480"`. The address is on `github.com`, and GitHub did not replace it by one of its image proxy.
- **The address, fetched without a login:** 200, `image/png`, 166,867 bytes, 1440 by 900, after two redirects; the last address is `https://raw.githubusercontent.com/lutzleonhardt/jira-clone-angular/refs/heads/assets/factory-probe/<name>.png`.
- **What a reader of the page saw:** `task-26-pr-page.png`, the page of pull request 64 in a headless Chromium without a login, at 23:38. The description shows the board twice, at the full width of the column and at 480 pixels, then the address as a link and the footer.
- **What gh-aw rewrote elsewhere.** In the report on the issue the address `http://127.0.0.1:4300/project/board` became `(127.0.0.1/redacted)`: an address that is not `https` is redacted, on any host.
- **Open, as the block says:** whether the image renders in the description of a private repository. The address is one of `github.com` that redirects to `raw.githubusercontent.com`; on the public fork both answer without a login.

**Question D, the cost.**

| | |
|---|---|
| The run, from the label to the end of the last job | 6 minutes 43 seconds |
| The step of the agent | 88 seconds, 18 turns, 27 tool calls |
| AI credits of the agent | 30.39; 494 input and 5,753 output tokens, 923,187 read from the cache, 61,208 written to it |
| AI credits of the detection | 0.96 |
| The image | 166,867 bytes, PNG, 1440 by 900 |
| The page of a pull request with the image | not measured |
| What the browser adds to the start of a run | 16 seconds in three steps; 317.7 MiB of downloads and the system packages of `apt` |
| What the browser adds to a run that does not use it | the same 16 seconds, two prompt parts, the changed workspace, two hosts in two firewalls; no AI credits beyond those of the two prompt parts |

For comparison: the probe run of Task 25, which made eight read calls, took 57 seconds of agent time and 18.9 AI credits.

**The statement on Task 34: build it with a changed block.** The path works as the block of Task 34 expects it: the browser through `tools.playwright`, the upload through `upload-asset`, the image in the body through `update_pull_request`. Five things the block does not know yet stand under Context for Next Task; the first three change what the block has to say.

**Cleanup (instruction 7)**

- `probe.sh … clean 63` → "Closed pull request … #64", "Closed issue … #63".
- `git revert --no-edit 3e2bbcb` → `e97f2a4`. `git diff --quiet 5ca9960 HEAD` → no difference. `git push origin master` → `3e2bbcb..e97f2a4`.
- Through the API afterwards: issue 63 closed without a label; pull request 64 closed; no branch with `fq-63` or `assets` in its name; the labels that start with `factory` are the nine from before the probe, without `factory:probe`; `.github/workflows` of the fork holds the two sources and the two lock files of the factory; `.github/factory` holds no file with `probe` in its name; `origin/master` is `e97f2a4`; no run is in progress. The address of the image answers 404.

On the final tree: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes: all gone.

- The sources stay readable: `git show 3e2bbcb:.github/workflows/factory-probe.md` and `git show 3e2bbcb:.github/factory/probe.sh`.
- The job logs, the artifacts and the output of `probe.sh` lie in the job directory of the session, outside the repository. `gh aw audit 49419630650 --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.

Not tested: a private repository; a run with the own install step in place of `tools.playwright`; a run of `factory-implement` itself with the browser; a second image or a second run on the same branch of the assets; an image above the limit of 10 MB; a page that needs a click or a filled form before its state shows; a full-page screenshot; a browser other than Chromium; `ng serve`; what `git status` prints after the setup.

### Acceptance Coverage

- **T26-AC-01** — partial: verified live. Run 49419630650 opened `/project/board` of the application it had built; the table under question B has the commands that worked. No automated test.
- **T26-AC-02** — partial: verified live. Question C has the address the body held and the three forms as stored and as rendered; `task-26-pr-page.png` is what a reader of the page saw.
- **T26-AC-03** — partial: verified live. The table under question D has 6 minutes 43 seconds and 30.39 plus 0.96 AI credits, and 16 seconds for the browser at the start of a run.
- **T26-AC-04** — partial: the answers end with the statement on Task 34, "build it with a changed block". The block itself is not amended; that is the user's step.
- **T26-AC-05** — partial: verified by `git diff --quiet 5ca9960 HEAD` and through the API: no probe workflow, script or label, no branch of the assets, and both lock files of the factory as before.

### Open Issues

- `tools.playwright` cannot be limited to a closing run, and its setup changes the workspace of every run: a line in `.gitignore`, a folder `.claude/skills/playwright-cli`. A task run commits from that workspace (→ Task 34)
- An agent of a run cannot use `curl` with an address; the wait for the server needs another program (→ Task 34)
- A screenshot shows nothing that comes from a host outside the network list; on this application the avatars are missing (→ Task 34)
- `upload_assets` publishes a file to a branch of the repository before the detection has ended, and nothing removes an image again; the branch grows with every run (→ Task 34)
- The fonts of a runner are not those of a desktop browser (→ Task 34)
- Promoted: whether an image on a branch renders in the description of a private repository (→ improvements register)

### Context for Next Task

**Task 34, screenshots in the description.** The statement is "build it with a changed block". What the block has to change or to decide:

1. **The browser is in every run of `factory-implement`, or it is not installed by `tools.playwright`.** The block says "for a closing run"; the tool has no condition. Taking it in every run costs 16 seconds and no credits, and it leaves a changed `.gitignore` and a new folder in the workspace of a task run. The block has to say which of the three ways of question A it takes, and, for the first one, what keeps those two changes out of a commit: a line `.playwright-cli/` in the `.gitignore` of the repository may make the step change nothing, which was not seen.
2. **The wait for the server is not `curl`.** `python3` with `urllib.request` worked. The server is started with the mode of the shell tool for background processes and stopped by its process ids.
3. **What a screenshot may lack.** The firewall blocks every host outside `network.allowed`; here the avatars. Either the part "Visual proof" says so, or the host goes on the network list, which opens it to the agent as well.
4. **The image is public before the detection has judged the run,** on a branch that only grows. T34-AC-05 holds as written: the image is neither on the work branch nor on the default branch.
5. **The browser commands run one after another.** A prompt or a skill that lets the agent send them in one turn gets a failed `eval`.

The front matter that worked:

```yaml
tools:
  playwright:
network:
  allowed: [defaults, node]
safe-outputs:
  upload-asset:
    branch: assets/<name>
    max: 1
```

- `upload-asset` takes `.png`, `.jpg` and `.jpeg`, at most 10 MB a file and 10 files by default; the path has to be in the workspace or under `/tmp`. A second call with the same path is refused.
- The answer of `upload_asset` is `{"result":"<address>"}`, of the form `https://github.com/<repo>/blob/<branch>/<sha256>.<ext>?raw=true`. By the source the same file gets the same address again.
- A body keeps `![text](<address>)` and `<img src="<address>" width="…">` as written. `factory-close` writes plain Markdown without HTML today; the Markdown form is enough.
- `vite preview` serves `dist/browser` and answers every unknown path with `index.html`, so a route below the root loads directly.
- `playwright-cli --raw eval "<expression>"` returns a value without the status lines; it tells whether the state a check describes is there before the screenshot is taken.

Facts for whoever builds on this:

- A probe run of this kind took 6 minutes 43 seconds, 88 seconds of it the agent, and 31.3 AI credits with the detection. Of the 88 seconds, 35 lie between the start of the build and the screenshot.
- `npm ci --ignore-scripts` is the longest step before the agent, 42 seconds.
- The compiler installs the Playwright CLI with the Node of the runner, before the step "Set up Node" of the workflow; the command is `/usr/local/bin/playwright-cli`.
- gh-aw redacts an address that is not `https` in a safe output, also one of `127.0.0.1`.
- State of the fork after the probe: `origin/master` at `e97f2a4`, whose tree is that of `5ca9960`. Issue 63 and pull request 64 are closed. The issues and pull requests of the earlier slices were not touched.

Gotchas:

- `pkill -f` with a pattern that is part of the own command line ends the shell that runs it. Stop a server by the process id of its start.
- A Chromium does not start inside the session sandbox: it cannot create its socket there. A headless one with a profile of its own runs outside it.
- `gh` prints its hint on `gh event listen` to the error stream of every call that reads a pull request; `probe.sh page` copies it into its output.
- The npm configuration of a machine may name another registry than the public one; a scratch install that is to stay public has to say so, and the permission system may refuse that.
- After the revert `probe.sh` is gone from the tree: run its `clean` first, then revert.

### Git State

`git diff --stat`:

```
 docs/improvements.md | 3 ++-
 1 file changed, 2 insertions(+), 1 deletion(-)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
?? docs/work/master/task-log/task-26-pr-page.png
?? docs/work/master/task-log/task-26-probe-screenshot-into-pull-request.md
```

HEAD is `e97f2a4`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code fd316c09-b0d0-4751-9f2a-e54ee958c3b9 (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/fd316c09-b0d0-4751-9f2a-e54ee958c3b9.jsonl
