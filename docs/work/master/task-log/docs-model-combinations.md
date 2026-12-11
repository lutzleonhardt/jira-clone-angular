# docs-model-combinations

### Task

Recorded the user's choice of models for the review per task in the block of Task 18, and wrote the pairs of models that Task 15 ran as a page of the factory.

### Status

DONE

No independent review has been performed. A change of documents: nothing under `.github/` that a run executes changed, and nothing ran on GitHub. The user decided the models in the session; the text of the page and of the changed plan block has not been read by the user.

### Root Cause

Not a defect. Task 15 ended with an open decision, which model reviews a task, and with a table of the pairs of models that work, which existed in its log and in the session only. The user decided and asked for the table in a place that is easy to reach, because it says what the factory can offer later.

### Files Modified

- `.github/factory/models.md` (new) — which models work as the agent of a run and as its reviewer, by the mode of the engine and the Copilot plan, as Task 15 measured it
- `.github/factory/README.md` (modified) — one row in "Parts" that links the page
- `docs/work/master/plan.md` (modified) — the block of Task 18: the two models, the agent type of the reviewer, the plan the account needs, the page as a document and a key location, and what Task 15 answered in its Key Discoveries
- `docs/work/master/task-log/docs-model-combinations.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/task-log/task-15-probe-review-and-closing-run.md` — the source of every row of the page
- `docs/work/master/plan.md` — the block of Task 18
- `.github/factory/README.md` (the headings and "Parts"), `.github/factory/labels.md` (its opening, for the form of a page)
- `docs/specs/playground-third-slice.md`, by a search for what it says on the model of the reviewer
- gh-aw at the tag `v1.2.2`, `docs/src/content/docs/reference/cost-management.md`: `engine.model`, and the note on `GH_AW_DEFAULT_MODEL_*`
- `sandbox/firewall/awf-reflect.json` of run 48830469934, for the price of `claude-fable-5.2`

### Key Decisions

Decided by the user:

- **`claude-sonnet-5.5` for the agent of a task run, `claude-opus-5.5` for the reviewer,** on the session's recommendation. The pair ran in the mode the factory runs in, and the reviewer on `claude-opus-5.5` was the only one with findings in Task 15. A GPT model as the reviewer stays a later step: it needs the SDK mode of the engine for the whole task run.
- **The models are configuration.** The user works with `claude-fable-5.2` otherwise and can also see Sonnet with Opus, or a GPT model as the reviewer. So the block of Task 18 names both models as values, in place of `auto` for the agent.
- **The table of pairs is kept where it is easy to reach.**

Made by the session:

- **The page is `.github/factory/models.md`,** next to `labels.md` and `gates.md`, and "Parts" of the README links it. The folder is what a new repository takes over as the template. Considered: a file under `docs/`. The user was told that it can move.
- **The page states what is, not what is decided.** It says that no workflow names a model today. The decision stands in the block of Task 18, whose instruction 4 now has that task rewrite the sentence.
- **A row says "works" or "fails" only for what ran.** The GPT models failed in runs; a Grok or MAI model has the same endpoint and is marked as not run. `claude-fable-5.2` and a GPT model as the agent of a run are rows with "Not run".
- **The agent type in the block is `general-purpose`,** the one the reviewer on `claude-opus-5.5` ran with. `code-review` ran with `kimi-k3` only.
- **`engine.model` is set for `factory-implement` only.** The plan run has no reviewer, and nothing was decided for it.
- **The spec is unchanged.** It asks for "another model than the agent", not for another vendor, so the pair fits it.
- **No estimate on the page.** The session's figure for a task run on `claude-fable-5.2`, about three and a half times one on Sonnet, is arithmetic on catalog prices; the page has the prices.

### Review Focus

- **Behavior claims:**
  - `.github/factory/models.md` says for each pair of models whether it ran and with what result, in which mode of the engine and on which plan, and names the rule that decides it.
  - The block of Task 18 names the model of the agent, the model and the agent type of the reviewer, and that the account needs Copilot Pro+.
  - The README links the page in "Parts".
- **Plan deviations:** No plan (fix lane)
- **Assumptions / choices:**
  - That `engine.model` takes an exact model id is read in the docs of gh-aw `v1.2.2`; no run of this repository has set it.
  - The column "Included from" rests on the GitHub Docs table as a helper summarized it; only the row of `claude-opus-5.5` was quoted. For `kimi-k3` it rests on the run on Copilot Pro.
  - That the account is on Copilot Pro+ since 2026-12-11 is the user's word and a screenshot.
- **Scope notes:**
  - The approved plan was edited, inside the block of Task 18 only.
  - A page of the template folder links into `docs/work/master/` of this fork.
  - The improvements register was not changed.
- **Read next:**
  - `.github/factory/models.md`, "Pairs" and "Models" — against the table of reviewers in the log of Task 15.
  - `docs/work/master/plan.md`, Task 18, instruction 3 — the two models as they will stand in the workflow.

### Test Evidence

A documents-only change; no test covers it. Checked on 2026-12-11, inside the session sandbox:

- The links of the page: the log of Task 15 and `compile.sh` exist at the linked paths; the README row links `models.md`.
- The page against the log of Task 15, row by row: the pairs, the agent types, the credits of the reviews (35; about 4, 14 and 16; about 4.5 each), the number of findings, and the prices per 10,000 tokens.
- The price of `claude-fable-5.2` in the catalog of run 48830469934: 8, 40 and 0.2 for input, output and cached input; endpoints `/v1/messages` and `/chat/completions`.
- Structure of the plan: `grep -c '^## Task' docs/work/master/plan.md` → 26, as before. `git diff --stat -- docs/work/master/plan.md` → 9 insertions, 7 deletions, all inside the block of Task 18.
- `node --test .github/factory/*.test.mjs` → `tests 130`, `pass 130`, `fail 0`.
- `casefile check` → `no checks in …/docs/checks`, exit 0.

Not done: no workflow was changed or compiled, and no run was started.

Temporary probes: none.

### Open Issues

- The opening of `.github/factory/models.md` says that no workflow names a model; it is rewritten when the workflows do (→ Task 18, instruction 4)

### Context for Next Task

- Task 18 starts from a block that names its models. Check before its live check that the account is still on Copilot Pro+: on Copilot Pro the call of the reviewer ends with a 502 of the proxy.
- A pair of models that is not on the page needs a run before it is named; the page says how to read the plan and the endpoint of a model first.

### Git State

`git diff --stat`:

```
 .github/factory/README.md |  1 +
 docs/work/master/plan.md  | 16 +++++++++-------
 2 files changed, 10 insertions(+), 7 deletions(-)
```

`git status --short -- .github docs`:

```
 M .github/factory/README.md
 M docs/work/master/plan.md
?? .github/factory/models.md
?? docs/work/master/task-log/docs-model-combinations.md
```

HEAD is `07bc094`, the commit of Task 15, one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 2c1ebddf-e4c0-47ee-89ea-21407f07d49c (2026-12-11) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/2c1ebddf-e4c0-47ee-89ea-21407f07d49c.jsonl
