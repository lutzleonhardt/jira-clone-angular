---
stage: task
task: 6
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49916800842
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 6: Mark an invalid estimate in the estimate field

### Briefing

On blur with an invalid value the estimate field keeps the entered value, gets the `invalid` class and shows the hint of the dialog; nothing is saved. A valid or empty value clears the mark and saves; a new issue input rebuilds the field and clears the mark.

The change passes through `IssueEstimateComponent` and its template: none of the three cases holds.

```ts
// before: onBlur resets the control to the issue's value
// after:
this.invalid = estimate === undefined;
if (this.invalid) return;
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` passes (run by the gate).

Files planned: 5

### Own decisions

- D1: Key Locations name `.ts`, `.html`, `.spec.ts`; the change also touches `issue-estimate.component.scss`, because the `.invalid` border style of the dialog lives in the scss of the dialog component, not globally.
- D2: The flag is a public boolean `invalid` on the component (the dialog uses `spentInvalid`).

### Result

On an invalid value the field keeps the entered value, gets the `invalid` class and shows the dialog's hint; nothing is saved. A valid or empty value clears the mark and saves; a new issue input clears it.

```ts
this.invalid = estimate === undefined;
if (estimate === undefined) {
  return;
}
```

```html
[class.invalid]="invalid"
@if (invalid) { <div class="text-13 text-red-600">Enter a whole number that is not negative, or nothing.</div> }
```

Quick functional check: the spec command of the briefing; run by the gate. Files touched: 5, briefed: 5.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-estimate/issue-estimate.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-estimate/issue-estimate.component.html: not measured, file type not supported
src/app/project/components/issues/issue-estimate/issue-estimate.component.scss: not measured, file type not supported
src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (modified) — `invalid` flag, no reset of the value
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.html` (modified) — class and hint
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.scss` (modified) — `.invalid` border
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` (modified) — updated and new cases
- `docs/work/fq-55/task-log/task-6-estimate-invalid-mark.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T6-AC-01 — passed (spec: does not save, keeps it and marks the field)
- T6-AC-02 — passed (spec: clears the mark and saves after a valid value)
- T6-AC-03 — passed (spec: clears the mark and saves an empty estimate)
- T6-AC-04 — passed (spec: never marks a valid value)

### Context for Next Task

Last task of the plan.
