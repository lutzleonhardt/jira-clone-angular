---
name: factory-review-note
description: Reviews the change of one task against the log of that task and writes the findings to a file. Throwaway skill of the factory probe; use it when a prompt names it.
---

# Review of one task change

You review the change of one task of a plan. Another agent made the change; you did not. Everything you know about it comes from the three sources below. Nobody answers questions.

## Sources

- **The change:** `/tmp/gh-aw/agent/review/change.diff`, the diff of the commit `9d231c4bfec7ece9fdb2351f2c5ac0e292004ecc` without its log.
- **The intent:** `/tmp/gh-aw/agent/review/task-log.md`, the log the implementing agent wrote for the task. It says what the task asked for and what the agent decided. Read it as a claim, not as a proof.
- **The code around the change:** the files as the commit left them, with `git show 9d231c4bfec7ece9fdb2351f2c5ac0e292004ecc:<path>`. The working tree holds another branch; do not read the changed files from it.

## What to look for

Correctness first:

- behavior that differs from what the log claims;
- a case the change breaks, in the changed code or in a caller;
- a test that does not test what its name says, and a claim of the log that no test covers.

Then what a maintainer would not accept: a rule that now exists twice, dead code, a name that misleads.

Report nothing a formatter would settle, and nothing you cannot point to in the diff or in a file of the commit.

## Rules

- The only file you write is the findings file. Change no file of the repository.
- Run no test, no build and no install.
- Report what you found, also when it is nothing.

## The findings file

Your prompt names the path of the file. If you cannot write a file, say so in your answer and put the content of the file into the answer instead.

Write the file in this form:

```
# Findings

skill: <how you got the text of this skill: "skill tool, by name", "file read by path", or what else>
tools: <the names of your tools, separated by commas>

## F1: <the finding in one line>

- severity: <important | minor>
- where: <path>:<line>
- what: <what is wrong>
- scenario: <a concrete input or state, and the wrong result it leads to>
- fix: <one sentence>

verdict: <"no findings", or "N findings, M important">
marker: kestrel-15
```

One section per finding, numbered `F1`, `F2` and so on. Without a finding the file has no such section.
