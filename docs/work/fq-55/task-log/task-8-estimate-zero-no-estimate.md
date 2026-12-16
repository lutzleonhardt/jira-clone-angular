---
stage: task
task: 8
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49932745361
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 8: Treat an estimate of 0 as no estimate in the section

### Briefing

`getTimeTracking` treats an estimate of 0 like a missing estimate: without remaining time the right text is empty and the fill is 0. Estimates above 0 and any remaining time (also 0) behave as before.

The change passes through `getTimeTracking`: none of the three cases holds.

```ts
// before: const hasEstimate = isSet(estimate);
// after:  const hasEstimate = (value: Hours): value is number => isSet(value) && value > 0;
```

Quick functional check: `npx vitest run src/app/interface/time-tracking.spec.ts` (run by the gate).

Files planned: 2

### Own decisions

- D1: Key Locations name `time-tracking.ts` and its spec; no difference found.

### Result

An estimate of 0 no longer counts as an estimate in `getTimeTracking`; the fill and the right text both follow `hasEstimate`.

```ts
const hasEstimate = isSet(estimate) && estimate > 0;
```

Two specs added: estimate 0 without remaining gives empty text and fill 0; remaining wins over estimate 0. Files touched: 2, briefed: 2.

### Review findings

none

### Quality result

```
src/app/interface/time-tracking.ts: {"score":10.0,"review":[]}
src/app/interface/time-tracking.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

- **Q1** (fixed) — `src/app/interface/time-tracking.ts:18-42` — Complex Method in `getTimeTracking`: cc = 9, introduced. Fix: the fill and right text moved into `getFillPercent` and `getRightText`, with the helper `hasEstimate`; the second measurement holds no finding.

### Files Modified

- `src/app/interface/time-tracking.ts` (modified) — estimate of 0 is no estimate
- `src/app/interface/time-tracking.spec.ts` (modified) — cases for estimate 0
- `docs/work/fq-55/task-log/task-8-estimate-zero-no-estimate.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T8-AC-01 — passed (spec: counts an estimate of 0 as no estimate)
- T8-AC-02 — passed (existing spec: fills by spent / estimate ... "8h estimated")
- T8-AC-03 — passed (spec: shows the remaining time over an estimate of 0)

### Context for Next Task

None needed.
