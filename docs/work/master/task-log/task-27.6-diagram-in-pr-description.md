# Task 27.6 — Show the diagram of a task log in the description

### Task

Let a closing run take the Mermaid diagrams of the task logs over into the description of a pull request, in a new part "How the parts work together" behind "What was done", each below a line that names its task and says whether the diagram shows the flow as built or as planned. A change of the stage skill `factory-close` and of `labels.md`, after a reading of what gh-aw does to a fenced block.

### Status

DONE

All four instructions of the block are done. The skill and `labels.md` landed as `d64e586`, which was pushed on the user's go-ahead together with `f6a26b2`, the goal of Task 27.5. On it the live check ran on the fork on 2026-12-16: a closing run on issue 55 wrote the description of pull request 57 with the goal of the work and with the two diagrams, the checker found no difference between that body and the logs, gh-aw changed nothing in a diagram, and the issue ended `factory-status:review`. The user looked at the page: both diagrams are drawn, and it looks good.

T27.6-AC-02 and T27.6-AC-03 were seen in dry runs alone; the logs of issue 55 cannot show them. The row of `results.md`, one clause in `docs/improvements.md` and the record of the live check in this log are in the working tree and not committed. No independent review has been performed.

### Runtime model

The path of a body from the agent of a closing run to the page, and who may change a diagram on it. Nothing of this is built by the task; it is what instruction 1 found, and every later part of a description passes the same way.

```mermaid
sequenceDiagram
  participant L as Task log on the work branch
  participant A as Agent of the closing run
  participant V as Validator of the safe output
  participant H as Handler update_pull_request
  participant G as GitHub
  L->>A: Mermaid block of Result, else of Briefing
  A->>V: body, with the block copied
  Note over V: sanitizeContent, stage 1
  V->>H: body
  Note over H: sanitizeContent again, then the body is parsed into blocks and written anew, stage 2
  H->>G: body with the footer of gh-aw
  Note over G: renders a fenced block with the language mermaid
```

### Files Modified

- `.github/skills/factory-close/SKILL.md` (modified) — "Sources": of `Briefing` the Mermaid block alone, where `Result` holds none, and what a Mermaid block is; "Body": six parts in place of five, the part "How the parts work together" in the template with one entry `(as built)` and one `(as planned)`, its five rules, and three sentences under "How to write it"
- `.github/factory/labels.md` (modified) — "The closing run": the row of the new part in the table of the parts, and a paragraph on a diagram: a closing run draws none, what `as planned` means for a reader, and the four cases in which gh-aw changes a label
- `.github/factory/results.md` (modified) — the row of the closing run 49766364898 in the section of the fourth slice, whose heading and text now speak of three runs on two days; the answer on the cost of a run has the new upper value of a closing run
- `docs/improvements.md` (modified) — three entries: a review of a pull request as a whole outside the factory, three findings of a reading of the diff of pull request 57, and a check of the diagram of a briefing against its code; after the live check the first also names Copilot code review
- `docs/work/master/task-log/task-27.6-diagram-in-pr-description.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble, the block of Task 27.6 and the line of XC-24
- `docs/work/master/task-log/task-27.5-rebuild-pr-description.md` and `docs-plan-description-rebuild.md` in full; of `task-27-weight-pr-description.md` what the discussion of the reading settled, the context for the next task and how a dry run is built
- `.github/skills/factory-close/SKILL.md` in full; `.github/factory/labels.md`, "The closing run"; of `.github/factory/README.md` the paragraph on the review; of `.github/factory/results.md` its headings and the two rows of the fourth slice; `.github/workflows/factory-implement.md`, the section "Closing run"; of the lock file the pin of `gh-aw-actions/setup`, the allowed domains and the validation of `update_pull_request`
- gh-aw, the repository `github/gh-aw` at the tag `v1.2.2`, single files of `actions/setup/js/`:
  - `sanitize_content_core.cjs`: `sanitizeContentCore`, `applyURLSanitizationPolicy`, `sanitizeUrlProtocols`, the head of `sanitizeUrlDomains`, `getFencedCodeRanges`, `applyFnOutsideInlineCode`, `applyToNonCodeRegions`, `neutralizeAllMentions`, `neutralizeBotTriggers`, `neutralizeTemplateDelimiters`, `hardenUnicodeText`, the head of `decodeHtmlEntities`, `canonicalizePublicationText`
  - `sanitize_content.cjs` and `markdown_code_region_balancer.cjs` in full, `markdown_unfencing.cjs`
  - `safe_output_type_validator.cjs`: the step that sanitizes a field
  - `update_pr_description_helpers.cjs`: `buildUpdatedBodyReport`, `buildUpdatedBody`, `updateBody`; `update_pull_request.cjs` by search
  - `report_markdown.cjs`: how a fence is read, `openingFence`, `substitute`; `report_ast.cjs`: `normalizeReportText`, the case `code_block` of the normalizer and of the renderer, `codeFence`; `diagnostic_sanitization.cjs`: `redactDiagnosticText`
- `origin/factory/fq-55` at `6727c0e`: the logs of the tasks 2 and 4 with their briefings; `plan.md` by search; and, against the rule of a closing run, the code of the change: `time-tracking.ts`, the four new components, the detail view, the card, `ProjectService.updateIssue` and the button component
- On the fork, through the API without a login: issue 55 with its 19 comments, pull request 57 with its body, its comments and its commits
- Outside the repository: the checker and the fixture script of the session of Task 27.5

- `.github/factory/live-check.sh` — its head; `.github/factory/results.md` — the section of the fourth slice, the answer on the cost of a run and "A run next to its limits"
- On the fork, for the live check, through the API without a login: run 49766364898 with its jobs, pull request 57 after the run as Markdown and as the page renders it, the last comment of issue 55
- With a login: the artifact `agent` of the run, of it `agent_usage.json` and the tool calls of `agent-session.jsonl`
- The user's screenshot of the page of pull request 57

### Key Decisions

Decided by the user:

- **A diagram says whether it is built or planned.** The line above a diagram ends with `(as built)` for one of `Result` and with `(as planned)` for one of `Briefing`. The block of the task knows no such mark. It came from the user's question whether the task logs are enough when a closing run reads no code: a diagram of a briefing is drawn before the code, and a description would show it with the weight of a picture near its top.
- **A closing run still reads no code.** Asked by the user, answered by the session and left so: the decisions, the findings and the criteria exist in the logs alone, and a closing run that reads code would be a second review inside a step that writes, without the form of a finding and without a rule for a fix. On a diagram that does not match, it could only leave the diagram out.
- **A review of the pull request as a whole belongs outside the factory.** The user's view, shared by the session: it comes through the CI or an app of the repository, such as Codex or Qodo, and not from a run of the factory, as the gate does since the plan dropped the gate outside the agent. Nothing of it is built; it is an entry of the improvements register.
- **The follow-ups go into the improvements register** with this task: that review, and the three findings of the reading of pull request 57.
- **The line above a diagram is a plain line, `Task <n>: <title>`,** and no heading: T27.5-AC-04 wants no heading per task, and the lines of "Decisions to confirm" start the same way.
- **No rule in the skill for what gh-aw changes in a diagram.** A closing run may not change a diagram, so it could only leave one out. The place to keep an address out of a diagram is where the diagram is drawn, the task run of the kit, and the plan wants no commit of the kit for the Tasks 25 to 28.5. What gh-aw changes stands in `labels.md` and in this log.
- **`README.md` is not touched.** Its paragraph on the review does not list the parts of a description completely, and the block names `labels.md` alone.
- **Three dry runs before the push, and the live check after the commit,** with a go-ahead of its own for the push and the run.

Made while building:

- **Instruction 1 came before the briefing, and the code was run as well as read.** What gh-aw changes in a block decides whether the skill needs a rule, so the session read it first. Reading showed two stages, and the second writes a body anew from parsed blocks; whether a block survives that was easier to see than to derive. Both stages ran locally on the two diagrams of issue 55 and on 26 single lines.
- **The template shows two entries,** one `(as built)` and one `(as planned)`, as the template of the findings shows one line per state. A placeholder such as `(<as built or as planned>)` would have put angle brackets into a line the agent is told to write without them.
- **A task has at most one entry.** The kit's rule gives a briefing one diagram. Of a section with more than one block the skill says nothing, and the checker takes the first.
- **The skill says what a Mermaid block is and where a log has one,** in "Sources": most logs hold none, `Briefing` holds the one drawn before the code, `Result` one only where the code came out differently. An agent that has never seen such a log should not search for one.
- **One sentence takes a copied diagram out of the rule "Plain Markdown without HTML".** That rule tells the agent to write a placeholder without angle brackets. Next to it an agent could take a `<br/>` out of a label, or `Observable<JIssue[]>`.
- **The rule of the copy names what an agent might do in good faith:** change a name, correct a line that looks wrong, leave a line out.
- **Without a diagram no sentence stands in its place.** A briefing without a runtime model holds a sentence in place of the diagram, by the kit's rule; a description takes that sentence over as little as it draws a diagram.
- **`labels.md` names the four cases of gh-aw by what a reader sees in a label,** not by the functions of the sanitizer. It does not say that a diagram still renders after a change: that was not tried.
- **The entries of the register that the user approved carry `source: user`;** the third, on a check of the diagram against the code, came with this wrap-up as an issue without a task.
- **The prompt of a dry run does not say what the run is for.** It is the section "Closing run" of the workflow prompt with the values of issue 55 and four notes on the environment. An agent that knows a diagram is being looked at would look for one.
- **The checker of Task 27.5 got the new part and stays outside the repository,** as that task decided: the Tasks 28 and 34 change the form of a body again.
- **This log has a runtime model although the task builds no state.** The path of a body through gh-aw's two stages is what the next tasks need before they add a part, and no document of the factory holds it.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

— session 2026-12-16, after the commit `d64e586`

Decided by the user:

- **The push of `d64e586`, with `f6a26b2` below it, and the live check on issue 55,** with one go-ahead for both.
- **The diagrams stay as they are.** The user's look at the page, from a screenshot of the description: "looks good, I think". Nothing was named to change, and no cap on the number of diagrams was asked for.
- **The record is a commit of its own,** as for the Tasks 27 and 27.5: the commit of the task is pushed.

Made while recording:

- **The fifth entry of "Decisions to confirm" is recorded and no rule follows.** The run listed "An empty input saves the estimate as null" (task 2, D3), which the run of Task 27.5 and every dry run left out. By the test of the skill a user would not notice it; the rule that an entry the agent cannot place is listed allows it. The session recommended the record alone, and the user went on with it: the entry of the improvements register on a mark for a decision in the task log names the cause.
- **The credits are those of `agent_usage.json`,** read with a login, as the section of `results.md` says. The footer of gh-aw rounds them to 31.
- **The answer on the cost of a run says "16 to 30"** for a closing run, where it said "16 to 27".
- **"A run next to its limits" is not touched.** Its row of closing runs holds the five of the third slice; the Tasks 27 and 27.5 left it so.
- **The row of `results.md` says that GitHub draws both diagrams,** on the user's screenshot. The API alone showed that the page holds both blocks as Mermaid sections.
- **The entry of the register on a review outside the factory names Copilot code review as well.** The page of pull request 57 offers it under "Reviewers", which the screenshot shows.

No correction is recorded for this part either.

### Review Focus

- **Behavior claims:**
  - A closing run on logs with a diagram writes the part "How the parts work together" behind "What was done": per task with a diagram one line `Task <n>: <title> (as built|as planned)` and the block of the log, character for character. Seen on pull request 57, checked by a script, and drawn by GitHub.
  - Where `Result` of a log holds a diagram next to the one of `Briefing`, the description shows the one of `Result`. Seen in dry run B alone, on a fixture.
  - On logs without a diagram the description has no such part and no diagram. Seen in dry run C alone, on a fixture.
- **Plan deviations:**
  - Instruction 2, "one line that names the task" → the line also says `(as built)` or `(as planned)` → the user's decision after the question whether the logs are enough.
  - Instruction 1, "Read in the source" → read and run locally → the second stage writes a body anew, and what it does to a block shows faster in a run.
  - Instruction 4, "says whether they help a first look" → the user said that it looks good; whether a long plan with many diagrams still helps was not asked.
  - Key Locations → also `docs/improvements.md`, for three follow-ups.
  - Key Locations, "the logs of the tasks 2 and 4 …, their sections `Briefing`, read only" → the session also read the code of the work branch, to answer the user's question, and issue 55 and pull request 57 on the fork.
- **Assumptions / choices:**
  - The code of `github/gh-aw` at the tag `v1.2.2` is what a run executes. The lock file pins `github/gh-aw-actions/setup` at `53d0749`, commented `v1.2.2`; the two were not compared. The run on GitHub changed what the local run changed: the delimiter row of the table, and nothing else.
  - The four cases in which gh-aw changes a label of a diagram are from the local run. No diagram of a run on GitHub held one.
- **Scope notes:**
  - No script, no test, no workflow source and no lock file changed.
  - `docs/improvements.md` got three entries; two of them concern the application code of pull request 57 and a stage the factory does not have.
  - The session read code of the work branch, which a closing run never does. Nothing of that reading is in the skill.
- **Read next:**
  - `.github/skills/factory-close/SKILL.md`, "Body", the bullet "How the parts work together" — the five rules an agent follows, and whether `(as planned)` says enough to a reader.
  - `.github/factory/labels.md`, "The closing run", the paragraph that starts "A closing run copies a diagram" — the four cases of gh-aw, each from a local run and none from GitHub.
  - This log, the body of run 49766364898 — what a reader of pull request 57 has today.

### Test Evidence

All on 2026-12-16 in the session sandbox, on the final state unless noted.

- `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`. No script and no test changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- No workflow source and no lock file changed, so nothing was compiled.

What gh-aw does to a fenced block, read in the source of `v1.2.2`:

- The body of `update_pull_request` passes two stages. The validator of the safe output calls `sanitizeContent(unfenceMarkdown(value), …)`; the lock file has `"sanitize": true` and `"maxLength": 65000` for the field. The handler calls `sanitizeContent` again, parses the result into blocks with `parseReportMarkdown` and writes the body anew with `renderSizedReport`.
- `sanitizeContent` skips fenced blocks and inline code for these steps, through `applyToNonCodeRegions`: comments, the titles of links, `convertXmlTags`, mentions, closing keywords past the tenth and template delimiters. So `<br/>`, `@Input`, `{{ x }}` and `${id}` stay in a block.
- It does not skip them for three steps. `canonicalizePublicationText` runs on the whole text: it decodes character references and applies the Unicode forms NFC and NFKC. The policy for addresses is `allowed-only` unless `GH_AW_SAFE_OUTPUTS_URLS` says otherwise, and the lock file does not set it: `sanitizeUrlProtocols` and `sanitizeUrlDomains` run on code as well. `balanceCodeRegions` closes a fence that was left open and changes nothing in a body whose fences pair.
- `sanitizeUrlProtocols` replaces every `scheme://` address that is not `https://`, and by a list without a word boundary `data:`, `javascript:`, `vbscript:`, `about:`, `mailto:`, `tel:` and `magnet:` together with the characters behind the colon up to the next blank.
- In stage 2 an opening fence starts a `code_block`. Its language is kept when it matches `[a-zA-Z0-9_+:-]*`, which `mermaid` does; a block with the language `json` that parses becomes structured data. The value passes `normalizeReportText`, which redacts what looks like a secret, and the renderer writes fence, language, value and fence.
- A table: its delimiter row comes back as `| --- | --- |`. That is stage 2, and it explains the row in the body of run 49531704690.

The local run. A script of the session loads `sanitize_content.cjs`, `markdown_unfencing.cjs` and `update_pr_description_helpers.cjs` of the tag with a stub for `core`, the allowed domains of the lock file and the repository of the fork, and calls the two stages as above, the second through `updateBody` with the operation `replace`.

- The Mermaid blocks of the logs of the tasks 2 and 4 of `origin/factory/fq-55`, in a body of the form of Task 27.5: both identical after stage 1 and after stage 2.
- Single lines, each as the one line of a `sequenceDiagram` in a `mermaid` block:

| Line of a diagram | After both stages |
|---|---|
| `A->>B: …`, `A-->>B: …`, `A-)B: …`, `A-xB: …`, `A->>+B: …` | unchanged |
| `participant S as IssueTimeTrackingComponent` | unchanged |
| `first line<br/>second line` | unchanged |
| `updateIssue({...issue, estimate})`, `Observable<JIssue[]> emits` | unchanged |
| `reads @Input issue`, `{{ issue.estimate }}`, `${id}`, `value {issue} stays` | unchanged |
| `closes #55`, `fixes #55`, `x → y` | unchanged |
| `create(nzData: issue)` | unchanged |
| `create(nzData:issue)` | `create(nz(redacted)` |
| `GET http://localhost:4200/api/issues` | `GET (localhost/redacted)` |
| `GET https://example.com/api/issues` | `GET (example.com/redacted)` |
| `GET https://github.com/lutzleonhardt/jira-clone-angular` | unchanged |
| `sends mailto:someone` | `sends (redacted)` |
| `a &lt; b &amp; c` | `a < b & c` |
| `wait… then save` | `wait... then save` |
| `Note over A,B: 5 × 2 = 10 µs` | the micro sign becomes the Greek letter mu |
| a 40-character string that starts with `ghp_` | `***REDACTED***` and its last two characters, in stage 2 alone |

- The diagram of task 4 holds `NzModalService.create(nzData: issue)`. The blank behind the colon is what keeps it.

The dry runs. Each is a subagent of the session on Claude Sonnet with a fresh context. Its prompt is the section "Closing run" of the workflow prompt with the values of issue 55; it reads the skill from a copy outside its workspace and writes the title and the body to files in place of the call of `update_pull_request`. A workspace is built as the checkout of a run builds it: `git init`, a `file://` remote, one fetch with `--depth=1` of `master` and of `factory/fq-55`. For B and C a fixture script changes the logs on a local branch `factory/fq-55` and commits them there.

| Dry run | Logs | Part "How the parts work together" | Checker, before and after gh-aw's stages |
|---|---|---|---|
| A | `origin/factory/fq-55` at `6727c0e`, as they are | Task 2 `(as planned)`, Task 4 `(as planned)`, each block equal to its log | no difference |
| B | task 4 with a second diagram, in `Result`: the call of `openTimeTrackingModal()` and a line for Cancel | Task 2 `(as planned)`, Task 4 `(as built)` with the block of `Result` | no difference |
| C | both diagrams replaced by the sentence "No runtime model: the change keeps no state that outlives a call." | no such part; the body holds neither `mermaid` nor the word "diagram" | no difference |

- The checker is the one of Task 27.5 with three additions: the heading of the part stands behind "What was done" exactly when a log holds a diagram; the Mermaid blocks of the body equal, in their order, the block of `Result` or else of `Briefing` of each log; and the part holds nothing but the lines `Task <n>: <title> (<mark>)` and their blocks. Its search for something that looks like an HTML tag leaves the Mermaid blocks out. Run on the body of run 49531704690, it reports the missing part and nothing else.
- Each body was checked as written and again after the two stages of gh-aw, where the local run adds gh-aw's footer.
- Every body starts with the goal of the work, the paragraph of Task 27.5 that no run on GitHub has written. A and B: "Users can see and edit the original estimate, time spent and time remaining of an issue in its detail view, and see the estimate on the board card. Not part of it: the dialog for a new issue, sums per column." C starts "Show and edit the time tracking of an issue: …", which is no sentence in the words of a user.
- The bodies have 75, 77 and 45 lines and 9,390, 9,485 and 8,606 characters. All three titles read "[factory] Time tracking for issues". No run wrote a comment, and every workspace was clean afterwards.
- "Decisions to confirm" holds four entries in each, the four of Task 27.5.
- What the subagents called unclear: whether a choice is one a user would notice, in all three; whether the cut of the plan into tasks is a choice; the section `Quality result` of a log, which the skill does not name; whether `none` in a cell is a link. None concerns the new part.

The part as dry run B wrote it:

````markdown
## How the parts work together

Task 2: Add the "Original estimate (hours)" field to the detail view (as planned)

```mermaid
sequenceDiagram
  participant F as IssueEstimateComponent
  participant S as ProjectService
  participant St as Store
  participant D as IssueDetailComponent
  F->>S: blur: updateIssue({...issue, estimate})
  S->>St: update issue
  St-->>D: new issue
  D-->>F: [issue] input, ngOnChanges rebuilds control
```

Task 4: Edit time spent and time remaining in a dialog (as built)

```mermaid
sequenceDiagram
  participant S as IssueTimeTrackingComponent
  participant D as IssueDetailComponent
  participant M as IssueTimeTrackingModalComponent
  participant P as ProjectService
  S->>D: clicked
  D->>M: openTimeTrackingModal(): NzModalService.create(nzData: issue)
  M->>P: Done: updateIssue({...issue, timeSpent, timeRemaining})
  M-->>D: Cancel: close without saving
  P-->>S: store updates the issue input
```
````

The two diagrams of issue 55 against the code of the work branch, read by the session for the user's question:

- Task 2: `onBlur` of `IssueEstimateComponent` calls `ProjectService.updateIssue`, and `ngOnChanges` builds the control anew from the `issue` input. As the diagram says.
- Task 4: `IssueTimeTrackingComponent` emits `clicked`; the template of the detail view binds it to `openTimeTrackingModal()`, which calls `NzModalService.create` with `nzData`; the dialog calls `updateIssue` and closes. As the diagram says; it leaves the Cancel button out.

The state of the fork, read on 2026-12-16 through the API and not changed: issue 55 is open with `factory-status:review`; pull request 57 is an open draft at `6727c0e` with six commits and the description of run 49531704690; neither has a comment of a human. `origin/master` is at `2d3ce1a`, one commit behind the local `master`.

The reading of the diff of pull request 57 against the text of issue 55, for the same question. The four requirements of the issue are built as asked, and every statement of the description that was checked equals the code: its four bullets and its four decisions. Three things only the code shows; they are an entry of the improvements register:

- An estimate of 0 shows as "0h estimated" in the section "Time tracking", because `getTimeTracking` counts it as an estimate, and as nothing on the board card. Task 1 and task 5 each decided their side.
- The Cancel button of the time tracking dialog has `className="'btn-empty'"`, quotes included, copied from `issue-delete-modal.component.html`.
- The estimate field calls `updateIssue` on every blur, also with an unchanged value, and `updateIssue` sets `updatedAt`.

Temporary files, all outside the repository and not removed: the script of the local run, the checker, the fixture script, the three workspaces, the copy of the skill and the outputs of the dry runs lie in the scratchpad of the session under `t276/`; the files of gh-aw lie under its temp directory in `ghaw/`, 138 of them, because the fetch followed every `require`.

Not tested: everything on GitHub, and with it whether the page of a pull request renders the two diagrams; a diagram of another kind than `sequenceDiagram`; whether a diagram still renders after gh-aw changed a label, which for the brackets of `(redacted)` in a flowchart is doubtful; a log with two Mermaid blocks in one section; a block with the fence `~~~`; a plan with many diagrams.

— session 2026-12-16, after the commit `d64e586`

The live check, on the fork, on 2026-12-16. Times are UTC. The push, the watch and the download of the artifact ran outside the session sandbox, the reads through the API inside it. The run ran the workflow of `origin/master` at `d64e586`.

| Check | Run | Event | Kind | Duration | AI credits | Status at the end |
|---|---|---|---|---|---|---|
| `55 implement` | [49766364898](https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49766364898) | `issues` | close | 8.1 min | 30.4 | `factory-status:review` |

"Duration" is the time from the creation of the run, 09:40:16, to its last update, 09:48:23. The credits are those of `agent_usage.json`, 30.39462.

- The push: `2d3ce1a..d64e586  master -> master`.
- The watch: the issue went from `factory-status:review` to `factory-status:running` at 09:42:01 and back at 09:47:59. All eight jobs succeeded; the job `agent` ran from 09:42:05 to 09:46:12, 4.1 minutes.
- Comments on the issue: "Started the closing run." at 09:41:59 and "The closing run wrote the description of pull request #57. Review the pull request." at 09:47:55.
- The session has seven tool calls: `skill` with `factory-close`; a shell call that restores `.github/skills`, switches to the work branch, prints the head and lists the work root with the sizes of its files; a shell call that reads `plan.md` and every file of `task-log/` with one `cat`; three calls of `view` on the file that held the output of that `cat`; and `safeoutputs-update_pull_request` with the number 57, the title and a body of 9,657 characters, and no other argument.
- Pull request 57 afterwards: "[factory] Time tracking for issues", an open draft against `master` at `6727c0e`, `updated_at` 09:47:39. Its body has 84 lines and 10,666 characters with gh-aw's footer.
- The checker on that body, against the logs of `origin/factory/fq-55`: no difference. It found the goal and the diagrams of the tasks 2 and 4, each `as planned`. Beyond what it covered in Task 27.5, that is: the heading of the new part behind "What was done", the two lines `Task <n>: <title> (as planned)`, and each Mermaid block equal to the block of `Briefing` of its log.
- What gh-aw changed, as the difference between the body in the call of the agent and the body of the pull request: the delimiter row of the table, `|---|` to `| --- |`, and the footer below `Fixes #55`. Nothing in a diagram.
- The page as GitHub renders it, read through the API: two sections of the type `mermaid` and one table.
- The goal, written by a run on GitHub for the first time: "Users see and edit the estimate, time spent and time remaining of an issue in the detail view, and see the estimate on the board card. Not part of it: the dialog for a new issue, sums per column."
- "What was done" has five bullets, one per task. The run of Task 27.5 had four.
- "Decisions to confirm" has five entries: the four of Task 27.5 and "An empty input saves the estimate as null" (task 2, D3).
- The lines of the criterion and of the findings hold `issue`, `undefined` and `SimpleChange` without the backticks of their logs. The agent wrote them so; the body of its call has none either.

The user's look at the page, from a screenshot of the description down to "Findings not fixed": both sequence diagrams are drawn, each below the line of its task with `(as planned)`, with their four participants and their four messages. The user: "looks good, I think". The buttons GitHub lays over a diagram cover a corner of its last participant. The page offers Copilot as a reviewer.

The body the run wrote, without gh-aw's footer. Every link is cut to its last segment here.

`````markdown
Users see and edit the estimate, time spent and time remaining of an issue in the detail view, and see the estimate on the board card. Not part of it: the dialog for a new issue, sums per column.

The factory built this pull request from a plan: one run and one commit per task, and every run left a log. The table at the end links the plan, the commits and the logs.

## What was done

- One function computes the bar fill and the left and right texts of time tracking from the three values (Task 1)
- The detail view has the field "Original estimate (hours)" that saves on blur and ignores invalid values (Task 2)
- The detail view shows the "Time tracking" section with bar, "logged" text and "remaining" or "estimated" text (Task 3)
- A click on the section opens a dialog to edit time spent and time remaining, with Done and Cancel (Task 4)
- The board card shows the estimate as "(n)h" next to the issue key (Task 5)

## How the parts work together

Task 2: Add the "Original estimate (hours)" field to the detail view (as planned)

```mermaid
sequenceDiagram
  participant F as IssueEstimateComponent
  participant S as ProjectService
  participant St as Store
  participant D as IssueDetailComponent
  F->>S: blur: updateIssue({...issue, estimate})
  S->>St: update issue
  St-->>D: new issue
  D-->>F: [issue] input, ngOnChanges rebuilds control
```

Task 4: Edit time spent and time remaining in a dialog (as planned)

```mermaid
sequenceDiagram
  participant S as IssueTimeTrackingComponent
  participant D as IssueDetailComponent
  participant M as IssueTimeTrackingModalComponent
  participant P as ProjectService
  S->>D: clicked
  D->>M: NzModalService.create(nzData: issue)
  M->>P: updateIssue({...issue, timeSpent, timeRemaining})
  P-->>S: store updates the issue input
```

## Decisions to confirm

- Plan: A dialog with a Cancel button and blocked save on invalid input was added: the spec names only "Done". ([creation log](…/docs-plan-creation.md))
- Task 1: A remaining time of 0 counts as a remaining time; time spent 0 counts as none: only empty means "without". ([D3](…/task-1-time-tracking-function.md#own-decisions))
- Task 2: An invalid estimate is not saved and the field is reset to the issue's value, with no error mark. ([D2](…/task-2-estimate-field.md#own-decisions))
- Task 2: An empty input saves the estimate as null. ([D3](…/task-2-estimate-field.md#own-decisions))
- Task 5: An estimate of 0 counts as no estimate, so the card shows nothing. ([D2](…/task-5-card-estimate.md#own-decisions))

## Not verified

19 of 20 acceptance criteria passed.

- Task 4, T4-AC-05, partial: After saving, the section shows the new texts and bar fill. The store updates the issue input as in Task 3; not tested in the dialog spec.

## Findings not fixed

- Declined, Task 1, F2: Briefing shows optional parameters, code requires them. Theoretical reach; the briefing is never rewritten, and the parameters accept undefined.
- Declined, Task 3, F1: the spec checks component state, not the rendered template. Theoretical and low benefit; the repository's specs test components without TestBed.
- Declined, Task 3, F2: unused import SimpleChange in the spec. Tidiness only.

Fixed and not listed: 4 findings of the reviews, 2 of the quality checks.

## Where to find the rest

| Task | Commit | Decisions | Review findings | Quality findings | Acceptance | Gate |
| --- | --- | --- | --- | --- | --- | --- |
| [1 Add the time tracking calculation function](…/task-1-time-tracking-function.md) | [59fc2ab](…/59fc2ab36d02e5df7a153f93edd5d5322388f16a) | [3](…/task-1-time-tracking-function.md#own-decisions) | [1 declined, 1 fixed](…/task-1-time-tracking-function.md#review-findings) | [none](…/task-1-time-tracking-function.md#quality-findings) | [5 of 5](…/task-1-time-tracking-function.md#acceptance-coverage) | GREEN |
| [2 Add the "Original estimate (hours)" field to the detail view](…/task-2-estimate-field.md) | [607422e](…/607422e938ff49ec3c2e79e65adaf199f3dda8fc) | [5](…/task-2-estimate-field.md#own-decisions) | [1 fixed](…/task-2-estimate-field.md#review-findings) | [1 fixed](…/task-2-estimate-field.md#quality-findings) | [4 of 4](…/task-2-estimate-field.md#acceptance-coverage) | GREEN |
| [3 Show the "Time tracking" section in the detail view](…/task-3-time-tracking-section.md) | [5bdacc7](…/5bdacc713ff33eacf7bd2d9a7c17a3799abafcb0) | [3](…/task-3-time-tracking-section.md#own-decisions) | [2 declined, 1 fixed](…/task-3-time-tracking-section.md#review-findings) | [none](…/task-3-time-tracking-section.md#quality-findings) | [4 of 4](…/task-3-time-tracking-section.md#acceptance-coverage) | GREEN |
| [4 Edit time spent and time remaining in a dialog](…/task-4-time-tracking-dialog.md) | [1653adc](…/1653adca8d8e4c8c63e408793c003db27f1d1855) | [2](…/task-4-time-tracking-dialog.md#own-decisions) | [1 fixed](…/task-4-time-tracking-dialog.md#review-findings) | [1 fixed](…/task-4-time-tracking-dialog.md#quality-findings) | [4 of 5](…/task-4-time-tracking-dialog.md#acceptance-coverage) | GREEN |
| [5 Show the estimate on the board card](…/task-5-card-estimate.md) | [6727c0e](…/6727c0eadd2d2ae04ba7b25c10d5170fee4258cb) | [3](…/task-5-card-estimate.md#own-decisions) | [none](…/task-5-card-estimate.md#review-findings) | [none](…/task-5-card-estimate.md#quality-findings) | [2 of 2](…/task-5-card-estimate.md#acceptance-coverage) | GREEN |

Every task with its acceptance criteria: [plan](…/plan.md). The choices of the plan runs: [creation log](…/docs-plan-creation.md).

Fixes #55
`````

On the final state of the tree, which differs from `d64e586` in `results.md`, in one clause of `docs/improvements.md` and in this log: `node --test .github/factory/*.test.mjs` → `tests 160`, `pass 160`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0.

Temporary files: the output of the watch, the artifact `agent` of the run and the bodies of pull request 57 lie in the scratchpad of the session under `t276/`, outside the repository.

Not tested: a diagram in `Result` and a plan without a diagram in a run on GitHub; a diagram whose label gh-aw changes, on GitHub; a diagram of another kind than `sequenceDiagram`; a plan with many diagrams; a link of the table followed in a browser.

### Acceptance Coverage

- **T27.6-AC-01** — partial: verified live, no automated test. The description that run 49766364898 wrote shows the diagrams of the tasks 2 and 4, each below the line of its task; the checker found each equal to the block of its log, and the user's screenshot shows both drawn.
- **T27.6-AC-02** — partial: seen in dry run B alone, on a fixture: the description shows the diagram of `Result` of task 4, marked `as built`, and not the one of its `Briefing`. The logs of issue 55 hold no diagram in a `Result`, so the live check could not show it.
- **T27.6-AC-03** — partial: seen in dry run C alone, on a fixture: no part and no diagram. No run on GitHub on a plan without a diagram followed the new skill.
- **XC-24** (contribution) — the closing run 49766364898 is a row of `.github/factory/results.md`.

### Open Issues

- Promoted: a review of a factory pull request as a whole, outside the factory (→ improvements register)
- Promoted: three findings of a reading of the diff of pull request 57 that no task log holds (→ improvements register)
- Promoted: nothing compares the diagram of a briefing with the code of its task (→ improvements register)

Closed by the live check: the run on issue 55 that this section named, and with it the goal of the work in a run on GitHub, which Task 27.5 had left open.

### Context for Next Task

What a later task builds on:

- A body has six parts where a log holds a diagram, and five otherwise: `## What was done`, `## How the parts work together`, `## Decisions to confirm`, `## Not verified`, `## Findings not fixed` and `## Where to find the rest`. The goal and the paragraph of fixed words stand in front, `Fixes #<issue>` at the end.
- An entry of the new part is the line `Task <n>: <title> (as built)` or `(as planned)`, a blank line and the block.
- Of `Briefing` the agent reads the Mermaid block alone, and only where `Result` holds none. In the run on GitHub the agent read every file of the work root in full with one `cat`.
- A part that a later task adds passes gh-aw's two stages. Outside a fenced block the sanitizer turns a word in angle brackets into a tag; inside one it changes addresses, `data:` and its like, character references and compatibility characters. Stage 2 parses the body into blocks and writes it anew, so the Markdown that reaches the page is gh-aw's and not the agent's, as the delimiter row of the table shows.
- A change of the skill needs no recompile, and a run loads the skill of `origin/master`.

For the next closing run on issue 55:

- The checker says what a body breaks: `t276-check.py <repository> origin/factory/fq-55 55 <body file> <task>=<hash>,…`, in the scratchpad of this session under `t276/`. It takes a body with or without gh-aw's footer and prints the goal and the diagrams it found. A part that a later task adds to a body needs a line in it. It does not count the entries of "Decisions to confirm".
- A closing run took 8.1 minutes and 30.4 AI credits here. It replaces the body of pull request 57; the body of run 49766364898 is in this log.

State of the fork after the check:

- `origin/master` is at `d64e586`; the record of the live check is local and not committed.
- Issue 55 carries `factory-status:review`, and pull request 57 has the description of run 49766364898. The other issues and pull requests were not touched.

Gotchas:

- In zsh, `git show $B:src/app/…` does not read a file: `:s` behind a parameter is a substitution, and git gets the bare ref and shows its head commit. Write the ref out or put the argument in quotes with `${B}`.
- The permission layer of the session refused a command that held `rm -rf` and a `git clone` of gh-aw. Single files through `raw.githubusercontent.com` worked.
- A dry run leaves its workspace on the local branch `factory/fq-55`; put it back on `master` before the next run, and copy the changed skill to the place outside it.
- A dry run with a subagent shows whether a text can be followed, not whether a run follows it: the run on GitHub listed a decision that no dry run had listed.
- `git push`, `gh` and the script `live-check.sh` need a command outside the session sandbox; `curl` reads of the public API work inside it. Write the output of the watch to a file and read its first lines before waiting for the run.

### Git State

`git diff --stat`:

```
 .github/factory/results.md                         |   9 +-
 docs/improvements.md                               |   2 +-
 .../task-27.6-diagram-in-pr-description.md         | 204 +++++++++++++++++----
 3 files changed, 176 insertions(+), 39 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/results.md
 M docs/improvements.md
 M docs/work/master/task-log/task-27.6-diagram-in-pr-description.md
```

HEAD is `d64e586`, level with `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 9403c684-a213-446f-aa7a-e064e07255a2 (2026-12-16) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/9403c684-a213-446f-aa7a-e064e07255a2.jsonl
