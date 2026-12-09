# Factory

The factory turns a labeled issue into a draft pull request. A maintainer applies the label `factory:implement` to an issue, one unattended run of the workflow [`factory-implement`](../workflows/factory-implement.md) implements the change, and a human reviews and merges. No run merges, approves or pushes to `master`.

## Starting a run

Apply `factory:implement` to an issue of the fork, in the web interface or with:

```sh
gh issue edit <number> --repo lutzleonhardt/jira-clone-angular --add-label factory:implement
```

Only actors with the role admin, maintainer or write start a run. The run works on the branch `factory/fq-<number>` and ends in one of two ways:

- **A draft pull request to `master`.** Its body names the change in one sentence, links the issue, quotes the verdict line of the gate, and lists the agent's own decisions and what it deliberately left out. Read "Own decisions" first: the gate cannot judge a choice between two valid implementations. The issue gets `factory-status:review`.
- **No pull request.** The issue gets `factory-status:blocked` and a comment that links the run log. When the agent stopped by itself, for example after the second gate verdict that was not `GREEN`, a comment of the agent says why.

## Labels

`factory:plan` and `factory:implement` are commands, set by a human. `factory-status:running`, `factory-status:your-turn`, `factory-status:blocked` and `factory-status:review` show where the issue stands and are set by the factory only; an issue carries at most one of them. [`labels.md`](labels.md) describes what each label means, what a command starts, which commands are ignored or rejected and what to do with a stuck label.

To retry a blocked issue, apply `factory:implement` again. The new run replaces the branch of the earlier one. While the pull request of an issue is open, the command is rejected with a comment; close the pull request to start over.

## Every clone: point `gh` at the fork

In a fresh clone `gh` treats the upstream `trungvose/jira-clone-angular` as the default repository. Set the fork once per clone:

```sh
gh repo set-default lutzleonhardt/jira-clone-angular
```

The scripts in this directory take the repository as an argument for the same reason.

## Parts

| Part | Purpose |
|---|---|
| [`../workflows/factory-implement.md`](../workflows/factory-implement.md) | Workflow source: trigger, limits, jobs and the prompt. Compiled to `factory-implement.lock.yml`, which GitHub runs. |
| [`../skills/factory-implement/SKILL.md`](../skills/factory-implement/SKILL.md) | The procedure the agent follows: smallest change, a test, the gate, the format of the result. |
| [`gates.sh`](gates.sh), [`gates.md`](gates.md) | The gate: lint, tests and a production build behind one verdict line. |
| [`transitions.mjs`](transitions.mjs) | The decision: which run a command starts and which status label stands at the end of a run. |
| [`transition-run.mjs`](transition-run.mjs), [`github-access.mjs`](github-access.mjs) | What the start and the end job of the workflow call: reads the issue, its pull request and its work branch, and writes the labels and comments of the decision. |
| [`bootstrap.sh`](bootstrap.sh) | Brings the GitHub configuration of a repository to the state the factory needs and prints it. |
| [`compile.sh`](compile.sh) | Compiles the workflow source. |
| [`live-check.sh`](live-check.sh) | Starts a real run and prints what happened; see [`labels.md`](labels.md). |

## Changing the workflow

The workflow is written for [GitHub Agentic Workflows](https://github.com/github/gh-aw) (gh-aw). `compile.sh` pins the gh-aw version and installs it when needed. After every change of the workflow source, recompile and commit the source together with the lock file:

```sh
./.github/factory/compile.sh
```

The lock file holds only the path of the skill, so a change of `SKILL.md` does not change it.
