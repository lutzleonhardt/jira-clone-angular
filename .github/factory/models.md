# Models of a run

A run has up to two models: the one of its agent, which does the work, and the one of a reviewer that the agent starts as a subagent. Which pairs work depends on three things: the mode of the Copilot engine, the endpoint a model is offered on, and the Copilot plan of the account whose token the runs use.

This page records what was run on 2026-12-11, with gh-aw `v1.2.2`, Copilot CLI `1.0.103` and firewall `v0.29.11`. The runs and their evidence are in the log of Task 15, [`task-15-probe-review-and-closing-run.md`](../../docs/work/master/task-log/task-15-probe-review-and-closing-run.md). Check a pair again after an upgrade of gh-aw.

[`factory-implement`](../workflows/factory-implement.md) names both models of a task run. `engine.model` is `claude-sonnet-5.5`, the agent of a task run and of a single-task run. The line `Review model` in the prompt of a task run is `claude-opus-5.5`, the reviewer that run starts; a single-task run starts none. That is the second pair of the table below. gh-aw's threat detection stays on its alias `detection`, which the workflow source names for it. [`factory-plan`](../workflows/factory-plan.md) names no model: a plan run resolves `auto`, to `claude-sonnet-5.5` in every run so far.

That pair ran with the named model of the agent on 2026-12-13, in the task runs of issue 41: see [`results.md`](results.md) and the log of Task 18, [`task-18-review-per-task.md`](../../docs/work/master/task-log/task-18-review-per-task.md). The runs of 2026-12-11 had `auto`.

## Pairs

| Agent of the run | Reviewer | Mode of the engine | State |
|---|---|---|---|
| `claude-sonnet-5.5` | `kimi-k3` | CLI | Works. Run with the agent types `general-purpose`, `code-review` and `explore`. |
| `claude-sonnet-5.5` | `claude-opus-5.5` | CLI | Works on Copilot Pro+. Run with `general-purpose`. The pair of a task run. |
| `claude-sonnet-5.5` | a GPT model | CLI | Fails. Run with `gpt-6.1-sol`, `gpt-5.6-sol` and `gpt-6.1-terra`, with the agent types `general-purpose`, `code-review` and `explore`, on Copilot Pro and on Pro+. |
| `claude-sonnet-5.5` | `gpt-6.1-sol` | SDK, the reviewer as an inline agent | The reviewer works. No task run was tried in this mode. |
| `claude-fable-5.2` | any | | Not run. |
| a GPT model | any | | Not run. |

The CLI mode is `engine: copilot`, the mode both workflows use. The SDK mode is `engine.copilot-sdk: true`.

"Works" means: the reviewer loaded a review skill, read the diff of a real task and its log, and wrote a findings file that the agent then read.

## The rule behind the table

- **CLI mode.** The requests of a subagent go to `/chat/completions`, so the model of a reviewer has to be offered on that endpoint. The Claude models and `kimi-k3` are. Every GPT, Grok and MAI model is offered on `/responses` only, and the API proxy of the firewall refuses to translate between the two. That was run with GPT models; a Grok or MAI model has the same endpoint and was not run. With the agent type `explore` the failure comes after more than ten minutes of a run.
- **SDK mode.** The engine uses one provider per endpoint, so models of both kinds work in one session. A reviewer is then an inline agent: a block at the end of the workflow source under the heading `## agent:` with the name of the agent, whose front matter has `description` and `model`. The mode changes the whole run, and nothing else of the factory has run in it.
- **The plan.** A call that names a model the plan does not include ends with `502 Upstream request failed and no fallback model could be dispatched`.

## Models

Prices are AI credits per 10,000 tokens for input, output and cached input, from the model catalog of the runs.

| Model | Endpoint a subagent needs | Included from | Price | As a reviewer |
|---|---|---|---|---|
| `claude-sonnet-5.5` | yes | Copilot Pro | 2, 10, 0.1 | The agent of every run so far. |
| `claude-haiku-5.5` | yes | Copilot Pro | 0.1, 0.5, 0.01 | Ran as a subagent on 2026-12-08, not as a reviewer. The alias `detection` resolved to it on 2026-12-13, for about 1 credit a run. |
| `claude-opus-5.5` | yes | Copilot Pro+ | 4, 20, 0.2 | One review in the probe: 35 credits, two findings. Two reviews in task runs: 30.6 and 35.8 credits, no findings. |
| `claude-fable-5.2` | yes | Copilot Pro+, by the docs | 8, 40, 0.2 | Not run. |
| `kimi-k3` | yes | Copilot Pro, where it ran | 3, 15, 0.3 | Three reviews: about 4 credits with `explore`, 14 with `general-purpose`, 16 with `code-review`; no findings. |
| `gpt-6.1-sol` | no, `/responses` only | Copilot Pro+ | 2, 10, 0.1 | SDK mode: two reviews of about 4.5 credits each; no findings. |
| `gpt-6.1-terra` | no, `/responses` only | Copilot Pro, by the docs | 1, 5, 0.05 | Fails in the CLI mode. Not run in the SDK mode. |

A task run without a reviewer took 29 to 41 credits; the two task runs with a reviewer took 65.5 and 112.3, the reviewer included.

Every review of the probe is of the same diff, four files, and each pair ran once there. The number of findings says nothing on which model reviews better.

## Before a model is named

- **The catalog of a run is no proof.** It lists models that the plan of the account does not include. What a plan includes is in the table "Supported AI models per Copilot plan" of [GitHub Docs](https://docs.github.com/en/copilot/reference/ai-models/supported-models); the endpoint of a model is `supported_endpoints` in `sandbox/firewall/logs/api-proxy-logs/models.json` of a run's artifact.
- **The model of the agent** is `engine.model` of a workflow source; without it a run takes `auto`. A change needs [`compile.sh`](compile.sh), because the lock file carries the value. The compiler gives a named model to the threat detection as well, unless `safe-outputs.threat-detection.engine` names another.
- **The model of a reviewer** in the CLI mode is the `model` argument of the call that starts it. A task run takes it from the line `Review model` of its prompt, in the workflow source; the stage skill `factory-task` says how the reviewer is started.
