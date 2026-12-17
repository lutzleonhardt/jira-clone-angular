# Plan: chain fixture for issue #67

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/67

Throwaway plan for a live check of the task chain. Not for merging.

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

## Decisions

- **PD-01** — 2026-12-17 — The line appended to the notes reads `line one`, not `line 1`. Tasks: 1. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/67#issuecomment-7801183842

## Open questions

none

## Task 1: Add a line to the notes

**Instructions**

Append the line `line one` to the file `docs/work/fq-67/notes.txt`. Create the file when it does not exist. The task changes no behavior of the application, so it needs no test.

**Acceptance**
- T1-AC-01: The last line of `docs/work/fq-67/notes.txt` is `line one`.

**Quick functional check**: `tail -n 1 docs/work/fq-67/notes.txt` prints `line one`.

**Visual check** — none

**Key Locations**
- New: `docs/work/fq-67/notes.txt`

## Comments read

- https://github.com/lutzleonhardt/jira-clone-angular/issues/67#issuecomment-7801183842 — 2026-12-17 — PD-01, Task 1
- https://github.com/lutzleonhardt/jira-clone-angular/pull/68#issuecomment-7801738963 — 2026-12-17 — no change: thanks, wants nothing
