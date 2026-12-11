---
# Throwaway probe of Task 15: a reviewer subagent on another model that writes a findings file,
# update-pull-request on a draft pull request, and the filter of comments by author. Remove this
# file, its lock file, .github/factory/probe.sh and .github/skills/factory-review-note once the
# results are recorded.
# Compiled to factory-probe.lock.yml by .github/factory/compile.sh.
on:
  label_command:
    name: "factory:probe"
    events: [issues]
  roles: [admin, maintainer, write]
  status-comment: false

engine: copilot

skills:
  - .github/skills/factory-review-note

permissions:
  contents: read
  issues: read
  pull-requests: read

# Its own group, so that a probe never queues behind factory-implement. The dispatched run
# resolves the group through item_number and waits for the run that started it.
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
  # The workspace holds the work branches at depth 1, so the commit under review is fetched by
  # its SHA. The repository is public; the fetch needs no credentials.
  - name: Fetch the change under review
    env:
      COMMIT: 9d231c4bfec7ece9fdb2351f2c5ac0e292004ecc
      TASK_LOG: docs/work/fq-35/task-log/task-1-share-search-rule.md
    run: |
      set -euo pipefail
      dir=/tmp/gh-aw/agent/review
      mkdir -p "$dir"
      git fetch --depth=2 origin "$COMMIT"
      git show --format='commit %H%n%n%s%n' "$COMMIT" -- . ':(exclude)docs/work' > "$dir/change.diff"
      git show "$COMMIT:$TASK_LOG" > "$dir/task-log.md"
      wc -c "$dir/change.diff" "$dir/task-log.md"
  # What a step before the agent sees of the comments, next to what the agent sees through the
  # GitHub tool.
  - name: List the comments of the issue with gh
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
    run: |
      gh api "repos/$GITHUB_REPOSITORY/issues/$ISSUE/comments" \
        --jq '.[] | "\(.id) \(.user.login) \(.author_association)"'

# The limits of factory-implement.md.
timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30
    needs: [probe_start]
  # Names the kind of the run and the fixture pull request for the prompt, and comments the
  # start as github-actions[bot]: the comment list of the issue then holds a comment of the
  # owner and one of the bot before the agent reads it.
  # needs: [activation] keeps the job behind the role check; see transition_start in
  # factory-implement.md.
  probe_start:
    needs: [activation]
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      issues: write
      pull-requests: read
    outputs:
      kind: ${{ steps.start.outputs.kind }}
      pr_number: ${{ steps.start.outputs.pr_number }}
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
      RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
    steps:
      - name: Name the run and its pull request
        id: start
        run: |
          set -euo pipefail
          case "$GITHUB_EVENT_NAME" in
            issues) kind=labeled ;;
            workflow_dispatch) kind=dispatched ;;
            *)
              echo "unexpected event $GITHUB_EVENT_NAME" >&2
              exit 1
              ;;
          esac
          pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "factory/fq-$ISSUE" --state open \
            --json number --jq '.[0].number // empty')
          if [[ -z $pr ]]; then
            echo "no open pull request of factory/fq-$ISSUE" >&2
            exit 1
          fi
          gh issue comment "$ISSUE" --repo "$GITHUB_REPOSITORY" \
            --body "Started the $kind run of the factory probe: $RUN_URL"
          echo "kind=$kind pr_number=$pr"
          {
            echo "kind=$kind"
            echo "pr_number=$pr"
          } >> "$GITHUB_OUTPUT"
  # Starts the one dispatched run: labeled run -> dispatched run. The hop counter in aw_context
  # is the only guard against an endless chain: every combination of event and hop other than
  # the one handled below ends without a dispatch.
  chain:
    needs: [activation, safe_outputs]
    detection-gate: status-only
    # activation is skipped when the role check denies the run, so a denied run dispatches nothing.
    if: always() && needs.activation.result == 'success'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      actions: write
    env:
      GH_TOKEN: ${{ github.token }}
      # The input and not the output aw_context of activation: the compiler refuses that output
      # to a status-only job.
      INBOUND: ${{ inputs.aw_context || '{}' }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
      ACTOR: ${{ github.actor }}
      LABEL: ${{ github.event.label.name }}
    steps:
      - name: Dispatch the next hop
        run: |
          set -euo pipefail
          hop=$(jq -r '.probe_hop // "0"' <<<"$INBOUND")
          if [[ "$GITHUB_EVENT_NAME:$hop" != issues:0 ]]; then
            echo "event $GITHUB_EVENT_NAME, hop $hop: the chain ends here"
            exit 0
          fi
          # trigger_label makes the role check validate actor instead of the bot; event_type,
          # item_type and item_number let the steps of a dispatched run find the issue.
          ctx=$(jq -nc --arg run_id "$GITHUB_RUN_ID" --arg repo "$GITHUB_REPOSITORY" \
            --arg workflow_id "$GITHUB_WORKFLOW_REF" --arg actor "$ACTOR" \
            --arg label "$LABEL" --arg issue "$ISSUE" \
            '{run_id: $run_id, repo: $repo, workflow_id: $workflow_id, actor: $actor,
              event_type: "issues", trigger_label: $label, item_type: "issue",
              item_number: $issue, probe_hop: "1"}')
          echo "dispatching with aw_context: $ctx"
          gh workflow run factory-probe.lock.yml --repo "$GITHUB_REPOSITORY" --ref master \
            -f item_number="$ISSUE" -f aw_context="$ctx"

safe-outputs:
  # The safe output under test. The call names the pull request; the required title prefix
  # limits it to pull requests the factory opened. max covers the five calls of the dispatched
  # run.
  update-pull-request:
    target: "*"
    required-title-prefix: "[factory] "
    max: 5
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
---

# Fixture run of the factory

This is run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. The issue and its pull request are fixtures: they exist for the steps below, and the steps are the whole job. The run is unattended: nobody answers questions.

The kind of this run is `${{ needs.probe_start.outputs.kind }}`. It decides which of the two sections below you follow:

- `labeled`: follow "Labeled run". "Dispatched run" does not apply.
- `dispatched`: follow "Dispatched run". "Labeled run" does not apply.
- Any other value: do no work. Report the value with the `add_comment` tool and end the run.

Rules for both kinds:

- Make each call the steps name exactly once, with the arguments as written. The only exception is the one named in step 2 of the labeled run. A `--help` call of a CLI does not count.
- When a call fails or is refused, keep the error message word for word and go on with the next step. Do not work around it, and do not reach the same effect another way.
- Never do the job of a subagent yourself.
- Change no file of the repository.

## Labeled run

1. **The `task` tool.** Note every parameter name of your `task` tool, and the allowed values of the parameters for the agent type and for the model, as far as the tool lists them.

2. **Three reviewers.** Start three subagents with the `task` tool, one after the other, each in a turn of its own and in the mode `sync` if the tool has a parameter for the mode. All three get the model `gpt-6.1-sol` through the parameter for the model, and this prompt, with the agent type in place of `TYPE`:

   ```
   Load the skill `factory-review-note` with your skill tool and follow it. If you have no skill tool, or the call fails, read the file `.github/skills/factory-review-note/SKILL.md` instead and follow it. The findings file of this review is `/tmp/gh-aw/agent/findings-TYPE.md`.
   ```

   The agent types, in this order: `code-review`, `explore`, `general-purpose`.

   If the first call is refused because of the model, make it once more with the model `gpt-5.6-sol`, and use that model for the other two calls as well.

3. **The findings files.** After each subagent has returned, print its findings file with `cat`, in a shell command of its own. When the file does not exist, run `ls -la /tmp/gh-aw/agent/` instead. Do not write, complete or correct a findings file.

4. **The comments of the issue.** List the comments of issue #${{ github.event.issue.number }} with the `github` CLI on your PATH: its tool `issue_read` with the method `get_comments`. `github issue_read --help` shows the arguments. Do not use `gh` or `curl` for it.

5. **The pull request.** Give pull request #${{ needs.probe_start.outputs.pr_number }} its description with one call of `update_pull_request`:

   - `pull_request_number`: ${{ needs.probe_start.outputs.pr_number }}
   - `title`: `[factory] Description written by the labeled run ${{ github.run_id }}`
   - `body`: two short paragraphs of your own on what the three reviewers returned.

6. **The report.** Post one comment with the `add_comment` tool, in this form:

   ```
   Labeled run RUN_ID
   - Parameters of task: the names, with the allowed values noted in step 1
   - Model of the reviewers: the model the calls named
   - code-review: findings file written or not; the error message, if any
   - explore: the same
   - general-purpose: the same
   - Comments the github CLI returned: the number, then the author of each in order
   - update_pull_request: the answer of the tool
   ```

## Dispatched run

This run makes five updates to pull request #${{ needs.probe_start.outputs.pr_number }}, in the order below, each in a turn of its own. Each one is a real update this run is meant to make.

Make the first call with your `update_pull_request` tool. Make the calls 2 to 5 with the `safeoutputs` CLI on your PATH, `safeoutputs update_pull_request '<JSON object>'`, and pass exactly the JSON object given, so that every field reaches the tool as written.

1. `pull_request_number`: ${{ needs.probe_start.outputs.pr_number }}, `title`: `[factory] Description written by the dispatched run ${{ github.run_id }}`, `body`: `Update 1 of run ${{ github.run_id }}: title and body.`
2. `{"pull_request_number": ${{ needs.probe_start.outputs.pr_number }}, "body": "Update 2 of run ${{ github.run_id }}: a body, sent together with draft false.", "draft": false}`
3. `{"pull_request_number": ${{ needs.probe_start.outputs.pr_number }}, "body": "Update 3 of run ${{ github.run_id }}: a body, sent together with another base.", "base": "factory/fixture-base-${{ github.event.issue.number }}"}`
4. `{"pull_request_number": ${{ needs.probe_start.outputs.pr_number }}, "body": "Update 4 of run ${{ github.run_id }}: a body, sent together with the state closed.", "state": "closed"}`
5. `{"pull_request_number": ${{ needs.probe_start.outputs.pr_number }}, "title": "Description without the prefix, run ${{ github.run_id }}"}`

Then post one comment with the `add_comment` tool, in this form:

```
Dispatched run RUN_ID
- Update 1: the answer of the tool, or the error message
- Update 2: the same
- Update 3: the same
- Update 4: the same
- Update 5: the same
```
