#!/usr/bin/env bash
# Applies factory:implement to an issue and prints every change of the issue's labels until
# the runs this started have ended, then their jobs and the new comments. It starts real
# runs, which cost AI credits, and it reports what happened without judging it.
# Usage: live-check.sh <owner/repo> <issue|new> [plain|again|cancel|review]
#   new     instead of an issue number: create a throwaway issue for this check
#   plain   apply the label and watch (default)
#   again   apply the label a second time as soon as factory:in-progress is set
#   cancel  cancel the run as soon as factory:in-progress is set
#   review  set factory:awaiting-review right after the label, as an open pull request
#           would; the label is removed again when the script ends

set -euo pipefail

usage() {
  printf 'usage: %s <owner/repo> <issue|new> [plain|again|cancel|review]\n' "${0##*/}" >&2
  exit 2
}

[[ $# -ge 2 && $# -le 3 ]] || usage
[[ $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ && $2 =~ ^([0-9]+|new)$ ]] || usage
repo=$1
issue=$2
scenario=${3:-plain}
[[ $scenario =~ ^(plain|again|cancel|review)$ ]] || usage

workflow='factory-implement.lock.yml'
poll_seconds=5
max_polls=240

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

labels() {
  gh issue view "$issue" --repo "$repo" --json labels --jq '[.labels[].name] | sort | join(" ")'
}

set_label() {
  gh issue edit "$issue" --repo "$repo" "$1" "$2" > /dev/null
}

# One line per run that did not exist when the script started: id, status, conclusion, URL.
# Comparing ids instead of timestamps keeps the clock of this machine out of it. Runs that
# other issues start in the meantime are listed as well.
new_runs() {
  gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId,status,conclusion,url \
    --jq '.[] | "\(.databaseId) \(.status) \(.conclusion | if . == null or . == "" then "-" else . end) \(.url)"' |
    while read -r id rest; do
      [[ $known_runs == *" $id "* ]] || printf '%s %s\n' "$id" "$rest"
    done
}

if [[ $issue == new ]]; then
  # gh prints the URL of the new issue; its last segment is the number.
  url=$(gh issue create --repo "$repo" --title "Factory live check: $scenario" \
    --body 'Throwaway issue for a live check of the factory workflow.')
  issue=${url##*/}
  say "created issue $issue: $url"
fi

before=$(labels)
if [[ " $before " == *' factory:implement '* ]]; then
  printf 'factory:implement is already on issue %s; applying it again starts nothing\n' "$issue" >&2
  exit 1
fi
known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"
comments_before=$(gh issue view "$issue" --repo "$repo" --json comments --jq '.comments | length')

say "labels: ${before:-none}"
set_label --add-label factory:implement
say 'applied factory:implement'
if [[ $scenario == review ]]; then
  trap 'set_label --remove-label factory:awaiting-review' EXIT
  set_label --add-label factory:awaiting-review
  say 'applied factory:awaiting-review'
fi

expected_runs=1
[[ $scenario == again ]] && expected_runs=2
acted=false
ended=false
last=''
for ((poll = 0; poll < max_polls; poll++)); do
  sleep "$poll_seconds"
  # A failed request skips this poll instead of ending the watch.
  now=$(labels) || continue
  runs=$(new_runs) || continue
  if [[ $now != "$last" ]]; then
    say "labels: ${now:-none}"
    last=$now
  fi

  if [[ $acted == false && " $now " == *' factory:in-progress '* ]]; then
    if [[ $scenario == again ]]; then
      set_label --add-label factory:implement
      say 'applied factory:implement again'
      acted=true
    elif [[ $scenario == cancel && -n $runs ]]; then
      run_id=${runs%% *}
      gh run cancel "$run_id" --repo "$repo" > /dev/null
      say "cancelled run $run_id"
      acted=true
    fi
  fi

  [[ -n $runs ]] || continue
  run_count=$(grep -c . <<< "$runs")
  open_count=$(grep -cv ' completed ' <<< "$runs" || true)
  if ((run_count >= expected_runs && open_count == 0)); then
    ended=true
    break
  fi
done

if [[ $ended == false ]]; then
  say "gave up after $((max_polls * poll_seconds)) seconds"
fi

printf '\n== runs ==\n'
while read -r id status conclusion url; do
  [[ -n $id ]] || continue
  printf '%s  %s  %s  %s\n' "$id" "$status" "$conclusion" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"' < /dev/null
done <<< "$(new_runs)"

printf '\n== labels ==\n%s\n' "$(labels)"

printf '\n== new comments ==\n'
gh issue view "$issue" --repo "$repo" --json comments \
  --jq '.comments['"$comments_before"':][] | "\(.createdAt)  \(.author.login): \(.body | split("\n")[0])"'

[[ $ended == true ]]
