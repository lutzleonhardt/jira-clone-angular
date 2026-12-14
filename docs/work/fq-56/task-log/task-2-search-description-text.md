---
stage: task
task: 2
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49334235660
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 2: Search the description text in the search drawer

### Briefing

The search drawer filter matches the term against the stored HTML of a description; it will match against the text from `IssueUtil.getDescriptionText` instead, and still against the title.

The change passes through `SearchDrawerComponent` and `IssueUtil`: none of the three cases of a runtime model holds.

```ts
// before
IssueUtil.searchString(issue.description, term)
// after
IssueUtil.searchString(IssueUtil.getDescriptionText(issue.description), term)
```

Quick functional check: `npx vitest run src/app/project/components/search`; the tests pass.

Files planned: 3

### Own decisions

- D1: plan says "unit test of the drawer if testable, else move the matching into a small testable form" → the matching moved into the function `issueMatchesTerm` in `issue-search.ts` next to the drawer, because the component needs the store, drawer ref and modal service. Its spec is `issue-search.spec.ts`, not the `search-drawer.component.spec.ts` of the Key Locations.
- D2: Key Locations name the drawer component and `IssueUtil` → the change also adds `issue-search.ts` and its spec.

### Result

The drawer matches the title and the visible text of a description.

```ts
export function issueMatchesTerm(issue: JIssue, term: string): boolean {
  const foundInTitle = IssueUtil.searchString(issue.title, term);
  const foundInDescription = IssueUtil.searchString(IssueUtil.getDescriptionText(issue.description), term);
  return foundInTitle || foundInDescription;
}
```

`ngOnInit` filters with `issues.filter((issue) => issueMatchesTerm(issue, term))`.

Quick functional check: `npx vitest run src/app/project/components/search` passes; run by the gate (`npm test`).
Files touched: 3, briefed: 3

### Review findings

none

### Quality result

```
src/app/project/components/search/search-drawer/search-drawer.component.ts: {"score":10.0,"review":[]}
src/app/project/components/search/search-drawer/issue-search.ts: {"score":10.0,"review":[]}
src/app/project/components/search/search-drawer/issue-search.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/components/search/search-drawer/issue-search.ts` (new) — `issueMatchesTerm`
- `src/app/project/components/search/search-drawer/issue-search.spec.ts` (new) — unit tests
- `src/app/project/components/search/search-drawer/search-drawer.component.ts` (modified) — uses `issueMatchesTerm`
- `docs/work/fq-56/task-log/task-2-search-description-text.md` (new) — this log

### Test Evidence

- Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T2-AC-01 passed — `does not match tag names or attributes of a description`
- T2-AC-02 passed — `matches a phrase across formatted parts`
- T2-AC-03 passed — `matches the title ignoring case and surrounding whitespace`
- T2-AC-04 passed — `matches the visible text of a description ignoring case and surrounding whitespace`

### Context for Next Task

`issueMatchesTerm(issue: JIssue, term: string): boolean` in `search-drawer/issue-search.ts`. The quick search of the board is unchanged.
