---
stage: task
task: 9
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49934291740
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 9: Fix the class of the Cancel button in the dialog

### Briefing

The Cancel `j-button` of the time tracking dialog passes the class with literal quotes, so the button gets the class `'btn-empty'`. It will pass `btn-empty`, as the Done button passes `btn-primary`.

The change passes through the dialog template and its spec: none of the three cases holds.

```html
<!-- before --> <j-button className="'btn-empty'"
<!-- after  --> <j-button className="btn-empty"
```

Quick functional check: `npx vitest run src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts` (run by the gate).

Files planned: 2

### Own decisions

- D1: Key Locations name the template and the spec; no difference found.
- D2: The spec reads the template source and checks the Cancel button's `className` attribute, because `TestBed` component creation fails in this Vitest setup (the Angular compiler does not resolve the standalone component imports there).

### Result

The Cancel button now passes `className="btn-empty"`. A spec case checks the attribute of the Cancel `j-button` in the template; it fails with the old quoted value.

```html
<j-button className="btn-empty"
          (click)="closeModal()">Cancel</j-button>
```

Files touched: 2, briefed: 2.

### Review findings

none

### Quality result

```
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html: not measured, file type .html is not supported by the tool
src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.html` (modified) — Cancel class without quotes
- `src/app/project/components/issues/issue-time-tracking-modal/issue-time-tracking-modal.component.spec.ts` (modified) — case for the Cancel class
- `docs/work/fq-55/task-log/task-9-cancel-button-class.md` (new) — this log

### Test Evidence

- `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- The new spec case fails with the old template (checked once by stashing the template change).

### Acceptance Coverage

- T9-AC-01 — passed: spec `gives the Cancel button the class btn-empty without quotes`.

### Context for Next Task

none
