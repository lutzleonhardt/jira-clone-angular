#!/usr/bin/env bash
# Throwaway, removed together with factory-probe.md. Prepares the fixture of the probe, prints
# through the API what an agent is to read through the GitHub tool, starts the run and collects
# its evidence.
# Usage: probe.sh <owner/repo> new
#        probe.sh <owner/repo> list <issue>
#        probe.sh <owner/repo> comment <issue>
#        probe.sh <owner/repo> outdate <issue>
#        probe.sh <owner/repo> run <issue> <out-dir>
#        probe.sh <owner/repo> clean <issue>
#   new      create the label factory:probe and the fixture: issue, work branch, draft pull request
#   list     print the comments of the issue and of its pull request as the API has them
#   comment  write what a human writes on the fixture, under the login of the caller: a comment
#            on the issue, one in the conversation of the pull request, a review with a text
#            and two comments on lines, a reply in the first thread, and the second resolved
#   outdate  change the line of the plan that the first review thread comments, by a commit on
#            the work branch
#   run      apply factory:probe, wait for the run and collect its job logs and the artifacts of
#            `gh aw audit` in <out-dir>; this starts a real run, which costs AI credits
#   clean    remove the fixture and delete the label

set -euo pipefail

label='factory:probe'
workflow='factory-probe.lock.yml'
# A pull request of the fork that holds the comments gh-aw wrote after five pushes; the prompt
# of factory-probe.md names the same number.
pushed_pr=57
# The start of the plan line that the first review thread comments, and what outdate makes of
# it; then the start of the line of the second thread.
commented_line='Append the line'
changed_line='Add the line'
resolved_line='- T1-AC-01'
poll_seconds=10
max_polls=300
factory_dir=$(dirname "$0")

usage() {
  local name=${0##*/}
  printf 'usage: %s <owner/repo> new\n' "$name" >&2
  printf '       %s <owner/repo> list|comment|outdate|clean <issue>\n' "$name" >&2
  printf '       %s <owner/repo> run <issue> <out-dir>\n' "$name" >&2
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

# The comments of an issue, or of the conversation of a pull request.
conversation() {
  gh api "repos/$repo/issues/$1/comments" --paginate --jq '.[] |
    "\(.id)  \(.created_at)  \(.user.login)  \(.author_association)  \(.html_url)\n    \(.body // "" | split("\n")[0] // "")"'
}

# A review that was started and not submitted has the state PENDING and no time.
reviews() {
  gh api "repos/$repo/pulls/$pr/reviews" --paginate --jq '.[] |
    "\(.id)  \(.submitted_at // "not submitted")  \(.state)  \(.user.login)  \(.author_association)  \(.html_url)\n    \(.body // "" | split("\n")[0] // "")"'
}

line_comments() {
  gh api "repos/$repo/pulls/$pr/comments" --paginate --jq '.[] |
    "\(.id)  \(.created_at)  \(.user.login)  \(.author_association)  review=\(.pull_request_review_id)  reply_to=\(.in_reply_to_id // "-")  \(.path) line=\(.line // "-") original_line=\(.original_line // "-")  \(.html_url)\n    hunk: \(.diff_hunk | split("\n")[-1])\n    \(.body // "" | split("\n")[0] // "")"'
}

# The state of a thread is in the GraphQL API only.
threads() {
  gh api graphql -F owner="${repo%%/*}" -F name="${repo##*/}" -F number="$pr" -f query='
    query($owner: String!, $name: String!, $number: Int!) {
      repository(owner: $owner, name: $name) {
        pullRequest(number: $number) {
          reviewThreads(first: 50) {
            nodes {
              id isResolved isOutdated
              comments(first: 50) {
                nodes {
                  databaseId url authorAssociation path line originalLine body
                  author { login }
                  replyTo { databaseId }
                }
              }
            }
          }
        }
      }
    }' --jq '.data.repository.pullRequest.reviewThreads.nodes[] |
      "thread \(.id)  resolved=\(.isResolved)  outdated=\(.isOutdated)",
      (.comments.nodes[] |
        "  \(.databaseId)  \(.author.login)  \(.authorAssociation)  reply_to=\(.replyTo.databaseId // "-")  \(.path) line=\(.line // "-") original_line=\(.originalLine // "-")  \(.url)\n      \(.body | split("\n")[0] // "")")'
}

list_all() {
  printf '\n-- issue %s: comments --\n' "$issue"
  conversation "$issue"
  printf '\n-- pull request %s: conversation --\n' "$pr"
  conversation "$pr"
  printf '\n-- pull request %s: reviews --\n' "$pr"
  reviews
  printf '\n-- pull request %s: comments on lines, REST --\n' "$pr"
  line_comments
  printf '\n-- pull request %s: review threads, GraphQL --\n' "$pr"
  threads
  printf '\n-- pull request %s: conversation --\n' "$pushed_pr"
  conversation "$pushed_pr"
}

create_fixture() {
  gh label create "$label" --repo "$repo" --color '5319e7' \
    --description 'Throwaway: start the runs of factory-probe' --force
  "$factory_dir/fixture.sh" "$repo" new
}

# The plan of the fixture on its work branch, as the contents API returns it.
plan_file() {
  gh api "repos/$repo/contents/docs/work/fq-$issue/plan.md?ref=factory/fq-$issue"
}

# The number of the first line of a text that holds a string, or nothing.
line_of() {
  grep -n -m 1 -F -- "$2" <<< "$1" | cut -d : -f 1 || true
}

write_comments() {
  local path="docs/work/fq-$issue/plan.md" text first second head root thread
  find_pr
  if conversation "$issue" | grep -q 'item I1'; then
    printf 'issue %s has the comments of the fixture already\n' "$issue" >&2
    exit 1
  fi
  text=$(plan_file | jq -r '.content' | base64 -d)
  first=$(line_of "$text" "$commented_line")
  second=$(line_of "$text" "$resolved_line")
  if [[ -z $first || -z $second ]]; then
    printf 'the plan of issue %s lacks a line to comment\n' "$issue" >&2
    exit 1
  fi

  gh issue comment "$issue" --repo "$repo" --body 'Fixture 25, item I1: a comment on the issue.'
  gh pr comment "$pr" --repo "$repo" --body 'Fixture 25, item P1: a comment in the conversation.'

  head=$(gh api "repos/$repo/pulls/$pr" --jq '.head.sha')
  jq -n --arg commit "$head" --arg path "$path" --argjson first "$first" --argjson second "$second" '{
    commit_id: $commit, event: "COMMENT", body: "Fixture 25, item R1: the text of the review.",
    comments: [
      {path: $path, line: $first, side: "RIGHT",
        body: "Fixture 25, item L1: a comment on a line. It gets a reply, and its line changes later."},
      {path: $path, line: $second, side: "RIGHT",
        body: "Fixture 25, item L2: a comment on a line. Its thread gets resolved."}]}' |
    gh api -X POST "repos/$repo/pulls/$pr/reviews" --input - --jq '"review \(.id) \(.state)"'

  root=$(gh api "repos/$repo/pulls/$pr/comments" \
    --jq '.[] | select(.body | startswith("Fixture 25, item L1:")) | .id')
  gh api -X POST "repos/$repo/pulls/$pr/comments/$root/replies" \
    -f body='Fixture 25, item L1a: a reply.' --jq '"reply \(.id) to \(.in_reply_to_id)"'

  thread=$(gh api graphql -F owner="${repo%%/*}" -F name="${repo##*/}" -F number="$pr" -f query='
    query($owner: String!, $name: String!, $number: Int!) {
      repository(owner: $owner, name: $name) {
        pullRequest(number: $number) {
          reviewThreads(first: 50) { nodes { id comments(first: 1) { nodes { body } } } }
        }
      }
    }' --jq '.data.repository.pullRequest.reviewThreads.nodes[] |
      select(.comments.nodes[0].body | startswith("Fixture 25, item L2:")) | .id')
  gh api graphql -F thread="$thread" -f query='
    mutation($thread: ID!) {
      resolveReviewThread(input: {threadId: $thread}) { thread { id isResolved } }
    }' --jq '.data.resolveReviewThread.thread | "thread \(.id) resolved=\(.isResolved)"'
}

outdate() {
  local path="docs/work/fq-$issue/plan.md" branch="factory/fq-$issue" file text changed
  file=$(plan_file)
  text=$(jq -r '.content' <<< "$file" | base64 -d)
  changed=${text/$commented_line/$changed_line}
  if [[ $changed == "$text" ]]; then
    printf 'the plan of %s has no line with "%s"\n' "$branch" "$commented_line" >&2
    exit 1
  fi
  gh api -X PUT "repos/$repo/contents/$path" -f branch="$branch" \
    -f sha="$(jq -r '.sha' <<< "$file")" \
    -f message='docs: reword the instruction of the chain fixture' \
    -f content="$(printf '%s\n' "$changed" | base64 -w 0)" --jq '.commit.sha' |
    sed "s|^|committed on $branch: |"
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
  local dir="$out/run-$id"
  mkdir -p "$dir"
  printf '\n%s  %s  %s  %s\n  %s\n' "$id" "$event" "$status" "$conclusion" "$url"
  gh run view "$id" --repo "$repo" --json jobs --jq '.jobs[] | "    \(.name): \(.status) \(.conclusion)"'
  if gh run view "$id" --repo "$repo" --log > "$dir/jobs.log"; then
    printf '  probe_start:\n'
    step_output "$dir/jobs.log" probe_start 'Name the pull request and comment the start'
    printf '  review threads a step before the agent lists with gh:\n'
    step_output "$dir/jobs.log" agent 'List the review threads with gh'
    printf '  lines of the job log on the guard policy:\n'
    grep -i 'min-integrity' "$dir/jobs.log" | cut -f 3- | sed 's/^/      /' || true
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
  printf '== before the run ==\n'
  list_all

  printf '\n'
  gh issue edit "$issue" --repo "$repo" --add-label "$label" > /dev/null
  say "applied $label to issue $issue"
  watch_run || ended=false

  printf '\n== runs ==\n'
  while read -r id event status conclusion run_url; do
    [[ -n $id ]] || continue
    report_run "$id" "$event" "$status" "$conclusion" "$run_url" < /dev/null
  done <<< "$(new_runs)"

  printf '\n== after the run ==\n'
  list_all
  printf '\nnext: %s %s clean %s\n' "$0" "$repo" "$issue"

  [[ $ended == true ]]
}

# Every step runs although an earlier one failed, so that one missing piece does not keep the
# rest of the fixture alive.
clean() {
  local failed=0
  "$factory_dir/fixture.sh" "$repo" clean "$issue" || failed=1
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
  list | comment | outdate | clean)
    [[ $# -eq 3 && $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    case $2 in
      list)
        find_pr
        list_all
        ;;
      comment) write_comments ;;
      outdate) outdate ;;
      clean) clean ;;
    esac
    ;;
  run)
    [[ $# -eq 4 && $3 =~ ^[0-9]+$ ]] || usage
    issue=$3
    out=$4
    mkdir -p "$out"
    run_probe 2>&1 | tee "$out/summary.txt"
    ;;
  *)
    usage
    ;;
esac
