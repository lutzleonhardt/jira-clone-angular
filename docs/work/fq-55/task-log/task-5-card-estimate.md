---
stage: task
task: 5
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49323537025
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 5: Show the estimate on the board card

### Briefing

The board card shows the estimate as "(n)h" next to the issue key when the issue has one. The card component gets a getter `estimateText` that the template renders.

The change passes through `IssueCardComponent` and its template: none of the three cases holds.

```ts
get estimateText(): string {
  return this.issue.estimate ? `${this.issue.estimate}h` : '';
}
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-card/issue-card.component.spec.ts` passes. Specs in this repo construct components as classes without TestBed, so the spec tests the getter.

Files planned: 3

### Own decisions

- D1: Key Locations match the code (the spec file is new, as planned).
- D2: An estimate of 0 counts as no estimate (plan default).
- D3: The text is a getter on the component, tested as a class like the other specs of the repo, since there is no TestBed rendering.

### Result

The card renders `estimateText` in a span after the issue key; it is empty for no estimate (undefined, null, 0), so nothing is shown.

```html
@if (estimateText) { <span class="ml-2 text-textMedium">{{ estimateText }}</span> }
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-card/issue-card.component.spec.ts`; run by the gate. Files touched: 3, briefed: 3.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-card/issue-card.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-card/issue-card.component.html: not measured, type ".html" is not supported
src/app/project/components/issues/issue-card/issue-card.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (modified) — `estimateText` getter
- `src/app/project/components/issues/issue-card/issue-card.component.html` (modified) — estimate next to the key
- `src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (new) — unit tests
- `docs/work/fq-55/task-log/task-5-card-estimate.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T5-AC-01 — passed (spec: shows the estimate as hours)
- T5-AC-02 — passed (spec: shows nothing without an estimate)

### Context for Next Task

Last task of the plan. XC-01 is covered by the card getter together with the earlier detail view tasks.
