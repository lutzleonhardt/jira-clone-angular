---
stage: task
task: 2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49110222210
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2: Show highlighted titles in issue-result

### Briefing

`issue-result` gets an optional `term` input and renders the title through `[innerHTML]` with `IssueUtil.highlight`. The drawer passes the term only in the "Issues Result" list.

```ts
// issue-result.component.ts
@Input() term: string;
get titleHtml() { return IssueUtil.highlight(this.issue?.title, this.term); }
```
```html
<!-- search-drawer: results list only -->
<issue-result [issue]="issue" [term]="searchControl.value">
```

Without a term `highlight` returns the escaped title, which displays like the plain text. Angular's sanitizer stays on (`[innerHTML]` binding, no bypass). `mark` is styled in the component scss with `::ng-deep`-free rules via `:host ::ng-deep`, since innerHTML content gets no emulated-encapsulation attribute.

Quick functional check: `npx vitest run src/app/project/components/search`; the gate runs the whole suite instead.

Files planned: 4

### Own decisions

- D1: plan said Key Locations → the template of the drawer, component ts/html/scss and a new spec; all named, no difference.
- D2: the title is always rendered through `[innerHTML]`, also without a term (escaped text, same display), instead of a second plain-text branch.
- D3: `mark` styled with `:host ::ng-deep mark`, because innerHTML nodes carry no encapsulation attribute.
- D4: briefed → done → why: the briefing planned 4 files; the component specs failed with "Need to call TestBed.initTestEnvironment() first" because `src/test-setup.ts` was not part of `tsconfig.spec.json`, so the analog plugin never loaded it. `src/test-setup.ts` is added to its `include` (no spec existed before that used TestBed). A second spec for the drawer covers T2-AC-03.

### Result

`issue-result` takes `@Input() term` and renders `titleHtml` (`IssueUtil.highlight(title, term)`) via `[innerHTML]`; the sanitizer stays on. The drawer passes `[term]="searchControl.value"` in the "Issues Result" list only.

```ts
@Input() term: string;
get titleHtml() { return IssueUtil.highlight(this.issue?.title, this.term); }
```
```scss
:host ::ng-deep mark { background-color: #fff0b3; color: inherit; padding: 0; border-radius: 2px; }
```

Quick functional check: the specs ran in the gate and green. Files touched: 7, briefed: 4.

### Review findings

none

### Files Modified

- `src/app/project/components/search/issue-result/issue-result.component.ts` (modified) — `term` input, `titleHtml`
- `src/app/project/components/search/issue-result/issue-result.component.html` (modified) — title via `[innerHTML]`
- `src/app/project/components/search/issue-result/issue-result.component.scss` (modified) — `mark` style
- `src/app/project/components/search/search-drawer/search-drawer.component.html` (modified) — pass term in results list
- `src/app/project/components/search/issue-result/issue-result.component.spec.ts` (new) — component spec
- `src/app/project/components/search/search-drawer/search-drawer.component.spec.ts` (new) — both lists
- `tsconfig.spec.json` (modified) — include `src/test-setup.ts`

### Test Evidence

- Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T2-AC-01: passed — issue-result spec "marks the parts of the title that match the term"
- T2-AC-02: passed — "shows the title unchanged without a term"
- T2-AC-03: passed — search-drawer spec, both cases

### Context for Next Task

`IssueResultComponent` has optional `term`; the specs rely on `src/test-setup.ts` being in `tsconfig.spec.json`.
