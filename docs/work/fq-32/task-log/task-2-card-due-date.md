---
stage: task
task: 2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48665976364
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2: Show the due date on the board card

### Briefing
The issue card shows the due date of its issue in the bottom row next to the issue key; overdue issues show it in red, issues without due date show nothing.

```ts
// IssueCardComponent.ngOnChanges
this.dueDateLabel = this.issue.dueDate ? dateFns.format(DateUtil.parseDay(this.issue.dueDate), 'MMM d, yyyy') : '';
this.isOverdue = IssueUtil.isOverdue(this.issue); // rule from Task 1
```
```html
@if (dueDateLabel) { <span class="ml-3" [class.text-red-600]="isOverdue">{{ dueDateLabel }}</span> }
```

No runtime state. Quick check: `npm test`; the new card spec passes.

Files planned: 3

### Own decisions
- D1: Key Locations match the code. Red uses the tailwind palette class `text-red-600`; the label is formatted `MMM d, yyyy`.
- D2: The spec instantiates the component directly (as other specs of the repo do) and checks the computed `dueDateLabel`/`isOverdue`; the template binding is covered by the production build only.

### Result
The card computes `dueDateLabel` (`MMM d, yyyy`, empty without due date) and `isOverdue` in `ngOnChanges`; the template renders the span only when a label exists, `text-red-600` when overdue, else `text-textMedium`. As briefed. Files touched: 3, briefed: 3.
Quick functional check: `npm test`, ran, card spec passes. Not checked in a browser.

### Files Modified
- `src/app/project/components/issues/issue-card/issue-card.component.ts` (modified) — label and overdue flag
- `src/app/project/components/issues/issue-card/issue-card.component.html` (modified) — due date span
- `src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (new) — tests

### Test Evidence
- Gate (lint, tests, build): `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- `casefile check`: no checks

### Acceptance Coverage
- T2-AC-01: passed — spec "shows the due date of an issue"
- T2-AC-02: partial — spec checks empty label; template `@if` hides the element, not rendered in a test
- T2-AC-03: partial — spec checks `isOverdue`; the red class binding is not rendered in a test

### Context for Next Task
Card exposes `dueDateLabel` and `isOverdue`; Task 5 filter should use `IssueUtil.isOverdue(issue)`.
