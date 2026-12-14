---
stage: task
task: 3
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49318935952
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 3: Show the "Time tracking" section in the detail view

### Briefing

A new component `IssueTimeTrackingComponent` shows the heading "Time tracking", a bar and the two texts below it, all taken from `getTimeTracking`. It sits in the detail view below `<issue-estimate>` and emits a `clicked` output that Task 4 connects.

The change passes through `IssueDetailComponent`, `IssueTimeTrackingComponent` and `getTimeTracking`: none of the three cases holds.

```ts
ngOnChanges() {
  // fillPercent, leftText, rightText come from the function of Task 1
  this.tracking = getTimeTracking(this.issue.estimate, this.issue.timeSpent, this.issue.timeRemaining);
}
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.spec.ts` passes.

Files planned: 7

### Own decisions

- D1: Key Locations match the code; the detail view `.ts`/`.html` and `index.ts` are touched as named, the component has four files (7 files in total).
- D2: The output is named `clicked`; the host element gets `cursor-pointer` and a click handler that emits it.
- D3: The bar width is bound as `fillPercent` percent, unrounded, as the function returns it.

### Result

`IssueTimeTrackingComponent` renders the heading, a bar and two texts from `getTimeTracking`, and emits `clicked` on a click; the detail view places it below the estimate field.

```ts
ngOnChanges(): void {
  this.tracking = getTimeTracking(this.issue?.estimate, this.issue?.timeSpent, this.issue?.timeRemaining);
}
```

Files touched: 7, briefed: 7. Quick check ran in the gate (green).

### Review findings

- **F1** (declined) — `issue-time-tracking.component.spec.ts:13` — the spec checks component state, not the rendered template. Rated: theoretical, benefit low, cost small, inside. Reason: theoretical and low benefit; the repository's specs test components without TestBed.
- **F2** (declined) — `issue-time-tracking.component.spec.ts:1` — unused import `SimpleChange`. Rated: theoretical, benefit low, cost small, inside. Reason: tidiness only.
- **F3** (fixed) — `issue-time-tracking.component.html:1` — the clickable section is not reachable by keyboard. Rated: reachable, benefit low, cost small, inside. Fix: `role="button" tabindex="0" (keydown.enter)` on the div.

### Quality result

```
src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.spec.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/index.ts: {"score":null,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.ts` (new) — component
- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.html` (new) — heading, bar, texts
- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.scss` (new) — host display
- `src/app/project/components/issues/issue-time-tracking/issue-time-tracking.component.spec.ts` (new) — unit tests
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (modified) — place the section
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — import the component
- `src/app/project/components/issues/index.ts` (modified) — list the component
- `docs/work/fq-55/task-log/task-3-time-tracking-section.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T3-AC-01 — passed (spec: fills spent / (spent + remaining) ...)
- T3-AC-02 — passed (spec: shows the estimate on the right ...)
- T3-AC-03 — passed (spec: shows "No time logged" ...)
- T3-AC-04 — passed (spec: has an empty right side ...)

### Context for Next Task

`<issue-time-tracking [issue]>` emits `clicked` (void) on a click of the section; Task 4 connects it to the dialog in `IssueDetailComponent`.
