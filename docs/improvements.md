# Improvements register

- [ ] Align `docs/specs/playground-first-slice.md` with the approved plan: duplicate label events are dropped instead of queued, and status labels are written by deterministic workflow jobs instead of agent-requested safe outputs — from task docs-plan-creation, scope master · source: wrap-up
- [ ] Delete or regenerate the tracked Compodoc export `documentation.json`: it is stale and still contains the removed Sentry DSN and Google Analytics ID — from task 1, scope master · source: wrap-up
- [ ] Run the gate's self-test automatically (`node --test .github/factory/gates.test.mjs`): neither `npm test` nor a workflow runs it today — from task 2, scope master · source: wrap-up
- [ ] Cover `.github/factory/*.mjs` with linting and formatting: `ng lint` only checks `src/`, and Prettier is not installed, so the gate was formatted by hand — from task 2, scope master · source: wrap-up
- [ ] Reduce the warnings of the production build (Sass `@import` deprecations, the style budget of `snow.component.scss`, CommonJS `quill-delta`): they make up about two thirds of the roughly 480 lines of a gate log — from task 2, scope master · source: wrap-up
- [ ] Update the bootstrap entry of `docs/specs/playground-first-slice.md`: it describes a label-only script, while `.github/factory/bootstrap.sh` also enables issues and sets the Actions workflow permission — from task 3, scope master · source: wrap-up
- [ ] Set an explicit `max-daily-ai-credits` for `factory-implement` and verify that exceeding it files no issue: the compiled default is 5000 credits per workflow in 24 hours, and the gh-aw documentation says the guardrail creates an issue — from task 4, scope master · source: wrap-up
- [ ] Consider `sha_pinning_required` for Actions in `.github/factory/bootstrap.sh`: GitHub would then reject a workflow whose actions are not pinned to a commit SHA, in addition to the compiler's pins — from task 4, scope master · source: wrap-up
