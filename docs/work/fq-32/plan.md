# Plan: Due dates for issues

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/32

An issue gets an optional due date, a calendar day without a time. It is shown on the board card (red when overdue), shown and editable in the issue detail view, settable in the new-issue dialog, and filterable with an "Overdue" button on the board filter. No new dependency: the ng-zorro-antd date picker and date-fns are already in the project.

Domain rules (apply to all tasks):
- `dueDate` is optional and holds a calendar day as the string `yyyy-MM-dd` (no time, no time zone shift). Absent or empty means no due date.
- An issue is overdue when its due date lies before today (local calendar day) and its status is not Done. An issue without a due date is never overdue.

Source layout: Angular app in `src/app`, path alias `@trungk18` = `src/app`. Tests run with `npm test` (vitest); lint with `npm run lint`.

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

## Task 1: Add the due date to the issue model, an overdue rule and seed data

Depends on: none

**Instructions**
- Add an optional `dueDate` (string, `yyyy-MM-dd`) to `JIssue`.
- Add a shared helper that decides whether an issue is overdue: due date before today (local calendar day, compared by day, not by time) and status not Done; no due date means not overdue. Also add helpers to convert between the `yyyy-MM-dd` string and a `Date` (local day, no UTC shift) so the date picker tasks can reuse them. Use date-fns, already in the project.
- Give some seed issues a `dueDate`: at least one in the past with a status other than Done, at least one in the future, and keep some without one. A seed issue that is Done may also have a past due date.

**Acceptance**
- T1-AC-01: Given an issue with a due date before today and status not Done, the overdue rule is true.
- T1-AC-02: Given a due date before today and status Done, a due date of today or later, or no due date, the overdue rule is false.
- T1-AC-03: Converting a `yyyy-MM-dd` string to a day and back returns the same string in any time zone.
- T1-AC-04: The seed data contains at least one issue that is overdue by the rule and at least one with no due date.

**Quick functional check** — Run `npm test`; the new unit tests of the helper pass.

**Key Locations**
- `src/app/interface/issue.ts`: `JIssue`
- `src/app/project/utils/date.ts`: `DateUtil`
- `src/app/project/utils/issue.ts`: `IssueUtil`
- `src/assets/data/project.json`: seed issues
- New: `src/app/project/utils/date.spec.ts` (or a spec next to the helper placed)

**Key Discoveries**
- `DateUtil.getNow()` returns an ISO timestamp; due dates must not use it, to avoid time-zone shifts.
- `date-fns` is imported as `import * as dateFns from 'date-fns'` in `board-dnd-list.component.ts`.

## Task 2: Show the due date on the board card

Depends on: Task 1

**Instructions**
- In the issue card, show the due date of the issue. An issue without a due date shows nothing for it (no placeholder, no empty element).
- When the issue is overdue (shared rule from Task 1), the date is shown in red; otherwise in the normal muted text colour.
- Keep the card layout intact; place the date in the bottom row near the issue key or the icons.

**Acceptance**
- T2-AC-01: Given an issue with a due date, its card shows that date.
- T2-AC-02: Given an issue without a due date, its card shows no due-date text or element.
- T2-AC-03: Given an overdue issue, the due date on its card is rendered in red; given a non-overdue issue with a due date it is not red.

**Quick functional check** — Run `npm test`; a component test for the card renders issues with and without due date and checks the red state.

**Key Locations**
- `src/app/project/components/issues/issue-card/issue-card.component.ts`: `IssueCardComponent` (`ngOnChanges` computes display values)
- `src/app/project/components/issues/issue-card/issue-card.component.html`
- New: `src/app/project/components/issues/issue-card/issue-card.component.spec.ts`

**Key Discoveries**
- The card gets `@Input() issue` and recomputes in `ngOnChanges`; compute the overdue flag there. The card needs the red colour from the project's tailwind palette (`tailwind.config.js`) or an existing red class.

## Task 3: Show and edit the due date in the issue detail view

Depends on: Task 1

**Instructions**
- Add a due-date section to the right column of the issue detail view, after priority and before the created/updated block, as a new small component `issue-due-date` taking `@Input() issue`, in the style of `issue-priority` (uppercase label "Due date").
- It uses the ng-zorro-antd date picker (`NzDatePickerModule`/standalone component). It shows the current due date, lets the user set and change it, and clear it (the picker's clear control).
- Changes persist through `ProjectService.updateIssue` with `{...issue, dueDate}`; clearing removes the due date (undefined or empty, treated as no due date). Use the Task 1 string/Date helpers.
- An overdue issue shows its date in red in the detail view as well (optional polish, same rule).

**Acceptance**
- T3-AC-01: Given an issue with a due date, the detail view shows that date.
- T3-AC-02: When the user picks a date, the issue is updated with that day as its due date.
- T3-AC-03: When the user clears the date, the issue has no due date afterwards.
- T3-AC-04: Given an issue without a due date, the detail view shows an empty picker and no date.

**Quick functional check** — Run `npm test`; a component test for the new component picks and clears a date and asserts the `updateIssue` call.

**Key Locations**
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (around `<issue-priority>`) and `.ts` (imports)
- `src/app/project/components/issues/issue-priority/issue-priority.component.ts`: pattern to follow
- `src/app/project/state/project/project.service.ts`: `ProjectService.updateIssue`
- New: `src/app/project/components/issues/issue-due-date/issue-due-date.component.{ts,html,scss,spec.ts}`

**Key Discoveries**
- Components are standalone with an `imports` array; the existing spec `issue-detail.component.spec.ts` shows how the detail view is tested and may need the new component's providers.
- `updateIssue` stamps `updatedAt` itself.

## Task 4: Add an optional due date field to the new-issue dialog

Depends on: Task 1

**Instructions**
- Add an optional "Due date" field with the ng-zorro-antd date picker to the add-issue dialog form, e.g. after the priority select. Add a `dueDate` control to the form (default empty).
- On submit, the created issue carries `dueDate` as `yyyy-MM-dd` when a date is chosen, and no due date when left empty. Use the Task 1 helpers.
- The field is not required; the form validity is unchanged.

**Acceptance**
- T4-AC-01: Given a date picked in the dialog, the created issue has that day as due date.
- T4-AC-02: Given no date picked, the created issue has no due date and the form is still valid with only a title.

**Quick functional check** — Run `npm test`; the extended add-issue-modal spec submits with and without a date.

**Key Locations**
- `src/app/project/components/add-issue-modal/add-issue-modal.component.ts`: `initForm`, `submitForm`, `imports`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.html`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.spec.ts`

**Key Discoveries**
- `submitForm` spreads `issueForm.getRawValue()` into the issue, so the control value must already be the `yyyy-MM-dd` string (or be converted before the spread).

## Task 5: Add the "Overdue" board filter

Depends on: Task 1

**Instructions**
- Add a boolean `overdue` to the filter state (initial false), with a query selector, a toggle in `FilterService`, and inclusion in `FilterQuery.any$` so "Clear all" appears; `resetAll` resets it via the initial state.
- In `BoardFilterComponent` add a button "Overdue" placed next to "Only My Issues" and "Ignore Resolved", with active state bound to the filter, toggling on click.
- In the board's `filterIssues`, when the filter is active only overdue issues (shared rule from Task 1) remain; it is combined by AND with the other filters.

**Acceptance**
- T5-AC-01: While "Overdue" is active, the board shows only overdue issues.
- T5-AC-02: While "Overdue" is active together with another filter (e.g. Ignore Resolved, search term, users, Only My Issues), only issues matching all of them are shown.
- T5-AC-03: With "Overdue" inactive the board filtering is unchanged.
- T5-AC-04: "Clear all" resets "Overdue" to inactive, and "Clear all" is shown while only "Overdue" is active.

**Quick functional check** — Run `npm test`; unit tests for `filterIssues` and the filter service/query cover the cases above.

**Key Locations**
- `src/app/project/state/filter/filter.store.ts`: `FilterState`, `createInitialFilterState`
- `src/app/project/state/filter/filter.query.ts`: `FilterQuery.any$`
- `src/app/project/state/filter/filter.service.ts`: `FilterService`
- `src/app/project/components/board/board-filter/board-filter.component.{ts,html}`
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts`: `BoardDndListComponent.filterIssues`
- New: spec for the filter logic next to the touched file

**Key Discoveries**
- `filterIssues` currently destructures `{ onlyMyIssue, ignoreResolved, searchTerm, userIds }` and ANDs four conditions.
- `resetAll` in the filter component also clears the search control; the store reset spreads `createInitialFilterState()`.

## Cross-Cutting Acceptance

- **XC-01** — An issue shown as overdue on its card is exactly an issue that the "Overdue" filter keeps: both use one overdue rule (due date before today, status not Done). **Touches:** T1, T2, T5.
- **XC-02** — A due date set in the new-issue dialog or the detail view appears on the board card of that issue, and clearing it in the detail view removes it from the card. **Touches:** T2, T3, T4.
