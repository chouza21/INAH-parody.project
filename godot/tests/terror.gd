extends SceneTree
## Native terror controller driven through the real Node worker (Session) with the pursuit/terror
## op table injected by tests/pursuit_register.mjs. Covers death guiones, camera direction,
## subtitles/audio events, game-over text, gabri atasco and the clogged-bath notice.

const Session := preload("res://bridge/session.gd")
const Terror := preload("res://scripts/terror.gd")

var failures: Array[String] = []
var checks := 0
var events: Array = []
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
		print("LA_CASA_TERROR_OK: %d checks (guiones, camara, subtitulos, pantalla, gabri, bano)" % checks)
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
	terror.cinematic_started.connect(func(guion: Dictionary) -> void: events.append(["started", guion]))
	terror.cinematic_finished.connect(func() -> void: events.append(["finished", ""]))
	terror.game_over.connect(func() -> void: events.append(["game_over", ""]))
	terror.notice.connect(func(text: String) -> void: events.append(["notice", text]))
	terror.save_requested.connect(func() -> void: events.append(["save", ""]))
	terror.clear_keys.connect(func() -> void: events.append(["clear_keys", ""]))
	terror.hide_residents.connect(func() -> void: events.append(["hide_residents", ""]))
	terror.voice_stop.connect(func() -> void: events.append(["voice_stop", ""]))
	terror.scene_view.connect(func(view: Dictionary) -> void: events.append(["scene", view]))
	terror.gabri_finished.connect(func() -> void: events.append(["gabri_finished", ""]))
	await process_frame

	await _test_gabri_scene()
	await _test_bath_notice()
	await _test_screen_fallbacks()
	await _test_giro_astolfo()
	await _test_other_guiones()
	await _test_intoxicacion()
	session.close()
	OS.set_environment("NODE_OPTIONS", "")
	_finish()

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

func _test_intoxicacion() -> void:
	var loaded := _load(_seed({
		"final": "fin",
		"capitulo063": {"muerte": "intoxicacion", "numero": 2},
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": null},
	}))
	check(loaded, "intoxicacion save loads")
	check(terror.bloquea(), "fin + intoxicacion without muerte blocks the ending screen")
	events.clear()
	check(terror.tick(0.1), "intoxicacion cinematic starts")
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
