# docs-plan-creation

## 2026-12-10: created

Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48591312683

Own decisions:

- Labels are project data: `labels: JLabel[]` on the project (`{id, name, color}`), issues reference them by `labelIds`. The spec leaves the storage open.
- `labelIds` is optional on `JIssue`; a missing value means no labels.
- The seed data gets five labels and `labelIds` on several issues, chosen by the implementer.
- A reusable `label-chip` component is created in Task 2; Tasks 3 and 5 reuse it when it has landed. Each task depends on Task 1 only, so the order of 2–5 is free.
- Filter rule: OR among chosen labels, AND with the existing filters; issues without labels are hidden while labels are chosen.
- The label choice in the filter bar is a row of clickable chips; the detail view uses a dropdown like assignees; the dialog uses a multi-select like assignees.
- Managing the label list itself (create, rename, delete) is not part of the spec and not planned.
- The branch has one earlier `task-` commit on a different scope; no sizing history applies.
