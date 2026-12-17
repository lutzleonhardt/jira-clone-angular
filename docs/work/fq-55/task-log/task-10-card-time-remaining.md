---
stage: task
task: 10
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50028194847
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 10: Show the time remaining on the board card

### Briefing

The board card also shows the time remaining as "<n>h remaining" after the estimate, whenever `timeRemaining` is a number (0 included). A new getter `remainingText` on the card renders it.

The change passes through `IssueCardComponent` and its template: none of the three cases holds.

```ts
get remainingText(): string {
  const remaining = this.issue.timeRemaining;
  return typeof remaining === 'number' ? `${remaining}h remaining` : '';
}
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (run by the gate).

Files planned: 3

### Own decisions

- D1: Key Locations match the code; no difference found.

### Result

The card renders `remainingText` in a span after the estimate span, in the same style. It is shown for any numeric `timeRemaining` (0 included) and empty otherwise; the estimate text is unchanged.

```html
@if (remainingText) { <span class="ml-2 text-textMedium">{{ remainingText }}</span> }
```

Quick functional check: the card spec, run by the gate; the visual check was not run. Files touched: 3, briefed: 3.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-card/issue-card.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-card/issue-card.component.html: not measured, the type ".html" is not supported by the tool
src/app/project/components/issues/issue-card/issue-card.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (modified) — `remainingText` getter
- `src/app/project/components/issues/issue-card/issue-card.component.html` (modified) — remaining span after the estimate
- `src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (modified) — cases for remaining text
- `docs/work/fq-55/task-log/task-10-card-time-remaining.md` (new) — this log

### Test Evidence

- `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`

### Acceptance Coverage

- T10-AC-01 — passed (spec: shows the time remaining as hours remaining)
- T10-AC-02 — passed (spec: shows a time remaining of 0)
- T10-AC-03 — passed (spec: shows no remaining text ... keeps the estimate)

### Context for Next Task

none
