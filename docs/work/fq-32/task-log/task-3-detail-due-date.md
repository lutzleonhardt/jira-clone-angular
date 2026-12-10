---
stage: task
task: 3
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48667370976
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 3: Show and edit the due date in the issue detail view

### Briefing
The detail view gets a "Due date" section with a new component `issue-due-date` that wraps the ng-zorro date picker. Picking or clearing a date calls `ProjectService.updateIssue`.

```ts
// IssueDueDateComponent
ngOnChanges() { this.value = this.issue?.dueDate ? DateUtil.parseDay(this.issue.dueDate) : null; }
onChange(date: Date | null) {
  this.value = date;
  this._projectService.updateIssue({ ...this.issue, dueDate: date ? DateUtil.formatDay(date) : undefined });
}
```
```html
<issue-due-date [issue]="issue"></issue-due-date> <!-- after issue-priority -->
```

No runtime state beyond the picker value. Quick check: `npm test`; the new component spec picks and clears a date.

Files planned: 6

### Own decisions
- D1: Key Locations match the code. The spec instantiates the component directly (as the card spec does) and calls `onChange`; the picker template is covered by the production build.
- D2: Red state for overdue dates in the detail view is included via `IssueUtil.isOverdue` on the picker input class.

### Result
`IssueDueDateComponent` wraps `nz-date-picker`, shows the due date (empty without one), and on change calls `updateIssue` with the `yyyy-MM-dd` day or `undefined` when cleared; overdue dates get red text. Wired into the detail view after `issue-priority`. As briefed. Files touched: 6, briefed: 6.
Quick functional check: `npm test`, ran, spec passes. Not checked in a browser.

### Files Modified
- `src/app/project/components/issues/issue-due-date/issue-due-date.component.ts` (new) — component
- `src/app/project/components/issues/issue-due-date/issue-due-date.component.html` (new) — label and picker
- `src/app/project/components/issues/issue-due-date/issue-due-date.component.scss` (new) — red overdue input
- `src/app/project/components/issues/issue-due-date/issue-due-date.component.spec.ts` (new) — tests
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — import component
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (modified) — place component

### Test Evidence
- Gate (lint, tests, build): `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- `casefile check`: no checks

### Acceptance Coverage
- T3-AC-01: passed — spec "shows the due date of an issue"
- T3-AC-02: passed — spec "updates the issue with the picked day"
- T3-AC-03: passed — spec "clears the due date"
- T3-AC-04: passed — spec "shows an empty picker without a due date"

### Context for Next Task
Task 4 can reuse `DateUtil.parseDay/formatDay` and `nz-date-picker` with `FormsModule` as in `IssueDueDateComponent`.
