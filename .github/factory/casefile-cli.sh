#!/usr/bin/env bash
# Installs the casefile CLI for a run into <bin-dir>, from the kit commit that the installed
# skill plan-run is pinned to: skill and CLI of a run are of one commit.
# Usage: casefile-cli.sh <bin-dir>
# The pin is the skills: entry of the workflow. gh records it in the front matter of the
# skill it installs, as github-pinned.

set -euo pipefail

kit_repo='https://github.com/lutzleonhardt/casefile.git'
skill=.github/skills/plan-run/SKILL.md

if [[ $# -ne 1 ]]; then
  printf 'usage: %s <bin-dir>\n' "${0##*/}" >&2
  exit 2
fi
mkdir -p "$1"
bin_dir=$(cd "$1" && pwd)

cd "$(dirname "$0")/../.."
kit_commit=''
if [[ -f $skill ]]; then
  kit_commit=$(sed -n 's/^ *github-pinned: *//p' "$skill" | head -n 1)
fi
if [[ ! $kit_commit =~ ^[0-9a-f]{40}$ ]]; then
  printf '%s: %s names no pinned commit; the workflow has to list the skill under skills:\n' \
    "${0##*/}" "$skill" >&2
  exit 1
fi

kit=$(mktemp -d)
trap 'rm -rf "$kit"' EXIT
git init --quiet "$kit"
# Fetches the commit itself, not a branch: the pin holds when the kit's branches move.
GIT_TERMINAL_PROMPT=0 git -C "$kit" fetch --quiet --depth 1 "$kit_repo" "$kit_commit"

git -C "$kit" show FETCH_HEAD:casefile > "$bin_dir/casefile"
chmod +x "$bin_dir/casefile"

printf 'casefile CLI of kit commit %s: %s/casefile\n' "$kit_commit" "$bin_dir"
