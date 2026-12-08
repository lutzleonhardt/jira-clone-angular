#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Applies factory:probe to an issue, waits
# for the chain of runs this starts (one by the label, two dispatched by the workflow) and
# collects the evidence of both probes. It starts real runs, which cost AI credits.
# Usage: probe.sh <owner/repo> <issue|new> <out-dir>
#        probe.sh <owner/repo> clean
#   new     instead of an issue number: create a throwaway issue for the probe
#   clean   delete the label factory:probe
# <out-dir> gets summary.txt (a copy of the output) and one directory per run with the logs
# of the jobs pre_activation and chain and the artifacts of `gh aw audit`.

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
chain_runs=3
poll_seconds=10
max_polls=240
# The chain also counts as ended when no run was open for this many polls in a row: a
# denied run dispatches no successor.
quiet_polls=6

usage() {
  printf 'usage: %s <owner/repo> <issue|new> <out-dir>\n       %s <owner/repo> clean\n' "${0##*/}" "${0##*/}" >&2
  exit 2
}

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

labels() {
  gh issue view "$issue" --repo "$repo" --json labels --jq '[.labels[].name] | sort | join(" ")'
}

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

# Returns 0 when the chain has ended, 1 when the wait gave up.
watch_chain() {
  local poll runs last='' quiet=0
  for ((poll = 0; poll < max_polls; poll++)); do
    sleep "$poll_seconds"
    # A failed request skips this poll instead of ending the watch.
    runs=$(new_runs) || continue
    [[ -n $runs ]] || continue
    if [[ $runs != "$last" ]]; then
      say "runs: $(cut -d ' ' -f 1-4 <<< "$runs" | paste -sd ';' | sed 's/;/; /g')"
      last=$runs
    fi
    if grep -qv ' completed ' <<< "$runs"; then
      quiet=0
      continue
    fi
    quiet=$((quiet + 1))
    if (($(grep -c . <<< "$runs") >= chain_runs || quiet >= quiet_polls)); then
      return 0
    fi
  done
  say "gave up after $((max_polls * poll_seconds)) seconds"
  return 1
}

# Prints what one step wrote to a job log of `gh run view --log`, without the echoed
# definition of the step.
step_output() {
  local log=$1 step=$2
  awk -F '\t' -v step="$step" '
    $2 == step {
      if ($3 ~ /##\[group\]/) skip = 1
      if (!skip) print "      " $3
      if ($3 ~ /##\[endgroup\]/) skip = 0
    }' "$log"
}

report_run() {
  local id=$1 event=$2 status=$3 conclusion=$4 url=$5
  local dir="$out/run-$id" actor job job_id
  mkdir -p "$dir"
  actor=$(gh api "repos/$repo/actions/runs/$id" --jq '"\(.actor.login), triggered by \(.triggering_actor.login)"')
  printf '\n%s  %s  %s  %s  actor: %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$actor" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"'
  for job in pre_activation chain; do
    job_id=$(gh run view "$id" --repo "$repo" --json jobs --jq ".jobs[] | select(.name == \"$job\") | .databaseId")
    [[ -n $job_id ]] || continue
    gh run view "$id" --repo "$repo" --job "$job_id" --log > "$dir/$job.log" || continue
  done
  if [[ -s $dir/pre_activation.log ]]; then
    printf '  role check:\n'
    step_output "$dir/pre_activation.log" 'Check team membership for workflow'
  fi
  if [[ -s $dir/chain.log ]]; then
    printf '  chain:\n'
    step_output "$dir/chain.log" 'Dispatch the next hop'
  fi
  if gh aw audit "$id" --repo "$repo" -o "$dir/audit" > "$dir/audit.log" 2>&1; then
    printf '  artifacts: %s\n' "$dir/audit"
  else
    printf '  gh aw audit failed, see %s\n' "$dir/audit.log"
  fi
}

run_probe() {
  local url before comments_before ended=true id event status conclusion run_url
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the probe chain of factory-probe' --force
  if [[ $issue == new ]]; then
    # gh prints the URL of the new issue; its last segment is the number.
    url=$(gh issue create --repo "$repo" --title 'Factory probe' \
      --body 'Throwaway issue for the probes before the second slice.')
    issue=${url##*/}
    say "created issue $issue: $url"
  fi

  before=$(labels)
  if [[ " $before " == *" $label "* ]]; then
    printf '%s is already on issue %s; applying it again starts nothing\n' "$label" "$issue" >&2
    exit 1
  fi
  # Fails here when the workflow is not on the default branch yet.
  known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"
  comments_before=$(gh issue view "$issue" --repo "$repo" --json comments --jq '.comments | length')

  gh issue edit "$issue" --repo "$repo" --add-label "$label" > /dev/null
  say "applied $label to issue $issue"
  watch_chain || ended=false

  printf '\n== runs ==\n'
  while read -r id event status conclusion run_url; do
    [[ -n $id ]] || continue
    report_run "$id" "$event" "$status" "$conclusion" "$run_url" < /dev/null
  done <<< "$(new_runs)"

  printf '\n== labels ==\n%s\n' "$(labels)"

  printf '\n== new comments on issue %s ==\n' "$issue"
  gh issue view "$issue" --repo "$repo" --json comments \
    --jq '.comments['"$comments_before"':][] | "--- \(.createdAt)  \(.author.login)\n\(.body)\n"'

  [[ $ended == true ]]
}

[[ $# -ge 2 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]] || usage
repo=$1

if [[ $2 == clean ]]; then
  [[ $# -eq 2 ]] || usage
  gh label delete "$label" --repo "$repo" --yes
  exit 0
fi

[[ $# -eq 3 && $2 =~ ^([0-9]+|new)$ ]] || usage
issue=$2
out=$3
mkdir -p "$out"
run_probe 2>&1 | tee "$out/summary.txt"
