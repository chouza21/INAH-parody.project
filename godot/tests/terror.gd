extends SceneTree
## Native terror controller driven through the real Node worker (Session) with the pursuit/terror
## op table injected by tests/pursuit_register.mjs. Covers death guiones, camera direction,
## subtitles/audio events, game-over text, gabri atasco and the clogged-bath notice.

const Session := preload("res://bridge/session.gd")
const Terror := preload("res://scripts/terror.gd")
const ELECCION := "[K] Usar la katana de Maxim (un solo uso) · [Enter] No usarla"
const PERDIDA := "Has sobrevivido. Katana de Maxim perdida."

var failures: Array[String] = []
var checks := 0
var events: Array = []
var saved_states: Array = []
var session: RefCounted
var apply: Callable
var camera: Camera3D
var terror: Node3D
var world: Node3D
var camera_track: Array = []

func _initialize() -> void:
	_run.call_deferred()

func check(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures.append(label)
		printerr("TERROR_FAILURE: ", label)

func _finish() -> void:
	if failures.is_empty():
		print("LA_CASA_TERROR_OK: %d checks (guiones, camara, subtitulos, pantalla, gabri, bano, katana)" % checks)
	else:
		printerr("TERROR_FAILURES: %d/%d" % [failures.size(), checks])
	quit(0 if failures.is_empty() else 1)

func _seed(extra: Dictionary = {}) -> Dictionary:
	var s := {
		"dia": 5, "noche": true, "energia": 100.0, "vistos": {"boletin": true},
		"pendientes": [], "atendida": true, "casa": ["astolfo", "gabri"],
		"estados": {"astolfo": "alojado", "gabri": "alojado"},
		"naturaleza": {"astolfo": "impostor", "gabri": "impostor"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null, "activa": null},
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": null},
	}
	for key: String in extra:
		s[key] = extra[key]
	return s

func _load(seed: Dictionary) -> bool:
	events.clear()
	saved_states.clear()
	camera_track.clear()
	# Pin the anomaly roll for this day so the worker never invents one at load.
	var pinned: Dictionary = seed.duplicate(true)
	if not pinned.has("anomalias07"):
		var day: int = int(pinned.get("dia", 1))
		pinned["anomalias07"] = {"dia": day, "noche": day}
	var reply: Dictionary = session.apply("load", {"state": pinned})
	if reply.get("ok", true) != true:
		return false
	terror.set_state(reply.state)
	terror.set_meta("talk", false)
	return true

func _count(kind: String, value: String = "") -> int:
	var total := 0
	for item: Array in events:
		if item[0] == kind and (value.is_empty() or str(item[1]) == value):
			total += 1
	return total

func _has(kind: String, value: String) -> bool:
	return _count(kind, value) > 0

func _first(kind: String) -> Variant:
	for item: Array in events:
		if item[0] == kind:
			return item[1]
	return null

func _all(kind: String) -> Array:
	var out: Array = []
	for item: Array in events:
		if item[0] == kind:
			out.append(item[1])
	return out

func _resolve() -> void:
	if not ResourceLoader.exists("res://scripts/terror.gd"):
		check(false, "missing native terror controller")
		_finish()
		return
	var register_path := ProjectSettings.globalize_path("res://tests/pursuit_register.mjs")
	OS.set_environment("NODE_OPTIONS", "--import=file://" + register_path)
	world = Node3D.new()
	root.add_child(world)
	camera = Camera3D.new()
	camera.fov = 69.0
	camera.near = 0.038
	camera.far = 32.0
	world.add_child(camera)
	session = Session.new()
	apply = func(op: String, args: Dictionary) -> Dictionary: return session.apply(op, args)
	terror = Terror.new()
	world.add_child(terror)
	terror.bind(apply, camera)
	terror.talk_open = func() -> bool: return terror.get_meta("talk", false)
	terror.fx.connect(func(name: String) -> void: events.append(["fx", name]))
	terror.music.connect(func(name: String) -> void: events.append(["music", name]))
	terror.subtitle.connect(func(view: Dictionary) -> void: events.append(["subtitle", view]))
	terror.voice.connect(func(id: String, text: String, space: float) -> void: events.append(["voice", {"id": id, "text": text, "space": space}]))
	terror.overlay.connect(func(view: Dictionary) -> void: events.append(["overlay", view.duplicate(true)]))
	terror.cinematic_started.connect(func(guion: Dictionary) -> void: events.append(["started", guion.duplicate(true)]))
	terror.cinematic_finished.connect(func() -> void: events.append(["finished", ""]))
	terror.game_over.connect(func() -> void: events.append(["game_over", ""]))
	terror.notice.connect(func(text: String) -> void: events.append(["notice", text]))
	terror.save_requested.connect(_on_save)
	terror.clear_keys.connect(func() -> void: events.append(["clear_keys", ""]))
	terror.hide_residents.connect(func() -> void: events.append(["hide_residents", ""]))
	terror.voice_stop.connect(func() -> void: events.append(["voice_stop", ""]))
	terror.scene_view.connect(func(view: Dictionary) -> void: events.append(["scene", view]))
	terror.gabri_finished.connect(func() -> void: events.append(["gabri_finished", ""]))
	terror.rescue_finished.connect(func() -> void: events.append(["rescue_finished", ""]))
	await process_frame

	await _test_gabri_scene()
	await _test_bath_notice()
	await _test_screen_fallbacks()
	await _test_giro_astolfo()
	await _test_other_guiones()
	await _test_katana_incompatible()
	await _test_katana_enter()
	await _test_katana_rescue()
	await _test_katana_resume()
	await _test_intoxicacion()
	session.close()
	OS.set_environment("NODE_OPTIONS", "")
	_finish()

func _on_save() -> void:
	events.append(["save", ""])
	saved_states.append(terror.state.duplicate(true))

func _curva_t(x: float) -> float:
	var u := clampf(x, 0.0, 1.0)
	return u * u * (3.0 - 2.0 * u)

func _drive_to_choice(limit: int = 700, dt: float = 0.1) -> int:
	var steps := 0
	while steps < limit and str(terror.overlay_view().get("eleccion", "")) == "":
		if not terror.tick(dt):
			break
		steps += 1
	return steps

func _has_choice_events() -> bool:
	for item: Array in events:
		if item[0] == "overlay" and str(item[1].get("eleccion", "")) != "":
			return true
	return false

func _max_destello() -> float:
	var best := 0.0
	for item: Array in events:
		if item[0] == "overlay":
			best = maxf(best, float(item[1].get("destello", 0.0)))
	return best

func _drive(limit: int = 600, dt: float = 0.1) -> int:
	var steps := 0
	while steps < limit and terror.cinematic_active():
		terror.tick(dt)
		camera_track.append(camera.global_position)
		steps += 1
	return steps

func _test_gabri_scene() -> void:
	var loaded := _load(_seed({
		"terror07": {"banoDesde": 6, "banoHasta": 7, "jugador": null, "gabri": {"dia": 5, "x": 1.0, "z": 2.0}, "muerte": null},
	}))
	check(loaded, "gabri save loads")
	camera.global_position = Vector3(0, 1.64, 4.0)
	check(terror.tick(0.1), "tick returns true while the gabri scene is open")
	check(camera.global_position.distance_to(Vector3(0, 1.64, 4.0)) < 1.6, "camera does not jump in the gabri scene")
	# camera.lookAt(gabri.x, 1.36, gabri.z)
	var forward := -camera.global_basis.z
	var wanted := (Vector3(1.0, 1.36, 2.0) - camera.global_position).normalized()
	check(forward.dot(wanted) > 0.999, "camera looks at the original (gabri.x, 1.36, gabri.z)")
	check(_has("clear_keys", ""), "keys cleared for the scene")
	check(terror.scene_open(), "scene is open")
	var views := _all("scene")
	check(views.size() == 1 and views[0].get("open") == true, "first scene view emitted")
	check(views[0].get("channel") == "En casa / Noche 5", "original scene channel text")
	check(views[0].get("title") == "Gabri" and views[0].get("speaker_id") == "gabri", "speaker name from the original table")
	check(views[0].get("text") == "Jefe", "first gabriAtasco07 line")
	check(str(views[0].get("hint", "")).begins_with("1 / 13"), "original 1 / N hint")
	check(not terror.gabri_key("ArrowDown"), "non-Enter keys are ignored")
	check(terror.gabri_key("Enter"), "Enter advances")
	for i in 40:
		if not terror.gabri_key("Enter"):
			break
	check(not terror.scene_open(), "scene closes after the last line")
	check(_has("gabri_finished", ""), "gabri_finished emitted")
	check(_count("scene") == 14, "13 lines plus the closing view")
	var last_scene: Array = _all("scene")
	var lines: Array = []
	for view: Dictionary in last_scene:
		if view.get("open") == true:
			lines.append(view.get("text"))
	check(lines.size() == 13 and lines[0] == "Jefe" and lines[6] == "Que he atascado el puto baño" and lines[-1] == "Era bastante urgente", "all original gabriAtasco07 lines shown in order")
	check(terror.state.terror07.get("gabri") == null, "terror_fin_gabri applied at the end of the scene")
	check(terror.tick(0.1) == false, "tick returns false once the scene is gone")

	# gabri no longer apto -> automatic fin
	loaded = _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"terror07": {"banoDesde": 6, "banoHasta": 7, "jugador": null, "gabri": {"dia": 5, "x": 1.0, "z": 2.0}, "muerte": null},
	}))
	check(loaded, "gabri-without-apto save loads")
	events.clear()
	check(terror.tick(0.1) == false, "inapto gabri does not open the scene")
	check(_has("gabri_finished", ""), "inapto gabri emits gabri_finished")
	check(terror.state.terror07.get("gabri") == null, "inapto gabri cleared")

func _test_bath_notice() -> void:
	var loaded := _load(_seed({
		"dia": 6, "noche": true,
		"terror07": {"banoDesde": 6, "banoHasta": 7, "jugador": null, "gabri": null, "muerte": null},
	}))
	check(loaded, "bath save loads")
	camera.global_position = Vector3(0.0, 1.64, 0.0)
	terror.actualizar()
	check(_count("notice") == 0, "no smell outside the bath")
	camera.global_position = Vector3(2.0, 1.64, -0.5)
	terror.actualizar()
	check(_has("notice", "El baño huele considerablemente mal"), "original bath smell notice")
	check(_has("fx", "atasco07"), "original atasco07 effect")
	terror.actualizar()
	check(_count("notice") == 1, "notice only on entering")
	camera.global_position = Vector3(0.0, 1.64, 0.0)
	terror.actualizar()
	camera.global_position = Vector3(2.0, 1.64, -0.5)
	terror.actualizar()
	check(_count("notice") == 2, "notice repeats after leaving and re-entering")
	# Without bano07 active there is no notice.
	loaded = _load(_seed({
		"dia": 8, "noche": true,
		"terror07": {"banoDesde": 6, "banoHasta": 7, "jugador": null, "gabri": null, "muerte": null},
	}))
	check(loaded, "repaired bath save loads")
	camera.global_position = Vector3(2.0, 1.64, -0.5)
	terror.actualizar()
	check(_count("notice") == 0, "no smell after the clog window")

func _test_screen_fallbacks() -> void:
	var beaten := {"final": "fin", "finPersecucion": true}
	var fallback := Terror.game_over_text(null, beaten)
	check(fallback.titulo == "GAME OVER — EL IMPOSTOR TE ALCANZÓ", "finPersecucion title fallback")
	check(fallback.detalle == "El estruendo se detuvo. La casa volvió a quedarse en silencio.", "finPersecucion detail fallback")
	var choice := Terror.game_over_text(null, {"final": "fin"})
	check(choice.titulo == "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA", "decision title fallback")
	check(choice.detalle == "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti.", "decision detail fallback")
	var script := {"titulo": "GAME OVER — MUERTO DE ABURRIMIENTO", "detalle": "Pablo todavía no había terminado de proporcionar contexto histórico"}
	var from_script := Terror.game_over_text(script, beaten)
	check(from_script.titulo == script.titulo and from_script.detalle == script.detalle, "pantallaMuerte07 takes precedence")

func _test_giro_astolfo() -> void:
	var loaded := _load(_seed({"final": "giro", "decision": "conservar"}))
	check(loaded, "giro save loads")
	check(terror.bloquea(), "giro blocks the world")
	events.clear()
	check(terror.tick(0.1), "tick starts the death cinematic")
	check(terror.cinematic_active(), "cinematic is running")
	check(_has("started", ""), "cinematic_started emitted")
	var guion: Dictionary = _first("started")
	check(guion.get("id") == "astolfo" and is_equal_approx(float(guion.get("duracion", 0)), 25.8), "original astolfo-ultimatum guion")
	check(_has("hide_residents", ""), "resident models hidden during the cinematic")
	check(_has("clear_keys", "") and _has("voice_stop", ""), "keys and voice cleared")
	check(_has("music", ""), "theme cleared at start")
	check(terror.state.get("final") == "cinematica07", "prepararMuerte07 switched final")
	check(terror.state.terror07.muerte.get("clave") == "astolfo-ultimatum", "muerte recorded as astolfo-ultimatum")
	check(terror.overlay_view().get("visible") == true, "overlay visible")
	check(terror.overlay_view().get("black") > 0.8, "opening fade still covers the screen (1 - curva(t/.75))")
	var actor: MeshInstance3D = terror.get("_actor")
	check(actor != null, "astolfo cinematic actor exists")
	if actor != null:
		check(terror.get("_actor_spec").get("texture") == "astolfo_terror", "actor uses the eyed astolfo texture")
		var material: StandardMaterial3D = actor.material_override
		check(material.albedo_texture != null and material.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR, "actor cutout material ready")
		var quad: QuadMesh = actor.mesh
		check(is_equal_approx(quad.size.y, 1.77) and is_equal_approx(quad.size.x, 1.09), "actor keeps the original 1.77 x 1.09 cutout")
	# Step through the whole original timeline.
	_drive(600, 0.1)
	check(not terror.cinematic_active(), "cinematic finishes")
	check(_has("finished", "") and _has("game_over", ""), "cinematic_finished and game_over emitted")
	check(terror.state.get("final") == "fin", "terminarMuerte07 leaves final == fin")
	var voices := _all("voice")
	check(voices.size() == 9, "all nine dialogue lines voiced (%d)" % voices.size())
	if voices.size() == 9:
		check(voices[0].id == "protagonista" and voices[0].text == "¿Astolfo?", "guion maps 'yo' to protagonista")
		check(absf(float(voices[0].space) - 1.05) < 1e-6, "line space = next line t - t (3.45 - 2.4)")
		check(voices[2].id == "astolfo" and voices[2].text == "¡Sí!", "actor lines keep the character id")
		check(voices[-1].text == "Ahora podemos estar juntos", "last line")
	var subtitles := _all("subtitle")
	check(subtitles.size() == 9, "subtitle per line")
	if subtitles.size() == 9:
		check(subtitles[0].speaker == "Tú" and subtitles[2].speaker == "Astolfo", "subtitle speaker names from terrorVista07")
	# Audio events in original order.
	check(_has("fx", "puerta07") and _has("fx", "pasos07") and _has("fx", "crujido07") and _has("fx", "impacto07"), "all guion effects emitted")
	check(_count("fx", "pasos07") == 2, "pasos07 emitted twice")
	check(_has("music", "persecucion07") and _has("music", "muerte07-astolfo"), "guion pistas emitted")
	var order: Array = []
	for item: Array in events:
		if item[0] == "fx" or (item[0] == "music" and str(item[1]) != "") or item[0] == "subtitle":
			order.append(item[0])
	check(order[0] == "fx", "first event is the .44 s door effect")
	check(order[-1] == "fx", "last event is the 23.18 s impact")
	var last_music := -1
	for i in order.size():
		if order[i] == "music":
			last_music = i
	check(last_music == order.size() - 2, "23.1 s music cue comes right before the impact")
	# Camera direction: giro rotates the view early, then follows astolfo down the corridor.
	check(camera_track.size() >= 250, "camera sampled every frame")
	if camera_track.size() >= 260:
		var early: Vector3 = camera_track[5]
		check(early.z > 4.2 and absf(early.x) < 0.05, "camera starts at the corridor end (%.2f, %.2f)" % [early.x, early.z])
		var final_position: Vector3 = camera_track[-1]
		check(absf(final_position.x + 0.68) < 0.03 and absf(final_position.z + 2.38) < 0.05, "camera ends against the bedroom (%.2f, %.2f)" % [final_position.x, final_position.z])
		var mid: Vector3 = camera_track[15]
		check(mid.z < 2.0 and mid.z > -1.0, "camera advances down the hall after the action starts")
	check(terror.overlay_view().get("visible") == false, "overlay hidden after finishing")
	check(terror.overlay_view().get("subtitle_box") == 0.0, "subtitle box faded out")
	# game over text from the worker's pantallaMuerte07
	var screen: Variant = terror.pantalla()
	check(screen is Dictionary and screen.get("id") == "astolfo", "terror_pantalla returns the guion after fin")
	var text: Dictionary = terror.screen_text()
	check(text.titulo == "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA", "end screen title")
	check(text.detalle == "Volviste a casa. Astolfo seguía allí.", "end screen detail")
	check(terror.tick(0.1) == false, "tick no longer blocks after fin")

func _test_other_guiones() -> void:
	var cases := [
		["pablo", "pablo", "MUERTO DE ABURRIMIENTO", 30.0, 13, 14.4],
		["switchboy", "switchboy", "NO TIENES MÁS VIDAS", 24.8, 10, 12.0],
		["isma", "isma", "REFORMA INTEGRAL", 24.4, 11, 13.4],
		["astolfo-noche", "astolfo", "NO DEBERÍAS HABER SALIDO DE TU HABITACIÓN", 18.8, 6, 9.1],
	]
	for entry: Array in cases:
		var clave: String = entry[0]
		var loaded := _load(_seed({
			"casa": [entry[1]], "estados": {entry[1]: "alojado"},
			"final": "cinematica07",
			"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": {"dia": 5, "clave": clave}},
		}))
		check(loaded, clave + " save loads")
		check(terror.bloquea(), clave + " blocks the world")
		events.clear()
		check(terror.tick(0.1), clave + " starts")
		var guion: Dictionary = _first("started")
		check(guion.get("id") == entry[1] and is_equal_approx(float(guion.get("duracion", 0)), entry[3]), clave + " original guion")
		check(str(guion.get("titulo", "")).ends_with(entry[2]), clave + " title")
		var actor: MeshInstance3D = terror.get("_actor")
		check(actor != null, clave + " actor created")
		var actor_texture: String = str(terror.get("_actor_spec").get("texture", ""))
		var steps := _drive(700, 0.1)
		check(not terror.cinematic_active(), clave + " finishes")
		check(terror.state.get("final") == "fin", clave + " reaches fin")
		var voices := _all("voice")
		check(voices.size() == int(entry[4]), "%s has %d voiced lines (got %d)" % [clave, entry[4], voices.size()])
		check(_has("finished", "") and _has("game_over", ""), clave + " finish signals")
		var world_events := false
		for item: Array in events:
			if item[0] == "fx" or item[0] == "music":
				world_events = true
		check(world_events, clave + " emits audio events")
		if clave == "astolfo-noche":
			check(actor_texture == "astolfo_terror", "short astolfo guion still uses the eyed cutout")
		if clave == "pablo":
			check(actor_texture == "pasillo", "pablo cinematic uses the pasillo recorte")
			var clocks: Array = []
			for item: Array in events:
				if item[0] == "overlay" and str(item[1].get("clock_text", "")) != "":
					clocks.append(item[1].clock_text)
			check(clocks.has("03:00"), "pablo clock starts at 03:00")
			check(clocks.size() > 0 and clocks[-1] > "03:00", "pablo clock advances")
			check(_has("fx", "reloj07") and _has("music", "muerte07-pablo"), "pablo clock effects and pista")
		if clave == "switchboy":
			check(_has("fx", "interferencia07") and _has("music", "muerte07-switchboy"), "switchboy interference effects")
		if clave == "isma":
			check(_has("fx", "reforma07") and _has("fx", "impacto07"), "isma reform effects")
		check(steps > 100, clave + " ran through the full timeline")

func _test_katana_incompatible() -> void:
	var loaded := _load(_seed({
		"objetos": {"katana": "yo"},
		"casa": ["pablo"], "estados": {"pablo": "alojado"},
		"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null,
			"muerte": {"dia": 5, "clave": "pablo"}},
	}))
	check(loaded, "pablo katana save loads")
	events.clear()
	check(terror.tick(0.1), "pablo death starts")
	var saw_choice := false
	var steps := 0
	while steps < 340 and terror.cinematic_active():
		terror.tick(0.1)
		if str(terror.overlay_view().get("eleccion", "")) != "":
			saw_choice = true
		steps += 1
	check(not saw_choice and not _has_choice_events(), "pablo never offers the katana")
	check(not terror.tecla("K") and not terror.tecla("Enter"), "pablo ignores katana keys")
	check(terror.state.get("final") == "fin", "pablo reaches fin")
	check(terror.state.objetos.get("katana") == "yo", "pablo does not consume the katana")
	check(not _has("fx", "destello08"), "pablo never runs the rescue")
	check(_has("game_over", ""), "pablo still shows game over")

func _test_katana_enter() -> void:
	var loaded := _load(_seed({
		"objetos": {"katana": "yo"},
		"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null,
			"muerte": {"dia": 5, "clave": "switchboy"}},
	}))
	check(loaded, "katana switchboy save loads")
	check(not terror.tecla("K") and not terror.tecla("Enter"), "choice keys ignored before the movie")
	events.clear()
	saved_states.clear()
	check(terror.tick(0.1), "katana death movie starts")
	check(_first("started").get("id") == "switchboy", "switchboy death guion started")
	check(terror.state.terror07.muerte.get("katanaRechazada", false) != true, "rejection not recorded yet")
	var steps := _drive_to_choice()
	check(steps > 0 and steps < 700, "movie reaches the katana pause")
	# wait = accion + min(1.05, (fundido - accion) * 0.35) = 12.0 + 1.05 = 13.05
	check(absf(terror.movie_time() - 13.05) < 0.01, "pause at accion + min(1.05, (fundido-accion)*0.35) (%.3f)" % terror.movie_time())
	check(terror.overlay_view().get("eleccion") == ELECCION, "choice overlay text")
	check(terror.overlay_view().get("visible") == true, "overlay visible at the choice")
	var paused: float = terror.movie_time()
	check(terror.tick(0.5), "tick keeps blocking the world at the pause")
	check(absf(terror.movie_time() - paused) < 1e-6, "movie time does not advance while waiting")
	saved_states.clear()
	check(not terror.tecla("ArrowDown"), "other keys are ignored at the choice")
	check(terror.tecla("Enter"), "Enter rejects the katana")
	check(terror.state.terror07.muerte.get("katanaRechazada") == true, "katanaRechazada recorded")
	check(terror.overlay_view().get("eleccion") == "", "choice hidden after Enter")
	check(saved_states.size() == 1, "Enter requests one save")
	if saved_states.size() == 1:
		check(saved_states[0].terror07.muerte.get("katanaRechazada") == true, "saved state records katanaRechazada")
		check(saved_states[0].objetos.get("katana") == "yo", "katana kept on rejection")
	check(not terror.tecla("Enter"), "keys ignored after the choice closes")
	check(terror.tick(0.2), "death movie resumes")
	check(terror.movie_time() > paused + 0.15, "movie advances after rejection")
	_drive(700, 0.1)
	check(not terror.cinematic_active(), "rejected death movie finishes")
	check(terror.state.get("final") == "fin", "rejected path reaches fin")
	check(_has("game_over", ""), "rejected path shows game over")
	check(terror.state.objetos.get("katana") == "yo", "katana not consumed on rejection")
	check(not _has("fx", "destello08"), "rejected path never runs the rescue")
	check(terror.state.terror07.muerte.get("katanaRechazada") == true, "katanaRechazada survives terror_terminar")

	# NumpadEnter is accepted too.
	loaded = _load(_seed({
		"objetos": {"katana": "yo"},
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null,
			"muerte": {"dia": 5, "clave": "astolfo-noche"}},
	}))
	check(loaded, "astolfo-noche katana save loads")
	events.clear()
	check(terror.tick(0.1), "astolfo-noche death starts")
	_drive_to_choice()
	check(terror.overlay_view().get("eleccion") == ELECCION, "astolfo-noche reaches the choice")
	check(terror.tecla("NumpadEnter"), "NumpadEnter also rejects the katana")
	check(terror.state.terror07.muerte.get("katanaRechazada") == true, "NumpadEnter records katanaRechazada")
	_drive(400, 0.1)
	check(terror.state.get("final") == "fin", "NumpadEnter path reaches fin")

	# A saved rejection skips the choice entirely.
	loaded = _load(_seed({
		"objetos": {"katana": "yo"},
		"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null,
			"muerte": {"dia": 5, "clave": "switchboy", "katanaRechazada": true}},
	}))
	check(loaded, "already rejected save loads")
	events.clear()
	check(terror.tick(0.1), "already rejected death starts")
	_drive(400, 0.1)
	check(not _has_choice_events(), "no choice when katanaRechazada is already saved")
	check(terror.state.get("final") == "fin", "already rejected death finishes")
	check(terror.state.objetos.get("katana") == "yo", "already rejected death keeps the katana")

func _test_katana_rescue() -> void:
	var loaded := _load(_seed({
		"objetos": {"katana": "yo"},
		"final": "giro",
		"casa": ["astolfo", "gabri"],
		"estados": {"astolfo": "alojado", "gabri": "alojado"},
	}))
	check(loaded, "ultimatum katana save loads")
	events.clear()
	saved_states.clear()
	check(terror.tick(0.1), "ultimatum death starts")
	check(terror.guion().get("id") == "astolfo", "astolfo death guion running")
	check(terror.state.terror07.muerte.get("clave") == "astolfo-ultimatum", "muerte clave astolfo-ultimatum")
	var steps := _drive_to_choice(400, 0.1)
	check(steps > 0 and terror.overlay_view().get("eleccion") == ELECCION, "ultimatum reaches the katana choice")
	# wait = 17.4 + min(1.05, (23.1 - 17.4) * 0.35) = 18.45
	check(absf(terror.movie_time() - 18.45) < 0.01, "ultimatum pause time (%.3f)" % terror.movie_time())
	events.clear()
	saved_states.clear()
	check(terror.tecla("K"), "K uses the katana")
	check(int(terror.state.regalos08.get("katanaUsada", 0)) == 5, "consumir_katana recorded katanaUsada")
	check(terror.state.objetos.get("katana") == "perdido", "katana removed from the inventory")
	check(apply.call("tiene_katana", {}).get("result") == false, "bridge tiene_katana is false after consumption")
	check(saved_states.size() == 1, "rescue start requests a save")
	if saved_states.size() == 1:
		var saved: Dictionary = saved_states[0]
		var rescate_saved: Variant = saved.regalos08.get("rescate")
		check(rescate_saved is Dictionary and int(rescate_saved.get("dia", 0)) == 5 and rescate_saved.get("clave") == "astolfo-ultimatum", "rescue saved with dia and clave")
		check(int(saved.regalos08.get("katanaUsada", 0)) == 5, "rescue save carries katanaUsada")
	var started := _all("started")
	check(started.size() == 1 and started[0].get("id") == "rescate08", "rescue guion started on K")
	var guion: Dictionary = terror.guion()
	check(guion.get("id") == "rescate08" and is_equal_approx(float(guion.get("duracion", 0.0)), 3.9), "rescue guion is 3.9s")
	check(is_equal_approx(terror.movie_time(), 0.0), "rescue movie starts at t=0")
	check(_has("voice_stop", "") and _has("music", ""), "voice and music cleared for the rescue")
	check(terror.overlay_view().get("eleccion") == "" and float(terror.overlay_view().get("destello", 0.0)) == 0.0, "choice hidden and no flash at rescue start")
	var first_overlay: Variant = _first("overlay")
	check(first_overlay is Dictionary and first_overlay.get("visible") == true and absf(float(first_overlay.get("black", 0.0)) - 0.79) < 1e-4, "rescue opening overlay is dark (0.79)")
	check(terror.get("_actor") != null, "rescue keeps the attack figure")
	for i in 15:
		terror.tick(0.1)
	var t: float = terror.movie_time()
	check(absf(t - 1.5) < 0.01, "rescue time after 15 ticks (%.3f)" % t)
	var llegada := _curva_t(t / 0.75)
	var retirada := _curva_t((t - 0.97) / 1.95)
	var expected_z := 0.55 + 1.15 * llegada - 3.8 * retirada
	var actor: MeshInstance3D = terror.get("_actor")
	if actor != null:
		check(absf(actor.position.x - (0.13 + 1.82 * retirada)) < 1e-4 and absf(actor.position.y - 0.885) < 1e-4 and absf(actor.position.z - expected_z) < 1e-4, "rescue actor follows dirigirRescate08")
		check(absf(actor.rotation.y - retirada * 2.7) < 1e-4, "rescue actor yaw = retirada*2.7")
	check(camera.global_position.distance_to(Vector3(0.0, 1.59, 2.72)) < 1e-4, "rescue camera fixed at (0,1.59,2.72)")
	var look := Vector3(0.13 + retirada * 0.46, 1.24, expected_z)
	check((-camera.global_basis.z).dot((look - camera.global_position).normalized()) > 0.999, "rescue camera looks at the actor path")
	var rest := _drive(60, 0.1)
	check(rest > 0 and not terror.cinematic_active(), "rescue movie finishes")
	check(camera.global_position.distance_to(Vector3(0.0, 1.59, 2.72)) < 1e-4, "camera stays at the rescue position at the end")
	var end_target := Vector3(0.13 + 0.46, 1.24, 0.55 + 1.15 - 3.8)
	check((-camera.global_basis.z).dot((end_target - camera.global_position).normalized()) > 0.999, "camera ends looking at the cleared room")
	# Effects, subtitles and voice order.
	var max_flash := _max_destello()
	check(max_flash > 0.5 and max_flash <= 0.79 + 1e-6, "destello overlay peaks around 0.79 (%.3f)" % max_flash)
	var idx_destello := -1
	var idx_pasos := -1
	var idx_line1 := -1
	var idx_line2 := -1
	for i in events.size():
		var item: Array = events[i]
		if item[0] == "fx" and item[1] == "destello08":
			idx_destello = i
		elif item[0] == "fx" and item[1] == "pasos07":
			idx_pasos = i
		elif item[0] == "subtitle" and str(item[1].get("text", "")) == "Se ha ido.":
			idx_line1 = i
		elif item[0] == "subtitle" and str(item[1].get("text", "")) == PERDIDA:
			idx_line2 = i
	check(_count("fx", "destello08") == 1 and _count("fx", "pasos07") == 1, "rescue emits destello08 and pasos07 once each")
	check(idx_destello >= 0 and idx_pasos > idx_destello, "destello08 fires before pasos07")
	check(idx_line1 > idx_pasos and idx_line2 > idx_line1, "rescue lines follow the effects in order")
	var rescue_subtitles: Array = []
	for item: Array in events:
		if item[0] == "subtitle" and str(item[1].get("text", "")) != "":
			rescue_subtitles.append(item[1])
	check(rescue_subtitles.size() == 2, "two rescue subtitle lines")
	if rescue_subtitles.size() == 2:
		check(rescue_subtitles[0].get("speaker") == "Tú" and rescue_subtitles[0].get("text") == "Se ha ido.", "protagonista rescue line")
		check(rescue_subtitles[1].get("speaker") == "" and rescue_subtitles[1].get("speaker_id") == "relato" and rescue_subtitles[1].get("text") == PERDIDA, "relato subtitle has no speaker name")
	var rescue_voices := _all("voice")
	check(rescue_voices.size() == 1 and rescue_voices[0].get("id") == "protagonista" and rescue_voices[0].get("text") == "Se ha ido.", "only the protagonista line is voiced")
	var music_cues: Array = []
	for item: Array in events:
		if item[0] == "music" and str(item[1]) != "":
			music_cues.append(item[1])
	check(music_cues.is_empty(), "rescue emits no music cue")
	# End state.
	check(terror.state.get("final") == null, "rescue clears final")
	check(terror.state.terror07.get("muerte") == null, "rescue clears muerte")
	check(terror.state.regalos08.get("rescate") == null, "rescue clears regalos08.rescate")
	check(terror.state.get("finPersecucion") == false, "rescue clears finPersecucion")
	check(terror.state.estados.get("astolfo") == "expulsado", "ultimatum rescue expels astolfo")
	check(not (terror.state.casa as Array).has("astolfo"), "astolfo removed from the house")
	check(apply.call("apto", {"id": "astolfo"}).get("result") == false, "astolfo no longer apto")
	check(terror.state.objetos.get("katana") == "perdido" and int(terror.state.regalos08.get("katanaUsada", 0)) == 5, "katana stays consumed")
	check(_has("notice", PERDIDA), "loss notice emitted")
	check(_has("rescue_finished", "") and _has("finished", ""), "rescue_finished and cinematic_finished emitted")
	check(not _has("game_over", ""), "rescue does not trigger game over")
	check(terror.overlay_view().get("visible") == false, "overlay hidden after rescue")
	check(terror.overlay_view().get("eleccion") == "" and float(terror.overlay_view().get("destello", 0.0)) == 0.0, "choice and flash cleared after rescue")
	check(terror.get("_actor") == null, "rescue actor removed")
	check(not terror.bloquea() and not terror.tick(0.1), "world unblocked after rescue")
	check(saved_states.size() >= 2, "rescue end requests a save")
	if saved_states.size() >= 2:
		var final_saved: Dictionary = saved_states[-1]
		check(final_saved.get("final") == null and final_saved.terror07.get("muerte") == null and final_saved.regalos08.get("rescate") == null, "final rescue save clears final, muerte and rescate")

func _test_katana_resume() -> void:
	var loaded := _load(_seed({
		"objetos": {"katana": "yo"},
		"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null,
			"muerte": {"dia": 5, "clave": "switchboy"}},
	}))
	check(loaded, "resume seed save loads")
	events.clear()
	check(terror.tick(0.1), "resume seed death starts")
	_drive_to_choice()
	check(terror.overlay_view().get("eleccion") == ELECCION, "resume seed reaches the choice")
	check(terror.tecla("K"), "resume seed consumes the katana")
	var resume_state: Dictionary = JSON.parse_string(JSON.stringify(terror.state))
	check(resume_state.get("final") == "cinematica07", "pre-reload state keeps final during rescue")
	check(resume_state.terror07.muerte.get("clave") == "switchboy", "pre-reload state keeps muerte clave")
	check(resume_state.regalos08.get("rescate") is Dictionary, "pre-reload state saved regalos08.rescate")
	check(resume_state.objetos.get("katana") == "perdido", "pre-reload state saved the katana loss")
	_drive(100, 0.1)
	check(not terror.cinematic_active(), "interrupted rescue finished before reload")
	check(_load(resume_state), "pre-reload snapshot loads again")
	check(terror.bloquea(), "reloaded rescue still blocks the world")
	events.clear()
	saved_states.clear()
	terror.reduced_motion = true
	check(terror.tick(0.1), "reload tick starts the rescue directly")
	var started := _all("started")
	check(started.size() == 1 and started[0].get("id") == "rescate08", "reload skips the death movie and resumes rescate08")
	check(terror.guion().get("id") == "rescate08", "resumed guion is rescate08")
	_drive(60, 0.1)
	check(not terror.cinematic_active(), "resumed rescue finishes")
	var max_flash := _max_destello()
	check(max_flash > 0.05 and max_flash <= 0.15 + 1e-6, "reduced motion keeps the flash low (%.3f)" % max_flash)
	check(terror.state.get("final") == null and terror.state.terror07.get("muerte") == null, "resumed rescue clears final and muerte")
	check(terror.state.regalos08.get("rescate") == null, "resumed rescue clears rescate")
	check(terror.state.estados.get("astolfo") == "alojado", "non-ultimatum rescue does not expel astolfo")
	check(terror.state.objetos.get("katana") == "perdido", "katana remains consumed after resume")
	check(_has("notice", PERDIDA), "resumed rescue emits the loss notice")
	check(_has("rescue_finished", ""), "resumed rescue emits rescue_finished")
	check(not _has("game_over", ""), "resumed rescue has no game over")
	check(_count("fx", "destello08") == 1 and _count("fx", "pasos07") == 1, "resumed rescue emits its effects")
	terror.reduced_motion = false

func _test_intoxicacion() -> void:
	var loaded := _load(_seed({
		"objetos": {"katana": "yo"},
		"final": "fin",
		"capitulo063": {"muerte": "intoxicacion", "numero": 2},
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": null},
	}))
	check(loaded, "intoxicacion save loads")
	check(terror.bloquea(), "fin + intoxicacion without muerte blocks the ending screen")
	events.clear()
	check(terror.tick(0.1), "intoxicacion cinematic starts")
	check(not terror.tecla("K") and not terror.tecla("Enter"), "intoxicacion ignores katana keys")
	var guion: Dictionary = _first("started")
	check(guion.get("id") == "intoxicacion" and is_equal_approx(float(guion.get("duracion", 0)), 16.0), "intoxicacion guion")
	check(terror.get("_actor") == null, "intoxicacion has no actor")
	check(not _has("hide_residents", ""), "intoxicacion keeps the house visible")
	var music_cues: Array = []
	for item: Array in events:
		if item[0] == "music" and str(item[1]) != "":
			music_cues.append(item[1])
	check(music_cues.is_empty(), "intoxicacion has no music cue")
	_drive(300, 0.1)
	check(not terror.cinematic_active(), "intoxicacion finishes")
	check(terror.state.get("final") == "fin", "final stays fin")
	check(terror.state.terror07.muerte.get("clave") == "intoxicacion", "muerte recorded as intoxicacion")
	check(_all("voice").is_empty() and _all("subtitle").is_empty(), "no spoken lines")
	check(_has("fx", "respiracion07") and _has("fx", "pulso07") and _has("fx", "impacto07"), "intoxicacion effects emitted")
	check(_count("fx", "pulso07") == 3, "three pulse beats")
	check(camera_track.size() >= 160, "camera sampled")
	if camera_track.size() >= 160:
		var start: Vector3 = camera_track[0]
		check(absf(start.x - 2.64) < 0.05 and absf(start.z - 3.38) < 0.1, "camera starts at the fridge (%.2f, %.2f)" % [start.x, start.z])
		var end: Vector3 = camera_track[-1]
		check(absf(end.x - 2.90) < 0.03 and absf(end.y - 0.20) < 0.03 and absf(end.z - 3.58) < 0.03, "camera falls at the fridge (%.2f, %.2f, %.2f)" % [end.x, end.y, end.z])
	check(terror.overlay_view().get("black") > 0.5, "screen darkens while on the floor")
	check(not _has_choice_events(), "intoxicacion never offers the katana")
	check(terror.state.objetos.get("katana") == "yo", "intoxicacion does not consume the katana")
	check(not _has("fx", "destello08"), "intoxicacion has no rescue")
	var screen: Variant = terror.pantalla()
	check(screen is Dictionary and screen.get("id") == "intoxicacion", "pantallaMuerte07 returns intoxicacion")
	check(terror.screen_text().titulo == "GAME OVER — INTOXICACIÓN", "intoxicacion end title")
	check(terror.tick(0.1) == false, "bloquea clears once muerte is recorded")
	# talk.abierta suppress bloquea/tick like the original guard
	terror.set_state(_seed({"final": "cinematica07",
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": {"dia": 5, "clave": "pablo"}}}))
	terror.set_meta("talk", true)
	check(not terror.bloquea(), "open dialogue suppresses bloquea")
	check(terror.tick(0.1) == false, "open dialogue suppresses tick")
	terror.set_meta("talk", false)
	check(terror.bloquea(), "bloquea returns when the dialogue closes")

func _run() -> void:
	_resolve()
