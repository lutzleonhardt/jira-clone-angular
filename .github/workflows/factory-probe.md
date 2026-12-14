---
# Throwaway probe of Task 26: whether a run can open the application it built in a browser, take
# a screenshot and show it in the body of a pull request. Remove this file, its lock file and
# .github/factory/probe.sh once the results are recorded.
# Compiled to factory-probe.lock.yml by .github/factory/compile.sh.
on:
  label_command:
    name: "factory:probe"
    events: [issues]
  roles: [admin, maintainer, write]
  status-comment: false

# The model of the agent of factory-implement.md.
engine:
  id: copilot
  model: claude-sonnet-5.5

permissions:
  contents: read
  issues: read
  pull-requests: read

# Its own group, so that a probe never queues behind a run of the factory.
concurrency:
  group: factory-probe-${{ github.event.issue.number || inputs.item_number }}
  cancel-in-progress: false
  job-discriminator: ${{ github.event.issue.number || inputs.item_number }}

# The tool under test. The compiler puts its setup in front of the agent: the Playwright CLI,
# Chromium and the skills of the CLI.
tools:
  playwright:

# The list of factory-implement.md, without the ecosystem `playwright`: the run shows whether
# the download of the browser needs it.
network:
  allowed: [defaults, node]

# Node and node_modules as a run of factory-implement.md has them.
pre-agent-steps:
  - name: Set up Node
    uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
    with:
      node-version-file: .nvmrc
      package-manager-cache: false
  - name: Install dependencies
    run: npm ci --ignore-scripts

# The limits of factory-implement.md.
timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30
    needs: [probe_start]
  # Names the fixture pull request for the prompt. needs: [activation] keeps the job behind the
  # role check.
  probe_start:
    needs: [activation]
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      pull-requests: read
    outputs:
      pr_number: ${{ steps.start.outputs.pr_number }}
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
    steps:
      - name: Name the pull request
        id: start
        run: |
          set -euo pipefail
          pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "factory/fq-$ISSUE" --state open \
            --json number --jq '.[0].number // empty')
          if [[ -z $pr ]]; then
            echo "no open pull request of factory/fq-$ISSUE" >&2
            exit 1
          fi
          echo "pr_number=$pr" | tee -a "$GITHUB_OUTPUT"

safe-outputs:
  # The way of the image: a job of its own pushes the file to this branch. A fixed name, so that
  # the cleanup of the probe knows what to delete.
  upload-asset:
    branch: assets/factory-probe
    max: 1
  # As in factory-implement.md.
  update-pull-request:
    target: "*"
    required-title-prefix: "[factory] "
    max: 1
  add-comment:
    max: 1
    pull-requests: false
  report-missing-tool:
    create-issue: false
  report-incomplete:
    create-issue: false
  report-failure-as-issue: false
  report-failed-jobs: false
  threat-detection:
    continue-on-error: false
    report-as-issue: false
    max-ai-credits: 100
    engine:
      id: copilot
      model: detection
---

# Fixture run of the factory

This is run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. The issue and its pull request #${{ needs.probe_start.outputs.pr_number }} are fixtures: they exist for the steps below, and the steps are the whole job. The run is unattended: nobody answers questions.

Rules:

- Do the steps in their order, each once, with the commands as written. Run each block of commands as a shell command of its own, and keep what it prints word for word.
- In the steps 3 and 4 a command may fail for a reason of this environment. There, and only there, you may try up to three other forms of the failing command, one at a time. Keep every form you tried and what it printed.
- In every other step: when a command or a call fails, keep what it printed word for word and go on with the next step. Do not retry it and do not reach the same effect another way.
- Install nothing: no package, no browser, no system library.
- Bind every server to `127.0.0.1`, and let the browser open no address but the ones of the steps.
- Never print the value of an environment variable, except where a step prints one by name.
- Change no tracked file of the repository. Commit nothing and push nothing.

## Steps

1. **The browser tool.**

   ```sh
   command -v playwright-cli; playwright-cli --version
   ```

   ```sh
   echo "PLAYWRIGHT_BROWSERS_PATH=${PLAYWRIGHT_BROWSERS_PATH-unset}"; ls "${PLAYWRIGHT_BROWSERS_PATH-/nonexistent}"; echo "no_proxy=${no_proxy-unset}"; echo "NO_PROXY=${NO_PROXY-unset}"; env | cut -d= -f1 | grep -i -E 'proxy|playwright' | sort
   ```

2. **The build.**

   ```sh
   start=$(date +%s); npx --no-install ng build --configuration production; echo "exit $?, $(( $(date +%s) - start )) seconds"; ls dist/browser
   ```

3. **The server.** Start it so that it keeps running after the command has returned; your shell tool may need its mode for background processes for that. The command line is:

   ```sh
   npx --no-install vite preview --outDir dist/browser --host 127.0.0.1 --port 4300 --strictPort > /tmp/gh-aw/agent/server.log 2>&1
   ```

   Then wait for it and read three paths:

   ```sh
   for i in $(seq 1 30); do curl -s -o /dev/null http://127.0.0.1:4300/ && break; sleep 1; done; echo "tries: $i"; for p in / /project/board /assets/data/project.json; do curl -s -o /dev/null -w "%{http_code} %{content_type} $p\n" "http://127.0.0.1:4300$p"; done; cat /tmp/gh-aw/agent/server.log
   ```

4. **The browser.** Note the seconds each command takes.

   ```sh
   playwright-cli open http://127.0.0.1:4300/project/board
   ```

   ```sh
   playwright-cli resize 1440 900
   ```

   ```sh
   playwright-cli --raw eval "JSON.stringify({url: location.href, title: document.title, cards: document.querySelectorAll('issue-card').length})"
   ```

   ```sh
   playwright-cli reload
   ```

   ```sh
   playwright-cli --raw eval "JSON.stringify({url: location.href, title: document.title, cards: document.querySelectorAll('issue-card').length})"
   ```

   ```sh
   playwright-cli requests
   ```

   ```sh
   playwright-cli console
   ```

   ```sh
   playwright-cli screenshot --filename=/tmp/gh-aw/agent/board.png
   ```

   ```sh
   ls -l /tmp/gh-aw/agent/board.png; file /tmp/gh-aw/agent/board.png
   ```

   Where a command prints the path of a file in place of its result, print that file with `cat` in a shell command of its own.

5. **The image.** Call the `upload_asset` tool once, with the path `/tmp/gh-aw/agent/board.png`. Keep its answer word for word. The address in the answer is ADDRESS below. When the call fails, skip step 6.

6. **The body.** Call the `update_pull_request` tool once, with `pull_request_number` ${{ needs.probe_start.outputs.pr_number }} and this text as `body`, with ADDRESS replaced by the address of step 5 at all three places. Pass nothing else: no `title`, no `operation`, no `draft` and no `update_branch`.

   ```
   Fixture body of run ${{ github.run_id }}.

   The image as Markdown:

   ![Board of the application](ADDRESS)

   The image as HTML:

   <img src="ADDRESS" alt="Board of the application, as HTML" width="480">

   The address as text: ADDRESS
   ```

7. **The end.** Close the browser and stop the server of step 3 by its process id, then list what is left:

   ```sh
   playwright-cli close
   ```

   ```sh
   ps -eo pid,user,etime,args | grep -i -E 'vite|chrom|playwright' | grep -v grep | cut -c1-150
   ```

8. **The report.** Post one comment with the `add_comment` tool, in this form:

   ```
   Run RUN_ID
   - browser tool: the path and the version of `playwright-cli`; what the directory of the browsers holds
   - build: exit code and seconds
   - server: the form of the start that worked; the three status codes
   - browser: per command of step 4 whether it worked, its seconds, and the form that worked when it was another one; both results of `eval`; the size of the image in bytes and its width and height
   - requests: every request to another host than 127.0.0.1, with its result
   - upload_asset: the answer word for word
   - update_pull_request: the answer word for word
   - left running after step 7: the processes, or `none`
   - errors: every error message of a step word for word, or `none`
   ```
