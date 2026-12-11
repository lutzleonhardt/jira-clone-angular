---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48764746743
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Share one issue search rule between board and search drawer

### Briefing

The board quick search will match title or description, using one helper that the search drawer uses too.

```ts
// issue.ts: the one place of the rule
static matchesTerm(issue: JIssue, term: string): boolean {
  return IssueUtil.searchString(issue.title, term) || IssueUtil.searchString(issue.description, term);
}
// board: searchTerm ? IssueUtil.matchesTerm(issue, searchTerm) : true
// drawer: issues.filter((issue) => IssueUtil.matchesTerm(issue, term))
```

No runtime state changes, so no diagram. Quick check: `npx vitest run src/app/project/utils/issue.spec.ts` expects description-only matches to be kept.

Files planned: 4

### Own decisions

D1. Plan said the filter test covers the board column filter → the test calls `BoardDndListComponent.prototype.filterIssues` with a stub `this`, so no TestBed is needed.

### Result

The rule "title or description matches" now lives in `IssueUtil.matchesTerm`; board and drawer both call it.

```ts
static matchesTerm(issue: JIssue, term: string): boolean {
  return IssueUtil.searchString(issue.title, term) || IssueUtil.searchString(issue.description, term);
}
```

As briefed; no deviations. Files touched: 4, briefed: 4. Quick check: `npx vitest run src/app/project/utils/issue.spec.ts` (run by the gate).

### Files Modified
- `src/app/project/utils/issue.ts` (modified) — new `matchesTerm` helper
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` (modified) — uses helper
- `src/app/project/components/search/search-drawer/search-drawer.component.ts` (modified) — uses helper
- `src/app/project/utils/issue.spec.ts` (new) — tests for helper and board filter

### Test Evidence
Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`. No probes left.

### Acceptance Coverage
- T1-AC-01 passed — issue.spec.ts, description-only match kept
- T1-AC-02 passed — issue.spec.ts, title match / no match
- T1-AC-03 passed — issue.spec.ts, no description
- T1-AC-04 passed — drawer uses same helper; single definition

### Context for Next Task
`IssueUtil.matchesTerm(issue, term)` is the shared rule. `filterIssues` in `BoardDndListComponent` filters per column.
