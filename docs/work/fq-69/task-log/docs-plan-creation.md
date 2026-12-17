# docs-plan-creation

## 2026-12-17: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50117958316
- Own decisions: the star is stored as an optional `starred` flag on the issue, absent meaning no star → chosen so the sample data stays untouched → matches "no issue of the sample data has one"; two tasks (detail button with data flag, then card) → each lands as one commit.
- Not planned: none.

## 2026-12-17: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50120662006
- Own decisions: the star of an issue moved to Done is cleared in `ProjectService.updateIssue` → chosen over clearing in two callers → one place covers the status dropdown and drag and drop.
- Not planned: none.
- Task 1: changed (button hidden in Done, star cleared in the service; T1-AC-05 and T1-AC-06 added, no text changed).
- Task 2: changed (Key Discoveries only; criteria kept).

## 2026-12-17: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50170561039
- Own decisions: the review comment on the card is applied to the detail view getter as well → same `!!` pattern in the feature's own code → one consistent style.
- Not planned: none.
- Task 1, Task 2: kept as closed.
- Task 3: added (explicit comparison instead of `!!`; T3-AC-01 and T3-AC-02).
