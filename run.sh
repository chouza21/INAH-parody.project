#!/usr/bin/env bash
set -euo pipefail
project=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
engine=${BLAZIUM_BIN:-$project/../VibeSlop/BlaziumEditor_v0.9.198_linux.x86_64}
if [[ ! -x "$engine" ]]; then
  printf 'Blazium not found: %s\nSet BLAZIUM_BIN to the editor executable.\n' "$engine" >&2
  exit 1
fi
node=${LA_CASA_NODE:-$(command -v node || true)}
if [[ -z "$node" ]] || ! "$node" -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 15) ? 0 : 1)'; then
  printf '%s\n' 'La Casa needs Node.js 22.15 or newer. Set LA_CASA_NODE to its executable.' >&2
  exit 1
fi
if [[ ! -d "$project/runtime/node_modules/@napi-rs/canvas" ]]; then
  printf '%s\n' 'Missing runtime dependencies. Run npm ci --no-audit --no-fund in runtime/.' >&2
  exit 1
fi
export LA_CASA_NODE="$node"
exec "$engine" --path "$project" "$@"
