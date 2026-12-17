# docs-plan-creation

## 2026-12-14: created

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49312114958
- Own decisions:
  - Where the pure function lives → `src/app/interface/time-tracking.ts` → the spec names no place; the interface folder holds model code with specs.
  - What an invalid estimate does on blur → left to the task run, to be recorded → the spec only says valid values are saved.
  - Cut → five tasks (function, estimate field, section, dialog, card) → one goal each; the dialog depends on the section, the section on the function.
  - A dialog with a Cancel button and blocked save on invalid input → added → the spec names only "Done".
- Not planned: nothing; the dialog for a new issue and sums per column are excluded by the spec.

## 2026-12-16: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49915426956
- Own decisions: none
- Not planned: nothing.
- Task 1-5: kept as closed.
- Task 6: added; it changes the estimate field so that an invalid value stays and is marked, as in the dialog (PD-01). Task 2 is closed and stays as it is.
- Added the blocks `Decisions` and `Open questions` and the section `Comments read`. No AC text changed.

## 2026-12-16: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/49930146085
- Own decisions: none
- Not planned: the resolved thread on the card (estimate in bold) was left out as closed.
- Task 1-6: kept as closed.
- Task 7: added; saves the estimate only on change (PD-02).
- Task 8: added; an estimate of 0 counts as no estimate in the section (PD-03).
- Task 9: added; fixes the quoted class of the Cancel button (PD-04).
- No AC text changed.

## 2026-12-17: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50026926876
- Own decisions: none
- Not planned: nothing.
- Task 1-9: kept as closed.
- Task 10: added; the board card shows the time remaining (PD-05).
- No AC text changed.

## 2026-12-17: amended

- Run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/50179095700
- Own decisions: none
- Not planned: the resolved thread on the card (estimate in bold) was left out as closed.
- Task 1-10: kept as closed.
- Task 11: added; the "Time tracking" section becomes a real button (PD-06).
- No AC text changed.
