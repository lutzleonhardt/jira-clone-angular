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

## Task 2.1: Add the selector `issueCountByStatus$` to `ProjectQuery`

**Instructions**

`ProjectQuery` has no selector that counts the issues per status. Add `issueCountByStatus$` to `ProjectQuery`: an observable that emits, on every change of the issue list, a record from `IssueStatus` to the number of all issues of that status. Every `IssueStatus` value is a key; a status without issues has the count 0. The count covers all issues of the project, independent of any board filter. The sidebar has no badges and is not touched.

**Acceptance**

- **T2.1-AC-01** — Given issues in several statuses, the selector emits for each status the number of issues with that status.
- **T2.1-AC-02** — Given no issue in a status, that status is still a key with the value 0; given an empty issue list, all statuses are 0.
- **T2.1-AC-03** — When the issue list changes (an issue added, removed or moved to another status), the selector emits the updated counts.

**Quick functional check** — Run a focused vitest test of `ProjectQuery` (`npx vitest run <spec path>`) that feeds a store with issues and reads the emitted record.

**Key Locations**

- `src/app/project/state/project/project.query.ts` — `ProjectQuery` (new member beside `issueByStatusSorted$`, built on `issues$`)
- `src/app/interface/issue.ts` — `IssueStatus` enum (BACKLOG, SELECTED, IN_PROGRESS, DONE)
- New: `src/app/project/state/project/project.query.spec.ts` (path is free)

**Key Discoveries**

- `ProjectQuery.issues$` is `this.select('issues')` on the Akita `ProjectStore`; tests in this repository use vitest (`vi.fn()`), e.g. `project.service.spec.ts`.
- The selector does not exist yet; the sidebar component has no badges.

## Task 2.2: Show "X of Y" in a column header when a filter hides issues

**Depends on:** Task 2.1

**Instructions**

The column header in the board list shows the number of visible issues next to the status name. `ProjectQuery.issueCountByStatus$` emits a record from `IssueStatus` to the count of all issues of that status, with 0 for a status without issues. Subscribe the board list to that selector and take Y from it for the column's status. When any filter (search term, user, only my issues, ignore resolved) hides at least one issue of that column, the header shows both numbers as "X of Y" (X visible, Y total of the column). When nothing is hidden it shows the plain count as today. The sidebar is not involved.

**Acceptance**

- **T2.2-AC-01** — Given a column with 5 issues and a filter that leaves 2 visible, the header shows "2 of 5".
- **T2.2-AC-02** — Given no filter hiding an issue of the column, the header shows only the count (e.g. "5").
- **T2.2-AC-03** — Given a filter that hides all issues of a column, the header shows "0 of N".
- **T2.2-AC-04** — Clearing the filter returns the header to the plain count.
- **T2.2-AC-05** — Y follows `issueCountByStatus$`: after an issue is added to or removed from the column, Y shows the new total.

**Quick functional check** — Run a focused component test of `BoardDndListComponent` with a filter applied and read the header text (`npx vitest run <spec path>`).

**Key Locations**

- `src/app/project/state/project/project.query.ts` — `ProjectQuery.issueCountByStatus$` (from task 2.1)
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.ts` — `BoardDndListComponent.issuesCount` getter, `ngOnInit` subscription (`combineLatest` of `issues$` and `FilterQuery.all$`)
- `src/app/project/components/board/board-dnd-list/board-dnd-list.component.html` — header `<span>` showing `issuesCount`
- New: `src/app/project/components/board/board-dnd-list/board-dnd-list.component.spec.ts` (path is free)

**Key Discoveries**

- `this.issues` holds the filtered list used for drag and drop, and must stay the filtered list.
- The span is lowercase-styled, so the text is "2 of 5".
- The component has the input `status`; the count for the column is the record entry of that status.

## Cross-Cutting Acceptance

- **XC-01** — Typing a term found only in a description on the board hides non-matching issues, and each column that lost issues shows "X of Y". **Touches:** T1, T2.1, T2.2.
