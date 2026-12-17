# Plan: Mark an issue with a star

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/69
Scope: branch `factory/fq-69`, work root `docs/work/fq-69/`. No predecessor scope.

An issue can carry a star. The detail view toggles it with a button, the board card shows it as a yellow star next to the issue key, and the column "Done" shows none. Tests run with `npm test` (vitest, component classes are built directly with mocks, see `issue-detail.component.spec.ts`).

Flexibility clause:

> The executing agent may adjust scope and ordering based on more up-to-date context discovered during implementation, as long as each task still satisfies the sizing rules of the plan. Every adjustment is recorded in the task log as an own decision.
>
> A task is closed by one commit with the subject `task-<N>: <title>`. It holds the code of the task and its log `docs/work/<scope>/task-log/task-{N}-{slug}.md`, where `<scope>` is derived from the current git branch. A task that cannot be finished gets no commit; its run reports why and proposes a changed plan.

## Decisions

- **PD-01** — 2026-12-17 — An issue in the column "Done" cannot carry a star: moving an issue to Done takes its star away, and the detail view of a Done issue shows no star button. Tasks: 1, 2. Answers OQ-01. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/69#issuecomment-7815561250
- **PD-02** — 2026-12-17 — The button shows the state as proposed: active with a yellow icon with a star, the plain `btn-empty` icon without. Tasks: 1. Answers OQ-02. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/69#issuecomment-7815561250
- **PD-03** — 2026-12-17 — The star state is read with an explicit comparison, not a `!!` conversion to boolean, in the card and in the detail view. Tasks: 3. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/71#discussion_r4969966375

## Open questions

none

## Task 1: Star button in the detail view

**Instructions**

Add an optional boolean `starred` to the `JIssue` interface (`src/app/interface/issue.ts`). An absent value means no star; do not change `src/assets/data/project.json` and do not set the field in the add-issue modal, so a new issue and every sample issue has none.

In `issue-detail.component.html`, add a `j-button` with `icon="star"` and `className="btn-empty"` in the top row, directly left of the trash button. It is active (`[isActive]`) and its icon yellow while `issue.starred` is true, and plain otherwise. A click calls a new method `toggleStar()` on `IssueDetailComponent`. The method saves a copy of the issue with `starred` flipped through `ProjectService.updateIssue` (inject `ProjectService` from `@trungk18/project/state/project/project.service`, as `issue-title.component.ts` does). The button is shown only while `issue.status` is not `IssueStatus.DONE`; the detail view of a Done issue has no star button.

Moving an issue to Done takes its star away: in `ProjectService.updateIssue`, an issue saved with status `IssueStatus.DONE` is stored with `starred` false. This covers the status dropdown and drag and drop on the board. Add a test in `project.service.spec.ts` for it.

Update the constructor call in `issue-detail.component.spec.ts` for the new dependency and add tests for the button: a click-level test of `toggleStar()` that calls `updateIssue` with `starred: true` for an issue without a star and with `starred: false` for one with a star, and a template test or class test that the button state follows `issue.starred`.

**Acceptance**

- **T1-AC-01** — Given an issue without a star, when `toggleStar()` runs, the issue is saved with a star.
- **T1-AC-02** — Given an issue with a star, when `toggleStar()` runs, the issue is saved without a star.
- **T1-AC-03** — The button shows whether the issue has a star: it is active with a star and not active without.
- **T1-AC-04** — A new issue and every issue of the sample data have no star.
- **T1-AC-05** — Given an issue in the column "Done", the detail view shows no star button.
- **T1-AC-06** — Given an issue with a star, when it is saved with the status Done, it is stored without a star.

**Quick functional check** — `npm test` passes with the new tests of `IssueDetailComponent` and `ProjectService`.

**Visual check** — `/project/board`: open any issue from a card; the top row shows a star button left of the trash button, and after a click on it the button is shown as active with a yellow star; an issue in "Done" shows no star button.

**Key Locations**

- `src/app/interface/issue.ts` (`JIssue`)
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts`, `.html`, `.spec.ts`
- `src/app/jira-control/button/button.component.ts` (`isActive`, `icon`)
- `src/app/project/state/project/project.service.ts` (`updateIssue`), `project.service.spec.ts`

**Key Discoveries**

- The sprite already holds the icon `star` (`svg-definitions.component.html`).
- `ProjectService.updateIssue` upserts the whole issue and sets `updatedAt`.
- `isShowCloseButton` modal and full page both use `issue-detail`, so one change covers both.

## Task 2: Yellow star on the board card

Depends on: Task 1

**Instructions**

In `issue-card.component.html`, show an `svg-icon` with `name="star"`, a small size (about 14) and a yellow colour right after the issue key `{{issue.type}}-{{issue.id}}`, only when `issue.starred` is true and `issue.status` is not `IssueStatus.DONE`. Expose that condition as a getter on `IssueCardComponent` (for example `showStar`). A card without a star, and every card in the column "Done", shows no star. An issue moved to Done has lost its star (the service clears it), so a card in Done never has one.

Create `issue-card.component.spec.ts` with tests: a starred issue in a non-Done status shows the star, an issue without a star shows none, and a starred issue with status Done shows none. Build the component as other specs do, with mocked `ProjectQuery` and modal service; if template rendering is needed, use `TestBed` and check for the `svg-icon` of the star.

**Acceptance**

- **T2-AC-01** — Given an issue with a star outside "Done", the card shows a yellow star next to its issue key.
- **T2-AC-02** — Given an issue without a star, the card shows no star.
- **T2-AC-03** — Given an issue with a star and the status Done, the card shows no star.

**Quick functional check** — `npm test` passes with the new `issue-card.component.spec.ts`.

**Visual check** — `/project/board`: open an issue in "Backlog" and click its star button, close it; the card shows a yellow star next to its key, and no card in "Done" shows one.

**Key Locations**

- `src/app/project/components/issues/issue-card/issue-card.component.html`, `.ts`
- New: `src/app/project/components/issues/issue-card/issue-card.component.spec.ts`
- `src/app/interface/issue.ts` (`IssueStatus.DONE`)

**Key Discoveries**

- The card's key line is a `<span class="uppercase">` inside the assignees row.
- The board column does not filter by star; hiding in Done is a card rule.

## Task 3: Explicit star comparison instead of `!!`

Depends on: Task 2

**Instructions**

The star getters convert `issue.starred` to a boolean with `!!`. Replace that with an explicit comparison: `this.issue.starred === true`. Change `showStar` in `IssueCardComponent` (`return this.issue.starred === true && this.issue.status !== IssueStatus.DONE;`) and the equivalent star getter in `IssueDetailComponent` (it currently returns `!!this.issue.starred`). Behavior stays the same: an absent or false `starred` means no star. Leave every other `!!` of the code base alone. Existing tests must stay green.

**Acceptance**

- **T3-AC-01** — Given an issue whose `starred` is absent, false or true, the card and the detail view treat it as without a star, without a star and with a star, as before.
- **T3-AC-02** — The star getters of the card and the detail view contain no `!!`.

**Quick functional check** — `npm test` passes.

**Visual check** — none

**Key Locations**

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (`showStar`)
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (the getter returning `!!this.issue.starred`, line 45)

**Key Discoveries**

- The reviewer's comment sits on `issue-card.component.ts` line 31; the detail view has the same pattern.

## Cross-Cutting Acceptance

- **XC-01** — Toggling the star in the detail view makes the card of that issue show or hide its star on the board; moving the issue to "Done" removes its star. **Touches:** T1, T2.

## Comments read

- https://github.com/lutzleonhardt/jira-clone-angular/issues/69#issuecomment-7815561250 — 2026-12-17 — PD-01, PD-02, Task 1, Task 2
- https://github.com/lutzleonhardt/jira-clone-angular/pull/71#discussion_r4969966375 — 2026-12-17 — PD-03, Task 3
