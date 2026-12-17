---
stage: task
task: 4
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49321080023
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 4: Edit time spent and time remaining in a dialog

### Briefing

A click on the time tracking section opens an `NzModalService` dialog (new `IssueTimeTrackingModalComponent`) with two number fields prefilled from the issue. "Done" parses both with `parseHours`, saves them through `ProjectService.updateIssue` and closes; invalid input saves nothing and marks the field.

```mermaid
sequenceDiagram
  participant S as IssueTimeTrackingComponent
  participant D as IssueDetailComponent
  participant M as IssueTimeTrackingModalComponent
  participant P as ProjectService
  S->>D: clicked
  D->>M: NzModalService.create(nzData: issue)
  M->>P: updateIssue({...issue, timeSpent, timeRemaining})
  P-->>S: store updates the issue input
```

```ts
const spent = parseHours(this.spentControl.value);
const remaining = parseHours(this.remainingControl.value);
if (spent === undefined || remaining === undefined) { /* mark invalid, stay open */ return; }
this._projectService.updateIssue({ ...this.issue, timeSpent: spent, timeRemaining: remaining });
this._modalRef.close();
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts` passes.

Files planned: 8

### Own decisions

- D1: Key Locations match the code; the detail view `.ts` and `.html` are touched as well to wire `(clicked)` to the dialog (plan said → found: `issue-time-tracking` files named, detail view not).
- D2: `parseHours` is reused from `issue-estimate.component.ts`; the browser `badInput` check is reused the same way.

### Result

A click on the section calls `IssueDetailComponent.openTimeTrackingModal()`, which opens `IssueTimeTrackingModalComponent` with the issue. "Done" parses both fields and saves via `updateIssue`; the store update refreshes the section.

```ts
this.spentInvalid = timeSpent === undefined;
this.remainingInvalid = timeRemaining === undefined;
if (this.spentInvalid || this.remainingInvalid) { return; }
this._projectService.updateIssue({ ...this.issue, timeSpent, timeRemaining });
this._modalRef.close();
```

Files touched: 9, briefed: 8. The quick check ran in the gate (green).

### Review findings

- **F1** (fixed) — `issue-detail.component.ts:53` — `openTimeTrackingModal()` and the `(clicked)` wiring have no test. Rated: reachable, benefit low, cost small, inside. Fix: test `opens the time tracking dialog with the issue` in `issue-detail.component.spec.ts`.

### Quality result

```
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html: not measured, the type ".html" is not supported by the tool
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.scss: not measured, the type ".scss" is not supported by the tool
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.html: not measured, the type ".html" is not supported by the tool
src/app/project/components/issues/issue-detail/issue-detail.component.spec.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/index.ts: {"score":null,"review":[]}
```

### Quality findings

- **Q1** (fixed) — `issue-time-tracking-modal.component.ts:32-46` — Complex Method in `IssueTimeTrackingModalComponent.done`: cc = 9, introduced. Fix: the parsing of a field is the new function `parseField`; the second measurement holds no finding.

### Files Modified

- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.ts` (new) — dialog component
- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html` (new) — two fields, Done, Cancel
- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.scss` (new) — invalid marking
- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts` (new) — unit tests
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — open the dialog
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (modified) — connect `(clicked)`
- `src/app/project/components/issues/index.ts` (modified) — list the component
- `src/app/project/components/issues/issue-detail/issue-detail.component.spec.ts` (modified) — test for opening the dialog
- `docs/work/fq-55/task-log/task-4-time-tracking-dialog.md` (new) — this log

### Test Evidence

- Gate: FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none

### Acceptance Coverage

- T4-AC-01 — passed (specs: opens the time tracking dialog with the issue; is prefilled from the issue; is empty where the issue has no values)
- T4-AC-02 — passed (spec: saves valid values and closes)
- T4-AC-03 — passed (spec: saves both as empty)
- T4-AC-04 — passed (specs: blocks the save for -1, 1.5, abc; browser unparsable text)
- T4-AC-05 — partial (the store updates the `issue` input as in Task 3; not tested in the dialog spec)

### Context for Next Task

Task 5 is independent of the dialog; the dialog reuses `parseHours` from `issue-estimate.component.ts`.
