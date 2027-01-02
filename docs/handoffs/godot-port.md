# La Casa: Godot port checkpoint (0.8)

## Baseline and decisions

- Browser reference: **La Casa 0.8** ("Convivencia, amistades y absoluto caos"), taken from the `v0.8` release asset `LaCasa-0.8.zip` (the repo `main` only had the 0.7 commit). `src/`, `local-media/` and root files now match that zip; `src/` is never modified by the port.
- Port lives in `godot/`. Godot 4.8 (`/usr/bin/godot 4.8.stable.arch_linux.6b1d9928d`), Node 26. Godot owns rendering/input/audio; a local Node worker (`godot/bridge/engine.mjs` over JSON lines via `bridge/session.gd`) runs the original `src/` rules unchanged. 0.8 state methods exposed by `bridge/v08.mjs` (registered in `engine.mjs`).
- Assets are exported from the original source with `godot/tools/export_*.mjs` (`--check` byte parity; isolated `@napi-rs/canvas` under `$TMPDIR/lacasa-house-canvas`). The house exporter pins the daily anomaly roll and names the family portraits (`metadata.retratos`).

## Verification (final run)

| Check | Command | Result |
| --- | --- | --- |
| Original 0.8 rule/dialogue suites | `npm run test:08` | 61 pass, 0 fail, 1 skipped |
| Port Node tests | `node --test godot/tests/*.test.mjs godot/tools/house_export.test.mjs godot/tools/resident_export.test.mjs` | 62/62 pass |
| All exporters `--check` | `export_{house,residents,portraits,screens,props,anomaly_assets,pursuit_assets}.mjs --check` | byte-identical (house 440 meshes, 55,884 tris; residents 42 textures/49 poses; portraits 29 PNGs) |
| Godot<->Node transports | `node godot/tests/bridge_run_godot.mjs`; `node godot/tests/audio_bridge_run_godot.mjs` | 19/19; 201 checks |
| Godot headless gate | `movement hud interaction fridge foley speech recovery opening props renovation investigation anomalies acecho terror audio residents residents08 switch_vista social_vista integration integration08` | all exit 0, `LA_CASA_*_OK`, no ERROR/WARNING lines |

0.8 suites: `residents08.gd` (poses08/expressions/gift variants/chair transform/social API), `switch_vista.gd` (295 checks), `social_vista.gd` (1606 checks, 53 cross-checked fixtures vs `src/escenaSocial08.js`), `terror.gd` (282 checks incl. katana), `audio.gd` (201 checks incl. mp3 + viego), `integration08.gd` (main.tscn: café shelf/stock, Isolde retratos + inspection, social camera + music override, katana via real K key, chair cinematic via `interact("resident:switchboy")`).

## 0.8 integration notes (game.gd)

- Dialogue views carry `musica`, `social` (`{k, participantes, lugar, encuadre, musica, speaker, expresion}`), `vozId`, `expresion` (from `dialogue_host.mjs`). `game.gd::_show_dialogue` starts/stops `social_vista.gd`, sets `_dialogue_musica`, applies resident talk faces (`residents.hablar`) and passes `vozId` to `speech.request`.
- `_update_music()` mirrors `main.js` frame(): dialogue `musica08` override → final/noche/día/dialogue-id theme, dedup inside `audio_casa.tema()`. Music reads `local-media/musica/*.mp3` from the repo (not copied into the project); synthesized `viego`/`viegoRomantico`/`persecucion07`/`muerte07-*` come from `bridge/audio.mjs`.
- `switch_vista.gd`: `tick(dt,{reposicion,cinematica})` runs right after `terror.tick`; `bloquea()` gates input; `interact("resident:<id>")` calls `interactuar(id)` before opening dialogue; its scene lines go through `_open_pages` with a done callback (next tick continues). Detached chair pieces are freed in `NOTIFICATION_PREDELETE` (leak fix).
- `terror.gd`: `tecla("K"|"Enter"|"NumpadEnter")` called from `_input` while blocked; overlay adds `eleccion` text and `destello` flash; `rescue_finished` restores HUD/residents/state.
- Retratos: `game.gd::_setup_retratos/_sync_retratos` swaps every `metadata.retratos` node to `assets/props/isolde08.webp` while `state.viego08.retratos` is truthy (a day number, not a bool — use the truthiness helper), zones for `Examinar el retrato de Isolde`, pages from `viego_inspeccion` op → `inspeccionar_retratos_viego`.
- Fridge 0.8: `fridge.gd` café shelf layout/zones (`cafe_<id>`), `game.gd` builds cup meshes, `Beber capuchino` action → `drink_cafe` op; HUD stock readout `CAPUCHINOS n · CERVEZAS n`.
- Menu version text is "0.8 / Convivencia, amistades y absoluto caos".

## Windows / other computers

- `bridge/session.gd` no longer rejects non-Linux desktops (`OS.has_feature("pc")`); `OS.execute_with_pipe` is implemented on Windows too (verified in Godot 4.8 source: `PeekNamedPipe`/`ReadFile`/`WriteFile`).
- Node lookup order: `LACASA_NODE` env → bundled `res://runtime/win-x64/node.exe` (Windows, committed) or `res://runtime/linux-x64/node` (not bundled) → `node.exe`/`node` from PATH.
- A missing/broken worker is now visible: `game.gd::_fail_bridge` prints to stderr and shows the message on the menu (`hud.set_error`); `_start()` re-shows it when `ready_to_play` is false. Covered by `tests/menu_bridge_error.gd` (forces `LACASA_NODE=/nonexistent`).
- MP3 score path is built with `path_join(...).simplify_path()` so `res://../local-media/musica` resolves on Windows.
- Voices still need `ffmpeg` on PATH (optional; silent without it).

## Known limits / open

1. **Packaged export** (PCK/exe) not done: no export templates; the port needs loose `src/`, `local-media/` next to `godot/`. Windows source run works thanks to the bundled `node.exe`.
2. **Browser Playwright suite** not run (Chromium missing).
3. **Feel / visual / audible parity** unverified by human eye/ear: every check is numeric/structural.
4. Approximations: acecho occlusion height map; resident photo `clara` clamp; switch_vista solid restore index; anomalies photo occlusion trimesh baked from initial GLB; no speech rate per phase; `_update_music` is polled each physics frame (cheap due to tema dedup).
5. Release hygiene: the `v0.9` GitHub tag on `main` was cut from the 0.7-based port commit `3d757f2`; the 0.8 port supersedes it.
