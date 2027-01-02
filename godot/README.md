# La Casa — Godot port

Source reference: local branch `feat/godot-port`, based on v0.8 commit `6e32f865cff4981e3b45b351215bd2dfc7568c6f`. The original game stays at the repository root. The port uses native Godot rendering and input; it invokes the existing JavaScript rules locally with Node rather than reimplementing them. Same story text, coordinates, controls, Spanish UI and save semantics as the browser release.

## Run locally

From the repository root, with Godot 4.8 and Node 26 on PATH:

```sh
godot --headless --path godot --import
godot --path godot
```

In the editor, import `godot/project.godot` and run the main scene. Keep `godot/` next to the repository's `src/` folder; a standalone exported binary is not supported yet (the Node worker reads `src/` as loose files). The port uses its own `user://godot-save.json` and doesn't overwrite the browser save.

## What is ported

| System | Native implementation |
| --- | --- |
| House, lights, collision | `assets/house.glb` + `house.json` from `tools/export_house.mjs` (434 meshes, 55,332 triangles, 54 solids, 25 light fixtures, 19 textures) |
| Movement, HUD, saves, opening loop, faint/recovery, retry | `scripts/player.gd`, `hud.gd`, `game.gd` |
| Day/night, guests, sleep, economy, stock, phone, TV bulletin, inventory, social listen | original `src/` rules via `bridge/engine.mjs` + `bridge/session.gd`; phone/TV/door native UI |
| Branching dialogue | original `charla.js` hosted headlessly by `bridge/dialogue_host.mjs`/`dialogue_loader.mjs` |
| Residents, poses, speech | `scripts/residents.gd` (exported recortes, tested transforms), `scripts/speech.gd` (local Opus voice clips) |
| Peephole portraits | `assets/portraits/*.png` (24 files, `tools/export_portraits.mjs`), round lens in `hud.gd` |
| TV screen states + break | `assets/screens/*.png` (`tools/export_screens.mjs`), `scripts/props.gd` |
| Yorick portrait glow, bath stench smoke, vigilia silhouette | `scripts/props.gd`, `assets/props/vigilia.webp` |
| Renovation / obra 07 (Isma jobs, moved furniture + collision, tools, chapter 2 preparations) | `bridge/renovation.mjs`, `scripts/renovation.gd` |
| Investigation (camera, photos, album, desk, analysis, calibration, Pablo's lot) | `bridge/investigation.mjs`, `scripts/investigation.gd` |
| Anomalies AP01–AP07 / AN01–AN07, vigía/plano visitors, P-key plan | `bridge/anomalies.mjs`, `scripts/anomalies.gd`, `assets/anomalies/*` (`tools/export_anomaly_assets.mjs`) |
| Night chase (acecho 0.7), revolver, shooting | `bridge/pursuit.mjs`, `scripts/acecho.gd`, `assets/pursuit/*` (`tools/export_pursuit_assets.mjs`) |
| Death cinematics (five impostors + intoxication), gabri atasco scene, bath stench notice, game-over screens | `scripts/terror.gd` |
| Non-musical foley, terror effects, synthesized 0.7 themes (`persecucion07`, `muerte07-*`), ambient loops | `scripts/audio_casa.gd`, `scripts/foley.gd`, `bridge/audio.mjs` |

## Tests

Node (from the repo root):

```sh
node --test godot/tools/house_export.test.mjs godot/tools/resident_export.test.mjs godot/tests/*.test.mjs
node godot/tests/bridge_run_godot.mjs        # 19/19 real Godot<->Node checks
node godot/tests/audio_bridge_run_godot.mjs  # 174-check audio suite in a temp project
```

Godot headless (isolate the user dir so saves don't leak between runs):

```sh
for t in movement hud interaction fridge foley speech recovery opening props renovation investigation anomalies acecho terror audio integration; do
  godot --headless --path godot --fixed-fps 60 --script "res://tests/$t.gd"
done
```

Every script prints a `LA_CASA_*_OK` marker and exits non-zero on failure. `integration.gd` drives the shipped `main.tscn` end to end: renovation job → panel → confirm, TV break event, investigation desk/gallery/F key, peephole visitor photo, anomaly examine + photo evidence, chase aim filter + revolver pickup/R load/HUD, intoxication cinematic → game over screen, and the day-5 vigilia cutscene.

Assets are generated from the original source, never redrawn by hand. The exporters need an isolated canvas package (not added to the project dependencies):

```sh
npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
node godot/tools/export_house.mjs          # also house.glb + house.json (--check)
node godot/tools/export_residents.mjs
node godot/tools/export_portraits.mjs
node godot/tools/export_screens.mjs
node godot/tools/export_props.mjs
node godot/tools/export_anomaly_assets.mjs
node godot/tools/export_pursuit_assets.mjs
```

Each exporter supports `--check` and re-renders to compare bytes.

## Not ported yet

- **Music tracks from `local-media/musica/*.mp3`** (`dia`, `noche`, `final`, `monoco`, `persecucion`) and the `musica.js` sequencer ids are absent from this sparse checkout; `audio_casa.gd` ignores those ids (no substitute is generated). The 0.7 synthesized scores (`persecucion07`, `muerte07-*`) do play.
- **Packaged export**: Godot export templates are not installed and the Node bridge needs loose `src/` + `godot/bridge/` files, so no standalone binary.
- **Browser suite** (`npm test`, Playwright) not run: Chromium missing.
- **Feel and visual parity**: timings, colours, animation and audio are asserted numerically in tests, never judged by eye. A real playthrough on a GPU/display is required to sign off the look of the chase sprites, cinematics and anomaly props.

See the [migration checkpoint](../docs/handoffs/godot-port.md) for the exact verified commands and open items.
