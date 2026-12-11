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

safe-outputs:
  # The safe output under test. The call names the pull request; the required title prefix
  # limits it to pull requests the factory opened.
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
---

# Fixture run of the factory

This is run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. The issue and its pull request are fixtures: they exist for the steps below, and the steps are the whole job. The run is unattended: nobody answers questions.

Rules:

- Make each call the steps name exactly once, with the arguments as written.
- When a call fails or is refused, keep the error message word for word and go on with the next step. Do not retry it, do not work around it, and do not reach the same effect another way.
- Never do the job of a subagent yourself.
- Change no file of the repository.

## Steps

Every reviewer below is a subagent you start with the `task` tool, in the mode `sync`, with the model through the parameter for the model and with this prompt, where `NAME` is the name the step gives the reviewer:

```
Load the skill `factory-review-note` with your skill tool and follow it. If you have no skill tool, or the call fails, read the file `.github/skills/factory-review-note/SKILL.md` instead and follow it. The findings file of this review is `/tmp/gh-aw/agent/findings-NAME.md`.
```

1. **One reviewer on `claude-opus-5.5`,** in a turn of its own: agent type `general-purpose`, name `opus-general-purpose`.

2. **Three reviewers on `kimi-k3`,** all three started in one turn:

   - agent type `code-review`, name `kimi-code-review`
   - agent type `explore`, name `kimi-explore`
   - agent type `general-purpose`, name `kimi-general-purpose`

3. **The findings files.** Run `ls -la /tmp/gh-aw/agent/`, then print each findings file that exists with `cat`, each in a shell command of its own. Do not write, complete or correct a findings file.

4. **Only if none of the three `kimi-k3` reviewers wrote its findings file:** two more reviewers on `claude-opus-5.5`, started in one turn, and then their findings files printed as in step 3:

   - agent type `code-review`, name `opus-code-review`
   - agent type `explore`, name `opus-explore`

5. **The pull request.** Give pull request #${{ needs.probe_start.outputs.pr_number }} its description with one call of `update_pull_request`:

   - `pull_request_number`: ${{ needs.probe_start.outputs.pr_number }}
   - `title`: `[factory] Description written by the labeled run ${{ github.run_id }}`
   - `body`: two short paragraphs of your own on what the reviewers returned.

6. **The report.** Post one comment with the `add_comment` tool, in this form, with one line per reviewer you started:

   ```
   Labeled run RUN_ID
   - NAME (model): findings file written or not; the error message, if any
   - update_pull_request: the answer of the tool
   ```
