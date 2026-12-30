# docs-readme-playground

### Task

Replaced the README of the repository, which was still the one of the upstream project, with a page that says what the fork is: the playground of the factory, on an application of Trung Vo.

### Status

DONE

Documentation only. The new `README.md`, three entries of the register and this log landed as `3b36f84`, which is on `origin/master`. No independent review has been performed. The user read the new text and approved it.

After the push the "About" box of the fork got its new text and its topics, and the session looked at the start page on GitHub in the light and in the dark theme. Both show the note as a box, the drawing in the palette of the theme with every text legible, and the box with the new description, five topics and no homepage. The two screenshots of the look and this record are in the working tree and not committed.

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
- `docs/work/master/task-log/docs-readme-playground-github-light.png`, `docs-readme-playground-github-dark.png` (new) — the start page as GitHub shows it, in both themes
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

— session 2026-12-30, after the commit `3b36f84`

Decided by the user:

- **Commit, session archive, push, the "About" box and the look with one go-ahead,** given on the commit plan. The plan named the three files of the commit, the command for the box with its texts, and the record of the look as a second commit with a push of its own.

Made while recording:

- **The look was taken with a headless Chromium of the session on a temporary profile,** and not through the DevTools bridge as in Task 34.5. The profile of the bridge was held by a Chromium that another session had started, and the session stops no program it did not start. A temporary profile has no login.
- **The dark theme comes from the flag `--force-dark-mode`,** which sets the color scheme of the browser. The page has `data-color-mode="auto"` and followed it.
- **Each screenshot shows the whole page,** 1280 pixels wide, scaled to 960 and reduced to 128 colors, 258 and 294 kB.
- **"#69" in "What the fork changes in the application" stays plain text.** GitHub turns such a number into a link in an issue and in a comment, and not in a README. The link to the issue stands in the first list of the page.

### Review Focus

- **Behavior claims:**
  - The first lines of the start page say that the repository is a personal fork, that the application is the work of Trung Vo and that the fork is the playground of a factory. GitHub shows them as a box, and the "About" box next to them says the same: the look of 2026-12-30 on `3b36f84`, two screenshots next to this log.
  - Every relative link of the page leads to a path of the tree, and the two links to upstream lead to a commit and a file that exist there.
  - What the page says about the application holds for this fork: the two changes it lists are the only ones under `src/` since the fork point.
- **Plan deviations:** No plan (fix lane).
- **Assumptions / choices:**
  - "Approved" is read as the answer to the three places the session had named, which the user did not answer one by one.
  - The look stands for a visitor without a login in a headless Chromium on this machine, in a window 1280 pixels wide. No other browser, no other width, no phone and no login were tried.
- **Scope notes:**
  - State outside the repository changed. The "About" box of the fork has a new description, no homepage and five topics; before, it had the description and the homepage of upstream and no topic. The push published two commits: `9b8a0e1`, the plan of the fifth slice, and `3b36f84`; `origin/master` was at `9b97f89` before.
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

— session 2026-12-30, after the commit `3b36f84`

The two lines under "Not run" above are overtaken for the page on GitHub: it is pushed, and the look follows.

- `git push origin master`, outside the sandbox, which hides the SSH key → `9b97f89..3b36f84  master -> master`.
- `gh repo edit lutzleonhardt/jira-clone-angular` with the description, an empty homepage and five topics, outside the sandbox, where `gh` has its login. Read back with `gh api repos/lutzleonhardt/jira-clone-angular`: the description "Playground of a software factory: labeled issues become draft pull requests. Fork of trungvose/jira-clone-angular.", the homepage empty, the topics `agentic-workflows`, `coding-agents`, `gh-aw`, `github-copilot` and `software-factory`.

The look on GitHub, at `https://github.com/lutzleonhardt/jira-clone-angular` on `master` at `3b36f84`: Chromium 159.0.8154.112, `--headless=new`, outside the sandbox, on a temporary profile of its own per theme, in a window 1280 pixels wide. The page it got is marked `logged-out` and has `data-color-mode="auto"`.

| Theme | Flag | Background of the page | Palette of the drawing | Shown width of the drawing |
|---|---|---|---|---|
| light | none | `rgb(255, 255, 255)` | light | 838 px |
| dark | `--force-dark-mode` | `rgb(13, 17, 23)` | dark | 838 px |

- **The note** is drawn as a box with the title "Note": the page holds it as `markdown-alert markdown-alert-note`.
- **The drawing** is loaded from `/lutzleonhardt/jira-clone-angular/raw/master/.github/factory/label-flow.svg`, with the alternative text of the README. The session looked at it in both themes at the full size of the screenshot: the boxes, the pills, the arrows and the key are drawn, and every text is legible.
- **The "About" box** shows the new description and the five topics, and no link below them. The address of upstream's live demo does not occur in the page any more, neither in the box nor in the README.
- **The rest of the page:** the table, the two lists, the code block and the last paragraphs are drawn as written. Above the files GitHub says "forked from trungvose/jira-clone-angular" and "140 commits ahead".
- The two screenshots lie next to this log, the whole page each.

`casefile check` on the tree of the record → `no checks in …/docs/checks`, exit 0. No file but this log and the two screenshots changed after `3b36f84`.

Not run: the look with a login, in Firefox or Safari, at another width and on a phone.

Temporary probes: the screenshots at full size, their cuts, a copy of the page's DOM and the two browser profiles, in the scratch directory of the session, outside the repository. Nothing of it is in the tree.

### Open Issues

- Promoted: the page states no license for the part of the factory (→ improvements register)
- Promoted: the list of what the fork changes in the application is kept by hand (→ improvements register)
- Promoted: the issue templates of upstream are still offered on the fork (→ improvements register)

### Context for Next Task

What a later task builds on:

- The root README is the page of the playground. The README of the factory stays the page of the template: usage is written there, and the root page links it.
- The "About" box of the fork is set by hand. Its text belongs to the playground and to no script of the factory, so `bootstrap.sh` does not know it.
- A pull request of the factory that changes `src/` and is merged makes the section "What the fork changes in the application" wrong until it gets a line, with its sentence that nothing else differs.
- A new place for the plan, the results or the drawing breaks a link of the root README: it links `docs/work/master/plan.md`, `docs/work/fq-69/`, four files of `.github/factory/` and the drawing.

State:

- `origin/master` is at `3b36f84`; the record of the look is local and not committed.

Facts:

- GitHub draws `> [!NOTE]` in a README as a box, in both themes.
- A headless Chromium takes the look without the DevTools bridge: `chromium --headless=new --user-data-dir=<temporary directory> --window-size=1280,4700 --hide-scrollbars --virtual-time-budget=20000 --screenshot=<file> <address>`, with `--force-dark-mode` for the dark theme and `--dump-dom` in place of `--screenshot` for the page as text.

Gotchas:

- The profile of the DevTools bridge belongs to one client at a time. While another session holds it, the bridge of this one answers "The browser is already running".
- Chromium does not start inside the session sandbox, headless or not: it fails at a socket and at a read-only directory of its crash reports.

### Git State

`git diff --stat`, before the commit of the record:

```
 .../work/master/task-log/docs-readme-playground.md | 87 +++++++++++++++++-----
 1 file changed, 68 insertions(+), 19 deletions(-)
```

`git status --short -- README.md docs .github`:

```
 M docs/work/master/task-log/docs-readme-playground.md
?? docs/work/master/task-log/docs-readme-playground-github-dark.png
?? docs/work/master/task-log/docs-readme-playground-github-light.png
```

HEAD is `3b36f84`, "docs: mark the fork as the playground of the factory", level with `origin/master`; below it stands `9b8a0e1`, "docs: add the task plan of the fifth slice". Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles.

### Sessions

- claude-code 6186162b-416a-40f8-be71-67ee7741d5c8 (2026-12-30) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/6186162b-416a-40f8-be71-67ee7741d5c8.jsonl
