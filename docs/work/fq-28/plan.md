# Plan: Factory live check: factory:plan, plain

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/28

Scope: the issue is a throwaway for a live check of the factory workflow. It names no product change, so the plan holds one task that changes no application code.

> The executing agent may adjust scope and ordering based on more
> up-to-date context discovered during implementation, as long as
> each task still satisfies the sizing rules of the plan. Every
> adjustment is recorded in the task log as an own decision.
>
> A task is closed by one commit with the subject `task-<N>: <title>`.
> It holds the code of the task and its log
> `docs/work/<scope>/task-log/task-{N}-{slug}.md`, where `<scope>` is
> derived from the current git branch. A task that cannot be finished
> gets no commit; its run reports why and proposes a changed plan.

## Task 1: Record the factory live check

**Instructions**

Issue 28 is a throwaway issue that exercises the factory workflow end to end (plan, then implement). Change no application code, test or configuration. Write only the task log `docs/work/fq-28/task-log/task-1-live-check.md`, stating that the live check ran, the gate command that was run and its result.

**Acceptance**

- **T1-AC-01** — Given the task is done, when the diff of its commit is read, then it contains only the task log and no change to `src/`, `e2e/` or configuration files.
- **T1-AC-02** — Given the task log, when it is read, then it records the result of the repository's existing test gate.

**Quick functional check**

Run the repository's existing unit test command; it passes as before.

**Key Locations**

- New: `docs/work/fq-28/task-log/task-1-live-check.md`

**Key Discoveries**

- The spec states no behavior. Nothing in the application is to change.
