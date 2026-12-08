#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Prepares the fixture of the probe (an
# issue, a branch with one commit of its own, a draft pull request), applies factory:probe,
# waits for the two runs this starts (one by the label, one dispatched by the workflow) and
# collects the evidence. It starts real runs, which cost AI credits.
# Usage: probe.sh <owner/repo> new <out-dir>
#        probe.sh <owner/repo> clean <issue>
#   new     create the fixture and run the probe
#   clean   close the pull request and the issue, delete the fixture branch and the label
# <out-dir> gets summary.txt (a copy of the output) and one directory per run with the logs
# of its jobs and the artifacts of `gh aw audit`.

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
base_branch='master'
skill_path='.github/skills/factory-run-note/SKILL.md'
chain_runs=2
poll_seconds=10
max_polls=240
# The chain also counts as ended when no run was open for this many polls in a row: a
# denied run dispatches no successor.
quiet_polls=6
# Jobs whose logs are kept, each with the step whose output goes into the summary.
logged_steps=(
  'pre_activation|Check team membership for workflow'
  'fixture|Find the pull request of the fixture branch'
  'activation|Check daily workflow token guardrail'
  'safe_outputs|'
  'chain|Dispatch the next hop'
)

usage() {
  printf 'usage: %s <owner/repo> new <out-dir>\n       %s <owner/repo> clean <issue>\n' "${0##*/}" "${0##*/}" >&2
  exit 2
}

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

# Creates the fixture branch from the default branch and gives it one commit of its own:
# the skill names another version there, so a run can tell which copy it loaded.
create_fixture_branch() {
  local base_sha file changed
  base_sha=$(gh api "repos/$repo/git/ref/heads/$base_branch" --jq '.object.sha')
  gh api -X POST "repos/$repo/git/refs" -f ref="refs/heads/$branch" -f sha="$base_sha" > /dev/null
  file=$(gh api "repos/$repo/contents/$skill_path?ref=$branch")
  changed=$(jq -r '.content' <<< "$file" | base64 -d | sed 's/^version: default-branch$/version: fixture-branch/')
  if ! grep -qx 'version: fixture-branch' <<< "$changed"; then
    printf '%s on %s has no line "version: default-branch"\n' "$skill_path" "$base_branch" >&2
    exit 1
  fi
  gh api -X PUT "repos/$repo/contents/$skill_path" -f branch="$branch" \
    -f message='Name the fixture branch in the run note skill' \
    -f sha="$(jq -r '.sha' <<< "$file")" -f content="$(base64 -w 0 <<< "$changed")" > /dev/null
  say "created $branch from $base_branch at ${base_sha:0:7}, with one commit of its own"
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
  local dir="$out/run-$id" actor entry job step job_id
  mkdir -p "$dir"
  actor=$(gh api "repos/$repo/actions/runs/$id" --jq '"\(.actor.login), triggered by \(.triggering_actor.login)"')
  printf '\n%s  %s  %s  %s  actor: %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$actor" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"'
  for entry in "${logged_steps[@]}"; do
    job=${entry%%|*}
    step=${entry#*|}
    job_id=$(gh run view "$id" --repo "$repo" --json jobs --jq ".jobs[] | select(.name == \"$job\") | .databaseId")
    [[ -n $job_id ]] || continue
    gh run view "$id" --repo "$repo" --job "$job_id" --log > "$dir/$job.log" || continue
    [[ -n $step && -s $dir/$job.log ]] || continue
    printf '  %s, step "%s":\n' "$job" "$step"
    step_output "$dir/$job.log" "$step"
  done
  if gh aw audit "$id" --repo "$repo" -o "$dir/audit" > "$dir/audit.log" 2>&1; then
    printf '  artifacts: %s\n' "$dir/audit"
  else
    printf '  gh aw audit failed, see %s\n' "$dir/audit.log"
  fi
}

run_probe() {
  local url comments_before ended=true id event status conclusion run_url
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the probe runs of factory-probe' --force
  # Fails here when the workflow is not on the default branch yet.
  known_runs=" $(gh run list --repo "$repo" --workflow "$workflow" --limit 20 --json databaseId --jq '.[].databaseId' | tr '\n' ' ')"

  # gh prints the URL of the new issue; its last segment is the number.
  url=$(gh issue create --repo "$repo" --title 'Factory run notes (throwaway)' \
    --body 'Throwaway issue of the run-time probe before the task chain is built.')
  issue=${url##*/}
  branch="factory/fixture-$issue"
  say "created issue $issue: $url"
  create_fixture_branch
  pr=$(gh api -X POST "repos/$repo/pulls" -F draft=true -f base="$base_branch" -f head="$branch" \
    -f title="[fixture] Run notes for issue $issue" \
    -f body="Throwaway pull request of the run-time probe for issue #$issue. Not for merging." --jq '.number')
  say "created draft pull request $pr from $branch"
  comments_before=$(gh issue view "$issue" --repo "$repo" --json comments --jq '.comments | length')

  gh issue edit "$issue" --repo "$repo" --add-label "$label" > /dev/null
  say "applied $label to issue $issue"
  watch_chain || ended=false

  printf '\n== runs ==\n'
  while read -r id event status conclusion run_url; do
    [[ -n $id ]] || continue
    report_run "$id" "$event" "$status" "$conclusion" "$run_url" < /dev/null
  done <<< "$(new_runs)"

  printf '\n== commits of pull request %s ==\n' "$pr"
  gh api "repos/$repo/pulls/$pr/commits" \
    --jq '.[] | "\(.sha[0:7])  \(.commit.author.name)  verified=\(.commit.verification.verified)  message=\(.commit.message | tojson)"'

  # Issues and pull requests share one number sequence: a higher number was filed later.
  printf '\n== issues and pull requests filed after pull request %s ==\n' "$pr"
  gh api "repos/$repo/issues?state=all&sort=created&direction=desc&per_page=20" \
    --jq ".[] | select(.number > $pr) | \"#\(.number)  \(.user.login)  \(.title)\""

  printf '\n== labels of issue %s ==\n%s\n' "$issue" \
    "$(gh issue view "$issue" --repo "$repo" --json labels --jq '[.labels[].name] | sort | join(" ")')"

  printf '\n== new comments on issue %s ==\n' "$issue"
  gh issue view "$issue" --repo "$repo" --json comments \
    --jq '.comments['"$comments_before"':][] | "--- \(.createdAt)  \(.author.login)\n\(.body)\n"'

  [[ $ended == true ]]
}

# Every step runs although an earlier one failed, so that one missing piece does not keep
# the rest of the fixture alive.
clean() {
  local branch="factory/fixture-$issue" pr failed=0
  pr=$(gh pr list --repo "$repo" --head "$branch" --state open --json number --jq '.[0].number // empty') || failed=1
  if [[ -n $pr ]]; then
    gh pr close "$pr" --repo "$repo" || failed=1
  fi
  gh api -X DELETE "repos/$repo/git/refs/heads/$branch" || failed=1
  gh issue close "$issue" --repo "$repo" || failed=1
  gh label delete "$label" --repo "$repo" --yes || failed=1
  return "$failed"
}

[[ $# -eq 3 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]] || usage
repo=$1

case $2 in
  new)
    out=$3
    mkdir -p "$out"
    run_probe 2>&1 | tee "$out/summary.txt"
    ;;
  clean)
    [[ $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    clean
    ;;
  *)
    usage
    ;;
esac
