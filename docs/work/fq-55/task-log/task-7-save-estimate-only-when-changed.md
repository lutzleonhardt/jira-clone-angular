---
stage: task
task: 7
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49931420121
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 7: Save the estimate only when it changed

### Briefing

On blur with a valid value, the estimate field saves only when the parsed value differs from the stored estimate; undefined and null both mean "no estimate", so an unchanged number or an empty field on an issue without estimate saves nothing and leaves `updatedAt` alone.

The change passes through `IssueEstimateComponent.onBlur`: none of the three cases holds.

```ts
// after:
if (estimate === (this.issue.estimate ?? null)) return;
this._projectService.updateIssue({ ...this.issue, estimate });
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` passes (run by the gate).

Files planned: 3

### Own decisions

- D1: Key Locations name `.ts` and `.spec.ts`; no difference found.

### Result

`onBlur` returns without saving when the parsed estimate equals the stored one, undefined and null counting as equal; changed values and emptied fields still save.

```ts
if (estimate === (this.issue.estimate ?? null)) {
  return;
}
```

Quick functional check: the spec command of the briefing; run by the gate. Files touched: 3, briefed: 3.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-estimate/issue-estimate.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (modified) — skip save when unchanged
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` (modified) — unchanged cases
- `docs/work/fq-55/task-log/task-7-save-estimate-only-when-changed.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T7-AC-01 — passed (spec: does not save an unchanged number)
- T7-AC-02 — passed (specs: empty field without estimate, null and undefined)
- T7-AC-03 — passed (existing specs: saves a valid whole number, 0, empty estimate)

### Context for Next Task

None needed; `onBlur` compares against `issue.estimate ?? null`.
