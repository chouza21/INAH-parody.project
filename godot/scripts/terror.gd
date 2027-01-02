extends Node3D
## Native port of src/terrorVista07.js + death flow of src/terror07.mjs.
##
## The parent game loop calls:
##   - tick(dt) at the very top of each gameplay step; while it returns true the world is frozen
##     (death cinematic, katana rescue or gabri atasco scene). It also returns true while the gabri
##     scene is open.
##   - tecla(code) with "K" / "Enter" / "NumpadEnter" while the katana choice overlay is visible:
##     "K" calls the bridge op consumir_katana and, when it succeeds, starts the rescue cinematic;
##     "Enter"/"NumpadEnter" sets terror07.muerte.katanaRechazada = true and resumes the death movie.
##     Returns true only when the key was consumed.
##   - actualizar() every active gameplay frame (clogged-bath notice).
##   - gabri_key(code) with "Enter"/"NumpadEnter" to advance the gabri scene (parent dialogue input).
##   - pantalla()/game_over_text() when state.final == "fin" to fill the end screen.
## Audio, speech, notices, HUD and saving are signals; the camera is driven directly like the
## original cinematic direction (cam.position/lookAt/rotateY/rotateZ).
##
## Signals:
##   fx(name)                   efecto(sound, clave): puerta07, respiracion07, crujido07, impacto07,
##                              pasos07, pulso07, reloj07, interferencia07, reforma07, atasco07,
##                              destello08 (Audio.mjs owns the recipe; this controller emits the name)
##   music(name)                sound.tema(k): guion pistas ('persecucion07','muerte07-astolfo',...) and "" = null
##   subtitle(view)             cinematic subtitle: {speaker_id, speaker, text, space}; rescue star
##                              emits an empty-text subtitle to clear the previous line
##   voice(speaker_id, text, space)  sound.speak(text, id); the rescue 'relato' line is not voiced
##   overlay(view)              every frame:
##                              {visible, black, subtitle_box, clock, clock_text, vignette,
##                               eleccion, destello}
##                              eleccion: "" or the katana choice text
##                                "[K] Usar la katana de Maxim (un solo uso) · [Enter] No usarla"
##                              destello: 0..1 diagonal flash opacity (rescue movie; 0 elsewhere)
##   cinematic_started(guion), cinematic_finished, game_over (acabar()), save_requested
##   rescue_finished            katana rescue ended: parent must re-show HUD, residents and player
##                              (state is already final=null, muerte=null, rescate=null) and re-sync
##   clear_keys, hide_residents, voice_stop
##   scene_view(view)           gabri atasco story panel: {open, mode, channel, title, text, speaker_id,
##                              index, total, hint}
##   gabri_finished             scene done (or gabri not apto); parent calls acecho.on_gabri_finished()

signal fx(name: String)
signal music(name: String)
signal subtitle(view: Dictionary)
signal voice(speaker_id: String, text: String, space: float)
signal overlay(view: Dictionary)
signal cinematic_started(guion: Dictionary)
signal cinematic_finished
signal game_over
signal notice(text: String)
signal save_requested
signal clear_keys
signal hide_residents
signal voice_stop
signal scene_view(view: Dictionary)
signal gabri_finished
signal rescue_finished

const Acecho := preload("res://scripts/acecho.gd")
const NOMBRES := {"protagonista": "Tú", "astolfo": "Astolfo", "pablo": "Pablo", "isma": "Isma", "switchboy": "Switchboy"}
const FALLBACK_SUBTITLE_SPACE := 0.0
const ATAQUES_KATANA08 := ["astolfo-ultimatum", "astolfo-noche", "switchboy", "isma"]
const PERDIDA_KATANA08 := "Has sobrevivido. Katana de Maxim perdida."
const ELECCION_KATANA08 := "[K] Usar la katana de Maxim (un solo uso) · [Enter] No usarla"
const RESCATE08_GUION := {
	"id": "rescate08", "duracion": 3.9, "fundido": 3.9, "pistas": [],
	"efectos": [[0.71, "destello08"], [1.13, "pasos07"]],
	"lineas": [
		{"t": 1.75, "id": "protagonista", "text": "Se ha ido."},
		{"t": 2.55, "id": "relato", "text": "Has sobrevivido. Katana de Maxim perdida."},
	],
}

var apply_op: Callable
var session: RefCounted
var camera: Camera3D
var state: Dictionary = {}
var talk_open: Callable          # () -> bool: parent dialogue panel open (talk.abierta)
var reduced_motion := false      # prefers-reduced-motion: reduce

var _catalog: Dictionary = {}
var _textures: Dictionary = {}
var _nombres: Dictionary = NOMBRES.duplicate()
var _olor_bano := ""
var _gabri_titulo := ""
var _gabri_lineas: Array = []
var _textos_loaded := false
var _movie: Dictionary = {}      # {t, next, done, events}
var _guion: Dictionary = {}
var _actor: MeshInstance3D
var _actor_spec: Dictionary = {}
var _overlay: Dictionary = {"visible": false, "black": 0.0, "subtitle_box": 1.0, "clock": 1.0,
	"clock_text": "", "vignette": 0.0, "eleccion": "", "destello": 0.0}
var _subtitle: Dictionary = {}
var _clave := ""
var _waiting := false           # katana choice pause active
var _espera := 0.0              # movie time where the choice appears
var _tiempo := 0.0
var _choice_visible := false
var _scene_index := -1
var _scene_title := ""
var _scene_lines: Array = []
var _bano_key := ""
var _bano_value := false
var _inside_bath := false

func _ready() -> void:
	if _catalog.is_empty():
		_catalog = Acecho.load_asset_catalog()

func bind(p_apply: Callable, p_camera: Camera3D) -> void:
	apply_op = p_apply
	camera = p_camera
	if _catalog.is_empty():
		_catalog = Acecho.load_asset_catalog()

func apply(op: String, args: Dictionary = {}) -> Dictionary:
	var reply: Dictionary = {"ok": false, "state": state, "result": null}
	if apply_op.is_valid():
		reply = apply_op.call(op, args)
	elif session != null:
		reply = session.apply(op, args)
	if reply.get("ok", false) == true and reply.get("state") is Dictionary and not reply.state.is_empty():
		state = reply.state
	return reply

func set_state(next: Dictionary) -> void:
	state = next

func refresh_state() -> void:
	apply("snapshot")

func _talk_is_open() -> bool:
	return talk_open.is_valid() and bool(talk_open.call())

# ---------------------------------------------------------------------------------------------
# State readers.
func _terror() -> Dictionary:
	var t: Variant = state.get("terror07")
	return t if t is Dictionary else {}

func _muerte() -> Variant:
	return _terror().get("muerte")

func _gabri() -> Variant:
	var g: Variant = _terror().get("gabri")
	return g if g is Dictionary else null

func bloquea() -> bool:
	# terrorVista07.bloquea(): !talk.abierta && (giro || cinematica07 || (fin intoxicación sin muerte))
	if _talk_is_open():
		return false
	var final_state: Variant = state.get("final")
	if final_state == "giro" or final_state == "cinematica07":
		return true
	if final_state == "fin":
		var chapter: Variant = state.get("capitulo063")
		var cause: Variant = chapter.get("muerte") if chapter is Dictionary else null
		return cause == "intoxicacion" and _muerte() == null
	return false

func pantalla() -> Variant:
	return apply("terror_pantalla").get("result")

## main.js acabar() screen source: pantallaMuerte07(), or the finPersecucion / decisión fallbacks.
static func game_over_text(screen: Variant, current: Dictionary) -> Dictionary:
	if screen is Dictionary:
		return {"titulo": str(screen.get("titulo", "")), "detalle": str(screen.get("detalle", ""))}
	if current.get("finPersecucion", false) == true:
		return {"titulo": "GAME OVER — EL IMPOSTOR TE ALCANZÓ",
			"detalle": "El estruendo se detuvo. La casa volvió a quedarse en silencio."}
	return {"titulo": "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA",
		"detalle": "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti."}

func screen_text() -> Dictionary:
	return game_over_text(pantalla(), state)

func cinematic_active() -> bool:
	return not _movie.is_empty()

func movie_time() -> float:
	return float(_movie.get("t", 0.0))

func guion() -> Dictionary:
	return _guion.duplicate(true)

func overlay_view() -> Dictionary:
	return _overlay.duplicate(true)

func subtitle_view() -> Dictionary:
	return _subtitle.duplicate(true)

func scene_open() -> bool:
	return _scene_index >= 0

# ---------------------------------------------------------------------------------------------
func load_textos() -> void:
	if _textos_loaded:
		return
	_textos_loaded = true
	var texts: Variant = apply("terror_textos").get("result")
	if texts is Dictionary:
		if texts.get("nombres") is Dictionary:
			_nombres = texts.nombres
		_olor_bano = str(texts.get("olor_bano", ""))
		_gabri_titulo = str(texts.get("gabri_titulo", ""))
		_gabri_lineas = texts.get("gabri_lineas", [])
		if _gabri_lineas.is_empty():
			_textos_loaded = false  # retry next time if the worker lacked the op

# ---------------------------------------------------------------------------------------------
# Death cinematic (terrorVista07.tick + reproducirMuerte07 + dirigir).
func tick(dt: float) -> bool:
	if _talk_is_open():
		return false
	if bloquea():
		if _movie.is_empty():
			var script: Variant = apply("terror_preparar").get("result")
			if not script is Dictionary:
				return false
			iniciar(script)
		var paso := dt
		if _waiting:
			paso = minf(dt, maxf(0.0, _espera - _tiempo))
		_tiempo += paso
		if paso > 0.0:
			_movie_step(paso)
		if _waiting and _tiempo >= _espera - 1e-6 and not _choice_visible:
			_choice_visible = true
			_overlay["eleccion"] = ELECCION_KATANA08
			overlay.emit(_overlay)
			voice_stop.emit()
		return true
	var gabri: Variant = _gabri()
	if gabri == null or state.get("final") != null:
		return false
	if apply("pursuit_apto", {"id": "gabri"}).get("result") != true:
		apply("terror_fin_gabri")
		gabri_finished.emit()
		return false
	clear_keys.emit()
	if camera != null:
		camera.look_at(Vector3(float(gabri.x), 1.36, float(gabri.z)), Vector3.UP)
	if _scene_index < 0:
		_start_gabri_scene()
	return true

func _katana_rechazada() -> bool:
	var muerte: Variant = _muerte()
	return muerte is Dictionary and muerte.get("katanaRechazada", false) == true

func _tiene_katana() -> bool:
	return apply("tiene_katana").get("result") == true

func _resume_rescue() -> bool:
	var regalos: Variant = state.get("regalos08")
	if not (regalos is Dictionary):
		return false
	var rescate: Variant = regalos.get("rescate")
	if not (rescate is Dictionary):
		return false
	var dia := int(state.get("dia", 0))
	return str(rescate.get("clave", "")) == _clave and int(rescate.get("dia", -1)) == dia and int(regalos.get("katanaUsada", -1)) == dia

## Writes local state mutations back to the worker so every later op (and the parent save)
## observes them. Falls back to the local mutation if the bridge rejects the round trip.
func _commit_state() -> void:
	if not apply_op.is_valid() and session == null:
		return
	apply("load", {"state": state})

func iniciar(script: Dictionary) -> void:
	load_textos()
	clear_keys.emit()
	voice_stop.emit()
	music.emit("")
	_overlay = {"visible": true, "black": 0.0, "subtitle_box": 1.0, "clock": 1.0,
		"clock_text": "", "vignette": 0.0, "eleccion": "", "destello": 0.0}
	_subtitle = {}
	_guion = script.duplicate(true)
	_waiting = false
	_espera = 0.0
	_tiempo = 0.0
	_choice_visible = false
	var muerte: Variant = _muerte()
	_clave = str(muerte.get("clave", "")) if muerte is Dictionary else ""
	if str(script.get("id", "")) != "intoxicacion":
		hide_residents.emit()
		if _catalog.is_empty():
			_catalog = Acecho.load_asset_catalog()
		var variant := "terror" if str(script.get("id", "")) == "astolfo" else "plain"
		var built := Acecho.build_figure(_catalog, _textures, str(script.get("id", "")), variant)
		if not built.is_empty():
			_actor = built.node
			_actor_spec = built
			add_child(_actor)
	var compatible := _clave in ATAQUES_KATANA08
	if compatible and _resume_rescue():
		_rescatar()
		return
	if compatible and not _katana_rechazada() and _tiene_katana():
		var accion := float(script.get("accion", 0.0))
		var fundido := float(script.get("fundido", 0.0))
		_espera = accion + minf(1.05, (fundido - accion) * 0.35)
		_waiting = true
	save_requested.emit()
	_movie = {"t": 0.0, "next": 0, "done": false, "events": _build_timeline(script)}
	cinematic_started.emit(script)

func _rescatar() -> void:
	_waiting = false
	_espera = 0.0
	_choice_visible = false
	_overlay["eleccion"] = ""
	_overlay["clock_text"] = ""
	_overlay["clock"] = 1.0
	_overlay["vignette"] = 0.0
	_overlay["destello"] = 0.0
	_subtitle = {"speaker_id": "", "speaker": "", "text": "", "space": 0.0}
	_guion = RESCATE08_GUION.duplicate(true)
	voice_stop.emit()
	music.emit("")
	subtitle.emit(_subtitle)
	cinematic_started.emit(_guion)
	var regalos: Dictionary = {}
	if state.get("regalos08") is Dictionary:
		regalos = state.regalos08
	else:
		state["regalos08"] = regalos
	regalos["rescate"] = {"dia": int(state.get("dia", 0)), "clave": _clave}
	_commit_state()
	save_requested.emit()
	_movie = {"t": 0.0, "next": 0, "done": false, "events": _build_timeline(_guion)}
	_movie_step(0.0)

## Katana choice input. Returns true only when the key was consumed.
func tecla(code: String) -> bool:
	if not _choice_visible:
		return false
	if code == "K":
		if apply("consumir_katana").get("result") == true:
			_rescatar()
			return true
		return false
	if code != "Enter" and code != "NumpadEnter":
		return false
	var muerte: Variant = _muerte()
	if not (muerte is Dictionary):
		return false
	muerte["katanaRechazada"] = true
	_waiting = false
	_choice_visible = false
	_overlay["eleccion"] = ""
	overlay.emit(_overlay)
	_commit_state()
	save_requested.emit()
	return true

func _build_timeline(script: Dictionary) -> Array:
	var events: Array = []
	for pair: Variant in script.get("pistas", []):
		if pair is Array and pair.size() >= 2:
			events.append({"t": float(pair[0]), "pista": str(pair[1])})
	for pair: Variant in script.get("efectos", []):
		if pair is Array and pair.size() >= 2:
			events.append({"t": float(pair[0]), "fx": str(pair[1])})
	var lines: Array = script.get("lineas", [])
	var fundido := float(script.get("fundido", 0.0))
	for i in lines.size():
		var line: Dictionary = lines[i]
		var next_time := fundido
		if i + 1 < lines.size():
			next_time = float(lines[i + 1].t)
		events.append({"t": float(line.t), "linea": {"id": str(line.id), "text": str(line.text)},
			"espacio": next_time - float(line.t)})
	# Stable insertion sort by t, like JavaScript Array.prototype.sort.
	var sorted: Array = []
	for event: Dictionary in events:
		var index := sorted.size()
		while index > 0 and float(sorted[index - 1].t) > float(event.t):
			index -= 1
		sorted.insert(index, event)
	return sorted

func _movie_step(dt: float) -> void:
	if _movie.is_empty() or _movie.get("done", false) == true:
		return
	if not is_finite(dt) or dt < 0.0:
		return
	var duration := float(_guion.get("duracion", 0.0))
	var t: float = minf(float(_movie.t) + dt, duration)
	_movie.t = t
	var events: Array = _movie.events
	var index := int(_movie.next)
	while index < events.size() and float(events[index].t) <= t:
		var event: Dictionary = events[index]
		if event.has("linea"):
			_emit_line(event.linea, float(event.espacio))
		elif event.has("pista"):
			music.emit(str(event.pista))
		else:
			fx.emit(str(event.fx))
		index += 1
	_movie.next = index
	_direct(t)
	if t >= duration:
		_movie.done = true
		_finish()

func _emit_line(line: Dictionary, space: float):
	var speaker := str(line.get("id", ""))
	var text := str(line.get("text", ""))
	_subtitle = {"speaker_id": speaker, "speaker": str(_nombres.get(speaker, "")), "text": text,
		"space": space}
	subtitle.emit(_subtitle)
	if speaker != "relato":
		voice.emit(speaker, text, space)

func _limpiar_pelicula() -> void:
	if _actor != null and is_instance_valid(_actor):
		remove_child(_actor)
		_actor.queue_free()
	_actor = null
	_actor_spec = {}
	_waiting = false
	_espera = 0.0
	_choice_visible = false
	_overlay["visible"] = false
	_overlay["eleccion"] = ""
	_overlay["destello"] = 0.0
	overlay.emit(_overlay)
	voice_stop.emit()
	music.emit("")

func _finish() -> void:
	var rescue := str(_guion.get("id", "")) == "rescate08"
	_limpiar_pelicula()
	_movie = {}
	_guion = {}
	if rescue:
		_terminar_rescate()
		return
	apply("terror_terminar")
	save_requested.emit()
	cinematic_finished.emit()
	game_over.emit()

func _terminar_rescate() -> void:
	if _clave == "astolfo-ultimatum":
		if apply("apto", {"id": "astolfo"}).get("result") == true:
			apply("retirar", {"id": "astolfo", "motivo": "expulsado"})
	var regalos: Variant = state.get("regalos08")
	if regalos is Dictionary:
		regalos["rescate"] = null
	state["final"] = null
	state["finPersecucion"] = false
	var terror: Variant = state.get("terror07")
	if terror is Dictionary:
		terror["muerte"] = null
	_commit_state()
	save_requested.emit()
	notice.emit(PERDIDA_KATANA08)
	cinematic_finished.emit()
	rescue_finished.emit()

# ---------------------------------------------------------------------------------------------
# Cinematic camera direction (terrorVista07.dirigir).
static func _curva(value: float) -> float:
	var u: float = clampf(value, 0.0, 1.0)
	return u * u * (3.0 - 2.0 * u)

func _set_camera(at: Vector3) -> void:
	if camera != null:
		camera.global_position = at

func _look_at(target: Vector3) -> void:
	if camera != null and not camera.global_position.is_equal_approx(target):
		camera.look_at(target, Vector3.UP)

func _rotate_y(angle: float) -> void:
	if camera != null and not is_zero_approx(angle):
		camera.rotate_y(angle)

func _roll(angle: float) -> void:
	if camera != null and not is_zero_approx(angle):
		camera.rotate_object_local(Vector3(0, 0, 1), angle)

func _direct(t: float) -> void:
	if str(_guion.get("id", "")) == "rescate08":
		_direct_rescate(t)
		return
	var astolfo: bool = str(_guion.get("id", "")) == "astolfo"
	var pablo: bool = str(_guion.get("id", "")) == "pablo"
	var switchboy: bool = str(_guion.get("id", "")) == "switchboy"
	var duracion := float(_guion.get("duracion", 0.0))
	var accion := float(_guion.get("accion", 0.0))
	var fundido := float(_guion.get("fundido", 0.0))
	var giro: bool = astolfo and duracion > 20.0
	var temblor: float = 0.12 if reduced_motion else 1.0
	var u: float = _curva((t - accion) / (fundido - accion))
	var fin: float = _curva((t - fundido) / (duracion - fundido - 0.35))
	var pulso: float = sin(16.0 * t) * temblor
	var x := 0.0
	var y: float = 1.59 + 0.012 * temblor * sin(t * 1.76)
	var z := 2.62
	var dist := 2.3
	var lado := 0.0
	var inclinacion := 0.0
	var oscuro := 0.06
	var altura := 1.3
	if _actor == null:
		var caer: float = _curva((t - 4.0) / 4.0)
		_set_camera(Vector3(2.64 + 0.26 * caer, 1.62 - 1.42 * caer, 3.38 + 0.2 * u))
		_look_at(Vector3(3.13, 0.97 - 0.73 * u, 1.9))
		inclinacion = caer * 1.23 + temblor * 0.06 * sin(t * 2.0)
		oscuro = 0.1 + 0.46 * u + 0.15 * sin(t * 2.0)
	else:
		if astolfo:
			z = 4.65 - 0.55 * _curva(t / 1.1) if giro else 2.4
			if t >= accion:
				z = 0.85 - 3.23 * u
			dist = 2.55 - 2.22 * u
			x = -0.68 * u + 0.08 * pulso * u
			y += 0.09 * u * sin(13.0 * t) * temblor
			inclinacion = 0.088 * pulso * u
			oscuro += 0.47 * u
		elif pablo:
			y -= 0.97 * u
			dist += 0.3 * u
			inclinacion = u * (0.26 + 0.1 * sin(t * 2.0) * temblor)
			altura -= 0.36 * u
			oscuro += u * (0.24 + 0.12 * sin(t * 3.0) * temblor)
			var minutes := int(floor(180.0 + u * 1152.0))
			_overlay["clock_text"] = "%02d:%02d" % [int(minutes / 60), minutes % 60]
		elif switchboy:
			lado = 0.68 * (1.0 - u)
			dist = 2.96 - 1.82 * u
			var caer_switch: float = _curva((u - 0.39) / 0.61)
			y -= 1.4 * caer_switch
			altura -= 0.81 * caer_switch
			inclinacion = 1.34 * caer_switch
			oscuro += 0.36 * (1.0 - _curva(t / 2.0)) + 0.28 * u + 0.17 * temblor * u * sin(11.0 * t)
		else:
			z += 1.86 * u
			dist -= 1.77 * u
			x -= 0.57 * u
			altura -= 0.38 * u
			inclinacion = -0.17 * u
			oscuro += 0.38 * u
			_overlay["vignette"] = u * 34.0
		var correr: bool = astolfo and t >= accion
		var actor_at := Vector3(x + lado, 0.885 + (0.035 * pulso if correr else 0.0), z + (dist if correr else -dist))
		if _actor != null:
			_actor.position = actor_at
			_actor.rotation = Vector3(0.0, atan2(-lado, z - actor_at.z), 0.0)
		_set_camera(Vector3(x, y, z))
		_look_at(Vector3(x + lado * 0.62, altura, actor_at.z))
		if giro and t < 2.35:
			_rotate_y(PI * (1.0 - _curva((t - 0.72) / 1.63)))
	_roll(inclinacion)
	_overlay["black"] = maxf(maxf(fin, clampf(oscuro, 0.0, 1.0)), 1.0 - _curva(t / 0.75))
	_overlay["subtitle_box"] = 1.0 - fin
	_overlay["clock"] = 1.0 - fin
	_overlay["destello"] = 0.0
	_overlay["eleccion"] = ELECCION_KATANA08 if _choice_visible else ""
	overlay.emit(_overlay)

## Katana rescue direction (terrorVista07.dirigirRescate08).
func _direct_rescate(t: float) -> void:
	var llegada: float = _curva(t / 0.75)
	var retirada: float = _curva((t - 0.97) / 1.95)
	var z: float = 0.55 + 1.15 * llegada - 3.8 * retirada
	if _actor != null:
		_actor.position = Vector3(0.13 + 1.82 * retirada, 0.885, z)
		_actor.rotation = Vector3(0.0, retirada * 2.7, 0.0)
	_set_camera(Vector3(0.0, 1.59, 2.72))
	_look_at(Vector3(0.13 + retirada * 0.46, 1.24, z))
	var fuerza: float = 0.15 if reduced_motion else 0.79
	_overlay["destello"] = fuerza * _curva((t - 0.56) / 0.17) * (1.0 - _curva((t - 0.75) / 0.48))
	_overlay["black"] = maxf(maxf(0.12, 0.79 * (1.0 - _curva(t / 0.5))), _curva((t - 3.1) / 0.8))
	_overlay["subtitle_box"] = 1.0 - _curva((t - 3.64) / 0.26)
	_overlay["clock"] = 1.0
	_overlay["vignette"] = 0.0
	_overlay["eleccion"] = ELECCION_KATANA08 if _choice_visible else ""
	overlay.emit(_overlay)

# ---------------------------------------------------------------------------------------------
# Gabri atasco scene (talk.escena07('En casa / Noche N', gabriAtasco07, acecho.finGabri07)).
func _start_gabri_scene() -> void:
	load_textos()
	_scene_lines = _gabri_lineas.duplicate(true)
	_scene_title = _gabri_titulo if not _gabri_titulo.is_empty() else "En casa / Noche %s" % state.get("dia", 1)
	_scene_index = 0
	_emit_scene_view()

func _emit_scene_view() -> void:
	if _scene_index < 0 or _scene_index >= _scene_lines.size():
		return
	var line: Dictionary = _scene_lines[_scene_index]
	var speaker := str(line.get("id", ""))
	var text := str(line.get("text", ""))
	var view := {"open": true, "mode": "tv", "channel": _scene_title,
		"title": str(_nombres.get(speaker, speaker.capitalize())), "text": text, "speaker_id": speaker,
		"index": _scene_index, "total": _scene_lines.size(),
		"hint": "%d / %d    ·    Enter   Continuar" % [_scene_index + 1, _scene_lines.size()]}
	scene_view.emit(view)
	voice.emit(speaker, text, 0.0)

## Advances the gabri scene. Returns true when the key was consumed.
func gabri_key(code: String) -> bool:
	if _scene_index < 0:
		return false
	if code != "Enter" and code != "NumpadEnter":
		return false
	if _scene_lines.is_empty():
		_finish_gabri_scene()
		return true
	_scene_index += 1
	if _scene_index >= _scene_lines.size():
		_finish_gabri_scene()
	else:
		_emit_scene_view()
	return true

func _finish_gabri_scene() -> void:
	_scene_index = -1
	scene_view.emit({"open": false})
	apply("terror_fin_gabri")
	gabri_finished.emit()

# ---------------------------------------------------------------------------------------------
# Clogged bath notice (terrorVista07.actualizar).
func _bano_active() -> bool:
	var terror := _terror()
	var key := "%s:%s:%s" % [state.get("dia", 0), terror.get("banoDesde", 0), terror.get("banoHasta", 0)]
	if key != _bano_key:
		_bano_key = key
		_bano_value = apply("terror_bano").get("result") == true
	return _bano_value

func actualizar() -> void:
	if camera == null:
		return
	var position := camera.global_position
	var now: bool = _bano_active() and position.x > 1.34 and position.z > -2.0 and position.z < 1.0
	if now and not _inside_bath:
		load_textos()
		notice.emit(_olor_bano)
		fx.emit("atasco07")
	_inside_bath = now
