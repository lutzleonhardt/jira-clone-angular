# Task 1 — Remove upstream telemetry

### Task

Remove the Sentry and Google Analytics reporting that the fork inherited from the upstream author, and pin the npm registry so that the lock file stays on the public registry.

### Status

DONE

All four acceptance criteria were checked on the final code. Independent review has not been performed. Nothing is committed and nothing is staged.

### Files Modified

- `.npmrc` (modified) — added `registry=https://registry.npmjs.org/`; the project setting overrides a different user-level default
- `package.json` (modified) — removed `@sentry/angular` and `@sentry/tracing`
- `package-lock.json` (modified) — 187 deleted lines: the 16 Sentry package entries; nothing added or re-resolved
- `src/main.ts` (modified) — removed `initSentry` and its call, the `ErrorHandler`, `Sentry.TraceService` and `APP_INITIALIZER` providers, and the imports they needed
- `src/index.prod.html` (modified) — removed the Tag Manager loader and the inline `gtag` bootstrap script
- `src/index.html` (modified) — removed the `var gtag;` stub script
- `src/app/core/services/google-analytics.service.ts` (deleted) — no caller left
- `src/app/core/services/google-analytics.service.spec.ts` (deleted) — tested the deleted service
- `src/app/app.component.ts` (modified) — removed the analytics injection, `handleGoogleAnalytics`, the router subscription, and the `Router` injection that only the subscription used
- `src/app/app.component.spec.ts` (modified) — removed the two analytics tests, the analytics and router mocks, the subscription assertion and the `environment.production` setup
- `src/app/project/pages/board/board.component.ts` (modified) — removed the analytics injection and `sendTwitterEventButton`
- `src/app/project/pages/board/board.component.html` (modified) — removed the `(click)` binding; the share link stays
- `docs/improvements.md` (modified) — one promoted item (`documentation.json`)
- `docs/work/master/task-log/task-1-remove-upstream-telemetry.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — preamble and the Task 1 block only
- `docs/work/master/task-log/docs-plan-creation.md` — registry and sandbox notes
- `src/app/app.component.html` — confirmed that the template uses `<router-outlet>` but not the injected `router`
- `angular.json` — production configuration, output path, `scripts` and `assets`
- `src/environments/environment.prod.ts`
- `tsconfig.json`, `eslint.config.js` — neither reports unused imports (`@typescript-eslint/no-unused-vars` is off), so unused imports were removed by hand
- `.nvmrc`

### Key Decisions

- **`Router` injection removed from `AppComponent`.** The task block lists the analytics injection, `handleGoogleAnalytics` and the subscription. After that, `public router: Router` has no consumer: the template uses only `<router-outlet>`, and the production build compiles without it. The user approved the removal in the briefing. Rejected alternative: keep a dead injection to stay literal to the task block.
- **No replacement error handler.** With the Sentry provider gone, Angular's default `ErrorHandler` applies again and logs to the console. A custom handler has no consumer.
- **Install order.** Pin first, then `npm uninstall`. `node_modules` was empty at the start, so the uninstall also installed the remaining 907 packages. A following `npm ci` served as the clean install, and a final `npm install` showed that an install on this machine does not rewrite the lock file.
- **Temporary npm cache.** All npm commands ran with `--cache "$TMPDIR/npm-cache"` because the user-level cache is not writable inside the agent sandbox. The cache location does not influence the lock file.
- **Scan pattern uses `\bgtag\b`.** A case-insensitive search for `gtag` matches `toStringTag` in three bundles (polyfills, a vendor chunk, the Quill script). The word-bounded pattern has no match.
- **Browser check through the DevTools MCP.** The build was served with `python3 -m http.server` outside the sandbox, because a sandboxed server is not reachable from the browser. The user approved this in the briefing.
- **`documentation.json` left untouched**, as the task block requires. It is tracked, not part of the build output, and still contains the DSN and the Analytics ID (8 matching lines).

No review finding or user correction occurred in this session.

### Review Focus

- **Behavior claims:**
  - The production build sends no request to a Sentry, Google Tag Manager or Google Analytics host on load or on in-app navigation.
  - Uncaught errors reach Angular's default `ErrorHandler` (console) instead of Sentry.
  - An install on a machine whose default registry is not the public one leaves every `resolved` URL on `registry.npmjs.org`.
- **Plan deviations:**
  - Task block: in `AppComponent` remove the service injection, `handleGoogleAnalytics` and the router subscription → additionally removed the `Router` injection and the `environment` import → both had no other use; approved by the user.
  - Task block: remove the matching tests and mock from the spec → additionally removed the `router` mock, the assertion `expect(router.events.subscribe).toHaveBeenCalled()` and `environment.production = true` → they asserted or prepared the removed subscription.
- **Assumptions / choices:**
  - "Clean dependency install" (T1-AC-03) is read as `npm ci` from the lock file.
  - "Loaded and navigated" (T1-AC-01) is read as: load `/`, follow the redirect to the board, switch to Project Settings and back through the sidebar.
- **Scope notes:**
  - `AppComponent` loses the public member `router`. No code in `src/` reads it.
  - `docs/improvements.md` gained one line.
  - Other references to the upstream author remain on purpose because they are not telemetry: the share and support links on the board, the Open Graph meta tags, and images loaded from `res.cloudinary.com`.
- **Read next:**
  - `src/main.ts`, the `providers` array — confirm that nothing else relied on the removed `APP_INITIALIZER` or `ErrorHandler` provider.
  - `src/app/app.component.spec.ts` — two tests remain; check that `should be able to set Loading` still asserts something worth keeping.
  - `package-lock.json` diff — deletions only, all under `node_modules/@sentry` and `node_modules/@sentry-internal`.

### Test Evidence

Baseline numbers (38 tests in 19 files) come from the plan. They were not re-run here, because `node_modules` was empty when the session started.

Registry and lock file:

- `npm config get registry` before the pin → a non-public registry; after the pin → `https://registry.npmjs.org/`.
- `npm uninstall @sentry/angular @sentry/tracing` → exit 0, `added 907 packages`.
- Package keys of the lock file compared with `HEAD`: 16 removed (all `@sentry/*` and `@sentry-internal/*`, including four nested `tslib` copies), 0 added, 1 changed (the root entry, which lost the two dependencies).
- `rg -o '"resolved": "https?://[^/]+' package-lock.json | sort | uniq -c` → `993 "resolved": "https://registry.npmjs.org` (1009 before, minus 16).
- `npm ci` → exit 0, `added 907 packages`; `find node_modules -maxdepth 2 -iname '*sentry*'` → no result.
- `npm install` afterwards → `up to date`; the SHA-256 of `package-lock.json` is identical before and after.

Checks on the final code, run after the last `npm ci`:

- `npx ng lint` → `All files pass linting.`
- `npx vitest run` → `Test Files 18 passed (18)`, `Tests 32 passed (32)`.
- `npx ng build --configuration production` → exit 0, initial total 1.02 MB. Warnings concern files this task did not touch: Sass `@import` deprecations, the style budget of `src/app/core/snow/snow.component.scss`, and the CommonJS module `quill-delta`.
- Build output scan: `rg -c -i --no-ignore 'sentry|googletagmanager|google-analytics|<analytics-id>|\bgtag\b|<dsn-key>|ingest\.' dist/` → no match in 27 files. The two literal values were taken from the removed code at `20b50e9`.
- `casefile check` → `no checks in docs/checks`, exit 0.

Manual browser check (Chromium through the DevTools MCP, production build served on `127.0.0.1:4300`):

- Loaded `/`, redirected to `/project/board`; the board rendered with its four columns.
- Sidebar: Project Settings (form rendered), then Kanban Board again.
- Network list including preserved requests: 24 requests, 14 to `127.0.0.1:4300` and 10 to `res.cloudinary.com` (images). None to a Sentry, Tag Manager or Analytics host.
- Console: no error or warning.

Temporary probes: the HTTP server was stopped and the browser tab closed. No probe file was written into the repository; `dist/` and `node_modules/` are git-ignored.

### Acceptance Coverage

- **T1-AC-01** — partial: verified manually in the browser check above, with a clean result. No automated test guards it.
- **T1-AC-02** — passed: build output scan, no match in 27 files.
- **T1-AC-03** — passed: `npm ci` installs 907 packages, none of them a Sentry package; the lock file has no Sentry entry.
- **T1-AC-04** — passed: this machine's default registry is not the public one; after uninstall, `npm ci` and `npm install`, all 993 `resolved` URLs point to `registry.npmjs.org`.

### Open Issues

- Promoted: `documentation.json` is a stale export that still contains the Sentry DSN and the Analytics ID (→ improvements register)

### Context for Next Task

- New baseline: `npx ng lint` passes, `npx vitest run` reports 32 tests in 18 files, `npx ng build --configuration production` passes with the three warning groups named under Test Evidence.
- `node_modules` is installed from the public registry. Inside the agent sandbox npm needs `--cache "$TMPDIR/npm-cache"`; outside it plain `npm ci` works.
- The production build lands in `dist/browser`. `python3 -m http.server 4300 --bind 127.0.0.1 -d dist/browser` serves it; start at `/`, because the server has no fallback for deep links such as `/project/board`.
- A server started inside the sandbox is not reachable from the browser MCP; start it outside the sandbox.
- At runtime the app contacts one third-party host, `res.cloudinary.com`, for images referenced in `src/assets/data/*.json` and in the sidebar template.
- A case-insensitive search for `gtag` in the bundles needs word boundaries (see Key Decisions).
- Inside the sandbox `git status` lists placeholder dotfiles and `.claude/`. They are not part of the change set and must not be staged.

### Git State

```
$ git diff --stat
 .npmrc                                             |   1 +
 docs/improvements.md                               |   1 +
 package-lock.json                                  | 187 ---------------------
 package.json                                       |   2 -
 src/app/app.component.spec.ts                      |  28 +--
 src/app/app.component.ts                           |  18 +-
 .../core/services/google-analytics.service.spec.ts |  44 -----
 src/app/core/services/google-analytics.service.ts  |  37 ----
 src/app/project/pages/board/board.component.html   |   1 -
 src/app/project/pages/board/board.component.ts     |   7 -
 src/index.html                                     |   3 -
 src/index.prod.html                                |   8 -
 src/main.ts                                        |  32 +---
 13 files changed, 7 insertions(+), 362 deletions(-)

$ git status --short -- .npmrc package.json package-lock.json src docs
 M .npmrc
 M docs/improvements.md
 M package-lock.json
 M package.json
 M src/app/app.component.spec.ts
 M src/app/app.component.ts
 D src/app/core/services/google-analytics.service.spec.ts
 D src/app/core/services/google-analytics.service.ts
 M src/app/project/pages/board/board.component.html
 M src/app/project/pages/board/board.component.ts
 M src/index.html
 M src/index.prod.html
 M src/main.ts
?? docs/work/master/task-log/task-1-remove-upstream-telemetry.md
```

HEAD is `e4771c0`. Nothing is staged. The unfiltered status additionally lists the sandbox placeholders named under Context for Next Task.

### Sessions

- claude-code 6e8cb981-2316-42b9-9433-b938de5b1c67 (2026-11-26) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/6e8cb981-2316-42b9-9433-b938de5b1c67.jsonl
