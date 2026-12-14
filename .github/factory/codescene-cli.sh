#!/usr/bin/env bash
# Installs the CodeScene CLI `cs` for a run into <directory>: one build, named by its URL and
# checked against the checksum of its archive. CodeScene's own install script takes the latest
# build, which would change the quality tool of a run without a commit.
# Usage: codescene-cli.sh <directory>
# The directory has to exist and be writable.

set -euo pipefail

# cs 1.0.39. The hash in the name is the build, the checksum is of the archive: change both
# together.
archive_url='https://downloads.codescene.io/enterprise/cli/cs-linux-amd64-cfde0186a84e0588ea0a0e4cc9b9cde8389bbe80.zip'
archive_sha256='7a0d25049e8ba67fbd334af645308251219621afc7c37bd1ac1eb77d15fec2df'

if [[ $# -ne 1 || ! -d $1 || ! -w $1 ]]; then
  printf 'usage: %s <directory>\n' "${0##*/}" >&2
  exit 2
fi
dir=$(cd "$1" && pwd)

archive=$(mktemp)
trap 'rm -f "$archive"' EXIT
curl -fsSL -o "$archive" "$archive_url"
printf '%s  %s\n' "$archive_sha256" "$archive" | sha256sum -c --quiet -
unzip -q -o "$archive" cs -d "$dir"
chmod 755 "$dir/cs"

# Without the variable cs asks its server for a newer version first.
printf 'CodeScene CLI: %s/cs, %s\n' "$dir" "$(CS_DISABLE_VERSION_CHECK=1 "$dir/cs" version)"
