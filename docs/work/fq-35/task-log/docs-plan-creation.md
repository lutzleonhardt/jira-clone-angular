# docs-plan-creation

## 2026-12-11: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48762077029
- Own decisions:
  - Where "the rule lives in one place" → a static helper beside `IssueUtil.searchString` → the existing shared util already holds the string matching.
  - What "Y" in "X of Y" counts → all issues of the column status before the board filter → the spec says the header shows hidden issues of the column.
  - Cut → two tasks (rule, then header) → separate goals, each reviewable alone.
- Not planned: nothing; the whole spec is planned.
