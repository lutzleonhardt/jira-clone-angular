# docs-plan-creation

## 2026-12-11: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48762077029
- Own decisions:
  - Where "the rule lives in one place" → a static helper beside `IssueUtil.searchString` → the existing shared util already holds the string matching.
  - What "Y" in "X of Y" counts → all issues of the column status before the board filter → the spec says the header shows hidden issues of the column.
  - Cut → two tasks (rule, then header) → separate goals, each reviewable alone.
- Not planned: nothing; the whole spec is planned.

## 2026-12-11: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48767373524
- Own decisions:
  - Where the per-status count is tested → a new `project.query.spec.ts` → the selector is a new behavior of its own task.
- Not planned: nothing; the whole spec is planned.
- Task 1: kept as closed (log tracked).
- Task 2: removed (blocked; the selector it assumed does not exist).
- Task 2.1: added (selector `issueCountByStatus$`); new ACs T2.1-AC-01..03.
- Task 2.2: added (header "X of Y", Y from the selector); new ACs T2.2-AC-01..05. T2-AC-01..05 left as gaps; the sidebar-badge criterion was dropped.
- XC-01: `Touches` changed from T1, T2 to T1, T2.1, T2.2.
