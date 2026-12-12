---
stage: task
task: 2.1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48768822136
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2.1: Add the selector `issueCountByStatus$` to `ProjectQuery`

### Briefing

`ProjectQuery` gains `issueCountByStatus$`: a record from every `IssueStatus` to the number of all issues with that status, 0 where none.

```ts
issueCountByStatus$: Observable<Record<IssueStatus, number>> = this.issues$.pipe(
  map((issues) => {
    const counts = {} as Record<IssueStatus, number>;
    Object.values(IssueStatus).forEach((s) => (counts[s] = 0));
    issues.forEach((i) => counts[i.status]++);
    return counts;
  })
);
```

No state outlives a call, so no diagram. Quick check: `npx vitest run src/app/project/state/project/project.query.spec.ts` feeds a store with issues and reads the emitted record.

Files planned: 2

### Own decisions

none

### Result

`ProjectQuery.issueCountByStatus$` emits a record with every `IssueStatus` key (0 default), counting all issues of the store.

```ts
issueCountByStatus$ = this.issues$.pipe(map((issues) => {
  const counts = {} as Record<IssueStatus, number>;
  Object.values(IssueStatus).forEach((status) => (counts[status] = 0));
  issues.forEach((issue) => counts[issue.status]++);
  return counts;
}));
```

As briefed; no deviations. Files touched: 2, briefed: 2. Quick check: `npx vitest run src/app/project/state/project/project.query.spec.ts` (run by the gate).

### Files Modified
- `src/app/project/state/project/project.query.ts` (modified) — new selector
- `src/app/project/state/project/project.query.spec.ts` (new) — tests for the selector

### Test Evidence
Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`. No probes left.

### Acceptance Coverage
- T2.1-AC-01 passed — project.query.spec.ts, counts issues per status
- T2.1-AC-02 passed — project.query.spec.ts, empty list gives all 0
- T2.1-AC-03 passed — project.query.spec.ts, emits updated counts

### Context for Next Task
`ProjectQuery.issueCountByStatus$: Observable<Record<IssueStatus, number>>` counts all issues, independent of board filters. Task 2.2 uses it for Y in "X of Y".
