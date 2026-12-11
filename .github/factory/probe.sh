#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Applies factory:probe to the issue of a
# fixture, waits for the run this starts and collects its evidence. It starts a real run, which
# costs AI credits.
# Usage: probe.sh <owner/repo> <issue|new> <out-dir>
#        probe.sh <owner/repo> clean <issue>
#   new     instead of an issue number: create the fixture first (issue, work branch, draft
#           pull request, a second base branch, a comment of the caller)
#   clean   remove the fixture of an issue and delete the label factory:probe
# <out-dir> gets summary.txt (a copy of the output) and one directory per run with its job
# logs and the artifacts of `gh aw audit`.

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
base_branch='master'
chain_runs=1
poll_seconds=10
max_polls=300
# The chain also counts as ended when no run was open for this many polls in a row: a
# denied run dispatches no successor.
quiet_polls=6
factory_dir=$(dirname "$0")

usage() {
  printf 'usage: %s <owner/repo> <issue|new> <out-dir>\n       %s <owner/repo> clean <issue>\n' "${0##*/}" "${0##*/}" >&2
  exit 2
}

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

# The branch the dispatched run names as another base; see the prompt of factory-probe.md.
second_base() {
  printf 'factory/fixture-base-%s' "$issue"
}

pr_state() {
  gh api "repos/$repo/pulls/$pr" \
    --jq '"title=\(.title | @json) draft=\(.draft) state=\(.state) base=\(.base.ref)"'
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

# Returns 0 when the chain has ended, 1 when the wait gave up. Every change of the run list
# also prints the pull request, so the output shows what each run left on it.
watch_chain() {
  local poll runs last='' quiet=0
  for ((poll = 0; poll < max_polls; poll++)); do
    sleep "$poll_seconds"
    # A failed request skips this poll instead of ending the watch.
    runs=$(new_runs) || continue
    [[ -n $runs ]] || continue
    if [[ $runs != "$last" ]]; then
      say "runs: $(cut -d ' ' -f 1-4 <<< "$runs" | paste -sd ';' | sed 's/;/; /g')"
      say "pull request $pr: $(pr_state || echo 'not readable')"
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
  local dir="$out/run-$id" actor
  mkdir -p "$dir"
  actor=$(gh api "repos/$repo/actions/runs/$id" --jq '"\(.actor.login), triggered by \(.triggering_actor.login)"')
  printf '\n%s  %s  %s  %s  actor: %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$actor" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"'
  if gh run view "$id" --repo "$repo" --log > "$dir/jobs.log"; then
    printf '  role check:\n'
    step_output "$dir/jobs.log" pre_activation 'Check team membership for workflow'
    printf '  probe_start:\n'
    step_output "$dir/jobs.log" probe_start 'Name the run and its pull request'
    printf '  comments a step before the agent lists with gh (id, author, association):\n'
    step_output "$dir/jobs.log" agent 'List the comments of the issue with gh'
    printf '  chain:\n'
    step_output "$dir/jobs.log" chain 'Dispatch the next hop'
  else
    printf '  the job logs are not readable\n'
  fi
  if gh aw audit "$id" --repo "$repo" -o "$dir/audit" > "$dir/audit.log" 2>&1; then
    printf '  artifacts: %s\n' "$dir/audit"
  else
    printf '  gh aw audit failed, see %s\n' "$dir/audit.log"
  fi
}

# The comments of an issue or a pull request with what the integrity filter rates: the
# association of the author.
comments() {
  gh api "repos/$repo/issues/$1/comments" --paginate \
    --jq '.[] | "--- \(.id)  \(.created_at)  \(.user.login)  \(.author_association)\n\(.body)\n"'
}

report_pull_request() {
  printf '\n== pull request %s ==\n%s\n' "$pr" "$(pr_state)"
  printf '\n-- body --\n'
  gh api "repos/$repo/pulls/$pr" --jq '.body'
  printf '\n-- timeline --\n'
  gh api "repos/$repo/issues/$pr/timeline" --paginate \
    --jq '.[] | select(.event != "commented" and .event != "committed") |
      "\(.created_at)  \(.event)  \(.actor.login // "-")  \(.rename // {} | tojson)"'
  printf '\n-- edits of the body --\n'
  gh api graphql -F owner="${repo%%/*}" -F name="${repo##*/}" -F number="$pr" -f query='
    query($owner: String!, $name: String!, $number: Int!) {
      repository(owner: $owner, name: $name) {
        pullRequest(number: $number) {
          userContentEdits(first: 20) { nodes { editedAt editor { login } diff } }
        }
      }
    }' --jq '.data.repository.pullRequest.userContentEdits.nodes | reverse | .[] |
      "--- \(.editedAt)  \(.editor.login // "-")\n\(.diff // "")\n"'
}

create_fixture() {
  local fixture base_sha
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the runs of factory-probe' --force
  fixture=$("$factory_dir/fixture.sh" "$repo" new)
  printf '%s\n' "$fixture"
  issue=$(sed -n 's/^issue \([0-9][0-9]*\):.*/\1/p' <<< "$fixture")
  pr=$(sed -n 's/^draft pull request \([0-9][0-9]*\)$/\1/p' <<< "$fixture")
  if [[ -z $issue || -z $pr ]]; then
    printf 'the output of fixture.sh names no issue or no pull request\n' >&2
    exit 1
  fi
  base_sha=$(gh api "repos/$repo/git/ref/heads/$base_branch" --jq '.object.sha')
  gh api -X POST "repos/$repo/git/refs" -f ref="refs/heads/$(second_base)" -f sha="$base_sha" > /dev/null
  say "created the branch $(second_base) at ${base_sha:0:7}"
  # The comment of the owner the runs find next to the comments of github-actions[bot].
  gh issue comment "$issue" --repo "$repo" \
    --body 'A comment of the caller of probe.sh, written before the label was applied.' > /dev/null
  say 'commented on the issue as the caller'
}

# A further round on the fixture an earlier round created.
use_fixture() {
  pr=$(gh pr list --repo "$repo" --head "factory/fq-$issue" --state open --json number --jq '.[0].number // empty')
  if [[ -z $pr ]]; then
    printf 'issue %s has no open pull request of factory/fq-%s\n' "$issue" "$issue" >&2
    exit 1
  fi
  if gh issue view "$issue" --repo "$repo" --json labels --jq '.labels[].name' | grep -qxF "$label"; then
    printf '%s is already on issue %s; applying it again starts nothing\n' "$label" "$issue" >&2
    exit 1
  fi
}

run_probe() {
  local ended=true id event status conclusion run_url
  if [[ $issue == new ]]; then
    create_fixture
  else
    use_fixture
  fi
  # Fails here when the workflow is not on the default branch yet.
  known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"
  say "pull request $pr before the runs: $(pr_state)"

  gh issue edit "$issue" --repo "$repo" --add-label "$label" > /dev/null
  say "applied $label to issue $issue"
  watch_chain || ended=false

  printf '\n== runs ==\n'
  while read -r id event status conclusion run_url; do
    [[ -n $id ]] || continue
    report_run "$id" "$event" "$status" "$conclusion" "$run_url" < /dev/null
  done <<< "$(new_runs)"

  report_pull_request
  printf '\n== comments on issue %s ==\n' "$issue"
  comments "$issue"
  printf '\n== comments on pull request %s ==\n' "$pr"
  comments "$pr"
  printf '\nnext: %s %s clean %s\n' "$0" "$repo" "$issue"

  [[ $ended == true ]]
}

# Every step runs although an earlier one failed, so that one missing piece does not keep the
# rest of the fixture alive.
clean() {
  local failed=0
  "$factory_dir/fixture.sh" "$repo" clean "$issue" || failed=1
  gh api -X DELETE "repos/$repo/git/refs/heads/$(second_base)" || failed=1
  gh label delete "$label" --repo "$repo" --yes || failed=1
  return "$failed"
}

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
