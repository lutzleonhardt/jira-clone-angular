# Task 25 — Probe what a run reads of the comments of an issue and its pull request

### Task

Answered with a throwaway workflow on the fork what an agent reads of the comments of an issue and of its pull request through the GitHub tool: the four kinds of comment, the state of a review thread, what the workflow source needs for it, and the filter by author.

### Status

DONE

One run on 2026-12-14, 49413948744, answered the questions A, B and C with a yes. An agent under the conditions of a plan run saw every existing item of all four kinds, each with a link. A review thread says whether it is resolved and whether it is outdated. The source of `factory-plan` needs no change. Question D stays open, as after Task 15: the user has no account without write access. The fork is as before the probe. The plan is not amended: what the answers change in the blocks of Tasks 29 to 33.1 stands under Context for Next Task and waits for the user. No independent review has been performed.

The two temporary commits and their two reverts are on `origin/master`, as the task prescribes. This log and one line of the improvements register are the change that remains.

### Runtime model

The probe as it ran. Nothing of it is in the repository; it is the tested basis for the plan run that reads comments.

```mermaid
sequenceDiagram
  participant S as probe.sh, outside the sandbox, with the login of the user
  participant G as GitHub, the fork
  participant H as Jobs on the host
  participant W as MCP gateway with its guard
  participant A as Agent in the sandbox
  S->>G: new: label factory:probe, issue 61, branch factory/fq-61, draft pull request 62
  S->>G: comment: one on the issue, one in the conversation, a review with a text and two comments on lines, a reply, one thread resolved
  S->>G: outdate: a commit that changes the line of the first thread
  S->>G: list: the four kinds through REST, the threads through GraphQL
  S->>G: run: label factory:probe on issue 61
  G->>H: run 49413948744, event issues
  H->>G: probe_start comments the start as github-actions[bot] and names the pull request
  H->>G: step before the agent: gh api graphql lists the threads with the token of the job
  H->>A: prompt
  A->>W: github CLI: issue_read get_comments, pull_request_read get_comments, get_reviews, get_review_comments
  W->>G: the calls of the GitHub server, read-only
  W-->>A: the items the guard policy lets through, here all of them
  A->>H: add_comment with the report
  H->>G: detection, then safe_outputs posts the report on issue 61
  S->>G: gh aw audit: session log, gateway log, job logs
  S->>G: clean: pull request and issue closed, branch and label deleted
```

The agent reads comments through the gateway only. The step before the agent and `probe.sh` read past it, the first with the token of the job and the second with the login of the user.

### Files Modified

- `docs/work/master/task-log/task-25-probe-comments-a-run-reads.md` (new) — this log
- `docs/improvements.md` (modified) — the entry on the spec for the plan run that reads comments got what this task found

Added by `1a86fbe`, changed by `f574a9a`, removed again by the reverts `0e06259` and `b3ad662`:

- `.github/workflows/factory-probe.md` and `.github/workflows/factory-probe.lock.yml` — the throwaway workflow
- `.github/factory/probe.sh` — the modes `new`, `comment`, `outdate`, `list`, `run` and `clean`

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 25
- `docs/work/master/task-log/task-24-validation-third-slice.md` and `task-15-probe-review-and-closing-run.md` in full; of `task-21-probe-quality-tool-path.md` the Key Decisions, the Review Focus, the facts and the gotchas; `docs-fourth-slice-plan.md` by search
- `git show 4585744:.github/workflows/factory-probe.md` and `git show dd30bcb:.github/factory/probe.sh` — the templates; of `git show a3ab905:.github/workflows/factory-probe.md` the head, the jobs and the form of the report
- `.github/workflows/factory-plan.md` in full; of `factory-plan.lock.yml` the block of the GitHub server and the tool flags of the Copilot CLI; `.github/factory/fixture.sh` and `compile.sh`; of `docs/improvements.md` the entries on comments and two entries that carry later evidence
- github-mcp-server at the tag `v2.1.0`, single files: `pkg/github/pullrequests.go` (the schema of `pull_request_read`, `reviewThreadsQuery`, `getPullRequestReviewComments`), `pkg/github/minimal_types.go` (`MinimalIssueComment`, `MinimalPullRequestReview`, `MinimalReviewThread`, `MinimalReviewComment`, `MinimalReviewThreadsResponse`), `pkg/github/issues.go` by search
- gh-aw-mcpg at the tag `v0.5.6`, `guards/github-guard/rust-guard/src/labels/`: `response_items.rs` (`extract_items_slice`, the branch of `pull_request_read`), `helpers.rs` (`user_authored_integrity`, `extract_author_login`, `author_association_floor`, `collaborator_permission_floor`, `elevate_via_collaborator_permission`, `ensure_integrity_baseline`, `find_graphql_nodes_with_path`), `response_paths.rs` (`label_author_items` and its test `nested_review_threads_label_each_comment_author`)
- The artifacts of run 49413948744 from `gh aw audit`: `agent-session.jsonl`, `agent_usage.json`, `aw_info.json`, `mcp-logs/mcp-gateway.log`; the job logs; the jobs of the run through the API
- GitHub through the API: issue 55 and pull request 57 for a rehearsal of `list`; issue 61, pull request 62, the labels, the workflows and the contents of `.github/` on the fork

### Key Decisions

Decided by the user:

- **The four recommendations of the briefing.**
  - No account without write access exists, so question D stays open.
  - gh-aw's comment of a push is read on pull request 57, which holds five, in place of a run that pushes to the fixture. The commit that outdates a thread comes from `probe.sh outdate`, through the contents API.
  - Beyond the block: a step before the agent lists the review threads with `gh api graphql`, so that the way around a "no" to question B would be seen in the same run.
  - The session builds locally, makes the temporary commits, pushes and runs `gh` outside its sandbox, and asks again before the cleanup.
- **The script writes the comments of the fixture, under the login of the user.** The block has the user write them, and the session had handed over the list with its links. The user asked the session to do it. The mode `comment` writes the same items through the API; to GitHub they are comments of the owner like any written in the browser.
- **Cleanup, wrap-up and commit,** asked for together after the result report.

Made by the session:

- **The probe has the GitHub tool as `factory-plan` has it, and less around it.** Its source has the permissions, the network list and the limits of `factory-plan` and names no `tools:`. It has no `skills:`, no `checkout:`, no casefile CLI, and of the safe outputs `add-comment` alone. The lock files show that none of these reaches the tool: the block of the GitHub server and the four `--allow-tool` entries are the same in both.
- **The prompt gives each call word for word,** as a JSON object for the CLI `github`, in a shell command of its own and without a pipe. The raw answer of each call is then in the session log. The heading is "Fixture run of the factory", for the reason Task 15 recorded.
- **The name of the repository comes from `probe_start`.** `gh aw compile --strict` refuses `github.event.repository.name` in a prompt and allows `github.repository_owner`. The job has the output `repo_name`.
- **`probe_start` comments the start on the issue as `github-actions[bot]`,** as in Task 15, so that the comment list of the issue holds a comment of the factory next to the one of a human.
- **Which thread gets which state.** The thread with the reply stays open and becomes outdated; the other one is resolved and stays current. Each of the two flags is then seen with both values, and the two do not move together. Rejected: to outdate the resolved thread, which would leave one thread with both flags set and one with none.
- **The fixture is the one of `fixture.sh`.** Its pull request changes one file, the plan. The comments on lines sit on the lines 9 and 12 of it, and `outdate` replaces "Append the line" with "Add the line" in line 9.
- **A mode `list` of its own,** to check a fixture before a run is paid for: a review that was started and not submitted shows there as `PENDING`. It was rehearsed read-only on issue 55.
- **Each item carries a marker in its text,** "Fixture 25, item I1" to "item L2", so that every item is found again in an answer.
- **One round.** Every call answered, so no second run was needed.
- **The reverts are one commit per temporary commit,** as in Tasks 15 and 21. `f574a9a` changed the script alone, which runs locally; it went to the fork together with the reverts.
- **The briefing named a risk that did not occur.** The session had read `response_items.rs` of the guard, where the answer of `get_review_comments` has neither a list `items` nor an author, and told the user that a "no" for the comments on lines was possible. The run returned all of them. `response_paths.rs` of the same guard has `label_author_items`, which rates every comment of every thread by its own author. One file of the guard is not the guard.
- **The register entry on the spec got the evidence; no new entry was added.** It already names the comment of a human without write access as never observed.
- **No correction of this session is one a script could guard:** no review took place and the user corrected nothing.

### Review Focus

- **Behavior claims:**
  - Under `min-integrity: approved`, the agent of a workflow with the permissions and the tool set of `factory-plan` reads every comment of the owner on an issue, in the conversation of a pull request, as a review and on a line of the diff, and the comments of `github-actions[bot]`. Every item has an `html_url`.
  - `pull_request_read` with `get_review_comments` returns threads with `is_resolved` and `is_outdated`, and both equal what the GraphQL API says.
  - After the task the repository and the fork hold nothing of the probe.
- **Plan deviations:**
  - Instruction 2, "the user writes them" → the script wrote them under the login of the user → user.
  - Instruction 2, "The pull request also holds … gh-aw's comment of a push" → read on pull request 57 → `fixture.sh` creates its pull request through the API, and no run pushes to it; user.
  - Instruction 1, "the tool flags of `factory-plan`", and the Key Location "`safe-outputs` as the model" → `add-comment` and the report settings alone → the other safe outputs change nothing the GitHub tool sees; the lock files are equal there.
  - Instruction 3, "The script lists the same through the API outside the run" → that, and a step before the agent that lists the threads with the token of the job → the other way to the state of a thread, seen in the same run; user.
  - Instruction 7, "Revert the commits of the probe" → two temporary commits and two reverts, not one pair → the mode `comment` came after the first push.
  - Quick functional check, "open the run … its session lists the four calls" → the session log is an artifact of the run and was read from `gh aw audit`; the page of the run was not opened. The report on issue 61 lists what each call returned.
  - Accepted size: three throwaway files, one or two runs → the same three, one run, the log and one line of the register.
- **Assumptions / choices:**
  - "Existing" at the time of a call is the list `probe.sh` printed before the label, plus the start comment 7716693959 that `probe_start` wrote two minutes before the first call.
  - That the guard rates each comment of a thread by its author was read. It was not seen apart from the rest, because every human item is of the owner. For `get_review_comments` the gateway took 288 ms between the answer of the server and its answer to the agent, against 3 to 7 ms for the other calls. That fits a lookup of the author's permission; no line of the log names one.
  - A comment written through the API is taken as equal to one written in the browser.
  - The size of a page was not read: no list of the fixture or of pull request 57 has more than five items.
- **Scope notes:**
  - State outside the repository changed: issue 61 and pull request 62, both closed, with their comments; the commit `a5af634` on a branch that is deleted; run 49413948744 with its logs and artifacts; four commits on `origin/master` that cancel each other; 18.9 AI credits for the agent, the detection not read.
  - The first push also published `163b64e`, `3046fb6` and `9640ca9`, three commits of documents that had not been pushed before.
  - Two comments, two reviews, three comments on lines and a resolved thread on the fork carry the name of the user and were written by the script.
  - `factory-implement` and `factory-plan` and their lock files did not change at any commit of the probe.
- **Read next:**
  - "The answers" in Test Evidence — the four answers with their evidence.
  - Context for Next Task — what the answers change in the blocks of Tasks 29, 31, 32 and 33.1, which the user has approved.
  - `git show 1a86fbe:.github/workflows/factory-probe.md` — the prompt with the five calls word for word.

### Test Evidence

Versions in the run: gh-aw `v1.2.2`, Copilot CLI `1.0.103`, firewall `v0.29.11`, MCP gateway `v0.5.6`, GitHub MCP server `v2.1.0`; the model is `claude-sonnet-5.5` through `auto`. Times are UTC on 2026-12-14. The repository is `lutzleonhardt/jira-clone-angular`.

**Before the first push,** inside the session sandbox unless a line says otherwise:

- `./.github/factory/compile.sh`, first try → the compiler refused `github.event.repository.name` in the prompt and printed the list of allowed expressions. With the output `repo_name` of `probe_start` → `Compiled 3 workflows: 3 succeeded, 0 warnings`, for compile and for validate.
- `git diff --quiet HEAD` for the sources and the lock files of `factory-implement` and `factory-plan` → unchanged.
- The lock files of the probe and of `factory-plan`: `diff` of the block of the GitHub server (`GITHUB_TOOLSETS` `context,repos,issues,pull_requests`, `GITHUB_READ_ONLY`, the guard policy from the variables of the run) → no difference. The same four entries `--allow-tool github`, `safeoutputs`, `shell`, `write`. A search for `difc` in the lock file of the probe has no hit: the `gh` call of the step before the agent has no proxy.
- `bash -n .github/factory/probe.sh` → no error; the usage errors exit with 2. `shellcheck` is not installed.
- `./.github/factory/probe.sh lutzleonhardt/jira-clone-angular list 55`, outside the sandbox → the 15 comments of issue 55, the five of pull request 57, and three empty sections for the reviews, the comments on lines and the threads.
- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`.

**The fixture,** every command outside the sandbox with the login of the user:

- `git push origin master` → `30155d6..1a86fbe`. The workflow list of the fork then names `factory-probe.lock.yml` as active.
- `probe.sh … new` → issue 61, the branch `factory/fq-61` from `master` at `1a86fbe`, the draft pull request 62 with the title "[factory] Chain fixture for issue 61". Its diff is `docs/work/fq-61/plan.md`, 17 lines added.
- `probe.sh … comment 61` → the comment 7716660926 on the issue, the comment 7716661208 in the conversation, "review 6341118117 COMMENTED", "reply 4921509158 to 4921508870", "thread PRRT_kwDOV8GUVs7EGZn6 resolved=true".
- `probe.sh … outdate 61` → "committed on factory/fq-61: a5af634d…".
- `probe.sh … list 61` after it, the list of the API:

  | Kind | Item | Author, association | What the API says |
  |---|---|---|---|
  | Comment on the issue | 7716660926, I1 | `lutzleonhardt`, `OWNER` | 22:55:16 |
  | Conversation | 7716661208, P1 | `lutzleonhardt`, `OWNER` | 22:55:17 |
  | Review | 6341118117, R1 | `lutzleonhardt`, `OWNER` | `COMMENTED`, 22:55:18 |
  | Review | 6341118500, no text | `lutzleonhardt`, `OWNER` | `COMMENTED`, 22:55:20; the review GitHub made for the reply |
  | Comment on a line | 4921508870, L1 | `lutzleonhardt`, `OWNER` | review 6341118117; `line` null, `original_line` 9 |
  | Comment on a line | 4921508877, L2 | `lutzleonhardt`, `OWNER` | review 6341118117; `line` 12 |
  | Comment on a line | 4921509158, L1a | `lutzleonhardt`, `OWNER` | review 6341118500; `in_reply_to_id` 4921508870 |
  | Thread | `PRRT_kwDOV8GUVs7EGZn0` | | `isResolved` false, `isOutdated` true; L1 and L1a |
  | Thread | `PRRT_kwDOV8GUVs7EGZn6` | | `isResolved` true, `isOutdated` false; L2 |

**The run,** `probe.sh … run 61 <directory>`: the label at 22:55:47, run [49413948744](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49413948744) created at 22:55:50 on `1a86fbe`, event `issues`, last update 23:01:20. All seven jobs succeeded. The step `Execute GitHub Copilot CLI` ran from 22:57:56 to 22:58:53, in 9 turns; `agent_usage.json` has 18.9 AI credits.

The agent made the eight commands of the prompt as written, then `add_comment` and `noop`; the session log has each command and its output. `probe_start` wrote the comment 7716693959 on the issue at 22:56:40. The report of the agent is the comment 7716788519 of 23:00:42.

**The answers**

**Question A, what an agent gets: every item that existed, of all four kinds, each with a link.**

| Call | The API had | The agent got |
|---|---|---|
| `issue_read`, `get_comments`, issue 61 | 7716660926 of the owner; 7716693959 of `github-actions[bot]`, association `NONE` | both |
| `pull_request_read`, `get_comments`, pull request 62 | 7716661208 | the one |
| `pull_request_read`, `get_reviews` | 6341118117 with a text, 6341118500 without | both |
| `pull_request_read`, `get_review_comments` | two threads with three comments | two threads with three comments |
| `pull_request_read`, `get_comments`, pull request 57 | five comments of `github-actions[bot]`, association `NONE` | all five |

The fields of an item, as the answers have them:

| | Comment on an issue, comment in the conversation | Review | Comment on a line |
|---|---|---|---|
| Id | `id` | `id` | none of its own; the number is the end of `html_url`. Its thread has `id`, a node id |
| Link | `html_url` | `html_url` | `html_url` |
| Author | `user.login`, `user.id` | `user.login`, with `id`, `avatar_url` and `profile_url` | `author`, the login as a string |
| Association | `author_association` | `author_association` | none |
| Time | `created_at`, `updated_at` | `submitted_at` | `created_at`, `updated_at` |
| Place | | `commit_id` | `path`, `line`, `original_line`; `line` is absent in the outdated thread |
| Excerpt of the diff | | | none |
| Thread | | | the comment is an entry of `comments` of its thread; nothing names the comment it answers or its review |
| Other | `body`, `reactions` | `state`; `body`, absent when the review has no text | `body` |

- **The envelopes.** `issue_read` answers `{"comments":[…],"method":"get_comments"}`. The two calls `get_comments` and `get_reviews` of a pull request answer a bare list. `get_review_comments` answers `{"review_threads":[…],"totalCount":2,"pageInfo":{…}}`; a thread has `id`, `is_resolved`, `is_outdated`, `is_collapsed`, `total_count` and `comments`.
- **The links.** A comment on an issue: `…/issues/61#issuecomment-<id>`. In the conversation: `…/pull/62#issuecomment-<id>`. A review: `…/pull/62#pullrequestreview-<id>`. A comment on a line: `…/pull/62#discussion_r<id>`. The REST API returns the same four values as `html_url`.
- **A reply makes a review.** The reply L1a belongs to a review of its own, 6341118500, with the state `COMMENTED` and no text. The agent got it as an item without `body`.
- **The comments of gh-aw after a push,** on pull request 57. Each body is "Commit pushed: [`<sha>`](<commit url>)", an empty line, the line `> Generated by [Factory implement](<run url>) · copilot · sonnet55 · \~90 AIC · ⌖ \~2 AIC · ⊞ 5.6K`, an empty line, and an HTML comment `<!-- gh-aw-agentic-workflow: Factory implement, engine: …, id: <run id>, workflow_id: factory-implement, run: <run url> -->`. The footer line is the last line a reader sees and not the last line of the body.
- **The comment a job of the factory writes itself,** here the start comment of `probe_start`, has no footer. Its author is `github-actions[bot]` as well.
- **The arguments of the calls,** from `--help`: `issue_read` takes `issue_number`, `method`, `owner`, `repo`, and `page` and `perPage`. `pull_request_read` takes `pullNumber` in place of the issue number and also `after`, the cursor of `get_review_comments`. `github --help` lists 26 tools.

**Question B, the state of a thread: yes for resolved and for outdated; a reply only by its place.**

- The answer of `get_review_comments`: thread `PRRT_kwDOV8GUVs7EGZn0` has `is_resolved` false, `is_outdated` true and `is_collapsed` false; thread `PRRT_kwDOV8GUVs7EGZn6` has `is_resolved` true, `is_outdated` false and `is_collapsed` true. Both pairs equal `isResolved` and `isOutdated` of the GraphQL API, as `probe.sh` listed them before the run and as the step before the agent listed them at 22:57:30.
- An outdated comment has `original_line` and no `line`; a current one has both.
- A reply is the second or a later entry of `comments` of its thread. The answer has no field for the comment it answers.
- The step before the agent, `gh api graphql` with `github.token` and `pull-requests: read`, printed both threads and the three comments, each with `databaseId`, `authorAssociation` `OWNER` and, for the reply, `replyTo` 4921508870. That way has the three fields the tool lacks.
- No "no", so no way around was needed.

**Question C, what the workflow needs: nothing.**

- The source of the probe has the permissions of `factory-plan` and no `tools:`. All five calls answered. The lock files give the GitHub server the same block.
- The guard policy, job log: "Configured min-integrity: (not set)", "min-integrity not configured — automatically setting to 'approved' for public repository", "GitHub MCP guard policy automatically applied for public repository. min-integrity='approved' and repos='public'."
- Gateway log: `Guard policy: {"allow-only":{"min-integrity":"approved","repos":"public"}}`; `difc_mode=filter`; the agent has the integrity `none:public`, `unapproved:public` and `approved:public`. No `DIFC_FILTERED` event. The server reports `version=v2.1.0 … readOnly=true lockdownEnabled=false`.
- The gateway logged two warnings for the call on the issue, "issue:lutzleonhardt/jira-clone-angular — missing or invalid 'number' field, using 'unknown'", as in Task 15; both comments passed.

**Question D, the filter by author: open.**

- The user has no account without write access. Every human item of the fixture is of the owner.
- Seen: an item of the owner passes with the association `OWNER`, and for a comment on a line without any association. An item of `github-actions[bot]` passes with the association `NONE`, on an issue and in the conversation of a pull request.
- Read, gh-aw-mcpg `v0.5.6`: `label_author_items` in `response_paths.rs` rates every comment of every thread by its own author, and the items of the other calls the same way. `user_authored_integrity` in `helpers.rs` takes the association of the item and, where that gives less than the level of a writer, the permission of the author as a collaborator.
- Not seen for any of the four kinds: an item of a human without write access.

**Cleanup (instruction 7)**

- `probe.sh … clean 61` → "Closed pull request … #62", "Closed issue … #61".
- `git revert --no-edit f574a9a 1a86fbe` → `0e06259`, `b3ad662`. `git diff --quiet 9640ca9 HEAD` → no difference. `git push origin master` → `1a86fbe..b3ad662`.
- Through the API afterwards: issue 61 closed without a label; pull request 62 closed; no branch with `fq-61` in its name; the labels that start with `factory` are the nine from before the probe, without `factory:probe`; `.github/workflows` of the fork holds the two sources and the two lock files of the factory; `.github/factory` holds no file with `probe` in its name; `origin/master` is `b3ad662`; no run is in progress.

On the final tree: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary probes: all gone.

- The sources stay readable: `git show 1a86fbe:.github/workflows/factory-probe.md` and `git show f574a9a:.github/factory/probe.sh`.
- The job logs, the artifacts and the output of `probe.sh` lie in the job directory of the session, outside the repository. `gh aw audit 49413948744 --repo lutzleonhardt/jira-clone-angular -o <directory>` fetches the artifacts again while GitHub retains them.

Not tested: a comment of a human without write access; a list of more than one page; a review with the state `APPROVED` or `CHANGES_REQUESTED`; a comment on a range of lines or on a file; a suggestion; a review that is not submitted; a thread on a file the pull request no longer changes; an edited or a deleted comment; a workflow with `min-integrity` set in its source.

### Acceptance Coverage

- **T25-AC-01** — partial: verified live. The first table under "The answers" has, per kind, the items of the API next to what the agent got, and the second one the fields of an item. No automated test.
- **T25-AC-02** — partial: verified live. A run can tell a resolved and an outdated thread from an open one; question B has no "no", so no way around. A reply has no field of its own, which Context for Next Task hands to Task 32.
- **T25-AC-03** — partial: verified live and in the lock files. The source of `factory-plan` needs nothing; the guard policy of the run is quoted from the job log and from the log of the gateway.
- **T25-AC-04** — partial: verified by `git diff --quiet 9640ca9 HEAD` and through the API: no probe workflow, script or label, and both lock files of the factory as before.

### Open Issues

- A reply to a comment on a line makes a review of its own without a text. Whoever counts reviews as unread comments counts every reply twice, once as that review and once as the comment on the line (→ Tasks 31 and 33.1, and Task 32 for what a run reads)
- A comment on a line reaches an agent without an id, an association, an excerpt of the diff and a pointer to the comment it answers. Its `html_url` is what a plan can name, and the REST API returns the same value (→ Tasks 31 and 32)
- The footer line of gh-aw is not the last line of the body of a comment, and a comment a job of the factory writes has no footer. Only the author `github-actions[bot]` tells a comment of the factory from one of a human (→ Task 29)
- A list of more than one page was not seen; `page`, `perPage` and, for the threads, `after` are the arguments for it (→ Tasks 29 and 32)
- Promoted: whether a comment of a human without write access is withheld from an agent stays unobserved, now for all four kinds (→ improvements register, the entry on the spec for the plan run that reads comments)

### Context for Next Task

The answers, and what each changes. The plan blocks are not amended.

**Task 29, a plan run reads the comments of its issue**

- The call: `github issue_read '{"method":"get_comments","owner":"…","repo":"…","issue_number":N}'`. The answer is an object with the list under `comments`.
- An item has `html_url`, the link the plan names a comment by, and `user.login`, `author_association` and `created_at`.
- The comments of the factory are in the list, and they are the larger part: issue 55 has 15 of them. Tell them by `user.login` `github-actions[bot]`. A rule on the footer line fails twice: the comments of `transition_start` and `transition_end` have none, and where gh-aw adds one, an HTML comment follows it.
- An agent needs no change of the workflow source for the call.

**Task 32, a plan run reads the comments of the pull request**

- Three calls of `pull_request_read`, with `pullNumber`: `get_comments` for the conversation, `get_reviews` for the texts of reviews, `get_review_comments` for the comments on lines.
- `get_reviews` returns a review per reply as well, without `body`. A review to read is one with a `body`.
- `get_review_comments` returns threads. A thread has `is_resolved` and `is_outdated`, so a run can leave a resolved thread alone and can tell that the line of a comment has changed since. Whether it should is the block's decision; the flags are there.
- A comment on a line names its place by `path` and `original_line`, and by `line` while it is current. It carries no excerpt of the diff: a run that needs the code reads the file.
- A reply is a later entry of the same thread. The first entry is the comment that opened it.
- Each comment of a thread has `html_url`, of the form `…/pull/<n>#discussion_r<id>`; it has no `id`.

**Tasks 31 and 33.1, the count of unread comments in the start step**

- The start step reads with `gh` and not through the gateway. The REST API returns the same `html_url` for each of the four kinds as the tool does, so a link in the plan matches a link the start step computes.
- Count a review only when its `body` is not empty; otherwise every reply to a comment on a line counts twice.
- The state of a thread is not in the REST API. A count that leaves out resolved threads needs `reviewThreads` of the GraphQL API; `gh api graphql` with `github.token` and `pull-requests: read` returns it, with `isResolved`, `isOutdated` and per comment `databaseId`, `url`, `authorAssociation` and `replyTo`.
- A comment on a line has an association in the REST and the GraphQL API, and none in the answer of the tool. A count by the association of an author therefore works on the side of the start step for all four kinds.
- What the gateway does with a comment of an author without write access was not seen. The count and the agent may differ there, as the block of Task 31 expects.

Facts for whoever builds on this:

- A probe run of this kind took 5.5 minutes, 57 seconds of it the agent, and 18.9 AI credits.
- `gh aw compile --strict` refuses `github.event.repository.name` in a prompt. `github.repository`, `github.repository_owner` and `needs.*` are allowed.
- A review with comments on lines is one request: `POST /repos/<repo>/pulls/<n>/reviews` with `event: "COMMENT"`, a `body` and a list `comments` of `path`, `line`, `side` and `body`. A reply is `POST …/pulls/<n>/comments/<id>/replies`. A thread is resolved by the mutation `resolveReviewThread` of the GraphQL API. The author of a pull request can submit a review of the kind `COMMENT` on it.
- `commit_id` of a review is the head at the time of the review, not the current one.
- State of the fork after the probe: `origin/master` at `b3ad662`, whose tree is that of `9640ca9`. Issue 61 and pull request 62 are closed. The issues and pull requests of the earlier slices were not touched.

Gotchas:

- The GraphQL API needs a login, so `probe.sh list` and every look at the state of a thread run outside the session sandbox. The REST lists of a public repository can be read without one, 60 requests an hour.
- `gh` prints its hint on `gh event listen` to the error stream of every call that reads a pull request; a script that copies both streams carries it into its output.
- The job directory of a session is read-only inside the sandbox. A scratch file of a sandboxed command goes to `$TMPDIR`.
- The gateway logs the answer of `get_review_comments` with its MCP envelope, 5,292 bytes, and the bare items for the other calls. The agent got 1,429 characters.
- After the revert `probe.sh` is gone from the tree: run its `clean` first, then revert.

### Git State

`git diff --stat`:

```
 docs/improvements.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

`git status --short -- .github docs`:

```
 M docs/improvements.md
?? docs/work/master/task-log/task-25-probe-comments-a-run-reads.md
```

HEAD is `b3ad662`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 389817fb-ce35-4fec-af5f-98ff2b4ef22b (2026-12-15) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/389817fb-ce35-4fec-af5f-98ff2b4ef22b.jsonl
