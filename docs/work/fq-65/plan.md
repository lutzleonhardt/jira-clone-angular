# Plan: Limit the title of an issue to 100 characters

Spec: https://github.com/lutzleonhardt/jira-clone-angular/issues/65

Scope: an issue title may not be longer than 100 characters, neither in the dialog for a new issue (`add-issue-modal`) nor in the detail view (`issue-title`). Tests run with `npm test` (vitest).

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

## Decisions

- **PD-01** — 2026-12-16 — A title longer than 100 characters is never cut silently: the field accepts the text and shows an error below it while the title is longer than 100 characters; the new-issue dialog cannot be submitted and the detail view does not save until the title fits. Tasks: 1, 2. Answers OQ-01. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349
- **PD-02** — 2026-12-16 — Below the title field, in the dialog and in the detail view, a counter such as `87/100` shows once the title has 80 characters or more. Tasks: 1, 2. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349
- **PD-03** — 2026-12-16 — The counter turns red once the title is longer than 100 characters, in the dialog and in the detail view; up to 100 it keeps its normal color. Tasks: 1, 2. From: https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793

## Open questions

- **OQ-02** — What does the detail view show for an existing issue whose title is already longer than 100 characters? Proposal: it shows the full title unchanged, with the error and the red counter below the field, and does not save on blur until the title is 100 characters or fewer. Tasks: 2.

## Task 1: Limit the title in the new-issue dialog

**Instructions**
- Add two constants to `ProjectConst`: the maximum title length (100) and the length from which the counter shows (80). Use them wherever the limits are needed.
- Do not set a `maxlength` attribute on the title input: text longer than 100 characters is accepted and never cut.
- The title form control gets a maximum-length validator with the limit, next to the existing no-whitespace validator. A form with a title longer than 100 characters is invalid, so the submit button is disabled and `submitForm` creates no issue.
- Below the title input show an error message (for example "The title can have at most 100 characters.") while the title is longer than 100 characters.
- Below the title input show a counter in the form `<length>/100` once the title has 80 characters or more, and not before. It stays visible above 100 and is shown in red (for example the Tailwind red text color) once the title is longer than 100 characters, in its normal color up to 100.
- Add tests: 100 characters valid, 101 invalid and not submitted, the error message only above 100, the counter only from 80 characters, red only above 100.

**Acceptance**
- **T1-AC-01** — Given the new-issue dialog, when the title has 100 characters, then the form is valid and the issue can be created.
- **T1-AC-02** — Given the new-issue dialog, when the title has 101 characters, then the text stays as typed, the form is invalid, an error is shown below the field and no issue is created.
- **T1-AC-03** — Given the new-issue dialog, when the title has 79 characters, then no counter shows; at 80 characters it shows `80/100`; at 87 it shows `87/100`.
- **T1-AC-05** — Given the new-issue dialog, when the title has 100 characters then the counter is not red, and at 101 characters it is red.
- **T1-AC-04** — Given a title of 101 or more characters that is shortened to 100, then the error disappears and the issue can be created. Contributes to XC-01.

**Quick functional check** — Run `npm test` for the add-issue-modal spec; the new cases pass.

**Key Locations**
- `src/app/project/config/const.ts` — `ProjectConst`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.ts` — `initForm`, `submitForm`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.html` — title `<input formControlName="title">`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.spec.ts` — the spec mocks `UntypedFormBuilder`; use a real `UntypedFormBuilder` for the new cases

**Key Discoveries**
- The title control is created as `title: ['', NoWhitespaceValidator()]`; the submit button is already disabled while `issueForm.invalid`.
- The existing spec builds the component by hand with a mocked form builder; its existing tests must stay green.
- The repository has no existing field-error markup or `maxlength` use; Tailwind has a `red` color for the error text.

## Task 2: Limit the title in the issue detail view

**Depends on:** Task 1

**Instructions**
- Do not set a `maxlength` attribute on the title textarea: text longer than 100 characters is accepted and never cut.
- The title control gets a maximum-length validator with `ProjectConst`'s title limit (added in Task 1).
- On blur, when the control is invalid because the title is longer than 100 characters, `ProjectService.updateIssue` is not called; the text stays in the field. A title of 100 characters or fewer is saved as before.
- Below the textarea show the same error message as in the dialog while the title is longer than 100 characters, and the counter `<length>/100` once the title has 80 characters or more, red once the title is longer than 100 characters, using the constant of Task 1.
- An existing issue whose title is already longer than 100 characters keeps its full title: the control starts with the whole title, nothing is cut when the issue opens, and the error and the red counter show at once. Blur on such an unchanged title does not save, as for any title above 100 characters.
- Add tests for `onBlur` (100 characters saved, 101 not saved), for the error, the counter and its red state, and for opening an issue with a 120-character title.

**Acceptance**
- **T2-AC-01** — Given the detail view of an issue, when the title has more than 100 characters, then the text stays as typed and an error is shown below the field.
- **T2-AC-02** — Given a title of more than 100 characters, when the field loses focus, then the issue is not saved.
- **T2-AC-03** — Given a title of 100 characters or fewer, when the field loses focus, then the issue is saved with the title unchanged.
- **T2-AC-05** — Given the detail view, when the title has 100 characters then the counter is not red, and at 101 characters it is red.
- **T2-AC-06** — Given an existing issue with a title of more than 100 characters, when its detail view opens, then the whole title is shown unchanged and the error shows below the field.
- **T2-AC-04** — Given the detail view, when the title has 80 characters or more, then a counter `<length>/100` shows below the field, and below 80 it does not. Contributes to XC-01.

**Quick functional check** — Run `npm test` for the issue-title spec; the new cases pass.

**Key Locations**
- `src/app/project/components/issues/issue-title/issue-title.component.ts` — `ngOnChanges`, `onBlur`
- `src/app/project/components/issues/issue-title/issue-title.component.html` — the `<textarea>`
- `src/app/project/components/issues/issue-title/issue-title.component.spec.ts`
- `src/app/project/config/const.ts` — `ProjectConst`

**Key Discoveries**
- `titleControl` is created as `new UntypedFormControl(this.issue.title)` in `ngOnChanges`.
- `issue-title` is used in `issue-detail.component.html`; the component is built by hand in its spec with a mocked `ProjectService`.

## Cross-Cutting Acceptance

- **XC-01** — No issue can get a title longer than 100 characters, whether it is created in the dialog or edited in the detail view. **Touches:** T1, T2.

## Comments read

- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780897349 — 2026-12-16 — PD-01, PD-02, Task 1, Task 2
- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7780898760 — 2026-12-16 — no change: approves the cut into two tasks
- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7781371793 — 2026-12-16 — PD-03, Task 1, Task 2
- https://github.com/lutzleonhardt/jira-clone-angular/issues/65#issuecomment-7784638693 — 2026-12-16 — OQ-02, Task 2
