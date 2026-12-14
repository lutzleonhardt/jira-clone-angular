---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49332124852
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Add IssueUtil function returning the text of an HTML description

### Briefing

`IssueUtil` gets a static `getDescriptionText(html)` that returns the text a reader sees. Task 2 will use it in the search drawer.

The change passes through `IssueUtil` and the browser's `DOMParser`: none of the three cases of a runtime model holds.

```ts
// DOMParser builds an inert document: scripts do not run, resources do not load.
static getDescriptionText(html: string): string {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style').forEach(el => el.remove());
  return doc.body.textContent ?? '';
}
```

Quick functional check: `npx vitest run src/app/project/utils`; all tests pass.

Files planned: 2

### Own decisions

- D1: the plan leaves the name open → `getDescriptionText`.
- D2: the plan leaves the parsing open → `DOMParser` with `text/html` (inert, decodes entities); `script` and `style` elements are removed first because their content is not seen by a reader.

- D3: review fixes F1 and F2 → U+00A0 becomes a space, block elements and `br` are followed by a space, the result is trimmed.

### Result

`IssueUtil.getDescriptionText` returns the text of a description as a reader sees it, built as briefed.

```ts
static getDescriptionText(html: string | null | undefined): string {
  if (!html) return '';
  // DOMParser builds an inert document: scripts do not run and resources do not load.
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style').forEach((el) => el.remove());
  doc.querySelectorAll(BLOCK_SELECTOR).forEach((el) => el.after(' '));
  return (doc.body.textContent ?? '').replace(/\u00a0/g, ' ').trim();
}
```

Quick functional check: `npx vitest run src/app/project/utils` passes; run by the gate (`npm test`).
Files touched: 2, briefed: 2

### Review findings

- **F1** (fixed) — `src/app/project/utils/issue.ts:24` — `&nbsp;` decodes to U+00A0 and a typed space does not match. Rated: reachable, benefit high, cost small, inside. Fix: U+00A0 is replaced with a space; entity test updated.
- **F2** (fixed) — `src/app/project/utils/issue.ts:24` — text of adjacent blocks runs together. Rated: reachable, benefit low, cost small, inside. Fix: a space is inserted after block elements and `br`, and the result is trimmed; test `separates the text of adjacent blocks`.
- **F3** (declined) — `src/app/project/utils/issue.spec.ts:26` — the `onerror` half of the AC-05 test cannot fail. Rated: theoretical, benefit low, cost small, inside. Reason: theoretical reach and low benefit.

### Quality result

```
src/app/project/utils/issue.ts: {"score":10.0,"review":[]}
src/app/project/utils/issue.spec.ts: {"score":10.0,"review":[]}
```

### Quality findings

none

### Files Modified

- `src/app/project/utils/issue.ts` (modified) — new `getDescriptionText`
- `src/app/project/utils/issue.spec.ts` (new) — unit tests
- `docs/work/fq-56/task-log/task-1-description-text.md` (new) — this log

### Test Evidence

- Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- No probes left.

### Acceptance Coverage

- T1-AC-01 passed — `removes tag names and attributes`
- T1-AC-02 passed — `keeps the text of formatted parts`
- T1-AC-03 passed — `returns an empty string for null, undefined and empty input`
- T1-AC-04 passed — `decodes entities`
- T1-AC-05 passed — `does not execute scripts or handlers and drops script content`

### Context for Next Task

`IssueUtil.getDescriptionText(html: string | null | undefined): string`. Task 2 matches the search term against it with `IssueUtil.searchString`.

