---
# Compiled to factory-plan.lock.yml by .github/factory/compile.sh, which pins the gh-aw version.
on:
  label_command:
    name: "factory:plan"
    events: [issues]
  roles: [admin, maintainer, write]
  # As in factory-implement: transition_start and transition_end comment a run. Of gh-aw's
  # comments only the one after a new pull request or a push stays, for its usage footer.
  status-comment: false

engine: copilot

# A command applied while a run is active starts no job. This reads the labels of the event
# payload, a snapshot from the moment the label was applied; transition_start reads them
# again when the run actually starts.
if: "!contains(github.event.issue.labels.*.name, 'factory-status:running')"

permissions:
  contents: read
  issues: read
  pull-requests: read

# The group of factory-implement: one run per issue at a time, whichever command started it.
# label_command also generates a workflow_dispatch trigger with item_number, so the group has
# to resolve on both paths.
concurrency:
  group: factory-${{ github.event.issue.number || inputs.item_number }}
  cancel-in-progress: false
  # Keeps every waiting run, in the order of arrival. By default GitHub keeps only the
  # latest one and cancels the others.
  queue: max
  # Gives each issue its own slot for the generated conclusion job; without it
  # the conclusion jobs of all runs queue in one group.
  job-discriminator: ${{ github.event.issue.number || inputs.item_number }}

# The work branches reach the workspace as data: a later plan run switches to the one of its
# issue. The checked-out ref stays the default branch.
checkout:
  fetch: ["factory/fq-*"]

# A plan run needs neither Node nor node_modules. The node ecosystem stays allowed all the
# same: with defaults alone the compiler passes --allow-all-tools to the Copilot CLI.
network:
  allowed: [defaults, node]

# The limits of factory-implement.
timeout-minutes: 20
max-turns: 100
max-ai-credits: 300
jobs:
  agent:
    timeout-minutes: 30
    needs: [transition_start]
    if: needs.transition_start.outputs.kind == 'plan'
  # transition_start and transition_end are the only writers of the status labels; the agent
  # has no permission to change labels. Both call .github/factory/transition-run.mjs, which
  # decides with transitions.mjs.
  # needs: [activation] keeps transition_start behind the role check and behind the removal of
  # the command label, and lets a step of the agent job fill its outputs into the prompt.
  transition_start:
    needs: [activation]
    # Only a label starts a plan run. For a dispatched run the script decides the next task
    # run of a chain, which this workflow has no agent for: it would mark a run that never
    # works. Without this job the agent and transition_end are skipped as well.
    if: github.event_name == 'issues'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      contents: read
      issues: write
      pull-requests: read
    outputs:
      kind: ${{ steps.transition.outputs.kind }}
      plan_run: ${{ steps.transition.outputs.plan_run }}
      pr_number: ${{ steps.transition.outputs.pr_number }}
      head: ${{ steps.transition.outputs.head }}
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number }}
      RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
      COMMAND: ${{ github.event.label.name }}
    steps:
      # No ref: the commit this workflow file comes from, the head of the default branch. The
      # scripts never come from a work branch.
      - name: Check out the factory scripts
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          sparse-checkout: .github/factory
          persist-credentials: false
      - name: Decide and mark the start
        id: transition
        run: node .github/factory/transition-run.mjs start
  transition_end:
    needs: [activation, transition_start, agent, detection, safe_outputs]
    # Lets the job run although detection did not succeed. In return it may read job
    # results only, and outputs of jobs that run before the agent only through env.
    detection-gate: status-only
    # A run whose activation did not succeed, or that no label started, marks nothing.
    if: always() && needs.activation.result == 'success' && needs.transition_start.result == 'success'
    runs-on: ubuntu-slim
    timeout-minutes: 5
    permissions:
      contents: read
      issues: write
      pull-requests: read
    env:
      GH_TOKEN: ${{ github.token }}
      ISSUE: ${{ github.event.issue.number }}
      RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
      KIND: ${{ needs.transition_start.outputs.kind }}
      # The head of the work branch before the agent ran: a plan run counts only when the
      # branch has another head at its end.
      HEAD_BEFORE: ${{ needs.transition_start.outputs.head }}
    steps:
      - name: Check out the factory scripts
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          sparse-checkout: .github/factory
          persist-credentials: false
      - name: Decide and mark the end
        run: node .github/factory/transition-run.mjs end

safe-outputs:
  # How the first plan run of an issue hands over: one draft pull request from
  # factory/fq-<issue> to master, configured as in factory-implement. A run that cannot open
  # the pull request files no issue instead; it ends as blocked.
  create-pull-request:
    draft: true
    title-prefix: "[factory] "
    base-branch: master
    allowed-branches: ["factory/fq-*"]
    preserve-branch-name: true
    recreate-ref: true
    max: 1
    fallback-as-issue: false
  # How a later plan run hands over: one push on top of the work branch of the pull request,
  # which the call names. A push cannot target a pull request created in the same run, hence
  # the two ways. A push that cannot be applied opens no pull request instead.
  push-to-pull-request-branch:
    target: "*"
    required-title-prefix: "[factory] "
    max: 1
    fallback-as-pull-request: false
  # For the report of a run that stopped without handing over.
  add-comment:
    max: 1
    pull-requests: false
  # No run files an issue of its own; transition_end is what marks the triggering issue.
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

# Factory plan

This run works on issue #${{ github.event.issue.number }} of `${{ github.repository }}`. It is unattended: nobody answers questions.

The plan of this run is a fixed stand-in. The text of the issue is not part of the run, and you do not read it.

The kind of this plan run is `${{ needs.transition_start.outputs.plan_run }}`. It decides which of the two sections below is your work order:

- `first`: follow "First plan". "Later plan" does not apply.
- `later`: follow "Later plan". "First plan" does not apply.
- Any other value: do no work. Report the value with the `add_comment` tool and end the run.

## First plan

The issue has no pull request yet. Follow the steps in their order:

1. Run `git switch -c factory/fq-${{ github.event.issue.number }}`.
2. Create the file `docs/work/fq-${{ github.event.issue.number }}/plan.md`. Its content is the block under "Content of the first plan" below, copied exactly.
3. Stage that file by its path with `git add` and commit with the subject `docs: add the plan of issue ${{ github.event.issue.number }}`. Commit nothing else.
4. Call `create_pull_request` once, with the branch `factory/fq-${{ github.event.issue.number }}`, the title `Plan of issue ${{ github.event.issue.number }}` and, as the body, the sentence `Holds the plan of issue #${{ github.event.issue.number }}.`

Do not call `push_to_pull_request_branch`.

### Content of the first plan

```markdown
# Plan: stand-in for issue #${{ github.event.issue.number }}

A fixed plan of two trivial tasks, written by the plan run of the factory.

## Task 1: Add line 1 to the notes

Append the line `line 1` to the file `docs/work/fq-${{ github.event.issue.number }}/notes.txt`. Create the file when it does not exist. Change no other file.

## Task 2: Add line 2 to the notes

Append the line `line 2` to the file `docs/work/fq-${{ github.event.issue.number }}/notes.txt`. Create the file when it does not exist. Change no other file.
```

## Later plan

Pull request #${{ needs.transition_start.outputs.pr_number }} holds the plan of this issue on the branch `factory/fq-${{ github.event.issue.number }}`. Follow the steps in their order:

1. Run `git checkout -- .github/skills`, then `git switch factory/fq-${{ github.event.issue.number }}`.
2. Read `docs/work/fq-${{ github.event.issue.number }}/plan.md`. Find the highest number among its headings that start with `## Task `. The number after it is N.
3. Append the block under "Task to append" below to the end of that file, with N replaced by that number in its three places. Change nothing above it.
4. Stage that file by its path with `git add` and commit with the subject `docs: add task N to the plan of issue ${{ github.event.issue.number }}`, with N replaced as well. Commit nothing else.
5. Call `push_to_pull_request_branch` once, with `pull_request_number` ${{ needs.transition_start.outputs.pr_number }}, `repo` `${{ github.repository }}`, `branch` `factory/fq-${{ github.event.issue.number }}` and, as `message`, the subject of the commit.

Do not create a branch and do not call `create_pull_request`.

### Task to append

```markdown

## Task N: Add line N to the notes

Append the line `line N` to the file `docs/work/fq-${{ github.event.issue.number }}/notes.txt`. Create the file when it does not exist. Change no other file.
```

## In both kinds of run

Load no skill. Change and commit no file other than `docs/work/fq-${{ github.event.issue.number }}/plan.md`.

When a step fails, do not hand over. Report the step and what failed with the `add_comment` tool and end the run.
