# Plan: Labels for issues

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/30

Scope: issues get labels (zero or more) so the board can be read and filtered by topic. A label is a short text; the project defines the list of selectable labels, each with a color. Seed data has five labels; several issues carry one or two. Cards show labels as colored chips under the title; the detail view shows, adds and removes labels (visible on the board at once); the new-issue dialog lets the user choose labels; the board filter has a label choice (an issue matches only if it carries all chosen labels; combined with the existing filters by AND). No new dependency. Existing behavior of board, detail view and filters stays as it is.

Gate (all must stay green): `npm run lint`, `npm test`, `npx --no-install ng build --configuration production`.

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

## Task 1: Add the label model and seed labels to the project state

**Instructions**

Introduce labels as project data. Add an interface `JLabel { id: string; name: string; color: string }` (color is a CSS color string such as `#0052CC`). Add `labels: JLabel[]` to `JProject` and `labelIds?: string[]` to `JIssue` (optional so that issues without the field, e.g. older data, mean "no labels"; consumers treat a missing value as `[]`). The project store's initial state gets `labels: []`. `ProjectQuery` exposes `labels$` (selects `labels`). Seed data in `src/assets/data/project.json` gets a top-level `labels` array with exactly five labels (distinct ids, short names, distinct colors) and `labelIds` on several (not all) issues, each carrying one or two of the five labels; at least one label is used by two or more issues and at least one issue has no labelIds. Add a small helper in `IssueUtil` that resolves an issue's labels from the label list (`labelIds` → `JLabel[]`, ignoring unknown ids, missing `labelIds` → `[]`); later tasks use it.

**Acceptance**

- T1-AC-01 — Given the seed data is loaded, the project state holds exactly five labels, each with id, name and color.
- T1-AC-02 — Given the seed data is loaded, several issues carry one or two labels, and not every issue carries a label.
- T1-AC-03 — Given an issue with labelIds `['a','x']` and a label list that contains `a` but not `x`, the resolver returns only label `a`; an issue without labelIds yields an empty list.
- T1-AC-04 — `ProjectQuery.labels$` emits the labels of the project.

**Quick functional check**

Run the unit tests for the project service/query and the helper; the board still loads with the new seed data.

**Key Locations**

- New: `src/app/interface/label.ts` (`JLabel`)
- `src/app/interface/issue.ts` (`JIssue`)
- `src/app/interface/project.ts` (`JProject`)
- `src/app/project/state/project/project.store.ts` (`createInitialState`)
- `src/app/project/state/project/project.query.ts` (`ProjectQuery`)
- `src/app/project/utils/issue.ts` (`IssueUtil`)
- `src/assets/data/project.json`
- `src/app/project/state/project/project.service.spec.ts` (existing spec; extend it or add tests next to the helper)

**Key Discoveries**

- The project (including its issues and users) is loaded from `project.json` by `ProjectService.getProject()` and merged into the Akita `ProjectStore`; `ProjectState` is `JProject`.
- `ProjectService.updateIssue(issue)` upserts an issue by id, so label changes on an issue need no new service method.
- No new dependency may be added.

## Task 2: Show labels as colored chips on the board card

**Instructions**

Depends on Task 1. In the issue card, render the issue's labels as colored chips under the title (between the title and the assignee/type row). Each chip shows the label name with the label's color (as background or accent, with readable text). An issue without labels renders no chip container (card looks as before). The card must resolve labels from the project's current label list (`ProjectQuery.labels$`/`IssueUtil` helper from Task 1) and update when the issue's `labelIds` change. Do not change other card content or click behavior. Keep the chip markup in a small reusable standalone component `label-chip` (input: a `JLabel`) so the detail view and filter can reuse it.

**Acceptance**

- T2-AC-01 — Given an issue with two labels, its card shows two chips under the title, each with the label's name and color.
- T2-AC-02 — Given an issue without labels, its card shows no chip.
- T2-AC-03 — Given an issue's labels change in the store, its card shows the new chips without a reload.
- T2-AC-04 — Existing card content (title, assignees, type, priority) and opening the detail on click are unchanged.

**Quick functional check**

Run `npm start` and open the board: seeded issues with labels show colored chips under their titles.

**Key Locations**

- `src/app/project/components/issues/issue-card/issue-card.component.html`, `.ts`, `.scss` (`IssueCardComponent`)
- New: `src/app/project/components/label-chip/label-chip.component.ts` (with `.html`/`.scss` if used)
- New: `src/app/project/components/issues/issue-card/issue-card.component.spec.ts`

**Key Discoveries**

- Components are standalone with `imports`; the card already imports `AvatarComponent`, `NzTooltipDirective`, `SvgIconComponent`.
- `IssueCardComponent` has `ngOnInit`/`ngOnChanges` and takes `@Input() issue`; it already injects `ProjectQuery`.
- Styling uses Tailwind utility classes plus component scss.

## Task 3: Add and remove labels in the issue detail view

**Instructions**

Depends on Task 1. Add an `issue-labels` component to the detail view's right-hand column (after priority, before the created/updated block). It shows the issue's labels as chips (reuse `label-chip` if Task 2 has landed; otherwise render the chip markup directly and say so in the task log) and offers a way to add any not-yet-assigned project label and to remove an assigned one (follow the pattern of the existing `issue-assignees` component: dropdown menu with the available items, and a remove control per chip). Changes call `ProjectService.updateIssue({...issue, labelIds})`, so the board shows them at once. Register the component in `IssueUtilComponents` and import it in the detail component. Existing detail behavior is unchanged. A missing `labelIds` is treated as `[]`.

**Acceptance**

- T3-AC-01 — Given an issue with labels, the detail view lists exactly those labels.
- T3-AC-02 — When the user adds a label that the issue does not carry, the issue carries it afterwards and the label is no longer offered for adding.
- T3-AC-03 — When the user removes a label, the issue no longer carries it and the other labels stay.
- T3-AC-04 — After an add or remove in the detail view, the card of that issue on the board shows the change without reload.
- T3-AC-05 — Given an issue without labelIds, the detail view shows no labels and adding one works.

**Quick functional check**

Run `npm start`, open an issue, add and remove a label; the card behind the modal changes.

**Key Locations**

- New: `src/app/project/components/issues/issue-labels/issue-labels.component.ts` (+ `.html`, `.scss`, `.spec.ts`)
- `src/app/project/components/issues/index.ts` (`IssueUtilComponents`)
- `src/app/project/components/issues/issue-detail/issue-detail.component.html`, `issue-detail.component.ts` (`IssueDetailComponent`)
- `src/app/project/components/issues/issue-assignees/issue-assignees.component.ts` (pattern: `addUserToIssue`, `removeUser`)
- `src/app/project/state/project/project.service.ts` (`ProjectService.updateIssue`)

**Key Discoveries**

- The detail view is used both in a modal and on the full issue page (`full-issue-detail`), both via `IssueDetailComponent`.
- `issue-detail.component.spec.ts` exists; keep it green.
- The ng-zorro dropdown/menu imports used by `issue-assignees` are already available.

## Task 4: Choose labels in the new-issue dialog

**Instructions**

Depends on Task 1. In the add-issue modal add a labels field (multi-select of the project's labels, following `issue-assignees-select`) bound to a new form control `labelIds` with default `[]`. The created issue carries the chosen ids in `labelIds`. Create the select as a standalone component `issue-labels-select` next to the other selects. Choosing none creates an issue without labels, as before. Other fields and validation are unchanged.

**Acceptance**

- T4-AC-01 — Given the dialog is open, the user can choose zero or more of the project's labels.
- T4-AC-02 — When the form is submitted with two labels chosen, the created issue carries exactly those two labels.
- T4-AC-03 — When the form is submitted with no label chosen, the created issue has no labels.
- T4-AC-04 — Existing fields (type, priority, title, description, reporter, assignees) and the title validation behave as before.

**Quick functional check**

Run `npm start`, create an issue with a label chosen; its card on the board shows the chip.

**Key Locations**

- `src/app/project/components/add-issue-modal/add-issue-modal.component.ts` (`initForm`, `submitForm`), `.html`, `.spec.ts`
- New: `src/app/project/components/add-issue-modal/issue-labels-select/issue-labels-select.component.ts` (+ `.html`, `.scss`)
- `src/app/project/components/add-issue-modal/issue-assignees-select/issue-assignees-select.component.ts` (pattern)

**Key Discoveries**

- `submitForm` spreads `issueForm.getRawValue()` into the new `JIssue`, so a `labelIds` control flows through automatically.
- The users list for the assignee select is passed in as an input from `ProjectQuery`; do the same with `labels$`.
- `add-issue-modal.component.spec.ts` exists; keep it green.

## Task 5: Filter the board by labels

**Instructions**

Depends on Task 1. Extend the filter state with `labelIds: string[]` (initial `[]`, included in `createInitialFilterState`, so `resetAll` clears it). Add `FilterService.toggleLabelId(labelId)` (same pattern as `toggleUserId`) and `FilterQuery.labelIds$`; `any$` becomes true also when labels are chosen so "Clear all" shows. In `BoardFilterComponent` add a label choice (clickable chips of the project's labels in the filter bar, active ones highlighted; reuse `label-chip` if Task 2 has landed) and keep its selection in sync with the filter state. In `BoardDndListComponent.filterIssues` add the rule: with no labels chosen every issue passes; with labels chosen only issues carrying all chosen labels pass (a missing `labelIds` counts as none). The rule combines with the existing search, user, only-my-issues and ignore-resolved rules by AND. Existing filter behavior stays unchanged.

**Acceptance**

- T5-AC-01 — Given no label is chosen, the board shows the same issues as before this change.
- T5-AC-02 — Given labels A and B are chosen, the board shows exactly the issues carrying both A and B, and hides the others (including issues carrying only one of them and issues without labels).
- T5-AC-03 — Given a label is chosen and another filter (search term, user, only my issues, ignore resolved) is active, an issue shows only if it passes both.
- T5-AC-04 — When labels are chosen, "Clear all" appears; using it clears the label choice along with the other filters.
- T5-AC-05 — Toggling a chosen label off removes it from the choice.
- T5-AC-06 — Given one label is chosen, the board shows exactly the issues carrying that label.

**Quick functional check**

Run `npm start`, pick a label in the filter bar; only issues with that label stay on the board.

**Key Locations**

- `src/app/project/state/filter/filter.store.ts` (`FilterState`, `createInitialFilterState`)
- `src/app/project/state/filter/filter.service.ts` (`FilterService`)
- `src/app/project/state/filter/filter.query.ts` (`FilterQuery.any$`)
- `src/app/project/components/board/board-filter/board-filter.component.html`, `.ts` (`BoardFilterComponent`)
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` (`filterIssues`)
- New: `src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts`

**Key Discoveries**

- `BoardDndListComponent` subscribes to `combineLatest([issues$, filterQuery.all$])`, so a new filter field is picked up without further wiring.
- `any$` currently selects `searchTerm`, `userIds`, `onlyMyIssue`, `ignoreResolved` only.

## Cross-Cutting Acceptance

- **XC-01** — Given a label is added to an issue in the detail view while a label filter is active, the issue appears on or disappears from the board according to the filter at once. **Touches:** T3, T5.
- **XC-02** — An issue created with labels in the dialog shows its chips on the board and is found by the label filter. **Touches:** T2, T4, T5.
- **XC-03** — The gate (lint, tests, production build) passes after every task and existing board, detail and filter behavior is unchanged. **Touches:** T1, T2, T3, T4, T5.
