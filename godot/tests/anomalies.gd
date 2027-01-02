extends SceneTree
## Native anomalies controller test: real bridge (Session) + real house.glb.

const Anomalies := preload("res://scripts/anomalies.gd")
const Session := preload("res://bridge/session.gd")
const DAY := 2
const CHAIR_INDEX := 34

var failures: Array[String] = []
var notes: Array = []
var scenes: Array = []
var speech: Array = []
var sounds: Array = []
var tv_modes: Array = []
var panels: Array = []
var examined: Array = []
var invalid_calls: Array = []
var save_calls: Array = []
var visits: Array = []

var world: Node3D
var lights: Dictionary = {}
var light_base: Dictionary = {}
var camera: Camera3D
var ctrl: Node3D
var solids: Array = []
var residents: Node3D
var occupant: MeshInstance3D
var session: RefCounted

func _initialize() -> void:
	_run.call_deferred()

func _check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _near(a: float, b: float, epsilon: float = 0.002) -> bool:
	return absf(a - b) <= epsilon

func _vec_near(a: Vector3, b: Vector3, epsilon: float = 0.002) -> bool:
	return a.distance_to(b) <= epsilon

func _base_save(extra: Dictionary = {}) -> Dictionary:
	var save := {
		"dia": DAY, "noche": false, "dinero": 70, "vistos": {"boletin": true}, "casa": [],
		"estados": {}, "pendientes": [], "visita": null, "atendida": true, "tiempo": 0,
		"anomalias07": {"dia": DAY, "diurna": null},
	}
	save.merge(extra, true)
	return save

func _day_save(anomaly: Variant, extra: Dictionary = {}) -> Dictionary:
	var inner := {"anomalias07": {"dia": DAY, "diurna": anomaly}}
	return _base_save(inner.merged(extra, true))

func _night_save(ventana: Variant, nocturna: Variant, extra: Dictionary = {}) -> Dictionary:
	var inner := {"noche": true, "anomalias07": {"noche": DAY, "ventana": ventana, "nocturna": nocturna}}
	return _base_save(inner.merged(extra, true))

func _load(save: Dictionary) -> Dictionary:
	var reply: Dictionary = session.apply("load", {"state": save})
	_check(reply.get("ok", false) == true, "worker load ok")
	return reply

func _sync(reply: Dictionary) -> void:
	ctrl.sync(reply.get("state", {}))

func _place(x: float, z: float, y: float = 1.64) -> void:
	camera.position = Vector3(x, y, z)

func _look_at(target: Vector3) -> void:
	camera.look_at(target)

func _last_sound(effect: String) -> Dictionary:
	for i in range(sounds.size() - 1, -1, -1):
		if sounds[i][0] == effect:
			return sounds[i][1]
	return {}

func _sound_count(effect: String) -> int:
	var total := 0
	for entry: Array in sounds:
		if entry[0] == effect:
			total += 1
	return total

func _run() -> void:
	var baseline: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://assets/house.json"))
	if not baseline.has("solids"):
		printerr("missing house.json")
		quit(1)
		return
	world = Node3D.new()
	root.add_child(world)
	var visual: Node3D = (load("res://assets/house.glb") as PackedScene).instantiate()
	world.add_child(visual)
	# Lights like game.gd: only hallway fixtures matter for AN06.
	for fixture: Dictionary in baseline.lights:
		if fixture.get("role") != "hallway":
			continue
		var light: Light3D
		if fixture.type == "SpotLight":
			var spot := SpotLight3D.new()
			spot.spot_range = fixture.range
			light = spot
		else:
			var omni := OmniLight3D.new()
			omni.omni_range = fixture.range
			light = omni
		light.name = fixture.id
		light.light_color = Color(fixture.color)
		light.light_energy = float(fixture.dayIntensity) * 0.22
		root.add_child(light)
		lights[fixture.id] = light
		light_base[fixture.id] = light.light_energy

	camera = Camera3D.new()
	camera.fov = 69.0
	camera.near = 0.038
	camera.far = 32.0
	root.add_child(camera)
	solids = baseline.solids.duplicate(true)
	residents = Node3D.new()
	residents.name = "Residents"
	root.add_child(residents)
	occupant = MeshInstance3D.new()
	occupant.name = "occupant"
	occupant.mesh = QuadMesh.new()
	occupant.visible = false
	residents.add_child(occupant)

	session = Session.new()
	session.apply("load", {"state": _base_save()})
	var probe: Dictionary = session.apply("anomalies_meta")
	if probe.get("ok", false) != true:
		push_error("anomalies test needs anomaly ops registered in bridge/engine.mjs")
		_finish()
		return
	print("LA_CASA_ANOMALIES_TEST using real bridge/engine.mjs")

	ctrl = Anomalies.new()
	ctrl.name = "Anomalies"
	root.add_child(ctrl)
	ctrl.notice_requested.connect(func(text: String) -> void: notes.append(text))
	ctrl.scene_requested.connect(func(id: String, title: String, pages: Array) -> void: scenes.append([id, title, pages]))
	ctrl.speech_requested.connect(func(speaker: String, text: String) -> void: speech.append([speaker, text]))
	ctrl.sound_requested.connect(func(effect: String, params: Dictionary) -> void: sounds.append([effect, params]))
	ctrl.tv_mode_changed.connect(func(mode: Variant) -> void: tv_modes.append(mode))
	ctrl.plano_requested.connect(func(panel: Dictionary) -> void: panels.append(panel))
	ctrl.examined.connect(func(key: String) -> void: examined.append(key))
	ctrl.invalidate_requested.connect(func() -> void: invalid_calls.append(true))
	ctrl.save_requested.connect(func() -> void: save_calls.append(true))
	ctrl.visitante_ofrecido.connect(func(id: String) -> void: visits.append(id))
	var ok: bool = ctrl.bind(visual, baseline, {
		"apply": func(op: String, args: Dictionary) -> Dictionary: return session.apply(op, args),
		"camera": camera, "solids": solids, "residents": residents, "lights": lights,
	})
	_check(ok, "bind with real house.glb and anomaly ops")
	if not ok:
		_finish()
		return
	# Static physics shapes need one physics tick to enter the space.
	await physics_frame
	await physics_frame

	_test_nodes()
	_test_day_anomalies()
	await _test_window_and_phone()
	_test_hallway_and_room_anomalies()
	_test_tv_and_clock()
	await _test_mirror()
	_test_plano_panel()
	await _test_objetivo_foto()
	_finish()

func _test_nodes() -> void:
	for name: String in ["Cuadro", "Foto", "Reloj_0", "Reloj_1", "SillaCocina", "TVScreen", "BathroomMirror",
			"CuadroYorick", "Bombilla_0", "Bombilla_1", "Libro_0", "Libro_185", "WindowPane_1"]:
		_check(world.find_child(name, true, false) != null, "named house node present: " + name)
	_check(world.find_children("Libro_*", "MeshInstance3D", true, false).size() == 186, "186 book meshes (bodies + brass markers)")
	_check(ctrl._espectro != null and not ctrl._espectro.visible, "espectro figure starts hidden")
	_check(ctrl._vigia != null and not ctrl._vigia.visible, "vigia figure starts hidden")
	_check(ctrl._puerta != null and not ctrl._puerta.visible, "door leaf starts hidden")
	_check(ctrl._reloj.size() == 2, "both clock hand meshes bound")
	_check(ctrl._hallway.size() == 4, "four hallway lights bound")
	_check(ctrl._chair_solid is Array, "chair solid entry located")

func _test_day_anomalies() -> void:
	# Fresh day without anomalies: normal cuadro + original photo, books present.
	_place(0, 2.0)
	var reply := _load(_base_save())
	_sync(reply)
	_check(ctrl._cuadro_key == "cuadro_normal", "no anomaly restores the normal cuadro texture")
	_check(ctrl._foto_key == "foto_normal", "no anomaly keeps the original photograph")
	_check(not ctrl._silla_movida, "chair stays in the kitchen")
	for book: Node in world.find_children("Libro_*", "MeshInstance3D", true, false):
		_check((book as MeshInstance3D).visible, "books visible without AP02")

	# AP01 variant is applied through the original retrato() export.
	reply = _load(_day_save({"key": "AP01", "variante": "vigila"}))
	_sync(reply)
	_check(ctrl._cuadro_key == "cuadro_vigila", "AP01 applies the vigila portrait texture")
	var cuadro := world.find_child("Cuadro", true, false) as MeshInstance3D
	var material := cuadro.get_surface_override_material(0) as BaseMaterial3D
	_check(material != null and material.albedo_texture != null and material.albedo_texture.get_width() == 512,
		"cuadro override material carries the 512px variant texture")
	_check(ctrl.zone_info("AP01").present and ctrl.zone_info("AP01").label == "Observar el cuadro", "AP01 zone prompt")
	_check(ctrl.zone_info("AP01").center.is_equal_approx(Vector3(-1.05, 1.52, -0.65)), "AP01 zone at source coords")
	# Examine AP01 -> notice, discovered, transitoria 7 s, texture still variant.
	notes.clear()
	_check(ctrl.examine("AP01") == true, "examine AP01")
	_check(notes.has("No recuerdas que este cuadro fuese así."), "AP01 notice text")
	_check(not ctrl.zone_info("AP01").present, "examined zone is removed from the scene")
	_check(ctrl._cuadro_key == "cuadro_vigila", "cuadro stays altered while the transitoria lasts")
	var active: Array = ctrl.active_anomalies()
	_check(active.size() == 1 and active[0].get("resta", 0) > 0.0 and active[0].get("examinada", false), "AP01 transitoria counts down examined")
	ctrl.tick(7.1)
	_check(ctrl.active_anomalies().is_empty(), "AP01 finishes after 7 s")
	_check(ctrl._cuadro_key == "cuadro_normal", "cuadro reverts when AP01 ends")

	# AP02 empties the shelf (book meshes hidden).
	reply = _load(_day_save({"key": "AP02"}))
	_sync(reply)
	var hidden := 0
	for book: Node in world.find_children("Libro_*", "MeshInstance3D", true, false):
		if not (book as MeshInstance3D).visible:
			hidden += 1
	_check(hidden == 186, "AP02 hides all 186 book meshes")
	_check(ctrl.zone_info("AP02").present and ctrl.zone_info("AP02").label == "Revisar la estantería", "AP02 zone prompt")

	# AP05 swaps the family photograph to the retrato(null, original) texture.
	reply = _load(_day_save({"key": "AP05"}))
	_sync(reply)
	_check(ctrl._foto_key == "foto_ap05", "AP05 swaps the photograph texture")
	var foto := world.find_child("Foto", true, false) as MeshInstance3D
	var foto_material := foto.get_surface_override_material(0) as BaseMaterial3D
	_check(foto_material != null and foto_material.albedo_texture != null and foto_material.albedo_texture != ctrl._foto_normal,
		"photo override uses the AP05 texture")

	# AP06 moves the chair group and its collision; refuses while the player occupies the target.
	reply = _load(_day_save({"key": "AP06"}))
	_sync(reply)
	_check(ctrl._silla_movida, "AP06 moves the chair")
	var silla := world.find_child("SillaCocina", true, false) as Node3D
	_check(_vec_near(silla.position, Vector3(2.124, 0.0, 1.524)), "chair group delta matches (4.46-2.336, 5.5-3.976)")
	_check(_near(float(solids[CHAIR_INDEX][0]), 4.46) and _near(float(solids[CHAIR_INDEX][1]), 5.5)
		and _near(float(solids[CHAIR_INDEX][2]), 0.485) and _near(float(solids[CHAIR_INDEX][3]), 0.48), "chair solid relocates")
	_check(ctrl.zone_info("AP06").present and ctrl.zone_info("AP06").label == "Examinar la silla", "AP06 zone at destination")
	# Player standing on the kitchen chair's home spot blocks the move back.
	_place(2.336, 3.976)
	reply = _load(_base_save())
	_sync(reply)
	_check(ctrl._silla_movida, "chair refuses to move back while player occupies the home spot")
	_check(_near(float(solids[CHAIR_INDEX][1]), 5.5), "solid stays at target on refusal")
	_check(ctrl._firma == "", "refused chair move leaves the signature dirty for retry")
	_place(0, 2.0)
	_sync(reply)
	_check(not ctrl._silla_movida, "chair returns once the home spot is clear")
	_check(_vec_near(silla.position, Vector3.ZERO), "chair group returns to its origin")
	_check(_near(float(solids[CHAIR_INDEX][1]), 3.976), "chair solid returns to the kitchen")

func _test_window_and_phone() -> void:
	# AN01: Vigia silhouette outside the living-room window.
	notes.clear()
	var reply := _load(_night_save({"key": "AN01"}, null))
	_sync(reply)
	_check(ctrl._vigia.visible, "AN01 shows the vigia figure")
	_check(_vec_near(ctrl._vigia.position, Vector3(-3.35, 1.54, 5.771)), "vigia figure at window coords")
	_check(_near(ctrl._vigia.rotation.y, PI), "vigia faces the room (PI)")
	_check(ctrl._vigia.mesh is QuadMesh and (ctrl._vigia.mesh as QuadMesh).size.is_equal_approx(Vector2(0.73, 1.44)), "vigia plane size 0.73x1.44")
	var zone: Dictionary = ctrl.zone_info("AN01")
	_check(_vec_near(zone.center, Vector3(-3.6, 1.55, 5.722)) and zone.size.is_equal_approx(Vector3(1.43, 1.5, 0.015)), "AN01 zone at window coords")
	_check(zone.present and zone.label == "Examinar la ventana", "AN01 zone label")
	# Aim through the zone from the room.
	_place(-3.6, 4.2, 1.55)
	var hit: Dictionary = ctrl.zone_hit(camera.global_position, Vector3(0, 0, 1), 2.14)
	_check(hit.get("key") == "AN01" and hit.get("label") == "Examinar la ventana", "crosshair hits the window zone")
	_check(ctrl.zone_hit(Vector3(-3.6, 1.55, 1.0), Vector3(0, 0, 1), 2.14).is_empty(), "zone beyond original reach is ignored")
	_check(ctrl.examine("AN01"), "examine AN01")
	_check(notes.has("Ya no hay nadie al otro lado del cristal."), "AN01 notice text")
	_check(not ctrl._vigia.visible, "vigia disappears after examination")
	_check(ctrl.active_anomalies().is_empty(), "AN01 ends on examination")
	_check(examined.has("AN01") and not save_calls.is_empty(), "examination emits examined and save requests")

	# AN03: ringing phone pulse and anonymous call scene.
	reply = _load(_night_save(null, {"key": "AN03"}))
	_sync(reply)
	_check(ctrl.zone_info("AN03").present and ctrl.zone_info("AN03").label == "Contestar la llamada", "AN03 zone label")
	_check(_vec_near(ctrl.zone_info("AN03").center, Vector3(0.968, 1.4, 5.19)), "AN03 zone at phone coords")
	sounds.clear()
	_place(0.5, 2.0)
	ctrl.tick(0.016)
	_check(_sound_count("telefono") == 1, "AN03 rings immediately (pulso starts at 0)")
	var ring: Dictionary = _last_sound("telefono")
	_check(_near(float(ring.get("x", 0)), 1.0) and _near(float(ring.get("z", 0)), 5.19), "phone noise at source position (1, 5.19)")
	_check(ring.has("pan") and ring.has("volume"), "ruido() pan/volume params exposed")
	ctrl.tick(1.0)
	_check(_sound_count("telefono") == 1, "no ring before the 3 s pulse")
	ctrl.tick(2.2)
	_check(_sound_count("telefono") == 2, "second ring after 3 s")
	scenes.clear()
	_place(0.968, 4.5, 1.45)
	var phone_hit: Dictionary = ctrl.zone_hit(camera.global_position, Vector3(0, 0, 1), 2.14)
	_check(phone_hit.get("key") == "AN03", "crosshair hits the phone zone")
	_check(ctrl.examine("AN03"), "examine AN03")
	_check(scenes.size() == 1 and scenes[0][0] == "AN03" and scenes[0][1] == "LÍNEA EXTERIOR  /  Sin identificar"
		and scenes[0][2].size() == 1 and scenes[0][2][0].get("id") == "Voz desconocida", "AN03 opens llamadaAnonima07 scene")
	_check(not notes.has(""), "AN03 does not use the empty notice table entry")
	_check(not ctrl.zone_info("AN03").present, "AN03 zone removed after examination")

func _test_hallway_and_room_anomalies() -> void:
	# AN06: hallway lights off + silhouette + bulbs after the proximity trigger.
	var reply := _load(_night_save(null, {"key": "AN06"}))
	_sync(reply)
	_place(0.0, 2.0)
	_check(not ctrl._sombras.visible, "AN06 silhouette hidden before trigger")
	_check(not ctrl.zone_info("AN06").present, "AN06 zone hidden before trigger")
	for id: String in light_base:
		_check(_near(lights[id].light_energy, float(light_base[id])), "hallway light at authored energy before trigger: " + id)
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().size() == 1 and _near(float(ctrl.active_anomalies()[0].get("resta", 0)), 6.0), "AN06 proximity trigger starts 6 s countdown")
	_check(ctrl._sombras.visible, "AN06 silhouette present")
	_check(_vec_near(ctrl._sombras.position, Vector3(0.0, 1.0, -5.43)), "silhouette at hallway end coords")
	_check(_vec_near(ctrl.zone_info("AN06").center, Vector3(0.0, 1.0, -5.43)) and ctrl.zone_info("AN06").label == "Observar la silueta", "AN06 zone at source coords")
	for id: String in lights:
		_check(is_zero_approx(lights[id].light_energy), "hallway light off during AN06: " + id)
	for bulb_name: String in ["Bombilla_0", "Bombilla_1"]:
		_check(not (world.find_child(bulb_name, true, false) as MeshInstance3D).visible, "ceiling bulb hidden during AN06: " + bulb_name)
	var antes: int = invalid_calls.size()
	ctrl.tick(6.05)
	_check(ctrl.active_anomalies().is_empty(), "AN06 finishes after 6 s")
	_check(not ctrl._sombras.visible, "silhouette gone after AN06")
	for id: String in lights:
		_check(_near(lights[id].light_energy, float(light_base[id])), "hallway light restored after AN06: " + id)
	for bulb_name: String in ["Bombilla_0", "Bombilla_1"]:
		_check((world.find_child(bulb_name, true, false) as MeshInstance3D).visible, "ceiling bulb visible after AN06: " + bulb_name)
	_check(invalid_calls.size() > antes, "AN06 invalidates shadows")

	# AN05: door leaf + solid splice in a chosen empty room; examination inside.
	reply = _load(_night_save(null, {"key": "AN05"}))
	_sync(reply)
	_place(0.0, 0.0)
	ctrl.tick(0.016)
	var active: Array = ctrl.active_anomalies()
	_check(active.size() == 1 and active[0].get("sala") == "principal", "AN05 assigns the first empty room without a timer")
	_check(not active.is_empty() and not active[0].has("resta"), "AN05 has no countdown")
	_check(ctrl._puerta.visible, "AN05 shows the door leaf")
	_check(_vec_near(ctrl._puerta.position, Vector3(-1.2, 0.0, -2.38)) and _near(ctrl._puerta.scale.z, 1.24), "door leaf at principal room, depth 1.24")
	_check(solids.size() == 55, "AN05 pushes the door collision")
	var door_solid: Array = solids[solids.size() - 1]
	_check(_near(float(door_solid[0]), -1.2) and _near(float(door_solid[1]), -2.38)
		and _near(float(door_solid[2]), 0.29) and _near(float(door_solid[3]), 0.86), "AN05 solid splices at the room door")
	var zona: Dictionary = ctrl.zone_info("AN05")
	_check(_vec_near(zona.center, Vector3(-1.2, 1.1, -2.38)) and zona.size.is_equal_approx(Vector3(0.21, 2.18, 1.24)), "AN05 zone relocated and scaled to the room")
	_check(zona.present and zona.label == "Abrir la puerta", "AN05 zone label")
	_check(not ctrl.zone_hit(Vector3(-1.2, 1.1, 0.0), Vector3(0, 0, -1), 2.14).is_empty(), "AN05 zone reachable from the corridor")
	notes.clear()
	sounds.clear()
	_place(-2.0, -2.5)
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().is_empty(), "AN05 examined by entering the room")
	_check(notes.has("No hay nadie dentro."), "AN05 notice text")
	_check(_sound_count("door") == 1, "AN05 plays the door effect id")
	_check(not ctrl._puerta.visible, "door leaf removed after examination")
	_check(solids.size() == 54, "door collision removed after AN05")

	# AN02: room emptiness blocks; steps pulse; entering the room examines.
	reply = _load(_night_save(null, {"key": "AN02"}))
	_sync(reply)
	_place(0.0, 3.0)
	occupant.position = Vector3(-2.0, 1.0, -2.5)
	occupant.visible = true
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().size() == 1 and not ctrl.active_anomalies()[0].has("sala") and not ctrl.active_anomalies()[0].has("resta"),
		"AN02 stays dormant while the bedroom is occupied")
	occupant.visible = false
	sounds.clear()
	ctrl.tick(0.016)
	active = ctrl.active_anomalies()
	_check(active.size() == 1 and active[0].get("sala") == "principal" and _near(float(active[0].get("resta", 0)), 18.0, 0.05),
		"AN02 starts an 18 s countdown in the main bedroom")
	_check(ctrl.zone_info("AN02").present, "AN02 zone present after initiation")
	_check(_sound_count("pasos") == 1, "AN02 footsteps pulse")
	var paso: Dictionary = _last_sound("pasos")
	_check(_near(float(paso.get("x", 0)), -2.9) and _near(float(paso.get("z", 0)), -3.3), "footsteps at source position")
	_place(-2.0, -2.5)
	notes.clear()
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().is_empty(), "AN02 examined by entering the bedroom")
	_check(notes.has("Se han callado. No hay nadie en tu habitación."), "AN02 notice text")

	# AN07: echo voice line + speech + room name notice; agotar when the room fills.
	reply = _load(_night_save(null, {"key": "AN07", "variante": "perdido"}))
	_sync(reply)
	_place(0.0, 2.0)
	speech.clear()
	notes.clear()
	sounds.clear()
	ctrl.tick(0.016)
	active = ctrl.active_anomalies()
	_check(active.size() == 1 and active[0].get("sala") == "principal" and _near(float(active[0].get("resta", 0)), 15.0, 0.05),
		"AN07 starts a 15 s countdown in the chosen room")
	_check(speech.size() == 1 and speech[0][0] == "juan" and speech[0][1] == "Mierda, tío, no sé dónde estoy", "AN07 speaks ecoJuan07.perdido")
	_check(notes.has("Desde tu dormitorio: «Mierda, tío, no sé dónde estoy»"), "AN07 notice names the room")
	var eco: Dictionary = _last_sound("eco")
	_check(_near(float(eco.get("x", 0)), -2.4) and _near(float(eco.get("z", 0)), -2.38), "echo positioned at x*2, z")
	occupant.position = Vector3(-2.0, 1.0, -2.5)
	occupant.visible = true
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().is_empty(), "AN07 exhausted when the room stops being empty")
	occupant.visible = false

	# tick() offers the Vigia visitor through the live partida.
	visits.clear()
	reply = _load(_night_save(null, null, {"tiempo": 10, "visitantes07": {"vigiaDesde": DAY, "vigiaHasta": DAY + 1}}))
	_sync(reply)
	_place(0.0, 2.0)
	ctrl.tick(0.016)
	_check(visits.has("vigia"), "tick offers the Vigia visitor when eligible")

func _test_tv_and_clock() -> void:
	# AP03: inverted TV via node rotation; clock frozen by AP04.
	var tv_screen := world.find_child("TVScreen", true, false) as MeshInstance3D
	var original_basis: Basis = tv_screen.transform.basis
	var original_override: Material = tv_screen.get_surface_override_material(0)
	var reply := _load(_day_save({"key": "AP03"}))
	_sync(reply)
	_check(ctrl._tv_applied_mode == "invertida", "AP03 sets the invertida TV mode")
	_check(_vec_near(tv_screen.transform.basis * Vector3(0, 1, 0), original_basis * Vector3(0, -1, 0), 0.001)
		and _vec_near(tv_screen.transform.basis * Vector3(1, 0, 0), original_basis * Vector3(-1, 0, 0), 0.001),
		"invertida rotates the screen quad 180 degrees about its normal")
	_check(tv_screen.get_surface_override_material(0) == original_override, "invertida leaves the parent screen material untouched")
	_check(ctrl.zone_info("AP03").label == "Examinar la televisión invertida", "AP03 label")
	_check(ctrl.zone_info("AN04").present == false, "AN04 zone absent by day")
	# AP04: hands do not advance while the clock anomaly is active.
	reply = _load(_day_save({"key": "AP04"}))
	_sync(reply)
	var hand0 := world.find_child("Reloj_0", true, false) as MeshInstance3D
	var hand1 := world.find_child("Reloj_1", true, false) as MeshInstance3D
	var fixed_pos := hand0.position
	var fixed_rot := hand0.rotation
	ctrl.tick(0.5)
	_check(hand0.position.is_equal_approx(fixed_pos) and hand0.rotation.is_equal_approx(fixed_rot), "AP04 freezes the clock hands")
	_check(ctrl._tv_applied_mode != "invertida", "leaving AP03 restores the TV")
	_check(tv_screen.transform.basis.is_equal_approx(original_basis), "TV basis restored after AP03")
	# Without AP04 the hands follow partida.tiempo.
	reply = _load(_base_save({"tiempo": 12}))
	_sync(reply)
	ctrl.tick(0.016)
	var expected0 := Vector3(-1.45, 1.92 + 0.08 * cos(12.0 * PI / 30.0), 1.719 + 0.08 * sin(12.0 * PI / 30.0))
	_check(_vec_near(hand0.position, expected0, 0.005), "clock hand follows source angle/position formula")
	_check(_near(hand0.rotation.x, 12.0 * PI / 30.0, 0.001), "clock hand tilt follows partida.tiempo")
	var expected1 := Vector3(-1.45, 1.92 + 0.061 * cos(12.0 * PI / 360.0 - PI / 2.0), 1.719 + 0.061 * sin(12.0 * PI / 360.0 - PI / 2.0))
	_check(_vec_near(hand1.position, expected1, 0.005), "hour hand follows source formula")
	_check(_near(hand1.rotation.x, 12.0 * PI / 360.0, 0.001), "hour hand tilt")

	# AN04: proximity trigger, tv noise, casa/estatica transitions, restore.
	reply = _load(_night_save(null, {"key": "AN04", "variante": "casa"}))
	_sync(reply)
	tv_modes.clear()
	sounds.clear()
	_place(-3.0, 1.0)
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().size() == 1 and _near(float(ctrl.active_anomalies()[0].get("resta", 0)), 7.0, 0.05),
		"AN04 proximity starts a 7 s countdown")
	_check(_sound_count("tv_noise") == 1, "AN04 triggers the static burst")
	_check(ctrl._tv_applied_mode == "estatica", "AN04 starts in estatica mode (resta 7)")
	_check(tv_modes.has("estatica"), "tv_mode_changed emitted for estatica")
	var estatica_mat := tv_screen.get_surface_override_material(0) as BaseMaterial3D
	_check(estatica_mat != null and estatica_mat.albedo_texture != null, "fallback TV texture applied without a hook")
	ctrl.tick(2.2)
	_check(ctrl._tv_applied_mode == "casa", "AN04 switches to casa while resta is between 2 and 5")
	_check(tv_modes.has("casa"), "tv_mode_changed emitted for casa")
	ctrl.tick(2.9)
	_check(ctrl._tv_applied_mode == "estatica", "AN04 returns to estatica when resta <= 2")
	ctrl.tick(2.2)
	_check(ctrl.active_anomalies().is_empty(), "AN04 ends when the countdown reaches 0")
	_check(tv_screen.get_surface_override_material(0) == original_override, "TV override restored when AN04 ends")
	_check(tv_screen.transform.basis.is_equal_approx(original_basis), "TV basis restored when AN04 ends")
	# Examining AN04 keeps it active until resta expires.
	reply = _load(_night_save(null, {"key": "AN04", "variante": "estatica"}))
	_sync(reply)
	_place(-3.0, 1.0)
	ctrl.tick(0.016)
	notes.clear()
	_place(-2.6, 1.0, 1.4)
	var tv_hit: Dictionary = ctrl.zone_hit(camera.global_position, (Vector3(-2.2, 0.98, 1.68) - camera.global_position).normalized(), 2.14)
	_check(tv_hit.get("key") == "AN04" and tv_hit.get("label") == "Examinar las interferencias", "AN04 zone reachable")
	_check(ctrl.examine("AN04"), "examine AN04")
	_check(notes.has("La señal no viene del canal de noticias."), "AN04 notice text")
	_check(ctrl.active_anomalies().size() == 1 and ctrl.active_anomalies()[0].get("examinada", false), "AN04 stays active after examination")

	# Optional TV hook: when it returns true it owns screen and rotation.
	var hook_modes: Array = []
	ctrl.tv_hook = func(mode: Variant) -> bool:
		hook_modes.append(mode)
		return true
	reply = _load(_day_save({"key": "AP03"}))
	_sync(reply)
	_check(hook_modes.has("invertida"), "tv_hook receives the requested anomaly mode")
	_check(tv_screen.transform.basis.is_equal_approx(original_basis), "tv_hook ownership skips the fallback rotation")
	reply = _load(_base_save())
	_sync(reply)
	_check(hook_modes.has(null), "tv_hook receives null when the anomaly ends")
	ctrl.tv_hook = Callable()
	_check(tv_screen.get_surface_override_material(0) == original_override, "TV restored after hook path")

func _test_mirror() -> void:
	# AP07: mirror reflection look state machine (mirada 1 -> 2 -> examine).
	var reply := _load(_day_save({"key": "AP07"}))
	_sync(reply)
	_check(ctrl._espectro.visible, "AP07 shows the reflection figure")
	_check(_vec_near(ctrl._espectro.position, Vector3(3.18, 1.76, -1.759)), "reflection at mirror coords")
	_check(ctrl._espectro.mesh is QuadMesh and (ctrl._espectro.mesh as QuadMesh).size.is_equal_approx(Vector2(0.5, 0.92)), "reflection plane 0.5x0.92")
	var mat := ctrl._espectro.material_override as StandardMaterial3D
	_check(_near(mat.albedo_color.a, 0.68, 0.001), "reflection opacity 0.68")
	_place(2.0, -0.5)
	_look_at(Vector3(3.04, 1.77, -1.766))
	var centro: Vector3 = ctrl._ndc(ctrl._mirror.global_position)
	_check(centro.z > -1.0 and centro.z < 1.0 and absf(centro.x) < 0.8 and absf(centro.y) < 0.85, "mirror projects inside source NDC window")
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies()[0].get("mirada", 0) == 1, "first look sets mirada 1")
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies()[0].get("mirada", 0) == 1, "sustained look keeps mirada 1")
	_look_at(Vector3(2.0, 1.64, 5.0))
	var away: Vector3 = ctrl._ndc(ctrl._mirror.global_position)
	_check(away.x > 8.0, "mirror behind the camera is out of the NDC window")
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies()[0].get("mirada", 0) == 2, "looking away sets mirada 2")
	notes.clear()
	_look_at(Vector3(3.04, 1.77, -1.766))
	ctrl.tick(0.016)
	_check(ctrl.active_anomalies().is_empty(), "second look examines AP07")
	_check(notes.has("Al volver a mirar, estás solo."), "AP07 notice text")
	_check(not ctrl._espectro.visible, "reflection disappears after examination")

func _test_plano_panel() -> void:
	panels.clear()
	var reply := _load(_day_save({"key": "AP03"}, {"visitantes07": {"planoRecibido": DAY}}))
	_sync(reply)
	_check(ctrl.key("KeyP") == true, "'P' opens the plano once received")
	_check(panels.size() == 1 and panels[0].get("channel") == "DOCUMENTOS  /  Cabaña" and panels[0].get("title") == "El plano"
		and panels[0].get("text") == "Mi casa no tiene dos plantas." and panels[0].get("image") == "res://assets/anomalies/plano.png",
		"plano panel text and image path match the source")
	_check(ctrl.key("KeyI") == false, "other keys are ignored")
	reply = _load(_day_save({"key": "AP03"}))
	_sync(reply)
	_check(ctrl.key("KeyP") == false, "'P' is inert before receiving the plan")
	reply = _load(_day_save({"key": "AP03"}, {"visitantes07": {"planoRecibido": DAY}, "persecucion": {"activa": true}}))
	_sync(reply)
	_check(ctrl.key("KeyP") == false, "'P' is blocked during a pursuit")

func _test_objetivo_foto() -> void:
	# AP03 target from the front of the TV.
	var reply := _load(_day_save({"key": "AP03"}))
	_sync(reply)
	_place(-3.2, 1.68, 1.3)
	_look_at(Vector3(-2.16, 0.98, 1.68))
	var target: Variant = ctrl.objetivo_foto()
	_check(target is Dictionary and target.get("tipo") == "anomalia" and target.get("id") == "AP03" and target.get("clara") == true,
		"objetivo_foto resolves AP03 on the inverted TV")
	if target is Dictionary and target.get("id") != "AP03":
		printerr("objetivo_foto AP03 got: ", target)
	# Examined but still present: photographable through the zone fallback.
	_check(ctrl.examine("AP03"), "examine AP03 for photo fallback")
	_check(not ctrl.zone_info("AP03").present, "examined AP03 zone removed")
	target = ctrl.objetivo_foto()
	_check(target is Dictionary and target.get("id") == "AP03", "examined AP03 still photographable while present")
	ctrl.tick(7.1)
	_check(ctrl.active_anomalies().is_empty(), "AP03 finished")
	_check(ctrl.objetivo_foto() == null, "no photo target after AP03 ends")

	# AP06 chair target.
	reply = _load(_day_save({"key": "AP06"}))
	_sync(reply)
	_place(4.46, 4.3, 1.3)
	_look_at(Vector3(4.46, 0.8, 5.5))
	target = ctrl.objetivo_foto()
	_check(target is Dictionary and target.get("id") == "AP06", "objetivo_foto resolves AP06 on the moved chair")
	if target is Dictionary and target.get("id") != "AP06":
		printerr("objetivo_foto AP06 got: ", target)

	# AP07 mirror target.
	reply = _load(_day_save({"key": "AP07"}))
	_sync(reply)
	_place(3.04, -0.4, 1.77)
	_look_at(Vector3(3.04, 1.77, -1.766))
	target = ctrl.objetivo_foto()
	_check(target is Dictionary and target.get("id") == "AP07", "objetivo_foto resolves AP07 on the mirror")
	if target is Dictionary and target.get("id") != "AP07":
		printerr("objetivo_foto AP07 got: ", target)

	# cuadroYorick: only at night when Astolfo is dead.
	reply = _load(_night_save(null, null, {"estados": {"astolfo": "muerto"}}))
	_sync(reply)
	_place(-5.24, -2.4, 1.31)
	_look_at(Vector3(-5.24, 1.31, -1.752))
	target = ctrl.objetivo_foto()
	_check(target is Dictionary and target.get("tipo") == "cuadro" and target.get("id") == "cuadroYorick" and target.get("clara") == true,
		"objetivo_foto resolves cuadroYorick at night with dead Astolfo")
	if not (target is Dictionary and target.get("id") == "cuadroYorick"):
		printerr("objetivo_foto yorick got: ", target)
	reply = _load(_night_save(null, null, {"estados": {"astolfo": "alojado"}}))
	_sync(reply)
	_place(-5.24, -2.4, 1.31)
	_look_at(Vector3(-5.24, 1.31, -1.752))
	_check(ctrl.objetivo_foto() == null, "cuadroYorick is not a target while Astolfo is alive")
	reply = _load(_day_save(null, {"estados": {"astolfo": "muerto"}}))
	_sync(reply)
	_place(-5.24, -2.4, 1.31)
	_look_at(Vector3(-5.24, 1.31, -1.752))
	_check(ctrl.objetivo_foto() == null, "cuadroYorick is not a target by day")

func _finish() -> void:
	if session != null:
		session.close()
	if failures.is_empty():
		print("LA_CASA_ANOMALIES_OK")
		quit(0)
	else:
		for failure: String in failures:
			printerr("FAIL: ", failure)
		print("LA_CASA_ANOMALIES_FAILED: %d checks" % failures.size())
		quit(1)
