---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50122030364
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Star button in the detail view

### Briefing

The issue gets an optional `starred` flag. The detail view shows a star toggle button left of the trash button (hidden for Done issues), and `ProjectService.updateIssue` clears the star of an issue saved as Done.

The value `starred` passes from the store through `IssueDetailComponent` back into the store, so the change has a small loop but no state that outlives a call beyond the existing store: none of the three cases holds. The change passes through `IssueDetailComponent` and `ProjectService`: none of the three cases holds.

```ts
// IssueDetailComponent
toggleStar() {
  this._projectService.updateIssue({ ...this.issue, starred: !this.issue.starred });
}
// ProjectService.updateIssue: Done issues lose the star
const stored = issue.status === IssueStatus.DONE ? { ...issue, starred: false } : issue;
```

Quick functional check: `npm test` passes with the new tests of `IssueDetailComponent` and `ProjectService`.

Files planned: 7

### Own decisions

- D1: Key Locations name the component `.ts`, `.html`, `.spec.ts`; the change also touches `issue-detail.component.scss` (yellow icon color) → plan said → found.
- D2: The yellow icon is done with a class `star-active` on the button and a scss rule for its `svg-icon`; `.btn-empty.is-active` forces the text color, so a utility class on the button would lose.

### Result

The detail view has a star toggle left of the trash button, hidden for Done issues; saving a Done issue clears its star.

```ts
toggleStar() {
  this._projectService.updateIssue({ ...this.issue, starred: !this.issue.starred });
}
// ProjectService.updateIssue
const stored = issue.status === IssueStatus.DONE ? { ...issue, starred: false } : issue;
```

Active state: `[isActive]` plus a `star-active` class that colors the icon yellow via `::ng-deep` in the component scss. Files touched: 7, briefed: 7. Quick functional check (`npm test`) ran inside the gate, green. Visual check is the caller's.

### Review findings

- **F1** (fixed) — `issue-detail.component.spec.ts:65` — no test that the button state follows `issue.starred`. Rated: reachable, benefit high, cost small, inside. Fix: getter `isStarred` bound by the template; test "show the star state of the issue".
- **F2** (fixed) — `project.service.spec.ts:37` — second test depends on the call index of the first. Rated: theoretical, benefit low, cost small, inside. Fix: `mockClear()` in `beforeEach`, both tests read call 0 (a one-line change, done although row 4 would decline it).

### Quality result

```
src/app/interface/issue.ts: {"score":null,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-detail/issue-detail.component.spec.ts: {"score":10.0,"review":[]}
src/app/project/state/project/project.service.ts: {"score":10.0,"review":[]}
src/app/project/state/project/project.service.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/interface/issue.ts` (modified) — optional `starred`
- `src/app/project/components/issues/issue-detail/issue-detail.component.ts` (modified) — `toggleStar`, `canStar`, ProjectService
- `src/app/project/components/issues/issue-detail/issue-detail.component.html` (modified) — star button
- `src/app/project/components/issues/issue-detail/issue-detail.component.scss` (modified) — yellow star
- `src/app/project/components/issues/issue-detail/issue-detail.component.spec.ts` (modified) — tests
- `src/app/project/state/project/project.service.ts` (modified) — Done clears star
- `src/app/project/state/project/project.service.spec.ts` (modified) — tests
- `docs/work/fq-69/task-log/task-1-star-button-detail.md` (new) — this log

### Test Evidence

- `bash .github/factory/gates.sh`: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T1-AC-01 — passed: issue-detail spec "give an issue without a star its star"
- T1-AC-02 — passed: spec "take the star away"
- T1-AC-03 — passed: spec "show the star state of the issue" (`isStarred` drives `[isActive]`)
- T1-AC-04 — passed: sample data and add-issue modal untouched
- T1-AC-05 — passed: `canStar` spec, template `@if (canStar)`
- T1-AC-06 — passed: project.service spec

### Context for Next Task

`JIssue.starred?: boolean`; a Done issue is always stored with `starred: false`. The card (task 2) reads `issue.starred`.
