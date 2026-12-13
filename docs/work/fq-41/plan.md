# Plan: highlight the search term in search results

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/41

In the search drawer, each result shows its title with the parts that match the search term highlighted. Out of scope: highlighting in the description, and any change of which issues the search finds.

> The executing agent may adjust scope and ordering based on more
> up-to-date context discovered during implementation, as long as
> each task still satisfies the sizing rules of the plan. Every
> adjustment is recorded in the task log as an own decision.
>
> A task is closed by one commit with the subject `task-<N>: <title>`.
> It holds the code of the task and its log
> `docs/work/<scope>/task-log/task-{N}-{slug}.md`, where `<scope>` is
> derived from the current git branch. A task that cannot be finished
> gets no commit; its run reports why and proposes a changed plan.

## Task 1: Add a highlight function to IssueUtil

**Instructions**

Add a static function to `IssueUtil` that takes a text and a search term and returns the text as HTML, with `<mark>` around every part that matches the term. Find the matches with a regular expression built from the term.

Rules (they follow `IssueUtil.searchString`):
- The case of letters does not matter; the original case of the text is kept inside `<mark>`.
- Whitespace around the term is ignored (the term is trimmed).
- Characters with a meaning in a regular expression (`.`, `*`, `(` ...) in the term are taken literally.
- An empty or blank term, or a missing text or term (`null`/`undefined`), highlights nothing; a missing text gives an empty string.
- The result is used through `[innerHTML]`, so the text itself is HTML-escaped (`&`, `<`, `>`, `"`, `'`) and a title like `<b>x</b>` is shown literally; the escaping must not break matches (a term `a&b` matches the text `a&b`).

Add unit tests for the function (vitest, next to the existing specs; there is no spec for `IssueUtil` yet).

**Acceptance**
- T1-AC-01: Given a text and a term that occurs in it in other letter case, then every occurrence is wrapped in `<mark>` with the case of the text kept.
- T1-AC-02: Given a term with leading or trailing whitespace, then it highlights the same parts as the trimmed term.
- T1-AC-03: Given a term with regular-expression characters, then it matches them literally and never throws.
- T1-AC-04: Given an empty, blank, null or undefined term, then the text is returned without `<mark>`.
- T1-AC-05: Given a text with HTML characters, then they are escaped in the result, matches included.
- T1-AC-06: Given a term that occurs several times, then all occurrences are highlighted.

**Quick functional check**: run the new spec with `npx vitest run src/app/project/utils`; all cases pass.

**Key Locations**
- `src/app/project/utils/issue.ts`: `IssueUtil` (next to `IssueUtil.searchString`)
- New: `src/app/project/utils/issue.spec.ts`

**Key Discoveries**
- `searchString` lowercases and trims both sides and uses `includes`; the new function must find the same matches, so a title found by the search always shows at least one `<mark>`.
- `package.json` runs tests with `vitest run`.

## Task 2: Show highlighted titles in issue-result

Depends on: Task 1

**Instructions**

Let the component `issue-result` take the search term as an optional input and render the title through `[innerHTML]` with the HTML from the `IssueUtil` function of Task 1 (the function escapes the text; do not bypass Angular's sanitizer). The search drawer passes the current search term only to the `issue-result` of the list "Issues Result"; the list "Recent Issues" (shown without a term) passes none and keeps its title as plain text. Style `mark` in the component so the highlight is readable and fits the drawer. Without a term the title shows as before.

Add a component spec for `issue-result` (none exists).

**Acceptance**
- T2-AC-01: Given an issue and a search term, when the result renders, then the parts of the title that match the term are in `mark` elements.
- T2-AC-02: Given no term, then the title is shown unchanged, with no `mark` element.
- T2-AC-03: Given a title with HTML characters, then they show as text and no element is created from them.
- T2-AC-04: The "Recent Issues" list renders its titles without highlighting; the "Issues Result" list renders them with the current term.

**Quick functional check**: run the new spec with `npx vitest run src/app/project/components/search`; all cases pass.

**Key Locations**
- `src/app/project/components/search/issue-result/issue-result.component.ts`, `.html`, `.scss`: `IssueResultComponent`
- `src/app/project/components/search/search-drawer/search-drawer.component.html`: both `<issue-result>` uses (`results$` list and `recentIssues$` list)
- `src/app/project/components/search/search-drawer/search-drawer.component.ts`: `searchControl` holds the term
- New: `src/app/project/components/search/issue-result/issue-result.component.spec.ts`

**Key Discoveries**
- The drawer shows the "Issues Result" list only when `hasSearchTermInput` is true; results are found in title or description by `IssueUtil.searchString`, so a result may have no match in its title and then shows no `<mark>`.
- The search control value changes with a 50 ms debounce for results; pass `searchControl.value` to the input.
