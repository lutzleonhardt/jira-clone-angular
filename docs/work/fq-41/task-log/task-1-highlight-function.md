---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49109473782
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Add a highlight function to IssueUtil

### Briefing

`IssueUtil` gets a static `highlight(text, term)` that returns the text as HTML with `<mark>` around each match of the trimmed term, case-insensitive. Task 2 will render it through `[innerHTML]`.

```ts
// before: only a boolean test
static searchString(str, searchString): boolean { /* trim + lowercase + includes */ }
// after: same rule, but returns HTML with the matches marked
static highlight(text, term): string {
  const re = new RegExp(escapeRegExp(term.trim()), 'gi');
  return text.split(re-matches) ... // text parts HTML-escaped, matches in <mark>
}
```

Quick functional check: `npx vitest run src/app/project/utils` runs the new spec; all cases pass. The gate runs the full suite.

Files planned: 2

### Own decisions

- D1: Plan said `<mark>` around matches → text outside and inside the marks is HTML-escaped as well, because the result goes through `[innerHTML]` and titles are user text; the term is regex-escaped so special characters match literally.
- D2: briefed `matchAll` → `RegExp.exec` loop → the build target lib has no `String.matchAll` (TS2550, first gate RED).

### Result

`IssueUtil.highlight(text, term)` escapes the text, and wraps each case-insensitive match of the trimmed, regex-escaped term in `<mark>`. A blank or missing term returns the escaped text; a missing text gives `''`.

```ts
const regex = new RegExp(trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
while ((match = regex.exec(source))) {
  result += IssueUtil.escapeHtml(source.slice(last, match.index));
  result += `<mark>${IssueUtil.escapeHtml(match[0])}</mark>`;
  last = match.index + match[0].length;
}
```

Quick functional check (`npx vitest run src/app/project/utils`) was run by the gate; green. Files touched: 2, briefed: 2.

### Review findings

none

### Files Modified

- `src/app/project/utils/issue.ts` (modified) — `highlight` and private `escapeHtml`
- `src/app/project/utils/issue.spec.ts` (new) — unit tests of `highlight`

### Test Evidence

- Gate: `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none` (first run RED on build, fixed per D2).
- No probes left.

### Acceptance Coverage

- T1-AC-01: passed — issue.spec.ts "marks a match in other letter case…"
- T1-AC-02: passed — "ignores whitespace around the term"
- T1-AC-03: passed — "highlights nothing for an empty, blank, null or undefined term"
- T1-AC-04: passed — "highlights every occurrence"

### Context for Next Task

`IssueUtil.highlight(text: string, term: string): string` returns escaped HTML safe for `[innerHTML]`; with no term it returns the escaped text, so the "Recent Issues" list may pass an empty term or skip it.
