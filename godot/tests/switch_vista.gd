extends SceneTree
## Native SwitchVista controller (La Casa 0.8 "La silla de Pablo") driven through the real
## Node worker (Session; v08 ops live in bridge/engine.mjs) with crafted saves.

const Session := preload("res://bridge/session.gd")
const SwitchVista := preload("res://scripts/switch_vista.gd")

const S := "switchboy"
const P := "pablo"
const G := "gabri"
const CHANNEL := "En casa / La silla de Pablo"
const WOOD := Color("885337")
const DARK := Color("492e26")

class FakeRenovation:
	extends RefCounted
	var offset_value := Vector3.ZERO
	func offset(group: String) -> Vector3:
		return offset_value if group == "silla" else Vector3.ZERO

var failures: Array[String] = []
var checks := 0
var events: Array = []
var ops: Array = []
var session: RefCounted
var apply: Callable
var camera: Camera3D
var residents: Node3D
var world: Node3D
var chair: Node3D
var pieces_orig: Array = []
var solids: Array = []
var baseline: Dictionary = {}
var baseline_solids: Array = []
var vista: Node3D
var sprite_s: MeshInstance3D
var sprite_p: MeshInstance3D
var sprite_mat: StandardMaterial3D
var sprite_tex: ImageTexture

var player := Vector2.ZERO
var rng_values: Array = []
var rng_index := 0
var reduced := false
var talk_is_open := false
var pending_scene: Dictionary = {}
var pending_done: Callable = Callable()
var redraws := 0
var reloj_test := 0.0

func _initialize() -> void:
	_run.call_deferred()

func check(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures.append(label)
		printerr("SWITCH_VISTA_FAILURE: ", label)

func _finish() -> void:
	if failures.is_empty():
		print("LA_CASA_SWITCH_VISTA_OK: %d checks (silla, restos, solidos, escenas, camara, paseo, estelas, cafe)" % checks)
	else:
		printerr("SWITCH_VISTA_FAILURES: %d/%d" % [failures.size(), checks])
		for label: String in failures:
			printerr("  - ", label)
	quit(0 if failures.is_empty() else 1)

func _seed(extra: Dictionary) -> Dictionary:
	var s := {
		"dia": 2, "noche": false,
		"casa": [S, P, G],
		"estados": {S: "alojado", P: "alojado", G: "alojado"},
		"llegada": {S: 1, P: 1, G: 0},
		"naturaleza": {S: "humano", P: "humano", G: "humano"},
		"capuchinos": [0, 1],
		"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSilla", "secuencia": 3},
		"silla08": {"estado": "intacta", "rotura": 0, "intento": 0, "fracaso": 0},
	}
	for key: String in extra:
		s[key] = extra[key]
	# Pin the daily morning roll (amanecer/dia062 use Math.random for seis events).
	var day: int = int(s.get("dia", 2))
	if not s.has("seis"):
		s["seis"] = {"entregados": [], "pedidos": 0, "agenda": [], "eventos": [], "cubiertos": [],
			"hechos": {"trabajo": true, "cobertura": true, "aura": true, "sofa": true, "intercambio": true,
				"serio": true, "funeral": true, "reforma": true, "mueble": true, "academia": true,
				"silencio": true, "viaje": true, "obra": true},
			"dia": day, "sofa": null, "agendaDia": day, "tv": null, "ritual": null,
			"intercambio": null, "trabajo": null, "obra": null, "despido": null, "serio": null,
			"mueble": null, "academia": null, "silencio": null}
	return s

func _load(seed: Dictionary) -> Dictionary:
	var pinned: Dictionary = seed.duplicate(true)
	if not pinned.has("anomalias07"):
		var day: int = int(pinned.get("dia", 1))
		pinned["anomalias07"] = {"dia": day, "noche": day}
	var reply: Dictionary = session.apply("load", {"state": pinned})
	if reply.get("ok", true) != true:
		return {}
	var got: Variant = reply.get("state")
	return got if got is Dictionary else {}

func _reset_solids() -> void:
	solids.clear()
	for raw: Variant in baseline_solids:
		solids.append([float(raw[0]), float(raw[1]), float(raw[2]), float(raw[3])])

func _reset_chair() -> void:
	for child in chair.get_children():
		chair.remove_child(child)
	chair.position = Vector3.ZERO
	chair.rotation = Vector3.ZERO
	for piece: Node in pieces_orig:
		chair.add_child(piece)

func _reset_sprites() -> void:
	if sprite_s.get_parent() == null:
		residents.add_child(sprite_s)
	sprite_s.position = Vector3(2.93, 0.035, 5.39)
	sprite_s.rotation = Vector3(0.0, 1.58, 0.0)
	sprite_s.scale = Vector3(1.4, 2.24, 1.0)
	sprite_s.set_meta("head", Vector3(0.0, 0.32, 0.0))
	for child in residents.get_children():
		if child != sprite_s and child != sprite_p:
			residents.remove_child(child)
	if sprite_p.get_parent() == null:
		residents.add_child(sprite_p)
	sprite_p.position = Vector3(1.40, 0.02, 3.00)
	sprite_p.rotation = Vector3.ZERO
	sprite_p.scale = Vector3(0.75, 1.4, 1.0)
	if sprite_p.has_meta("head"):
		sprite_p.remove_meta("head")
	sprite_mat.albedo_texture = sprite_tex
	sprite_mat.albedo_color = Color(1.0, 1.0, 1.0, 1.0)
	sprite_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR

func _new_vista(state: Dictionary, extra_lookups: Dictionary = {}) -> void:
	if vista != null and is_instance_valid(vista):
		if vista.get_parent() != null:
			vista.get_parent().remove_child(vista)
		vista.free()
	vista = SwitchVista.new()
	vista.name = "SwitchVista"
	world.add_child(vista)
	vista.door_sync = func() -> void: events.append(["door_sync", ""])
	vista.request_scene = func(channel: String, lines: Array, done: Callable) -> void:
		events.append(["scene", channel, lines.duplicate(true)])
		pending_scene = {"channel": channel, "lines": lines.duplicate(true)}
		pending_done = done
		talk_is_open = true
	vista.re_place = func() -> void: events.append(["place", ""])
	vista.talk_open = func() -> bool: return talk_is_open
	vista.close_talk = func() -> void:
		talk_is_open = false
		events.append(["close_talk", ""])
	vista.player_pos = func() -> Vector2: return player
	vista.rng = func() -> float:
		if rng_index >= rng_values.size():
			return 0.5
		var value: float = float(rng_values[rng_index])
		rng_index += 1
		return value
	vista.reduced_motion = func() -> bool: return reduced
	vista.clear_keys = func() -> void: events.append(["keys", ""])
	vista.redraw_cb = func() -> void: redraws += 1
	vista.fx.connect(func(name: String) -> void: events.append(["fx", name]))
	vista.save_requested.connect(func() -> void: events.append(["save", ""]))
	vista.invalidated.connect(func() -> void: events.append(["invalidated", ""]))
	var lookups := {"chair_node": chair, "baseline": baseline, "state": state}
	for key: String in extra_lookups:
		lookups[key] = extra_lookups[key]
	vista.bind(apply, camera, residents, solids, lookups)

func _scenario(extra: Dictionary, lookups: Dictionary = {}) -> void:
	if vista != null and is_instance_valid(vista) and vista.bloquea():
		vista.terminar()
	events.clear()
	ops.clear()
	player = Vector2.ZERO
	rng_values = []
	rng_index = 0
	reduced = false
	talk_is_open = false
	pending_scene = {}
	pending_done = Callable()
	redraws = 0
	reloj_test = 0.0
	_reset_solids()
	_reset_chair()
	_reset_sprites()
	camera.position = Vector3(0.0, 1.64, 2.0)
	camera.rotation = Vector3(0.0, PI, 0.0)
	var loaded := _load(_seed(extra))
	check(not loaded.is_empty(), "crafted save loads through the real worker")
	events.clear()
	ops.clear()
	_new_vista(loaded, lookups)

func _tick(dt: float, options: Dictionary = {}) -> bool:
	reloj_test += dt
	return vista.tick(dt, options)

func _close_scene() -> void:
	talk_is_open = false
	var done := pending_done
	pending_done = Callable()
	pending_scene = {}
	if done.is_valid():
		done.call()

func _count(kind: String, value: String = "") -> int:
	var total := 0
	for item: Array in events:
		if item[0] == kind and (value.is_empty() or str(item[1]) == value):
			total += 1
	return total

func _fx_names() -> Array:
	var names: Array = []
	for item: Array in events:
		if item[0] == "fx":
			names.append(item[1])
	return names

func _scene_requests() -> Array:
	var found: Array = []
	for item: Array in events:
		if item[0] == "scene":
			var lines: Array = item[2]
			var speakers: Array = []
			var texts: Array = []
			for line: Dictionary in lines:
				speakers.append(line.get("id"))
				texts.append(line.get("text"))
			found.append({"channel": item[1], "count": lines.size(), "speakers": speakers,
				"texts": texts, "lines": lines})
	return found

func _op_args(op: String) -> Array:
	var found: Array = []
	for item: Array in ops:
		if item[0] == op:
			found.append(item[1])
	return found

func _op_results(op: String) -> Array:
	var found: Array = []
	for item: Array in ops:
		if item[0] == op:
			found.append(item[2])
	return found

func _has_op(op: String) -> bool:
	return not _op_args(op).is_empty()

func _postura(id: String) -> Variant:
	return vista.apply("postura", {"id": id}).get("result")

func _same_box(a: Variant, b: Variant, eps: float = 1e-4) -> bool:
	if not a is Array or not b is Array or a.size() < 4 or b.size() < 4:
		return false
	for i in 4:
		if absf(float(a[i]) - float(b[i])) > eps:
			return false
	return true

func _solids_identity(box: Variant) -> int:
	for i in solids.size():
		if is_same(solids[i], box):
			return i
	return -1

func _solids_equal(box: Array) -> int:
	for i in solids.size():
		if _same_box(solids[i], box):
			return i
	return -1

func _near3(a: Vector3, b: Vector3, eps: float = 1e-4) -> bool:
	return a.distance_to(b) <= eps

func _near_color(a: Color, b: Color, eps: float = 2e-3) -> bool:
	return absf(a.r - b.r) <= eps and absf(a.g - b.g) <= eps and absf(a.b - b.b) <= eps and absf(a.a - b.a) <= eps

func _angle_to(target: Vector3) -> float:
	var from := camera.global_position
	if from.distance_squared_to(target) < 1e-10:
		return 0.0
	var basis := Transform3D(Basis.IDENTITY, from).looking_at(target, Vector3.UP).basis
	return camera.global_basis.get_rotation_quaternion().angle_to(basis.get_rotation_quaternion())

func _look_at_quat(target: Vector3) -> Quaternion:
	var basis := Transform3D(Basis.IDENTITY, camera.global_position).looking_at(target, Vector3.UP).basis
	return basis.get_rotation_quaternion()

func _restos_children() -> Array:
	var restos: Node3D = vista.restos_group()
	return restos.get_children() if restos != null else []

# ---------------------------------------------------------------------------------------------
func _test_switch_sequence() -> void:
	_scenario({})
	# PuedeRomperSilla08 preconditions hold for this crafted save.
	check(_op_results("puede_romper_silla").size() == 0, "bind does not call puede_romper_silla")
	check(vista.state.silla08.estado == "intacta", "chair starts intacta")
	check(_count("door_sync") == 1, "first sync calls door_sync once")
	check(_count("invalidated") >= 1, "first sync invalidates")
	check(_count("scene") == 0, "no scene requested on bind")
	check(not vista.bloquea(), "not blocking outside the cinematic")
	check(solids.size() == 54, "baseline has 54 solids")
	check(_same_box(solids[33], [2.53, 5.392, 0.485, 0.48]), "chair box starts at index 33")
	var chair_vol_before: Array = solids[33]
	check(vista.chair_solids().size() == 1, "chair_solids reads the chair volume")
	check(chair.get_child_count() == 4, "chair keeps its 4 pieces while intact")
	check(vista.restos_group().get_parent() == null, "debris group starts detached")
	check(_restos_children().size() == 8, "debris group has the 8 source boxes")
	# interactuar gating: only switchboy may break the chair.
	check(not vista.interactuar(P), "interactuar(pablo) is refused")
	check(not vista.bloquea(), "refused interactuar does not block")
	var inicio_q := camera.quaternion
	check(vista.interactuar(S), "interactuar(switchboy) starts the cinematic")
	check(vista.bloquea(), "bloquea() true during the cinematic")
	check(_count("keys") == 1, "arrancar clears player keys")
	check(not vista.interactuar(S), "interactuar is refused while the cinematic is active")
	var scenes := _scene_requests()
	check(scenes.size() == 1, "sentado scene requested")
	if scenes.size() == 1:
		check(scenes[0].channel == CHANNEL, "scene channel is 'En casa / La silla de Pablo'")
		check(scenes[0].count == 2, "sentado has 2 lines")
		check(scenes[0].speakers == [S, S], "sentado speakers switchboy x2")
		check(scenes[0].texts == ["Tío, creo que esta es la mejor posición de toda la casa.", "¿Por qué nunca me había sentado aquí?"], "sentado texts match guionSilla08")
		check(scenes[0].lines[0].get("literal") == true, "lines carry literal:true")
	# Camera framing: switchboy sits on the floor (y < 0.2) -> focus root + 0.19.
	var target_floor := sprite_s.global_position + Vector3(0.0, 0.19, 0.0)
	var before := _angle_to(target_floor)
	check(before > 0.2, "camera starts off-target (%.3f rad)" % before)
	check(talk_is_open, "scene host opened the dialogue")
	var ret := _tick(0.1)
	check(ret == true, "tick returns true while cinematic active")
	var after := _angle_to(target_floor)
	check(absf(after - before * 0.3) < 0.03, "encuadrar slerps min(1,dt*7)=0.7 toward the head target (%.3f -> %.3f of %.3f)" % [before, after, before])
	check(redraws > 0, "encuadrar requests redraw")
	# cruje
	_close_scene()
	_tick(0.016)
	check(_fx_names() == ["arrastre"], "cruje emits fx('arrastre')")
	scenes = _scene_requests()
	check(scenes.size() == 2 and scenes[1].count == 1 and scenes[1].texts == ["Espera."], "cruje scene has 1 line")
	# suelo: romper_silla succeeds, fijar, sync swaps solids, save, scene.
	_close_scene()
	_tick(0.016)
	check(_op_results("romper_silla") == [true], "romper_silla returned true")
	check(vista.state.silla08.estado == "rota" and int(vista.state.silla08.rotura) == 2, "silla08 is rota today")
	check(_postura(S) == "cafeCaida", "fijar set switchboy pose cafeCaida")
	check(_postura(P) == "pabloRestos08", "fijar set pablo pose pabloRestos08")
	var planos_calls := _op_args("silla_planos")
	check(planos_calls.size() == 1 and planos_calls[0].get("planos") == {S: "cafeCaida", P: "pabloRestos08"}, "silla_planos op received the source planos")
	check(_fx_names() == ["arrastre", "door"], "suelo emits fx('door') after arrastre")
	# Collision swap: chair box removed, debris appended in place.
	var debris: Array = vista.debris_volume()
	check(solids.size() == 54, "solids keeps length after the swap")
	check(_solids_equal([2.53, 5.392, 0.485, 0.48]) < 0, "chair box removed from solids")
	check(_solids_identity(debris) >= 0, "debris volume instance pushed into solids")
	check(_same_box(debris, [2.53, 5.392, 0.33, 0.31]), "debris volume is [pivote.x, pivote.y, .33, .31]")
	check(vista.chair_solids().is_empty(), "chair_solids empty while rota")
	check(chair.get_child_count() == 1 and chair.get_child(0) == vista.restos_group(), "restosSilla08 replaces the chair pieces")
	check(sprite_s.get_parent() == residents, "switchboy sprite still placed during suelo")
	var restos := _restos_children()
	check(restos.size() == 8, "restosSilla08 has 8 boxes")
	var piece0 := restos[0] as MeshInstance3D
	var piece1 := restos[1] as MeshInstance3D
	if piece0 != null and piece1 != null:
		check(_near3(piece0.position, Vector3(2.53 - 0.09, 0.095, 5.392 - 0.09)), "restos box 0 uses chair.pivote + source offset")
		check(piece0.mesh is BoxMesh and (piece0.mesh as BoxMesh).size.is_equal_approx(Vector3(0.28, 0.064, 0.43)), "restos box 0 source size")
		check(piece0.rotation_order == EULER_ORDER_XYZ and _near3(piece0.rotation, Vector3(0.0, 0.24, 0.28)), "restos box 0 source rotation")
		check((piece0.material_override as StandardMaterial3D).albedo_color.is_equal_approx(WOOD), "wide debris piece uses 0x885337")
		check((piece1.material_override as StandardMaterial3D).albedo_color.is_equal_approx(DARK), "narrow debris piece uses 0x492e26")
		check(piece1.mesh is BoxMesh and (piece1.mesh as BoxMesh).size.is_equal_approx(Vector3(0.20, 0.067, 0.41)), "restos box 1 source size")
	else:
		check(false, "debris boxes are MeshInstance3D")
	check(_count("place") >= 1, "fijar re-places residents")
	check(_count("save") == 1, "suelo requests a save")
	scenes = _scene_requests()
	check(scenes.size() == 3 and scenes[2].count == 2 and scenes[2].texts == ["Oh, mierda.", "Perdón, Pablo."], "suelo scene has 2 lines")
	# Native guard: a renovation rebuild puts the 54 base boxes back (chair included).
	_reset_solids()
	check(_same_box(solids[33], [2.53, 5.392, 0.485, 0.48]) and solids.size() == 54, "simulated renovation rebuild restored the base solids")
	_tick(0.016)
	check(_solids_equal([2.53, 5.392, 0.485, 0.48]) < 0, "sync re-removes the rebuilt chair box")
	check(_solids_identity(debris) >= 0 and solids.size() == 54, "sync re-adds the debris volume after a renovation rebuild")
	# silencio: pablo enters, camera targets pablo (floor pose, y < 0.2 -> +0.19), 0.66s wait.
	_close_scene()
	_tick(0.016)
	check(_postura(P) == "pabloEntra08", "silencio set pablo pose pabloEntra08")
	check(_count("scene") == 3, "silencio has no dialogue scene")
	var target_pablo := sprite_p.global_position + Vector3(0.0, 0.19, 0.0)
	var before_p := _angle_to(target_pablo)
	_tick(0.05)
	var after_p := _angle_to(target_pablo)
	check(absf(after_p - before_p * 0.65) < 0.03, "encuadrar switches to pablo after silencio (%.3f -> %.3f of %.3f)" % [before_p, after_p, before_p])
	for i in 12:
		_tick(0.05)
	check(_count("scene") == 4, "pablo scene requested after the 0.66s wait")
	scenes = _scene_requests()
	if scenes.size() == 4:
		check(scenes[3].count == 1 and scenes[3].speakers == [P] and scenes[3].texts == ["Me cago en tu puta madre, Switchboy."], "pablo scene has 1 line")
	else:
		check(false, "expected 4 scene requests, got %d" % scenes.size())
	check(_angle_to(target_pablo) < 0.02, "camera converges onto pablo while waiting")
	# pablo -> pausa (1s wait, camera looks back at switchboy)
	_close_scene()
	_tick(0.016)
	check(_count("scene") == 4, "pausa has no scene")
	var target_switch := sprite_s.global_position + Vector3(0.0, 0.19, 0.0)
	var before_s := _angle_to(target_switch)
	_tick(0.05)
	var after_s := _angle_to(target_switch)
	check(absf(after_s - before_s * 0.65) < 0.03, "pausa reframes switchboy (%.3f -> %.3f of %.3f)" % [before_s, after_s, before_s])
	_tick(0.25)
	_tick(0.25)
	_tick(0.25)
	_tick(0.25)
	check(_fx_names() == ["arrastre", "door", "arrastre"], "distorsion emits fx('arrastre')")
	check(_count("scene") == 4, "distorsion has no scene")
	# distorsion: 0.46s warp with 5 estelas, root scale/alpha fade.
	var escala_original := sprite_s.scale
	var root_pos_before := sprite_s.position
	var dt_d := 0.2
	_tick(dt_d)
	var progreso := minf(1.0, dt_d / 0.46)
	check(sprite_s.scale.is_equal_approx(escala_original * Vector3(1.0 + progreso * 0.78, 1.0 - progreso * 0.86, 1.0)), "distorsion warps root scale by progreso")
	check(_near_color(sprite_mat.albedo_color, Color(1.0, 1.0, 1.0, 1.0 - progreso)), "distorsion fades root material opacity")
	check(sprite_mat.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA, "root material switches to alpha transparency while fading")
	check(sprite_s.position.is_equal_approx(root_pos_before), "cinematic does not wobble the root position")
	var estelas: Array = vista.estela_nodes()
	check(estelas.size() == 5, "distorsion creates 5 estela08 quads")
	for i in estelas.size():
		var e := estelas[i] as MeshInstance3D
		var mat := e.material_override as StandardMaterial3D
		var exp_color: Color = [Color("e7d3b1"), Color("aabaee")][i % 2]
		exp_color.a = 0.31 * (1.0 - progreso) * (1.0 - 0.12 * i)
		check(str(e.name).begins_with("estela"), "estela named estela08 (Godot uniquifies siblings)")
		check(e.mesh == sprite_s.mesh, "estela copies switchboy geometry")
		check(mat != null and mat.albedo_texture == sprite_tex, "estela copies switchboy texture")
		check(mat != null and mat.shading_mode == BaseMaterial3D.SHADING_MODE_UNSHADED and mat.cull_mode == BaseMaterial3D.CULL_DISABLED and mat.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA and mat.depth_draw_mode == BaseMaterial3D.DEPTH_DRAW_DISABLED, "estela material is unshaded two-sided alpha without depth write")
		check(_near_color(mat.albedo_color, exp_color), "estela %d tint/opacity" % i)
		var exp_x := sprite_s.position.x + sin(reloj_test * 23.0 + i * 2.7) * (0.055 + i * 0.037 + progreso * 0.45)
		var exp_z := sprite_s.position.z + cos(reloj_test * 18.0 + i * 2.7) * (0.035 + i * 0.011 + progreso * 0.2)
		check(absf(e.position.x - exp_x) < 1e-4 and absf(e.position.z - exp_z) < 1e-4, "estela %d sin wobble position" % i)
		check(absf(e.position.y - sprite_s.position.y) < 1e-4, "estela %d keeps root height" % i)
		var exp_scale := escala_original * Vector3(1.0 + progreso * i * 0.28, maxf(0.13, 1.0 - progreso * 0.73), 1.0)
		check(e.scale.is_equal_approx(exp_scale), "estela %d warp scale" % i)
		var exp_q := sprite_s.quaternion * Quaternion(Vector3(0.0, 0.0, 1.0), progreso * sin(reloj_test * 29.0 + i) * 0.15)
		check(quat_angle(e.quaternion, exp_q) < 1e-4, "estela %d warp tilt" % i)
	# restos: estelas cleaned, root restored, switchboy sprite removed, espera 0.52
	_tick(0.3)
	check(vista.estela_nodes().is_empty(), "restos cleans the estelas")
	check(sprite_s.scale.is_equal_approx(escala_original), "restos restores root scale")
	check(_near_color(sprite_mat.albedo_color, Color(1.0, 1.0, 1.0, 1.0)) and sprite_mat.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR, "restos restores root opacity and transparency")
	check(sprite_s.get_parent() == null, "restos removes the switchboy root")
	check(_postura(P) == "pabloRestos08", "restos keeps pabloRestos08")
	check(_count("scene") == 4, "restos has no scene")
	_tick(0.3)
	check(vista.bloquea(), "still blocking before 0.52s")
	_tick(0.3)
	# fin -> terminar
	check(not vista.bloquea(), "terminar clears the scene")
	check(vista.state.silla08.estado == "rota", "chair stays rota after the cinematic")
	check(vista.state.cafe08.pos == "cafeSalon", "terminar moves cafe08.pos from cafeSilla to cafeSalon")
	check(_postura(S) == "cafeSalon", "worker postura follows the new cafe pos")
	check(_postura(P) == "pabloRestos08", "pablo stays in pabloRestos08 after planos are deleted")
	var last_planos: Array = _op_args("silla_planos")
	check(last_planos.size() >= 2 and last_planos[last_planos.size() - 1].get("planos") == null, "terminar clears silla_planos")
	check(camera.quaternion.is_equal_approx(inicio_q), "terminar restores the camera quaternion")
	check(_count("save") == 2, "terminar requests a save")
	scenes = _scene_requests()
	check(scenes.size() == 4, "switch sequence requests exactly 4 scenes")
	var counts: Array = []
	for item: Dictionary in scenes:
		counts.append(item.count)
	check(counts == [2, 1, 2, 1], "scene line counts sentado/cruje/suelo/pablo = 2/1/2/1")
	for item: Dictionary in scenes:
		check(item.channel == CHANNEL, "every scene uses the source channel")
	check(_fx_names() == ["arrastre", "door", "arrastre"], "fx order arrastre/door/arrastre")
	check(_solids_identity(debris) >= 0 and chair.get_child_count() == 1, "solids and restos stay swapped while the chair is rota")
	ret = _tick(0.016)
	check(ret == false and not vista.bloquea(), "tick returns false after terminar")
	check(_solids_identity(debris) >= 0, "broken solids persist after terminar")
	# Restore: an intact save brings the chair volume and pieces back.
	var intact := _load(_seed({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}}))
	vista.set_state(intact)
	vista.sync()
	check(solids.size() == 54 and is_same(solids[33], chair_vol_before), "sync restores the chair volume instance at its original slot")
	check(_same_box(solids[53], baseline_solids[53]), "restored solids keep the trailing baseline boxes in order")
	check(_solids_identity(debris) < 0, "sync removes the debris volume")
	check(chair.get_child_count() == 4 and vista.restos_group().get_parent() == null, "sync restores the 4 chair pieces and detaches restos")
	check(vista.chair_solids().size() == 1, "chair_solids reads the restored volume")

func quat_angle(a: Quaternion, b: Quaternion) -> float:
	return a.angle_to(b)

# ---------------------------------------------------------------------------------------------
func _pablo_save() -> Dictionary:
	return {
		"dia": 10,
		"llegada": {S: 1, P: 1, G: 7},
		"cafe08": {"financiada": true, "diaToma": 10, "diaMax": 10, "tomas": 3, "pos": "cafeSalon", "secuencia": 3},
		"silla08": {"estado": "apanada", "rotura": 8, "intento": 9, "fracaso": 0},
	}

func _test_pablo_sequence() -> void:
	_scenario(_pablo_save())
	check(vista.apply("puede_caer_pablo", {}).get("result") == true, "puede_caer_pablo true for the repaired chair")
	check(_postura(S) == "cafeSalon", "switchboy at cafeSalon")
	player = Vector2(2.2, 4.7)
	sprite_p.position = Vector3(2.53, 0.485, 5.31)
	sprite_p.set_meta("head", Vector3(0.0, 0.31, 0.0))
	# cinematica option disabled: no cinematic, no blocking.
	var ret := _tick(0.016, {"reposicion": false, "cinematica": false})
	check(ret == false and not vista.bloquea(), "cinematica=false does not start the sequence")
	check(_count("scene") == 0, "no scene when cinematica is disabled")
	var inicio_q := camera.quaternion
	# cinematica enabled: player within 2.65 of the chair pivot starts the gabri sequence.
	ret = _tick(0.016, {"reposicion": false})
	check(ret == true and vista.bloquea(), "proximity starts the gabri cinematic")
	check(_op_args("puede_caer_pablo").size() >= 2, "tick probes puede_caer_pablo")
	var planos_calls := _op_args("silla_planos")
	check(planos_calls.size() == 1 and planos_calls[0].get("planos") == {P: "pabloSilla08"}, "seSienta fija pabloSilla08")
	check(_postura(P) == "pabloSilla08", "worker postura for pablo is pabloSilla08")
	var scenes := _scene_requests()
	check(scenes.size() == 1 and scenes[0].count == 1 and scenes[0].speakers == [P] and scenes[0].texts == ["Bueno, por fin puedo volver a sentarme."], "seSienta scene 1 line")
	check(_count("place") >= 1 and _count("invalidated") >= 1, "fijar re-places and invalidates")
	# Camera framing with head meta: root y 0.485 >= 0.2 -> root.global_transform * head.
	var head_target := sprite_p.global_transform * Vector3(0.0, 0.31, 0.0)
	var before := _angle_to(head_target)
	check(before > 0.2, "camera off-target against pablo head (%.3f)" % before)
	_tick(0.05, {"reposicion": false})
	var after := _angle_to(head_target)
	check(absf(after - before * 0.65) < 0.03, "pablo head framing slerps min(1,dt*7) (%.3f -> %.3f of %.3f)" % [before, after, before])
	# Without head: fallback root + 0.35, converges over repeated ticks.
	sprite_p.remove_meta("head")
	var fallback := sprite_p.global_position + Vector3(0.0, 0.35, 0.0)
	for i in 20:
		_tick(0.05, {"reposicion": false})
	check(_angle_to(fallback) < 0.01, "camera converges to root + 0.35 fallback")
	# rotura: caer_pablo_silla succeeds, fijar pabloSuelo08, sync swaps solids, save, 0.63s wait.
	_close_scene()
	_tick(0.016, {"reposicion": false})
	check(_op_results("caer_pablo_silla") == [true], "caer_pablo_silla returned true")
	check(vista.state.silla08.estado == "rota" and int(vista.state.silla08.fracaso) == 10 and int(vista.state.silla08.rotura) == 8, "caer_pablo_silla records fracaso=today")
	check(_postura(P) == "pabloSuelo08", "fijar set pabloSuelo08")
	check(_fx_names() == ["door"], "rotura emits fx('door')")
	check(_count("save") == 1, "rotura requests a save")
	check(_count("scene") == 1, "rotura has no dialogue scene")
	var debris: Array = vista.debris_volume()
	check(_solids_equal([2.53, 5.392, 0.485, 0.48]) < 0 and _solids_identity(debris) >= 0 and solids.size() == 54, "rotura swaps the chair box for the debris volume")
	check(chair.get_child_count() == 1 and chair.get_child(0) == vista.restos_group(), "rotura shows restosSilla08")
	# floor pose framing: root y 0.04 < 0.2 -> root + 0.19
	sprite_p.position = Vector3(2.96, 0.04, 5.38)
	var floor_target := sprite_p.global_position + Vector3(0.0, 0.19, 0.0)
	var before_f := _angle_to(floor_target)
	_tick(0.05, {"reposicion": false})
	var after_f := _angle_to(floor_target)
	check(absf(after_f - before_f * 0.65) < 0.03, "pablo fall pose reframes root + 0.19 (y < 0.2) (%.3f -> %.3f of %.3f)" % [before_f, after_f, before_f])
	_tick(0.25, {"reposicion": false})
	_tick(0.25, {"reposicion": false})
	_tick(0.2, {"reposicion": false})
	check(_count("scene") == 2, "fracaso scene requested after the 0.63s wait")
	scenes = _scene_requests()
	if scenes.size() == 2:
		var s2: Dictionary = scenes[1]
		check(s2.count == 6, "fracaso has 6 lines")
		check(s2.speakers == [P, G, P, G, P, G], "fracaso speakers alternate pablo/gabri")
		check(s2.texts == ["ME CAGO EN TU PUTA MADRE, GABRIEL.", "¿Qué?", "¿QUÉ COÑO HAS HECHO?", "Una silla.", "¡ESTO NO ES UNA SILLA!", "Bueno, técnicamente ahora tampoco era una silla."], "fracaso texts match guionSilla08")
	else:
		check(false, "expected 2 scene requests, got %d" % scenes.size())
	_close_scene()
	_tick(0.016, {"reposicion": false})
	check(not vista.bloquea(), "terminar clears the pablo sequence")
	check(camera.quaternion.is_equal_approx(inicio_q), "terminar restores the camera quaternion in the pablo sequence")
	check(vista.state.cafe08.pos == "cafeSalon", "pablo sequence does not touch cafe08.pos")
	check(_postura(P) == "pabloRestos08", "without planos pablo falls back to pabloRestos08")
	check(_count("save") == 2, "terminar saves in the pablo sequence")
	check(_solids_identity(debris) >= 0, "chair stays broken (rota) after the pablo sequence")

# ---------------------------------------------------------------------------------------------
func _test_failures() -> void:
	# romper_silla fails mid-sequence -> terminar without debris.
	_scenario({})
	var inicio_q := camera.quaternion
	check(vista.interactuar(S), "switch sequence starts")
	_close_scene()
	# Move the cup pos away from cafeSilla so puedeRomperSilla08 rejects the break.
	var moved: Dictionary = vista.apply("mover_cafe", {"rng": [0.0]})
	check(moved.get("result") == true and vista.state.cafe08.pos == "cafeEntrada", "mover_cafe moved switchboy to cafeEntrada")
	_tick(0.016)
	check(_count("scene") == 2 and _scene_requests()[1].count == 1, "cruje scene requested")
	_close_scene()
	var ret := _tick(0.016)
	check(_op_results("romper_silla") == [false], "romper_silla failed the rule")
	check(ret == true and not vista.bloquea(), "failed romper_silla terminates the cinematic")
	check(vista.state.silla08.estado == "intacta", "chair stays intacta")
	check(not _fx_names().has("door"), "failed break emits no door fx")
	check(_solids_equal([2.53, 5.392, 0.485, 0.48]) == 33 and _solids_identity(vista.debris_volume()) < 0, "solids untouched after failed break")
	check(chair.get_child_count() == 4 and vista.restos_group().get_parent() == null, "chair pieces untouched after failed break")
	check(_count("scene") == 2, "no further scenes after the failed break")
	check(_count("save") == 1, "terminar still requests a save")
	check(camera.quaternion.is_equal_approx(inicio_q), "camera restored after failed break")
	# caer_pablo_silla fails mid-sequence -> terminar.
	_scenario(_pablo_save())
	player = Vector2(2.2, 4.7)
	_tick(0.016, {"reposicion": false})
	check(vista.bloquea(), "pablo sequence started")
	check(_count("scene") == 1, "seSienta requested")
	var removed: Dictionary = vista.apply("retirar", {"id": G, "motivo": "ausente"})
	check(removed.get("result") == true, "retirar(gabri) removes him from the house")
	_close_scene()
	ret = _tick(0.016, {"reposicion": false})
	check(_op_results("caer_pablo_silla") == [false], "caer_pablo_silla failed the rule")
	check(ret == true and not vista.bloquea(), "failed caer_pablo_silla terminates the cinematic")
	check(vista.state.silla08.estado == "apanada", "chair stays apanada")
	check(not _fx_names().has("door"), "failed fall emits no door fx")
	check(_solids_equal([2.53, 5.392, 0.485, 0.48]) == 33, "solids untouched after failed fall")
	check(chair.get_child_count() == 4, "chair pieces untouched after failed fall")
	check(_count("scene") == 1, "no further scenes after the failed fall")

# ---------------------------------------------------------------------------------------------
func _test_gating_and_options() -> void:
	# puedeRomperSilla08 false when switchboy is not at cafeSilla.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	check(vista.apply("puede_romper_silla", {"id": S}).get("result") == false, "puede_romper_silla false away from cafeSilla")
	check(not vista.interactuar(S), "interactuar refused when puedeRomperSilla08 is false")
	check(not vista.interactuar(P), "interactuar refused for pablo")
	check(_count("scene") == 0 and not vista.bloquea(), "refused interactuar has no side effects")
	# rota chair: interactuar refused.
	_scenario({"silla08": {"estado": "rota", "rotura": 1, "intento": 0, "fracaso": 0},
		"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSilla", "secuencia": 3}})
	check(vista.apply("puede_romper_silla", {"id": S}).get("result") == false, "puede_romper_silla false when rota")
	check(not vista.interactuar(S), "interactuar refused when rota")
	# valid save: gating per id, close_talk used by terminar.
	_scenario({})
	check(not vista.interactuar(P), "pablo cannot break the chair")
	check(vista.interactuar(S), "switchboy can break the chair")
	check(talk_is_open and _count("close_talk") == 0, "scene host opened the dialogue")
	vista.terminar()
	check(_count("close_talk") == 1, "terminar closes an open dialogue")
	check(not vista.bloquea(), "manual terminar clears the blocker")
	# talk.abierta blocks cinematic start and wander; reposicion option.
	_scenario(_pablo_save())
	player = Vector2(2.2, 4.7)
	rng_values = [0.0, 0.0]
	talk_is_open = true
	var ret := _tick(0.016, {"reposicion": true, "cinematica": true})
	check(ret == false and not vista.bloquea(), "open dialogue blocks the cinematic")
	check(vista.state.cafe08.pos == "cafeSalon" and _count("scene") == 0, "open dialogue blocks the wander")
	talk_is_open = false
	ret = _tick(0.016, {"reposicion": true, "cinematica": false})
	check(ret == false and not vista.bloquea(), "cinematica=false skips the proximity trigger")
	check(vista.state.cafe08.pos == "cafeEntrada", "wander moves with reposicion=true and cinematica=false")
	check(_count("scene") == 0, "wander opens no dialogue")

# ---------------------------------------------------------------------------------------------
func _test_wander() -> void:
	# Maxima: interval 10..20s, destination from sitiosCafe08, deterministic rng draws.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	rng_values = [0.5, 0.0, 0.9, 0.0]
	player = Vector2(0.0, 0.0)
	var ret := _tick(0.016)
	check(ret == false and not vista.bloquea(), "idle tick returns false")
	check(rng_index == 2, "wander consumes interval draw + mover_cafe draw (2 draws)")
	var movers := _op_args("mover_cafe")
	check(movers.size() == 1 and movers[0].get("rng") == [0.0], "mover_cafe receives the caller rng draw")
	check(vista.state.cafe08.pos == "cafeEntrada", "maxima rng 0 moves to cafeEntrada")
	check(_postura(S) == "cafeEntrada", "worker postura follows cafe08.pos")
	check(_count("place") == 1 and _count("invalidated") >= 2, "postura change re-places and invalidates once")
	# Interval for rng 0.5 is 10 + 0.5*10 = 15s: no move before it.
	_tick(14.0)
	check(vista.state.cafe08.pos == "cafeEntrada" and rng_index == 2, "no wander before the 15s interval")
	_tick(1.0)
	check(rng_index == 4 and _op_args("mover_cafe").size() == 2, "wander triggers after the interval")
	check(vista.state.cafe08.pos == "cafePasillo", "second wander rng 0 moves to cafePasillo")
	check(_count("place") == 2, "second postura change re-places")
	# Non-maxima (elevada .35): interval 24..35s, only salon/tele/nevera.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 0, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	check(vista.apply("intensidad_cafe", {}).get("result") == 0.35, "elevada intensity is 0.35")
	rng_values = [0.0, 0.99]
	_tick(0.016)
	check(rng_index == 2, "elevada wander consumes 2 draws")
	check(vista.state.cafe08.pos == "cafeNevera", "elevada rng .99 moves to cafeNevera")
	check(_postura(S) == "cafeNevera", "worker postura cafeNevera")
	# Revert when the destination is within 0.7 of the player.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	player = Vector2(-0.56, 4.76)
	rng_values = [0.2, 0.0]
	_tick(0.016)
	check(rng_index == 2, "revert consumes only the caller draws")
	check(vista.state.cafe08.pos == "cafeSalon", "destination within 0.7 of the player is reverted")
	check(_postura(S) == "cafeSalon", "worker rule pos is reverted too")
	check(_count("place") == 0, "reverted wander does not re-place")
	movers = _op_args("mover_cafe")
	check(movers.size() == 2, "revert picks the old pos through a second mover_cafe call")
	if movers.size() == 2:
		var pick: Array = movers[1].get("rng", [0.0])
		check(pick.size() == 1 and absf(float(pick[0]) - 2.5 / 7.0) < 1e-5, "synthetic rng targets cafeSalon index 2 of 7")
	# reposicion=false skips the wander entirely.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	rng_values = [0.0, 0.0]
	_tick(0.016, {"reposicion": false})
	check(vista.state.cafe08.pos == "cafeSalon" and rng_index == 0 and _op_args("mover_cafe").is_empty(), "reposicion=false never wanders")
	# noche skips the wander.
	_scenario({"noche": true, "cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	rng_values = [0.0, 0.0]
	_tick(0.016)
	check(vista.state.cafe08.pos == "cafeSalon" and _op_args("mover_cafe").is_empty(), "night never wanders")

# ---------------------------------------------------------------------------------------------
func _test_glitch() -> void:
	# Maxima non-cinematic: wobble + 2/3 estelas alternating tint.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	rng_values = [0.9, 0.0]
	player = Vector2(0.0, 0.0)
	var orig_pos := sprite_s.position
	_tick(0.016)
	var amplitud := 0.062
	var reloj := 0.016
	var exp_root := orig_pos + Vector3(sin(reloj * 47.0) * amplitud, 0.0, cos(reloj * 57.0) * amplitud * 0.43)
	check(_near3(sprite_s.position, exp_root), "watch wobble follows sin(reloj*47)/cos(reloj*57)")
	check(reloj_test == reloj, "reloj tracks dt")
	var estelas: Array = vista.estela_nodes()
	var exp_count := 3 if sin(reloj * 8.0) > 0.45 else 2
	check(estelas.size() == exp_count, "maxima spawns %d estelas (%d)" % [exp_count, estelas.size()])
	for i in estelas.size():
		var e := estelas[i] as MeshInstance3D
		var mat := e.material_override as StandardMaterial3D
		var exp_color: Color = [Color("e7d3b1"), Color("aabaee")][i % 2]
		exp_color.a = 0.30 * (1.0 - 0.12 * i)
		check(_near_color(mat.albedo_color, exp_color), "idle estela %d tint/opacity" % i)
		var exp_x := sprite_s.position.x + sin(reloj * 23.0 + i * 2.7) * (0.055 + i * 0.037)
		var exp_z := sprite_s.position.z + cos(reloj * 18.0 + i * 2.7) * (0.035 + i * 0.011)
		check(absf(e.position.x - exp_x) < 1e-4 and absf(e.position.z - exp_z) < 1e-4, "idle estela %d wobble offset" % i)
		check(_near3(e.position - Vector3(exp_x - sprite_s.position.x, 0.0, exp_z - sprite_s.position.z), sprite_s.position), "idle estela %d shares root height" % i)
		check(e.scale.is_equal_approx(sprite_s.scale), "idle estela %d copies root scale" % i)
		check(_near3(e.rotation, sprite_s.rotation), "idle estela %d copies root rotation" % i)
	# Next tick undoes the previous wobble before applying the new one.
	_tick(0.016)
	reloj = 0.032
	var exp_root2 := orig_pos + Vector3(sin(reloj * 47.0) * amplitud, 0.0, cos(reloj * 57.0) * amplitud * 0.43)
	check(_near3(sprite_s.position, exp_root2, 2e-4), "wobble is undone before being reapplied")
	# reduced motion: no wobble, no estelas.
	_scenario({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	reduced = true
	orig_pos = sprite_s.position
	_tick(0.05, {"reposicion": false})
	check(sprite_s.position.is_equal_approx(orig_pos), "reduced motion disables the wobble")
	check(vista.estela_nodes().is_empty(), "reduced motion shows no estelas")
	# intensity 0: no wobble, no estelas.
	_scenario({"cafe08": {"financiada": true, "diaToma": 0, "diaMax": 0, "tomas": 0, "pos": "cafeSalon", "secuencia": 3}})
	check(vista.apply("intensidad_cafe", {}).get("result") == 0.0, "no coffee intensity")
	orig_pos = sprite_s.position
	_tick(0.05, {"reposicion": false})
	check(sprite_s.position.is_equal_approx(orig_pos), "no intensity: no wobble")
	check(vista.estela_nodes().is_empty(), "no intensity: no estelas")
	# night: no glitch even with maxima intensity.
	_scenario({"noche": true, "cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	orig_pos = sprite_s.position
	_tick(0.05)
	check(sprite_s.position.is_equal_approx(orig_pos), "night: no wobble")
	check(vista.estela_nodes().is_empty(), "night: no estelas")

# ---------------------------------------------------------------------------------------------
func _test_rota_and_renovation() -> void:
	# Crafted rota save: bind-time sync swaps solids and shows debris.
	_scenario({"silla08": {"estado": "rota", "rotura": 1, "intento": 0, "fracaso": 0},
		"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSalon", "secuencia": 3}})
	var debris: Array = vista.debris_volume()
	check(_same_box(debris, [2.53, 5.392, 0.33, 0.31]), "bind sync pushes the debris volume for a rota save")
	check(_solids_identity(debris) >= 0 and _solids_equal([2.53, 5.392, 0.485, 0.48]) < 0, "solids swapped on bind for a rota save")
	check(chair.get_child_count() == 1 and chair.get_child(0) == vista.restos_group(), "restosSilla08 shown on bind for a rota save")
	# Renovation moved the chair node: actualizarRestos follows localToWorld(pivote).
	chair.position = Vector3(0.3, 0.0, -0.2)
	_tick(0.016, {"reposicion": false})
	check(_near3(vista.pivot_world(), Vector3(2.83, 0.0, 5.192)), "pivot_world follows the chair node transform")
	check(absf(float(debris[0]) - 2.83) < 1e-5 and absf(float(debris[1]) - 5.192) < 1e-5, "debris volume follows the renovated chair pivot")
	check(_solids_identity(debris) >= 0 and _same_box(solids[_solids_identity(debris)], [2.83, 5.192, 0.33, 0.31]), "debris box in solids updated in place")
	# renovation offset path without a chair node.
	var fake := FakeRenovation.new()
	fake.offset_value = Vector3(0.3, 0.0, -0.2)
	var solids2: Array = []
	for raw: Variant in baseline_solids:
		solids2.append([float(raw[0]), float(raw[1]), float(raw[2]), float(raw[3])])
	var rota_state := _load(_seed({"silla08": {"estado": "rota", "rotura": 1, "intento": 0, "fracaso": 0},
		"cafe08": {"financiada": true, "diaToma": 0, "diaMax": 0, "tomas": 0, "pos": "cafeSalon", "secuencia": 3}}))
	var vista2: Node3D = SwitchVista.new()
	world.add_child(vista2)
	vista2.name = "SwitchVistaRenovation"
	vista2.player_pos = func() -> Vector2: return Vector2(0.0, 0.0)
	vista2.reduced_motion = func() -> bool: return false
	vista2.rng = func() -> float: return 0.5
	vista2.talk_open = func() -> bool: return false
	vista2.bind(apply, camera, null, solids2, {"renovation": fake, "baseline": baseline, "state": rota_state})
	check(solids2.size() == 54, "second controller keeps 54 solids")
	check(_same_box(vista2.debris_volume(), [2.53, 5.392, 0.33, 0.31]), "renovation controller pushes debris")
	var has_debris2 := false
	for i in solids2.size():
		if is_same(solids2[i], vista2.debris_volume()):
			has_debris2 = true
	check(has_debris2, "renovation controller debris is in its solids")
	vista2.tick(0.016, {"reposicion": false, "cinematica": false})
	check(_near3(vista2.pivot_world(), Vector3(2.83, 0.0, 5.192)), "renovation offset is used for pivot_world")
	var debris2: Array = vista2.debris_volume()
	check(absf(float(debris2[0]) - 2.83) < 1e-5 and absf(float(debris2[1]) - 5.192) < 1e-5, "renovation offset updates the debris box")
	vista2.get_parent().remove_child(vista2)
	vista2.free()

# ---------------------------------------------------------------------------------------------
func _test_cafe_doorsync() -> void:
	_scenario({})
	check(_count("door_sync") == 1, "door_sync fires when the cup signature first initialises")
	_tick(0.016)
	check(_count("door_sync") == 1, "door_sync does not fire while capuchinos is unchanged")
	vista.apply("drink_cafe", {"id": 0})
	var before := _count("door_sync")
	_tick(0.016)
	check(_count("door_sync") == before + 1, "door_sync fires when capuchinos changes")
	check(vista.state.capuchinos.size() == 1 and int(vista.state.capuchinos[0]) == 1, "drink_cafe removed can 0")
	_tick(0.016)
	check(_count("door_sync") == before + 1, "door_sync does not repeat for the same signature")

# ---------------------------------------------------------------------------------------------
func _resolve() -> void:
	var house: Variant = JSON.parse_string(FileAccess.get_file_as_string("res://assets/house.json"))
	if not house is Dictionary or not house.get("solids") is Array or not house.get("movable") is Dictionary:
		check(false, "house.json readable")
		_finish()
		return
	baseline = house
	baseline_solids = house["solids"]
	world = Node3D.new()
	world.name = "World"
	root.add_child(world)
	camera = Camera3D.new()
	camera.fov = 69.0
	camera.near = 0.038
	camera.far = 32.0
	world.add_child(camera)
	residents = Node3D.new()
	residents.name = "Residents"
	world.add_child(residents)
	var image := Image.create(4, 4, false, Image.FORMAT_RGBA8)
	image.fill(Color(1.0, 1.0, 1.0, 1.0))
	sprite_tex = ImageTexture.create_from_image(image)
	sprite_s = MeshInstance3D.new()
	sprite_s.name = S
	var quad := QuadMesh.new()
	quad.size = Vector2(1.0, 1.0)
	sprite_s.mesh = quad
	sprite_mat = StandardMaterial3D.new()
	sprite_mat.albedo_texture = sprite_tex
	sprite_mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	sprite_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	sprite_mat.alpha_scissor_threshold = 0.16
	sprite_s.material_override = sprite_mat
	residents.add_child(sprite_s)
	sprite_p = MeshInstance3D.new()
	sprite_p.name = P
	var quad_p := QuadMesh.new()
	quad_p.size = Vector2(1.0, 1.0)
	sprite_p.mesh = quad_p
	var mat_p := StandardMaterial3D.new()
	mat_p.albedo_texture = sprite_tex
	mat_p.cull_mode = BaseMaterial3D.CULL_DISABLED
	mat_p.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	sprite_p.material_override = mat_p
	residents.add_child(sprite_p)
	chair = Node3D.new()
	chair.name = "silla"
	world.add_child(chair)
	for i in 4:
		var piece := MeshInstance3D.new()
		piece.name = "pieza%d" % i
		var box := BoxMesh.new()
		box.size = Vector3(0.42, 0.06 if i < 2 else 0.5, 0.42)
		piece.mesh = box
		piece.position = Vector3(0.0, 0.05 + i * 0.12, 0.0)
		chair.add_child(piece)
		pieces_orig.append(piece)
	_reset_solids()
	session = Session.new()
	apply = func(op: String, args: Dictionary) -> Dictionary:
		var reply: Dictionary = session.apply(op, args)
		if typeof(reply) == TYPE_DICTIONARY:
			ops.append([op, args.duplicate(true), reply.get("result")])
		return reply
	await process_frame
	await _test_switch_sequence()
	await _test_pablo_sequence()
	await _test_failures()
	await _test_gating_and_options()
	await _test_wander()
	await _test_glitch()
	await _test_rota_and_renovation()
	await _test_cafe_doorsync()
	if vista != null and is_instance_valid(vista) and vista.bloquea():
		vista.terminar()
	session.close()
	_finish()

func _run() -> void:
	_resolve()
