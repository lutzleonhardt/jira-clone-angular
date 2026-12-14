---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49314206456
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Add the time tracking calculation function

### Briefing

A pure function `getTimeTracking(estimate, timeSpent, timeRemaining)` turns the three optional hour values into the bar fill (0 to 100) and the left and right texts. Later tasks render these.

The change passes through `getTimeTracking` and its spec only: none of the three cases holds.

```ts
// with remaining: spent / (spent + remaining); else spent / estimate, capped at 100
export function getTimeTracking(estimate?: number | null, timeSpent?: number | null, timeRemaining?: number | null): TimeTracking
```

Quick functional check: `npx vitest run src/app/interface/time-tracking.spec.ts` passes.

Files planned: 2

### Own decisions

- D1: Key Locations match the code; no difference found.
- D2: Fill is rounded not at all (a raw percentage); the later templates may round.
- D3: A remaining time of 0 counts as a remaining time (only empty means "without"); time spent 0 counts as none, as the block says.

### Result

`getTimeTracking` in `src/app/interface/time-tracking.ts` returns `{fillPercent, leftText, rightText}`; later tasks render these.

```ts
if (hasRemaining) fillPercent = toPercent(spent, spent + Math.max(0, timeRemaining));
else if (hasEstimate) fillPercent = toPercent(spent, estimate); // capped at 100, 0 when whole <= 0
```

Files touched: 2, briefed: 2. Quick check `npx vitest run` on the spec ran inside the gate (green).

### Review findings

- **F1** (fixed) — `src/app/interface/time-tracking.spec.ts:43` — D3 (remaining 0 counts as remaining) had no test. Rated: reachable, benefit low, cost small, inside. Fix: test `counts a remaining time of 0 as a remaining time`.
- **F2** (declined) — `task-1-time-tracking-function.md:17` — Briefing shows optional parameters, code requires them. Rated: theoretical, benefit low, cost small, inside. Reason: theoretical reach; the briefing is never rewritten, and the parameters accept `undefined`.

### Quality result

```
src/app/interface/time-tracking.ts: {"score":10.0,"review":[]}
src/app/interface/time-tracking.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/interface/time-tracking.ts` (new) — the pure function
- `src/app/interface/time-tracking.spec.ts` (new) — unit tests

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T1-AC-01 — passed (time-tracking.spec.ts, first test)
- T1-AC-02 — passed (second and third tests)
- T1-AC-03 — passed (fourth test)
- T1-AC-04 — passed (fifth test)
- T1-AC-05 — passed (last test)

### Context for Next Task

`getTimeTracking(estimate, timeSpent, timeRemaining)` from `@trungk18/interface/time-tracking`; fillPercent is a raw 0–100 number, unrounded.
