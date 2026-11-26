# docs-plan-creation — Plan for the playground first slice

### Task

Turn `docs/specs/playground-first-slice.md` into the branch-scoped task plan `docs/work/master/plan.md`: 7 tasks, 43 acceptance criteria, 4 cross-cutting items.

### Status

DONE

The plan was written after the user answered the four open decisions; the listed assumptions were not objected to. Independent review has not been performed. Nothing is committed.

### Root Cause

Not applicable: planning work, no defect. The log exists because the plan fixes several behaviors that the spec leaves open or states differently; the reasons are under Key Decisions.

### Runtime model

Planned label lifecycle of one issue as the plan defines it (Tasks 4–6). None of it is implemented yet.

```mermaid
stateDiagram-v2
    [*] --> Commanded: human applies factory:implement
    Commanded --> Commanded: role check denied (no job runs, labels untouched)
    Commanded --> InProgress: role check passed, start job sets the label
    InProgress --> InProgress: duplicate label event (dropped)
    InProgress --> AwaitingReview: run created a draft PR
    InProgress --> Blocked: no PR (two red verdicts, error, timeout, cancel)
    AwaitingReview --> AwaitingReview: duplicate label event (dropped)
    Blocked --> Commanded: human re-applies factory:implement
```

### Files Modified

- `docs/work/master/plan.md` (new) — the task plan for this scope
- `docs/work/master/task-log/docs-plan-creation.md` (new) — this log
- `docs/improvements.md` (new) — register, created for one promoted item

### Files Read (Context Only)

- `docs/specs/playground-first-slice.md` — read in full
- `package.json`, `angular.json`, `.npmrc`, `.nvmrc`, `vitest.config.ts`, `eslint.config.js`, `.gitignore`
- `src/main.ts`, `src/index.html`, `src/index.prod.html`, `src/app/app.component.ts`, `src/app/core/services/google-analytics.service.ts`
- Existence checks only: `src/app/app.component.spec.ts`, `src/app/core/services/google-analytics.service.spec.ts`, `src/app/project/pages/board/board.component.ts`, `board.component.html`
- `.github/ISSUE_TEMPLATE/bug_report.md`, `feature_request.md`
- External: gh-aw reference docs and `main_workflow_schema.json` at v1.2.2 (triggers, safe outputs, threat detection, network, concurrency, steps and jobs, auth, frontmatter, sandbox, self-hosted runners, compilation process); `template/.claude/scripts/gates.sh` in `addyosmani/factory`

### Key Decisions

- **Lane.** Plan creation has no task number, so the log uses the unplanned-work lane with the stem `docs-`.
- **Stay on `master` (user).** Label-triggered workflows run only from the default branch, so live checks from Task 4 on need the commits on `origin/master` anyway. A feature branch would add a merge before every check.
- **Duplicate label events are dropped, not queued (user).** The spec says "runs queue" in the design and "one run" in the validation. With pure queueing a second run would start on the same branch after the first. The per-issue concurrency group stays as a net against parallel runs.
- **Status labels come from deterministic workflow jobs, not from the agent (user).** The spec wants label changes through gh-aw's validated write steps. Agent-requested safe outputs run only after a successful agent and detection job: they cannot set a start state and never run after failure, cancel or timeout. The agent therefore gets no label permission at all.
- **Task 7 stays its own task (user)** although it is close to a standalone verification task: the results file is a deliverable of the spec, and "merged unchanged" needs the user's review after Task 6. Rejected: folding it into Task 6, which is already the riskiest task.
- **Seven tasks instead of six.** The workflow was split into the gh-aw shell (Task 4, built-in frontmatter) and the label lifecycle (Task 5, custom jobs). One task would have carried 13 criteria and at least six live runs.
- **"Two red verdicts" counts within one run** (assumption). Counting across runs would need persistent state and contradicts the retry behavior.
- **Factory files live under `.github/factory/`** (assumption). gh-aw flags changes to `.github/` in agent pull requests with a review, so an agent cannot weaken the gate unnoticed. Rejected: a top-level `factory/` directory.
- **Role gate evidence comes from the compiled workflow.** On a personal-account repository only the owner and collaborators can apply labels, and both have write access; the negative path cannot be reproduced with a real user.
- **No failure issues** (assumption; the user asked how they arise and did not object). The generated `conclusion` job would file an extra issue per failed run; the label and the comment are the failure signal.
- **Limits.** Starting values 30 minutes job time, 300 AI credits, 100 turns. The agent step limit stays at the 20-minute default, because a real Angular run would not fit below it. `T4-AC-08` was reworded accordingly after the preview.
- **`T2-AC-06` was split** into "terminates without a TTY" and "GREEN on the unmodified repository" (`T2-AC-07`).
- **Runner stays `ubuntu-latest`** without a pinned image (assumption); the spec asks for pinned compiler and actions only.
- **No work for GitLab now.** gh-aw compiles to GitHub Actions only, and GitLab is the last out-of-scope item of the spec. The one free precaution is in Task 6: the skill holds no platform wiring, so skill and gate script can carry over.
- **Spec not edited.** The plan deviates from the draft spec in the two user decisions above; aligning the spec is in the improvements register.
- **No predecessor scope.** `docs/plans/` and `docs/superpowers/` come from upstream and are unrelated.

### Review Focus

- **Behavior claims:**
  - Each of the 7 task blocks is extractable by `^## Task N` and names its own instructions, criteria, locations and discoveries without pointing at the spec.
  - Every one of the spec's 12 behaviors and 4 additional checks maps to at least one acceptance criterion; the seed issues are split between Task 6 (bug, impossible) and Task 7 (feature).
  - Every existing file named under Key Locations was resolved at commit `20b50e9`.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:** The gh-aw frontmatter keys in Tasks 4–6 come from reading docs, schema and compiler source, not from a compile. The limit values, the label descriptions and the stub prompt are proposals. Two points where docs and source disagree are recorded in Task 4 (role denial: skip versus cancel; default of `max-daily-ai-credits`).
- **Scope notes:** No production file changed. `docs/improvements.md` was created because the wrap-up promotion rule required a register. A project memory note about `gh` in the sandbox was written outside the repository.
- **Read next:**
  - `docs/work/master/plan.md`, Task 5 Key Discoveries — the guard conditions of the final job and the duplicate handling carry the most design risk.
  - `docs/work/master/plan.md`, Task 4 Instructions step 2 — the frontmatter list is the part most likely to change at the first compile.
  - `docs/specs/playground-first-slice.md`, Behavior 4 and Technical design — the two places the plan deliberately departs from.

### Test Evidence

- Plan format: `grep -n '^## ' docs/work/master/plan.md` lists `## Task 1` to `## Task 7` and `## Cross-Cutting Acceptance`; the preamble is 22 lines (limit 30); `grep -o '\*\*T[0-9]*-AC-[0-9]*\*\*' … | sort | uniq -c` shows no duplicate ID; 43 criteria lines.
- Key locations: `rg` and `ls` at `20b50e9` confirmed the Sentry and Google Analytics call sites, the `lint` and `test` scripts, the `production` build configuration without a default configuration, `.nvmrc` = 20, and that `.github/workflows/`, `.gitattributes` and `.github/aw/` do not exist yet.
- Lock file: `rg -o '"resolved": "https?://[^/]+' package-lock.json | sort | uniq -c` → 1009 entries, all `registry.npmjs.org`.
- Registry: `npm config get registry` on the development machine returns a non-public registry, which confirms the need for the pin in Task 1.
- `casefile check`: `no checks`.
- Not verified: the fork's GitHub state (issues enabled, labels), because `gh` returned HTTP 401 inside the sandbox; gh-aw behavior against a compiler, because `gh aw` is not installed locally.
- Lint, tests and build were not run in this session; the baseline numbers in the plan come from the spec.
- Temporary probes: four gh-aw reference pages were downloaded into the session scratchpad outside the repository to answer a question about runners. Nothing was added to the tree.

### Open Issues

- Copilot plan of the token owner is unknown; whether Copilot Free carries a run is open (→ Task 3, Task 4)
- Limit values are unconfirmed starting values (→ Task 4)
- Whether a second GitHub account is available for the role-gate test is unknown (→ Task 4)
- gh-aw frontmatter keys are unverified against the compiler (→ Task 4)
- Fork state on GitHub is unverified (→ Task 3)
- Seed issue content is not chosen (→ Task 6, Task 7)
- Promoted: the spec still describes queueing and agent-written label changes (→ improvements register)

### Context for Next Task

- Tasks 1 to 3 are independent of each other; Tasks 4 to 7 form a chain. Start with `/start-task 1`.
- Acceptance IDs in the plan are stable from now on: append only, leave gaps.
- The spec under `docs/specs/` is untracked and was not changed here. The plan references it, so it should be committed with the plan or before it.
- `gh` is unauthenticated inside the agent sandbox. GitHub-side steps need the user or an unsandboxed run.
- Inside the sandbox `git status` lists placeholder dotfiles (`.bashrc`, `.gitconfig`, `.mcp.json`, `.vscode` and others, character devices) and `.claude/`. They are not part of the change set and must not be staged.
- The local default npm registry is not the public one: in Task 1 the pin must exist before any install.
- Local Node is 20.20.2, matching `.nvmrc`.

### Git State

```
$ git diff --stat
(no output: every change is an untracked file)

$ git status --short -- docs
?? docs/improvements.md
?? docs/specs/
?? docs/work/
```

HEAD is `20b50e9`. The unfiltered status additionally lists the sandbox placeholders named above.

### Sessions

- claude-code 27e9b235-306a-48ef-9bd7-8bb20b4943cb (2026-11-26) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/27e9b235-306a-48ef-9bd7-8bb20b4943cb.jsonl
