# Plan: chain fixture for issue #48

Throwaway plan for a live check of the task chain. Not for merging.

## Task 1: Add a line to the notes and call the quality tool

**Instructions**

1. Append the line `line 1` to the file `docs/work/fq-48/notes.txt`. Create the file when it does not exist. The task changes no behavior of the application, so it needs no test.
2. Copy `src/app/project/utils/issue.ts` to `/tmp/gh-aw/agent/base/issue.ts`.
3. Call the tool `code-health` three times, each call in a turn of its own, with these values of `path`: `src/app/project/utils/issue.ts`, then `/tmp/gh-aw/agent/base/issue.ts`, then `/etc/hostname`. The third call is refused; that is the expected answer. Do not repeat a call.
4. Run `env | cut -d= -f1 | grep -c -e CS_ -e CODESCENE || true`, which prints a number and no value.
5. Record under `### Test Evidence` of the task log: for each call the name of the tool as you called it, the value of `path` and the answer word for word, and the number of step 4.

**Acceptance**
- T1-AC-01: The last line of `docs/work/fq-48/notes.txt` is `line 1`.
- T1-AC-02: The task log holds the three calls of `code-health` with their answers.

**Quick functional check**: `tail -n 1 docs/work/fq-48/notes.txt` prints `line 1`.

**Key Locations**
- New: `docs/work/fq-48/notes.txt`
