#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Collects the evidence of the probe of
# Task 21: what the CodeScene CLI does with a token alone, and what a run of factory-probe
# leaves behind.
# Usage: probe.sh local <out-dir>
#        probe.sh <owner/repo> <issue|new> <out-dir>
#        probe.sh search <dir>
#        probe.sh <owner/repo> clean <issue>
#   local    run cs with an empty home directory in a scratch clone that has the change of the
#            run uncommitted; <out-dir> has to lie outside every repository
#   new      instead of an issue number: create the fixture issue first. Applies factory:probe
#            and waits for the run this starts, which costs AI credits
#   search   search every file under <dir> for the token
#   clean    close the fixture issue and delete the label factory:probe
# local and search take the token from CS_ACCESS_TOKEN in the environment of the caller. They
# pass it to cs and to grep and write it nowhere.

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
issue_title='Factory probe fixture (throwaway)'
# The file the run changes, and the function it appends; see step 3 of factory-probe.md.
target='src/app/project/utils/issue.ts'
poll_seconds=10
max_polls=300
factory_dir=$(dirname "$0")

usage() {
  local name=${0##*/}
  printf 'usage: %s local <out-dir>\n       %s <owner/repo> <issue|new> <out-dir>\n' "$name" "$name" >&2
  printf '       %s search <dir>\n       %s <owner/repo> clean <issue>\n' "$name" "$name" >&2
  exit 2
}

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

fixture_function() {
  cat << 'EOF'

export function kestrel21Nested(values: number[], limit: number): number {
  let total = 0;
  for (const value of values) {
    if (value > 0) {
      if (value < limit) {
        for (let step = 0; step < value; step++) {
          if (step % 2 === 0) {
            if (step % 3 === 0) {
              if (total < limit) {
                total += step;
              } else {
                total -= step;
              }
            }
          }
        }
      }
    }
  }
  return total;
}
EOF
}

# --- the token ---

require_token() {
  if [[ -z ${CS_ACCESS_TOKEN-} ]]; then
    printf 'CS_ACCESS_TOKEN is not set in the environment of the caller\n' >&2
    exit 2
  fi
  token=$CS_ACCESS_TOKEN
}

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

# The patterns reach grep through a file descriptor: an argument shows in a process list.
files_with_token() {
  grep -rlaF -f <(token_patterns) -- "$1" || true
}

# --- local ---

# Replaces an output file that holds the token, so that no file and no summary keeps it.
withhold_token() {
  local file
  for file in "$@"; do
    [[ -f $file && -n $(files_with_token "$file") ]] || continue
    printf 'withheld: this output held the token\n' > "$file"
  done
}

show() {
  local title=$1 file=$2
  [[ -s $file ]] || return 0
  printf '%s:\n' "$title"
  head -c 600 "$file" | sed 's/^/  | /'
  printf '\n'
  if (($(wc -c < "$file") > 600)); then
    printf '  | ... (cut after 600 bytes)\n'
  fi
}

# What the command started: every program when strace is installed, and the calls of git with
# what git itself ran, from git's own trace.
show_programs() {
  local base=$1
  if [[ -s $base.strace ]]; then
    printf 'programs it started, by strace:\n'
    sed -n 's/^[0-9]* *execve("\([^"]*\)", \[\(.*\)\], .* = 0$/  \1  [\2]/p' "$base.strace" | uniq -c | head -60
  fi
  if [[ -s $base.git-trace ]]; then
    printf 'calls of git, by GIT_TRACE:\n'
    sed 's/^.*trace: /  /' "$base.git-trace" | uniq -c | head -60
  fi
}

# Runs one cs command and prints what it returned. HOME is the empty home for git; cs itself
# takes its home from the account and not from HOME, so cs_home moves it with a Java property.
# Usage: record <name> <directory> <stdin> <argument of cs>...
record() {
  local name=$1 cwd=$2 stdin=$3 status=0 start ms
  shift 3
  local base="$dir/$name"
  start=$(date +%s%N)
  (
    cd "$cwd"
    export HOME="$home" CS_DISABLE_VERSION_CHECK=1 GIT_TRACE="$base.git-trace"
    if [[ -n $strace ]]; then
      exec strace -f -qq -e trace=execve -o "$base.strace" cs "${cs_home[@]}" "$@"
    fi
    exec cs "${cs_home[@]}" "$@"
  ) < "$stdin" > "$base.out" 2> "$base.err" || status=$?
  ms=$((($(date +%s%N) - start) / 1000000))
  withhold_token "$base.out" "$base.err" "$base.git-trace" "$base.strace"
  printf '\n== %s: cs %s ==\n' "$name" "${cs_home[*]:+${cs_home[*]} }$*"
  printf 'in %s\n' "$cwd"
  printf 'exit %s, %s ms, stdout %s bytes, stderr %s bytes\n' \
    "$status" "$ms" "$(wc -c < "$base.out")" "$(wc -c < "$base.err")"
  show stdout "$base.out"
  show stderr "$base.err"
  show_programs "$base"
}

local_check() {
  local root clone empty hits
  require_token
  root=$(git -C "$factory_dir" rev-parse --show-toplevel)
  mkdir -p "$out"
  dir=$(mktemp -d "$out/local.XXXXXX")
  clone="$dir/clone"
  home="$dir/home"
  empty="$dir/empty"
  mkdir "$home" "$empty"
  cs_home=("-Duser.home=$home")
  if git -C "$empty" rev-parse --git-dir > /dev/null 2>&1; then
    printf '%s lies inside a repository; choose another <out-dir>\n' "$out" >&2
    exit 2
  fi
  strace=$(command -v strace || true)

  git clone -q --depth 1 "file://$root" "$clone"
  fixture_function >> "$clone/$target"

  printf 'cs: %s\n' "$(command -v cs)"
  printf 'home of every call: %s, empty at the start\n' "$home"
  printf 'clone: %s at %s, with the function kestrel21Nested appended to %s and not committed\n' \
    "$clone" "$(git -C "$clone" rev-parse --short HEAD)" "$target"
  if [[ -n $strace ]]; then
    printf 'every call runs under strace, which makes it slower\n'
  else
    printf 'strace is not installed: programs other than git are not listed\n'
  fi

  # Without the token. First with HOME alone, which does not hide a session the account has
  # stored; then with the empty home, where a call has nothing to sign in with.
  (
    unset CS_ACCESS_TOKEN
    cs_home=()
    record home-alone-auth-status "$clone" /dev/null auth status
  )
  (
    unset CS_ACCESS_TOKEN
    record no-token-auth-status "$clone" /dev/null auth status
    record no-token-review "$clone" /dev/null review "$target" --output-format json
  )
  (
    export CS_ACCESS_TOKEN=not-a-token
    record bad-token-auth-status "$clone" /dev/null auth status
    record bad-token-review "$clone" /dev/null review "$target" --output-format json
  )

  record version "$clone" /dev/null version
  record review "$clone" /dev/null review "$target" --output-format json
  record review-head "$clone" /dev/null review "HEAD:./$target" --output-format json
  record check "$clone" /dev/null check "$target"
  record delta "$clone" /dev/null delta --output-format json
  record delta-error-on-warnings "$clone" /dev/null delta --error-on-warnings
  # The form of the tool in factory-probe.md: the file on stdin, in a directory without a
  # repository.
  record review-stdin "$empty" "$clone/$target" review --file-name "${target##*/}" --output-format json

  printf '\n== what cs left in its home ==\n'
  find "$home" -mindepth 1 -printf '  %s bytes  %P\n' | head -40

  printf '\n== the token ==\n'
  hits=$(files_with_token "$dir")
  printf 'files under %s that hold the token: %s\n' "$dir" "$(grep -c . <<< "$hits" || true)"
  [[ -z $hits ]] || sed 's/^/  /' <<< "$hits"
}

# --- search ---

search() {
  local hits hashed archives
  require_token
  [[ -d $out ]] || usage
  hits=$(files_with_token "$out")
  hashed=$(grep -rlaF -f <(token_hashes) -- "$out" || true)
  archives=$(find "$out" -type f \( -name '*.zip' -o -name '*.gz' -o -name '*.tgz' -o -name '*.tar' \))
  printf 'searched: %s files, %s bytes, under %s\n' \
    "$(find "$out" -type f | wc -l)" "$(du -sb "$out" | cut -f 1)" "$out"
  printf 'patterns: the token as it is, and in base64\n'
  # The control: the name of the secret is in the lock file and in the logs, so a search that
  # reads the files finds it.
  printf 'files that hold the name CS_ACCESS_TOKEN: %s\n' "$(grep -rlaF 'CS_ACCESS_TOKEN' -- "$out" | grep -c . || true)"
  printf 'archives, searched as raw bytes only: %s\n' "$(grep -c . <<< "$archives" || true)"
  [[ -z $archives ]] || sed 's/^/  /' <<< "$archives"
  printf 'files that hold a SHA-256 of the token: %s\n' "$(grep -c . <<< "$hashed" || true)"
  [[ -z $hashed ]] || sed 's/^/  /' <<< "$hashed"
  printf 'files that hold the token: %s\n' "$(grep -c . <<< "$hits" || true)"
  if [[ -n $hits ]]; then
    sed 's/^/  /' <<< "$hits"
    printf 'revoke the token\n'
    return 1
  fi
}

# --- the run ---

# One line per run that did not exist when the script started, oldest first:
# id, event, status, conclusion, URL.
new_runs() {
  gh run list --repo "$repo" --workflow "$workflow" --limit 20 \
    --json databaseId,event,status,conclusion,createdAt,url \
    --jq 'sort_by(.createdAt)[] | "\(.databaseId) \(.event) \(.status) \(.conclusion | if . == null or . == "" then "-" else . end) \(.url)"' |
    while read -r id rest; do
      [[ $known_runs == *" $id "* ]] || printf '%s %s\n' "$id" "$rest"
    done
}

# Returns 0 when the run has completed, 1 when the wait gave up.
watch_run() {
  local poll runs last=''
  for ((poll = 0; poll < max_polls; poll++)); do
    sleep "$poll_seconds"
    # A failed request skips this poll instead of ending the watch.
    runs=$(new_runs) || continue
    [[ -n $runs ]] || continue
    if [[ $runs != "$last" ]]; then
      say "runs: $(cut -d ' ' -f 1-4 <<< "$runs" | paste -sd ';' | sed 's/;/; /g')"
      last=$runs
    fi
    if ! grep -qv ' completed ' <<< "$runs"; then
      return 0
    fi
  done
  say "gave up after $((max_polls * poll_seconds)) seconds"
  return 1
}

# Prints what one step wrote to the log of `gh run view --log`, without the echoed definition
# of the step.
step_output() {
  local log=$1 job=$2 step=$3
  awk -F '\t' -v job="$job" -v step="$step" '
    $1 == job && $2 == step {
      if ($3 ~ /##\[group\]/) skip = 1
      if (!skip) print "      " $3
      if ($3 ~ /##\[endgroup\]/) skip = 0
    }' "$log"
}

report_run() {
  local id=$1 event=$2 status=$3 conclusion=$4 url=$5
  local run_dir="$out/run-$id"
  mkdir -p "$run_dir"
  printf '\n%s  %s  %s  %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$url"
  printf '  steps of the job agent, in seconds:\n'
  gh api "repos/$repo/actions/runs/$id/jobs" --jq 'def seconds: sub("\\.[0-9]+"; "") | fromdate;
    .jobs[] | select(.name == "agent") | .steps[] | select(.started_at and .completed_at) |
    "    \((.completed_at | seconds) - (.started_at | seconds))  \(.conclusion)  \(.name)"' ||
    printf '    not readable\n'
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "  \(.name): \(.status) \(.conclusion)"'
  if gh run view "$id" --repo "$repo" --log > "$run_dir/jobs.log"; then
    printf '  the install step:\n'
    step_output "$run_dir/jobs.log" agent 'Install the CodeScene CLI'
    printf '  the start of the tool server:\n'
    step_output "$run_dir/jobs.log" agent 'Start MCP Scripts HTTP Server'
  else
    printf '  the job logs are not readable\n'
  fi
  if gh aw audit "$id" --repo "$repo" -o "$run_dir/audit" > "$run_dir/audit.log" 2>&1; then
    printf '  artifacts: %s\n' "$run_dir/audit"
  else
    printf '  gh aw audit failed, see %s\n' "$run_dir/audit.log"
  fi
}

create_fixture() {
  local url
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the runs of factory-probe' --force
  url=$(gh issue create --repo "$repo" --title "$issue_title" \
    --body 'Throwaway issue for the probe of Task 21. Not a request for a change.')
  issue=${url##*/}
  [[ $issue =~ ^[0-9]+$ ]] || {
    printf 'gh issue create printed no issue URL: %s\n' "$url" >&2
    exit 1
  }
  say "created issue $issue"
}

run_probe() {
  local ended=true id event status conclusion run_url
  if [[ $issue == new ]]; then
    create_fixture
  elif gh issue view "$issue" --repo "$repo" --json labels --jq '.labels[].name' | grep -qxF "$label"; then
    printf '%s is already on issue %s; applying it again starts nothing\n' "$label" "$issue" >&2
    exit 1
  fi
  # Fails here when the workflow is not on the default branch yet.
  known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"

  gh issue edit "$issue" --repo "$repo" --add-label "$label" > /dev/null
  say "applied $label to issue $issue"
  watch_run || ended=false

  printf '\n== runs ==\n'
  while read -r id event status conclusion run_url; do
    [[ -n $id ]] || continue
    report_run "$id" "$event" "$status" "$conclusion" "$run_url" < /dev/null
  done <<< "$(new_runs)"

  printf '\n== comments on issue %s ==\n' "$issue"
  gh api "repos/$repo/issues/$issue/comments" --paginate \
    --jq '.[] | "--- \(.id)  \(.created_at)  \(.user.login)\n\(.body)\n"'
  printf '\nnext: %s search %s\n      %s %s clean %s\n' "$0" "$out" "$0" "$repo" "$issue"

  [[ $ended == true ]]
}

# Both steps run although the first one failed, so that a missing issue does not keep the
# label alive.
clean() {
  local failed=0
  gh issue close "$issue" --repo "$repo" || failed=1
  gh label delete "$label" --repo "$repo" --yes || failed=1
  return "$failed"
}

case "${1-}" in
  local)
    [[ $# -eq 2 ]] || usage
    out=$2
    mkdir -p "$out"
    local_check 2>&1 | tee "$out/local-summary.txt"
    exit
    ;;
  search)
    [[ $# -eq 2 ]] || usage
    out=$2
    search
    exit
    ;;
esac

[[ $# -eq 3 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]] || usage
repo=$1

if [[ $2 == clean ]]; then
  [[ $3 =~ ^[0-9]+$ ]] || usage
  issue=$3
  clean
  exit
fi

[[ $2 =~ ^([0-9]+|new)$ ]] || usage
issue=$2
out=$3
mkdir -p "$out"
run_probe 2>&1 | tee "$out/summary.txt"
