---
# Throwaway probe before the spec of the second slice: can a run start a subagent, and do
# runs that the workflow dispatches itself pass the role check over two hops? Remove this
# file, its lock file and .github/factory/probe.sh once the results are recorded.
# Compiled to factory-probe.lock.yml by .github/factory/compile.sh.
on:
  label_command:
    name: "factory:probe"
    events: [issues]
  roles: [admin, maintainer, write]
  status-comment:
    issues: true
    pull-requests: false

engine: copilot

permissions:
  contents: read
  issues: read
  pull-requests: read

# Its own group, so that a probe never queues behind factory-implement. The dispatched runs
# resolve the group through item_number and wait for the run that started them.
concurrency:
  group: factory-probe-${{ github.event.issue.number || inputs.item_number }}
  cancel-in-progress: false
  job-discriminator: ${{ github.event.issue.number || inputs.item_number }}

# The same list as factory-implement.md, although the probe needs no npm: with `defaults`
# alone the compiler starts Copilot CLI with --allow-all-tools instead of the four
# --allow-tool entries a real run gets, and the subagent probe would test other permissions.
network:
  allowed: [defaults, node]

timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30
  # Starts the next run of the chain: A (label) -> B -> C. The hop counter in aw_context is
  # the only guard against an endless chain: every combination of event and hop other than
  # the two handled below ends without a dispatch.
  chain:
    needs: [activation, safe_outputs]
    # Lets the job run although detection did not succeed; see label_finish in
    # factory-implement.md for the price.
    detection-gate: status-only
    # activation is skipped when the role check denies the run, so a denied run dispatches nothing.
    if: always() && needs.activation.result == 'success'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      actions: write
    env:
      GH_TOKEN: ${{ github.token }}
      # The context this run received. The input and not the output aw_context of
      # activation: the compiler refuses that output to a status-only job.
      INBOUND: ${{ inputs.aw_context || '{}' }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
      ACTOR: ${{ github.actor }}
      LABEL: ${{ github.event.label.name }}
    steps:
      - name: Dispatch the next hop
        run: |
          hop=$(jq -r '.probe_hop // "0"' <<<"$INBOUND")
          case "$GITHUB_EVENT_NAME:$hop" in
            issues:0)
              # The labeled run builds the context by hand. trigger_label makes the role check
              # validate actor instead of the bot; event_type, item_type and item_number let
              # the comment steps of a dispatched run find the issue.
              ctx=$(jq -nc --arg run_id "$GITHUB_RUN_ID" --arg repo "$GITHUB_REPOSITORY" \
                --arg workflow_id "$GITHUB_WORKFLOW_REF" --arg actor "$ACTOR" \
                --arg label "$LABEL" --arg issue "$ISSUE" \
                '{run_id: $run_id, repo: $repo, workflow_id: $workflow_id, actor: $actor,
                  event_type: "issues", trigger_label: $label, item_type: "issue",
                  item_number: $issue, probe_hop: "1"}')
              ;;
            workflow_dispatch:1)
              # A dispatched run passes on what it received.
              ctx=$(jq -c '.probe_hop = "2"' <<<"$INBOUND")
              ;;
            *)
              echo "event $GITHUB_EVENT_NAME, hop $hop: the chain ends here"
              exit 0
              ;;
          esac
          echo "dispatching with aw_context: $ctx"
          gh workflow run factory-probe.lock.yml --repo "$GITHUB_REPOSITORY" \
            -f item_number="$ISSUE" -f aw_context="$ctx"

safe-outputs:
  add-comment:
    max: 1
    pull-requests: false
  messages:
    append-only-comments: true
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

# Factory probe

This is probe run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. It finds out whether you can start subagents in this environment. The run is unattended: nobody answers questions. Do not create, change or delete any file.

## Steps

1. Note the names of all tools you have.
2. Check whether one of them starts a subagent. In Copilot CLI that tool is usually called `task`. If you have no such tool, go straight to the report.
3. Start a subagent of a built-in agent type with exactly this prompt: `Read package.json in the repository root and return the version of @angular/core. Do nothing else.`
4. Start the custom agent `probe-reviewer` as a subagent with exactly this prompt: `Read .nvmrc in the repository root and return its content.`

Make each of the two calls once. When a call fails or is refused, keep the error message and go on: do not retry, and do not do the job of a subagent yourself. Do not read `package.json`, `.nvmrc` or the definition file of an agent yourself.

## Report

Post exactly one comment on the issue with the `add_comment` tool, in this form:

```
Probe run RUN_ID
- Tools: the tool names, separated by commas
- Subagent tool: its name, or "none"
- Built-in subagent: the agent type you chose, then what it returned word for word, or the error message
- probe-reviewer: what it returned word for word, or the error message
```

Report only what happened in this run. A subagent that did not start is a valid result.

## agent: `probe-reviewer`
---
description: Read-only helper of the factory probe
model: claude-haiku-5.5
---
You are a read-only helper. Do the one job you are given and change nothing.

End your answer with a line of its own: `marker: heron-42`
