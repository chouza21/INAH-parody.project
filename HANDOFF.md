# HANDOFF — La Casa · Blazium (agent-to-agent)

Read this first if you are an LLM picking this project up. It states where everything is,
what is verified, what is not, and the traps. Do not re-derive what is written here.

## What this is

Desktop port of **Gabriel's browser game** `INAH-parody.project` ("La Casa", Spanish
first-person psychological horror) onto **Blazium**, a Godot 4 fork.

- Upstream (source of truth, friend's repo): `https://github.com/chouza21/INAH-parody.project`
  - `main` at commit `4b2dedfd79a996f9ec15f2bace38c70307245096`, tag `v0.7.0-alpha.1`
    ("previa de sprites", sprite preview based on 0.6.3 — not the unreleased full 0.7).
  - A local clone existed at `/home/teo/Downloads/INAH-parody.project` on the porting machine.
    Re-clone from GitHub on any other machine; the commit above is what the port matches.
- This port lives on branch **`blazium-port`** of that same repository (pushed as an orphan /
  unrelated-history branch; `main` is untouched upstream work). The local working copy is
  `/home/teo/Documents/etc/INAH-parody.blazium` on Teo's desktop (`archBTW`, CachyOS).
- Port architecture: the original JavaScript game logic is **kept running unmodified** in a
  local Node worker; Blazium is the renderer / input / UI / audio host. Do not rewrite gameplay
  logic into GDScript unless explicitly asked — the upstream module set is deliberately intact.

## Environment

| Thing | Value |
|---|---|
| Engine | Blazium **0.9.198.release** (4.8.dev.blazium), commit `93d54add9`. A Godot fork. |
| Editor binary | `/home/teo/Documents/etc/VibeSlop/BlaziumEditor_v0.9.198_linux.x86_64` (override with `BLAZIUM_BIN`). `blazium-cli editors list` does **not** see this standalone copy. |
| System `godot` | Ignored on purpose. Do not use it for this project. |
| Node | **>= 22.15** (`LA_CASA_NODE` to override; box has v26.15.1). |
| npm deps | `runtime/package.json`: `@napi-rs/canvas`, `three`, `three-mesh-bvh`. Locked; `npm ci --ignore-scripts --no-audit --no-fund` in `runtime/`. `node_modules` is gitignored. |
| ffmpeg | Only needed to rebuild the voice pack (`tools/build_audio.mjs`); not needed to run. |
| Save dir | Blazium `user://progress/localStorage.json` (worker) and `user://settings.cfg`. Browser localStorage is never touched. |

`run.sh` resolves the engine from `BLAZIUM_BIN` or `../VibeSlop/BlaziumEditor_v0.9.198_linux.x86_64`
(valid on Teo's box only — set `BLAZIUM_BIN` elsewhere).

## Run / test

```bash
bash run.sh                # play (editor binary --path .)
bash run.sh --editor       # open the project in the Blazium editor (F5 runs game.tscn)
bash tests/verify.sh       # full verification, isolated XDG dirs, no user save touched
```

`tests/verify.sh` runs, in order: `tests/logic.mjs` (upstream logic), `node --test` on
`runtime/view_export.test.mjs`, `runtime/tests/platform.test.mjs`,
`runtime/tests/worker-replay.test.mjs`, `tests/audio_bridge.test.mjs`, then headless Blazium
gates: `--import`, `worker_link_test.gd` (OS pipe, UTF-8, large frame, cleanup), `world_adapter.gd`,
`native_mirror_test.gd`, `native_ui_test.gd`, `settings_test.gd`, `native_audio_test.gd`,
`game_smoke.gd` (real scene: 277 mesh nodes, start, movement, camera sync, inventory, night,
pause, reopen, reset). It fails on any `SCRIPT ERROR`/`ERROR:` line in the console. Exit 0 = green.

**Last full run: 2026-12-31, exit 0, 0 failures, 0 engine errors** (25 Node bridge tests + 4
games' test files; all Blazium gates pass).

## Layout

- `project.blazium` — Blazium project file. Main scene `game.tscn`.
- `game.tscn` — wires the world, UI, audio and worker together; main scene.
- `native/` — GDScript host:
  - `game.gd` — scene coordinator: input map, pointer capture, asset loading, error display.
  - `world.gd` — renderer adapter: consumes deltas from `runtime/view_export.mjs`, builds
    meshes/materials/textures/lights/camera/environment; cabin geometry is generated at runtime.
  - `mirror.gd` — bathroom mirror as a native reflection viewport (off-axis camera + clip plane).
  - `ui.gd`, `ui_dialogue.gd` — native Spanish menus, HUD, portrait, dialogue, endings.
  - `audio.gd` — streams OST, packed offline voice bank (`native-voice/voices.pack`), procedural
    fallback tracks. No network, no TTS at runtime.
  - `worker_link.gd` — stdin/stdout NDJSON link to the Node child (no listening port).
  - `settings.gd`, `settings_panel.gd` — display/FPS/VSync/sensitivity/audio settings; 12 s
    confirm-revert for display changes; saves atomically to `user://settings.cfg`.
- `runtime/src/` — the **39 upstream JS modules**, byte-identical to upstream except
  `runtime/src/main.js`: `WebGLRenderer` → `NativeRenderer` (import from `../platform.mjs`).
- `runtime/worker.mjs` — Node worker entry (imports `runtime/src/main.js`), `runtime/platform.mjs`
  (`NativeRenderer`, canvas shims), `runtime/view_export.mjs` (three.js scene → native delta),
  `runtime/audio_bridge.mjs` (audio event routing + pack indexing).
- `runtime/local-media/` — upstream media banks copied verbatim (37 files, incl. `musica/*.mp3`,
  `voces.js`, `voz06*.js`); `native-voice/voices.pack` (+`voices.json`, `fallback/`, `build.json`)
  is **generated** by `tools/build_audio.mjs` from those banks + `runtime/src/musica.js`
  (ffmpeg → Ogg Vorbis slices; Godot cannot decode Opus). Committed so a clone runs without ffmpeg.
  Regenerate with `node tools/build_audio.mjs`; `--check` verifies hashes.
- `tests/` — Blazium-side gates + `logic.mjs`; `docs/bridge.md` — wire contract; `docs/progress.md`
  — human-oriented handoff (verification details, screenshot refs); `docs/upstream/` — original docs.
- Ignored: `.godot/`, `runtime/node_modules/`. `docs/` and `runtime/` carry `.gdignore` so Blazium
  does not import them.

## Verified (really exercised, not claimed)

- Upstream logic, worker replays (bed/peephole raycasts, Juan portrait/voice, PageUp/PageDown,
  audio settings, legacy save migration), narrative/pursuit/TV/furniture/ritual/alcohol/repairs tests.
- Native world (277 mesh nodes), mirror reflection, UI, audio fixtures, settings screen.
- GPU: OpenGL Compatibility on RX 9070 XT (winding, UV, alpha cutouts, lights/shadows, mirror
  clip/orientation); real framebuffer renders saved as `docs/native-cabin.png`, `docs/settings.png`.
- Network-isolated bubblewrap run with read-only project passed the scene smoke.

## Not verified / open work

1. **No human playthrough.** Nobody has played a full night and compared with the browser build.
   Movement feel, chapter pacing, voice mix, fog/hemisphere lighting (approximations) and audio
   DSP (approximations) need Teo's / Gabriel's eyes and ears.
2. **No standalone executable.** This is an editor project (`bash run.sh`). Exporting a Linux
   binary needs Blazium 0.9.198 export templates + an export preset, and the export must ship
   the Node runtime, `runtime/` (with `node_modules`, `local-media`, `native-voice`) and `native/`
   — those live outside `res://` import; expect to design an export include filter or a launcher
   script. Not started.
3. Full 0.7 of the game is unreleased; the port matches the 0.7.0-alpha.1 sprite preview.

## Traps (learned the hard way — do not revert)

- Never use system `godot`; use `BLAZIUM_BIN`.
- `Blazium` CLI registry doesn't know the standalone editor. Locate the binary via `BLAZIUM_BIN`.
- Headless = Dummy RenderingServer + Dummy audio: fine for logic/fixture tests, but UI layout,
  render results and playback must be checked on the real renderer (see `godot-local-workflow`
  skill: `systemd-run --user ... --display-driver x11`, `Viewport.get_texture().get_image()`).
- In synthetic UI tests use `Viewport.push_input(event, true)` — coordinates from
  `get_global_rect()` are already viewport-local; applying the OS→viewport transform again
  silently misses controls (this was a real bug in the settings rollback test).
- Tests must keep isolated `XDG_CONFIG_HOME/DATA_HOME/CACHE_HOME` and `TMPDIR` (as `verify.sh`
  does) so no user save/settings and no project-explorer state leaks.
- `runtime/src/main.js` is the *only* upstream module allowed to differ. Keep it that way;
  `diff -rq` the rest against an upstream checkout at `4b2dedf` after any sync.
- `runtime/local-media` must stay byte-identical to upstream media (25+ shipped files). The
  pack `native-voice/voices.pack` is derived; if you touch audio, rebuild it and commit it.
- `runtime/node_modules` and `.godot/` are caches, never commit.
