# docs-plan-creation

## 2026-12-13: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49099577987
- Own decisions:
  - HTML escaping not stated in the spec → the function escapes the text before adding `<mark>` → the result goes through `[innerHTML]`, so titles with markup must not become elements.
  - Regex characters in the term not stated → taken literally → the search treats the term as plain text.
  - How the component gets the term not stated → optional input on `issue-result`, passed only by the "Issues Result" list → keeps "Recent Issues" unchanged.
  - Cut into two tasks: the util with tests, then the component with its wiring.
- Not planned: none.
