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

none

## Open questions

- **OQ-01** — What happens when text longer than 100 characters is pasted into a title field? Proposal: the browser's maxlength truncates it to 100 characters, and the stored title is never longer than 100. Tasks: 1, 2.

## Task 1: Limit the title in the new-issue dialog

**Instructions**
- Add a shared constant for the maximum title length (100) to `ProjectConst` and use it wherever the limit is needed.
- In the dialog for a new issue, the title input may not accept more than 100 characters: set the `maxlength` attribute of the title input from the constant.
- The title form control also gets a maximum-length validator with the same limit, so a form with a longer title is invalid and `submitForm` creates no issue for it. The existing no-whitespace validator stays.
- Add tests for the form: a title of 100 characters is valid, one of 101 is invalid and is not submitted.

**Acceptance**
- **T1-AC-01** — Given the new-issue dialog, when the title has 100 characters, then the form is valid and the issue can be created.
- **T1-AC-02** — Given the new-issue dialog, when the title has 101 characters, then the form is invalid and no issue is created.
- **T1-AC-03** — Given the new-issue dialog, when the user types or pastes more than 100 characters into the title input, then the input holds at most 100 characters. Contributes to XC-01.

**Quick functional check** — Run `npm test` for the add-issue-modal spec; the new cases for 100 and 101 characters pass.

**Key Locations**
- `src/app/project/config/const.ts` — `ProjectConst`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.ts` — `initForm`, `submitForm`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.html` — title `<input formControlName="title">`
- `src/app/project/components/add-issue-modal/add-issue-modal.component.spec.ts` — the spec mocks `UntypedFormBuilder`; use a real `UntypedFormBuilder` for the new cases

**Key Discoveries**
- The title control is created as `title: ['', NoWhitespaceValidator()]`.
- The existing spec builds the component by hand with a mocked form builder; its existing tests must stay green.

## Task 2: Limit the title in the issue detail view

**Depends on:** Task 1

**Instructions**
- The title textarea of the detail view may not accept more than 100 characters: set its `maxlength` from `ProjectConst`'s title limit.
- On blur, the title that is saved is never longer than 100 characters: a value longer than the limit is cut to its first 100 characters before `ProjectService.updateIssue` is called.
- Add tests for `onBlur`: a title of 100 characters is saved as it is, a longer one is saved cut to 100 characters.

**Acceptance**
- **T2-AC-01** — Given the detail view of an issue, when the user types or pastes more than 100 characters into the title, then the field holds at most 100 characters. Contributes to XC-01.
- **T2-AC-02** — Given a title value of more than 100 characters in the control, when the field loses focus, then the issue is saved with a title of exactly its first 100 characters.
- **T2-AC-03** — Given a title of 100 characters or fewer, when the field loses focus, then the issue is saved with the title unchanged.

**Quick functional check** — Run `npm test` for the issue-title spec; the new cases pass.

**Key Locations**
- `src/app/project/components/issues/issue-title/issue-title.component.ts` — `onBlur`
- `src/app/project/components/issues/issue-title/issue-title.component.html` — the `<textarea>`
- `src/app/project/components/issues/issue-title/issue-title.component.spec.ts`

**Key Discoveries**
- `issue-title` is used in `issue-detail.component.html`; the component is built by hand in its spec with a mocked `ProjectService`.
- Task 1 adds the constant in `ProjectConst`.

## Cross-Cutting Acceptance

- **XC-01** — No issue can get a title longer than 100 characters, whether it is created in the dialog or edited in the detail view. **Touches:** T1, T2.
