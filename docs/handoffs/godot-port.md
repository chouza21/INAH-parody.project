# La Casa: Godot port checkpoint

## Baseline and decisions

- `main` and the `v0.8` tag point to commit `6e32f865cff4981e3b45b351215bd2dfc7568c6f`. Work stays local at `/home/teo/Documents/INAH-parody.project` on `feat/godot-port` (untracked `docs/` and `godot/` only). The browser project, `main` and the release tag were not modified. No push, no commits.
- Engine: `/usr/bin/godot` `4.8.stable.arch_linux.6b1d9928d`; Node `26.15.0`. Native Godot project in `godot/`. Same coordinates, controls, Spanish text and state semantics as the browser game.
- Architecture: Godot owns rendering, input and audio; a local Node worker (`godot/bridge/engine.mjs`, JSON lines over stdio via `bridge/session.gd`) runs the original `src/` rule modules unchanged. Every reply carries the whole save. Exporters rasterize original procedural art with an isolated `@napi-rs/canvas` installed under `$TMPDIR/lacasa-house-canvas`.

## Verification as of this checkpoint

| Check | Command | Result |
| --- | --- | --- |
| Original rule/dialogue suites | `npm run test:07` | 94/94 passed; `src/` untouched |
| Port Node tests (bridge, investigation, renovation, anomalies, pursuit, audio, portraits, dialogue, voice, resident_state) | `node --test godot/tests/*.test.mjs` | 44/44 passed |
| Exporter tests | `node --test godot/tools/house_export.test.mjs godot/tools/resident_export.test.mjs` | 6/6 + 1/1 |
| Asset exporters `--check` | `export_{house,residents,portraits,screens,props,anomaly_assets,pursuit_assets}.mjs --check` | all byte-identical |
| Godot<->Node transports | `node godot/tests/bridge_run_godot.mjs`; `node godot/tests/audio_bridge_run_godot.mjs` | 19/19; 174 checks |
| Godot headless gate | `movement hud interaction fridge foley speech recovery opening props renovation investigation anomalies acecho terror audio integration` | all exit 0, `LA_CASA_*_OK`, no ERROR/WARNING lines |

`tests/anomalies.gd`, `tests/acecho.gd` (114 checks) and `tests/terror.gd` (154 checks) now use the real `engine.mjs` ops with crafted saves; the former fallback worker was deleted. `tests/integration.gd` drives `main.tscn` end to end: renovation job → panel → confirm → mesh/solids, TV break event, investigation desk/gallery/F key, peephole visitor photo, AP01 examine + F evidence, chase aim filter + revolver pickup/R load/HUD, intoxication cinematic → `GAME OVER — INTOXICACIÓN`, day-5 vigilia cutscene. `tests/opening.gd` also asserts the peephole portrait lens.

## Parity inventory (native files)

| System | Native files |
| --- | --- |
| House, lights, collision, named anomaly targets (`Cuadro`, `Foto`, `Reloj_*`, `Libro_*`, `Bombilla_*`, `SillaCocina`, `CuadroYorick`) | `assets/house.glb`+`house.json`, `tools/export_house.mjs` |
| Movement, HUD, saves, opening loop, faint/recovery/retry | `scripts/player.gd`, `hud.gd`, `game.gd` |
| Rules (calendar, guests, economy, stock, phone, bulletin, inventory, social listen) | `bridge/engine.mjs`, `bridge/session.gd` |
| Branching dialogue | `bridge/dialogue_host.mjs`, `dialogue_loader.mjs` (original `charla.js`) |
| Residents, poses, speech, peephole portraits | `scripts/residents.gd`, `speech.gd`, `assets/portraits/*` (24 PNGs) |
| TV screen states/break, Yorick glow, bath stench smoke, vigilia silhouette | `scripts/props.gd`, `assets/screens/*`, `assets/props/vigilia.webp` |
| Renovation (obra 07 + chapter-2 preparations) | `bridge/renovation.mjs`, `scripts/renovation.gd` |
| Investigation (camera/album/desk/analysis/calibration/Pablo's lot) | `bridge/investigation.mjs`, `scripts/investigation.gd`, `scripts/bridge_adapter.gd` |
| Anomalies AP/AN, vigía/plano, P-key plan | `bridge/anomalies.mjs`, `scripts/anomalies.gd`, `assets/anomalies/*` |
| Night chase 0.7, revolver, contact/shoot, gabri encounter | `bridge/pursuit.mjs`, `scripts/acecho.gd`, `assets/pursuit/*` |
| Death cinematics (5 impostors + intoxication), gabri atasco scene, bath notice, game-over screens | `scripts/terror.gd` |
| Foley, terror effects, synthesized themes, ambient loops | `scripts/audio_casa.gd`, `scripts/foley.gd`, `bridge/audio.mjs` |

Op tables live in `godot/bridge/README.md` (extension ops section).

## Known gaps / open (do not mark fully closed)

1. **Music**: `local-media/musica/*.mp3` (`dia`, `noche`, `final`, `monoco`, `persecucion`) and `musica.js` sequencer ids are absent from the sparse checkout. `audio_casa.gd` ignores them; no substitute is generated. The synthesized 0.7 scores (`persecucion07`, `muerte07-*`) do play.
2. **Packaging**: Godot export templates are not installed and the Node worker needs loose `src/` + `godot/bridge/` files, so no standalone binary.
3. **Browser suite** (`npm test`, Playwright) not run: Chromium missing.
4. **Feel/visual/audio parity**: all checks are numeric/structural. Chase sprite look, cinematic camera motion, anomaly props, TV screens and audible output need a human playthrough.
5. Known approximations to review in play: `acecho.gd` occlusion is a 0.1 m height map with AABB resident cutouts, not mesh raycasts; resident photo `clara` threshold cannot be false because `residents.target_hit` clamps to 2.14 m; `anomalies.gd` photo occlusion trimesh is baked from initial GLB positions; voice playback ignores the browser's per-phase speech rate; no music/voice ducking.
6. `audio_bridge_run_godot.mjs` keeps a conditional injection hook for older bridge copies; with the current `engine.mjs` it runs the copied worker as is.

Don't push or touch the legacy release until Teo decides on the open items.
