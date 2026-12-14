#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Prepares the fixture of the probe, starts
# the run, collects its evidence and reads what the pull request shows afterwards.
# Usage: probe.sh <owner/repo> new
#        probe.sh <owner/repo> run <issue> <out-dir>
#        probe.sh <owner/repo> page <issue> <out-dir>
#        probe.sh <owner/repo> clean <issue>
#   new      create the label factory:probe and the fixture: issue, work branch, draft pull request
#   run      apply factory:probe, wait for the run and collect its job logs and the artifacts of
#            `gh aw audit` in <out-dir>; this starts a real run, which costs AI credits
#   page     print the body of the pull request as it is stored and as GitHub renders it, fetch
#            every address in it, and list the branch of the assets
#   clean    remove the fixture, the branch of the assets and the label

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
# safe-outputs.upload-asset.branch of factory-probe.md.
assets_branch='assets/factory-probe'
poll_seconds=10
max_polls=300
factory_dir=$(dirname "$0")

usage() {
  local name=${0##*/}
  printf 'usage: %s <owner/repo> new\n' "$name" >&2
  printf '       %s <owner/repo> run|page <issue> <out-dir>\n' "$name" >&2
  printf '       %s <owner/repo> clean <issue>\n' "$name" >&2
  exit 2
}

say() {
  printf '%s  %s\n' "$(date -u +%H:%M:%S)" "$1"
}

find_pr() {
  pr=$(gh pr list --repo "$repo" --head "factory/fq-$issue" --state open --json number --jq '.[0].number // empty')
  if [[ -z $pr ]]; then
    printf 'issue %s has no open pull request of factory/fq-%s\n' "$issue" "$issue" >&2
    exit 1
  fi
}

create_fixture() {
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the runs of factory-probe' --force
  "$factory_dir/fixture.sh" "$repo" new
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

# Returns 0 when the run has ended, 1 when the wait gave up.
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
    grep -qv ' completed ' <<< "$runs" || return 0
  done
  say "gave up after $((max_polls * poll_seconds)) seconds"
  return 1
}

# Per job its start, its seconds and its result, and per step of the job agent its seconds:
# the steps of the browser stand next to the ones a run has without it.
job_times() {
  gh api "repos/$repo/actions/runs/$1/jobs" --paginate --jq 'def seconds: sub("\\.[0-9]+"; "") | fromdate;
    .jobs[] |
      "    \(.name): \(.started_at) \(if .completed_at then (.completed_at | seconds) - (.started_at | seconds) else "-" end) s  \(.conclusion)",
      (select(.name == "agent") | .steps[] | select(.started_at and .completed_at) |
        "      \((.completed_at | seconds) - (.started_at | seconds)) s  \(.conclusion)  \(.name)")'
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
  local id=$1 event=$2 status=$3 conclusion=$4 url=$5 step
  local dir="$out/run-$id"
  mkdir -p "$dir"
  printf '\n%s  %s  %s  %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$url"
  printf '  jobs, and the steps of the job agent:\n'
  job_times "$id" || printf '    not readable\n'
  if gh run view "$id" --repo "$repo" --log > "$dir/jobs.log"; then
    for step in 'Install Playwright CLI' 'Install Playwright browsers' 'Install Playwright CLI skills'; do
      printf '  %s, the last lines:\n' "$step"
      step_output "$dir/jobs.log" agent "$step" | tail -n 15
    done
    printf '  upload_assets, Push assets:\n'
    step_output "$dir/jobs.log" upload_assets 'Push assets' | tail -n 40
  else
    printf '  the job logs are not readable\n'
  fi
  if gh aw audit "$id" --repo "$repo" -o "$dir/audit" > "$dir/audit.log" 2>&1; then
    printf '  artifacts: %s\n' "$dir/audit"
  else
    printf '  gh aw audit failed, see %s\n' "$dir/audit.log"
  fi
}

run_probe() {
  local ended=true id event status conclusion run_url
  find_pr
  if gh issue view "$issue" --repo "$repo" --json labels --jq '.labels[].name' | grep -qxF "$label"; then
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
  printf '\nnext: %s %s page %s %s\n      %s %s clean %s\n' "$0" "$repo" "$issue" "$out" "$0" "$repo" "$issue"

  [[ $ended == true ]]
}

# --- the page ---

# Fetches one address the way a browser does, following redirects, and prints what came back.
fetch() {
  local url=$1 file=$2
  curl -sL -o "$file" -w '    %{http_code}  %{content_type}  %{size_download} bytes  after %{num_redirects} redirects\n    last address: %{url_effective}\n' "$url" ||
    printf '    not fetched\n'
  printf '    %s\n' "$(file -b "$file" 2> /dev/null || true)"
}

show_page() {
  local n=0 url
  find_pr
  printf 'pull request %s: %s\n' "$pr" "$(gh api "repos/$repo/pulls/$pr" --jq '"\(.html_url)  draft=\(.draft)  updated \(.updated_at)\n  title: \(.title)"')"

  gh api "repos/$repo/pulls/$pr" --jq '.body // ""' > "$out/body.md"
  printf '\n== the body as stored, %s bytes ==\n' "$(wc -c < "$out/body.md")"
  cat "$out/body.md"

  gh api -H 'Accept: application/vnd.github.html+json' "repos/$repo/pulls/$pr" --jq '.body_html // ""' > "$out/body.html"
  printf '\n== the body as GitHub renders it, %s bytes ==\n' "$(wc -c < "$out/body.html")"
  cat "$out/body.html"
  printf '\n\n== the images of the rendered body ==\n'
  grep -o -E '<img[^>]*>' "$out/body.html" || printf 'none\n'

  printf '\n== every address of the stored and of the rendered body, fetched without a login ==\n'
  while read -r url; do
    [[ -n $url ]] || continue
    n=$((n + 1))
    printf '%s\n' "$url"
    fetch "$url" "$out/address-$n"
  done <<< "$(cat "$out/body.md" "$out/body.html" | grep -o -E 'https://[^] )"<>]+' | sed 's/&amp;/\&/g' | sort -u)"

  printf '\n== the branch %s ==\n' "$assets_branch"
  gh api "repos/$repo/commits?sha=$assets_branch&per_page=10" \
    --jq '.[] | "\(.sha[0:7])  \(.commit.committer.date)  \(.commit.author.name)  parents=\(.parents | length)  \(.commit.message | split("\n")[0])"' ||
    printf 'no such branch\n'
  gh api "repos/$repo/git/trees/$assets_branch" --jq '.tree[] | "  \(.size) bytes  \(.path)"' || true
}

# Every step runs although an earlier one failed, so that one missing piece does not keep the
# rest of the fixture alive.
clean() {
  local failed=0
  "$factory_dir/fixture.sh" "$repo" clean "$issue" || failed=1
  gh api -X DELETE "repos/$repo/git/refs/heads/$assets_branch" || failed=1
  gh label delete "$label" --repo "$repo" --yes || failed=1
  return "$failed"
}

[[ $# -ge 2 && $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]] || usage
repo=$1

case $2 in
  new)
    [[ $# -eq 2 ]] || usage
    create_fixture
    ;;
  clean)
    [[ $# -eq 3 && $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    clean
    ;;
  run | page)
    [[ $# -eq 4 && $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    out=$4
    mkdir -p "$out"
    if [[ $2 == run ]]; then
      run_probe 2>&1 | tee "$out/summary.txt"
    else
      show_page 2>&1 | tee "$out/page.txt"
    fi
    ;;
  *)
    usage
    ;;
esac
