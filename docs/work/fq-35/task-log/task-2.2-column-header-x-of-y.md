---
stage: task
task: 2.2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48770191010
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2.2: Show "X of Y" in a column header when a filter hides issues

### Briefing

The column header of `BoardDndListComponent` shows "X of Y" when a filter hides issues of the column, and the plain count otherwise. Y comes from `ProjectQuery.issueCountByStatus$` (task 2.1).

```ts
// ngOnInit: a third source joins the combineLatest
combineLatest([this.issues$, this._filterQuery.all$, this._projectQuery.issueCountByStatus$])
  .subscribe(([issues, filter, counts]) => {
    this.issues = this.filterIssues(issues, filter); // stays the filtered list for drag and drop
    this.totalCount = counts[this.status];
  });

get issuesCountLabel(): string {
  return this.issues.length < this.totalCount ? `${this.issues.length} of ${this.totalCount}` : `${this.issues.length}`;
}
```

No state outlives a call, so no diagram. Quick check: `npx vitest run src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts` sets a filter and reads the header text.

Files planned: 3

### Own decisions

none

### Result

The header shows "X of Y" when the column has hidden issues, else the plain count. Y comes from `issueCountByStatus$`; `issues` stays the filtered list.

```ts
get issuesCount(): string {
  const visible = this.issues.length;
  return visible < this.totalCount ? `${visible} of ${this.totalCount}` : `${visible}`;
}
```

As briefed; the template is unchanged since it already prints `issuesCount`. Files touched: 2, briefed: 3. Quick check: `npx vitest run src/app/project/components/board` (run by the gate; the component is built directly, no TestBed, no rendering).

### Files Modified
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` (modified) — total from `issueCountByStatus$`, label getter
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts` (new) — header tests

### Test Evidence
Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`. No probes left.

### Acceptance Coverage
- T2.2-AC-01 passed — spec "shows X of Y"
- T2.2-AC-02 passed — spec "plain count when nothing is hidden"
- T2.2-AC-03 passed — spec "0 of N"
- T2.2-AC-04 passed — spec "filter is cleared"
- T2.2-AC-05 passed — spec "follows the total when an issue is added"

### Context for Next Task
`BoardDndListComponent.issuesCount` is now a string label; `totalCount` holds Y.
