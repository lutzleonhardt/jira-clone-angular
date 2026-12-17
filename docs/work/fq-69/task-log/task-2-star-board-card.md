---
stage: task
task: 2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50124470764
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2: Yellow star on the board card

### Briefing

The card of an issue with a star outside "Done" shows a small yellow star next to its issue key; all other cards show none. The rule lives in a getter on `IssueCardComponent`.

The change passes through `IssueCardComponent` and its template: none of the three cases holds.

```ts
// IssueCardComponent
get showStar(): boolean {
  return !!this.issue.starred && this.issue.status !== IssueStatus.DONE;
}
```
```html
<span class="uppercase">{{issue.type}}-{{issue.id}}</span>
@if (showStar) { <svg-icon name="star" [size]="14" [style.color]="'#ecc94b'"/> }
```

Quick functional check: `npm test` passes with the new `issue-card.component.spec.ts`.

Files planned: 3

### Own decisions

- D1: The star sits in the key row, as a sibling after the key span, with the same yellow `#ecc94b` as the detail button.
- D2: The tests are class tests of the `showStar` getter, which the template binds, as the other specs build components directly.

### Result

The card shows a yellow star after the issue key when `showStar` holds; Done cards and unstarred cards show none.

```ts
get showStar(): boolean {
  return !!this.issue.starred && this.issue.status !== IssueStatus.DONE;
}
```

Files touched: 3, briefed: 3. Quick functional check (`npm test`) ran inside the gate, green. Visual check is the caller's.

### Review findings

- **F1** (declined) — `issue-card.component.spec.ts:31` — tests check only the `showStar` getter, not the rendered template. Rated: theoretical, benefit low, cost small, inside. Reason: the plan allows class tests (D2) and the visual check covers the template.

### Quality result

```
src/app/project/components/issues/issue-card/issue-card.component.ts: {"score":10.0,"review":[]}
src/app/project/components/issues/issue-card/issue-card.component.html: not measured, type ".html" is not supported by the tool
src/app/project/components/issues/issue-card/issue-card.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-card/issue-card.component.ts` (modified) — `showStar` getter
- `src/app/project/components/issues/issue-card/issue-card.component.html` (modified) — star icon after the key
- `src/app/project/components/issues/issue-card/issue-card.component.spec.ts` (new) — tests
- `docs/work/fq-69/task-log/task-2-star-board-card.md` (new) — this log

### Test Evidence

- `bash .github/factory/gates.sh`: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T2-AC-01 — passed: spec "should show the star of a starred issue outside Done"
- T2-AC-02 — passed: spec "should show no star for an issue without a star"
- T2-AC-03 — passed: spec "should show no star for a starred issue in Done"

### Context for Next Task

`IssueCardComponent.showStar` is the single rule for the card star.
