# Task 3 — Bootstrap the fork's GitHub configuration

### Task

Add `.github/factory/bootstrap.sh` and use it to give the fork `lutzleonhardt/jira-clone-angular` the GitHub-side state the factory needs: the four `factory:*` labels, enabled issues, the permission for Actions to create pull requests, and the secret `COPILOT_GITHUB_TOKEN`.

### Status

DONE

All four acceptance criteria were checked against GitHub by runs the user started; the script was checked locally against a recording stand-in for `gh`. Independent review has not been performed. Nothing is committed and nothing is staged.

### Files Modified

- `.github/factory/bootstrap.sh` (new) — 47 lines of bash: validates the `owner/repo` argument, creates or updates the four labels, enables issues, sets the Actions workflow permission, then prints the resulting state including whether the secret name exists
- `docs/improvements.md` (modified) — one promoted item (the spec still describes a label-only bootstrap script)
- `docs/work/master/task-log/task-3-bootstrap-github-config.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 3 block; additionally a search for `bootstrap` across the plan and `docs/specs/playground-first-slice.md`, to see whether a rename of the script touches another task (it does not: the name stands only in the Task 3 block, the spec says "Label bootstrap script")
- `docs/work/master/task-log/task-2-gate-script.md` — read in full; `docs-plan-creation.md`, `docs-amend-first-slice.md` and `task-1-remove-upstream-telemetry.md` — only the lines matching the task's terms
- `.github/ISSUE_TEMPLATE/bug_report.md`, `.github/ISSUE_TEMPLATE/feature_request.md` — both carry `labels: ''`
- `.github/factory/gates.sh` — style of the existing bash file
- `.gitignore`, `.editorconfig`
- Help texts of `gh` 2.105.0: `label create`, `label list`, `secret set`, `secret list`, `repo edit`, `repo view`, `api`
- External: `https://github.github.com/gh-aw/reference/auth/`, fetched on 2026-11-28, for the token instructions

### Key Decisions

- **One bootstrap script instead of a label script.** The user asked whether the GitHub-side setup, which is to be formalized later, should become a script now. It did: the commands had to be run and recorded in this task anyway, and a script makes that record executable, with a second run as the proof that nothing changes. Left out on purpose: the token value, options, and distinctions such as organization against personal account. What a second repository needs is not known before Tasks 4 to 7. The user approved the wider script.
- **Name `bootstrap.sh`,** because the script no longer handles labels only.
- **The Actions permission is set through the REST API, not in the settings UI.** `PUT repos/<repo>/actions/permissions/workflow` with `can_approve_pull_request_reviews=true`. The endpoint was known from the GitHub REST documentation and untested; GitHub accepted it on the first run. The call also sends `default_workflow_permissions=read`, which the endpoint takes together with the other field.
- **Fixed label colors.** Without `--color`, `gh label create` picks a random color, and `--force` writes it on every run; a second run would then change the labels. Blue for the command, yellow, green and red for the states. The colors are written in lowercase, as the API returns them.
- **Label descriptions without the backticks of the plan table.** A label description is plain text; the backticks would be shown literally.
- **Every `gh` call names the repository, in the form the command takes.** `gh label` and `gh secret` take `--repo`; `gh repo edit` and `gh repo view` take it as an argument, `gh api` in the path.
- **The argument must be exactly `owner/repo`.** `HOST/OWNER/REPO`, which `gh` would accept, is rejected, as are a missing, empty or second argument. The check runs before any `gh` call.
- **A failing `gh` call ends the script** (`set -euo pipefail`). Later steps do not run, and the exit code is not zero.
- **The read-back fetches all labels and filters locally** (`--limit 1000` and a `jq` filter on the prefix `factory:`), sorted by name. Rejected: `--search factory`, because how GitHub's label search treats the prefix was not known, and the default limit of 30 would cut off a repository with many labels. The sorted output makes two runs comparable line by line.
- **The secret is reported by name only, with an exact match.** A missing secret does not change the exit code: the script cannot set it, and a second run must still succeed.
- **No committed test for the script.** The check against a stand-in for `gh` was a one-time probe, recorded under Test Evidence. A test file for a bootstrap script of this size would be a second file without a regular run. The user approved this in the briefing.
- **The token value is stored nowhere locally.** The user asked whether it can live in a `.env` file. `gh secret set --env-file` would read one, but `.env` is not in `.gitignore`, the fork is public, and every agent working in the directory could read the file and carry the value into a transcript. The user entered the value in the hidden prompt of `gh secret set` in a terminal of their own. Rejected: a file outside the repository as an optional second argument of the script; not needed for one repository.
- **The secret is state of the repository on GitHub, not of the local `gh` client** (clarified for the user). `gh secret set` encrypts the value locally and uploads it; another machine needs nothing. It has to be set again for another repository, or when the token expires or is regenerated. The value cannot be read back, so there is no reason to keep a copy.
- **Token form.** The gh-aw documentation prescribes the resource owner (the user account) and the account permission "Copilot Requests: Read"; it does not name a repository access option. "Public repositories" was recommended as the smallest choice. A screenshot taken before generation showed "All repositories" and the repository permission "Copilot agent settings"; the user was told to remove that permission and add the account permission. Which settings the generated token has was not confirmed in the session.
- **The user ran every `gh` command against GitHub.** Inside the agent sandbox `gh` returned HTTP 401, also with `api.github.com` allowed (checked on 2026-11-28). Commands the user started from the session prompt ran with the user's own login.

No review finding and no user correction occurred in this session.

### Review Focus

- **Behavior claims:**
  - With a valid `owner/repo` argument every `gh` call names that repository. Without one, or with a malformed one, the script makes no `gh` call and exits with 2.
  - A second run leaves the labels, the issue setting and the workflow permission as they are and prints the same state.
  - The script never reads, prints or stores a secret value; it reports whether the name `COPILOT_GITHUB_TOKEN` exists.
- **Plan deviations:**
  - "Write `.github/factory/bootstrap-labels.sh`", a label script → `.github/factory/bootstrap.sh`, which also enables issues, sets the Actions permission and reads the state back → the user's request to script the setup now; approved.
  - "passed as `--repo` to every `gh` call" → `gh repo edit`, `gh repo view` and `gh api` take the repository as an argument or in the path → these commands have no other form for an explicit repository.
  - Step 4 in the settings UI → set through the REST API by the script → reproducible, and recorded by the read-back; approved.
  - "Leave the default workflow token permission at read" → the script sets it to `read` → the endpoint takes both fields; on this fork the value was `read` after the run.
  - Label descriptions with backticks around `factory:implement` → without → plain text.
  - Not in the plan: fixed label colors → needed so that a second run changes nothing; approved.
  - Not in the plan: the script reports the presence of the secret name.
  - T3-AC-02 "Run from a clone whose `gh` default repository is the upstream" → run from a new, empty git directory whose only remote is the upstream → in this clone `remote.origin.gh-resolved` is `base`, so its default is the fork.
- **Assumptions / choices:**
  - On a repository whose default workflow permission is `write`, the script would change it to `read`. That is the state the plan wants, but it is a change the plan's wording did not ask for.
  - The owner part of the argument accepts letters, digits and hyphens; the repository part additionally dots and underscores.
  - The exit code of the two live runs was not displayed. It is inferred as 0 from the empty error output and the complete read-back, which the script reaches only when every earlier call succeeded.
  - No label list was taken before the first live run; whether that run created the labels or found some is not recorded.
  - That the token works is assumed, not shown: only the secret name was read back.
- **Scope notes:**
  - GitHub-side state of the fork changed: four labels, issues enabled, the Actions workflow permission, one secret.
  - `docs/improvements.md` changed outside the task surface.
- **Read next:**
  - `.github/factory/bootstrap.sh`, the argument check — the only guard against a call without an explicit repository.
  - `.github/factory/bootstrap.sh`, the `gh api --method PUT` call — it writes both workflow permission fields, not only the one the task names.
  - `.github/factory/bootstrap.sh`, the secret check — `grep -qx` on the list of names; a similar name must not count as present.

### Test Evidence

Local checks on the final code:

- `bash -n .github/factory/bootstrap.sh` → no error. The file mode is 755.
- `grep -rn 'factory:' .github/ISSUE_TEMPLATE` → no match; both templates carry `labels: ''`.
- `casefile check` → `no checks in docs/checks`, exit 0.

Temporary probe: the script against a stand-in for `gh` that records its arguments and never talks to GitHub, started from a new git directory whose only remote is the upstream repository. Stand-in and driver lived in the session's scratch directory, outside the repository.

- Valid argument, no secret → exit 0, ten recorded calls: four `label create … --repo lutzleonhardt/jira-clone-angular --color … --description … --force`, `repo edit lutzleonhardt/jira-clone-angular --enable-issues`, `api --method PUT repos/lutzleonhardt/jira-clone-angular/actions/permissions/workflow -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true`, `label list --repo …`, `repo view … --json hasIssuesEnabled`, `api repos/…/actions/permissions/workflow`, `secret list --repo … --json name`. Ten of ten name the fork, none names the upstream.
- Secret list `OTHER`, `COPILOT_GITHUB_TOKEN` → last line `COPILOT_GITHUB_TOKEN: present`. Secret list `COPILOT_GITHUB_TOKEN_OLD` only → `COPILOT_GITHUB_TOKEN: missing; set it with: …`.
- No argument, an empty argument, `jira-clone-angular`, `a/b/c`, two arguments, `github.com/lutzleonhardt/jira-clone-angular`, `owner/repo name` → each exit 2, output `usage: bootstrap.sh <owner/repo>`, zero recorded calls.
- Stand-in that fails every call → exit 1 after one recorded call.

Live runs against GitHub, started by the user on 2026-11-28 and 2026-11-29, output pasted into the session:

- `./.github/factory/bootstrap.sh lutzleonhardt/jira-clone-angular`, from the repository directory, after the user had set the secret → error output empty, output:

  ```
  == labels ==
  factory:awaiting-review	0e8a16	State: draft PR opened, waiting for human review
  factory:blocked	d93f0b	State: run ended without a PR; re-apply factory:implement to retry
  factory:implement	1d76db	Command: start an implement run for this issue
  factory:in-progress	fbca04	State: a factory run is active
  == issues ==
  {"hasIssuesEnabled":true}
  == workflow permissions ==
  {"default_workflow_permissions":"read","can_approve_pull_request_reviews":true}
  == secret ==
  COPILOT_GITHUB_TOKEN: present
  ```

- The same command from a new directory (`git init`, one remote `origin` pointing to `trungvose/jira-clone-angular`) → error output empty, output identical to the first run, line by line.
- `gh label list --repo trungvose/jira-clone-angular --limit 1000 --json name --jq '[.[].name | select(startswith("factory:"))] | length'` → `0`.

The probe is gone from the repository: it was never written into it. The directory the user created with `mktemp -d` for the second run holds an empty git repository and remains in the user's temporary directory.

Not tested: `shellcheck` (not installed); the script against a repository without the labels, observed before and after; a run in which the secret is missing on GitHub; whether the token authenticates a Copilot run. The upstream check has little weight alone, because the user has no write access there and a wrongly targeted call would fail instead of creating a label; the recorded arguments of the probe carry T3-AC-02.

### Acceptance Coverage

- **T3-AC-01** — partial: verified by the two live runs. The first shows the four labels; the second ran without error and printed the same names, colors and descriptions. No automated test, by decision.
- **T3-AC-02** — partial: verified by the probe (ten of ten calls name the fork, none the upstream), by the second live run from a directory whose only remote is the upstream, and by the upstream label count of 0. No automated test, by decision.
- **T3-AC-03** — partial: verified by the read-back `{"hasIssuesEnabled":true}`. The state lives on GitHub; no automated test.
- **T3-AC-04** — partial: verified by the read-back `COPILOT_GITHUB_TOKEN: present` and `"can_approve_pull_request_reviews":true`. The state lives on GitHub; no automated test.

### Open Issues

- Whether the token carries a Copilot run is unverified, and its permission and repository access settings were not confirmed after generation (→ Task 4)
- Whether Actions is enabled on the fork was not checked; `gh api repos/lutzleonhardt/jira-clone-angular/actions/permissions` answers it. No workflow file exists in any fetched history of the repository (→ Task 4)
- Promoted: the spec still describes a label-only bootstrap script (→ improvements register)

### Context for Next Task

- Interface: `./.github/factory/bootstrap.sh <owner/repo>`. Exit 2 and a usage line for a missing or malformed argument, the exit code of the first failing `gh` call otherwise, 0 when every call succeeded, also when the secret is missing. It can be run again at any time; the output is the current state in four sections (`labels`, `issues`, `workflow permissions`, `secret`).
- State of the fork on 2026-11-29: the four labels `factory:implement` (`1d76db`), `factory:in-progress` (`fbca04`), `factory:awaiting-review` (`0e8a16`), `factory:blocked` (`d93f0b`); issues enabled; default workflow permission `read`, Actions may create pull requests; a secret named `COPILOT_GITHUB_TOKEN` exists.
- A later task that needs another GitHub-side setting adds it to `bootstrap.sh` together with its read-back.
- The token is a fine-grained personal access token of the repository owner. The form showed an expiry of 30 days (2026-12-28) before generation; after that date runs fail until the token is regenerated and the secret is set again with `gh secret set COPILOT_GITHUB_TOKEN --repo lutzleonhardt/jira-clone-angular`. The value is stored nowhere else.
- From the gh-aw authentication page (2026-11-28): the secret must be a fine-grained personal access token; tokens starting with `gho_` fail at activation; the page's own command is `gh aw secrets set COPILOT_GITHUB_TOKEN --value …`.
- `gh` inside the agent sandbox returns HTTP 401. Commands the user starts from the session prompt run with the user's login and return their output to the session.
- In this clone the `gh` default repository is the fork (`remote.origin.gh-resolved base`). The rule of the plan stays: name the repository in every `gh` call.
- Issues are enabled on a public fork: anyone can file an issue. The issue templates apply no label.
- Local `master` is four commits ahead of `origin/master`; nothing of this task is pushed. This task needed no push; the live checks of Task 4 do.
- Inside the sandbox `git status` lists placeholder dotfiles and `.claude/`. They are not part of the change set and must not be staged.

### Git State

```
$ git diff --stat
 docs/improvements.md | 1 +
 1 file changed, 1 insertion(+)

$ git status --short -uall -- .github src docs
 M docs/improvements.md
?? .github/factory/bootstrap.sh
?? docs/work/master/task-log/task-3-bootstrap-github-config.md
```

HEAD is `2476e62`. Nothing is staged. The unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code a162e229-e618-4177-87f1-3da11fb2ae28 (2026-11-29) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/a162e229-e618-4177-87f1-3da11fb2ae28.jsonl
