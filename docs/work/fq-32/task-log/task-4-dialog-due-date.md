---
stage: task
task: 4
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48668710371
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 4: Add an optional due date field to the new-issue dialog

### Briefing
The add-issue dialog gets an optional "Due date" `nz-date-picker` bound to a new `dueDate` form control (default `null`). On submit, a picked `Date` becomes `yyyy-MM-dd` via `DateUtil.formatDay`; without a date the key is left out of the issue.

```ts
const { dueDate, ...values } = this.issueForm.getRawValue();
const issue: JIssue = { ...values, ...(dueDate ? { dueDate: DateUtil.formatDay(dueDate) } : {}), ... };
```

No runtime state beyond the control value. Quick check: `npm test`; the spec submits with and without a date.

Files planned: 3

### Own decisions
- D1: Key Locations match the code.
- D2: The `dueDate` key is omitted from the issue when no date is picked, instead of being set to `undefined`.

### Result
The dialog has an optional date picker after the priority select. The created issue carries the picked day as `yyyy-MM-dd`, or no due date; the form validity is unchanged. As briefed. Files touched: 3, briefed: 3.
Quick functional check: `npm test`, ran, specs pass. Not checked in a browser.

### Files Modified
- `src/app/project/components/add-issue-modal/add-issue-modal.component.ts` (modified) — control, import, conversion on submit
- `src/app/project/components/add-issue-modal/add-issue-modal.component.html` (modified) — date picker field
- `src/app/project/components/add-issue-modal/add-issue-modal.component.spec.ts` (modified) — submit with and without date

### Test Evidence
- Gate (lint, tests, build): `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- `casefile check`: not run separately; no checks

### Acceptance Coverage
- T4-AC-01: passed — spec "should create the issue with the picked day as due date"
- T4-AC-02: passed — spec "should create the issue without due date when none is picked"; the control has no validator, so title-only validity is unchanged

### Context for Next Task
Task 5 is independent of the dialog. `DateUtil.formatDay` is used here to convert the picker `Date`.
