# La Casa · Blazium

Desktop port of Gabriel's [INAH-parody.project](https://github.com/chouza21/INAH-parody.project), upstream `0.7.0-alpha.1`, commit `4b2dedfd79a996f9ec15f2bace38c70307245096`. This is the sprite preview based on 0.6.3, not the unreleased full 0.7.

## Run

On this machine, run `bash run.sh`. To edit, open `project.blazium` in the installed Blazium 0.9.198 editor, then press F5. `bash run.sh --editor` also opens the correct editor directly. No browser, web server, account, or network connection is needed while playing. Node.js 22.15+ is the local simulation runtime; its project-local dependencies ship installed in this working directory. On another machine, restore them with `npm ci --ignore-scripts --no-audit --no-fund` in `runtime/` and set `BLAZIUM_BIN` if needed. Override the Node binary with `LA_CASA_NODE`.

WASD moves; mouse looks; Shift runs; E interacts; I opens inventory; N waits for night; Esc pauses. Use arrows and Enter for dialogue. See [the original Spanish guide](docs/upstream/LEEME.txt) for the full loop.

## Settings

Open **Ajustes** on the title or pause menu. Choose windowed or fullscreen, automatic resolution or a preset from 960×540 to 3840×2160, and a 30–144 FPS cap (default 144). In fullscreen the preset sets render resolution, not the monitor's video mode. VSync is on by default and can limit FPS to the monitor refresh rate. There is also an FPS counter, mouse sensitivity, and separate voice and music volume/mute controls. Display changes revert after 12 seconds unless kept. **Aplicar** saves desktop settings to `user://settings.cfg`; audio changes apply immediately and retain their original separate storage.

## Layout

- `native/`: Blazium renderer, live mirror, controls, audio, and local worker transport. `game.tscn` is the main scene. The cabin geometry is generated at runtime from the original scene, not stored as editable meshes in the editor.
- `runtime/src/`: the upstream simulation and content. `main.js` connects to the native renderer adapter rather than creating a WebGL renderer.
- `runtime/local-media/`: the upstream media banks, used offline. No external voice service is called.
- `docs/bridge.md`: the wire contract. `docs/upstream/`: original design, controls and notes.
- `tests/`: Blazium and upstream offline logic checks. Run `bash tests/verify.sh` for the worker replays, native fixture tests and full scene smoke test. It uses isolated test saves. See [verification](docs/progress.md) for what was exercised.
- `HANDOFF.md`: state, verification and open work for an agent (LLM) picking this up.

The Blazium build has its own save directory under `user://progress`. Opening or playing this port does not overwrite the browser game's localStorage or source checkout. This is a desktop editor project, not a standalone export. Lighting/fog and the audio mix are close adaptations, not pixel- or sample-identical to the browser.
