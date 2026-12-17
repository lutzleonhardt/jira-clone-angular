# Factory labels

A maintainer gives the factory a command by applying a label to an issue. The factory answers with a status label that shows where the issue stands. Commands are set by a human only, status labels by the system only: the workflows [`factory-plan`](../workflows/factory-plan.md) and [`factory-implement`](../workflows/factory-implement.md) write them in their jobs `transition_start` and `transition_end`, and no agent has the permission to change labels.

| Label | Kind | Meaning |
|---|---|---|
| `factory:plan` | command | Starts a plan run, which puts a plan into a draft pull request. The run removes the label again. |
| `factory:implement` | command | Starts a single-task run, or the task runs of a plan one after the other and the closing run after the last, with a feedback run before them while a comment is unread. The first run removes the label again. |
| `factory-status:running` | status | A run is active, or the next run of a chain is about to start. |
| `factory-status:your-turn` | status | The factory has stopped and waits for the next command. |
| `factory-status:blocked` | status | The last run did not reach its result. A comment on the issue links the run log. |
| `factory-status:review` | status | A draft pull request waits for human review. |

An issue carries at most one status label.

## What a command starts

A status label reports and authorizes nothing. What a command starts is read from the issue's work: the open pull request from the branch `factory/fq-<issue>`, and the plan `docs/work/fq-<issue>/plan.md` on that branch. A task of the plan is open while the branch has no commit whose subject starts with `task-<number>:`.

| Where the issue stands | `factory:plan` | `factory:implement` |
|---|---|---|
| No open pull request | plan run | single-task run |
| Open pull request, plan with an open task | plan run | feedback run when a comment is unread, else task run for the first open task |
| Open pull request, plan whose tasks are all done | plan run when a comment is unread, else rejected | feedback run when a comment is unread, else closing run |
| Open pull request, plan that names no task | plan run when a comment is unread, else rejected | feedback run when a comment is unread, else rejected |
| Open pull request without a plan | rejected | rejected |

A comment is unread while the plan does not name it by its link. It counts when its author is the owner, a member or a collaborator of the repository and no bot. Four kinds of comment count: a comment on the issue and, on its pull request, a comment in the conversation, a submitted review with a text, and a comment on a line of the diff whose thread is not resolved. Without a pull request or without a plan nothing goes by this count.

While the issue carries `factory-status:running`, every command is ignored, wherever the issue stands. A rejected command changes no label; a comment on the issue names the cause and what can be done.

The decision is the script [`transitions.mjs`](transitions.mjs). Each command has its workflow: `factory:plan` starts a run of `factory-plan`, `factory:implement` a run of `factory-implement`.

## The plan run

`factory:plan` starts a plan run. It takes the title and the text of the issue as the spec of the work, reads the comments of the issue and, once the issue has one, of its pull request, and cuts them into tasks with the casefile skill `plan-run`. On an issue without an open pull request it creates the work branch, commits the plan and opens the draft pull request. On an issue whose pull request holds a plan it adds one commit with the changed plan to that pull request: with an open task whenever the command is applied, without one only when a comment is unread. Each commit holds the plan and the log of its creation, `docs/work/fq-<issue>/task-log/docs-plan-creation.md`, and nothing else.

| How a plan run ends | Status | What follows |
|---|---|---|
| The plan is on the branch of the open pull request, and the branch has a new commit | `factory-status:your-turn` | A comment lists the tasks by number and title, then the decisions and the open questions of the plan, and links the plan and the pull request. Apply `factory:implement` to approve the plan, or `factory:plan` to change it first. |
| No comment was unread when the run started, and the branch of the open pull request has no new commit | `factory-status:your-turn` when the plan has an open task, `factory-status:review` when it has none | A comment says that the run changed nothing. To change the plan, comment on the issue or on the pull request and apply `factory:plan`. |
| Anything else | `factory-status:blocked` | A comment links the run. Apply `factory:plan` to retry. |

Applying `factory:implement` is the approval of a plan: it starts the chain of task runs below.

To steer a plan, comment on the issue or on its pull request and apply `factory:plan` to the issue again. Editing the text of the issue still works, and so does editing `plan.md` on the work branch.

A plan whose tasks are all done takes `factory:plan` as well: that is the way of feedback on a finished pull request on which you read the changed plan before its tasks start. Say in a comment what should change and apply the command. The plan run appends tasks behind the finished ones, leaves those as they are and ends `factory-status:your-turn`. `factory:implement` then runs the new tasks, and the closing run writes the description again. Without an unread comment the command is rejected there with a comment that says how to ask for a change, and no agent starts: a changed text of the issue alone starts no run on a finished plan.

Where feedback is written:

- **On the pull request,** where the review happens: as the text of a review, as a comment on a line of the diff, or as a comment in the conversation. A comment on the issue works as well.
- **A review has to be submitted before the command is applied.** Until then only its author sees it: neither the count nor the run gets it.
- **The command is a label of the issue.** A label on the pull request starts nothing.
- **The command decides who reads the plan first.** `factory:plan` appends the tasks and waits: read the changed plan, then apply `factory:implement`. `factory:implement` alone appends them and runs through, with the feedback run of the next section.

Which comments are unread is counted by `transition_start`, before an agent starts. It lists the comments of the issue and of its pull request through the API, reads the link and the author of each and never its text, of a review also whether it has a text and of a thread whether it is resolved, and only the number reaches another job. The count decides which run starts and how a run without a new commit ends, and nothing more: what the agent reads is what the gateway of the GitHub tool hands it. The two can differ: the gateway also admits an author by the permission they hold on the repository, which the association does not always show, and some bots by name, and in a private repository it filters nothing. In a public repository of one owner both name the same comments.

A plan run reads the comments of the issue, also those that stood there before the first plan run, and from its second run on those of the pull request. A comment is content, as the text of the issue is: it changes the plan and nothing else. A comment holds against the text of the issue, and of two comments the later one holds.

| Where on the pull request | What a plan run reads |
|---|---|
| The conversation | Every comment. |
| A review | Its text. A review without a text is none: GitHub makes one for every reply and for comments on lines alone. |
| A line of the diff | The comment with its file and its line, and every reply together with the comment it answers. The run gets no excerpt of the diff and reads the file. A thread that is outdated is read, with the line it stood on. A thread that is resolved is left out, with every comment in it. |

A task that answers a comment on a line names that file and that line among its key locations. A comment, or a thread with its replies, becomes one task and one commit where the work allows it. The factory answers in no thread and resolves none: where a task answers a comment is read in the plan, under `## Comments read`, and in the description of the pull request.

| Whose comment | What a plan run does with it |
|---|---|
| The owner, a member of its organization, a collaborator, or someone else with write access to the repository | Reads it. |
| A bot, the factory included | Leaves it out. The agent tells a bot by the end `[bot]` of its login. A comment on a line names its author without that end; there the agent goes by the login of the review the comment belongs to. gh-aw's comment after a push is one of the factory. |
| Anyone else, in a public repository | Never gets it: the gateway of the GitHub tool withholds it from the agent. This was read in the source of the gateway and not seen in a run. A private repository has no such filter. |

The plan is the memory of the plan runs:

- **`## Decisions`,** above the first task: one line per decision a comment made, with its date, the tasks that carry it and the link of the comment. A decision that a feedback run made ends with `From: run` in place of a link.
- **`## Open questions`,** below it: every question on behavior that the issue and the comments leave open, each with the answer the run proposes. The tasks are written on the proposals, so `factory:implement` accepts them. To answer a question, comment and apply `factory:plan`: the question leaves the block and becomes a decision.
- **`## Comments read`,** the last section: every comment a plan run read, by its link, also one that changed nothing.

A run acts on a comment once: the next run leaves out what `## Comments read` names. That holds after an edit of the comment as well, because its link stays. To correct a comment, write a new one.

The comment at the end of a plan run shows the first two blocks below its list of tasks, so that what a human has to decide stands on the issue:

- **Every decision that holds,** with a link to its comment; a decision of a feedback run has none and ends with `From: run`. A decision that a later one replaced has no line.
- **Every open question,** with its proposal. The comment then closes with the two ways on: answer a question in a comment on the issue and apply `factory:plan`, or apply `factory:implement` to accept the proposals and start the tasks.

A plan without an entry in either block gets the comment without them. Text of a plan stands in that comment as code, so it mentions nobody and forms no link. The link to the comment of a decision is built by the script, and only when the plan names a comment of this repository; any other link stays text. Each block lists its first 20 entries and each entry its first 400 characters, a question and its proposal counted apart; the plan holds the rest.

A plan run that finds nothing to change makes no commit: the plan names every comment, and the issue asks for nothing the plan lacks. Its agent says so in a comment. Such a run had no unread comment at its start, so it is no blocked run: the issue goes back to where its plan stands, by the second row of the first table, and the comment of `transition_end` says that the run changed nothing. A run that started with an unread comment and made no commit ends `factory-status:blocked`: it had something to work in and did not. So does a first plan run without a plan, whatever it had to read, because it leaves no pull request.

A changed plan leaves every finished task as it is. The run finds the finished tasks by their logs on the work branch, `docs/work/fq-<issue>/task-log/task-<number>-<slug>.md`. A task run commits that log together with its code.

Skill and CLI of a plan run come from the casefile kit at one pinned commit; the [README](README.md) says how to move the pin.

## The feedback run

`factory:implement` on an issue whose pull request holds a plan starts a feedback run first while a comment is unread: with a task open, with every task done, and on a plan that names no task. It is the short way of feedback. The command means "go on", so the run works the comments into the plan, and the tasks start by themselves.

For its agent a feedback run is a later plan run: the stage skill `factory-plan`, the same reads of the issue and of the pull request, `plan-run` of the kit, and one commit `plan: change the plan of issue <number>` with the plan and its creation log on the pull request. Two things differ:

- **It is a run of `factory-implement`,** as the closing run is: on the model that workflow names, where a plan run takes `auto`, and with the limits of that workflow. The issue carries `factory-status:running` from its start to the end of the chain behind it.
- **Nobody reads the plan before its tasks start.** The prompt says so with the value `Plan reader: nobody`, which the stage skill hands to `plan-run`. The run then writes no open question: the answer it would have proposed becomes an entry of `## Decisions` that ends with `From: run`, and so does every question an earlier plan run left open. A comment that answers a question stays a decision of that comment, with its link. The description of the pull request lists a decision of a run under "Decisions to confirm", next to the choices of the task runs: no human made it.

| How a feedback run ends | Status | What follows |
|---|---|---|
| The branch has a new commit and the plan has an open task | stays `factory-status:running` | The first task run starts by itself. It counts as the first of the command, so the chain may make ten task runs. |
| The branch has a new commit, and the plan has tasks and none open | stays `factory-status:running` | The closing run starts by itself. That is the end of a run whose comments ask for no change: the plan names them and gains no task. |
| The branch has a new commit and the plan names no task | `factory-status:review` | A comment says that the chain ended. No run follows. |
| The branch has no new commit, or the pull request or its plan is gone | `factory-status:blocked` | A comment links the run. Apply `factory:implement` to retry. |
| The next run could not be started | `factory-status:blocked` | The plan is changed. Apply `factory:implement` to continue. |

Only a command starts a feedback run, and only as its first run: a run the chain starts is a task run or the closing run, whatever is unread by then. A comment written while a chain runs waits for the next command. A task run and a closing run read no comment.

A finished task is never changed by feedback, here as in a plan run: a comment that asks to undo something becomes a new task that undoes it.

Without an unread comment `factory:implement` starts what it started before: the first open task, or the closing run, which stays the way to run a closing run again after one that ended blocked.

The count that starts a feedback run and what its agent gets can differ, as the section on the plan run says. A feedback run whose agent gets no comment the plan does not name makes no commit and ends `factory-status:blocked`, and so does the next one. `factory:plan` ends the same way there.

## The chain of task runs

On an issue whose pull request holds a plan with an open task, one `factory:implement` starts a chain of task runs, behind a feedback run while a comment is unread. Each run does the first open task, adds one commit whose subject starts with `task-<number>:` to the pull request and leaves one comment on the issue that names its outcome. Nobody has to act between two runs: the job `transition_end` starts the next one, and the issue keeps `factory-status:running` in between. After the last task the chain ends with one more run, the closing run of the next section.

A task run follows the stage skill `factory-task`, which hands the task to the casefile skill `task-run`. The run writes its briefing into the task log before it changes code, makes the smallest change that fulfils the block of its task, with a test where the task changes behavior, and runs the gate. On a green verdict it completes the log.

Then the change is reviewed, before the commit. The reviewer is a subagent with a fresh context, on another model than the agent of the run; [`models.md`](models.md) names both. It follows the casefile skill `task-review`, reads the change and the log, and writes a findings file. The run sorts every finding by the table `## Sorting the findings` of `task-run`, with the ratings the reviewer gave it: a finding whose claim does not hold is declined; one whose fix would deviate from the plan block, or is large and of high benefit, is listed as open; one that is reachable and either of high benefit or small and inside the task is fixed; every other one is declined with its reason. After its fixes the run runs the gate again. After a verdict that is not green it repairs the fix or takes it back, and a finding that is still to fix then is listed as open. A run starts its reviewer once.

Then the change is measured. A second subagent with a fresh context, the quality helper, follows the quality skill that the prompt of the run names, `task-quality` of the kit. It has the quality tool of the repository score every changed file of source code, and a file with a finding once more as the last commit holds it, and writes a quality file that classes each finding. The run decides every finding by the table `## The quality findings` of `task-run`: one the change introduced or made worse is fixed, or accepted with a concrete reason; one that existed before becomes a line of the improvements register `docs/improvements.md`, and its code is not touched. After its fixes the run runs the gate again and has the change measured a second time; there is no second round of fixes. Then it commits the code and the log together, with the register where the check added a line to it.

The log is `docs/work/fq-<issue>/task-log/task-<number>-<slug>.md`; its front matter carries the stage, the task number, the link to the run, the verdict line of the last gate run and the outcome, and the comment of the run links it next to the commit. Its section "Review findings" has one entry per finding, marked `fixed`, `declined` or `open`, or the word `none`. The findings are read there: the findings file is a temporary file of the run and is not kept. An open finding waits for a human, because no run reads it again. Its section "Quality result" holds the answers of the quality tool from the last measurement, one line per file, and "Quality findings" has one entry per finding, marked `fixed`, `accepted` or `registered`, or the word `none`.

The gate of a task run is the one of the default branch: after the switch to the work branch the run puts `gates.sh`, `gates.mjs` and `gates.conf` of `master` back into the working tree. Skills and CLI come from the casefile kit at the pinned commit, as in a plan run.

| How a task run ends | Status | What follows |
|---|---|---|
| Its commit is on the work branch and a task is open | stays `factory-status:running` | The next run starts by itself. |
| Its commit is on the work branch and no task is open | stays `factory-status:running` | The closing run starts by itself. |
| Its commit is on the work branch, a task is open, and it was the tenth task run of the command | `factory-status:your-turn` | Apply `factory:implement` to continue. |
| Its commit is missing | `factory-status:blocked` | No run follows, and the commits of earlier tasks stay on the pull request. Apply `factory:implement` to run the same task again. |

The outcome is read from the work branch: the commit of the task is there or it is not. Why it is missing makes no difference, so a cancelled run and a run that hit its timeout end as blocked like one whose agent gave up. A run stops by itself after the second verdict that is not green, wherever in the run it falls, when its reviewer or its quality helper cannot be started, and when `task-run` stops, as it does after a review that left no findings file and when the quality tool cannot be called; it then commits nothing and posts the blocked report of `task-run` as a comment of its own: the reason, the evidence and a proposal. The [README](README.md) says how to go on from each kind of proposal. A task run reads the block of its task and no comment.

Three more things stop a chain, each as `factory-status:blocked` with a comment: the pull request was closed between two runs, the next run could not be started, or a task run cannot tell which task run of its command it is and so has nothing to start the next run with. When someone finishes the last task by hand between two runs, the next run is the closing run.

Every run of a chain passes the role check of the first one: it validates the person who set the label, not the workflow that started the run.

## The closing run

The closing run is the last run of a chain. It starts by itself after the task run that did the last open task, and the issue keeps `factory-status:running` until it has ended. `factory:implement` starts it as well, on an issue whose plan has tasks and none open, while no comment is unread: after a closing run that ended blocked, or to have the description written again.

A closing run replaces the title and the description of the pull request of its issue. It makes no commit and touches no other pull request; all it adds to the repository are the screenshots of the description, on a branch of their own. Its agent follows the stage skill `factory-close`. It reads the plan, the log of the plan's creation and the task logs on the work branch and writes the description from them alone, not from the diff. Only the part "Visual proof" shows what the run saw for itself.

A description holds what a human has to judge or to check and says where everything else is: what is done, green or as expected becomes a number, and only an exception gets a line. It starts with the goal of the work: one sentence that outlines what the work is for, as the plan says it, and what the plan leaves out. Two sentences of fixed words follow for a reader who does not know the factory: how the pull request was built, and that the table at the end links its sources. A third sentence says what the work has cost so far: how many runs of the factory the issue had before this closing run, and the sum of their AI credits.

| Part of the description | What it holds | Where it comes from |
|---|---|---|
| What was done | What the application does now, by behavior and not by file | `Result` of the task logs |
| Visual proof | For every task whose block names a visual check, the check and a screenshot of the state it describes, taken at the head of the work branch. A check whose state the run could not reach is listed as not shown, with the reason. The part is left out when the plan names no visual check | The line `Visual check` of the task blocks of the plan; the application, which the run builds and opens in a browser |
| How the parts work together | The diagrams of the task logs, each copied as it stands below a line that names its task and says whether it shows the flow `as built` or `as planned`. The part is left out when no log holds a diagram | The Mermaid block of `Result` of a task log, or the one of `Briefing` where `Result` holds none |
| Decided in comments | What a human decided in a comment on the issue or on the pull request, each with the tasks that carry it and the link to the comment. The part is left out when the plan records no decision of a comment | `Decisions` of the plan, without the entries that end with `From: run` |
| Decisions to confirm | The choices of the runs whose result a user of the application would notice, each with its reason and the link to its entry, the open questions of the plan, each with the proposal its tasks were built on, and the decisions a feedback run made in place of such a question | `Own decisions` of the task logs; `Open questions` of the plan; the entries of its `Decisions` that end with `From: run`; `docs-plan-creation.md` for the choices of a plan run |
| Not verified | How many acceptance criteria passed, of how many, and every criterion with another status, with its text and the reason of the log | `Acceptance Coverage` of the task logs; the line of the criterion in the plan |
| Findings not fixed | Every finding of a review and of a quality check that is open, accepted, declined or registered, in this order, with its reason; the fixed ones as a count | `Review findings` and `Quality findings` of the task logs |
| Where to find the rest | A table with one row per task: the link to its log, its commit, the number of its decisions, its findings by state, how many of its criteria passed and the status of its gate. Each count links into the section of the log it counts. Below it the links to the plan and to the log of the plan's creation | The task logs with their front matter; the commits of the pull request, which the start step of the run hands to the agent |

The agent of the closing run decides whether a user would notice a decision; the logs do not tag one, and a decision the agent cannot place is listed. Every other decision stays in its log, and the table counts it. An entry of `Own decisions` that records the fix of a finding is no decision.

A closing run copies a diagram and draws none, because it reads no code. A diagram marked `as planned` was drawn in the briefing of its task, before the code: read it next to the diff. gh-aw passes a diagram on as it is, its arrows, its `participant` lines and a `<br/>` in a label included. Its sanitizer reaches into a fenced block in four cases, each of which changes a label: an address becomes `(<host>/redacted)` unless it is an `https://` address of an allowed host; `data:`, `mailto:`, `tel:` and their like become `(redacted)` together with the text right behind the colon, also at the end of a longer word such as `nzData:issue`; a character reference such as `&lt;` becomes its character, and `…` three dots; and what looks like a secret is masked.

A task block of a plan may name a visual check: a line `**Visual check**` that says where to go in the application and what is to be seen there, or `none`. `plan-run` of the kit writes it, and a human reads it with the plan, before any code is written; no task run executes it. The closing run takes the pictures, once, at the head of the work branch, because a picture from the run of an early task would be stale after a later one. It builds the application, serves it inside the sandbox of the agent, opens each check in a browser and takes one screenshot per check. The build command, the server command and the address of the application are values of the prompt of [`factory-implement.md`](../workflows/factory-implement.md), and nothing else names how this application is built and served. The build uses the `node_modules` of the default branch, as the gate of a task run does. A plan without a visual check gets no build, no browser and no such part.

The run reaches the state of a check as a user would: it opens the route, clicks and types. Where a state needs a value the application does not start with, the run enters it through a form or a dialog of the application. It makes no state behind the application: it changes no file, neither of the application nor of its data, and no script changes the page. A check whose state no input of the application produces is therefore listed as not shown, with what the run found in its place. So is a check beyond the caps of the skill, which are ten browser commands per check, fifty per run and eight screenshots per run. A run whose application does not build or whose browser does not open lists every check as not shown and writes the description all the same: nothing about the screenshots ends a closing run as blocked. A screenshot shows one state and proves nothing beyond it. What the application loads from a host outside `network.allowed` of the workflow is missing in it, because the firewall of the run blocks the request, and its fonts are those of the runner.

An image lives on the orphan branch `assets/factory` of the repository, named by the checksum of its content, and the description shows it by its address there. The job `upload_assets` pushes it, with `contents: write`, and runs only when the agent handed over a screenshot. It does not wait for the threat detection: an image is public before the detection has judged the run. Nothing removes an image again, so the branch grows with every state a closing run shows for the first time, and deleting the branch breaks the images of every description that names it. The work branch and the default branch get no file.

The browser comes through `tools.playwright` of the workflow, which takes no condition: every run of `factory-implement` installs the Playwright CLI and Chromium before its agent starts, 16 to 40 seconds in the runs so far, and only a closing run starts the browser. That setup appends a line to `.gitignore` and puts a skill folder into the workspace; a step of the workflow takes both back, so that every run switches to its work branch from a clean workspace.

The sentence on the cost is counted by the start step of the closing run, and the agent copies it. A run is every run that a comment of the factory or of gh-aw on the issue links. Its AI credits are the figures of its usage, those of the agent and those of the threat detection, so the sum is above the one of `results.md`, which counts no detection. gh-aw rounds every figure, hence "about". The closing run itself is not in the sum: its figures stand in the footer below the description. A run whose comments show no figure that can be read counts as a run, and the sentence then says of how many runs the comments state the cost. The start step reads the oldest 100 comments of the issue; a run that only later comments link is not counted. When that read fails, the description has no such sentence.

A line shows what its part is sorted by: a decision and a criterion start with their task, a finding with its state. No part has a heading per task; the table is the path of a review commit by commit. The last line is `Fixes #<issue>`, so a merge of the pull request closes the issue. The links to the logs and the plan go through the hash of the head of the work branch and outlive the branch. The title is `[factory] ` and one line that says what the work is.

The status of a gate is the copy its log holds, written by the agent of the task run. A closing run runs no gate.

| How a closing run ends | Status | What follows |
|---|---|---|
| Its description is on the pull request, which is a draft against `master` whose title starts with `[factory] ` | `factory-status:review` | The chain is finished. Review the pull request. |
| The pull request is no such draft any more | `factory-status:blocked` | A comment names that cause. Restore the title, the draft state or the base by hand, then apply `factory:implement`. |
| Anything else | `factory-status:blocked` | A comment links the run. Apply `factory:implement` to run the closing run again. |

A work branch without a task log gets no description, because there is nothing to write it from: the agent makes no update and says so in a comment of its own, and the run ends by the last row. Applying `factory:implement` again changes nothing then. That takes tasks that were committed by hand; a task run commits its log with its code.

The outcome is read from the pull request, as the outcome of a task run is read from the work branch. A description counts as written by a run when the body of the pull request holds the footer gh-aw puts below it, with the link to that run. The title is checked because the factory writes only to pull requests whose title starts with `[factory] `: one that lost the prefix takes no further push and no further description.

A closing run is no task run. The cap of ten task runs does not hold it back, and a chain that stops at the cap with a task open starts none. A single-task run gets no closing run either: its pull request has no plan.

## Status of an issue

```mermaid
flowchart LR
    idle(["no status label,<br/>or any but running"]) -- "command starts a run" --> running["factory-status:running"]
    running -- "single-task run: a pull request is open<br/>closing run: its description is on the pull request<br/>plan run: no comment to read, no new commit, no task open" --> review["factory-status:review"]
    running -- "task run: its task is done: the next task run<br/>starts, or the closing run after the last task<br/>feedback run: the plan has a new commit:<br/>the first task run starts, or the closing run" --> running
    running -- "tenth task run of a command:<br/>its task is done, a task is open" --> turn["factory-status:your-turn"]
    running -- "plan run: the plan is on the pull<br/>request, the branch has a new commit,<br/>or no comment to read and a task open" --> turn
    running -- "the run did not<br/>reach its result" --> blocked["factory-status:blocked"]
    running -. "command: ignored" .-> running
    review -. "factory:plan without an unread comment, and both commands<br/>without a plan: rejected while the pull request is open" .-> review
```

The status at the end of a run is read from the pull request and the work branch, not from a report of the agent. `factory-status:blocked` does not say that the agent failed. It says that the run did not reach its result, a pull request in the case of a single-task run, the commit of its task in the case of a task run, a new commit with the plan in the case of a plan run and of a feedback run, and its description on the pull request in the case of a closing run, and that a human has to act.

Every run that starts an agent comments the issue itself: `transition_start` says what started, `transition_end` what the run reached, and both link the run log. The comments gh-aw would add at the start and the end of a run are switched off in the workflow: a run the chain starts would get neither, so the issue would show a different picture for the first run than for the others.

One comment of gh-aw stays, because its footer names the model and the AI credits of the run. After a push it stands on the pull request, one per commit of a task run, of a later plan run or of a feedback run, and the end comment of that run repeats its usage figures on the issue; a run without a push shows none. After a new pull request it stands on the issue and names that pull request. A closing run gets no comment of gh-aw: the footer stands below the description it wrote, and the end comment of the run repeats its usage figures on the issue. A single-task run gets no end comment of `transition_end` for that reason; the first plan run of an issue gets its task list next to it.

The usage figures read like `copilot · sonnet55 · ~66 AIC · ⌖ ~2 AIC · ⊞ 5.3K`, and like `copilot · auto (Claude Sonnet 5.5) · ~25 AIC · ⌖ ~1 AIC · ⊞ 5.2K` for a plan run, whose workflow names no model: the engine and the model of the agent, then the AI credits of the agent, in a task run with those of its reviewer, whose model the figures do not name, behind `⌖` the AI credits of gh-aw's threat detection, a model call of its own that checks the result of the agent, and behind `⊞` the tokens of the first request of the run, which is the weight of the prompt and the tools before any work. One AI credit (AIC) is 0.01 USD.

No label locks an issue. After a pull request was merged or closed, `factory-status:review` stays on the issue and means nothing for the next command: with no open pull request, `factory:implement` starts a new single-task run.

## Starting and retrying

Apply a command to an issue without an open pull request, or to one whose pull request holds a plan with an open task, whatever its status label; `factory:implement` also to one whose plan has tasks and none open, and `factory:plan` to one whose plan has no open task after a comment on the issue or on its pull request that asks for a change. On a blocked issue that is the retry: `factory:plan` after a plan run, `factory:implement` after any other run. Once the run has passed the role check, it sets `factory-status:running` in place of any other status label. Until then the issue shows only that the command label is gone; when GitHub has no runner free, that can last minutes. The comment that links the run comes together with `factory-status:running`.

Only actors with the role admin, maintainer or write start a run. A label event from anyone else starts nothing and leaves the labels as they are.

## Commands that are ignored

Runs for one issue never overlap: a second run waits until the first has ended, and every waiting run is kept in the order of arrival. Two checks decide whether a command counts.

- **The issue carried `factory-status:running` when the label was applied.** No job runs for that event. The command label stays on the issue, because only a run removes it; the active run clears it when it ends. During a chain this holds from its first run to its last, and the chain continues with the run that was waiting.
- **The issue carries `factory-status:running` when the run of the event starts.** The run posts a comment that it ignored the command and ends without starting the agent.

A command applied in the seconds after a run has removed the command label and before it has set `factory-status:running` passes the first check and waits. When its turn comes, it is decided like any other command: after a run that opened a pull request it is rejected, after a blocked run it is the retry.

## When a status label is stuck

The factory holds through a short outage of the GitHub API by itself. A read that GitHub answers with HTTP 502, 503 or 504 is tried again, up to four times with pauses of 10, 30, 60 and 90 seconds, in `transition_start` as in `transition_end`; the job log has a line `read repeated` for each of them. A write is not tried again: a comment whose answer was lost would be posted twice.

When the end step of `transition_end` fails all the same, a last step of that job sets `factory-status:blocked` in place of every other status label, removes the command labels and comments that the end step failed, with the link to the run. That step reads nothing, so `factory-status:blocked` says less than usual here: the run may have reached its result. Read the pull request and the work branch, then apply the command that fits. It need not be the command of that run: after a plan run whose commit is on the work branch, `factory:implement` comes next.

`factory-status:running` still outlives its run in four cases:

- The outage outlasts the job: the last step writes through the same API, and its writes are not tried again.
- `transition_end` does not run or cannot check out the factory scripts, which a forced cancellation of the run can cause.
- `transition_start` fails after it has set the label: the agent and `transition_end` are skipped then.
- The next run of a chain was started and never reaches `transition_start`.

Every later command is ignored then, and its label stays on the issue. See that no run is active, remove `factory-status:running` and the command label by hand, and read the work branch before the next command.

## Live checks

`live-check.sh` is a tool for checking the workflows on GitHub, not a part of the factory. It applies a command to an issue, or with `new` to a throwaway issue it creates, and prints the label changes, the runs, the pull request of the issue and the new comments. The third argument names the command, `plan` or `implement`.

```sh
./.github/factory/live-check.sh <owner/repo> <issue|new> implement         # apply the label and watch
./.github/factory/live-check.sh <owner/repo> <issue|new> plan              # the same for factory:plan
./.github/factory/live-check.sh <owner/repo> <issue|new> implement again   # second label while the run is active
./.github/factory/live-check.sh <owner/repo> <issue|new> plan cancel       # cancel the first run once it is running
```

Called for an issue whose pull request is open and holds no plan, it shows a rejected command; called with `implement` for one whose plan has no open task, it starts a closing run, and with `plan` it shows a rejected command there. While a comment on the issue or on its pull request is unread, `implement` starts a feedback run first and `plan` a plan run. Every call starts a real run, and a run that reaches the agent costs AI credits.

A plan run needs no fixture: `plan` on a throwaway issue. The planner reads the text of that issue, so the number of tasks in its plan is not fixed; check the chain with `fixture.sh`.

`fixture.sh` prepares an issue for a check of the chain alone: a throwaway issue, its work branch with a plan of one trivial task, and the draft pull request. One task is a chain already, because its task run starts the closing run, and every further task run costs AI credits. A fifth argument tells `live-check.sh` how many runs to expect, for a chain one more than the open tasks of its plan, and one more again while a comment is unread, for the feedback run; the watch also ends when no run was open for a minute, because a blocked chain starts no next run. How many tasks a feedback run appends is not known before it ends, and the script gives up after 40 minutes: for a longer chain, wait for the status label of the issue in a loop of your own.

```sh
./.github/factory/fixture.sh <owner/repo> new                              # prints the number of the issue
./.github/factory/live-check.sh <owner/repo> <issue> implement plain 2     # follow the task run and the closing run
./.github/factory/fixture.sh <owner/repo> clean <issue>                    # close the fixture, delete its branch
```

A task run with its review takes seven to twelve minutes from its start to its end, a closing run about seven, and up to ten when it takes a screenshot.
