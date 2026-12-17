# Plan: Time tracking for issues

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/55

Scope: `JIssue` (`src/app/interface/issue.ts`) already has the numeric fields `estimate`, `timeSpent`, `timeRemaining` (hours); all three are empty in the data today, so "empty" (undefined, null or no value) must be handled everywhere. The plan adds the display and editing of them in the issue detail view and the estimate on the board card. Not part of it: the dialog for a new issue, sums per column.

Facts shared by all tasks:
- Hours are whole numbers that are not negative, or nothing (empty).
- Issues are saved with `ProjectService.updateIssue({ ...issue, field })` (`src/app/project/state/project/project.service.ts`).
- Components are standalone; the detail view lists its child components in `imports` of `IssueDetailComponent`. Tests are Vitest unit tests next to the code (`vitest run`).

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

- **PD-01** — 2026-12-16 — The field "Original estimate (hours)" behaves as the fields of the time tracking dialog on an invalid value: the value stays in the field, the field is marked invalid with the same hint text, and nothing is saved until the value is a whole number that is not negative, or empty. Tasks: 6. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787137663
- **PD-02** — 2026-12-16 — The field "Original estimate (hours)" saves on blur only when the parsed value differs from the issue's stored estimate (an empty field and no stored estimate count as equal), so an unchanged value does not touch `updatedAt`. Tasks: 7. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/57#issuecomment-7788976222
- **PD-03** — 2026-12-16 — An estimate of 0 counts as no estimate in the "Time tracking" section as well: the right text is empty when there is no remaining time, as on the board card. A remaining time still wins over it. Tasks: 8. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/57#pullrequestreview-6382149769
- **PD-04** — 2026-12-16 — The Cancel button of the time tracking dialog gets the class `btn-empty` without quotes, as the Done button passes its class. Tasks: 9. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4954719503
- **PD-05** — 2026-12-17 — The board card also shows the time remaining, after the estimate and in the same style, as "<n>h remaining"; it shows it whenever the issue has a remaining time, a remaining time of 0 included, and nothing without one. Tasks: 10. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4960366580
- **PD-06** — 2026-12-17 — The "Time tracking" section of the detail view is a real `<button type="button">` instead of a `div` with `role="button"`, so that it opens the dialog on Enter and on Space; its look stays the same. Tasks: 11. From: https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4970466328


## Open questions

none

## Task 1: Add the time tracking calculation function

**Instructions**

Add one pure function that turns the three values of an issue into what the "Time tracking" section shows: the fill of the bar (a percentage from 0 to 100) and the left and right text. Inputs: `estimate`, `timeSpent`, `timeRemaining`, each possibly empty (undefined, null; treat 0 for time spent as "no time spent"). Rules:

- Fill: with a time remaining, `timeSpent / (timeSpent + timeRemaining)`. Without a remaining time, `timeSpent / estimate`, at most completely (cap at 100%). Without remaining time and without estimate: 0%. Guard against a division by zero (sum 0, estimate 0): fill 0.
- Left text: `"<n>h logged"` when time was spent, else `"No time logged"`.
- Right text: with a remaining time `"<n>h remaining"`; else with an estimate `"<n>h estimated"`; else an empty string.
- "Without a remaining time" means the value is empty.

**Acceptance**

- T1-AC-01 — Given time spent and time remaining, the fill is spent / (spent + remaining) and the right text reads "(n)h remaining".
- T1-AC-02 — Given time spent, no remaining time and an estimate, the fill is spent / estimate, never above 100%, and the right text reads "(n)h estimated".
- T1-AC-03 — Given no remaining time and no estimate, the right text is empty and the fill is 0 or spent-based without error.
- T1-AC-04 — Given no time spent, the left text is "No time logged"; otherwise "(n)h logged".
- T1-AC-05 — No input combination (empty values, zeros) yields NaN or Infinity.

**Quick functional check** — Run the new unit tests with `npx vitest run` on the new spec file; all pass.

**Key Locations**

- New: `src/app/interface/time-tracking.ts` (free path; `src/app/interface/` holds model code and `comment.spec.ts` as spec example)
- New: `src/app/interface/time-tracking.spec.ts`

**Key Discoveries**

- The bar and the two texts of the section must come from this one function, covered by unit tests (spec).

## Task 2: Add the "Original estimate (hours)" field to the detail view

**Instructions**

Add a component for the field "Original estimate (hours)" and place it in `issue-detail.component.html` in the right column, below `<issue-priority>` (the "Time tracking" section arrives in a later task and will follow directly below this field). The field is a numeric input with a label "Original estimate (hours)". It accepts a whole number that is not negative, or nothing. When it loses the focus (blur) it saves the issue through `ProjectService.updateIssue` with the new `estimate`; empty input saves an empty estimate. An invalid value (negative, fractional, not a number) is not saved and the field shows its invalid state (reset to the issue's value or an error mark; record the choice in the task log). Follow the pattern of `IssueTitleComponent` (a form control rebuilt in `ngOnChanges` when the issue changes, `onBlur` saving the issue) and its spec.

**Acceptance**

- T2-AC-01 — Given an issue with an estimate, the field shows that value; given none, the field is empty.
- T2-AC-02 — When the field loses the focus with a valid whole number ≥ 0, the issue is saved with that estimate.
- T2-AC-03 — When the field loses the focus while empty, the issue is saved with an empty estimate.
- T2-AC-04 — A negative, fractional or non-numeric value is not saved.

**Quick functional check** — Run the spec of the new component with `npx vitest run <spec path>`; all pass.

**Key Locations**

- New: `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (+ `.html`, `.scss`, `.spec.ts`)
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` and `.ts` (`imports` array)
- `src/app/project/components/issues/index.ts` (`IssueUtilComponents` list)
- Pattern: `src/app/project/components/issues/issue-title/issue-title.component.ts`
- `src/app/project/state/project/project.service.ts` (`ProjectService.updateIssue`)

**Key Discoveries**

- `updateIssue` sets `updatedAt` itself; pass a spread copy of the issue.

## Task 3: Show the "Time tracking" section in the detail view

Depends on: Task 1

**Instructions**

Add a component "Time tracking" and place it in `issue-detail.component.html` in the right column, below `<issue-priority>` and below the estimate field (the estimate field sits above it). It shows a heading "Time tracking", a bar, and below the bar the left text on the left and the right text on the right. The bar's fill width and both texts come from the function of Task 1 (`src/app/interface/time-tracking.ts`), called with the issue's `estimate`, `timeSpent`, `timeRemaining`. The section is clickable (cursor pointer, a click output that the next task connects to the dialog); in this task the click may do nothing yet. Update the view when the issue changes.

**Acceptance**

- T3-AC-01 — For an issue with spent and remaining time the section shows the bar filled to spent / (spent + remaining), "(n)h logged" left and "(n)h remaining" right.
- T3-AC-02 — For an issue with spent time and only an estimate the right side reads "(n)h estimated".
- T3-AC-03 — For an issue without time spent the left side reads "No time logged".
- T3-AC-04 — For an issue without remaining time and estimate the right side is empty.

**Quick functional check** — Run the spec of the new component with `npx vitest run <spec path>`; the rendered texts and bar width match the cases above.

**Key Locations**

- New: `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.ts` (+ `.html`, `.scss`, `.spec.ts`)
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` and `.ts` (`imports`)
- `src/app/project/components/issues/index.ts`
- `src/app/interface/time-tracking.ts` (from Task 1)

**Key Discoveries**

- Do not duplicate the fill and text rules in the component; call the function.
- Tailwind classes are used for styling in templates (see `issue-detail.component.html`).

## Task 4: Edit time spent and time remaining in a dialog

Depends on: Task 3

**Instructions**

A click on the "Time tracking" section opens a dialog (ng-zorro `NzModalService`, as `IssueDetailComponent.openDeleteIssueModal` does with `IssueDeleteModalComponent`) with the fields "Time spent (hours)" and "Time remaining (hours)", prefilled with the issue's values. Each takes a whole number that is not negative, or nothing. The button "Done" validates both fields, saves both to the issue with `ProjectService.updateIssue`, and closes the dialog; the section shows the new values afterwards. With an invalid value "Done" saves nothing and the dialog stays open with the invalid field marked. Give the dialog a way to close without saving (a Cancel button as in the delete dialog).

**Acceptance**

- T4-AC-01 — When the section is clicked, a dialog with the two fields opens, prefilled from the issue (empty where the issue has none).
- T4-AC-02 — "Done" with valid values saves time spent and time remaining to the issue and closes the dialog.
- T4-AC-03 — "Done" with both fields empty saves both as empty.
- T4-AC-04 — A negative, fractional or non-numeric value in either field blocks the save.
- T4-AC-05 — After saving, the section shows the new texts and bar fill.

**Quick functional check** — Run the specs of the dialog component with `npx vitest run <spec path>`; all pass.

**Key Locations**

- New: `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.ts` (+ `.html`, `.scss`, `.spec.ts`)
- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.ts` and `.html` (open the dialog)
- `src/app/project/components/issues/issue-delete-modal/issue-delete-modal.component.ts` (pattern: `NZ_MODAL_DATA`, `NzModalRef`)
- `src/app/project/components/issues/index.ts`
- `src/app/project/state/project/project.service.ts`

**Key Discoveries**

- The section's change flows through the store: the detail view's `issue` input updates after `updateIssue`.

## Task 5: Show the estimate on the board card

**Instructions**

In `issue-card.component.html` show the estimate as `"<n>h"` next to the issue key (the span with `{{issue.type}}-{{issue.id}}`) when the issue has an estimate. Without an estimate nothing is shown. An estimate of 0 counts as no estimate unless the implementer decides otherwise and records it. Keep the card layout intact.

**Acceptance**

- T5-AC-01 — A card of an issue with estimate 5 shows "5h" next to the issue key.
- T5-AC-02 — A card of an issue without estimate shows no hours text.

**Quick functional check** — Run a unit test of the card (new spec file) with `npx vitest run <spec path>`; both cases pass.

**Key Locations**

- `src/app/project/components/issues/issue-card/issue-card.component.html` and `.ts`
- New: `src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (free path)

**Key Discoveries**

- The card is used by the board lists (`board-dnd-list`); no change there.

## Task 6: Mark an invalid estimate in the estimate field

**Instructions**

The field "Original estimate (hours)" (`IssueEstimateComponent`) today puts the issue's old value back into the field when it loses the focus with an invalid value (negative, fractional, not a number), without any sign. Change it to behave as the fields of the "Time tracking" dialog do:

- On blur with an invalid value the entered value stays in the field, the field gets the `invalid` class, and the hint "Enter a whole number that is not negative, or nothing." shows below it (the same class and text as in the dialog). Nothing is saved.
- While the value stays invalid, every further blur saves nothing and keeps the mark.
- On blur with a valid value (a whole number ≥ 0) or an empty field the mark and the hint disappear and the issue is saved as before (empty saves an empty estimate).
- When the issue input changes, the field is rebuilt from the issue and the mark is cleared.

Update the existing spec: the case that expected the old value back now expects the entered value to stay, the mark to show and no save; add cases for the mark going away after a valid value and after an empty value.

**Acceptance**

- T6-AC-01 — Given an invalid value, when the field loses the focus, the value stays in the field, the field is marked invalid with the hint, and the issue is not saved.
- T6-AC-02 — Given a marked field, when the value is corrected to a whole number ≥ 0 and the field loses the focus, the mark disappears and the issue is saved with that estimate.
- T6-AC-03 — Given a marked field, when it is emptied and loses the focus, the mark disappears and the issue is saved with an empty estimate.
- T6-AC-04 — A valid or empty value never shows the mark.

**Quick functional check** — Run the spec of the estimate component with `npx vitest run src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts`; all pass.

**Key Locations**

- `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (`onBlur`, `parseHours`) and `.html`, `.spec.ts`
- Pattern: `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html` and `.ts` (`invalid` class, hint text, `spentInvalid`)

**Key Discoveries**

- A number input reports non-numeric text as empty; the component already detects it through `input.validity.badInput` and treats it as invalid.
- The `invalid` class is the one the dialog fields use.

## Task 7: Save the estimate only when it changed

**Instructions**

In `IssueEstimateComponent.onBlur`, save through `ProjectService.updateIssue` only when the parsed value differs from the issue's stored estimate. Compare with the stored value treating undefined and null as the same "no estimate": an empty field on an issue without estimate saves nothing; a field emptied on an issue with an estimate saves an empty estimate; the same number as stored saves nothing. An invalid value keeps today's behavior (marked, not saved). Add spec cases for the unchanged number, the unchanged empty field, and the changed cases still saving.

**Acceptance**

- T7-AC-01 — Given an issue with estimate 5, when the field loses the focus still holding 5, the issue is not saved.
- T7-AC-02 — Given an issue without estimate, when the empty field loses the focus, the issue is not saved.
- T7-AC-03 — Given a changed valid value or a field emptied on an issue with an estimate, when the field loses the focus, the issue is saved with the new estimate or an empty one.

**Quick functional check** — Run `npx vitest run src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts`; all pass.

**Key Locations**

- `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (`onBlur`) and `.spec.ts`

**Key Discoveries**

- `updateIssue` sets `updatedAt` on every call, so a needless save changes the issue.

## Task 8: Treat an estimate of 0 as no estimate in the section

**Instructions**

Change `getTimeTracking` so that an estimate of 0 counts as no estimate: without a remaining time and with an estimate of 0 the right text is empty and the fill is 0. Estimates above 0 and a remaining time behave as before (a remaining time, also 0, still gives "(n)h remaining"). Extend `time-tracking.spec.ts` with the cases; leave the card as it is (it already shows nothing for 0).

**Acceptance**

- T8-AC-01 — Given no remaining time and an estimate of 0, the right text is empty and the fill is 0.
- T8-AC-02 — Given an estimate above 0 and no remaining time, the right text reads "(n)h estimated" as before.
- T8-AC-03 — Given a remaining time and an estimate of 0, the right text reads "(n)h remaining".

**Quick functional check** — Run `npx vitest run src/app/interface/time-tracking.spec.ts`; all pass.

**Key Locations**

- `src/app/interface/time-tracking.ts` (`getTimeTracking`) and `time-tracking.spec.ts`

**Key Discoveries**

- The bar and both texts must keep coming from this one function.

## Task 9: Fix the class of the Cancel button in the dialog

**Instructions**

In the template of the time tracking dialog the Cancel `j-button` passes `className="'btn-empty'"`, so the button gets the class `'btn-empty'` with quotes. Pass `className="btn-empty"`, as the Done button passes `btn-primary`. Add a spec case that the Cancel button carries the class `btn-empty`.

**Acceptance**

- T9-AC-01 — The Cancel button of the dialog has the class `btn-empty` and no class with quotes.

**Quick functional check** — Run `npx vitest run src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts`; all pass.

**Key Locations**

- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html` (line 36, Cancel button) and `.spec.ts`

## Task 10: Show the time remaining on the board card

**Instructions**

In `IssueCardComponent` (`issue-card.component.ts` and `.html`) show the time remaining of the issue next to the estimate, after it, in the same style (`ml-2 text-textMedium` span), as `"<n>h remaining"`. It is shown whenever `issue.timeRemaining` is a number, 0 included, and not shown when it is undefined or null. The estimate text stays as it is. Keep the card layout intact. Add spec cases to the existing card spec.

**Acceptance**

- T10-AC-01 — A card of an issue with time remaining 3 shows "3h remaining" after the issue key (and after the estimate, if any).
- T10-AC-02 — A card of an issue with time remaining 0 shows "0h remaining".
- T10-AC-03 — A card of an issue without time remaining shows no remaining text, and the estimate text is unchanged.

**Quick functional check** — Run `npx vitest run src/app/project/components/issues/issue-card/issue-card.component.spec.ts`; all pass.

**Visual check** — `/project/board`: a card of an issue with a time remaining shows "<n>h remaining" next to its issue key and estimate.

**Key Locations**

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (next to `estimateText`), `.html` (the span with `estimateText`) and `.spec.ts`

**Key Discoveries**

- `estimateText` returns an empty string for an estimate of 0; the remaining time must not follow that rule.

## Task 11: Make the "Time tracking" section a real button

**Instructions**

In the template of `IssueTimeTrackingComponent` the clickable section is a `div` with `role="button"`, `tabindex="0"` and `(keydown.enter)`, so it opens the dialog on Enter only. Replace that `div` with a `<button type="button">` that keeps the inner content (heading, bar, texts) and emits `clicked` on click; Enter and Space then work through the native button behavior, so drop `role`, `tabindex` and the `keydown.enter` handler. Keep the look unchanged: the button spans the full width, has no border, no background and no padding of its own, aligns its text left, keeps `mt-3` and the pointer cursor, and inherits the font. Inner content must stay valid inside a button (use `span` elements with block display instead of `div` where needed). Update the existing spec cases of the component to the new element and add one that a click on the button emits `clicked`.

**Acceptance**

- T11-AC-01 — The section is a native button of type "button" that emits `clicked` when clicked.
- T11-AC-02 — The section no longer has `role="button"` or a Enter-only key handler.
- T11-AC-03 — The bar fill, the left text and the right text are shown as before.

**Quick functional check** — Run `npx vitest run src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.spec.ts`; all pass.

**Visual check** — `/project/board`, open an issue: the "Time tracking" section looks as before and a Tab to it followed by Space opens the dialog.

**Key Locations**

- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.html` (line 1, the `div` with `role="button"`), `.scss` (`:host`) and `.spec.ts`

## Cross-Cutting Acceptance

- **XC-01** — An estimate saved in the detail view appears as "(n)h" on the board card and drives the right text "(n)h estimated" of the section when no remaining time is set. **Touches:** T2, T3, T5.
- **XC-02** — Time spent and remaining saved through the dialog are reflected in the section without reloading and use the same function for bar and texts. **Touches:** T1, T3, T4.

## Comments read

- https://github.com/lutzleonhardt/jira-clone-angular/issues/55#issuecomment-7787137663 — 2026-12-16 — PD-01, Task 6
- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#issuecomment-7788976222 — 2026-12-16 — PD-02, Task 7
- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#pullrequestreview-6382149769 — 2026-12-16 — PD-03, Task 8
- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4954719503 — 2026-12-16 — PD-04, Task 9
- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4960366580 — 2026-12-17 — PD-05, Task 10
- https://github.com/lutzleonhardt/jira-clone-angular/pull/57#discussion_r4970466328 — 2026-12-17 — PD-06, Task 11
