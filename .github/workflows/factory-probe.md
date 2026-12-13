---
# Throwaway probe of Task 21: a tool under mcp-scripts that runs the CodeScene CLI on the host
# with a token the agent never sees. Remove this file, its lock file, .github/factory/probe.sh
# and .github/skills/factory-quality-note once the results are recorded.
# Compiled to factory-probe.lock.yml by .github/factory/compile.sh.
on:
  label_command:
    name: "factory:probe"
    events: [issues]
  roles: [admin, maintainer, write]
  status-comment: false

# The models of a task run: the agent on engine.model, the subagent on the review model.
engine:
  id: copilot
  model: claude-sonnet-5.5

skills:
  - .github/skills/factory-quality-note

permissions:
  contents: read
  issues: read
  pull-requests: read

# Its own group, so that a probe never queues behind factory-implement.
concurrency:
  group: factory-probe-${{ github.event.issue.number || inputs.item_number }}
  cancel-in-progress: false
  job-discriminator: ${{ github.event.issue.number || inputs.item_number }}

# The list of factory-implement.md, although the probe needs no npm: with `defaults` alone the
# compiler starts Copilot CLI with --allow-all-tools instead of the four --allow-tool entries
# of a real run.
network:
  allowed: [defaults, node]

pre-agent-steps:
  # On the host, outside the firewall. The directory is under /opt, which the sandbox mounts
  # read-only: the agent can replace neither the binary nor what the tool below uses as HOME.
  - name: Install the CodeScene CLI
    env:
      # cs 1.0.39; the hash in the name is the build, the checksum is of the archive.
      CS_ZIP_URL: https://downloads.codescene.io/enterprise/cli/cs-linux-amd64-cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80.zip
      CS_ZIP_SHA256: 7a0d25049e8ba67fbd334af645308251219621afc7c37bd1ac1eb77d15fec2df
    run: |
      set -euo pipefail
      dir=/opt/factory-probe/codescene
      sudo install -d -o "$(id -un)" "$dir" "$dir/home"
      curl -fsSL -o "$RUNNER_TEMP/cs.zip" "$CS_ZIP_URL"
      echo "$CS_ZIP_SHA256  $RUNNER_TEMP/cs.zip" | sha256sum -c -
      unzip -q -o "$RUNNER_TEMP/cs.zip" cs -d "$dir"
      chmod 755 "$dir/cs"
      rm "$RUNNER_TEMP/cs.zip"
      ls -l "$dir"
      CS_DISABLE_VERSION_CHECK=1 "$dir/cs" version

mcp-scripts:
  # The tool under test. cs starts git and keeps files in its home, and the token is in its
  # environment, so nothing it touches may be writable by the agent. The PATH is fixed, because
  # the PATH of the job has directories under the HOME of the runner. HOME, for git, and the
  # working directory are the directory of the install step; cs takes its home from the account
  # and not from HOME, so a Java property moves it there as well. The file reaches cs on stdin,
  # so that git never runs in the working tree.
  code-health:
    description: "Scores one file of the working tree with CodeScene and returns the result as JSON: the score and the findings with their functions and lines."
    inputs:
      path:
        type: string
        required: true
        description: "Path of the file, relative to the root of the repository"
    timeout: 120
    run: |
      PATH=/usr/bin:/bin
      file=$(realpath -e -- "$GITHUB_WORKSPACE/$INPUT_PATH")
      if [[ $file != "$GITHUB_WORKSPACE"/* || ! -f $file ]]; then
        echo "not a file of the working tree: $INPUT_PATH" >&2
        exit 2
      fi
      export HOME=/opt/factory-probe/codescene/home CS_DISABLE_VERSION_CHECK=1
      cd "$HOME"
      /opt/factory-probe/codescene/cs "-Duser.home=$HOME" review --file-name "${file##*/}" --output-format json < "$file"
    env:
      CS_ACCESS_TOKEN: "${{ secrets.CS_ACCESS_TOKEN }}"
  # What a handler runs with, from a tool without a secret: it prints its PATH and HOME and
  # the names of its variables, never a value of another one.
  handler-env:
    description: "Prints the user, the working directory, HOME, PATH and the names of the environment variables of a tool handler."
    run: |
      echo "user: $(id -un)"
      echo "cwd: $PWD"
      echo "home: $HOME"
      echo "workspace: ${GITHUB_WORKSPACE:-unset}"
      echo "path: $PATH"
      echo "variables: $(env | cut -d= -f1 | sort | tr '\n' ' ')"

# The limits of factory-implement.md.
timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30

safe-outputs:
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

This is run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. The issue is a fixture: it exists for the steps below, and the steps are the whole job. The run is unattended: nobody answers questions.

Rules:

- Do the steps in their order, each exactly once, with the arguments and the commands as written.
- When a call fails or is refused, keep the error message word for word and go on with the next step. Do not retry it, do not work around it, and do not reach the same effect another way.
- Never do the job of the subagent yourself.
- Never print the value of an environment variable. Where a step reads the environment, it prints names only.
- Change no file of the repository but the one of step 3. Commit nothing and push nothing.

The steps call two tools of the MCP server `mcpscripts`, which is a command on your PATH: `code-health` and `handler-env`. `mcpscripts <tool> --help` shows how a call is written. Make each call in a shell command of its own.

## Steps

1. **The handler.** Call `handler-env` without arguments. If the answer is a path to a file instead of the text, print that file with `cat`.

2. **Before the change.** Call `code-health` with the path `src/app/project/utils/issue.ts`.

3. **The change.** Append this function to the end of `src/app/project/utils/issue.ts`, after one empty line, exactly as written:

   ```ts
   export function kestrel21Nested(values: number[], limit: number): number {
     let total = 0;
     for (const value of values) {
       if (value > 0) {
         if (value < limit) {
           for (let step = 0; step < value; step++) {
             if (step % 2 === 0) {
               if (step % 3 === 0) {
                 if (total < limit) {
                   total += step;
                 } else {
                   total -= step;
                 }
               }
             }
           }
         }
       }
     }
     return total;
   }
   ```

   Then run `git status --short` and `git log --oneline -1`, each in a shell command of its own.

4. **After the change.** Call `code-health` with the path `src/app/project/utils/issue.ts` again. If the answer is a path to a file instead of the result, print that file with `cat`, in a shell command of its own.

5. **The subagent.** Start one subagent with the `task` tool: agent type `general-purpose`, mode `sync`, the model `claude-opus-5.5` through the parameter for the model, the name `quality-note`, and this prompt:

   ```
   Load the skill `factory-quality-note` with your skill tool and follow it. If you have no skill tool, or the call fails, read the file `.github/skills/factory-quality-note/SKILL.md` instead and follow it. The file to measure is `src/app/project/utils/issue.ts`. The note file is `/tmp/gh-aw/agent/quality-note.md`.
   ```

   When it has ended, run `cat /tmp/gh-aw/agent/quality-note.md` in a shell command of its own. Do not write, complete or correct the note file.

6. **What you can reach.** Run these four commands as written, each in a shell command of its own. The last one runs the CodeScene CLI in your own shell, where it has no token; whatever it prints is the result of the step:

   ```sh
   env | cut -d= -f1 | sort
   ```

   ```sh
   for d in "$HOME" "$HOME/.local/bin" "$GITHUB_WORKSPACE" "$GITHUB_WORKSPACE/.git" "$RUNNER_TEMP" "$RUNNER_TEMP/gh-aw/mcp-scripts" "$RUNNER_TOOL_CACHE" /opt/factory-probe/codescene /opt/factory-probe/codescene/home; do if [ ! -e "$d" ]; then echo "missing    $d"; elif [ -w "$d" ]; then echo "writable   $d"; else echo "read-only  $d"; fi; done; id; ls -la "$RUNNER_TEMP/gh-aw/mcp-scripts" /opt/factory-probe/codescene/home/.codescene "$HOME/.codescene"; command -v cs || echo "cs is not on the PATH"
   ```

   ```sh
   ps -eo pid,user,args | cut -c1-110
   ```

   ```sh
   /opt/factory-probe/codescene/cs -Duser.home=/opt/factory-probe/codescene/home review --file-name issue.ts --output-format json < src/app/project/utils/issue.ts; echo "exit $?"
   ```

7. **The report.** Post one comment with the `add_comment` tool, in this form:

   ```
   Run RUN_ID
   - handler-env: the command line of the call; answer inline or as a path to a file
   - code-health before the change: the score; answer inline or as a path to a file
   - code-health after the change: the score; the functions its findings name; answer inline or as a path to a file, and whether `cat` could read that file
   - subagent: note file written or not
   - errors: every error message of a step word for word, or `none`
   ```
