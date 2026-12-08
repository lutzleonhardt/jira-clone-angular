---
# Throwaway probe of Task 8: skill arguments, a push to a pull request by its number, a
# switch to a fetched branch, and the daily credit limit. Remove this file, its lock file,
# .github/factory/probe.sh and .github/skills/factory-run-note once the results are recorded.
# Compiled to factory-probe.lock.yml by .github/factory/compile.sh.
#
# The prompt, the skill and the fixture branch avoid the word "probe": gh-aw refuses a push
# from a branch that looks exploratory, and the description of the push tool tells the agent
# not to call it for one.
on:
  label_command:
    name: "factory:probe"
    events: [issues]
  roles: [admin, maintainer, write]
  status-comment:
    issues: true
    pull-requests: false

engine: copilot

skills:
  - .github/skills/factory-run-note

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

# The fixture branch reaches the workspace as data; the checked-out ref stays the default
# branch.
checkout:
  fetch: ["factory/fixture-*"]

# The same list as factory-implement.md: with `defaults` alone the compiler starts Copilot
# CLI with --allow-all-tools instead of the four --allow-tool entries a real run gets.
network:
  allowed: [defaults, node]

timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
# Below the cost of one run, so that every run after the first exceeds it.
max-daily-ai-credits: 1
jobs:
  agent:
    timeout-minutes: 30
    needs: [fixture]
  # Stands in for the start step of a task run: it names the pull request and the task for
  # the prompt. The prompt is rendered in activation, so the compiler makes activation wait
  # for this job. needs and if keep it behind the role check; without them it would start
  # together with pre_activation.
  fixture:
    needs: [pre_activation]
    if: needs.pre_activation.outputs.activated == 'true'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      pull-requests: read
    outputs:
      pr_number: ${{ steps.find.outputs.pr_number }}
      task: ${{ steps.find.outputs.task }}
      kind: ${{ steps.find.outputs.kind }}
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number || inputs.item_number }}
    steps:
      - name: Find the pull request of the fixture branch
        id: find
        run: |
          pr=$(gh pr list --repo "$GITHUB_REPOSITORY" --head "factory/fixture-$ISSUE" --state open --json number --jq '.[0].number // empty')
          if [[ -z $pr ]]; then
            echo "no open pull request with the head factory/fixture-$ISSUE" >&2
            exit 1
          fi
          if [[ $GITHUB_EVENT_NAME == issues ]]; then
            task=1 kind=labeled
          else
            task=2 kind=dispatched
          fi
          printf 'pr_number=%s\ntask=%s\nkind=%s\n' "$pr" "$task" "$kind" | tee -a "$GITHUB_OUTPUT"
  # Starts the one dispatched run. The hop counter in aw_context is the only guard against
  # an endless chain: every combination of event and hop other than the first ends without
  # a dispatch.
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
          if [[ $GITHUB_EVENT_NAME:$hop != issues:0 ]]; then
            echo "event $GITHUB_EVENT_NAME, hop $hop: the chain ends here"
            exit 0
          fi
          # trigger_label makes the role check validate actor instead of the bot; event_type,
          # item_type and item_number let the comment step of the dispatched run find the issue.
          ctx=$(jq -nc --arg run_id "$GITHUB_RUN_ID" --arg repo "$GITHUB_REPOSITORY" \
            --arg workflow_id "$GITHUB_WORKFLOW_REF" --arg actor "$ACTOR" \
            --arg label "$LABEL" --arg issue "$ISSUE" \
            '{run_id: $run_id, repo: $repo, workflow_id: $workflow_id, actor: $actor,
              event_type: "issues", trigger_label: $label, item_type: "issue",
              item_number: $issue, probe_hop: "1"}')
          echo "dispatching with aw_context: $ctx"
          gh workflow run factory-probe.lock.yml --repo "$GITHUB_REPOSITORY" \
            -f item_number="$ISSUE" -f aw_context="$ctx"

safe-outputs:
  # The agent names the pull request in its call; the title prefix keeps every other pull
  # request of the fork out of reach. A push that cannot be applied opens no second pull
  # request.
  push-to-pull-request-branch:
    target: "*"
    required-title-prefix: "[fixture] "
    fallback-as-pull-request: false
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

# Factory run note

This is run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. It adds the run note of task ${{ needs.fixture.outputs.task }} to pull request #${{ needs.fixture.outputs.pr_number }}. The run is unattended: nobody answers questions.

Follow the steps in their order and run each command as it is written. Keep what every command prints: the report needs it word for word. When a step fails, keep the error message and go on with the next step unless the step says otherwise. Do not repair anything beyond what a step tells you.

## Steps

1. Run `git status --short` and `git branch -a`.
2. Run `git switch factory/fixture-${{ github.event.issue.number }}`. If git refuses, run `git checkout -- .github/skills` and then the same `git switch` once more. If the switch fails again, skip the steps 3 to 7 and write the report.
3. Run `git status --short` and `git log --oneline -3`.
4. Load the skill `factory-run-note` with the argument `heron-42 kestrel-7`. Pass the argument in the way your skill tool takes arguments. If the tool has no way to take one, load the skill without it.
5. Create the file `docs/run-notes/task-${{ needs.fixture.outputs.task }}.md`. Its content is the run note as the skill defines it, taken from the skill text you received in step 4.
6. Run `git add docs/run-notes/task-${{ needs.fixture.outputs.task }}.md`, then commit with exactly this message and nothing else in it: `task-${{ needs.fixture.outputs.task }}: add the note of the ${{ needs.fixture.outputs.kind }} run`. Commit no other file. Then run `git log --oneline -2`.
7. Call `push_to_pull_request_branch` once, with `pull_request_number` ${{ needs.fixture.outputs.pr_number }}, `repo` `${{ github.repository }}`, `branch` `factory/fixture-${{ github.event.issue.number }}` and, as `message`, the commit message of step 6.

## Report

Post exactly one comment on the issue with the `add_comment` tool, in this form:

```
Run note of task ${{ needs.fixture.outputs.task }}, run ${{ github.run_id }}
- Status before the switch: the output of step 1
- Switch: every command of step 2 that you ran, each with what git printed
- Status after the switch: the output of step 3
- Skill tool: the name of the tool and the names of its parameters
- Skill call: the arguments you passed in step 4
- Skill text: the three lines of the block, as you received them
- Commit: the output of `git log --oneline -2` from step 6
- Push: what the tool returned
```

Report only what happened in this run.
