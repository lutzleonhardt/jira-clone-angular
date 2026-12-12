---
stage: task
task: 5
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48670016513
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 5: Add the "Overdue" board filter

### Briefing
The filter state gets a boolean `overdue`. `FilterService.toggleOverdue` flips it, `FilterQuery.any$` counts it (so "Clear all" shows), and `resetAll` clears it through the initial state. `BoardFilterComponent` shows an "Overdue" button; `filterIssues` ANDs `IssueUtil.isOverdue(issue)` when the filter is active.

```ts
const isOverdueMatch = overdue ? IssueUtil.isOverdue(issue) : true;
return isMatchTerm && isIncludeUsers && isMyIssue && isIgnoreResolved && isOverdueMatch;
```

No runtime state beyond the store flag. Quick check: `npm test`; specs cover `filterIssues`, the service and the query.

Files planned: 8

### Own decisions
- D1: Key Locations match the code; specs added: `board-dnd-list.component.spec.ts`, `filter.service.spec.ts`.
- D2: Specs construct the component/store directly with `new`, without TestBed.

### Result
The board has an "Overdue" toggle button after "Ignore Resolved". While active only overdue issues remain, ANDed with the other filters; "Clear all" appears for it and resets it. As briefed. Files touched: 8, briefed: 8.
Quick functional check: `npm test`, ran, specs pass. Not checked in a browser.

### Files Modified
- `src/app/project/state/filter/filter.store.ts` (modified) — `overdue` in state and initial state
- `src/app/project/state/filter/filter.query.ts` (modified) — `any$` includes overdue, `overdue$`
- `src/app/project/state/filter/filter.service.ts` (modified) — `toggleOverdue`
- `src/app/project/components/board/board-filter/board-filter.component.ts` (modified) — `overdueChanged`
- `src/app/project/components/board/board-filter/board-filter.component.html` (modified) — "Overdue" button
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` (modified) — overdue condition in `filterIssues`
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts` (new) — filter logic spec
- `src/app/project/state/filter/filter.service.spec.ts` (new) — toggle, reset, `any$` spec

### Test Evidence
- Gate (lint, tests, build): `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- `casefile check`: no checks

### Acceptance Coverage
- T5-AC-01: passed — board-dnd-list.component.spec.ts
- T5-AC-02: passed — board-dnd-list.component.spec.ts (combined with ignoreResolved, search, users, only my issues)
- T5-AC-03: passed — board-dnd-list.component.spec.ts (inactive unchanged)
- T5-AC-04: passed — filter.service.spec.ts (resetAll, any$)

### Context for Next Task
`FilterState.overdue`, `FilterService.toggleOverdue()`, `FilterQuery.overdue$`. This is the last task of the plan.
