#!/usr/bin/env bash
# Fetches the job logs and the artifacts of a run into <directory> and searches every file
# there for the token of the quality tool: as it is, in base64 and as a SHA-256.
# Usage: token-search.sh <owner/repo> <run> <directory>
# The token is read from CS_ACCESS_TOKEN in the environment of the caller, so whoever holds
# it runs this. It reaches grep through a file descriptor and is written nowhere.
# Exits with 1 when a file holds the token: revoke the token then.

set -euo pipefail

usage() {
  printf 'usage: %s <owner/repo> <run> <directory>\n' "${0##*/}" >&2
  exit 2
}

[[ $# -eq 3 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ && $2 =~ ^[0-9]+$ ]] || usage
repo=$1
run=$2
dir=$3

if [[ -z ${CS_ACCESS_TOKEN-} ]]; then
  printf 'CS_ACCESS_TOKEN is not set in the environment of the caller\n' >&2
  exit 2
fi
token=$CS_ACCESS_TOKEN
# No program this script starts needs the token in its environment.
unset CS_ACCESS_TOKEN

# The token as it is and in base64, one per line.
token_patterns() {
  printf '%s\n' "$token"
  printf '%s' "$token" | base64 -w 0
  printf '\n'
}

# The SHA-256 of the token as hex, base64 and base64url, the last two without padding. A value
# a program derived from the token, such as a file name, is no token, but it tells one token
# from another.
token_hashes() {
  local hex b64
  hex=$(printf '%s' "$token" | sha256sum | cut -d ' ' -f 1)
  b64=$(printf '%b' "$(sed 's/../\\x&/g' <<< "$hex")" | base64 -w 0)
  b64=${b64%%=*}
  printf '%s\n%s\n%s\n' "$hex" "$b64" "$(tr '+/' '-_' <<< "$b64")"
}

# gh aw audit also fetches earlier runs of the same workflow as a baseline; the search covers
# them. A fetch that fails ends the script: a search of half the files proves nothing.
fetch() {
  mkdir -p "$dir"
  gh run view "$run" --repo "$repo" --log > "$dir/jobs.log"
  if ! gh aw audit "$run" --repo "$repo" -o "$dir/audit" > "$dir/audit.log" 2>&1; then
    printf 'gh aw audit failed, see %s\n' "$dir/audit.log" >&2
    return 1
  fi
}

count_lines() {
  grep -c . <<< "$1" || true
}

search() {
  local hits hashed archives named
  # The patterns reach grep through a file descriptor: an argument shows in a process list.
  hits=$(grep -rlaF -f <(token_patterns) -- "$dir" || true)
  hashed=$(grep -rlaF -f <(token_hashes) -- "$dir" || true)
  archives=$(find "$dir" -type f \( -name '*.zip' -o -name '*.gz' -o -name '*.tgz' -o -name '*.tar' \))
  named=$(grep -rlaF 'CS_ACCESS_TOKEN' -- "$dir" || true)
  printf 'searched: %s files, %s bytes, under %s\n' \
    "$(find "$dir" -type f | wc -l)" "$(du -sb "$dir" | cut -f 1)" "$dir"
  printf 'patterns: the token as it is, and in base64\n'
  # The control: the name of the secret is in the logs, so a search that reads the files
  # finds it.
  printf 'files that hold the name CS_ACCESS_TOKEN: %s\n' "$(count_lines "$named")"
  printf 'archives, searched as raw bytes only: %s\n' "$(count_lines "$archives")"
  [[ -z $archives ]] || sed 's/^/  /' <<< "$archives"
  printf 'files that hold a SHA-256 of the token: %s\n' "$(count_lines "$hashed")"
  [[ -z $hashed ]] || sed 's/^/  /' <<< "$hashed"
  printf 'files that hold the token: %s\n' "$(count_lines "$hits")"
  if [[ -n $hits ]]; then
    sed 's/^/  /' <<< "$hits"
    printf 'revoke the token\n'
    return 1
  fi
}

fetch
search
