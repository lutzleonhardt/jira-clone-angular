# Software factory playground

> [!NOTE]
> This repository is a personal fork of [trungvose/jira-clone-angular](https://github.com/trungvose/jira-clone-angular). The application is the work of Trung Vo. The fork does not continue it: it is the playground of a software factory, which needs a real codebase to work on. For the Jira clone itself, go to the upstream repository.

The factory turns a labeled issue into a draft pull request. A maintainer applies the label `factory:plan` or `factory:implement` to an issue, and unattended agent runs on GitHub Actions do the rest: one run cuts the issue into tasks, one run per task implements it, and a closing run writes the description of the pull request. Before its commit a task has to pass lint, the tests and a production build, is read by a reviewer on another model and is measured by a quality tool. A human reviews and merges. No run merges, approves or pushes to `master`.

- **An example:** issue [#69](https://github.com/lutzleonhardt/jira-clone-angular/issues/69) and its pull request [#71](https://github.com/lutzleonhardt/jira-clone-angular/pull/71), the first one that a human reviewed and merged. The plan and the task logs of its runs are in [`docs/work/fq-69/`](docs/work/fq-69/).
- **Every run so far,** with its duration, its cost and its outcome: [`results.md`](.github/factory/results.md).
- **How to use the factory and how it works:** the [README of the factory](.github/factory/README.md).

![Label flow of the factory: the stations of an issue as boxes, the runs between them, and the command on each arrow a human starts](.github/factory/label-flow.svg)

[`labels.md`](.github/factory/labels.md) says the same in tables, row by row.

## Where things are

| Path | What it holds |
|---|---|
| [`.github/factory/`](.github/factory/) | The factory: the scripts that decide which run a command starts, the gate, the drawing of the label flow and the results of the runs. It is meant as a template for other repositories. |
| [`.github/workflows/`](.github/workflows/) | The two workflows, `factory-plan` and `factory-implement`, each as its source and as the lock file compiled from it. |
| [`.github/skills/`](.github/skills/) | The skills of this repository: the procedure that the agent of each kind of run follows. |
| [`docs/work/master/`](docs/work/master/) | How the factory was built: the [plan](docs/work/master/plan.md), slice by slice, and under `task-log/` one log per task that records what was decided and why. |
| [`docs/improvements.md`](docs/improvements.md) | The improvements register: what a task found and left as it is. |

## What it is built on

- **[GitHub Agentic Workflows](https://github.com/github/gh-aw)** (gh-aw) runs the agent of a run in a sandbox, on a hosted runner of GitHub Actions.
- **GitHub Copilot CLI** is the engine of a run. [`models.md`](.github/factory/models.md) names the models of the agent and of its reviewer.
- **The [casefile skill kit](https://github.com/lutzleonhardt/casefile)** gives the runs their skills for a plan, for a task, for its review and for its quality check, and the CLI `casefile`.
- **CodeScene** is the quality tool that measures the files a task changed.

## What the fork changes in the application

- **No telemetry.** The upstream build reports to the Sentry and the Google Analytics account of its author. The fork has neither.
- **A star on an issue,** in its detail view and on its card on the board. The factory built it from issue #69.

Nothing else under `src/` differs from the upstream commit the fork started from, [`20b50e9`](https://github.com/trungvose/jira-clone-angular/commit/20b50e9a1a4d9205af4641b66f544b81cd46873e).

## The application

A simplified Jira clone built with Angular, Akita and ng-zorro: a board with drag and drop, issues with their details and comments, and a search. It serves fixed data from `src/assets/data/` and needs no backend. To run it, with the Node version of `.nvmrc`:

```sh
npm install
npm start
```

The application then runs on `http://localhost:4200/`. The gate of the factory runs lint, the tests and a production build in one go: `./.github/factory/gates.sh`.

The issues and pull requests of this fork are the input and the output of factory runs. A bug of the application belongs upstream.

The README of the application, with the tutorial series, the design notes and the credits of its author, is the [README of the upstream project](https://github.com/trungvose/jira-clone-angular/blob/20b50e9a1a4d9205af4641b66f544b81cd46873e/README.md) as it was when the fork started. The application is licensed under MIT, copyright Trung Vo: see [`LICENSE`](LICENSE).
