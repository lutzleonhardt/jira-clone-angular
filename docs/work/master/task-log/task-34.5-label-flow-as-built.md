# Task 34.5 — Draw the label flow as it is built

### Task

Draw the label flow of the factory as it is built, as one SVG under `.github/factory/`, and show it in `labels.md` in place of the Mermaid diagram and in the README of the factory.

### Status

DONE

All six instructions of the block are done. The drawing, the two documents and the register landed as `14ce5ca`, which is on `origin/master`. After the push the session looked at `labels.md` and at the README of the factory on GitHub, in the light and in the dark theme: both show the drawing, in the palette of the theme, and every text is legible. The Mermaid diagram of `gates.md` had been looked at before the commit, in both themes. The four screenshots of the look and this record are in the working tree and not committed.

During the task the user decided that the factory gets no spec stage. The design page lost the stage in this session, and the register entry on the spec of that stage is closed; see Key Decisions. No independent review has been performed.

### Files Modified

- `.github/factory/label-flow.svg` (new) — the drawing: the stations of an issue, the runs between them, the commands on the arrows a human starts, the status label of each station, and a key with three notes; the dark palette as the default and the light one behind `prefers-color-scheme: light`
- `.github/factory/labels.md` (modified) — the image and one paragraph below the table of the labels, before "What a command starts"; the Mermaid diagram of "Status of an issue" is removed
- `.github/factory/README.md` (modified) — the image in "Labels"; a row for `label-flow.svg` in "Parts"
- `docs/improvements.md` (modified) — three entries closed, those of Task 6 on the diagrams never seen rendered, of Task 10 on the drawn diagram and of Task 12.1 on the spec of a spec stage; three entries added
- `docs/work/master/task-log/task-34.5-gates-light.png`, `task-34.5-gates-dark.png` (new) — the Mermaid diagram of `gates.md` as GitHub draws it, in both themes
- `docs/work/master/task-log/task-34.5-github-readme-light.png`, `task-34.5-github-readme-dark.png`, `task-34.5-github-labels-light.png`, `task-34.5-github-labels-dark.png` (new) — the drawing as GitHub shows it in the README of the factory and in `labels.md`, in both themes
- `docs/work/master/task-log/task-34.5-label-flow-as-built.md` (new) — this log

### Files Read (Context Only)

- `docs/work/master/plan.md` — the preamble and the block of Task 34.5; the headings of the tasks
- `docs/work/master/task-log/task-34-screenshots-in-description.md` in full, as the predecessor; of `task-10-workflow-on-transition-script.md` the Key Decisions; by search single lines of the logs of Tasks 2, 6, 19.2 and 27.6 and of `docs-fourth-slice-plan.md`, on diagrams
- `.github/factory/labels.md` and `.github/factory/transitions.mjs` in full; of `.github/factory/README.md` the sections "Starting a run", "Planning an issue", "After a blocked task run", "Labels" and "Parts"; of `gates.md` the Mermaid block; of `docs/improvements.md` the entries on diagrams and on the spec stage
- The design page "Factory label flow", an artifact of the user, in its version of 2026-12-08, in full; a screenshot of it in the dark theme, which the user sent
- On GitHub, without a login: the page of `.github/factory/gates.md` on `master`

### Key Decisions

Decided by the user:

- **The colors and the style of the design page, as its dark rendering shows them.** The user answered the briefing with a screenshot of the page in the dark theme and the words "in this color and style". The session took that as the go-ahead on the three recommendations of the briefing as well: one file for both themes, a note in the key in place of a station for a plan that names no task, and the image at the top of `labels.md`.
- **The factory gets no spec stage.** The report of the task listed what the design page shows and the factory does not have, the spec stage first. The user's answer: `factory:spec` will not exist and can be struck, because the issue itself is the spec. What followed in this session:
  - The design page has no spec run, no station "Spec ready" and no `factory:spec` any more: its diagram, its texts and its tables. Its note "Planned with the charter", which had the factory write "the spec comment" in place of an implementation, went with them, and the user was told so.
  - The register entry of Task 12.1, which wanted the spec of that stage as a file on the work branch, is closed without a change.
  - Not touched: the specs of the second and third slice, which name the stage as a later step, and the design document of the repository `software-factory`. The register has an entry.

Made while building:

- **Dark is the default palette, and light stands behind `@media (prefers-color-scheme: light)`.** The briefing had it the other way round. A renderer that does not evaluate the media query then draws what the user asked for; `rsvg-convert` is one.
- **One file with an opaque surface.** Where the theme of the page and the preference of the viewer differ, a card in the other palette stands on the page, and it stays legible. Rejected: two files through `<picture>`, which follow the theme of GitHub and have to be kept in step; a transparent background, whose text is lost on a page of the other theme.
- **The colors are plain values per class, written once per palette,** and no custom properties. Whether `rsvg-convert` resolves `var()` was not tried.
- **System fonts.** GitHub shows an SVG of a repository as an image, and an image loads no font from another host. The pills are sized for a monospace font of 0.6 em per character.
- **The chain is one frame around its three runs, and every `factory:implement` ends at the frame.** Which run a command starts there is decided by the unread comments and the open tasks, so each run says in its box when it runs. An arrow of the factory starts at the run that ends.
- **`factory:plan` after a comment is a sign at four stations and no arrow:** "Plan waits", "Paused at the cap", "Blocked" and "Waits for review" carry the redo sign of the design page, and the key says what it means. The way back from a finished pull request through `factory:implement` is an arrow, because the table has a run of its own for it.
- **A pull request without a plan is a station of its own,** at the end of the single-task path, with the words "both commands are rejected".
- **Named in the key and not drawn:** a plan run and a single-task run that end blocked, and the commands the factory rejects on a plan without an open task and on a plan that names no task.
- **Not in the drawing at all:** a plan run that ends without a new commit, a feedback run on a plan that names no task, and a status label that is stuck. The tables of `labels.md` hold them.
- **The key and its notes are part of the image,** so that it stands alone in the README and in the demo. `labels.md` adds one paragraph below it, the README nothing.
- **A row in "Parts" of the README says that the drawing is made by hand and changes with the flow.** Nothing compares the two; the register has the entry. Rejected for this task: a script that checks the SVG against `transitions.mjs`.
- **The register entry of Task 6 is closed before the push.** `gates.md` is on GitHub already, so its diagram could be looked at; the Mermaid diagram of `labels.md` is gone without ever having been seen rendered.
- **The design page was changed in three versions,** the diagram, then the texts and tables, then one count: "a fourth command" became "a third command". Everything below the removed stations moved up by the height of two rows. The geometry was checked on a local copy of the diagram before the change.
- **No test was added.** The task adds a drawing and changes documents; no script changed.

No correction is recorded: no review ran, and the user corrected nothing that had been built.

— session 2026-12-17, after the commit `14ce5ca`

Decided by the user:

- **Commit, session archive, push and the look on GitHub with one go-ahead,** given on the commit plan, which named the four steps. The look changes nothing on the fork: no label, no comment and no run.

Made while recording:

- **The look was taken without a login,** where GitHub follows the color scheme of the browser, and the scheme was emulated. One more look answered what the briefing had left open, a theme of GitHub that differs from the scheme of the system: with the theme of the page forced to dark under a light scheme, the drawing showed its dark palette. In Chromium the media query of the image follows the theme of the page.
- **The SVG keeps its `viewBox` alone, without `width` and `height`.** GitHub then shows it as wide as the text column, 1006 and 846 pixels in the two windows of the look. An image with a fixed width would stay at that width in a wider column.
- **The screenshots are scaled to 960 pixels and reduced to 128 colors,** 60 to 90 kB each. Their texts stay legible.

### Review Focus

- **Behavior claims:**
  - `labels.md` and the README of the factory show the drawing on GitHub, in the palette of the theme of the page and legible in both: the look of 2026-12-17 on `14ce5ca`, four screenshots next to this log.
  - Every row and every command of the table "What a command starts" can be followed on the drawing; Acceptance Coverage has the trace.
  - The drawing names no spec run, no step mode, no review run for the whole pull request and no run that marks a pull request as ready.
- **Plan deviations:**
  - Instruction 1, "the user hands over that page or a picture of it" → the session found the page among the artifacts of the user and read it; the user then sent a screenshot and the link.
  - Instruction 2, the list of stations → one station more, "pull request without a plan", and a note in the key for a plan that names no task → T34.5-AC-01 asks for every row of the table.
  - Instruction 2, "the loops at the stations where the built flow has them" → a sign with a line of the key for `factory:plan`, an arrow for `factory:implement` from a finished pull request.
  - Instruction 4, "in place of the Mermaid diagram of the flow" → the image stands before "What a command starts" and the Mermaid diagram of "Status of an issue" is removed → the table is read next to the image.
  - Instruction 6, two entries to close → three closed, the third after the decision on the spec stage; the user was told what the design page shows differently and decided on one point, which the page follows.
  - Key Locations, `decideCommand` → the function is `decideStart`.
  - Size: the briefing named 4 files → 4, with six screenshots and this log on top, in two commits.
- **Assumptions / choices:**
  - "In this color and style" is read as the go-ahead on the recommendations of the briefing, which the user did not answer one by one.
  - "You can strike it" is read as: strike the spec stage from the design page and from the register. The user named no place.
  - The look stands for a visitor without a login in Chromium on this machine. No other browser, no other fonts and no login were tried.
- **Scope notes:**
  - State outside the repository changed: the artifact "Factory label flow" has three new versions, `1797517737-7c41`, `1797517751-780c` and `1797517763-b00e`, and is visible to its owner only, as before. The session saved a memory note on the decision against a spec stage.
  - The push published `14ce5ca`; `origin/master` was at `6963d80` before. Nothing else changed on the fork.
  - `labels.md` lost its only diagram of the status labels. What its edges said stands in the tables "How a plan run ends", "How a feedback run ends", "How a task run ends" and "How a closing run ends", in "What a command starts" and in "Commands that are ignored".
  - `docs/improvements.md`: three entries closed, three added.
- **Read next:**
  - `.github/factory/labels.md` on GitHub, the drawing next to the table "What a command starts" — the trace of T34.5-AC-01 was made by hand.
  - `.github/factory/label-flow.svg`, the last three `<text>` lines of the key — the wording of what the drawing leaves out.
  - `.github/factory/labels.md`, the head of "Status of an issue" — the section now starts with its text.

### Test Evidence

On 2026-12-17, in the session sandbox unless a line says otherwise, on the final state of the files.

- `xmllint --noout .github/factory/label-flow.svg` → no output, exit 0.
- A search of the SVG for `<script`, `xlink`, `<image`, `<foreignObject`, `@import` and an address of another host → no hit; its one address is the namespace `http://www.w3.org/2000/svg`.
- Counts of `grep -c` in the SVG: `factory:plan` 4, `factory:implement` 9, `factory-status:running` 3, `factory-status:your-turn` 4, `factory-status:blocked` 1, `factory-status:review` 4; one line each for "Plan run", "Single-task run", "Feedback run", "Task run", "Closing run", "New issue" and "Merged"; two each for "Plan waits", "Paused at the cap", "Blocked" and "Waits for review".
- A search of the SVG, case ignored, for `factory:spec`, `factory:step`, "spec run", "spec ready", "step mode" and "review run" → no hit.
- `rsvg-convert -w 1030 .github/factory/label-flow.svg` → an image in the dark palette. A temporary copy with the media block unwrapped → the light palette. The session looked at both: every text stands inside its box, no label lies on a line or on another label, and the key is complete.
- Chromium through the DevTools bridge, outside the sandbox: a temporary page that shows the SVG as an `<img>` 948 pixels wide, on a background that follows the color scheme. With the scheme emulated as dark the drawing shows the dark palette, with light the light one; in both every text is legible.
- `gates.md` on GitHub, `https://github.com/lutzleonhardt/jira-clone-angular/blob/master/.github/factory/gates.md`, in that Chromium, without a login: the page has `data-color-mode="auto"`, so the emulated scheme sets its theme. In the light and in the dark theme GitHub draws the diagram of "How a run proceeds" with all its nodes, from `gates.sh` to "Count the results, print the verdict line", and its edge labels are legible; in the dark theme the frame of the diagram is loaded with `color_mode=dark`. The two screenshots lie next to this log, scaled to 960 pixels.
- The design page: a local copy of its diagram without the spec stage, rendered in Chromium and looked at; after the three changes the page was read back from the artifact, and its diagram holds the coordinates of that copy. The page itself was not opened in a browser.
- `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`. No script changed.
- `casefile check` → `no checks in …/docs/checks`, exit 0.
- `git diff --cached --quiet` → nothing staged.

Not run:

- `labels.md` and the README on GitHub, in either theme: the files are not pushed.
- Another browser, another operating system with its fonts, and the mobile apps of GitHub.

Temporary probes: two preview pages and their screenshots, in the temporary directory of the session, outside the repository. None is in the tree.

— session 2026-12-17, after the commit `14ce5ca`

The look on GitHub, in Chromium through the DevTools bridge, outside the sandbox and without a login, on `master` at `14ce5ca`. The page has `data-color-mode="auto"`; its theme was set by the emulated color scheme, and each theme was loaded anew.

| Page | Theme | Background of the page | Palette of the drawing | Shown width |
|---|---|---|---|---|
| `.github/factory/README.md` | light | `rgb(255, 255, 255)` | light | 1006 px |
| `.github/factory/README.md` | dark | `rgb(13, 17, 23)` | dark | 846 px |
| `.github/factory/labels.md` | dark | `rgb(13, 17, 23)` | dark | 846 px |
| `.github/factory/labels.md` | light | `rgb(255, 255, 255)` | light | 846 px |

- In all four the image is loaded from `https://github.com/lutzleonhardt/jira-clone-angular/raw/master/.github/factory/label-flow.svg`, complete, with the alternative text of the document. The session looked at each screenshot: the boxes, the pills, the arrows and the key are drawn, and every text is legible at the shown width.
- `labels.md` shows the image below "An issue carries at most one status label." and the new paragraph below the image, and the page holds no Mermaid block any more.
- The widths differ because the window of the first look was 1440 pixels wide and the later ones 1280: the drawing takes the width of the text column.
- A fifth look, on `labels.md` under a light color scheme with the attribute `data-color-mode` of the page set to `dark` by a script: the page turned dark, the image got the computed `color-scheme: dark`, and the drawing showed its dark palette. That stands for a visitor with a fixed dark theme on a system with a light scheme; it was not seen with a login.
- The four screenshots lie next to this log, scaled to 960 pixels and reduced to 128 colors.

On the tree of the record: `node --test .github/factory/*.test.mjs` → `tests 260`, `pass 260`, `fail 0`; `casefile check` → `no checks in …/docs/checks`, exit 0. No file of the factory changed after `14ce5ca`.

Not run: the look with a login, in Firefox or Safari, and on a phone.

### Acceptance Coverage

- **T34.5-AC-01** — partial: covered by hand, no automated test. The trace of the table "What a command starts":
  - No open pull request: `factory:plan` leads from "New issue" to "Plan run", `factory:implement` to "Single-task run".
  - A plan with an open task, which is "Plan waits", "Paused at the cap" or "Blocked": `factory:plan` is the redo sign with its line of the key; `factory:implement` ends at the chain, where the feedback run says "only while a comment is unread" and the task run "one run per open task".
  - A plan whose tasks are all done, "Waits for review": `factory:plan` is the redo sign, and its rejection without an unread comment is the last note of the key; `factory:implement` is the arrow back into the chain, which starts the feedback run or, with no task open, the closing run.
  - A plan that names no task: the last note of the key.
  - A pull request without a plan: the station at the end of the single-task path, "both commands are rejected".
  - Nothing that is not built: see the two searches in Test Evidence.
- **T34.5-AC-02** — passed: looked at on GitHub on 2026-12-17, at `14ce5ca`. `labels.md` and the README of the factory show the drawing in the light and in the dark theme, each in the palette of the theme, and its texts are legible; see the table in Test Evidence and the four screenshots. No automated test.

### Open Issues

- Promoted: what the design page still shows and the factory does not have (→ improvements register)
- Promoted: the spec stage in the design document of the repository `software-factory` (→ improvements register)
- Promoted: nothing compares the drawing with `transitions.mjs` (→ improvements register)

Closed by the look: T34.5-AC-02 and instruction 5. Closed by this task: the entries of the register from Task 6 and from Task 10, and with the decision of the user the one from Task 12.1.

### Context for Next Task

What a later task builds on:

- `.github/factory/label-flow.svg` is the one picture of the flow, with a canvas of 1030 by 1176. A box of a station is a `<g class="n-you">`, of a run `n-run`, of the blocked station `n-stop`; an arrow a human starts has the class `e-you`, one of the factory `e-sys`; a command is a `rect.pill` with a `text.lb`. Every color stands twice, in the default rules and in the media block.
- A change of the flow changes the SVG by hand: a new kind of run, a new station, a renamed label. `labels.md` holds no Mermaid diagram any more; `gates.md` still has its own.
- The factory gets no spec stage and no `factory:spec`: the issue is the spec. A plan run takes the text of the issue, as before.
- The design page "Factory label flow" is still a target design in parts: step mode, a review run, a rework run.

State:

- `origin/master` is at `14ce5ca`; the record of the look is local and not committed.
- The artifact "Factory label flow" is at the version `1797517763-b00e`.

Facts:

- GitHub shows a page to a visitor without a login in the theme of the color scheme of the browser.
- GitHub draws a Mermaid block in a frame of `viewscreen.githubusercontent.com`, which gets the theme as `color_mode`.
- `rsvg-convert` 2.63.4 draws the default rules of the SVG and not those of its media block.
- GitHub shows an image of a repository from `…/raw/<branch>/<path>`. An SVG with a `viewBox` and without `width` and `height` takes the width of the text column there.
- In Chromium a media query `prefers-color-scheme` inside an SVG image follows the `color-scheme` of the page around it, so the drawing follows the theme of GitHub and not only the scheme of the system.

Gotchas:

- Chromium does not start inside the session sandbox; the DevTools bridge starts it outside, and it reads a `file://` page of the temporary directory.
- A change of an artifact page takes at most 64 replacements in one call, each on a text that occurs once.

### Git State

`git diff --stat`, before the commit of the record:

```
 .../task-log/task-34.5-label-flow-as-built.md      | 78 +++++++++++++++-------
 1 file changed, 54 insertions(+), 24 deletions(-)
```

`git status --short -- .github docs`:

```
 M docs/work/master/task-log/task-34.5-label-flow-as-built.md
?? docs/work/master/task-log/task-34.5-github-labels-dark.png
?? docs/work/master/task-log/task-34.5-github-labels-light.png
?? docs/work/master/task-log/task-34.5-github-readme-dark.png
?? docs/work/master/task-log/task-34.5-github-readme-light.png
```

HEAD is `14ce5ca`, "task-34.5: draw the label flow as it is built", level with `origin/master`; below it stands `6963d80`, "docs: add Task 36, the visual check in a task run". Nothing is staged. The status is limited to the paths of the change set; inside the session sandbox the unfiltered status additionally lists placeholder dotfiles and `.claude/`.

### Sessions

- claude-code 2b91cb35-2409-4b4c-9331-1793f8324799 (2026-12-17) — transcript: ~/.claude/projects/-home-lutz-projects-jira-clone-angular/2b91cb35-2409-4b4c-9331-1793f8324799.jsonl
