#!/usr/bin/env bash
# Prepares an issue for a live check of the task chain: a throwaway issue, its work branch
# factory/fq-<issue> from the default branch with a plan of one trivial task, and the draft
# pull request of that branch. One task is a chain already: its task run starts the closing
# run. Everything goes through the API, so the local checkout is not touched. It starts no
# run; live-check.sh does.
# Usage: fixture.sh <owner/repo> new
#        fixture.sh <owner/repo> clean <issue>
#   new     create the fixture and print the number of its issue
#   clean   close the pull request and the issue of a fixture and delete its work branch

set -euo pipefail

base_branch='master'
issue_title='Factory chain fixture (throwaway)'
# The prefix the workflow sets on a pull request it opens and requires for a push; see
# safe-outputs in .github/workflows/factory-implement.md.
title_prefix='[factory] '

usage() {
  printf 'usage: %s <owner/repo> new\n       %s <owner/repo> clean <issue>\n' "${0##*/}" "${0##*/}" >&2
  exit 2
}

# The plan in the form a plan run writes, so that a task run finds what it reads in a block. Its
# task appends one line to a notes file next to the plan and changes nothing a gate checks.
plan_text() {
  local notes="docs/work/fq-$issue/notes.txt"
  printf '# Plan: chain fixture for issue #%s\n\n' "$issue"
  printf 'Throwaway plan for a live check of the task chain. Not for merging.\n\n'
  printf '## Task 1: Add a line to the notes\n\n'
  printf '**Instructions**\n\n'
  printf 'Append the line `line 1` to the file `%s`. ' "$notes"
  printf 'Create the file when it does not exist. '
  printf 'The task changes no behavior of the application, so it needs no test.\n\n'
  printf '**Acceptance**\n'
  printf -- '- T1-AC-01: The last line of `%s` is `line 1`.\n\n' "$notes"
  printf '**Quick functional check**: `tail -n 1 %s` prints `line 1`.\n\n' "$notes"
  printf '**Key Locations**\n'
  printf -- '- New: `%s`\n' "$notes"
}

create() {
  local url branch base_sha pr
  # gh prints the URL of the new issue; its last segment is the number.
  url=$(gh issue create --repo "$repo" --title "$issue_title" \
    --body 'Throwaway issue for a live check of the task chain of the factory.')
  issue=${url##*/}
  branch="factory/fq-$issue"
  base_sha=$(gh api "repos/$repo/git/ref/heads/$base_branch" --jq '.object.sha')
  gh api -X POST "repos/$repo/git/refs" -f ref="refs/heads/$branch" -f sha="$base_sha" > /dev/null
  gh api -X PUT "repos/$repo/contents/docs/work/fq-$issue/plan.md" -f branch="$branch" \
    -f message='docs: add the plan of the chain fixture' \
    -f content="$(plan_text | base64 -w 0)" > /dev/null
  pr=$(gh api -X POST "repos/$repo/pulls" -F draft=true -f base="$base_branch" -f head="$branch" \
    -f title="${title_prefix}Chain fixture for issue $issue" \
    -f body="Throwaway pull request for a live check of the task chain, issue #$issue. Not for merging." \
    --jq '.number')
  printf 'issue %s: %s\n' "$issue" "$url"
  printf 'branch %s from %s at %s, with a plan of one task\n' "$branch" "$base_branch" \
    "${base_sha:0:7}"
  printf 'draft pull request %s\n' "$pr"
  # Two runs: the task run and the closing run it starts.
  printf 'next: %s/live-check.sh %s %s implement plain 2\n' "$(dirname "$0")" "$repo" "$issue"
}

# Every step runs although an earlier one failed, so that one missing piece does not keep the
# rest of the fixture alive.
clean() {
  local branch="factory/fq-$issue" title pr failed=0
  # Closing a pull request and deleting its branch must not hit an issue with real work.
  title=$(gh issue view "$issue" --repo "$repo" --json title --jq '.title')
  if [[ $title != "$issue_title" ]]; then
    printf 'issue %s is no chain fixture, its title is "%s"\n' "$issue" "$title" >&2
    exit 1
  fi
  pr=$(gh pr list --repo "$repo" --head "$branch" --state open --json number --jq '.[0].number // empty') || failed=1
  if [[ -n ${pr:-} ]]; then
    gh pr close "$pr" --repo "$repo" || failed=1
  fi
  gh api -X DELETE "repos/$repo/git/refs/heads/$branch" || failed=1
  gh issue close "$issue" --repo "$repo" || failed=1
  return "$failed"
}

[[ $# -ge 2 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]] || usage
repo=$1

case $2 in
  new)
    [[ $# -eq 2 ]] || usage
    create
    ;;
  clean)
    [[ $# -eq 3 && $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    clean
    ;;
  *)
    usage
    ;;
esac
