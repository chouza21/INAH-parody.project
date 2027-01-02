extends SceneTree
## Native acecho controller driven through the real Node worker (Session) with the pursuit op
## table injected by tests/pursuit_register.mjs. No engine.mjs file is modified.

const Session := preload("res://bridge/session.gd")
const Acecho := preload("res://scripts/acecho.gd")

var failures: Array[String] = []
var checks := 0
var events: Array = []
var session: RefCounted
var apply: Callable
var camera: Camera3D
var residents: Node3D
var solids: Array = []
var acecho: Node3D
var world: Node3D

func _initialize() -> void:
	_run.call_deferred()

func check(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures.append(label)
		printerr("ACECHO_FAILURE: ", label)

func _finish() -> void:
	if failures.is_empty():
		print("LA_CASA_ACECHO_OK: %d checks (turno, spawn, marcha, vision, carga, disparo, contacto, hud)" % checks)
	else:
		printerr("ACECHO_FAILURES: %d/%d" % [failures.size(), checks])
	quit(0 if failures.is_empty() else 1)

func _seed(extra: Dictionary = {}) -> Dictionary:
	var s := {
		"dia": 5, "noche": true, "energia": 100.0, "vistos": {"boletin": true},
		"pendientes": [], "atendida": true, "casa": ["astolfo", "gabri"],
		"estados": {"astolfo": "alojado", "gabri": "alojado"},
		"naturaleza": {"astolfo": "impostor", "gabri": "impostor"},
		"revolver": true, "municion": 2,
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null, "activa": null},
		"terror07": {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": null},
	}
	for key: String in extra:
		s[key] = extra[key]
	return s

func _load(seed: Dictionary) -> bool:
	events.clear()
	# Pin the anomaly roll for this day so the worker never invents one at load.
	var pinned: Dictionary = seed.duplicate(true)
	if not pinned.has("anomalias07"):
		var day: int = int(pinned.get("dia", 1))
		pinned["anomalias07"] = {"dia": day, "noche": day}
	var reply: Dictionary = session.apply("load", {"state": pinned})
	if reply.get("ok", true) != true:
		return false
	acecho.set_state(reply.state)
	return true

func _has(kind: String, value: String) -> bool:
	for item: Array in events:
		if item[0] == kind and (value.is_empty() or str(item[1]) == value):
			return true
	return false

func _last(kind: String) -> Variant:
	for i in range(events.size() - 1, -1, -1):
		if events[i][0] == kind:
			return events[i][1]
	return null

func _near(value: Variant, expected: Array, epsilon: float = 1e-4) -> bool:
	if not value is Array or value.size() != expected.size():
		return false
	for i in expected.size():
		if absf(float(value[i]) - float(expected[i])) > epsilon:
			return false
	return true

func _activa() -> Dictionary:
	var p: Variant = acecho.state.get("persecucion")
	if p is Dictionary and p.get("activa") is Dictionary:
		return p.activa
	return {}

func _resolve() -> void:
	if not ResourceLoader.exists("res://scripts/acecho.gd"):
		check(false, "missing native acecho controller")
		_finish()
		return
	var register_path := ProjectSettings.globalize_path("res://tests/pursuit_register.mjs")
	if not FileAccess.file_exists(register_path):
		printerr("missing tests/pursuit_register.mjs")
		quit(1)
		return
	OS.set_environment("NODE_OPTIONS", "--import=file://" + register_path)

	var baseline: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://assets/house.json"))
	solids = baseline.solids
	world = Node3D.new()
	root.add_child(world)
	camera = Camera3D.new()
	camera.fov = 69.0
	camera.near = 0.038
	camera.far = 32.0
	world.add_child(camera)
	residents = Node3D.new()
	residents.name = "Residents"
	world.add_child(residents)
	for pair: Array in [["astolfo", Vector3(2.2, 0.885, 2.2)], ["gabri", Vector3(-2.0, 0.885, 2.0)]]:
		var sprite := MeshInstance3D.new()
		sprite.name = pair[0]
		var quad := QuadMesh.new()
		quad.size = Vector2(1.09, 1.77)
		sprite.mesh = quad
		sprite.position = pair[1]
		residents.add_child(sprite)
	var blocked := func(x: float, z: float) -> bool:
		for bounds: Array in solids:
			if absf(float(bounds[0]) - x) < float(bounds[2]) and absf(float(bounds[1]) - z) < float(bounds[3]):
				return true
		return false
	session = Session.new()
	apply = func(op: String, args: Dictionary) -> Dictionary: return session.apply(op, args)
	acecho = Acecho.new()
	world.add_child(acecho)
	acecho.bind(apply, camera, residents, blocked, solids)
	acecho.fx.connect(func(name: String) -> void: events.append(["fx", name]))
	acecho.music.connect(func(name: String) -> void: events.append(["music", name]))
	acecho.notice.connect(func(text: String) -> void: events.append(["notice", text]))
	acecho.hud_changed.connect(func(view: Dictionary) -> void: events.append(["hud", view]))
	acecho.save_requested.connect(func() -> void: events.append(["save", ""]))
	acecho.chase_started.connect(func(id: String) -> void: events.append(["started", id]))
	acecho.chase_ended.connect(func(reason: String) -> void: events.append(["ended", reason]))
	acecho.shot_fired.connect(func(id: String) -> void: events.append(["shot", id]))
	acecho.voice_stop.connect(func() -> void: events.append(["voice_stop", ""]))
	acecho.player_teleported.connect(func(at: Vector3) -> void: events.append(["teleport", at]))
	await process_frame

	await _test_turno_and_start()
	await _test_marcha_and_route()
	await _test_vision_carga_and_shot()
	await _test_contact_death()
	await _test_gabri()
	await _test_aim_filter_and_dry()
	session.close()
	OS.set_environment("NODE_OPTIONS", "")
	_finish()

func _look_at_wall() -> void:
	# Facing the front-door wall hides the whole interior from the frustum.
	camera.global_position = Vector3(0.0, 1.64, 4.4)
	camera.rotation = Vector3(0.0, PI, 0.0)

func _test_turno_and_start() -> void:
	var loaded := _load(_seed({
		"revolver": false, "municion": 0,
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": {"id": "astolfo"}, "activa": null},
	}))
	check(loaded, "crafted save loads through the real worker")
	_look_at_wall()
	check(acecho.action_label().is_empty(), "no action label while no chase is active")
	acecho.paso(0.1)
	check(acecho.is_active(), "pending turno starts the chase through empezar()")
	check(_has("started", "astolfo"), "chase_started(astolfo)")
	check(_has("fx", "door"), "empezar emits the original door effect")
	check(_has("save", ""), "empezar requests a save")
	var a := _activa()
	check(int(a.get("v", 0)) == 7 and str(a.get("fase", "")) == "observar", "original activa payload recorded")
	check(acecho.state.persecucion.get("noche") == 5, "persecucion.noche moves to today")
	check(not acecho.state.persecucion.has("pendiente") or acecho.state.persecucion.get("pendiente") == null, "pendiente cleared")
	check(acecho.figure_node() != null, "native figure node exists")
	if acecho.figure_node() != null:
		var node: MeshInstance3D = acecho.figure_node()
		check(absf(node.position.x - float(a.x)) < 1e-6 and absf(node.position.z - float(a.z)) < 1e-6, "figure at activa.x/z")
		check(is_equal_approx(node.position.y, 0.885), "figure at the original 0.885 height")
		var expected_yaw := atan2(0.0 - float(a.x), 4.4 - float(a.z))
		check(absf(node.rotation.y - expected_yaw) < 1e-5, "figure faces the player")
		check(node.mesh is QuadMesh and is_equal_approx(node.mesh.size.y, 1.77), "figure keeps the original 1.77 m height")
		var material: StandardMaterial3D = node.material_override
		check(material.cull_mode == BaseMaterial3D.CULL_DISABLED, "two-sided cutout")
		check(material.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR and is_equal_approx(material.alpha_scissor_threshold, 0.23), "alpha scissor 0.23")
		check(material.albedo_texture != null, "texture loaded (imported or from file)")
	check(acecho.hide_prop_visible(), "revolver prop is shown under the bed while uncollected")
	check(acecho.action_label() == "Recoger revólver debajo de la cama", "original revolver action label")
	check(acecho.hud_view().get("visible") == false, "HUD hidden while revolver is not collected")
	# recoger(): original notice + state.
	check(acecho.recoger(), "recoger() succeeds during a chase")
	check(acecho.state.get("revolver") == true, "revolver flag saved in the partida")
	check(_has("notice", "Revólver recogido. Pulsa R para cargar."), "recoger notice text")
	check(not acecho.hide_prop_visible(), "revolver prop disappears after collection")
	check(acecho.action_label().is_empty(), "no action label after collecting")
	check(acecho.hud_view().get("text") == "0 BALAS · SIN MUNICIÓN", "HUD shows the original SIN MUNICIÓN text")
	check(acecho.hud_view().get("visible") == true, "HUD visible while revolver is held")
	check(not acecho.recoger(), "second recoger() is refused")
	check(acecho.aim_allowed("Mirar por la mirilla") and acecho.aim_allowed("Recoger revólver debajo de la cama"), "danger aim keeps peephole and revolver")
	check(not acecho.aim_allowed("Hablar con Astolfo") and acecho.aim_allowed("") == false, "danger aim filters every other action")
	check(acecho.aim_label("Hablar con Astolfo") == "" and acecho.aim_label("Mirar por la mirilla") == "Mirar por la mirilla", "aim_label helper")

func _test_marcha_and_route() -> void:
	_look_at_wall()
	var loaded := _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "astolfo", "v": 7, "fase": "paseo", "x": 0.2, "z": -3.0, "t": 3.0,
				"punto": 0, "visto": true, "jugador": [0.0, 4.4]}},
	}))
	check(loaded, "patrol save loads")
	acecho.colocar_guardado()
	check(acecho.figure_node() != null, "colocar_guardado restores the chase sprite")
	var start := Vector2(0.2, -3.0)
	acecho.paso(0.5)
	var a := _activa()
	check(acecho.is_active(), "paseo keeps the chase active")
	var moved := Vector2(float(a.x), float(a.z)).distance_to(start)
	check(moved > 0.3 and moved < 0.5, "paseo advances at the original 0.79 m/s (moved %.3f)" % moved)
	check(Vector2(float(a.x), float(a.z)).distance_to(Vector2(0.0, 3.4)) < 6.5, "paseo walks toward the original first stop")
	check(acecho.figure_node() != null and absf(acecho.figure_node().position.x - float(a.x)) < 1e-6, "sprite tracks the moved stalker")
	# steps event every 0.79 m
	for i in 8:
		acecho.paso(0.25)
	check(_has("fx", "pasos"), "step effect emitted after 0.79 m")
	check(acecho.state.persecucion.activa.get("visto") == true, "visto is not cleared")
	# Cache invalidation: grid is still the real house.
	check(acecho._grid_data().get("n", 0) == 116, "blocked grid is 116x116 at 0.1 m")
	acecho.retirar()
	check(not acecho.is_active() and acecho.figure_node() == null, "retirar clears the chase and sprite")
	check(_has("ended", "retirado"), "chase_ended(retirado)")

func _test_vision_carga_and_shot() -> void:
	var loaded := _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "astolfo", "v": 7, "fase": "seguir", "x": -0.65, "z": -3.6, "t": 3.0, "visto": false, "jugador": [-0.65, -1.6]}},
	}))
	check(loaded, "seguir save loads")
	camera.global_position = Vector3(-0.65, 1.64, -1.6)
	camera.rotation = Vector3(0.0, 0.0, 0.0)
	acecho.colocar_guardado()
	check(acecho.figure_node() != null, "sprite restored facing the camera")
	check(not acecho.ve_al_residente("astolfo"), "resident behind the camera counts as unseen")
	acecho.paso(0.02)
	var a := _activa()
	check(a.get("visto") == true, "aimed view marks the stalker as seen")
	check(_has("music", "persecucion07"), "seen emits the pursuit theme")
	check(_has("notice", "Pulsa R para cargar. Clic para disparar."), "seen notice with revolver")
	check(_has("save", ""), "seen requests a save")
	# R = cargar()
	check(acecho.cargar(), "cargar() starts the original v7 1.15 s load")
	check(_has("fx", "carga"), "load emits the carga effect")
	check(acecho.state.persecucion.activa.carga.get("total") == 1.15, "v7 load total is 1.15 s")
	check(acecho.hud_view().get("text") == "2 BALAS · CARGANDO", "HUD text while loading")
	check(acecho.hud_view().get("progress_visible") == true and is_equal_approx(float(acecho.hud_view().get("progress", -1)), 0.0), "HUD progress starts at zero")
	check(not acecho.cargar(), "second load is refused")
	acecho.paso(0.5)
	var progress := float(acecho.hud_view().get("progress", -1))
	check(absf(progress - (1.0 - 0.65 / 1.15)) < 1e-3, "HUD progress follows the original carga formula (%.3f)" % progress)
	acecho.paso(0.7)
	a = _activa()
	check(a.get("carga", null) == null and a.get("lista", false) == true, "load completes into lista")
	check(acecho.hud_view().get("text") == "2 BALAS · Clic para disparar", "HUD text when ready")
	check(acecho.hud_view().get("progress_visible") == false, "HUD progress hidden when ready")
	check(_has("notice", "Listo. Apunta y haz clic para disparar."), "ready notice")
	# mousedown: click()
	acecho.paso(0.001)
	camera.look_at(acecho.front_point(), Vector3.UP)
	check(acecho.en_mira(), "crosshair rests on the cutout's face")
	var before := _activa()
	var spot_x := float(before.x)
	var spot_z := float(before.z)
	check(acecho.click(), "click() fires")
	check(_has("fx", "disparo") and _has("music", "noche"), "shot emits the gunshot and night theme")
	check(_has("notice", "Ha caído."), "shot notice")
	check(_has("shot", "astolfo") and _has("ended", "disparo"), "shot signals")
	check(acecho.state.get("municion") == 1, "one bullet spent")
	check(_activa().is_empty(), "chase cleared by disparar()")
	var deaths: Array = acecho.state.get("muertes", [])
	check(deaths.size() > 0 and deaths[-1].get("id") == "astolfo" and deaths[-1].get("causa") == "persecucion", "death recorded with cause persecucion")
	check(deaths.size() > 0 and _near(deaths[-1].get("suelo"), [spot_x, spot_z], 1e-9), "death keeps the original suelo coordinates")
	check(acecho.is_falling() and acecho.figure_node() == null, "body bag animation started, standing sprite gone")
	var body: MeshInstance3D = acecho.body_node()
	check(body != null, "body sprite exists")
	if body != null:
		var material: StandardMaterial3D = body.material_override
		check(material.albedo_color.is_equal_approx(Color("635756")), "body uses the original caido tint")
		check(is_equal_approx(body.position.y, 0.885) and is_zero_approx(body.rotation.x), "fall starts upright at 0.885 m")
		check(str(acecho._catalog.figures.astolfo.body.texture).is_empty() == false, "body figure metadata present")
	acecho.paso(0.18)
	if acecho.body_node() != null:
		check(absf(acecho.body_node().rotation.x - (-PI / 2.0 * 0.5)) < 1e-4, "rotation.x reaches -PI/2 at mid fall")
		check(absf(acecho.body_node().position.y - 0.46) < 1e-4, "height falls by 0.85 over .36 s")
	acecho.paso(0.2)
	check(not acecho.is_falling(), "fall finishes after .36 s")
	if acecho.body_node() != null:
		check(is_equal_approx(acecho.body_node().rotation.x, -PI / 2.0) and is_equal_approx(acecho.body_node().position.y, 0.035), "body lies at the original 0.035 m")
	check(acecho.state.get("revolver") == true, "revolver stays after the shot")
	# no chase: click and cargar are refused
	check(not acecho.click(), "click without an active chase is refused")
	check(not acecho.cargar(), "cargar without an active chase is refused")

func _test_contact_death() -> void:
	var loaded := _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "astolfo", "v": 7, "fase": "seguir", "x": -0.65, "z": -2.0, "t": 3.0, "visto": true, "jugador": [-0.65, -1.6]}},
	}))
	check(loaded, "contact save loads")
	camera.global_position = Vector3(-0.65, 1.64, -1.6)
	camera.rotation = Vector3(0.0, 0.0, 0.0)
	acecho.colocar_guardado()
	acecho.paso(0.02)
	check(_has("ended", "contacto"), "contact ends the chase")
	check(_activa().is_empty(), "activa cleared on contact")
	check(acecho.state.get("final") == "cinematica07", "night contact switches to the death cinematic")
	check(acecho.state.get("finPersecucion") == true, "finPersecucion flag set")
	check(acecho.state.terror07.muerte.get("clave") == "astolfo-noche" and int(acecho.state.terror07.muerte.get("dia", 0)) == 5, "astolfo night death script queued")
	check(acecho.figure_node() == null, "sprite removed on a lethal contact")
	check(_has("music", ""), "contact stops the theme")
	check(_has("voice_stop", ""), "contact stops the voice")

func _test_gabri() -> void:
	var loaded := _load(_seed({
		"casa": ["gabri"], "estados": {"gabri": "alojado"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "gabri", "v": 7, "fase": "seguir", "x": -0.65, "z": -2.0, "t": 3.0, "visto": true, "jugador": [-0.65, -1.6]}},
	}))
	check(loaded, "gabri save loads")
	camera.global_position = Vector3(-0.65, 1.64, -1.6)
	camera.rotation = Vector3(0.0, 0.0, 0.0)
	acecho.colocar_guardado()
	acecho.paso(0.02)
	check(_has("ended", "contacto"), "gabri contact ends the chase")
	check(acecho.state.get("final") == null, "gabri contact does not end the game")
	check(acecho.state.terror07.gabri is Dictionary, "terror07.gabri recorded")
	if acecho.state.terror07.gabri is Dictionary:
		check(int(acecho.state.terror07.gabri.get("dia", 0)) == 5, "gabri scene is for today")
	check(_near(acecho.state.terror07.get("jugador"), [-0.65, -1.6]), "gabri scene remembers the player position")
	check(acecho.state.terror07.get("banoDesde") == 6 and acecho.state.terror07.get("banoHasta") == 7, "clogged bath scheduled")
	check(acecho.figure_node() != null and acecho.figure_node().position.distance_to(Vector3(-0.65, 0.885, -2.0)) < 0.2, "gabri cutout stays for the scene")
	acecho.on_gabri_finished()
	check(not acecho.is_active() and acecho.figure_node() == null, "on_gabri_finished retires the sprite")

	# colocarGuardado() with a saved gabri scene: teleport to terror07.jugador and place gabri.
	loaded = _load(_seed({
		"casa": ["gabri"], "estados": {"gabri": "alojado"},
		"terror07": {"banoDesde": 6, "banoHasta": 7, "jugador": [-0.65, -1.6], "gabri": {"dia": 5, "x": 1.0, "z": 2.0}, "muerte": null},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null, "activa": null},
	}))
	check(loaded, "saved gabri scene loads")
	camera.global_position = Vector3(3.0, 1.64, 3.0)
	acecho.colocar_guardado()
	check(camera.global_position.x == camera.global_position.x and absf(camera.global_position.x + 0.65) < 1e-4 and absf(camera.global_position.z + 1.6) < 1e-4, "saved player position restored through colocar_guardado")
	check(acecho.figure_node() != null and absf(acecho.figure_node().position.x - 1.0) < 1e-6 and absf(acecho.figure_node().position.z - 2.0) < 1e-6, "gabri cutout placed at its saved spot")
	check(_has("teleport", ""), "teleport signal emitted")
	acecho.fin_gabri()
	check(acecho.state.terror07.get("gabri") == null and acecho.figure_node() == null, "fin_gabri clears terror07.gabri and removes the sprite")
	acecho.fin_gabri()
	check(acecho.state.terror07.get("gabri") == null and acecho.figure_node() == null, "fin_gabri is idempotent")
	# gabri blocks new chases
	check(acecho.apply("pursuit_prioridad", {}).get("result") == false, "no active gabri scene anymore")

func _test_aim_filter_and_dry() -> void:
	var loaded := _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"}, "revolver": true, "municion": 0,
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "astolfo", "v": 7, "fase": "seguir", "x": -3.0, "z": 0.0, "t": 3.0, "visto": true, "jugador": [-3.0, 1.5]}},
	}))
	check(loaded, "dry save loads")
	camera.global_position = Vector3(-3.0, 1.64, 1.5)
	camera.rotation = Vector3(0.0, PI, 0.0)
	acecho.colocar_guardado()
	check(acecho.hud_view().get("text") == "0 BALAS · SIN MUNICIÓN", "empty revolver HUD text")
	check(acecho.hud_view().get("progress_visible") == false, "no progress without a load")
	check(not acecho.cargar(), "cannot load without ammunition")
	check(not acecho.en_mira(), "nothing aimed yet")
	var labels := ["Mirar por la mirilla", "Recoger revólver debajo de la cama", "Ver las noticias", "Dormir"]
	check(acecho.aim_label(labels[0]) == labels[0] and acecho.aim_label(labels[1]) == labels[1], "allowed danger labels pass")
	check(acecho.aim_label(labels[2]).is_empty() and acecho.aim_label(labels[3]).is_empty(), "other labels filtered during danger")
	# Legacy v6 chase resumes as seguir through pursuit_migrar.
	loaded = _load(_seed({
		"casa": ["astolfo"], "estados": {"astolfo": "alojado"},
		"persecucion": {"noche": 5, "reloj": 0.0, "diaReloj": 5, "pendiente": null,
			"activa": {"id": "astolfo", "v": 6, "fase": "paseo", "x": -3.0, "z": 0.0, "t": 9.0, "visto": true, "jugador": [-3.0, 1.5]}},
	}))
	check(loaded, "legacy save loads")
	camera.global_position = Vector3(-3.0, 1.64, 1.5)
	camera.rotation = Vector3(0.0, 0.0, 0.0)
	acecho.colocar_guardado()
	var a := _activa()
	check(int(a.get("v", 0)) == 7 and str(a.get("fase", "")) == "seguir" and is_equal_approx(float(a.get("alerta", -1)), 9.0), "legacy chase migrated like colocarGuardado")

func _run() -> void:
	_resolve()
