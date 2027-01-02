# La Casa — Godot port

Native Godot 4.8 port of **La Casa 0.8** ("Convivencia, amistades y absoluto caos"). The browser game stays at the repository root; the 0.8 source in `src/` / `local-media/` is the one from the `v0.8` release asset and is the reference for every rule. The port uses native Godot rendering and input and runs the existing JavaScript rules locally with Node (never a second implementation of the rules). Same story text, coordinates, controls, Spanish UI and save semantics as the browser release.

## Run locally

From the repository root, with Godot 4.8:

```sh
godot --headless --path godot --import
godot --path godot
```

In the editor, open `godot/project.godot` and run the main scene (F5). Keep the downloaded folder intact: `godot/` must stay next to `src/` and `local-media/` (the Node worker reads `src/` as loose files; the music player reads `local-media/musica/*.mp3`).

Rules worker runtime:

- **Windows**: the official Node 26.15.1 runtime ships in the repo at `godot/runtime/win-x64/node.exe` and is picked up automatically — nothing to install.
- **Linux / macOS**: Node 26 must be on `PATH` (`node`), or set `LACASA_NODE=/absolute/path/to/node`. (A bundled Linux runtime is not included to keep the zip small.)
- Voice clips are decoded with `ffmpeg` on PATH; without it the game runs but dialogue voices are silent.

If Node cannot start, the menu shows the exact error under the title instead of ignoring "Despertar". No standalone binary yet. The port uses its own `user://godot-save.json` and never touches the browser save.

## What is ported (0.8 state)

| System | Native implementation |
| --- | --- |
| House, lights, collision, movable furniture, family portraits | `assets/house.glb` + `house.json` from `tools/export_house.mjs` (440 meshes, 55,884 triangles, 54 solids, 25 light fixtures) |
| Movement, HUD (stock readout, revolver, terror overlay), saves, opening loop, faint/recovery, retry | `scripts/player.gd`, `hud.gd`, `game.gd` |
| Day/night, guests, sleep, economy, phone, TV bulletin, inventory, relationships, prices, gifts | original `src/` rules via `bridge/engine.mjs` + `bridge/session.gd` (+ `bridge/v08.mjs` for 0.8 ops) |
| Branching dialogue (0.8 banks, social scenes, offers, café pack, Viego voices) | original `charla.js` hosted headlessly by `bridge/dialogue_host.mjs`/`dialogue_loader.mjs` |
| Residents, poses (0.7 + `poses08`, Viego, `cuartoMaxim08`), expressions, gift variants, speech with `vozId` | `scripts/residents.gd` (exported recortes, tested transforms), `scripts/speech.gd`, `assets/residents/*` |
| Peephole portraits (incl. Viego variants and the procedurally drawn arqueólogo) | `assets/portraits/*.png` (29 files, `tools/export_portraits.mjs`), round lens in `hud.gd` |
| TV screen states + break | `assets/screens/*.png` (`tools/export_screens.mjs`), `scripts/props.gd` |
| Yorick glow, bath stench smoke, vigilia silhouette, Isolde portrait swap on the family portraits | `scripts/props.gd`, `assets/props/*`, `game.gd` `_setup_retratos()` |
| Capuchino shelf in the fridge + `Beber capuchino` actions | `scripts/fridge.gd`, `game.gd` cup meshes/zones |
| Renovation / obra 07 | `bridge/renovation.mjs`, `scripts/renovation.gd` |
| Investigation (camera, photos, album, desk, analysis, calibration, Pablo's lot) | `bridge/investigation.mjs`, `scripts/investigation.gd` |
| Anomalies AP01–AP07 / AN01–AN07, vigía/plano visitors, P-key plan | `bridge/anomalies.mjs`, `scripts/anomalies.gd`, `assets/anomalies/*` (`tools/export_anomaly_assets.mjs`) |
| Night chase (acecho 0.7), revolver, shooting | `bridge/pursuit.mjs`, `scripts/acecho.gd`, `assets/pursuit/*` (`tools/export_pursuit_assets.mjs`) |
| Death cinematics, gabri atasco scene, bath notice, game-over screens, 0.8 **katana rescue** during compatible impostor attacks | `scripts/terror.gd` |
| 0.8 **chair cinematic** ("La silla de Pablo": Switchboy breaks the chair, Pablo falls into it), collision swap + debris, café walk/glitch | `scripts/switch_vista.gd` |
| 0.8 **social scenes** (multi-speaker conversations framed in a space: salón, cocina with chess board, pasillo, recibidor, despensa, investigación) | `scripts/social_vista.gd` |
| Foley, terror effects (`destello08`), synthesized themes (`persecucion07`, `muerte07-*`, `viego`, `viegoRomantico`), local mp3 score (`local-media/musica/*.mp3`), ambient loops | `scripts/audio_casa.gd`, `scripts/foley.gd`, `bridge/audio.mjs` |

## Tests

Node (from the repo root):

```sh
node --test godot/tests/*.test.mjs godot/tools/house_export.test.mjs godot/tools/resident_export.test.mjs
node godot/tests/bridge_run_godot.mjs        # 19/19 real Godot<->Node checks
node godot/tests/audio_bridge_run_godot.mjs  # 201-check audio suite in a temp project
npm run test:08                              # original browser-rule suite (61 pass, 1 skipped)
```

Godot headless (isolate the user dir so saves don't leak between runs):

```sh
for t in movement hud interaction fridge foley speech recovery opening props renovation investigation \
         anomalies acecho terror audio residents residents08 switch_vista social_vista integration integration08; do
  godot --headless --path godot --fixed-fps 60 --script "res://tests/$t.gd"
done
```

Every script prints a `LA_CASA_*_OK` marker and exits non-zero on failure. `integration.gd` drives the shipped `main.tscn` for 0.7 systems; `integration08.gd` drives the 0.8 wiring end to end: capuchino shelf + stock readout, Isolde portrait swap + inspection, social camera scene + music override, katana choice + rescue via real key input, and the chair cinematic through `interact("resident:switchboy")`.

Assets are generated from the original source, never redrawn by hand. The exporters need an isolated canvas package (not added to the project dependencies):

```sh
npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
node godot/tools/export_house.mjs          # house.glb + house.json (--check)
node godot/tools/export_residents.mjs
node godot/tools/export_portraits.mjs
node godot/tools/export_screens.mjs
node godot/tools/export_props.mjs
node godot/tools/export_anomaly_assets.mjs
node godot/tools/export_pursuit_assets.mjs
```

Each exporter supports `--check` and re-renders to compare bytes.

## Known limits

- **Packaged export**: Godot export templates are not installed and the Node worker + music need the repo's loose `src/`, `local-media/` next to `godot/`, so there is no standalone binary.
- **Browser Playwright suite** (`npm test` with Chromium) not run: Chromium missing.
- **Feel / visual / audible parity**: timings, colours, camera tracks, buffers and state transitions are asserted numerically in tests, never judged by eye or ear. A real playthrough on a GPU/display (chase sprites, cinematics, social camera framing, mp3 music levels, katana rescue flash) is still required to sign off.
- Small approximations documented in the handoff: `acecho.gd` occlusion uses a 0.1 m height map with AABB resident cutouts; resident photo `clara` threshold cannot be false; `switch_vista.gd` restores the broken-chair solid at its original index (source appends it); `anomalies.gd` photo occlusion trimesh is baked from initial GLB positions; voice playback skips the browser's per-phase speech rate.

See the [migration checkpoint](../docs/handoffs/godot-port.md) for the verified commands and open items.
