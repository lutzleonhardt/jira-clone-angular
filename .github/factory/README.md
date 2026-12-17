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

Apply `factory:plan` to an issue. The plan run takes the title and the text of the issue as the spec of the work, reads the comments of the issue and, once the issue has one, of its pull request, and cuts them into tasks. It commits `docs/work/fq-<number>/plan.md` and the log of the plan's creation on the branch `factory/fq-<number>`, and the first plan run of an issue opens a draft pull request for them. The issue gets `factory-status:your-turn` and a comment that lists the tasks, the decisions and the open questions of the plan and links the plan and the pull request.

- **To approve the plan,** apply `factory:implement`: it starts the chain of the next section.
- **To change the plan first,** comment on the issue or on its pull request and apply `factory:plan` to the issue again: the run works in the comments the plan does not name yet and adds one commit with the changed plan to the same pull request. Editing the text of the issue works as well, and so does editing `plan.md` on the work branch.
- **To answer an open question,** do the same. The plan lists every question on behavior that the issue leaves open under `## Open questions`, each with the answer the run proposes, and its tasks are written on the proposals: `factory:implement` accepts them.
- **A run that ends without a new plan** leaves `factory-status:blocked` and a comment that links the run log. Apply `factory:plan` to retry.
- **A run that had no new comment to read and found nothing to change** is no blocked run: the issue goes back to `factory-status:your-turn`, and a comment says that the run changed nothing.

A plan run reads the comments of the owner, of members and collaborators and of everyone else with write access to the repository, and no comment of a bot. What a comment decided stands under `## Decisions` of the plan with the link of the comment, and `## Comments read` at its end names every comment a run read; [`labels.md`](labels.md) has the details.

Read the log `docs/work/fq-<number>/task-log/docs-plan-creation.md` next to the plan. It has one entry per plan run: how the run cut the work and what it did not plan.

## A plan and its chain of task runs

When the pull request of an issue is open and its branch holds the plan `docs/work/fq-<number>/plan.md` with an open task, `factory:implement` starts a chain instead: one run per task, in the order of the plan. Each run writes its briefing into the log of its task, makes the smallest change that fulfils the task, with a test where the task changes behavior, and proves it with the gate. Then a reviewer reads the change and the log: a helper with a fresh context, on another model than the agent of the run. The run fixes the findings that a fixed rule names, runs the gate again and lists every finding in the log. After the review a second helper has the quality tool of the repository measure the changed files. The run fixes what its change introduced or made worse, or accepts it with a reason in the log, and runs the gate again after a fix; a finding that was there before becomes a line of the improvements register `docs/improvements.md` in the commit of the task, and its code stays as it is. The run then adds one commit `task-<n>: …` with the code and the log to the pull request, and its comment on the issue links both.

- **It starts with a feedback run** while a comment on the issue or on its pull request is unread: that run works the comments into the plan first, and the task runs follow by themselves.
- **It continues by itself** while a run ends with the commit of its task and the plan has another open task.
- **It ends** with the closing run: after the last task one more run starts by itself and writes the title and the description of the pull request from the plan and the task logs, with a screenshot of the application for every visual check the plan names. The issue keeps `factory-status:running` until that run has ended and then gets `factory-status:review`.
- **It stops** with `factory-status:blocked` when a feedback run ends without a commit that changes the plan, a task run without the commit of its task or the closing run without its description on the pull request, and with `factory-status:your-turn` after the tenth task run of one command. When the agent stopped by itself, for example after the second gate verdict that was not `GREEN`, a comment of the agent says why.
- **To continue,** apply `factory:implement` again: the chain goes on with the first open task, or with the closing run when no task is open, behind a feedback run when a comment is unread by then. The commits of finished tasks stay.

Start the review at the description of the pull request. Its first lines say what the work is for and how the pull request was built. Then it says what was done, shows the changed application in screenshots where the plan names a visual check, and lists what is yours to judge: the decisions of the runs that a user of the application would notice, the acceptance criteria that did not pass next to the number of those that did, and the findings of the reviews and the quality checks that were not fixed. Its last part is a table with one row per task. A row links the log and the commit of its task, and each of its counts opens the section of the log it counts. The description is written from the logs and not from the diff, so it states nothing a log does not; the screenshots are the one part the closing run saw for itself.

Then go on through that table, one task after the other: read the log of a task, `docs/work/fq-<number>/task-log/task-<n>-<slug>.md`, next to the diff of its commit. Its front matter links the run and quotes the verdict line of the gate. "Own decisions" follows the briefing: read it first, because the gate cannot judge a choice between two valid implementations. "Review findings" lists what the reviewer found, each finding as fixed, as declined with its reason, or as open. No run reads an open finding again: it waits for a human. "Quality result" holds the last answers of the quality tool word for word, one line per file, and "Quality findings" lists each finding as fixed, as accepted with its reason, or as registered. The description of the pull request lists the findings of both sections that were not fixed and counts the fixed ones; the answers of the tool are read in the log alone.

[`labels.md`](labels.md) has the details.

## Asking for a change on a finished pull request

When every task of the plan is done and the review finds something to change, write it where you review and apply a command to the issue. Which command decides whether you read the changed plan before its tasks start.

- **Write the feedback on the pull request:** as the text of a review, as a comment on a line of the diff, or as a comment in the conversation. A comment on the issue works as well.
- **Submit the review before you apply the command.** A review that was started and not submitted is visible to its author alone, and no run reads it.
- **Apply the command on the issue.** It is a label of the issue; a label on the pull request starts nothing.
- **Resolve a thread to take it back.** No run reads a resolved thread, with every comment in it.

The short way is `factory:implement` alone:

- **A feedback run appends tasks** for the change behind the finished ones and leaves those as they are. A task that answers a comment on a line names that file and that line.
- **The new tasks run by themselves,** each with its commit on the same pull request, and the closing run writes the description again. The issue carries `factory-status:running` from the start of the feedback run to the end of the closing run and then gets `factory-status:review`.
- **Nobody reads the plan in between,** so a feedback run leaves no open question: where it would ask, it decides as it would have proposed and records that under `## Decisions` of the plan, with `From: run` in place of the link to a comment. The description of the pull request lists such a decision under "Decisions to confirm".
- **A comment that asks for no change** adds no task: the plan names it under `## Comments read`, and the closing run follows.
- **Without a new comment** the command starts the closing run alone, which writes the description again from the same logs.

The way with a look at the plan is `factory:plan`, then `factory:implement`:

- **The plan run appends the tasks** in the same way and stops. The issue gets `factory-status:your-turn` and the comment that lists the tasks, the decisions and the open questions.
- **Apply `factory:implement`** to run the new tasks, or comment and apply `factory:plan` again to change them first.
- **Without a new comment `factory:plan` is rejected** with a comment on the issue, and no agent starts.

A new comment is one the plan does not name yet, written by the owner, a member or a collaborator of the repository.

## After a blocked task run

A task run that stops by itself leaves a comment in three parts: the reason in one sentence, the evidence and a proposal. The evidence is "plan block says → code shows" when the block of the task contradicts the code, the verdict lines of the gate when the gate was not green twice, the path of the findings file with the answer of the reviewer when the review left no findings file, and the failed call with the answer of the quality tool when that tool could not be called. The proposal says which way out applies:

- **One sentence on what stands in the way.** The plan is not the cause. Take the cause away and apply `factory:implement`: the same task runs again.
- **Task blocks.** The plan has to change first. The blocks are complete and stand inside one code block. Put them into `plan.md` on the work branch, or say in a comment or in the text of the issue what is to change and apply `factory:plan`. Then apply `factory:implement`: the chain goes on with the first open task. After a comment `factory:implement` alone does both: its feedback run changes the plan first.

A plan run reads no comment of the factory and a task run no comment at all, so a proposal reaches the plan only when a human puts it there. A run that was cancelled or that hit its timeout leaves no comment of the agent; apply `factory:implement` to run its task again.

## Labels

`factory:plan` and `factory:implement` are commands, set by a human. `factory-status:running`, `factory-status:your-turn`, `factory-status:blocked` and `factory-status:review` show where the issue stands and are set by the factory only; an issue carries at most one of them. [`labels.md`](labels.md) describes what each label means, what a command starts, which commands are ignored or rejected and what to do with a stuck label.

![Label flow of the factory: the stations of an issue as boxes, the runs between them, and the command on each arrow a human starts](label-flow.svg)

To retry a blocked issue, apply the command of the blocked run again: `factory:plan` after a plan run, `factory:implement` after any other. A new single-task run replaces the branch of the earlier one; a task run adds to its branch; a closing run writes the title and the description of the pull request again. On an open pull request whose plan has tasks and none open, it depends on whether a comment on the issue or on its pull request is unread: with one, `factory:implement` starts a feedback run and `factory:plan` a plan run; without one, `factory:implement` starts the closing run and `factory:plan` is rejected with a comment. On an open pull request without a plan both commands are rejected; close the pull request to start over.

## The casefile kit

A plan run and a feedback run plan with the skill `plan-run` of the [casefile skill kit](https://github.com/lutzleonhardt/casefile), a task run does its task with the skill `task-run`, the reviewer of a task run follows the skill `task-review`, the helper of its quality check follows the skill `task-quality`, and these runs use the CLI `casefile`. None of them is a file of this repository; every run takes its skills and the CLI from one pinned commit of the kit:

- **A skill** is listed under `skills:` of the workflow source: `lutzleonhardt/casefile/unattended/plan-run/SKILL.md@<commit>` in [`factory-plan.md`](../workflows/factory-plan.md), and in [`factory-implement.md`](../workflows/factory-implement.md) the same and those of `task-run`, of `task-review` and of `task-quality`. gh-aw installs it into `.github/skills/<name>/` of the run's workspace, untracked.
- **The CLI** is put on the agent's `PATH` by [`casefile-cli.sh`](casefile-cli.sh) before the agent starts. It reads the commit from the `skills:` entries of the workflow source of the run, so skills and CLI cannot differ.

The skills that belong to this repository are committed under `.github/skills/`. `factory-plan` and `factory-task` are the stage skills: each adds to the kit's skill what belongs to this platform, which is the work branch, the comments of the issue and of its pull request, the gate, the start of the reviewer and of the quality helper, and the hand-over. `factory-close` is the stage skill of a closing run and has no skill of the kit behind it: it reads the plan and the logs that the kit's skills wrote.

To move the pin, change the commit in every `skills:` entry of the kit in both workflow sources to one that the kit's repository serves, recompile, and commit the sources with their lock files. A skill of the kit is never changed here: a change goes through the kit and a new pin.

## The quality check

A task run has CodeScene measure its change. Three parts of [`factory-implement.md`](../workflows/factory-implement.md) make up the check, and nothing else names the tool:

- **The tool `code-health`,** under `mcp-scripts`. It scores one file with the CodeScene CLI `cs` and returns the result as JSON. It runs on the host, outside the sandbox of the agent, and it alone holds the token. A step under `pre-agent-steps` installs `cs` with [`codescene-cli.sh`](codescene-cli.sh) before the agent of a task run starts.
- **The quality skill `task-quality`** of the kit, under `skills:`. The helper of the check follows it: it calls the tool for every changed file of source code, and for a file with a finding once more with the version of the last commit. From the two answers it classes a finding as introduced, as worsened or as one that existed, and writes the quality file.
- **The value `Quality skill`** in the prompt of a task run. It tells the run which skill its helper follows.

What a run does with a finding of each class is the table `## The quality findings` of `task-run`.

The check needs the secret `CS_ACCESS_TOKEN` of the repository, a personal access token of CodeScene; [`bootstrap.sh`](bootstrap.sh) reports whether it is set. A task run whose tool cannot be called makes no commit and ends as blocked. [`token-search.sh`](token-search.sh) searches the logs and the artifacts of a run for the token.

A repository with another quality tool changes these three parts and no other: the tool with its secret and the step that installs what it runs, a quality skill that calls that tool and writes the quality file in the format `task-run` reads, and the name of that skill as the value of the prompt. The stage skill `factory-task` and `task-run` name no tool and stay as they are.

## The screenshots

A closing run shows a change of the UI in the description of the pull request: one screenshot for every task whose block in the plan names a visual check. Three parts of [`factory-implement.md`](../workflows/factory-implement.md) make that up:

- **The browser,** `tools.playwright`. gh-aw installs it before the agent of every run, and the step "Restore the workspace after the browser setup" takes back what that setup leaves in the workspace.
- **The upload,** `upload-asset` under `safe-outputs`. A job of its own pushes each image to the orphan branch `assets/factory`, and the description shows it from there.
- **Three values in the prompt of a closing run:** the build command, the server command and the address of the application.

The stage skill `factory-close` says how a check is opened, when it counts as not shown and how the part "Visual proof" is written; it names no command of this application. A repository with another application changes the three values and nothing else. Its application has to start from its build alone, inside the sandbox of the agent: a host outside `network.allowed` is not reachable from there, and what a page loads from one is missing in the image.

A state is reached as a user would reach it, by clicks and input. Where the data of the application does not hold what a check needs and no input produces it, the check is listed as not shown; say in the issue or in a comment which data a feature is to bring. [`labels.md`](labels.md) has the details.

## Every clone: point `gh` at the fork

In a fresh clone `gh` treats the upstream `trungvose/jira-clone-angular` as the default repository. Set the fork once per clone:

```sh
gh repo set-default lutzleonhardt/jira-clone-angular
```

The scripts in this directory take the repository as an argument for the same reason.

## Parts

| Part | Purpose |
|---|---|
| [`../workflows/factory-implement.md`](../workflows/factory-implement.md) | Workflow source of `factory:implement`: trigger, limits, jobs, the tool of the quality check, the browser and the upload of the screenshots, and the prompt. Compiled to `factory-implement.lock.yml`, which GitHub runs. |
| [`../workflows/factory-plan.md`](../workflows/factory-plan.md) | Workflow source of `factory:plan`, built the same way and compiled to `factory-plan.lock.yml`. |
| [`../skills/factory-implement/SKILL.md`](../skills/factory-implement/SKILL.md) | The procedure the agent of a single-task run follows: smallest change, a test, the gate, the format of the result. |
| [`../skills/factory-plan/SKILL.md`](../skills/factory-plan/SKILL.md) | The procedure the agent of a plan run and of a feedback run follows: reach the work branch, read the comments of the issue and of its pull request, plan with `plan-run`, commit the plan with its creation log, hand over. |
| [`../skills/factory-task/SKILL.md`](../skills/factory-task/SKILL.md) | The procedure the agent of a task run follows: reach the work branch, have `task-run` brief and implement the task, run the gate, have `task-run` write the log, start the reviewer and run the gate again after the fixes of the review, start the helper of the quality check and run the gate again after its fixes, have `task-run` commit, hand over. |
| [`../skills/factory-close/SKILL.md`](../skills/factory-close/SKILL.md) | The procedure the agent of a closing run follows: reach the work branch, read the plan and the task logs, take a screenshot of the application for every visual check of the plan, write the title and the description of the pull request, hand over with one update. |
| [`casefile-cli.sh`](casefile-cli.sh) | Installs the casefile CLI in a run, at the commit of the kit that the workflow of the run pins its skill to. |
| [`codescene-cli.sh`](codescene-cli.sh) | Installs the CodeScene CLI `cs` in a task run, one build by its URL and the checksum of its archive. The tool `code-health` of `factory-implement` calls it on the host, with the token of the secret `CS_ACCESS_TOKEN`. |
| [`token-search.sh`](token-search.sh) | Fetches the job logs and the artifacts of a run and searches them for the token of the quality tool. Whoever holds the token runs it. |
| [`gates.sh`](gates.sh), [`gates.md`](gates.md) | The gate: lint, tests and a production build behind one verdict line. |
| [`models.md`](models.md) | Which models work as the agent of a run and as its reviewer, in which mode of the engine and on which Copilot plan, as measured. |
| [`results.md`](results.md) | The real runs of the factory, one row per run: stage, reach, duration, cost in AI credits and outcome. |
| [`transitions.mjs`](transitions.mjs) | The decision: which run a command starts and which status label stands at the end of a run. |
| [`label-flow.svg`](label-flow.svg) | The drawing of that decision, shown above and in [`labels.md`](labels.md): stations, runs and commands. It is drawn by hand, so a change of the flow changes it too. |
| [`transition-run.mjs`](transition-run.mjs), [`github-access.mjs`](github-access.mjs) | What the start and the end job of both workflows call: reads the issue, its pull request and its work branch, writes the labels and comments of the decision, and starts the next run of a chain. |
| [`run-comments.mjs`](run-comments.mjs) | The wording of the comments a run leaves on its issue. |
| [`unread-comments.mjs`](unread-comments.mjs) | Counts the unread comments of an issue and of its pull request: those of the owner, a member or a collaborator, and of no bot, whose link the plan does not name. A review counts once it is submitted and has a text, a comment on a line while its thread is not resolved. The start job decides by the count, and the end job of a plan run by the count it gets from the start job. |
| [`plan-blocks.mjs`](plan-blocks.mjs) | Reads the decisions and the open questions of a plan, the two blocks a plan run writes above its tasks, for the comment at the end of that run. |
| [`run-costs.mjs`](run-costs.mjs) | The sentence on the cost of the runs before a closing run: how many there were and the sum of their AI credits, read from the comments on the issue. |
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
