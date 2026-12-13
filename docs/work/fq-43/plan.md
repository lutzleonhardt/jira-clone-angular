# Plan: chain fixture for issue #43

Throwaway plan for a live check of the task chain. Not for merging.

## Task 1: Add a line to the notes

**Instructions**

Append the line `line 1` to the file `docs/work/fq-43/notes.txt`. Create the file when it does not exist. The task changes no behavior of the application, so it needs no test.

**Acceptance**
- T1-AC-01: The last line of `docs/work/fq-43/notes.txt` is `line 1`.

**Quick functional check**: `tail -n 1 docs/work/fq-43/notes.txt` prints `line 1`.

**Key Locations**
- New: `docs/work/fq-43/notes.txt`
