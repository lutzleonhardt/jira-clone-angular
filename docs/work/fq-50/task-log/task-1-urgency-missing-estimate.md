---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49271760045
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Count a missing estimate in the urgency score

### Briefing

`IssueUrgencyUtil.score` gets one more rule: an open, unassigned high-priority bug not updated for more than seven days adds 4 when its `estimate` is 0, so such an issue scores 17 instead of 13.

The change passes through `IssueUrgencyUtil.score` only: none of the three cases holds.

```ts
if (IssueUrgencyUtil.daysSince(issue.updatedAt, now) > 7) {
  score += 5;
  if (issue.estimate === 0) { score += 4; } // new rule
}
```

Quick functional check: `npx vitest run src/app/project/utils/issue-urgency.spec.ts`; the gate runs the tests as well. Tests: T1-AC-01 by a new spec for estimate 0 (17) next to the existing one with estimate 3 (13); T1-AC-02 by the untouched existing specs.

Files planned: 2

### Own decisions

- D1: The new rule is nested inside the seven-day condition, like the existing rules (Key Discoveries).

### Result

An open, unassigned high/highest-priority bug idle for more than seven days with `estimate === 0` now scores 17; with an estimate it stays 13.

```ts
if (IssueUrgencyUtil.daysSince(issue.updatedAt, now) > 7) {
  score += 5;
  score += IssueUrgencyUtil.missingEstimateScore(issue); // 4 when estimate is 0
}
```

No deviations. Gate green. Quick functional check covered by the gate's test run, not run separately.
Files touched: 3 (incl. register), briefed: 2

### Review findings

none

### Quality result

```
src/app/project/utils/issue-urgency.ts: score 9.38, 1 category finding(s)
src/app/project/utils/issue-urgency.spec.ts: score 10.0, 0 category finding(s)
```

### Quality findings

- **Q1** (fixed) — `src/app/project/utils/issue-urgency.ts:7-28` — Deep, Nested Complexity in `score`: nesting depth 6 vs 5 at the base, worsened. Fix: the rule moved into the new private `missingEstimateScore`; the second measurement shows depth 5, as at the base. Register: added (existed).
- **Q2** (registered) — `src/app/project/utils/issue-urgency.ts:31-49` — Deep, Nested Complexity in `progress`: depth 5, existed. Register: added.

### Files Modified

- `src/app/project/utils/issue-urgency.ts` (modified) — new missing-estimate rule
- `src/app/project/utils/issue-urgency.spec.ts` (modified) — test for score 17
- `docs/improvements.md` (modified) — two existing nesting findings registered

### Test Evidence

Gate after the quality fix (last run):
- `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`

### Acceptance Coverage

- T1-AC-01: passed — spec "is 17 for such a bug that has no estimate" and the existing 13 spec
- T1-AC-02: passed — existing specs unchanged, gate green

### Context for Next Task

`score` keeps nesting rules; the estimate rule sits innermost.
