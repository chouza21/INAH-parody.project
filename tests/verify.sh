#!/usr/bin/env bash
set -euo pipefail
project=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
base=${TMPDIR:-$HOME/.hermes/cache/scratch}
probe=$(mktemp -d "$base/la-casa-verify.XXXXXX")
export XDG_CONFIG_HOME="$probe/config" XDG_DATA_HOME="$probe/data" XDG_CACHE_HOME="$probe/cache"
export LA_CASA_NODE=${LA_CASA_NODE:-$(command -v node)}
export TMPDIR="$probe"
printf 'Isolated Blazium settings, Node saves and logs: %s\n' "$probe"
run() {
  local name=$1
  shift
  bash "$project/run.sh" --headless --log-file "$probe/$name.log" "$@" 2>&1 | tee "$probe/$name.console"
  if grep -Eq '(^|[[:blank:]])(SCRIPT ERROR|ERROR):' "$probe/$name.console"; then
    printf '%s\n' "Engine errors in $name" >&2
    return 1
  fi
}
"$LA_CASA_NODE" "$project/tests/logic.mjs"
INAH_AUDIO_FIXTURE="$probe/audio-fixture.json" "$LA_CASA_NODE" --test "$project/runtime/view_export.test.mjs" "$project/runtime/tests/platform.test.mjs" "$project/runtime/tests/worker-replay.test.mjs" "$project/tests/audio_bridge.test.mjs" | tee "$probe/adapters.console"
run import --import
run pipe --script res://tests/worker_link_test.gd
run world --script res://tests/world_adapter.gd
run mirror --script res://tests/native_mirror_test.gd
run ui --script res://tests/native_ui_test.gd
run settings --script res://tests/settings_test.gd
run audio --script res://tests/native_audio_test.gd -- "$probe/audio-fixture.json"
run game --script res://tests/game_smoke.gd
