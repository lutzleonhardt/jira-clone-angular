# Task 28 — Add the cost of the runs to the description

### Task

Give the description of a pull request one sentence on what its work has cost so far: how many runs of the factory the issue had before the closing run and the sum of their AI credits, counted by the start step from the comments on the issue and copied by the agent, as the commits of the tasks are. The task was cut at its start from "the numbers of the work" to the cost.

### Status

DONE

All seven instructions of the rewritten block are done. The script with its tests, the output of the start job with the prompt value and the lock file, the stage skill, `labels.md` and the row of the README landed as `ae0e7ba`, which was pushed on the user's go-ahead together with `f323e98`, the record of the live check of Task 27.6. On it the live check ran on the fork on 2026-12-16: the closing run 49801788613 on issue 55 wrote the description of pull request 57 with the sentence "Before this description was written, the factory ran 10 times on the issue, for about 709 AI credits.", as its start step had counted it, the checker found no difference between that body and the logs, and the issue ended `factory-status:review`.

No run on GitHub had comments that could not be read or a usage without a figure; that part rests on the tests. The row of `results.md` and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

### Runtime model

The start of a closing run as it stands with this task. Everything behind the outputs is the model of Task 20 and unchanged.

```mermaid
sequenceDiagram
  participant S as Closing run, transition_start
  participant I as Issue
  participant A as Closing run, agent
  participant P as Pull request
  S->>I: sets factory-status:running and comments "Started the closing run."
  S->>I: reads the oldest 100 comments and keeps those of the Actions bot
  alt the read answers
    S->>S: per linked run its AI credits, without this run, then one sentence
  else the read fails
    S->>S: no sentence, one line in the job log
  end
  S->>A: outputs kind=close, pr_number, task_commits and run_costs
  A->>P: update_pull_request, the sentence copied behind the paragraph of fixed words
  Note over P: the figures of this closing run stand in gh-aw's footer below the body
```

### Files Modified

- `.github/factory/run-costs.mjs` (new) — `costOfEarlierRuns`: from the bot's comments on an issue the runs they link, the AI credits each names, and the sentence
- `.github/factory/run-costs.test.mjs` (new) — eight tests on comments as the factory and gh-aw write them
- `.github/factory/transition-run.mjs` (modified) — the output `run_costs` of the start step; `runCostsOf`, which catches a failed read; `startsClosingRun`, which `taskCommitsOf` now asks as well; `startRun` takes the address of the run and a function that reads the comments
- `.github/factory/transition-run.test.mjs` (modified) — the helper `start` hands in the address and the comments; `run_costs` in the six full outputs; three tests of the start of a closing run
- `.github/factory/github-access.mjs` (modified) — `readBotComments`: its parameter is the number of the issue or of a pull request; comments only, no call changed
- `.github/workflows/factory-implement.md` (modified) — the output `run_costs` of `transition_start`, and one value in the section "Closing run"
- `.github/workflows/factory-implement.lock.yml` (modified) — compiled: the output and its deferred binding
- `.github/skills/factory-close/SKILL.md` (modified) — the value among the values of the prompt, a row in "Sources", the placeholder behind the paragraph of fixed words, and two rules: copy the sentence as it stands, and count nothing without it
- `.github/factory/labels.md` (modified) — "The closing run": the third sentence, and a paragraph on what counts as a run, which figures are added, and what is left out
- `.github/factory/README.md` (modified) — "Parts": the row of `run-costs.mjs`
- `.github/factory/results.md` (modified) — the row of the closing run 49801788613 in the section of the fourth slice, whose text now speaks of four runs and names this log as a source
- `docs/work/master/plan.md` (modified) — the block of Task 28 rewritten; the preamble of the fourth slice, the line "Spec:" and one discovery of Task 27.5 name the cost in place of the numbers
- `docs/improvements.md` (modified) — one entry: the runs past the first 100 comments of an issue
- `docs/work/master/task-log/task-28-cost-of-runs-in-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 28; by search the lines that name Task 28, `T28-`, "In numbers" and XC-24
- `docs/work/master/task-log/task-27.6-diagram-in-pr-description.md` in full; of `task-20-pr-description-from-logs.md` the runtime model and, by search, the lines on `task_commits`
- `.github/factory/github-access.mjs`, `transition-run.mjs`, `run-comments.mjs` and `github-access.test.mjs` in full; of `transition-run.test.mjs` the helpers, the tests of the start step and the tests of `usageOf`
- `.github/workflows/factory-implement.md` — the jobs `transition_start` and `transition_end`, and the prompt
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run" and "Status of an issue"; `.github/factory/README.md`, "Parts"; `.github/factory/compile.sh`; of `.github/factory/results.md` the lines on AI credits, by search
- On the fork, through the API without a login: the 21 comments of issue 55
- `origin/master` against `origin/factory/fq-55`, as `git diff --numstat`, for the briefing of the first cut of the task

- `.github/factory/live-check.sh` — its head; `.github/factory/labels.md`, "Live checks"; `.github/factory/results.md` — "How to read a row", the section of the fourth slice and the answer on the cost of a run
- On the fork, for the live check, through the API without a login: run 49801788613 with its jobs, pull request 57 after the run, the 23 comments of issue 55
- With a login: the artifact `agent` of the run, of it `aw-prompts/prompt.txt`, `agent_usage.json`, `safeoutputs.jsonl` and the names of the tool calls of `agent-session.jsonl`
- Outside the repository: the checker of the session of Task 27.6, and the body of pull request 57 that session had saved

### Key Decisions

Decided by the user:

- **The task is cut to the cost.** The briefing had the block as planned: one line with the lines of the pull request by class, its tasks, its commits, the runs and their AI credits, in 12 files. The user asked whether that matters, because git and the page of a pull request show how much was changed. The session agreed for all but two numbers: the split of the lines by class and the sum of the cost stand nowhere. The user kept the cost alone, because a customer may ask what a pull request has cost; how many files and lines it has, a reader can look up.
- **The sum holds the threat detection.** The session had recommended the credits of the agent alone, as `results.md` counts them, and changed that with the cut: a number that states a cost holds what was billed. For the ten runs of issue 55 that is 709 in place of 689.
- **gh-aw's footer is a second source.** The first plan run of an issue has no usage line; without the footer every sum would miss that run.
- **AI credits only, no amount in USD.** The rate would be a constant of the script.
- **One sentence behind the paragraph of fixed words, no part "In numbers".** A single sentence needs no heading, and the paragraph already says how the pull request was built.
- **A module of its own,** `run-costs.mjs` with its test, and not more code in `transition-run.mjs`, which had 471 lines.
- **Two limits are written down and not built around:** the oldest 100 comments of an issue, and, in the first cut, the 300 files of a comparison, which the cut made moot.
- **The wrap-up and the commit come before the live check.**

Made while building:

- **A run is a run id that a comment of the bot links,** and the run that asks is left out by its id, not by the order of the read. The start step comments before it reads, and a re-run of failed jobs keeps the id of its run, so comments of the asking run can stand on the issue either way.
- **A run counts once, with the first figure that can be read.** A run has a start comment and an end comment, and gh-aw's comment can name the same usage a second time.
- **The line of a usage is found by what it holds,** parts that end with ` AIC`, and not by its start. `Usage: ` belongs to `run-comments.mjs` and `> Generated by [` to `transition-run.mjs`; found by content, the new module repeats neither.
- **One figure that cannot be read makes its line unread.** `\~1.2K AIC · ⌖ \~2 AIC` would otherwise count as 2. The run then counts without a cost.
- **Three forms of the sentence:** with the sum when every run names its cost; with a second sentence, "The comments on the issue state the cost of 9 of these runs: …", when some do not; the count alone when none does. Without a linked run the output is empty.
- **"about" and no tilde.** gh-aw rounds every figure, and it puts a backslash before a tilde in what it publishes.
- **`startRun` gets a function that reads the comments, as its fourth parameter,** and calls it for a closing run only. Rejected: the read in `main` behind `startRun`, which would leave the catch untested and build the outputs in two places; a read among the writes of `IssueWriter`; a read at every start, one more call for runs that never use it.
- **`startsClosingRun` is a function** because `taskCommitsOf` and `runCostsOf` ask the same question.
- **`readBotComments` keeps its call and gets a wider parameter.** The address of the API is the same for an issue and a pull request. No test of the access layer changed.
- **The output is `run_costs`,** and the prompt calls it "Cost of the earlier runs, one sentence or nothing", so that an empty value reads as a case and not as a gap.
- **The skill forbids the agent to count on its own.** Without the sentence the paragraph ends after two sentences. An agent that has the usage of five end comments in mind could otherwise add them up.
- **The criteria of the block are numbered anew,** three in place of four. Nothing referred to the old numbers: no code, no test and no log.
- **The paragraph of the README on the review is not touched,** as Task 27.6 left it: it does not list what a description holds.
- **No dry run with a subagent.** The change of the skill is one sentence to copy, and the live check shows what a run does with it.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

— session 2026-12-16, after the commit `ae0e7ba`

Decided by the user:

- **The push of `ae0e7ba`, with `f323e98` below it, and the closing run on issue 55,** with one go-ahead for both. The session had read the user's "go on, wrap-up and commit first" as that go-ahead and tried the push right after the commit; the permission layer of the session refused it, nothing was pushed, and the session asked.
- **The record is a commit of its own,** as for the Tasks 27 to 27.6: the commit of the task is pushed.

Made while recording:

- **The output of the start job is read from the prompt of the agent.** The job log names an output that was set and not its value. The artifact `agent` holds the prompt as the agent got it, with the value in the line "Cost of the earlier runs, one sentence or nothing".
- **The sentence was counted a second time from the comments as they stood after the run,** with the address of the run as the asking run. It is the same sentence, because the two comments the run added link the run itself.
- **The checker of Task 27.6 got a sixth argument, the cost sentence,** and expects it behind the paragraph of fixed words; without the argument it expects the two sentences. It stays outside the repository, as Task 27.5 decided: Task 34 changes the form of a body again.
- **The credits of the row are those of `agent_usage.json`,** as the section of `results.md` says. The footer of gh-aw rounds them to 29.
- **The answer on the cost of a run is not touched:** 28.6 lies inside "16 to 30" for a closing run. "A run next to its limits" is not touched either, as in the Tasks 27 to 27.6.
- **No rule follows from the four entries of "Decisions to confirm".** The run of Task 27.6 listed five, with "An empty input saves the estimate as null" (task 2, D3); this run left it out, as the run of Task 27.5 had. The entry of the improvements register on a mark for a decision in the task log names the cause.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - The start step of a closing run writes the output `run_costs`: one sentence that names the runs the bot's comments on the issue link, without the run itself, and the sum of their AI credits with the threat detection. On the comments of issue 55 of 2026-12-16: "Before this description was written, the factory ran 10 times on the issue, for about 709 AI credits." The closing run 49801788613 copied it into the description of pull request 57, unchanged.
  - A run without a figure that can be read counts as a run and not in the sum, and the sentence says of how many runs the comments state the cost.
  - A read of the comments that fails leaves the output empty, and the start step still starts the closing run with every other output unchanged. No other kind of run reads the comments.
- **Plan deviations:**
  - The block as planned, "Add the numbers of the work to the description" → one sentence on the cost alone, and the block rewritten before any code → the user's cut, see Key Decisions.
  - "read from the usage lines of the comments the factory left on the issue" → also from gh-aw's footer on the issue → the first plan run has no usage line.
  - The discovery "the first number is the AI credits of the agent …, the one behind `⌖` those of the threat detection", and the check value of 599.5 credits in seven runs → both figures are added, and the values to check against are read from the comments → the sentence states a cost; `agent_usage.json`, where 599.5 comes from, is not what the start step reads.
  - Key Locations, `transition-run.mjs` and `USAGE_TEXT` → the counting lives in the new `run-costs.mjs`, and `USAGE_TEXT` is not used → a pure function with a test of its own; the sentence takes numbers out of a usage and no text.
  - Instruction 4 as planned, a part "In numbers" behind "What was done" → a third sentence of the paragraph of fixed words → one sentence needs no heading.
  - Instruction 7, "Compare the sentence … with the output of the start job" → compared with the prompt of the agent in the artifact of the run, which holds that output, and with the sentence counted again from the comments → the job log names an output and not its value.
- **Assumptions / choices:**
  - A comment of the bot links one run. The first run id of a comment is taken as its run.
  - gh-aw writes a figure as digits with an optional fraction, an optional tilde and an optional backslash before it. Read on issue 55; a figure of 1,000 credits and more was never seen, and a run is capped at 300.
  - Every comment of gh-aw about one run names the same usage, so the first figure can stand for the run.
  - The comments of an issue hold no text of a human among those of the bot: `readBotComments` keeps the comments of `github-actions[bot]` alone. A comment the agent wrote through `add_comment` is one of them; a line of it that looks like a usage would be counted, as a number.
- **Scope notes:**
  - `startRun` has a new signature, and it is the start step of `factory-plan` as well. That workflow maps no output `run_costs` and its lock file is unchanged; a plan run never reads the comments.
  - `docs/work/master/plan.md` changed in three places outside the block of the task.
  - `docs/improvements.md` got one entry.
  - The live check replaced the description of pull request 57 once more and added two comments to issue 55.
- **Read next:**
  - `.github/factory/run-costs.mjs`, `creditsOfLine` and `costOfEarlierRuns` — what counts as a figure and what as a run; a wrong sum would stand in a description as a fact.
  - `.github/factory/transition-run.mjs`, `runCostsOf` — the catch that keeps a failed read from stopping a closing run, and the place of the read behind the label write and the start comment.
  - `.github/skills/factory-close/SKILL.md`, "Body", the bullet "The paragraph of fixed words" — whether an agent copies the sentence and leaves the paragraph alone without it.

### Test Evidence

All on 2026-12-16 in the session sandbox, on the final state.

- `node --test .github/factory/*.test.mjs` → `tests 171`, `pass 171`, `fail 0`. Before the task: 160. New: eight tests of `run-costs.test.mjs` and three of `transition-run.test.mjs`. The test of a failed read prints `no cost of the earlier runs: gh: Forbidden (HTTP 403)` to the error output, which is the line of the job log.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, twice, for the compile and the validation. The sandbox refused the compiler two calls of `api.github.com`. The lock file of `factory-implement` differs in the hashes of its metadata, in the output `run_costs` of `transition_start` and in its deferred binding `GH_AW_DEFERRED_73B54020853A49B1`, which is added to the lists of the prompt environment; `factory-plan.lock.yml` is unchanged.
- No line of a changed or new script is longer than 100 characters. Prettier is not installed in the repository, so the width was checked with `awk`.

The script on the real comments. The 21 comments of issue 55, all of `github-actions[bot]`, read through the API on 2026-12-16 and handed to `costOfEarlierRuns`:

| Asking run | Sentence |
|---|---|
| a run that no comment links | Before this description was written, the factory ran 10 times on the issue, for about 709 AI credits. |
| 49766364898, the last closing run | Before this description was written, the factory ran 9 times on the issue, for about 676 AI credits. |

- By hand from the same comments: one plan run with 40 and 2 credits in gh-aw's footer of "Pull request created", five task runs with 90, 120, 107, 133 and 89, four closing runs with 25, 26, 28 and 31, each with 2 of the detection. 689 and 20 are 709; without the last closing run, 31 and 2 less.
- The end comment of the plan run lists the tasks and has no usage line. Every usage on the issue writes its figures as `\~90 AIC`, with a backslash.

The first cut of the task, for the briefing: `git diff --numstat origin/master...origin/factory/fq-55` has 28 files with 1,188 added lines and 1 removed, of which 292 and 0 are in files that end with `.spec.ts`, 619 and 0 under `docs/work/fq-55/` and 277 and 1 elsewhere. Nothing of it is built.

Temporary files, outside the repository: the comments of issue 55 as `issue55-comments.json` in the temp directory of the session, and the new block of the plan in its scratchpad. No probe is in the tree.

Not tested: everything on GitHub, and with it the copy of the sentence by the agent, the sentence after gh-aw's two stages, and a description without the sentence; an issue with more than 100 comments; a figure of gh-aw in another form than the ones of issue 55; a re-run of the failed jobs of a closing run.

— session 2026-12-16, after the commit `ae0e7ba`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the watch and the download of the artifact ran outside the session sandbox, the reads through the API inside it. The run ran the workflow of `origin/master` at `ae0e7ba`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 implement` | [49801788613](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49801788613) | `issues` | close | 7.4 min | 28.6 | `factory-status:review` |

"Duration" is the time from the creation of the run, 12:56:36, to its last update, 13:03:59. The credits are those of `agent_usage.json`, 28.57146.

- The push: `d64e586..ae0e7ba  master -> master`. A first try, right after the commit, was refused by the permission layer of the session before git ran.
- The watch: the issue went from `factory-status:review` to `factory-status:running` at 12:57:47 and back at 13:03:36. All eight jobs succeeded; `transition_start` ran from 12:57:32 to 12:57:45, the job `agent` from 12:57:48 to 13:01:22, 3.6 minutes.
- Comments on the issue: "Started the closing run." at 12:57:42 and "The closing run wrote the description of pull request #57. Review the pull request." at 13:03:32, with the usage `copilot · sonnet55 · \~29 AIC · ⌖ \~2 AIC · ⊞ 5.6K`. The issue has 23 comments now, all of `github-actions[bot]`.

The sentence at its four places:

| Place | What it holds |
|---|---|
| The prompt of the agent, `aw-prompts/prompt.txt` of the artifact `agent`, line 220 | `- Cost of the earlier runs, one sentence or nothing: Before this description was written, the factory ran 10 times on the issue, for about 709 AI credits.` |
| The call of the agent, the one entry of `safeoutputs.jsonl`: `update_pull_request` with the number 57, the title and a body of 9,428 characters | the sentence, behind the two sentences of fixed words in one paragraph |
| The body of pull request 57 after gh-aw, 82 lines and 10,438 characters with the footer | the same paragraph; "AI credits" stands in the body once |
| `costOfEarlierRuns` on the 23 comments, asked by run 49801788613 | the same sentence |

- The start step read the comments after it had written its own start comment, at 12:57:42. The sentence counts ten runs, so that comment was left out by the id of its run.
- The checker on that body, against the logs of `origin/factory/fq-55`, with the sentence as its sixth argument: no difference. It found the goal, the cost and the diagrams of the tasks 2 and 4, each `as planned`. Before the run, on the body of run 49766364898: no difference without the argument, and with it the one missing sentence and nothing else.
- Pull request 57 afterwards: "[factory] Time tracking for issues", an open draft against `master` at `6727c0e`, `updated_at` 13:03:17. The footer below its body names this run with `\~29 AIC · ⌖ \~2 AIC`.
- The goal reads "Issues show and edit their estimate, time spent and time remaining in hours: in the detail view and as the estimate on the board card. Not part of it: the dialog for a new issue, sums per column."
- "What was done" has four bullets, with the tasks 3 and 4 in one. "Decisions to confirm" has four entries: the plan, task 1 D3, task 2 D2 and task 5 D2.

On the final state of the tree, which differs from `ae0e7ba` in `results.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 171`, `pass 171`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the watch, the artifact `agent` of the run, the answers of the API and the checker `t28-check.py` lie in the scratchpad of the session under `t28/`, outside the repository.

Not tested: a closing run whose start step could not read the comments, and with it a description without the sentence, on GitHub; a run without a figure among the runs of an issue, on GitHub; the second form of the sentence after gh-aw's two stages; an issue with more than 100 comments; the page of pull request 57 in a browser.

### Acceptance Coverage

- **T28-AC-01** — passed: `run-costs.test.mjs` "T28-AC-01: the runs are counted and their credits added, the detection included" and `transition-run.test.mjs` "T28-AC-01: it hands on what the runs before it cost, without its own comment". Live: the description that run 49801788613 wrote states ten runs and about 709 AI credits, which is what the comments of issue 55 add up to with the detection.
- **T28-AC-02** — partial: verified live, no automated test. The prompt of the agent of run 49801788613 holds the sentence of the start job, and the call of the agent and the body of pull request 57 hold it unchanged.
- **T28-AC-03** — partial: tested for the script, `run-costs.test.mjs` "T28-AC-03: a run without a figure counts as a run and not in the sum" and "T28-AC-03: a usage with a figure that cannot be read states no cost", and `transition-run.test.mjs` "T28-AC-03: comments that cannot be read cost the sentence, and the run starts". That a closing run writes its description without the sentence rests on the rule of the skill; no run and no dry run showed it.
- **XC-24** (contribution) — the closing run 49801788613 is a row of `.github/factory/results.md`.

### Open Issues

- Promoted: the runs that only a comment past the first 100 of an issue links are not counted (→ improvements register)

Closed by the live check: the run on issue 55 that this section named, and the line of the checker for the third sentence.

### Context for Next Task

What a later task builds on:

- `needs.transition_start.outputs.run_costs` is one sentence or empty. It is empty for every run that is no closing run, when the comments of the issue link no earlier run, and when the read of the comments failed.
- `costOfEarlierRuns(comments, runUrl)` of `run-costs.mjs` takes the bodies of the bot's comments and the address of the asking run. It reads a run id behind `/actions/runs/` and the figures of the first line whose parts end with ` AIC`.
- `startRun(facts, event, writer, readIssueComments)`: `event` carries `runUrl` next to `runLink`, and the fourth parameter is called for a closing run only. A test of the start step hands the comments in as the third argument of the helper `start`.
- `readBotComments(number)` of the access layer reads the comments of the issue as well as those of a pull request.
- A body starts with the goal, then the paragraph of fixed words with the cost as its third sentence. The parts behind it are those of Task 27.6.
- The sentence passes gh-aw's two stages as every part of a body does. It holds letters, digits, a comma and full stops; its second form holds a colon behind "runs".

For the next closing run on issue 55:

- It will name eleven runs and about 740 AI credits: the ten of this check and run 49801788613 with 29 and 2.
- The checker says what a body breaks: `t28-check.py <repository> origin/factory/fq-55 55 <body file> <task>=<hash>,… [<cost sentence>]`, in the scratchpad of this session under `t28/`. A part that a later task adds to a body needs a line in it.
- The value of an output of the start job is not in the job log. Read it in `aw-prompts/prompt.txt` of the artifact `agent`, which needs a login.
- A closing run took 7.4 minutes and 28.6 AI credits here.

State of the fork after the check:

- `origin/master` is at `ae0e7ba`; the record of the live check is local and not committed.
- Issue 55 carries `factory-status:review`, and pull request 57 has the description of run 49801788613. The other issues and pull requests were not touched.

Gotchas:

- `./.github/factory/compile.sh` runs inside the session sandbox with gh-aw `v1.2.2` installed. The compiler tries `api.github.com` twice and compiles without it.
- A read of the public API with `curl` needs the host `api.github.com` named for the command in this session; without it the sandbox answers 403.
- `npx prettier` reaches for the registry: the repository does not install it.
- `git push`, `gh` with a login and `live-check.sh` need a command outside the session sandbox. The permission layer of the session let the push pass only after the user had named it in so many words.
- `live-check.sh` prints a hint of `gh` on `gh event listen` twice into its output; it is no error.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |   5 +-
 .../task-28-cost-of-runs-in-description.md         | 127 ++++++++++++++-------
 2 files changed, 89 insertions(+), 43 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/work/master/task-log/task-28-cost-of-runs-in-description.md
```

HEAD is `ae0e7ba`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 1f8956df-2c4d-43bc-a063-154dba6296d2 (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/1f8956df-2c4d-43bc-a063-154dba6296d2.jsonl
