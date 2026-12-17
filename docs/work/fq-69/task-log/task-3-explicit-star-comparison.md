---
stage: task
task: 3
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50171971121
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 3: Explicit star comparison instead of `!!`

### Briefing

The star getters of the card and the detail view read `issue.starred` with `!!`; they now compare it with `=== true`. Behavior stays the same.

The change passes through `IssueCardComponent` and `IssueDetailComponent`: none of the three cases holds.

```ts
// before
return !!this.issue.starred && this.issue.status !== IssueStatus.DONE;
// after
return this.issue.starred === true && this.issue.status !== IssueStatus.DONE;
```

Quick functional check: `npm test` passes (run by the gate).

Files planned: 2

### Own decisions

- D1: Key Locations name the getter of the detail view "line 45" → found as `isStarred`, line 45, as named; no difference.

### Result

Both star getters compare with `=== true`; behavior is unchanged.

```ts
get showStar(): boolean {
  return this.issue.starred === true && this.issue.status !== IssueStatus.DONE;
}
get isStarred() {
  return this.issue.starred === true;
}
```

Files touched: 2, briefed: 2. Quick functional check (`npm test`) ran inside the gate, green.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-card/issue-card.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (modified) — `showStar` compares explicitly
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — `isStarred` compares explicitly
- `docs/work/fq-69/task-log/task-3-explicit-star-comparison.md` (new) — this log

### Test Evidence

- `bash .github/factory/gates.sh`: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T3-AC-01 — passed: existing card and detail specs green in the gate
- T3-AC-02 — passed: `grep '!!'` finds none in the two getters

### Context for Next Task

None; this is the last task of the plan.
