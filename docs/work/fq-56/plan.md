# Plan: search by the text of a description

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/56

The search drawer matches the term against the stored HTML of a description. The plan adds a function that returns the text a reader sees and makes the drawer search that text. Not in scope: the quick search above the board, highlighting of matches.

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

## Task 1: Add IssueUtil function returning the text of an HTML description

**Instructions**

Add a static function to `IssueUtil` that takes the HTML of an issue description and returns the text a reader sees, by removing the tags. Tag names and attributes (for example `strong`, `href`) must not appear in the result; the text inside formatted parts stays, so "Angular <strong>Jira</strong> clone" yields "Angular Jira clone". A null or undefined description yields an empty string. Decode HTML entities such as `&amp;` and `&nbsp;` to what a reader sees. The function must be safe for untrusted HTML: it must not execute scripts or load resources. Cover it with unit tests (vitest, a new spec file next to `issue.ts`). `IssueUtil.searchString` stays unchanged.

**Acceptance**

- **T1-AC-01** — Given a description with bold text or a link, the returned text contains neither tag names nor attributes.
- **T1-AC-02** — Given "Angular <strong>Jira</strong> clone", the result is "Angular Jira clone".
- **T1-AC-03** — Given null, undefined or an empty string, the result is an empty string.
- **T1-AC-04** — Given entities such as `&amp;`, the result holds the decoded character.
- **T1-AC-05** — Given markup with a script or an element with an event handler, nothing is executed.

**Quick functional check** — Run the new spec file with `npx vitest run src/app/project/utils`; all its tests pass.

**Key Locations**

- `src/app/project/utils/issue.ts`: class `IssueUtil`, next to `searchString`
- New: `src/app/project/utils/issue.spec.ts`

**Key Discoveries**

- `searchString(str, searchString)` lowercases both sides, trims them and uses `includes`; null is treated as ''.
- Existing spec files live next to their sources and run with `vitest run` (`npm test`).

## Task 2: Search the description text in the search drawer

Depends on: Task 1

**Instructions**

In `SearchDrawerComponent.ngOnInit` the filter matches the term against `issue.title` and against `issue.description` (stored HTML). Change the description match to use the text of the description from the new `IssueUtil` function of Task 1 (it removes the tags of the HTML). The title is still searched. The rule of `IssueUtil.searchString` stays: letter case does not matter and whitespace around the term is ignored. Add a unit test of the drawer's matching if the component can be tested with reasonable effort; otherwise move the matching into a small testable form. Do not change the quick search of the board (`board-dnd-list.component.ts`) and add no highlighting.

**Acceptance**

- **T2-AC-01** — Given an issue whose description has bold text or a link, a search for `strong` or `href` does not find it (unless title or text contains the term).
- **T2-AC-02** — Given a description "Angular <strong>Jira</strong> clone", a search for "Angular Jira clone" finds the issue.
- **T2-AC-03** — A search finds an issue by its title, ignoring case and whitespace around the term.
- **T2-AC-04** — A search matches the visible text of a description, ignoring case and whitespace around the term.

**Quick functional check** — Run `npx vitest run src/app/project/components/search`; the tests pass.

**Key Locations**

- `src/app/project/components/search/search-drawer/search-drawer.component.ts`: `SearchDrawerComponent.ngOnInit`
- `src/app/project/utils/issue.ts`: `IssueUtil`
- New: `src/app/project/components/search/search-drawer/search-drawer.component.spec.ts`

**Key Discoveries**

- Results come from `combineLatest([search$, this._projectQuery.issues$])`, filtered by `IssueUtil.searchString` on title and description.
- An empty term matches every issue, since `includes('')` is true.

## Cross-Cutting Acceptance

- **XC-01** — A search in the drawer never matches on tag names or attributes of a description, and matches the text across formatted parts. **Touches:** T1, T2.
