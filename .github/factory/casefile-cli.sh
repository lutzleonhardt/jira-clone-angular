#!/usr/bin/env bash
# Installs the casefile CLI for a run into <bin-dir>, at the commit the workflow pins the
# skills of the kit to: skill and CLI of a run are of one commit.
# Usage: casefile-cli.sh <bin-dir> <workflow-source>
# The pin is read from the skills: entries of the workflow source, lines of the form
#   - lutzleonhardt/casefile/<path>@<commit>
# The installed skill is no source for it: gh-aw rewrites its front matter before the agent
# starts.

set -euo pipefail

kit='lutzleonhardt/casefile'

if [[ $# -ne 2 || ! -f $2 ]]; then
  printf 'usage: %s <bin-dir> <workflow-source>\n' "${0##*/}" >&2
  exit 2
fi
workflow=$2
mkdir -p "$1"
bin_dir=$(cd "$1" && pwd)

# Two entries with different commits give two lines, which is no commit either.
kit_commit=$(sed -n "s|^ *- $kit/.*@\([0-9a-f]\{40\}\) *\$|\1|p" "$workflow" | sort -u)
if [[ ! $kit_commit =~ ^[0-9a-f]{40}$ ]]; then
  printf '%s: %s has to pin the skills of %s to one full commit\n' \
    "${0##*/}" "$workflow" "$kit" >&2
  exit 1
fi

clone=$(mktemp -d)
trap 'rm -rf "$clone"' EXIT
git init --quiet "$clone"
# Fetches the commit itself, not a branch: the pin holds when the kit's branches move.
GIT_TERMINAL_PROMPT=0 git -C "$clone" fetch --quiet --depth 1 \
  "https://github.com/$kit.git" "$kit_commit"

git -C "$clone" show FETCH_HEAD:casefile > "$bin_dir/casefile"
chmod +x "$bin_dir/casefile"

printf 'casefile CLI of kit commit %s: %s/casefile\n' "$kit_commit" "$bin_dir"
