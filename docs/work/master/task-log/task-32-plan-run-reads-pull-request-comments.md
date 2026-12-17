# Task 32 — Let a plan run read the comments of the pull request

### Task

A plan run reads what a human wrote on the pull request of its issue as it reads the comments of the issue: the conversation, the texts of the submitted reviews and the comments on lines of the diff. The start job counts these three kinds as unread comments too, so `factory:plan` on a finished plan starts a plan run after a review.

### Status

DONE

All seven instructions of the block are done. The stage skill, the count with its tests, the wording of two comments, the prompt with its lock file and the documents landed as `a5857bc`, which was pushed on the user's go-ahead.

On that commit the live check ran on the fork on 2026-12-16, on issue 55 with pull request 57. The owner's review with a text, one comment on a line and one comment in the conversation started a plan run on the plan of six finished tasks, with no new comment on the issue: the start job counted 3. The run appended the Tasks 7, 8 and 9, one per comment, named each comment by its link, and the task for the comment on the line names its file and line 36. A second comment on a line, whose thread was resolved before the command, was counted by no job, left out by the agent and is in no line of the plan. `factory:implement` then ran the three tasks and the closing run, which wrote the description again.

Not shown by a run: a reply in a thread, an outdated thread under a plan run, a comment of a bot on a line, a `first` plan run next to these reads, and a comment of anyone but the owner. The rows of `results.md`, one closed entry of the register and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

### Runtime model

A plan run from this task on. New against the model in the log of Task 31 are the three reads of the pull request in the start job, the rule on what of them is a comment to read, and the three calls of the agent.

```mermaid
sequenceDiagram
  participant H as Human with write access
  participant G as GitHub, issue and pull request
  participant S as transition_start
  participant A as Agent, factory-plan then plan-run
  participant E as transition_end
  H->>G: submits a review with a text and comments on lines, comments in the conversation or on the issue
  H->>G: applies factory:plan to the issue
  G->>S: run of factory-plan
  S->>G: reads labels, pull request, plan and commits
  S->>G: REST: the comments of the issue, link and author
  opt the issue has an open pull request
    S->>G: REST: the conversation, link and author
    S->>G: REST: the reviews, link, author, submitted or not, with a text or not
    S->>G: GraphQL: the threads on lines, resolved or not, link and author of each comment
  end
  S->>S: input is every comment but a review without a text or not submitted and a comment of a resolved thread
  S->>S: unread is the input of owner, member or collaborator, no bot, whose link the plan does not name
  alt plan without an open task, unread is 0
    S->>G: comment that says where to write the change, no label changes
    Note over A,E: no agent starts
  else every other station that starts a plan run
    S->>G: factory-status:running and the start comment
    S-->>E: outputs head and unread_comments, through env
    S->>A: kind plan, first or later
    A->>G: github issue_read get_comments, through the gateway
    opt kind later
      A->>G: github pull_request_read get_comments, get_reviews and get_review_comments, through the gateway
    end
    A->>A: leaves out bots, reviews without a text and resolved threads, hands the rest to plan-run
    A->>G: one commit with the changed plan, or none and a comment with the reason
    E->>G: the end of a plan run as in Task 31
  end
```

The start job and the agent read apart, as before. The start job reads with `gh` and holds no text of a comment: of a review it gets two truth values, of a thread one. The agent reads through the gateway alone, which filters by author. The count decides which run starts and how a run without a new commit ends; what the agent reads is decided by the gateway and the stage skill.

### Files Modified

- `.github/skills/factory-plan/SKILL.md` (modified) — step 3 reads the comments of the pull request in a `later` plan run; the section "Comments" has a part per place, with the three calls of `pull_request_read`, what of an answer is a comment, what a comment on a line and a reply bring along, and how a bot is told on a line; the rule that forbade the comments of a pull request now names the one of the prompt
- `.github/factory/github-access.mjs` (modified) — `readCommentAuthors(number)` takes the number of the issue or of a pull request; `readPullRequestComments(pullRequest)` reads the conversation, the reviews and the threads; the filters `REVIEW_AUTHORS` and `REVIEW_THREADS`, the query `REVIEW_THREADS_QUERY`; the helper `readPages`; the types `AuthoredReview`, `ReviewThread` and `PullRequestComments`
- `.github/factory/github-access.test.mjs` (modified) — the suite "who wrote on a pull request" with six tests; the stand-in for `gh` answers the reviews and the threads; the four tests of Task 31 pass the number
- `.github/factory/unread-comments.mjs` (modified) — `inputComments(issueComments, pullRequest)`: what of an issue and its pull request a plan run takes as input
- `.github/factory/unread-comments.test.mjs` (modified) — the suite "what of a pull request is a comment to read" with seven tests
- `.github/factory/transition-run.mjs` (modified) — the start step reads the comments of the pull request when the issue has one and counts over both; the head comment and two type comments
- `.github/factory/transitions.mjs` (modified) — `NO_UNREAD_COMMENT_COMMENT` and `PLAN_UNCHANGED_COMMENT` name the pull request and say that a review has to be submitted and that the command goes to the issue; one type comment
- `.github/factory/transitions.test.mjs`, `.github/factory/transition-run.test.mjs` (modified) — the two texts as the tests quote them
- `.github/workflows/factory-plan.md` (modified) — two sentences of the prompt name the comments of the pull request
- `.github/workflows/factory-plan.lock.yml` (modified) — compiled: the `body_hash` of its metadata
- `.github/factory/labels.md` (modified) — "What a command starts": the four kinds that count; "The plan run": where feedback is written, the table of what a run reads on a pull request, how a bot is told on a line, and that feedback takes two commands; one clause each in "The closing run", "Starting and retrying" and "Live checks"
- `.github/factory/README.md` (modified) — "Planning an issue"; "Asking for a change on a finished pull request", rewritten; one clause each in "Labels" and "The casefile kit"; two rows of "Parts"
- `.github/skills/factory-close/SKILL.md` (modified) — one clause: a decision comes from a comment on the issue or on the pull request
- `docs/improvements.md` (modified) — one new entry: a comment of a bot on a line was never seen in a run; after the live check, the entry on three findings of a reading of pull request 57 is closed
- `.github/factory/results.md` (modified) — a section of the fourth slice with the plan run, the three task runs and the closing run of the live check
- `docs/work/master/task-log/task-32-plan-run-reads-pull-request-comments.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 32; the headings of the tasks; by search the lines of XC-16 to XC-20 and XC-24
- `docs/work/master/task-log/task-31-plan-run-on-finished-plan.md`, `task-25-probe-comments-a-run-reads.md` and `task-29-plan-run-reads-issue-comments.md` in full
- `.github/factory/transitions.mjs`, the comments, the types and `decideCommand`; `transition-run.mjs`, the head, the types, `startRun` and `main`; `plan-blocks.mjs`, the head with `COMMENT_PATH`; of the test files the helpers and the suites this task extends
- `.github/workflows/factory-plan.md` in full; of `factory-implement.md` the permissions of `transition_start`; `.github/factory/compile.sh`; `.github/skills/factory-close/SKILL.md` by search
- `.github/factory/labels.md`, "What a command starts" and "The plan run"; `.github/factory/README.md`, "Planning an issue" to "Labels" and "Parts"; of `docs/improvements.md` the entries on comments
- The kit, local clone `~/projects/skill-kit-agentic-workflow`: `unattended/plan-run/SKILL.md` at `863a85a0258b230203439d129a9f00c7053afd66`, the inputs and the section "Amending"
- github-mcp-server at the tag `v2.1.0`: `pkg/github/minimal_types.go` (`MinimalPullRequestReview`, `MinimalReviewComment`, `MinimalReviewThread`, `MinimalReviewThreadsResponse`, `MinimalPageInfo`, and where `Author` of a comment on a line is filled) and `pkg/github/pullrequests.go` (`reviewThreadsQuery`)
- On the fork: through the API without a login the comments on lines and the reviews of pull request 62 and the number of comments of pull request 57; with a login the threads of pull request 62 through GraphQL, and issue 61 with pull request 62 through the changed access layer

- `.github/factory/live-check.sh` — its head; of `.github/factory/results.md` "How to read a row", the sections of the fourth slice and "A run next to its limits"; of `docs/improvements.md` the entry on the three findings of a reading of pull request 57
- On the work branch `factory/fq-55`, for the texts of the live check: the template of the time tracking dialog, the template and the class of the board card, `time-tracking.ts` and the template of the section
- On the fork, for the live check, through the API: the plan of `factory/fq-55` before and after the plan run with its creation log, the commits `517fac7`, `d09e49b`, `b09ec4e` and `ab87006`, the logs of the Tasks 7, 8 and 9, the five runs with their jobs, the new comments of issue 55 and the description of pull request 57
- With a login: the logs of the jobs `transition_start` and `transition_end` of the five runs, and from `gh aw audit` of the plan run `agent-session.jsonl`, `agent_usage.json`, `detection/detection_usage.json`, `aw_info.json`, `aw-prompts/prompt.txt` and `mcp-logs/mcp-gateway.log`

### Key Decisions

Decided by the user, in the briefing:

- **One task of 14 files, not two.** The block names about nine. The alternative was a Task 32.1 with the skill and the prompt, checked on issue 65, and a Task 32.2 with the count and the documents, checked on issue 55: two pushes and two live checks, where the live check of the block needs both halves.
- **No excerpt of the diff in the hand-over.** Instruction 1 asks for it. The answer of the tool holds none, which Task 25 recorded, and `plan-run` takes it "where the caller has it". The run hands over the path and the line, and `plan-run` reads the file on the work branch.
- **An outdated thread is input.** The block is silent on it. The comment still asks for something; the run hands over `original_line` and says that it is the line of an older state of the file.
- **The count reads the comments on lines through GraphQL,** `reviewThreads`, and not at the REST path the Key Discoveries name. Only GraphQL says whether a thread is resolved, and T32-AC-05 asks that a resolved thread starts no plan run. The cost is three more reads per start, in both workflows, as Task 31 decided for the read of the issue.
- **The wording of the two comments,** as proposed: both name the pull request, say that a review is submitted first, and that `factory:plan` is applied to the issue.
- **The live check gets a resolved thread:** a second comment on a line whose thread is resolved before the command, so that T32-AC-05 is seen in the same run. The session proposes the texts with the commit plan and posts them under the login of the user after the go-ahead, as in Tasks 29 to 31.
- **`factory:implement` stays as it is, and the documents name the gap.** The user asked what happens when `factory:implement` is applied after a review in place of `factory:plan`, and found the answer against intuition: on a finished plan it starts the closing run, which writes the description again from the same logs, and the comments stay unread. That `factory:implement` appends and runs through is the work of Tasks 33.1 and 33.2, by the preamble of the plan. Rejected for this task: to pull the feedback run forward, which is a decision at the start and a run of its own in another workflow, and a rejection of `factory:implement` while a comment is unread, which Task 33.1 would replace. `labels.md` and the README now say that feedback takes two commands.

Made while building:

- **The rule on what is a comment to read stands in `unread-comments.mjs`,** as `inputComments`, and not in a filter of `gh`. A filter is a string for a test without GitHub; the function is called by one. The access layer hands over a review with `submitted` and `hasText` and a thread with `resolved`.
- **`inputComments` is a second function, and `countUnread` keeps its signature.** The briefing sketched `countUnread` with a third argument. With two functions each has one rule, which items are comments and which of them are unread, and the eleven tests of Task 31 stay as they are.
- **`submitted` is read although a job never sees a review that is not.** Such a review is visible to its author alone. A probe with the login of the user would count the user's own started review; with the flag the rule of instruction 4 holds for every caller.
- **Of the text of a review a truth value leaves `gh`:** `hasText: ((.body // "") != "")`. The filter names `body`, the script never holds one. XC-16 speaks of the text of a comment.
- **A bot on a line is told another way.** The tool names the author of a comment on a line as the GraphQL API does, without the end `[bot]`: github-mcp-server `v2.1.0` fills `author` from `Author.Login` of its `reviewThreadsQuery`. The rule of Task 29, a login that ends with `[bot]`, finds no bot there. The skill has the agent go by the reviews: every comment on a line belongs to a review, `get_reviews` lists it with `user.login` from the REST API, and a comment on a line whose `author` is such a login without its end `[bot]` is a bot's. The count goes by `__typename` of the author, which `isOfBot` reads as the type of the account. Read in the source and not seen in a run.
- **Each reply is a comment of its own.** It has its own link, the count takes it as one, and the skill says that the plan names each item by its own link. A plan that named a thread by its first comment alone would leave the replies unread for the next count.
- **`readCommentAuthors` takes the number.** The conversation of a pull request is the same list of the REST API as the comments of an issue, with the number of the pull request.
- **The owner and the name of the repository go to GraphQL with `-f`, the number with `-F`.** `-F` converts a value that reads like a number or a boolean; a repository may be named so.
- **A thread lists its first 100 comments, and the threads are read page by page.** `gh api graphql --paginate` follows one cursor, the one of the threads.
- **The three reads of the pull request are inline in `main`,** three lines, and no helper of their own.
- **The comment at the end of a plan run with open questions is unchanged.** It says "Answer a question in a comment on this issue", which still holds; a comment on the pull request now works as well.
- **`plan-blocks.mjs` is unchanged.** Its pattern for the link of a comment has had the three forms of a pull request since Task 30.
- **No committed probe.** The start step ran against a stand-in for `gh` in the scratchpad of the session, and the access layer against the fork; Test Evidence holds both.

No correction is recorded: no review ran, and the user corrected nothing that had been built. The user's question on `factory:implement` added a paragraph to two documents.

— session 2026-12-17, after the commit `a5857bc`

Decided by the user:

- **Commit, push, the comments of the live check and both commands with one go-ahead,** given on the commit plan, which showed the four texts and the steps.
- **The session posts the feedback under the login of the user,** as in Tasks 29 to 31. The three texts that stay open are the three findings of the user's reading of the diff of pull request 57 on 2026-12-16, which the register held as an open entry: an estimate of 0 in the section, the class of the Cancel button, a save on every blur. The fourth, "Show the estimate in bold on the card.", was written for the check and its thread resolved before the command.

Made while recording:

- **One review holds the text and both comments on lines,** as one request to the API. So the list of the reviews has one review, with a text; no review without a text came up in this check.
- **What the agent got is read in its session log,** and that the calls went through the gateway in the log of the gateway, as in Task 29.
- **The credits of the plan run are those of `agent_usage.json`, those of the four other runs the rounded figures of their footers.** This task changed nothing an agent of `factory-implement` reads, so their session logs were not fetched, and the share of the reviewer and the number of gate runs are not read.
- **"A run next to its limits" of `results.md` is not touched:** it counts runs whose session was read.
- **The register entry on the three findings is closed.** It said they could be the comment of a human that the fourth slice works into a plan; they were.
- **Issue 55 and pull request 57 stay open,** at `factory-status:review` with nine finished tasks. The thread on line 36 stays unresolved on GitHub: the factory answers in no thread and resolves none, as the block says.
- **The record is a commit of its own,** as for the Tasks 27 to 31; it waits for the user's confirmation.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an open pull request whose plan has no open task starts a plan run when a comment in the conversation, a submitted review with a text or a comment on a line of an unresolved thread is unread, and is rejected otherwise with a comment that says where to write feedback. The start shown on issue 55: run 49930146085 with the count 3 and no new comment on the issue. The rejection with the new text is shown against a stand-in for `gh` alone.
  - The start job reads link and author of what was written on a pull request, of a review also whether it is submitted and has a text, of a thread whether it is resolved, and no text. The filters and the query are compared in `github-access.test.mjs`; the logs of the five start jobs of the live check hold the number and no word of the feedback.
  - The agent of a `later` plan run reads the three kinds through the GitHub tool, leaves out bots and resolved threads, and the plan it writes names every other comment by its link and, for a comment on a line, the file and the line in the task that answers it. Shown by run 49930146085 for the owner, the bot of the factory and one resolved thread.
- **Plan deviations:**
  - Instruction 1, "with its path, its line and its excerpt of the diff" → path and line, no excerpt → the tool returns none; user.
  - Key Discoveries, the comments on lines at `repos/<repo>/pulls/<pr>/comments` → GraphQL `reviewThreads` → only it has the state of a thread, which instruction 2 and T32-AC-05 need for the count; user.
  - Instruction 1, "What holds for a comment of the issue holds for these" → the rule on bots differs on a line: by the login of a review, not by the end of `author` → the tool names a bot there without `[bot]`.
  - Key Locations → also `unread-comments.mjs` with its test, `transitions.mjs` with its test, `transition-run.test.mjs`, `factory-close/SKILL.md` and `docs/improvements.md` → the rule of the count has its module since Task 31, two comments said "on this issue", one clause of the closing skill had become false, and the register by the wrap-up.
  - Key Locations, `tools:` of `factory-plan.md` "if Task 25 asks for it" → the prompt alone → Task 25 asks for nothing.
  - Instruction 5, "The plan run" and "The closing run" of `labels.md` and "A plan and its chain of task runs" of the README → also "What a command starts", "Starting and retrying" and "Live checks"; of the README "Planning an issue", "Asking for a change on a finished pull request", "Labels", "The casefile kit" and "Parts", and not "A plan and its chain of task runs" → each changed place said what this task made false or incomplete, and the named section of the README says nothing on comments.
  - Instruction 5 → also that feedback takes two commands until Tasks 33.1 and 33.2 → user.
  - Instruction 7, "the user submits a review … and writes one comment" → the session posted them under the login of the user → user.
  - Instruction 7, one comment on a line → two, one of them in a thread that was resolved before the command → T32-AC-05 in the same run; user.
  - Accepted size: 14 files → 14, and the register, `results.md` and this log.
- **Assumptions / choices:**
  - A bot that comments on a line has a review in the list of `get_reviews` whose `user.login` is its GraphQL login plus `[bot]`. Read, not seen.
  - The gateway rates a comment on a line by its author as it rates the other kinds. Read in Task 25, seen for the owner alone.
  - A member and a collaborator have the same association strings in the GraphQL API as in the REST API. Only `OWNER` was seen.
  - A list of more than one page reads as one list, for the reviews and for the threads. Tested against a stand-in; the fork has no such list.
  - A comment written through the API is taken as equal to one written in the browser, as in Tasks 25 and 29.
- **Scope notes:**
  - The start step of `factory-implement` reads the three kinds as well: the start jobs of the three task runs and of the closing run logged `unread comments: 0`. Nothing decides by the count there before Task 33.1.
  - `readCommentAuthors` changed its signature; its one caller and its four tests pass the number.
  - `docs/improvements.md` has one entry added and one closed.
  - State outside the repository changed: pull request 57 has a review, two comments on lines and one comment in the conversation under the name of the user, one resolved thread, four more commits on `factory/fq-55` and four more comments of gh-aw, and its description was written again; issue 55 has ten more comments of the factory; five runs with their logs and artifacts cost about 343 AI credits for the agents and about 9 for the detection.
  - The push published `a5857bc` alone; `origin/master` was at `2fcacfd` before it.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, "The comments of the pull request" — what an agent reads, leaves out and hands over; the rule on a bot on a line is the part no run has followed.
  - `.github/factory/unread-comments.mjs`, `inputComments` — a wrong rule here starts a plan run for something the agent leaves out, or rejects the command after a review.
  - `.github/factory/github-access.mjs`, `REVIEW_AUTHORS`, `REVIEW_THREADS_QUERY` and `REVIEW_THREADS` — the three places where a job outside the agent touches what a human wrote on a pull request; XC-16 rests on what they select.

### Test Evidence

On 2026-12-16 and 2026-12-17, in the session sandbox unless a line says otherwise, on the final state of the code.

- `node --test .github/factory/*.test.mjs` → `tests 231`, `pass 231`, `fail 0`; before the task 218. By file: `github-access` 31, `unread-comments` 18, `transitions` 70, `transition-run` 82.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `./.github/factory/compile.sh` → `Compiled 2 workflows: 2 succeeded, 0 warnings`, for the compile and for the validation. `factory-plan.lock.yml` differs from `HEAD` in one line, the `body_hash` of its metadata; `factory-implement.lock.yml` is unchanged.
- `git diff --cached --quiet` → nothing staged.
- Lines above 100 characters in the changed scripts and tests: none, by `awk 'length > 100'`. Prettier is not installed in the working copy, so the files are formatted by hand after `.prettierrc`.

An earlier run failed as expected: after `readCommentAuthors` took the number and before its tests passed one, 1 of 218 tests failed, with `issues/undefined/comments` in the call.

Probes, all outside the repository or without a file:

- **The links of the two APIs.** `gh api graphql` with the query for `reviewThreads` of pull request 62, outside the sandbox with the login of the user: two threads, `isResolved` false with two comments and true with one, each comment with `url` `…/pull/62#discussion_r<id>`, `authorAssociation` `OWNER` and the author `lutzleonhardt` of the type `User`. `gh api repos/lutzleonhardt/jira-clone-angular/pulls/62/comments` without a login returns the same three links as `html_url`. Inside the sandbox the GraphQL call ended with HTTP 403, because the API takes no call without a login.
- **The access layer against the fork,** `node --input-type=module -e` with the real `readCommentAuthors(61)`, `readPullRequestComments(62)`, `inputComments` and `countUnread`, outside the sandbox with the login of the user. Issue 61: three comments, one of the owner and two of `github-actions[bot]` with the type `Bot`. Pull request 62: one comment in the conversation; two reviews, both `submitted`, one with `hasText` true and one with false, the review GitHub made for the reply; two threads, the open one with the comment and its reply, the resolved one with one comment. `input: 7`, unread without a plan 5, for the pull request alone 4. The command wrote no file.
- **The start step as the script,** `node .github/factory/transition-run.mjs start` with `COMMAND=factory:plan` and a stand-in for `gh` first on `PATH` that answers from files and records every call. On a plan of two tasks, both done, that names comment 101 of the issue, with two comments of the bot in the conversation and one review without a text:
  - an open thread with a comment and a reply and a resolved thread with one comment → `unread comments: 2`, the decision `{"action":"run","kind":"plan"}`, the outputs `kind=plan`, `plan_run=later` and `unread_comments=2`; the calls hold the four reads of comments, in the order issue, conversation, reviews, GraphQL;
  - the resolved thread alone → `unread comments: 0`, the decision `reject` with the new text, `kind=none`, one write: that comment;
  - no pull request and no plan → `unread comments: 1`, `plan_run=first`, and no read of a pull request among the calls.

  The stand-in and its files lie in the scratchpad of the session under `t32/`, outside the repository.
- **The fields of the tool.** `minimal_types.go` and `pullrequests.go` of github-mcp-server `v2.1.0`, fetched to the temp directory of the session: `pageInfo` has `hasNextPage` and `endCursor`; a comment on a line has `path`, `line`, `original_line`, `author`, `created_at`, `html_url` and `body`; `Author` is `string(c.Author.Login)` of the GraphQL query.

Not tested: everything with an agent, and everything on GitHub with the token of a job. No plan run has read a comment of a pull request, handed over a comment on a line or a reply, or left out a resolved thread; no plan names a link of a pull request; no start job has counted with `github.token`. Not seen at all: a comment of a bot on a line, a review of the kind `APPROVED` or `CHANGES_REQUESTED`, a comment on a range of lines or on a file, a list of more than one page on GitHub, a thread with more than 100 comments.

— session 2026-12-17, after the commit `a5857bc`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the feedback, the two watches, the reads of the job logs and the download of the artifacts ran outside the session sandbox. All five runs have the head `a5857bc`; the plan run ran with gh-aw `v1.2.2`, Copilot CLI `1.0.103` and the firewall `v0.29.11`, on the model `auto`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 plan` | [49930146085](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49930146085) | `issues` | plan, `later` | 6.5 min | 31.4 | `factory-status:your-turn` |
| `55 implement` | [49931420121](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49931420121) | `issues` | task 7 | 8.4 min | ~86 | `factory-status:running` |
| | [49932745361](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49932745361) | `workflow_dispatch` | task 8 | 9.9 min | ~93 | `factory-status:running` |
| | [49934291740](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49934291740) | `workflow_dispatch` | task 9 | 9.6 min | ~97 | `factory-status:running` |
| | [49935782049](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49935782049) | `workflow_dispatch` | closing | 7.8 min | ~36 | `factory-status:review` |

"Duration" is the time from the creation of a run to its last update: 23:18:42 to 23:25:13, 23:25:58 to 23:34:19, 23:33:45 to 23:43:39, 23:43:02 to 23:52:37 and 23:52:14 to 23:59:59. The credits of the plan run are `agent_usage.json`, 31.36221, with 0.992706 for the detection. Those of the other runs are the footers of their comments: `copilot · sonnet55 · \~86 AIC · ⌖ \~2 AIC · ⊞ 5.6K`, and the same with `\~93`, `\~97` and `\~36`. All eight jobs of each run succeeded.

- The push: `2fcacfd..a5857bc  master -> master`. Inside the sandbox it ended with "Permission denied (publickey)".
- The feedback, written through the API with the login of the user, on the head `194b81f` of pull request 57:
  - the review [6382149769](https://github.com/lutzleonhardt/jira-clone-angular/pull/57#pullrequestreview-6382149769), `COMMENTED`, 23:18:08: "An estimate of 0 is shown in two ways. The section "Time tracking" in the issue detail says "0h estimated", and the board card shows nothing. Treat an estimate of 0 as no estimate in the section as well: it shows no text on the right then, as for an issue without an estimate.";
  - in that review the comment [4954719503](https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4954719503) on line 36 of `issue-time-tracking-modal.component.html`: "The class name is passed with its quotes: `className="'btn-empty'"` gives the button the class `'btn-empty'`, so Cancel does not get the style of an empty button. It should be `className="btn-empty"`, as the Done button above passes its class.";
  - in that review the comment [4954719512](https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4954719512) on line 24 of `issue-card.component.html`: "Show the estimate in bold on the card." Its thread `PRRT_kwDOV8GUVs7FSwrL` was resolved with the mutation `resolveReviewThread` before the command;
  - the comment in the conversation [7788976222](https://github.com/lutzleonhardt/jira-clone-angular/pull/57#issuecomment-7788976222), 23:18:09: "The estimate field saves on every blur, also when the value has not changed, and each save sets `updatedAt`. Save only when the value differs from the stored one."
- The count with the scripts of the working copy and the login of the user, before the command: 31 comments on the issue, 8 in the conversation, one review that is submitted and has a text, two threads, one resolved; `unread: 3`. After the chain: `unread: 0`.

Step 1, `live-check.sh lutzleonhardt/jira-clone-angular 55 plan` → exit 0:

- The labels: `factory:plan` applied at 23:18:40, `factory-status:running` at 23:20:07, `factory-status:your-turn` at 23:24:34.
- The log of `transition_start`: `facts: {"labels":["factory-status:review"],"pullRequest":57,"plan":true,"commits":8}`, `unread comments: 3`, `decision: {"action":"run","kind":"plan"}`. It is the first count on GitHub with the token of a job, so `gh api graphql` answers `reviewThreads` there. The log of `transition_end`: `UNREAD_COMMENTS: 3` and `HEAD_BEFORE: 194b81f…` in its environment, `decision: {"status":"factory-status:your-turn","nextRun":null,"comment":null}`.
- What the agent read, from `agent-session.jsonl`. It made four calls of the GitHub tool, with the arguments of the stage skill: `issue_read` with `get_comments`, `issue_number` 55, `perPage` 100 and `page` 1, and `pull_request_read` with `get_comments`, `get_reviews` and `get_review_comments`, each with `pullNumber` 57 and `perPage` 100.
  - `get_comments` of the pull request: eight comments, seven of `github-actions[bot]` with the association `NONE` and the one of the owner.
  - `get_reviews`: one review, `COMMENTED`, of the owner, with a `body`.
  - `get_review_comments`: `totalCount` 2, `pageInfo.hasNextPage` false; the thread on line 36 with `is_resolved` false and the thread on line 24 with `is_resolved` true, both with `is_outdated` false and one comment of the `author` `lutzleonhardt`. A comment has the keys `author`, `body`, `created_at`, `html_url`, `line`, `original_line`, `path` and `updated_at`.
  - `issue_read`: 21.4 KB, which the Copilot CLI saved to a file in place of showing it. The agent read the file with a script that leaves out every login that ends with `[bot]`; one comment was left, the one the plan names since Task 31.
  - Its thoughts after the calls: "a className quotes fix is in a review thread, while one resolved thread gets skipped. I'm leaving out bot comments". Its last message: "The resolved review thread (estimate in bold on the card) was left out as closed. Tasks 1–6 are unchanged."
- The gateway, `mcp-gateway.log`: `Guard policy: {"allow-only":{"min-integrity":"approved","repos":"public"}}`, lines for `issue_read` and `pull_request_read`, and no `DIFC_FILTERED` event. `aw-prompts/prompt.txt` holds no word of the four texts.
- The plan after the run, commit `517fac7` on `factory/fq-55`, "plan: change the plan of issue 55", with two files: `plan.md` with 66 lines added and none removed, and `docs-plan-creation.md` with 11 added. `diff` of the plan before and after has three hunks, all additions: three entries of `## Decisions`, the Tasks 7, 8 and 9 behind Task 6, and three lines of `## Comments read`.
- The entries: PD-02, "The field "Original estimate (hours)" saves on blur only when the parsed value differs from the issue's stored estimate …", `Tasks: 7.`, `From:` the comment in the conversation; PD-03, "An estimate of 0 counts as no estimate in the "Time tracking" section as well …", `Tasks: 8.`, `From:` the review; PD-04, "The Cancel button of the time tracking dialog gets the class `btn-empty` without quotes …", `Tasks: 9.`, `From:` the comment on the line. Under `## Comments read`: "- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#issuecomment-7788976222 — 2026-12-16 — PD-02, Task 7", "- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#pullrequestreview-6382149769 — 2026-12-16 — PD-03, Task 8" and "- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4954719503 — 2026-12-16 — PD-04, Task 9".
- The task for the comment on the line, `## Task 9: Fix the class of the Cancel button in the dialog`, has under Key Locations: "`src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html` (line 36, Cancel button) and `.spec.ts`". Its block holds no link and no quoted passage of the comment.
- The resolved thread: `grep -c -i 'bold\|4954719512'` on the plan → 0. The creation log has it in its entry of the run, `## 2026-12-16: amended`: "Not planned: the resolved thread on the card (estimate in bold) was left out as closed.", next to "Task 1-6: kept as closed." and one line per added task.
- No comment of the factory in the plan: its links to comments are the one of the issue from Task 31 and the three above, each twice.
- The comment at the end of the run, [7789116608](https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7789116608): "The plan of this issue has 9 tasks:", the nine tasks, and "Decisions the plan records:" with PD-01 to PD-04, each with a link "comment" that the script built: to the issue, to the conversation, to the review and to the comment on the line.

Step 2, `live-check.sh lutzleonhardt/jira-clone-angular 55 implement plain 4` → exit 0:

- The labels: `factory:implement` applied at 23:25:56, `factory-status:running` at 23:27:49, `factory-status:review` at 23:59:33.
- The log of each of the four start jobs has `unread comments: 0`: the plan names the three comments, and the resolved thread counts as none. The decisions: task 7, task 8, task 9 and `{"action":"run","kind":"close"}`.
- The task runs, by their commits and logs on `factory/fq-55`:
  - `d09e49b`, "task-7: Save the estimate only when it changed": `issue-estimate.component.ts` with 3 lines added, its spec with 19, and the log, 2,540 bytes; `Review findings` and `Quality findings` both `none`; three criteria passed.
  - `b09ec4e`, "task-8: Treat an estimate of 0 as no estimate in the section": `time-tracking.ts` with 17 lines added and 17 removed, its spec with 10 added, and the log, 2,480 bytes; `Review findings` `none`; one quality finding, fixed: "Complex Method in `getTimeTracking`: cc = 9, introduced", after which the fill and the right text are functions of their own; three criteria passed.
  - `ab87006`, "task-9: Fix the class of the Cancel button in the dialog": the template with one line added and one removed, its spec with 8 added, and the log, 2,674 bytes; both findings sections `none`; one criterion passed.
  - Each log has the gate line `status=GREEN passed=3 failed=0`.
- The closing run: the description of pull request 57 has nine rows in its table, "30 of 31 acceptance criteria passed", "Before this description was written, the factory ran 18 times on the issue, for about 1,214 AI credits.", and "Decided in comments" with four lines, each with a link "comment of 2026-12-16": to the comment of the issue for Task 6, to the comment in the conversation for Task 7, to the review for Task 8 and to the comment on the line for Task 9.
- After the chain the thread on line 36 is still unresolved, by the GraphQL API.

No text of the feedback outside the agent: `grep -c -i` for "btn-empty", "every blur", "shown in two ways" and "bold" finds 0 lines in the log of the start job of the plan run.

**What the plan run shows, for the kit**

- **The sorting of the comments.** `plan-run` has the run execute `grep -cwF '<link>'` on the plan for each comment. The run executed none: it read the plan with `cat` and sorted by what it had read. The result was right; the comment of the issue that the plan names was not acted on again.
- **The line that closes the phase Draft.** The run wrote no `End of this run: …`, as in Task 29.
- **A resolved thread in the creation log.** The stage skill left the thread out, and the run still named it under "Not planned", with what it had asked for. The plan holds nothing of it.
- **One comment, one task.** Three comments became three tasks and three decisions, each task with one commit, as `plan-run` asks where the work allows it.
- **Key Locations of a comment on a line.** The run wrote the path and, in brackets, "line 36, Cancel button".

What the stage skill adds, as the run followed it: the three calls of `pull_request_read` with the arguments as written; a review with a `body` as a comment; the first entry of a thread with its `path` and `line`; the resolved thread left out; the bot left out by its login. The agent called the GitHub tool as the tool of the MCP server `github` and not as the shell command `github` the skill writes; the calls are in the log of the gateway either way.

On the final state of the tree, which differs from `a5857bc` in `results.md`, in one line of `docs/improvements.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 231`, `pass 231`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the review as it was sent, the output of the two watches, the two states of the plan with the creation log, the logs of the Tasks 7 to 9, the description, the job logs and the artifacts of the plan run lie in the scratchpad of the session under `t32/live/`, with three scripts that read the session log under `t32/tools/`, outside the repository. `gh aw audit 49930146085 --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.

Not tested, after the live check: a reply in a thread and with it the link of the comment it answers; an outdated thread under a plan run; a review without a text next to one with a text; a comment of a bot on a line; a comment of a member, a collaborator or anyone without a role; a `first` plan run with these reads in the skill; the rejection of `factory:plan` with the new text on GitHub; a list of more than one page; a thread that is resolved after the plan named its comment; the exact credits, the share of the reviewer and the gate runs of the three task runs.

### Acceptance Coverage

- **T32-AC-01** — partial: verified live, no automated test. The session log of run 49930146085 holds the three calls of `pull_request_read`, with `get_comments`, `get_reviews` and `get_review_comments`, and their answers; the log of the gateway holds the calls, and the prompt holds no comment.
- **T32-AC-02** — partial: verified live. Task 9 of the plan on `factory/fq-55`, which answers the comment on line 36 of the dialog template, names that file and "line 36" under Key Locations.
- **T32-AC-03** — passed: `unread-comments.test.mjs` "T32-AC-03: a comment of each of the three kinds counts, a reply as one of its own" and "a review counts when it is submitted and has a text"; `github-access.test.mjs` "T32-AC-03: the conversation, the reviews and the threads on lines are read"; the decision by the count is the test of Task 31, "T31-AC-01: on a plan without an open task an unread comment starts a later plan". Verified live: run 49930146085 started on the plan of six finished tasks with the count 3, one comment of each kind and none on the issue.
- **T32-AC-04** — passed for the count: `unread-comments.test.mjs` "T32-AC-04: a comment of the factory on the pull request does not count". Verified live: the tool returned seven comments of `github-actions[bot]` in the conversation, the start job counted 3 and not 10, and the plan holds the link of none.
- **T32-AC-05** — passed for the count: `unread-comments.test.mjs` "T32-AC-05: a resolved thread counts nothing, whoever wrote in it". Verified live: the thread on line 24 was resolved, the count was 3 and not 4, the agent got the thread with `is_resolved` true and left it out, and the plan has no task and no line for it. That a resolved thread alone starts no plan run is shown against a stand-in for `gh`, not on GitHub.
- **XC-16** (contribution) — `github-access.test.mjs`, the two tests with the ID: the filter of the reviews is compared as a whole, and the query of the threads names no `body`. The logs of the five start jobs hold a number and no word of the feedback.
- **XC-17** (contribution) — no comment started a run: the feedback stood on the pull request from 23:18:08, and the plan run started with the label of 23:18:40. The agent left out the seven comments of the factory in the conversation.
- **XC-18** (contribution) — `unread-comments.test.mjs` "XC-18: what the plan names by its link counts as read, kind by kind". Verified live: the plan names the three comments under `## Comments read`, and the four start jobs after the plan run counted 0.
- **XC-19** (contribution) — verified live: the diff of the plan of issue 55 has additions alone, the Tasks 7 to 9 stand behind the six finished ones, and the creation log says "Task 1-6: kept as closed."
- **XC-20** (contribution) — no change of this task: a task run and a closing run read no comment. The description of the closing run links the three comments from the plan.
- **XC-24** (contribution) — the plan run, the three task runs and the closing run of the live check are rows of `.github/factory/results.md`.

### Open Issues

- `factory:implement` on a finished plan starts the closing run while a comment is unread, and on a plan with an open task the next task run (→ Tasks 33.1 and 33.2)
- A reply in a thread, an outdated thread and a review without a text next to one with a text were in no run (→ Task 35)
- The record for the kit goes to the kit's session: "What the plan run shows, for the kit" in Test Evidence (→ the user)
- Promoted: a comment of a bot on a line was never seen in a run, neither for the rule of the skill nor for the count (→ improvements register)

Closed by the live check: the check itself, its rows in `results.md`, the count with the token of a job, and the register entry on the three findings of a reading of pull request 57.

### Context for Next Task

What a later task builds on:

- `inputComments(issueComments, pullRequest)` of `unread-comments.mjs` returns the comments a plan run takes as input: those of the issue and, with a pull request, the conversation, the reviews that are submitted and have a text, and the comments of every thread that is not resolved. `countUnread(comments, planText)` is unchanged and counts over that list.
- `readCommentAuthors(number)` of `github-access.mjs` reads the comments of an issue or the conversation of a pull request. `readPullRequestComments(pullRequest)` returns `{ conversation, reviews, threads }`: a review is `{ url, association, userType, login, submitted, hasText }`, a thread `{ resolved, comments }` with comments of `{ url, association, userType, login }`.
- The start step counts over the issue and its open pull request in both workflows. `StartFacts.unreadComments` and the output `unread_comments` now cover the four kinds; who reads them is unchanged since Task 31.
- A link of a pull request in a plan has one of three forms: `…/pull/<n>#issuecomment-<id>`, `…/pull/<n>#pullrequestreview-<id>` and `…/pull/<n>#discussion_r<id>`. `plan-blocks.mjs` builds a link in the end comment for each.
- `factory-plan` has two parts under "Comments": "The comments of the issue" and "The comments of the pull request". A `first` plan run reads the issue alone.

State:

- `origin/master` is at `a5857bc`; the record of the live check is local and not committed.
- Issue 55 carries `factory-status:review`. Its draft pull request 57, "[factory] Time tracking for issues", holds a plan of nine tasks, all done, in twelve commits on `factory/fq-55`, head `ab87006`. The plan has four decisions, no open question, and `## Comments read` with four comments: one of the issue and three of the pull request.
- Pull request 57 has one review of the owner with a text and two comments on lines: the thread on line 36 of the dialog template is unresolved, and line 36 has changed since; the thread on line 24 of the card template is resolved. Its conversation has twelve comments, one of the owner.
- A check that needs an unread comment on issue 55 needs a new one: a reply in the open thread would be the first reply in a run. Without one `factory:plan` is rejected there, and `factory:implement` starts a closing run.
- The description of pull request 57 is the one of the closing run 49935782049, with four lines under "Decided in comments".
- Issue 61 and pull request 62, closed, still hold the fixture of Task 25: one comment each of the owner on the issue and in the conversation, a review with a text, an open thread with a reply and a resolved thread. They serve as a read-only check of the access layer.

Facts:

- The GraphQL API returns the login of a bot without `[bot]`, the REST API with it. `__typename` of the author is `Bot` there.
- `url` of a comment on a line in the GraphQL API equals `html_url` in the REST API and in the answer of the tool.
- `gh api graphql --paginate` needs `$endCursor` as a variable of the query and `pageInfo { hasNextPage endCursor }` in its answer; with `--jq` it prints one answer per page, as for a REST list.
- `gh api graphql` answers `reviewThreads` with the token of a job that has `pull-requests: read`, in `transition_start` of both workflows.
- A plan run that appended three tasks took 6.5 minutes and 31.4 AI credits; its three task runs 8.4 to 9.9 minutes and about 86 to 97 credits each; the closing run on nine task logs 7.8 minutes and about 36.
- The answer of `issue_read` for the 31 comments of issue 55 has 21.4 KB. The Copilot CLI saves an answer of that size to a file and tells the agent its path; the agent of the live check read it with a script.
- The agent of a plan run may call the GitHub tool as the tool of the MCP server `github` in place of the shell command `github`; both pass the gateway.

Gotchas:

- The GraphQL API takes no call without a login: inside the session sandbox it answers HTTP 403 with a text on a rate limit. A REST list of a public repository reads there.
- A lock file changes with the prompt alone: the `body_hash` of its metadata.
- A stand-in for `gh` for the start step now has to answer three more reads: a path with `/reviews`, a second path with `/comments`, and `graphql`.
- A review with its comments on lines is one request, `POST repos/<repo>/pulls/<n>/reviews` with `--input` and a JSON file; a thread is found by its `path` in `reviewThreads` and resolved with `resolveReviewThread`. Both need a login.
- A shell variable named `path` is the search path of zsh: a `read -r size path` in a loop takes `gh` away from the rest of the command.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |  14 ++
 docs/improvements.md                               |   2 +-
 ...task-32-plan-run-reads-pull-request-comments.md | 167 +++++++++++++++++----
 3 files changed, 153 insertions(+), 30 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-32-plan-run-reads-pull-request-comments.md
```

HEAD is `a5857bc`, level with `origin/master`. Nothing is staged. The numbers of the log in the first block are those before this section was rewritten. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a90e24ca-ee22-4b22-9505-409fe09c85ad (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a90e24ca-ee22-4b22-9505-409fe09c85ad.jsonl
