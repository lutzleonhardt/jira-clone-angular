#!/usr/bin/env bash
# Applies a command label of the factory to an issue and prints every change of the issue's
# labels until the runs this started have ended, then their jobs, the issue's pull request with
# its commits and the new comments. It starts real runs, which cost AI credits, and it reports
# what happened without judging it.
# Usage: live-check.sh <owner/repo> <issue|new> <plan|implement> [plain|again|cancel] [runs]
#   new        instead of an issue number: create a throwaway issue for this check
#   plan       apply factory:plan and watch the runs of the workflow factory-plan
#   implement  apply factory:implement and watch the runs of the workflow factory-implement
#   plain      apply the label and watch (default)
#   again      apply the label a second time as soon as factory-status:running is set
#   cancel     cancel the first run as soon as factory-status:running is set
#   runs       how many runs the command is expected to start: 1 by default, for
#              factory:implement on an issue with a plan one more than its open tasks,
#              because the closing run follows the last task run, and one more again while a
#              comment is unread, because a feedback run comes first; count the tasks that
#              run will append among the open ones

set -euo pipefail

usage() {
  printf 'usage: %s <owner/repo> <issue|new> <plan|implement> [plain|again|cancel] [runs]\n' \
    "${0##*/}" >&2
  exit 2
}

[[ $# -ge 3 && $# -le 5 ]] || usage
[[ $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ && $2 =~ ^([0-9]+|new)$ ]] || usage
[[ $3 =~ ^(plan|implement)$ ]] || usage
repo=$1
issue=$2
label="factory:$3"
scenario=${4:-plain}
[[ $scenario =~ ^(plain|again|cancel)$ ]] || usage
expected_runs=${5:-1}
[[ $expected_runs =~ ^[1-9][0-9]*$ ]] || usage
# The second label event is a run of its own, although every job of it is skipped.
[[ $scenario == again ]] && expected_runs=$((expected_runs + 1))

workflow="factory-$3.lock.yml"
poll_seconds=5
max_polls=480
# A chain that was blocked or cancelled starts no next run and never reaches the expected
# number, so the watch also ends when no run was open for this many polls in a row.
quiet_polls=12

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

labels() {
  gh issue view "$issue" --repo "$repo" --json labels --jq '[.labels[].name] | sort | join(" ")'
}

set_label() {
  gh issue edit "$issue" --repo "$repo" "$1" "$2" > /dev/null
}

# One line per run that did not exist when the script started, oldest first: id, event,
# status, conclusion, URL. Comparing ids instead of timestamps keeps the clock of this machine
# out of it. Runs that other issues start in the meantime are listed as well.
new_runs() {
  gh run list --repo "$repo" --workflow "$workflow" --limit 20 \
    --json databaseId,event,status,conclusion,createdAt,url \
    --jq 'sort_by(.createdAt)[] | "\(.databaseId) \(.event) \(.status) \(.conclusion | if . == null or . == "" then "-" else . end) \(.url)"' |
    while read -r id rest; do
      [[ $known_runs == *" $id "* ]] || printf '%s %s\n' "$id" "$rest"
    done
}

if [[ $issue == new ]]; then
  # gh prints the URL of the new issue; its last segment is the number.
  url=$(gh issue create --repo "$repo" --title "Factory live check: $label, $scenario" \
    --body 'Throwaway issue for a live check of the factory workflow.')
  issue=${url##*/}
  say "created issue $issue: $url"
fi

before=$(labels)
if [[ " $before " == *" $label "* ]]; then
  printf '%s is already on issue %s; applying it again starts nothing\n' "$label" "$issue" >&2
  exit 1
fi
known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"
comments_before=$(gh issue view "$issue" --repo "$repo" --json comments --jq '.comments | length')

say "labels: ${before:-none}"
set_label --add-label "$label"
say "applied $label"

acted=false
ended=false
last=''
last_runs=''
quiet=0
for ((poll = 0; poll < max_polls; poll++)); do
  sleep "$poll_seconds"
  # A failed request skips this poll instead of ending the watch.
  now=$(labels) || continue
  runs=$(new_runs) || continue
  if [[ $now != "$last" ]]; then
    say "labels: ${now:-none}"
    last=$now
  fi
  if [[ $runs != "$last_runs" ]]; then
    say "runs: $(cut -d ' ' -f 1-4 <<< "$runs" | paste -sd ';' | sed 's/;/; /g')"
    last_runs=$runs
  fi

  if [[ $acted == false && " $now " == *' factory-status:running '* ]]; then
    if [[ $scenario == again ]]; then
      set_label --add-label "$label"
      say "applied $label again"
      acted=true
    elif [[ $scenario == cancel && -n $runs ]]; then
      run_id=${runs%% *}
      gh run cancel "$run_id" --repo "$repo" > /dev/null
      say "cancelled run $run_id"
      acted=true
    fi
  fi

  [[ -n $runs ]] || continue
  if grep -qv ' completed ' <<< "$runs"; then
    quiet=0
    continue
  fi
  quiet=$((quiet + 1))
  if (($(grep -c . <<< "$runs") >= expected_runs || quiet >= quiet_polls)); then
    ended=true
    break
  fi
done

if [[ $ended == false ]]; then
  say "gave up after $((max_polls * poll_seconds)) seconds"
fi

printf '\n== runs ==\n'
while read -r id event status conclusion url; do
  [[ -n $id ]] || continue
  printf '%s  %s  %s  %s  %s\n' "$id" "$event" "$status" "$conclusion" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"' < /dev/null
done <<< "$(new_runs)"

printf '\n== labels ==\n%s\n' "$(labels)"

pr=$(gh pr list --repo "$repo" --head "factory/fq-$issue" --state open --json number --jq '.[0].number // empty')
if [[ -n $pr ]]; then
  # What a closing run replaces, and what its end step reads next to the footer of the body.
  printf '\n== pull request %s ==\n' "$pr"
  gh pr view "$pr" --repo "$repo" --json title,body,isDraft,baseRefName --jq '
    "title: \(.title)",
    "draft: \(.isDraft)  base: \(.baseRefName)",
    "body, first line: \(.body | split("\n")[0] | rtrimstr("\r"))"'
  printf '\n== commits of pull request %s ==\n' "$pr"
  gh api "repos/$repo/pulls/$pr/commits" --jq '.[] | "\(.sha[0:7])  \(.commit.message | split("\n")[0])"'
fi

printf '\n== new comments ==\n'
gh issue view "$issue" --repo "$repo" --json comments \
  --jq '.comments['"$comments_before"':][] | "\(.createdAt)  \(.author.login): \(.body | split("\n")[0])"'

[[ $ended == true ]]
