# docs-readme-playground

### Task

Replaced the README of the repository, which was still the one of the upstream project, with a page that says what the fork is: the playground of the factory, on an application of Trung Vo.

### Status

DONE

Documentation only: one file, `README.md`. No independent review has been performed. The user read the new text and approved it.

The page has not been seen on GitHub: it is not pushed. With the same word the user approved three steps that follow the commit and are not done yet: the push of `master`, a new text for the "About" box of the fork with its topics, and a look at the start page on GitHub in both themes.

### Root Cause

Not a defect. On 2026-12-30 the user said that the start page does not show what the repository is: a personal fork that serves as the playground of the factory. He asked for a proposal on how to mark it, and whether the drawing of the label flow should stand there.

What a visitor saw until now:

- **The README of upstream, unchanged since the fork started.** Its "I" is Trung Vo. It asks for donations to him, links his live demo, which is another build than this one, and its clone command clones upstream. The factory is not named.
- **The "About" box of GitHub** with the description and the homepage of upstream, and no topic.

Behind that page stand 139 commits since the fork point `20b50e9`, nearly all of them under `.github/` and `docs/`.

The session's reading of why the page matters now, which the user did not say: a talk on the factory is under review, a meetup is agreed and a demo video is planned, and all three send people to this page.

### Files Modified

- `README.md` (modified) — rewritten from 282 lines to 53. A note at the top says whose application this is and what the fork is for. Then: what the factory does in one paragraph, three links to start from, the drawing of the label flow, where things are, what the factory is built on, what the fork changes in the application, and how to run the application, with a link to the README of upstream and to `LICENSE`.
- `docs/improvements.md` (modified) — three entries added
- `docs/work/master/task-log/docs-readme-playground.md` (new) — this log

### Files Read (Context Only)

- `README.md` as it was, in full
- `.github/factory/README.md` in full; of `labels.md`, `results.md`, `models.md` and `gates.md` the head; `gates.conf` in full; `label-flow.svg`, its head and a rendering
- `docs/work/master/plan.md` — the preamble, the block of Task 1 and the headings of the tasks
- `docs/work/master/task-log/task-34.5-label-flow-as-built.md` in full; of `task-35-validation-fourth-slice.md` the head and the lines on the demo; the head of `docs-fourth-slice-plan.md`, for the form of a log without a task
- `git log` since the fork point, and `git diff --stat 20b50e9..HEAD` for `src/` and for the files of the root
- `package.json`, its scripts; `.nvmrc`, `LICENSE`, `.gitattributes`, `.github/FUNDING.yml`; the head of `.github/ISSUE_TEMPLATE/bug_report.md`; the two environment files and `project.service.ts`, for where the application gets its data
- GitHub, through the public API inside the sandbox: the repository entries of the fork and of `lutzleonhardt/casefile`, issue 69 and pull request 71, and at upstream the commit `20b50e9` with the README at that commit

### Key Decisions

Decided by the user:

- **The README is replaced, and the text of upstream does not stay below a note.** The session proposed both ways and recommended this one; the user answered "yes". Below a note the page would keep an "I" that is not the owner of the fork, with the call for donations, the live demo of another build and a clone command that fetches upstream. Rejected: the lean way, a note, one paragraph and the drawing on top, and below them the README of upstream under a heading that calls it unchanged.
- **The drawing of the label flow stands on the start page.** The idea was the user's; the session agreed.
- **The text as written,** with one word, "approved". The session had named three places for the user to take himself: the title "Software factory playground", the sentence that the factory "is meant as a template for other repositories", and that the page states the license of the application and none for the part of the factory.
- **Commit, push, the "About" box and the look, with the same word,** given on a plan that named the four steps and the new text of the box.

Made while writing:

- **The page belongs to the playground and stays short.** How to use the factory stands in `.github/factory/README.md`, which is to stay the page of the template, and is not repeated: the root README links there. Its first sentence is the first sentence of that page, word for word, so that both say the same.
- **The same file of the drawing, by its relative path.** No export as PNG and no copy: the drawing is made by hand, and a second version would have to be kept in step by hand. Not scaled down either: its labels are set in 11.5 pixels on a canvas 1030 wide, which is about 9 pixels in the text column of GitHub.
- **One paragraph and three links stand above the drawing.** It is about 1000 pixels high in the text column, and it shows the whole flow with "Paused at the cap" and "Blocked", which is a lot for a first look. Rejected: a second, simpler drawing for the start page, for the reason above.
- **No number that a later task makes wrong.** The page names no count of runs and no state of a slice; it links `results.md` and the plan.
- **The README of upstream is linked at the commit the fork started from, by the full hash,** and not kept as a file. Considered and rejected: the old text as a second file in the root, where its relative links would still hold.
- **What the fork changes in the application is read from the diff,** `git diff --stat 20b50e9..HEAD -- src`: the telemetry of Task 1 is gone, and pull request 71 added the star. The page says that nothing else under `src/` differs, and links the commit.
- **Two sentences that the proposal did not have,** shown to the user in the report before the approval: the issues and pull requests of the fork are the input and the output of factory runs, and a bug of the application belongs upstream.
- **"It is meant as a template", not "it is a template".** The user said on 2026-12-09 that the scripts are the template for new repositories, and the fifth slice plans the first copy. Task 40, which puts the values of a repository in one place, is not built.
- **`.github/FUNDING.yml` stays as it is.** The button it puts on the page names Trung Vo, whose application this is.
- **No section on the owner of the fork.** The note calls the fork personal, and the address of the page names the account.

No correction is recorded: no review ran, and the user changed nothing of what was written.

### Review Focus

- **Behavior claims:**
  - The first lines of the start page say that the repository is a personal fork, that the application is the work of Trung Vo and that the fork is the playground of a factory.
  - Every relative link of the page leads to a path of the tree, and the two links to upstream lead to a commit and a file that exist there.
  - What the page says about the application holds for this fork: the two changes it lists are the only ones under `src/` since the fork point.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - "Approved" is read as the answer to the three places the session had named, which the user did not answer one by one.
  - The note is written as an alert of GitHub, `> [!NOTE]`. That GitHub draws it as a colored box on the start page was not seen.
  - The drawing is expected to behave in the root README as in the README of the factory, where Task 34.5 looked at it in both themes: the same file, loaded by a relative path.
- **Scope notes:**
  - The text of upstream's README is no longer in the tree. It is reachable through the link at the fork point; `LICENSE` is unchanged.
  - Nothing under `.github/` and nothing under `src/` changed. The row of `label-flow.svg` in "Parts" of the factory README names the two pages of the template that show the drawing and not the root README, on purpose: that page is the playground's.
  - `docs/improvements.md`: three entries added.
- **Read next:**
  - `README.md`, the note and the paragraph below it — the claim of the page, in the words a visitor reads first.
  - `README.md`, "What the fork changes in the application", next to `git diff --stat 20b50e9..HEAD -- src` — the list is kept by hand.
  - `README.md`, the first row of "Where things are" — the sentence on the template is a public statement about the factory.

### Test Evidence

On 2026-12-30, in the session sandbox, on the final state of the file.

- The relative links of `README.md`, each tested with `[ -e <path> ]`: 13 targets, all exist — `docs/improvements.md`, `docs/work/fq-69/`, `docs/work/master/`, `docs/work/master/plan.md`, `.github/factory/` with `label-flow.svg`, `labels.md`, `models.md`, `README.md` and `results.md`, `.github/skills/`, `.github/workflows/` and `LICENSE`.
- `gh api repos/trungvose/jira-clone-angular/commits/20b50e9a1a4d9205af4641b66f544b81cd46873e` → the commit exists at upstream. The README at that commit has 14824 bytes there, as `git show 20b50e9:README.md | wc -c` has here, and `git diff --quiet 20b50e9 HEAD -- README.md` found no difference before the change: the link leads to the text this task replaced.
- `gh api` on the fork: issue 69, "Mark an issue with a star", is closed; pull request 71 is merged, with 6 commits.
- `git diff --stat 20b50e9..HEAD -- src package.json .npmrc e2e` → 21 files. They are the files of the telemetry that Task 1 removed, with the pin of the registry, and the files of the star: `interface/issue.ts`, the card and the detail view of an issue with their tests, and `project.service.ts` with its test.
- `rsvg-convert -w 1030 .github/factory/label-flow.svg` → the drawing in its dark palette, complete, with its key. The session looked at it.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.

Not run:

- The page on GitHub, in either theme: it is not pushed.
- The gate: no file under `src/` and no script changed.

Temporary probes: the rendering of the drawing, in the temporary directory of the session, outside the repository. Nothing of it is in the tree.

### Open Issues

- Promoted: the page states no license for the part of the factory (→ improvements register)
- Promoted: the list of what the fork changes in the application is kept by hand (→ improvements register)
- Promoted: the issue templates of upstream are still offered on the fork (→ improvements register)

### Context for Next Task

What stays to do in this piece of work, approved by the user and not done at the time of this log:

- The push of `master`. It publishes the commit of this change and `9b8a0e1`, the plan of the fifth slice, which is one commit ahead of `origin/master`.
- The "About" box of the fork. Proposed and approved: the description "Playground of a software factory: labeled issues become draft pull requests. Fork of trungvose/jira-clone-angular.", an empty homepage, and the topics `software-factory`, `agentic-workflows`, `coding-agents`, `github-copilot` and `gh-aw`. The text belongs to the playground and to no script of the factory.
- A look at the start page on GitHub in the light and in the dark theme, recorded in this log.

What a later task builds on:

- The root README is the page of the playground. The README of the factory stays the page of the template: usage is written there, and the root page links it.
- A pull request of the factory that changes `src/` and is merged makes the section "What the fork changes in the application" wrong until it gets a line, with its sentence that nothing else differs.
- A new place for the plan, the results or the drawing breaks a link of the root README: it links `docs/work/master/plan.md`, `docs/work/fq-69/`, four files of `.github/factory/` and the drawing.

### Git State

`git diff --stat`, before the entries of the register and this log:

```
 README.md | 299 ++++++++------------------------------------------------------
 1 file changed, 35 insertions(+), 264 deletions(-)
```

`git status --short -- README.md docs .github`, with them:

```
 M README.md
 M docs/improvements.md
?? docs/work/master/task-log/docs-readme-playground.md
```

HEAD is `9b8a0e1`, "docs: add the task plan of the fifth slice", one commit ahead of `origin/master`. Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code 6186162b-416a-40f8-be71-67ee7741d5c8 (2026-12-30) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/6186162b-416a-40f8-be71-67ee7741d5c8.jsonl
