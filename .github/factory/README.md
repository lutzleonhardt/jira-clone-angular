# Factory

The factory turns a labeled issue into a draft pull request. A maintainer applies the label `factory:implement` to an issue, one unattended run of the workflow [`factory-implement`](../workflows/factory-implement.md) implements the change, and a human reviews and merges. On an issue whose pull request holds a plan, the same label starts one run per task of that plan, each run starting the next, and a closing run after the last task. The label `factory:plan` starts a run of the workflow [`factory-plan`](../workflows/factory-plan.md), which puts such a plan into a draft pull request. No run merges, approves or pushes to `master`.

## Starting a run

Apply `factory:implement` to an issue of the fork, in the web interface or with:

```sh
gh issue edit <number> --repo lutzleonhardt/jira-clone-angular --add-label factory:implement
```

Only actors with the role admin, maintainer or write start a run. The run works on the branch `factory/fq-<number>` and ends in one of two ways:

- **A draft pull request to `master`.** Its body names the change in one sentence, links the issue, quotes the verdict line of the gate, and lists the agent's own decisions and what it deliberately left out. Read "Own decisions" first: the gate cannot judge a choice between two valid implementations. The issue gets `factory-status:review` and a comment that names the pull request.
- **No pull request.** The issue gets `factory-status:blocked` and a comment that links the run log. When the agent stopped by itself, for example after the second gate verdict that was not `GREEN`, a comment of the agent says why.

## Planning an issue

Apply `factory:plan` to an issue. The plan run takes the title and the text of the issue as the spec of the work and cuts it into tasks. It commits `docs/work/fq-<number>/plan.md` and the log of the plan's creation on the branch `factory/fq-<number>`, and the first plan run of an issue opens a draft pull request for them. The issue gets `factory-status:your-turn` and a comment that lists the tasks and links the plan and the pull request.

- **To approve the plan,** apply `factory:implement`: it starts the chain of the next section.
- **To change the plan first,** edit the text of the issue and apply `factory:plan` again: the run adds one commit with the changed plan to the same pull request. Editing `plan.md` on the work branch works as well. A plan run reads no comments.
- **A run that ends without a new plan** leaves `factory-status:blocked` and a comment that links the run log. Apply `factory:plan` to retry.

Read the log `docs/work/fq-<number>/task-log/docs-plan-creation.md` next to the plan. It has one entry per plan run: what the issue left open and what the run chose, and what it did not plan.

## A plan and its chain of task runs

When the pull request of an issue is open and its branch holds the plan `docs/work/fq-<number>/plan.md` with an open task, `factory:implement` starts a chain instead: one run per task, in the order of the plan. Each run writes its briefing into the log of its task, makes the smallest change that fulfils the task, with a test where the task changes behavior, and proves it with the gate. Then a reviewer reads the change and the log: a helper with a fresh context, on another model than the agent of the run. The run fixes the findings that a fixed rule names, runs the gate again and lists every finding in the log. It then adds one commit `task-<n>: …` with the code and the log to the pull request, and its comment on the issue links both.

- **It continues by itself** while a run ends with the commit of its task and the plan has another open task.
- **It ends** with the closing run: after the last task one more run starts by itself and writes the title and the description of the pull request from the plan and the task logs. The issue keeps `factory-status:running` until that run has ended and then gets `factory-status:review`.
- **It stops** with `factory-status:blocked` when a task run ends without the commit of its task or the closing run without its description on the pull request, and with `factory-status:your-turn` after the tenth task run of one command. When the agent stopped by itself, for example after the second gate verdict that was not `GREEN`, a comment of the agent says why.
- **To continue,** apply `factory:implement` again: the chain goes on with the first open task, or with the closing run when no task is open. The commits of finished tasks stay.

Start the review at the description of the pull request. It says what was done, lists the decisions of the runs with their reasons and the findings of their reviews, open ones first, and links per task the commit and the log. Every entry names the task whose log holds it: the description is written from the logs and not from the diff, so it states nothing a log does not.

Then read the log `docs/work/fq-<number>/task-log/task-<n>-<slug>.md` next to the diff of its commit. Its front matter links the run and quotes the verdict line of the gate. "Own decisions" follows the briefing: read it first, because the gate cannot judge a choice between two valid implementations. "Review findings" lists what the reviewer found, each finding as fixed, as declined with its reason, or as open. No run reads an open finding again: it waits for a human.

[`labels.md`](labels.md) has the details.

## After a blocked task run

A task run that stops by itself leaves a comment in three parts: the reason in one sentence, the evidence and a proposal. The evidence is "plan block says → code shows" when the block of the task contradicts the code, the verdict lines of the gate when the gate was not green twice, and the path of the findings file with the answer of the reviewer when the review left no findings file. The proposal says which way out applies:

- **One sentence on what stands in the way.** The plan is not the cause. Take the cause away and apply `factory:implement`: the same task runs again.
- **Task blocks.** The plan has to change first. The blocks are complete and stand inside one code block. Put them into `plan.md` on the work branch, or edit the text of the issue and apply `factory:plan`. Then apply `factory:implement`: the chain goes on with the first open task.

No run reads comments, so a proposal reaches the plan only when a human puts it there. A run that was cancelled or that hit its timeout leaves no comment of the agent; apply `factory:implement` to run its task again.

## Labels

`factory:plan` and `factory:implement` are commands, set by a human. `factory-status:running`, `factory-status:your-turn`, `factory-status:blocked` and `factory-status:review` show where the issue stands and are set by the factory only; an issue carries at most one of them. [`labels.md`](labels.md) describes what each label means, what a command starts, which commands are ignored or rejected and what to do with a stuck label.

To retry a blocked issue, apply the command of the blocked run again: `factory:plan` after a plan run, `factory:implement` after any other. A new single-task run replaces the branch of the earlier one; a task run adds to its branch; a closing run writes the title and the description of the pull request again. On an open pull request whose plan has tasks and none open, `factory:implement` starts the closing run and `factory:plan` is rejected with a comment. On an open pull request without a plan both commands are rejected; close the pull request to start over.

## The casefile kit

A plan run plans with the skill `plan-run` of the [casefile skill kit](https://github.com/lutzleonhardt/casefile), a task run does its task with the skill `task-run`, the reviewer of a task run follows the skill `task-review`, and both runs use the CLI `casefile`. None of them is a file of this repository; every run takes its skills and the CLI from one pinned commit of the kit:

- **A skill** is listed under `skills:` of the workflow source: `lutzleonhardt/casefile/unattended/plan-run/SKILL.md@<commit>` in [`factory-plan.md`](../workflows/factory-plan.md), and the same with `task-run` and with `task-review` in [`factory-implement.md`](../workflows/factory-implement.md). gh-aw installs it into `.github/skills/<name>/` of the run's workspace, untracked.
- **The CLI** is put on the agent's `PATH` by [`casefile-cli.sh`](casefile-cli.sh) before the agent starts. It reads the commit from the `skills:` entries of the workflow source of the run, so skills and CLI cannot differ.

The skills that belong to this repository are committed under `.github/skills/`. `factory-plan` and `factory-task` are the stage skills: each adds to the kit's skill what belongs to this platform, which is the work branch, the gate, the start of the reviewer and the hand-over. `factory-close` is the stage skill of a closing run and has no skill of the kit behind it: it reads the plan and the logs that the kit's skills wrote.

To move the pin, change the commit in every `skills:` entry of the kit in both workflow sources to one that the kit's repository serves, recompile, and commit the sources with their lock files. A skill of the kit is never changed here: a change goes through the kit and a new pin.

## Every clone: point `gh` at the fork

In a fresh clone `gh` treats the upstream `trungvose/jira-clone-angular` as the default repository. Set the fork once per clone:

```sh
gh repo set-default lutzleonhardt/jira-clone-angular
```

The scripts in this directory take the repository as an argument for the same reason.

## Parts

| Part | Purpose |
|---|---|
| [`../workflows/factory-implement.md`](../workflows/factory-implement.md) | Workflow source of `factory:implement`: trigger, limits, jobs and the prompt. Compiled to `factory-implement.lock.yml`, which GitHub runs. |
| [`../workflows/factory-plan.md`](../workflows/factory-plan.md) | Workflow source of `factory:plan`, built the same way and compiled to `factory-plan.lock.yml`. |
| [`../skills/factory-implement/SKILL.md`](../skills/factory-implement/SKILL.md) | The procedure the agent of a single-task run follows: smallest change, a test, the gate, the format of the result. |
| [`../skills/factory-plan/SKILL.md`](../skills/factory-plan/SKILL.md) | The procedure the agent of a plan run follows: reach the work branch, plan with `plan-run`, commit the plan with its creation log, hand over. |
| [`../skills/factory-task/SKILL.md`](../skills/factory-task/SKILL.md) | The procedure the agent of a task run follows: reach the work branch, have `task-run` brief and implement the task, run the gate, have `task-run` write the log, start the reviewer and run the gate again after the fixes of the review, have `task-run` commit, hand over. |
| [`../skills/factory-close/SKILL.md`](../skills/factory-close/SKILL.md) | The procedure the agent of a closing run follows: reach the work branch, read the plan and the task logs, write the title and the description of the pull request from them, hand over with one update. |
| [`casefile-cli.sh`](casefile-cli.sh) | Installs the casefile CLI in a run, at the commit of the kit that the workflow of the run pins its skill to. |
| [`codescene-cli.sh`](codescene-cli.sh) | Installs the CodeScene CLI `cs` in a task run, one build by its URL and the checksum of its archive. The tool `code-health` of `factory-implement` calls it on the host, with the token of the secret `CS_ACCESS_TOKEN`. |
| [`token-search.sh`](token-search.sh) | Fetches the job logs and the artifacts of a run and searches them for the token of the quality tool. Whoever holds the token runs it. |
| [`gates.sh`](gates.sh), [`gates.md`](gates.md) | The gate: lint, tests and a production build behind one verdict line. |
| [`models.md`](models.md) | Which models work as the agent of a run and as its reviewer, in which mode of the engine and on which Copilot plan, as measured. |
| [`results.md`](results.md) | The real runs of the factory, one row per run: stage, reach, duration, cost in AI credits and outcome. |
| [`transitions.mjs`](transitions.mjs) | The decision: which run a command starts and which status label stands at the end of a run. |
| [`transition-run.mjs`](transition-run.mjs), [`github-access.mjs`](github-access.mjs) | What the start and the end job of both workflows call: reads the issue, its pull request and its work branch, writes the labels and comments of the decision, and starts the next run of a chain. |
| [`run-comments.mjs`](run-comments.mjs) | The wording of the comments a run leaves on its issue. |
| [`bootstrap.sh`](bootstrap.sh) | Brings the GitHub configuration of a repository to the state the factory needs and prints it. |
| [`compile.sh`](compile.sh) | Compiles the workflow sources. |
| [`live-check.sh`](live-check.sh) | Applies a command, which starts a real run or a chain, and prints what happened; see [`labels.md`](labels.md). |
| [`fixture.sh`](fixture.sh) | Prepares a throwaway issue with a plan and a draft pull request for a live check of the chain. |

## Changing the workflow

The workflows are written for [GitHub Agentic Workflows](https://github.com/github/gh-aw) (gh-aw). `compile.sh` pins the gh-aw version and installs it when needed. After every change of a workflow source, recompile and commit the source together with its lock file:

```sh
./.github/factory/compile.sh
```

For a skill of this repository a lock file holds only the path, so a change of its `SKILL.md` does not change the lock file. For the kit's skill it holds the pinned commit.
