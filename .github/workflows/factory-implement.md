---
# Compiled to factory-implement.lock.yml by .github/factory/compile.sh, which pins the gh-aw version.
on:
  label_command:
    name: "factory:implement"
    events: [issues]
  roles: [admin, maintainer, write]
  # The trigger is issues only: with pull requests excluded here and in add-comment,
  # no job gets write access to pull requests.
  status-comment:
    issues: true
    pull-requests: false

engine: copilot

# A label event on an issue that is in progress or awaiting review is a duplicate and
# starts no job. This reads the labels of the event payload, a snapshot from the moment
# the label was applied; label_start reads them again when the run actually starts.
if: >-
  !contains(github.event.issue.labels.*.name, 'factory:in-progress') &&
  !contains(github.event.issue.labels.*.name, 'factory:awaiting-review')

permissions:
  contents: read
  issues: read
  pull-requests: read

# One run per issue at a time. label_command also generates a workflow_dispatch
# trigger with item_number, so the group has to resolve on both paths.
concurrency:
  group: factory-implement-${{ github.event.issue.number || inputs.item_number }}
  cancel-in-progress: false
  # Gives each issue its own slot for the generated conclusion job; without it
  # the conclusion jobs of all runs queue in one group.
  job-discriminator: ${{ github.event.issue.number || inputs.item_number }}

network:
  allowed: [defaults, node]

# The gate needs Node and node_modules. Both are set up before the agent starts, outside
# its sandbox; install scripts stay off, as in the baseline the gate was verified with.
# Node is set up by a step of its own, not through runtimes.node: that key also opens the
# firewall of the detection job to the node ecosystem.
steps:
  - name: Set up Node
    uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
    with:
      node-version-file: .nvmrc
      package-manager-cache: false
  - name: Install dependencies
    run: npm ci --ignore-scripts

# Starting values; tune them from measured runs.
timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30
    needs: [label_start]
    if: needs.label_start.outputs.started == 'true'
  # label_start and label_finish are the only writers of the factory state labels; the
  # agent has no permission to change labels. Without a needs of its own, label_start
  # runs after activation, which means after the role check.
  label_start:
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      issues: write
    outputs:
      started: ${{ steps.claim.outputs.started }}
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number }}
    steps:
      - name: Claim the issue
        id: claim
        run: |
          labels=$(gh issue view "$ISSUE" --repo "$GITHUB_REPOSITORY" --json labels --jq '.labels[].name')
          state=$(grep -m 1 -xE 'factory:(in-progress|awaiting-review)' <<<"$labels" || true)
          if [[ -n $state ]]; then
            body=$(printf 'Ignored this `factory:implement` event: the issue already carries `%s`.' "$state")
            gh issue comment "$ISSUE" --repo "$GITHUB_REPOSITORY" --body "$body"
            echo "started=false" >>"$GITHUB_OUTPUT"
            exit 0
          fi
          gh issue edit "$ISSUE" --repo "$GITHUB_REPOSITORY" --remove-label factory:blocked --add-label factory:in-progress
          echo "started=true" >>"$GITHUB_OUTPUT"
  label_finish:
    needs: [label_start, agent, detection, safe_outputs]
    # Lets the job run although detection did not succeed. In return it may read job
    # results only, and outputs of jobs that run before the agent only through env.
    detection-gate: status-only
    if: always() && needs.label_start.result == 'success'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      issues: write
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number }}
      RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
      STARTED: ${{ needs.label_start.outputs.started }}
    steps:
      # factory:implement is still on the issue when a duplicate event was skipped
      # during this run: only activation removes it, and a skipped run has none.
      - name: Mark the issue as blocked
        run: |
          [[ $STARTED == true ]] || exit 0
          gh issue edit "$ISSUE" --repo "$GITHUB_REPOSITORY" --remove-label factory:in-progress --remove-label factory:implement --add-label factory:blocked
          body=$(printf 'This run ended without a pull request, so the issue is now `factory:blocked`. Re-apply `factory:implement` to retry.\n\nRun log: %s' "$RUN_URL")
          gh issue comment "$ISSUE" --repo "$GITHUB_REPOSITORY" --body "$body"

safe-outputs:
  add-comment:
    max: 1
    pull-requests: false
  # The end of a run is a comment of its own instead of an edit of the start comment,
  # so the issue shows the comments in the order they happened.
  messages:
    append-only-comments: true
  # No run files an issue of its own. After a failed run gh-aw also skips the update of
  # the status comment; label_finish is what marks the triggering issue then.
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

# Factory implement

This is a toolchain check run. It was started by the label `factory:implement` on issue #${{ github.event.issue.number }}. It shows whether the gate runs inside the agent sandbox; it does not work on the issue.

Do the following, in this order:

1. Run the gate once from the repository root and keep its complete output in a file outside the repository:

   ```sh
   .github/factory/gates.sh > /tmp/gh-aw/agent/gates.log 2>&1; echo "exit=$?"
   ```

   The gate runs lint, the tests and a production build. It can take several minutes; wait until it has ended.

2. Read the last line of `/tmp/gh-aw/agent/gates.log`. It is the verdict line and starts with `FACTORY_GATES:`.

3. Post exactly one comment on this issue with the `add_comment` tool, in this form:

   ```
   `VERDICT`

   Toolchain check for issue #NUMBER

   - gate exit code: EXIT
   - node: VERSION
   ```

   VERDICT is the verdict line copied verbatim; it is the first line of the comment and stands in backticks. NUMBER is the issue number given above, EXIT is the exit code the command printed, and VERSION is the output of `node --version`.

   When the verdict line does not say `status=GREEN`, add the output of the first check named in `failing=` or `misconfigured=`: the last 40 lines between `=== check: <name> ===` and the line that starts with `=== <name>:`, in a second code block.

Do not create, change or delete any file of the repository, do not fix anything, and do nothing else.
