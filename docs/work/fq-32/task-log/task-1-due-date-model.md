---
stage: task
task: 1
run: https://github.com/lutzleonhardt/jira-clone-angular/actions/runs/48664687091
gate: "FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none"
outcome: done
---
# Task 1: Add the due date to the issue model, an overdue rule and seed data

### Briefing
The issue model gets an optional `dueDate` (`yyyy-MM-dd`), a shared overdue rule and local-day string/Date converters, and the seed data gets due dates. Later tasks reuse the helpers.

```ts
// DateUtil: local calendar day, no UTC shift
static parseDay(day: string): Date      // 'yyyy-MM-dd' -> local midnight
static formatDay(date: Date): string    // Date -> 'yyyy-MM-dd'
// IssueUtil
static isOverdue(issue, today = new Date()): boolean // dueDate < today's day && status !== DONE
```

No runtime state. Quick check: `npm test`; the new helper specs pass.

Files planned: 6

### Own decisions
- D1: Key Locations name `date.ts`/`issue.ts` for helpers → both used: converters in `DateUtil`, overdue rule in `IssueUtil`; specs `date.spec.ts` and `issue.spec.ts` next to them.
- D2: Day comparison is done on the `yyyy-MM-dd` strings (lexicographic), valid for zero-padded ISO days.
- D3: Seed: 2 overdue open issues (3957, 9451), 1 Done with past due date (6527), 1 future (9631); the rest have none.

### Result
`JIssue.dueDate?` added; `DateUtil.parseDay/formatDay` and `IssueUtil.isOverdue` implemented with date-fns; seed data extended. Files touched: 6, briefed: 6.

### Files Modified
- `src/app/interface/issue.ts` (modified) — optional `dueDate`
- `src/app/project/utils/date.ts` (modified) — day converters
- `src/app/project/utils/issue.ts` (modified) — `isOverdue`
- `src/assets/data/project.json` (modified) — seed due dates
- `src/app/project/utils/date.spec.ts` (new) — converter tests
- `src/app/project/utils/issue.spec.ts` (new) — overdue and seed tests

### Test Evidence
- Gate (lint, tests, build): `FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none`
- `casefile check`: no checks

### Acceptance Coverage
- T1-AC-01: passed — issue.spec.ts
- T1-AC-02: passed — issue.spec.ts
- T1-AC-03: passed — date.spec.ts (round trip over many days)
- T1-AC-04: passed — issue.spec.ts seed test

### Context for Next Task
Use `DateUtil.parseDay(str)` / `DateUtil.formatDay(date)` for pickers and `IssueUtil.isOverdue(issue)` for card and filter. `dueDate` empty/absent means none.
