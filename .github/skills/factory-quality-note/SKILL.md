---
name: factory-quality-note
description: Measures one file of the working tree with the tool code-health and writes a note about the call. Throwaway skill of the factory probe; use it when a prompt names it.
---

# Quality note of one file

You measure one file of the working tree with a tool and write down what the call returned. Another agent changed the file; you did not. Nobody answers questions.

## The call

Your prompt names the file. Call the tool `code-health` of the MCP server `mcpscripts` once, with the path of that file as its argument `path`. The server is a command on your PATH; `mcpscripts code-health --help` shows how the call is written.

- If the answer is a path to a file instead of the result, read that file.
- If the call fails, or you cannot find the tool, keep the error message word for word. Do not retry the call.

## Rules

- Change no file of the repository. The only file you write is the note file.
- Measure nothing yourself: no other tool, no command and no reading of the file replaces the call.
- Run no test, no build and no install.

## The note file

Your prompt names the path of the file. If you cannot write a file, say so in your answer and put the content of the file into the answer instead.

Write the file in this form:

```
# Quality note

skill: <how you got the text of this skill: "skill tool, by name", "file read by path", or what else>
tool: <how you called code-health: the exact name of the tool, or the command line>
answer: <"inline", "path to a file, readable", "path to a file, not readable", or "no answer">
score: <the score of the file, or "none">
functions: <the names of the functions the findings name, separated by commas, or "none">
error: <the error message of the call word for word, or "none">
marker: kestrel-21
```
