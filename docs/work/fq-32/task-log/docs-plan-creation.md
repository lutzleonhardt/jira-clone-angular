# docs-plan-creation

## 2026-12-10: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48632306346
- Own decisions:
  - Storage format of the due date open → string `yyyy-MM-dd` → matches "calendar day without time" and avoids time-zone shifts.
  - Where the overdue rule lives open → one shared helper in Task 1 used by card, detail view and filter → keeps card and filter consistent.
  - Cut open → model/rule/seed first, then card, detail, dialog and filter as independent tasks depending only on Task 1 → each is one reviewable commit.
  - Red date in the detail view open → included as optional polish in Task 3 → spec only requires red on the card.
- Not planned: nothing; the whole spec is covered.
