#!/usr/bin/env bash
# Brings the GitHub configuration of a repository to the state the factory needs, then prints it.
# Usage: bootstrap.sh <owner/repo>
# The repository has no default: in the clone of a fork, gh may resolve to the upstream.
# Safe to run again. The value of a secret is never handled here; its owner sets it. The secrets
# are COPILOT_GITHUB_TOKEN, for every run, and CS_ACCESS_TOKEN, for the quality tool of a task run.

set -euo pipefail

if [[ $# -ne 1 || ! $1 =~ ^[A-Za-z0-9-]+/[A-Za-z0-9._-]+$ ]]; then
  printf 'usage: %s <owner/repo>\n' "${0##*/}" >&2
  exit 2
fi
repo=$1

# A fixed color keeps a second run from changing anything: without one, gh picks a random color.
label() {
  gh label create "$1" --repo "$repo" --color "$2" --description "$3" --force
}

label 'factory:plan' '5319e7' 'Command: start a plan run for this issue'
label 'factory:implement' '1d76db' 'Command: start an implement run for this issue'
label 'factory-status:running' 'fbca04' 'Status: a factory run is active'
label 'factory-status:your-turn' 'c5def5' 'Status: the factory has stopped; the next command is yours'
label 'factory-status:blocked' 'd93f0b' 'Status: the last run did not reach its result; apply the command to retry'
label 'factory-status:review' '0e8a16' 'Status: the draft PR waits for human review'

gh repo edit "$repo" --enable-issues

# Without it no workflow of the repository runs.
gh api --method PUT "repos/$repo/actions/permissions" -F enabled=true

# Lets workflow jobs create pull requests; the default permission of the workflow token stays read.
gh api --method PUT "repos/$repo/actions/permissions/workflow" \
  -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true

printf '== labels ==\n'
gh label list --repo "$repo" --limit 1000 --json name,color,description \
  --jq 'map(select(.name | startswith("factory:") or startswith("factory-status:"))) | sort_by(.name)[] | [.name, .color, .description] | @tsv'

printf '== issues ==\n'
gh repo view "$repo" --json hasIssuesEnabled

printf '== actions ==\n'
gh api "repos/$repo/actions/permissions"

printf '\n== workflow permissions ==\n'
gh api "repos/$repo/actions/permissions/workflow"

printf '\n== secrets ==\n'
secret_names=$(gh secret list --repo "$repo" --json name --jq '.[].name')
for secret in COPILOT_GITHUB_TOKEN CS_ACCESS_TOKEN; do
  if grep -qx "$secret" <<< "$secret_names"; then
    printf '%s: present\n' "$secret"
  else
    printf '%s: missing; set it with: gh secret set %s --repo %s\n' "$secret" "$secret" "$repo"
  fi
done
