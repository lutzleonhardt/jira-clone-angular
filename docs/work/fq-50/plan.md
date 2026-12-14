# Plan: chain fixture for issue #50

Throwaway plan for a live check of the task chain. Not for merging.

## Task 1: Count a missing estimate in the urgency score

**Instructions**

`IssueUrgencyUtil.score` in `src/app/project/utils/issue-urgency.ts` gets one more rule: an open bug of high or highest priority that has no assignee and was not updated for more than seven days counts 4 more when it has no estimate, which is an `estimate` of 0. Every other score stays as it is. Add a test for the new rule to `src/app/project/utils/issue-urgency.spec.ts`.

**Acceptance**
- T1-AC-01: For such an issue without an estimate, `score` returns 17; with an estimate of 3 it returns 13, as before.
- T1-AC-02: The existing tests of `issue-urgency.spec.ts` pass unchanged.

**Quick functional check**: `npx vitest run src/app/project/utils/issue-urgency.spec.ts` passes.

**Key Locations**
- `src/app/project/utils/issue-urgency.ts`: `IssueUrgencyUtil.score`
- `src/app/project/utils/issue-urgency.spec.ts`

**Key Discoveries**
- `score` adds its rules as nested conditions, one inside the other.
