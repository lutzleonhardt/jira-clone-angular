#!/usr/bin/env bash
# Compiles the gh-aw workflow sources in .github/workflows/ to their lock files and validates them.
# Usage: compile.sh
# Installs the pinned gh-aw release when it is missing or another version is installed:
# a different compiler produces a different lock file.

set -euo pipefail

gh_aw_version='v1.2.2'

installed=$(gh extension list | awk -F'\t' '$2 == "github/gh-aw" { print $3 }')
if [[ $installed != "$gh_aw_version" ]]; then
  if [[ -n $installed ]]; then
    gh extension remove gh-aw
  fi
  gh extension install github/gh-aw --pin "$gh_aw_version"
fi

cd "$(dirname "$0")/../.."
gh aw compile --strict
gh aw validate --strict
