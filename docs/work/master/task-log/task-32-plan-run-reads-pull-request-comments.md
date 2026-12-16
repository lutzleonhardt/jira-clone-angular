# Task 32 — Let a plan run read the comments of the pull request

### Task

A plan run reads what a human wrote on the pull request of its issue as it reads the comments of the issue: the conversation, the texts of the submitted reviews and the comments on lines of the diff. The start job counts these three kinds as unread comments too, so `factory:plan` on a finished plan starts a plan run after a review.

### Status

DONE

The instructions 1 to 6 of the block are done and in the working tree: the stage skill, the count with its tests, the wording of two comments, the prompt with its lock file and the documents. Nothing is committed.

Instruction 7, the live check on issue 55 with pull request 57, has not run. It needs the commit on `origin/master` and the user's go-ahead, and its record is a second commit, as for the Tasks 27 to 31. Until then no agent has read a comment of a pull request by this skill, and no start job has counted one on GitHub with the token of a job.

No independent review has been performed.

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
- `docs/improvements.md` (modified) — one new entry: a comment of a bot on a line was never seen in a run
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

### Review Focus

- **Behavior claims:**
  - `factory:plan` on an open pull request whose plan has no open task starts a plan run when a comment in the conversation, a submitted review with a text or a comment on a line of an unresolved thread is unread, and is rejected otherwise with a comment that says where to write feedback. Shown by tests and by the start step against a stand-in for `gh`, not on GitHub.
  - The start job reads link and author of what was written on a pull request, of a review also whether it is submitted and has a text, of a thread whether it is resolved, and no text. The filters and the query are compared in `github-access.test.mjs`.
  - The agent of a `later` plan run is told to read the three kinds through the GitHub tool, to leave out bots, reviews without a text and resolved threads, and to hand a comment on a line over with its path and line and a reply with the link of the comment it answers. Text of a skill; no run has followed it.
- **Plan deviations:**
  - Instruction 1, "with its path, its line and its excerpt of the diff" → path and line, no excerpt → the tool returns none; user.
  - Key Discoveries, the comments on lines at `repos/<repo>/pulls/<pr>/comments` → GraphQL `reviewThreads` → only it has the state of a thread, which instruction 2 and T32-AC-05 need for the count; user.
  - Instruction 1, "What holds for a comment of the issue holds for these" → the rule on bots differs on a line: by the login of a review, not by the end of `author` → the tool names a bot there without `[bot]`.
  - Key Locations → also `unread-comments.mjs` with its test, `transitions.mjs` with its test, `transition-run.test.mjs`, `factory-close/SKILL.md` and `docs/improvements.md` → the rule of the count has its module since Task 31, two comments said "on this issue", one clause of the closing skill had become false, and the register by the wrap-up.
  - Key Locations, `tools:` of `factory-plan.md` "if Task 25 asks for it" → the prompt alone → Task 25 asks for nothing.
  - Instruction 5, "The plan run" and "The closing run" of `labels.md` and "A plan and its chain of task runs" of the README → also "What a command starts", "Starting and retrying" and "Live checks"; of the README "Planning an issue", "Asking for a change on a finished pull request", "Labels", "The casefile kit" and "Parts", and not "A plan and its chain of task runs" → each changed place said what this task made false or incomplete, and the named section of the README says nothing on comments.
  - Instruction 5 → also that feedback takes two commands until Tasks 33.1 and 33.2 → user.
  - Instruction 7, the live check → not run yet; planned with a resolved thread beyond the block, and with the session posting the comments → user.
  - Accepted size: 14 files → 14, and the register and this log.
- **Assumptions / choices:**
  - `gh api graphql` answers `reviewThreads` with the token of a job that has `pull-requests: read`. Task 25 saw it in a step before the agent; `transition_start` of both workflows has the permission. This task saw it with the login of the user alone.
  - A bot that comments on a line has a review in the list of `get_reviews` whose `user.login` is its GraphQL login plus `[bot]`.
  - The gateway rates a comment on a line by its author as it rates the other kinds. Read in Task 25, seen for the owner alone.
  - A member and a collaborator have the same association strings in the GraphQL API as in the REST API. Only `OWNER` was seen.
  - A list of more than one page reads as one list, for the reviews and for the threads. Tested against a stand-in; the fork has no such list.
- **Scope notes:**
  - The start step of `factory-implement` reads the three kinds as well, three more reads per start of every run of a chain. Nothing decides by the count there before Task 33.1.
  - `readCommentAuthors` changed its signature; its one caller and its four tests pass the number.
  - `docs/improvements.md` has one entry added.
  - Outside the repository nothing changed: the session read the fork and wrote nothing to it.
- **Read next:**
  - `.github/skills/factory-plan/SKILL.md`, "The comments of the pull request" — what an agent reads, leaves out and hands over; the rule on a bot on a line is the part no source of the block foresaw.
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

### Acceptance Coverage

- **T32-AC-01** — partial: the stage skill gives the three calls of `pull_request_read` word for word and forbids every other way; no automated test, and no run has followed it. The live check is to show it in the session log of its plan run.
- **T32-AC-02** — partial: the skill hands a comment on a line over with `path` and `line`, and `plan-run` at the pin names both among the Key Locations of the task that answers it. Not shown by a run.
- **T32-AC-03** — passed for the count and the decision: `unread-comments.test.mjs` "T32-AC-03: a comment of each of the three kinds counts, a reply as one of its own" and "a review counts when it is submitted and has a text"; `github-access.test.mjs` "T32-AC-03: the conversation, the reviews and the threads on lines are read"; the decision by the count is the test of Task 31, "T31-AC-01: on a plan without an open task an unread comment starts a later plan". The start step against the stand-in started a `later` plan run with the count 2. Not seen on GitHub.
- **T32-AC-04** — partial: for the count passed, `unread-comments.test.mjs` "T32-AC-04: a comment of the factory on the pull request does not count"; for the agent the rule of the skill, which no run has followed. Pull request 57 holds seven comments of gh-aw for the live check.
- **T32-AC-05** — partial: for the count passed, `unread-comments.test.mjs` "T32-AC-05: a resolved thread counts nothing, whoever wrote in it", and the start step against the stand-in rejected the command with a resolved thread alone; for the agent the rule of the skill. Task 25 showed that a run can tell a resolved thread. The live check is to hold one.
- **XC-16** (contribution) — `github-access.test.mjs`, the two tests with the ID: the filter of the reviews is compared as a whole, and the query of the threads names no `body`. The start step logs and hands on a number.
- **XC-17** (contribution) — the skill keeps its rule that a comment is content and no command, and tells a bot for every kind; the count leaves out a bot by the type of its account or its login.
- **XC-18** (contribution) — `unread-comments.test.mjs` "XC-18: what the plan names by its link counts as read, kind by kind", with a reply that stays unread until the plan names its own link.
- **XC-19** (contribution) — no change of this task; the rule is `plan-run`'s and the skill's, as in Task 31.
- **XC-20** (contribution) — no change of this task: a task run and a closing run read no comment, and `labels.md` and the README now say so of `factory:implement` on a finished plan.
- **XC-24** (contribution) — open: the runs of the live check become rows of `.github/factory/results.md` with its record.

### Open Issues

- The live check of instruction 7 on issue 55 with pull request 57, with a review, two comments on lines, one of them in a resolved thread, and a comment in the conversation; its rows in `results.md` (→ this task, after the commit is on `origin/master`)
- `factory:implement` on a finished plan starts the closing run while a comment is unread, and on a plan with an open task the next task run (→ Tasks 33.1 and 33.2)
- Promoted: a comment of a bot on a line was never seen in a run, neither for the rule of the skill nor for the count (→ improvements register)

### Context for Next Task

What a later task builds on:

- `inputComments(issueComments, pullRequest)` of `unread-comments.mjs` returns the comments a plan run takes as input: those of the issue and, with a pull request, the conversation, the reviews that are submitted and have a text, and the comments of every thread that is not resolved. `countUnread(comments, planText)` is unchanged and counts over that list.
- `readCommentAuthors(number)` of `github-access.mjs` reads the comments of an issue or the conversation of a pull request. `readPullRequestComments(pullRequest)` returns `{ conversation, reviews, threads }`: a review is `{ url, association, userType, login, submitted, hasText }`, a thread `{ resolved, comments }` with comments of `{ url, association, userType, login }`.
- The start step counts over the issue and its open pull request in both workflows. `StartFacts.unreadComments` and the output `unread_comments` now cover the four kinds; who reads them is unchanged since Task 31.
- A link of a pull request in a plan has one of three forms: `…/pull/<n>#issuecomment-<id>`, `…/pull/<n>#pullrequestreview-<id>` and `…/pull/<n>#discussion_r<id>`. `plan-blocks.mjs` builds a link in the end comment for each.
- `factory-plan` has two parts under "Comments": "The comments of the issue" and "The comments of the pull request". A `first` plan run reads the issue alone.

State:

- `origin/master` is at `2fcacfd`; the change of this task is in the working tree.
- Issue 55 carries `factory-status:review`. Its draft pull request 57 holds a plan of six tasks, all done, and seven comments, all of `github-actions[bot]`; it has no review and no comment on a line. With this change and without a new comment, `factory:plan` is rejected there.
- Issue 61 and pull request 62, closed, still hold the fixture of Task 25: one comment each of the owner on the issue and in the conversation, a review with a text, an open thread with a reply and a resolved thread. They serve as a read-only check of the access layer.

Facts:

- The GraphQL API returns the login of a bot without `[bot]`, the REST API with it. `__typename` of the author is `Bot` there.
- `url` of a comment on a line in the GraphQL API equals `html_url` in the REST API and in the answer of the tool.
- `gh api graphql --paginate` needs `$endCursor` as a variable of the query and `pageInfo { hasNextPage endCursor }` in its answer; with `--jq` it prints one answer per page, as for a REST list.

Gotchas:

- The GraphQL API takes no call without a login: inside the session sandbox it answers HTTP 403 with a text on a rate limit. A REST list of a public repository reads there.
- A lock file changes with the prompt alone: the `body_hash` of its metadata.
- A stand-in for `gh` for the start step now has to answer three more reads: a path with `/reviews`, a second path with `/comments`, and `graphql`.

### Git State

`git diff --stat`:

```
 .github/factory/README.md                |  23 +++---
 .github/factory/github-access.mjs        | 108 ++++++++++++++++++++++----
 .github/factory/github-access.test.mjs   | 125 +++++++++++++++++++++++++++++--
 .github/factory/labels.md                |  41 ++++++----
 .github/factory/transition-run.mjs       |  21 +++---
 .github/factory/transition-run.test.mjs  |  12 +--
 .github/factory/transitions.mjs          |  18 +++--
 .github/factory/transitions.test.mjs     |  12 +--
 .github/factory/unread-comments.mjs      |  28 ++++++-
 .github/factory/unread-comments.test.mjs |  95 ++++++++++++++++++++++-
 .github/skills/factory-close/SKILL.md    |   2 +-
 .github/skills/factory-plan/SKILL.md     |  57 +++++++++-----
 .github/workflows/factory-plan.lock.yml  |   2 +-
 .github/workflows/factory-plan.md        |   4 +-
 docs/improvements.md                     |   1 +
 15 files changed, 452 insertions(+), 97 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M .github/factory/github-access.mjs
 M .github/factory/github-access.test.mjs
 M .github/factory/labels.md
 M .github/factory/transition-run.mjs
 M .github/factory/transition-run.test.mjs
 M .github/factory/transitions.mjs
 M .github/factory/transitions.test.mjs
 M .github/factory/unread-comments.mjs
 M .github/factory/unread-comments.test.mjs
 M .github/skills/factory-close/SKILL.md
 M .github/skills/factory-plan/SKILL.md
 M .github/workflows/factory-plan.lock.yml
 M .github/workflows/factory-plan.md
 M docs/improvements.md
?? docs/work/master/task-log/task-32-plan-run-reads-pull-request-comments.md
```

HEAD is `2fcacfd`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code a90e24ca-ee22-4b22-9505-409fe09c85ad (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a90e24ca-ee22-4b22-9505-409fe09c85ad.jsonl
