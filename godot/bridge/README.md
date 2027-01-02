# Godot → v0.8 rules bridge

```gdscript
const Session = preload("res://bridge/session.gd")
var game := Session.new()

func start() -> void:
    var reply := game.apply("reset")
    if reply.ok:
        print(reply.state.dia)

func _exit_tree() -> void:
    game.close()
```

`apply(op: String, args: Dictionary = {}) -> Dictionary` always returns `{ok, state, result}`. A successful dispatch has `ok: true` even when the game rule refuses a move (`result: false`). A malformed request or transport failure has `ok: false` and `result: {code, message}`. `state` is a detached JSON save dictionary (Spanish keys, no functions). For local/transport failures, it is the last confirmed state, or `{}` if none is available. The worker does not persist files: the controller owns the save and passes the dictionary back to `load`.

| Operation | Arguments | `result` on successful dispatch |
| --- | --- | --- |
| `reset`, `snapshot` | none | `null` |
| `load` | `state`: save dictionary | `null`; runs the original `partida` load/migration |
| `tick` | `dt`: finite, nonnegative seconds | `null`; calls `partida.tick(dt)` |
| `night` | none | `null`; calls `partida.anochecer()` |
| `visit` | `accept`: bool | Original `resolver` result |
| `drink` | `id`: nonnegative integer can ID from `state.latas` | Original `beber` result |
| `sleep`, `recover` | none | Original `dormir` / `despertarSuelo063` result |
| `order`, `order_tools`, `order_ammo` | none | Original beer / tools / ammunition order result |
| `bulletin` | none | `{title, channel, emission, archive, requires_read, pages}`; opens current news or archived day 3, without marking it read |
| `read_bulletin` | none | `true` after a pending day-3 bulletin is acknowledged, else `false`. Call after the last page, not on open. Loading/resetting invalidates the acknowledgment. |
| `visitor` | none | `null` at an empty door; otherwise `{id, name, channel, pages, exclusive, brief, blocked, decisive}`. Fetch once when opening the dialogue; the original greeting may be randomized. |
| `inventory` | none | `{money, ammo, revolver, beer_pending, ammo_pending, tools_status, construction_preparing, camera, items}`. Each held item has `{id, icon, name, description, recipient, recipient_name}` from the original metadata. |
| `phone` | none | `{money, cans, ammo, beer, ammunition, tools}`. Beer/ammunition have `{count, price, pending, can_order}`; tools have `{status, price, can_order}`. |

Each dialogue page has `{id, text}` and may have original `literal` or expression metadata. Spanish story text is unchanged. The door path uses the original `plan06` / `encuentro` selection and returns introductions only; interactive options, intro callbacks (e.g. receiving the plan), Gojo's decisive choice, and follow-up scenes are not implemented. `visit` calls `partida.resolver` directly, not the browser dialogue callbacks. The phone exposes the shop, not paranormal calls. `tick` does not run browser-side scene, pursuit, photo, or anomaly view loops.

Run the loose project on native Linux with Node.js on `PATH` (verified Godot 4.8 and Node 26). Keep `godot/bridge/engine.mjs`, sibling `src/`, and root `package.json` in their checkout layout; Node cannot load them from a Godot PCK. Other platforms and packaged exports are not supported. Each Session owns one lazy Node child and sends one UTF-8 JSON request per line over stdio. Calls are synchronous and must be serialized on one thread. The nonblocking pipe wait has a 1.5 s deadline per request (normal ticks reuse the existing child); requests/replies are capped at 2/4 MiB. On timeout or a broken pipe the bridge reaps the worker, does not retry the operation, and returns the last confirmed state. The next valid call starts a fresh worker, so issue `load` with the confirmed state before resuming. `close()` is idempotent and discards the session.

From the repository root:

```sh
node --test godot/tests/bridge.test.mjs
node godot/tests/bridge_run_godot.mjs
```

The second command uses an isolated temporary Godot project and real worker; set `GODOT_BIN` to override the `godot` executable.


## Port extension ops (v0.8 feature parity)

All of these live in the same `engine.mjs` worker and follow the same `{ok,state,result}` envelope. Unless noted, `result` is the original rule return value.

| Op | Arguments | `result` |
| --- | --- | --- |
| `dialogue_portrait_photo` | `{id, imagen}` (`imagen` is `''` or a `data:image/jpeg;base64,` URL) | `null`. Registers the peephole portrait photo that `fotoPuerta07` sends when the player photographs the visitor; the door menu gains "Fotografiar al visitante" once the camera is owned. The dialogue view now also returns `portrait: {id, key, special}` and `gallery: true` when the inventory option "Revisar fotografías" was chosen. |
| `invoke` | none | `state.invocar()` (Yorick portrait, night + dead Astolfo). |
| `finish_vigilia` | none | `true` once, when `escena` was pending; clears `escena` and sets `vistos.vigilia`. |
| `casa_eco` | none | `true` once on the first eligible night: `novedades062.eco.observado = dia`. |
| `investigation_status` | none | `{camera, calibrated, notes_available, evidence_count, progress, inventory}` |
| `investigation_capture` | `{tipo: 'residente'\|'anomalia'\|'cuadro'\|'visitante', id, clara: bool, imagen?}` | `{photo, new_evidence, notice, scene, save}` |
| `investigation_gallery`, `investigation_gallery_at` | none / `{index}` | gallery view or `null` |
| `investigation_desk`, `investigation_action`, `investigation_confirm`, `investigation_cancel` | none / `{id}` / `{id}` / none | desk view / action pages / `bool` (pending confirmation) / `null` |
| `renovation_view` | none | `{transforms, action, preparing, tv_broken}` |
| `renovation_commit` | `{id}` | `bool` (`moverObra07`) |
| `renovation_tick` | none | `bool` (first `roturaOida` acknowledgement, never during a chase) |
| `anomalies_active`, `anomalies_meta` | none | active anomaly records / labels, rooms, call scene, plan panel |
| `examinar_anomalia`, `agotar_anomalia` | `{key}` | `bool` |
| `iniciar_anomalia` | `{key, segundos, sala?}` | `bool` |
| `avanzar_anomalia` | `{key, dt}` | `bool` (true when the timer ran out) |
| `ofrecer_visitante` | none | `'vigia' \| 'plano' \| null` |
| `asignar_sala_anomalia`, `marcar_mirada_anomalia` | `{key, sala}` / `{key, mirada}` | `bool` |
| `anomalies_plano`, `anomalies_tv_mode`, `anomalies_room` | none / `{variante?, resta?}` / `{key, x, z, empty?}` | plan panel / TV mode / room choice |
| `pursuit_turno` | `{dt, visible: [ids], rng?}` | impostor id or `null` |
| `pursuit_marcha` | `{dt, player, tramo, mirar?}` | `{plan, mirar, detectado, distancia}` or `null` |
| `pursuit_ruta`, `pursuit_tramo` | `{desde, hasta, grid}` / `{a, b, grid}` | path cells / `bool` (grid = `{origin, step, n, bits}` base64 of the native blocked map) |
| `pursuit_prioridad`, `pursuit_puede`, `pursuit_apto` | none / `{id}` / `{id}` | `bool` |
| `pursuit_start`, `pursuit_pendiente`, `pursuit_retirar`, `pursuit_mover`, `pursuit_reiniciar_punto`, `pursuit_visto`, `pursuit_recoger`, `pursuit_migrar` | `{id,x,z,player}` / `{id}` / none / `{x,z}` / none / none / none / none | rule booleans / previous id (`retirar`) |
| `pursuit_carga_start`, `pursuit_carga_step` | `{rng?}` / `{dt}` | `bool` / `'caida' \| 'lista' \| null` |
| `pursuit_shot`, `pursuit_contact` | `{id}` / `{dist, despejado, player?}` | `bool` / `activa` record or `null` |
| `terror_preparar`, `terror_terminar`, `terror_pantalla`, `terror_fin_gabri`, `terror_bano`, `terror_jugador`, `terror_textos` | none / none / none / none / none / `{player}` / none | guion, `bool`, guion, `bool`, `bool`, `bool`, `{nombres, olor_bano, gabri_titulo, gabri_lineas}` |
| `audio_theme` | `{id}` (<= 64 chars) | `{id, rate: 22050, format: 's16le', base64}` for the five synthesized 0.7 scores, `null` for unknown/mp3-only ids |

Module map: `investigation.mjs`, `renovation.mjs`, `anomalies.mjs`, `pursuit.mjs`, `audio.mjs`, `dialogue_host.mjs`, `voice.mjs`.
