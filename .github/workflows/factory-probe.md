---
# Throwaway probe before the spec of the second slice, second round: can a subagent run on
# another model than the run, through the task tool itself or through a repository agent
# file? Remove this file, its lock file, .github/agents/probe-reviewer.agent.md and
# .github/factory/probe.sh once the results are recorded.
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

# Its own group, so that a probe never queues behind factory-implement.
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

This is probe run ${{ github.run_id }} for issue #${{ github.event.issue.number }} of `${{ github.repository }}`. It finds out whether you can start a subagent on another model than your own. The run is unattended: nobody answers questions. Do not create, change or delete any file.

## Steps

1. Note the parameters of your `task` tool: every parameter name, and the allowed values of the parameters for the agent type and for the model, as far as the tool lists them.
2. Start a subagent of the agent type `explore` on the model `claude-haiku-5.5` with exactly this prompt: `Read package.json in the repository root and return the version of @angular/core. Do nothing else.` Select the model through a parameter of the `task` tool. If the tool has no parameter for a model, do not start this subagent.
3. Start the custom agent `probe-reviewer` as a subagent with exactly this prompt: `Read .nvmrc in the repository root and return its content.` Pass no model.

Make each of the two calls once. When a call fails or is refused, keep the error message and go on: do not retry, and do not do the job of a subagent yourself. Do not read `package.json`, `.nvmrc` or the definition file of an agent yourself.

## Report

Post exactly one comment on the issue with the `add_comment` tool, in this form:

```
Probe run RUN_ID, second round
- Parameters of task: the parameter names, with the allowed values noted in step 1
- explore on claude-haiku-5.5: what it returned word for word, or the error message, or "no model parameter"
- probe-reviewer: what it returned word for word, or the error message
```

Report only what happened in this run. A subagent that did not start is a valid result.
