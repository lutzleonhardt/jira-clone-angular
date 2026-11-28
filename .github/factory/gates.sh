#!/usr/bin/env bash
# Entry point of the gate. Usage: gates.sh [config-file]   (default: gates.conf next to this script)
# Starts gates.mjs with error output merged into stdout, so stdout is the complete log and the
# verdict its last line. Without Node no check can run; that is reported in the verdict format.

if ! command -v node > /dev/null 2>&1; then
  printf 'gates: node not found\n\n'
  printf 'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=none misconfigured=node\n'
  exit 2
fi

exec node "$(dirname "${BASH_SOURCE[0]}")/gates.mjs" "$@" 2>&1
