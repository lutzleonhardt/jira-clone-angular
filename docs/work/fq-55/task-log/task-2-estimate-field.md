---
stage: task
task: 2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49316129539
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2: Add the "Original estimate (hours)" field to the detail view

### Briefing

A new component `IssueEstimateComponent` shows the issue's `estimate` in a numeric input and saves it on blur through `ProjectService.updateIssue`. It sits in the right column of the detail view below `<issue-priority>`.

```mermaid
sequenceDiagram
  participant F as IssueEstimateComponent
  participant S as ProjectService
  participant St as Store
  participant D as IssueDetailComponent
  F->>S: blur: updateIssue({...issue, estimate})
  S->>St: update issue
  St-->>D: new issue
  D-->>F: [issue] input, ngOnChanges rebuilds control
```

```ts
onBlur() {
  const estimate = parseHours(this.estimateControl.value); // null = empty, undefined = invalid
  if (estimate === undefined) { this.estimateControl.setValue(this.issue.estimate ?? null); return; }
  this._projectService.updateIssue({ ...this.issue, estimate });
}
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` passes.

Files planned: 6

### Own decisions

- D1: Key Locations match the code; the spec of the pattern component is the model for the new spec.
- D2: An invalid value is not saved and the field is reset to the issue's value (no error mark).
- D3: An empty input saves `estimate: null`; `JIssue.estimate` is typed `number`, which accepts `null` under the repository's non-strict typing.
- D4: Review fix: `onBlur(input?)` reads `validity.badInput` from the template reference.
- D5: Quality fix: `isEmpty` helper extracted from `parseHours`.

### Result

`IssueEstimateComponent` shows `issue.estimate` in a number input and saves on blur; invalid input resets the field and saves nothing.

```ts
const estimate = parseHours(this.estimateControl.value); // null empty, undefined invalid
if (estimate === undefined) { this.estimateControl.setValue(this.issue.estimate ?? null); return; }
this._projectService.updateIssue({ ...this.issue, estimate });
```

Files touched: 8, briefed: 6 (the detail view `.ts` and `.html` and `index.ts` count as three of the briefed six; the component has four files, so the briefing undercounted). Quick check ran in the gate (green).

### Review findings

- **F1** (fixed) — `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts:35` — unparsable text in a number input reads as empty and would delete the estimate. Rated: reachable, benefit low, cost small, inside. Fix: `onBlur` takes the input element and treats `validity.badInput` as invalid; test added in the spec.

### Quality result

```
src/app/project/components/issues/issue-estimate/issue-estimate.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/index.ts: {"score":null,"review":[]}
```

### Quality findings

- **Q1** (fixed) — `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts:8` — Complex Conditional in `parseHours`: 2 complex conditional expressions, introduced. Fix: the emptiness test is the new function `isEmpty`; the second measurement holds no finding.

### Files Modified

- `src/app/project/components/issues/issue-estimate/issue-estimate.component.ts` (new) — component and `parseHours`
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.html` (new) — label and input
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.scss` (new) — host display
- `src/app/project/components/issues/issue-estimate/issue-estimate.component.spec.ts` (new) — unit tests
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (modified) — place the field below the priority
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — import the component
- `src/app/project/components/issues/index.ts` (modified) — list the component
- `docs/work/fq-55/task-log/task-2-estimate-field.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T2-AC-01 — passed (spec: shows the estimate / is empty without an estimate)
- T2-AC-02 — passed (spec: saves a valid whole number, saves 0)
- T2-AC-03 — passed (spec: saves an empty estimate)
- T2-AC-04 — passed (spec: does not save -1, 1.5, abc)

### Context for Next Task

`<issue-estimate>` sits directly below `<issue-priority>` in the detail view; the time tracking section goes below it. `parseHours` is exported from `issue-estimate.component.ts` and reusable for the dialog.
