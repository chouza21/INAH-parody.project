# La Casa · Blazium port handoff

## Baseline and entry points

- Source: `/home/teo/Downloads/INAH-parody.project`, `main` at `4b2dedfd79a996f9ec15f2bace38c70307245096`, `v0.7.0-alpha.1`, clean after completion.
- Target: `/home/teo/Documents/etc/INAH-parody.blazium/project.blazium`. `bash run.sh` starts the game; `bash run.sh --editor` opens the project. Its main scene is `game.tscn`.
- Installed executable: `/home/teo/Documents/etc/VibeSlop/BlaziumEditor_v0.9.198_linux.x86_64`, version `0.9.198.release (4.8.dev.blazium).93d54add9`. The CLI registry did not discover this standalone copy. The system `godot` binary is not used.
- Save files use `user://progress/localStorage.json`. Tests use fresh XDG paths. Browser saves were not touched. The worker supports the legacy `lacasa.v01` format when already present in its own save store.

## Implementation

- All 39 upstream gameplay modules retained. The only modified source module, `runtime/src/main.js`, switches the renderer constructor to `NativeRenderer`; it does not change original gameplay. All 25 shipped media files matched upstream byte-for-byte at the final check. The original modular game runs under a local Node worker, not a browser or browser bundle. Production IPC is stdin/stdout NDJSON with an owned child process and no listening port.
- `game.tscn` connects the native 3D world, UI, audio and worker. `native/game.gd` owns keyboard/mouse mapping, pointer capture, asset loading and error display. The adapter tracks 3D geometry, materials, texture deltas, meshes, lights, camera and environment. The bathroom mirror uses a native reflection viewport, preserved reflected geometry, an off-axis camera and a clipping plane. Native overlay effects include canvas vignette and drunkenness blur. The Spanish menus, HUD, portrait, dialogue, choice controls and endings use native UI nodes.
- `native/audio.gd` streams the local OST, a packed offline voice bank, and original procedural fallback tracks. `tools/build_audio.mjs` regenerates the bundle from source banks. No TTS or music service is used. Node dependencies are locked, local, and installed without lifecycle scripts. A corrupt cached Three CJS file was replaced from a clean tarball with matching npm lockfile integrity.

## Verified

- `bash tests/verify.sh` passed on installed Blazium: clean import, all 16 upstream offline test commands, all 25 Node bridge tests, 320 kB multibyte IPC, native world, mirror, UI, and audio fixture suites. The working scene generated 277 native mesh nodes and passed start, movement, camera sync, inventory, night, pause, reopen, and reset. The same working-scene smoke passed in a network-isolated bubblewrap session with a read-only project.
- Worker replays covered usable bed and peephole raycasts, Juan's original portrait and packed voice, PageUp/PageDown, audio settings, legacy migration and retry from dawn. Original logic tests cover narrative, the pursuit system, TV/furniture/ritual, alcohol, repairs and chapter state. They are not a full playthrough.
- GPU checks used OpenGL Compatibility on the RX 9070 XT. Tested face winding, UV orientation, alpha cutouts, lights/shadows, and mirror clipping/orientation with asymmetric colored pixels. The shipped scene rendered the furnished bedroom and HUD in a real GPU-backed viewport; `docs/native-cabin.png` is the visually inspected 960×540 result. The graphical smoke used the Dummy audio driver and proved that native soundtrack streams advance and switch from day to night. The headless audio fixture decoded the supplied MP3 and packed voice and checked original effect dispatch.
- Evidence: `/home/teo/.hermes/cache/scratch/la-casa-final.PB3dSo/verify.log` (full passing suite), `/home/teo/.hermes/cache/scratch/la-casa-verify.ThdgmW/` (per-gate logs), `/home/teo/.hermes/cache/scratch/la-casa-graphics.FK6SoP/` (GPU world and mirror), and `/home/teo/.hermes/cache/scratch/la-casa-final-graphics.1uJYdg/` (GPU UI and scene/audio). Scratch logs expire; rerun `bash tests/verify.sh` to regenerate.

## Limits and next user check

- This is a desktop editor project, not a standalone exported executable. The environment generates the cabin at runtime, rather than storing every mesh as a hand-editable editor node. Node.js and the project-local packages are required. The underlying browser-era logic is retained deliberately to avoid rewriting the game's branches.
- Fog/hemisphere lighting and the audio DSP are native approximations. The port does not include features absent from the source sprite preview. No full story or listening playthrough was performed. For a human check, play a night and compare movement feel, chapter pacing, voice mix and lighting with the browser build.

## Desktop settings

- `native/settings.gd` applies the actual engine FPS cap and VSync, controls the live window/render size, confirms display changes for 12 seconds, and atomically saves desktop preferences to `user://settings.cfg`. `native/settings_panel.gd` provides the Spanish settings screen; `native/ui.gd` keeps the original voice/music bridge in that panel. `native/game.gd` applies native sensitivity to the original mouse event path.
- `bash tests/verify.sh` passed with `tests/settings_test.gd` included. Graphical checks on X11 and Wayland verified a real resize to 960×540, 960×540 fullscreen framebuffer, revert and timeout, actual VSync toggle, a live FPS cap, keyboard escape, native mouse sensitivity, and settings restored after restart. The 144 setting is an engine cap, not a throughput benchmark. The current Wayland screenshot is `docs/settings.png`.
- Latest full suite: `/home/teo/.hermes/cache/scratch/la-casa-settings-suite.617ml5/verify.log`. Native graphical pass: `/home/teo/.hermes/cache/scratch/la-casa-settings-wayland.SnIjNq/settings.log`. Initial fullscreen rollback test failed because synthetic coordinates were already in viewport space; using `Viewport.push_input(event, true)` exercised the actual button correctly. No real user save or settings file was changed by testing.
