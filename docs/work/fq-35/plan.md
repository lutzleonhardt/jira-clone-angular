# Plan: Board search matches descriptions, column header shows hidden issues

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/35

Scope: the quick search on the board finds issues by title or description by the same rule as the search drawer, and a column header shows "X of Y" when a filter hides issues of that column.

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

## Task 1: Share one issue search rule between board and search drawer

**Instructions**

The search drawer matches an issue when its title OR its description contains the search term (case-insensitive, trimmed, via `IssueUtil.searchString`). The board quick search matches the title only. Put the rule "title or description matches the term" in one place (a static helper next to `IssueUtil.searchString`) and use it in both the search drawer and the board column filter, so neither repeats the rule. An empty or missing term matches every issue on the board (as today); the drawer behavior stays unchanged. A missing description must not throw.

**Acceptance**

- **T1-AC-01** — Given a board filter term that occurs only in an issue's description, when the board filters, then that issue stays visible.
- **T1-AC-02** — Given a term that occurs only in an issue's title, then the issue stays visible; given a term in neither, it is hidden.
- **T1-AC-03** — Given an issue without a description, filtering by a term never fails and matches by title only.
- **T1-AC-04** — The search drawer returns the same issues as before for any term, and the matching rule exists in exactly one place used by both.

**Quick functional check** — Run a focused vitest test of the helper and of the board column filter (`npx vitest run <spec path>`); it expects description-only matches to be kept.

**Key Locations**

- `src/app/project/utils/issue.ts` — `IssueUtil.searchString` (new helper beside it)
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` — `BoardDndListComponent.filterIssues`
- `src/app/project/components/search/search-drawer/search-drawer.component.ts` — `SearchDrawerComponent.ngOnInit` (`results$` filter)
- New: `src/app/project/utils/issue.spec.ts` (path is free)

**Key Discoveries**

- `JIssue.description` may be undefined/empty; `IssueUtil.searchString` already coalesces to `''`.
- `filterIssues` combines the term with user, "only my issues" and "ignore resolved" filters; only the term check changes.
- Tests run with `npm test` (vitest).

## Task 2: Show "X of Y" in a column header when a filter hides issues

**Depends on:** Task 1

**Instructions**

The column header in the board list shows the number of visible issues next to the status name. `ProjectQuery` already counts the issues of every status in its selector `issueCountByStatus$`, which the sidebar reads for its badges: it emits a record from `IssueStatus` to the count of all issues of that status, a status without issues included. Subscribe the board list to that selector and take Y from it. When any filter (search term, user, only my issues, ignore resolved) hides at least one issue of that column, the header shows both numbers as "X of Y" (X visible, Y the count the selector gives for the column's status). When nothing is hidden it shows the plain count as today.

**Acceptance**

- **T2-AC-01** — Given a column with 5 issues and a filter that leaves 2 visible, the header shows "2 of 5".
- **T2-AC-02** — Given no filter hiding an issue of the column, the header shows only the count (e.g. "5").
- **T2-AC-03** — Given a filter that hides all issues of a column, the header shows "0 of N".
- **T2-AC-04** — Clearing the filter returns the header to the plain count.
- **T2-AC-05** — Y is the value `issueCountByStatus$` emits for the column's status: the header and the badge of the sidebar show the same total after every change of the issue list.

**Quick functional check** — Run a focused component test of `BoardDndListComponent` with a filter applied and read the header text (`npx vitest run <spec path>`).

**Key Locations**

- `src/app/project/state/project/project.query.ts` — `ProjectQuery.issueCountByStatus$`
- `src/app/project/components/navigation/sidebar/sidebar.component.ts` — how the sidebar reads the selector for its badges
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` — `issuesCount` getter, `ngOnInit` subscription
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.html` — header `<span>` showing `issuesCount`
- New: `src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts` (path is free)

**Key Discoveries**

- `issueCountByStatus$` emits one record per change of the issue list, with every `IssueStatus` as a key.
- `this.issues` holds the filtered list used for drag and drop, and must stay the filtered list.
- The span is lowercase-styled, so the text is "2 of 5".

## Cross-Cutting Acceptance

- **XC-01** — Typing a term found only in a description on the board hides non-matching issues, and each column that lost issues shows "X of Y". **Touches:** T1, T2.
