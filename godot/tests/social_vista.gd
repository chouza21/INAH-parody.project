extends SceneTree
## Headless gate for the native La Casa 0.8 social scenes (godot/scripts/social_vista.gd).
## Frames and selection tables are cross-checked against the real src/escenaSocial08.js
## through godot/tests/social_fixture.mjs; the controller runs against the real Node
## worker (bridge/session.gd -> bridge/engine.mjs) with a lightweight fake residents
## node implementing the residents.gd social contract.
##   godot --headless --path godot --script res://tests/social_vista.gd

const Session := preload("res://bridge/session.gd")
const Social := preload("res://scripts/social_vista.gd")
const EPS := 0.000001

class FakeResidents extends Node3D:
	var roots: Dictionary = {}
	var estados: Dictionary = {}
	var visible_state: Dictionary = {}
	var social_calls: Array = []
	var hablar_calls: Array = []
	var hidden_calls: Array = []
	var place_calls := 0

	func add_resident(id: String, at: Vector3 = Vector3.ZERO, estado: String = "reposo", shown: bool = true) -> Node3D:
		var node := Node3D.new()
		node.name = id
		node.position = at
		add_child(node)
		roots[id] = node
		estados[id] = estado
		visible_state[id] = shown
		return node

	func root_of(id: String) -> Node3D:
		return roots.get(id, null) as Node3D

	func visible_of(id: String) -> bool:
		return bool(visible_state.get(id, false))

	func set_hidden(id: String, hidden: bool) -> void:
		hidden_calls.append([id, hidden])
		if visible_state.has(id):
			visible_state[id] = not hidden

	func set_social(poses: Variant) -> void:
		social_calls.append(poses)

	func hablar(id: String, on: bool, expresion: Variant = null) -> void:
		hablar_calls.append([id, on, expresion])

	func estado_of(id: String) -> String:
		return str(estados.get(id, ""))

	func place() -> void:
		place_calls += 1

var failures: Array[String] = []
var checks := 0
var fixture_cases: Dictionary = {}
var bridge: RefCounted
var world: Node3D
var viewport: SubViewport
var player_cam: Camera3D
var fake: FakeResidents
var social: RefCounted

func _initialize() -> void:
	_run.call_deferred()

func _check(condition: bool, message: String) -> bool:
	checks += 1
	if not condition:
		failures.append(message)
		printerr("FAIL: " + message)
	return condition

func _near(a: float, b: float, eps: float = EPS) -> bool:
	return absf(a - b) <= eps

func _vec_near(actual: Vector3, expected: Vector3, eps: float = 0.0001) -> bool:
	return absf(actual.x - expected.x) <= eps and absf(actual.y - expected.y) <= eps and absf(actual.z - expected.z) <= eps

func _array_near(actual: Variant, expected: Variant, eps: float = EPS) -> bool:
	if not actual is Array or not expected is Array:
		return false
	var a: Array = actual
	var e: Array = expected
	if a.size() != e.size():
		return false
	for i in a.size():
		if not (a[i] is float or a[i] is int) or not (e[i] is float or e[i] is int):
			return false
		if not _near(float(a[i]), float(e[i]), eps):
			return false
	return true

func _run() -> void:
	var repo := ProjectSettings.globalize_path("res://../").simplify_path()
	var output: Array = []
	if OS.execute("node", [repo.path_join("godot/tests/social_fixture.mjs")], output, true) != 0 or output.is_empty():
		printerr("fixture failed: %s" % [output])
		quit(1)
		return
	var fixture: Variant = JSON.parse_string(str(output[0]))
	if not fixture is Dictionary or not fixture.get("cases") is Array:
		printerr("invalid social fixture payload")
		quit(1)
		return
	_test_tables(fixture)
	bridge = Session.new()
	_test_controller()
	_test_failures()
	_test_state_paths()
	_test_fov()
	_test_real_residents()
	if world != null:
		world.free()
		world = null
	social = null
	fake = null
	player_cam = null
	viewport = null
	bridge.close()
	if failures.is_empty():
		print("LA_CASA_SOCIAL_VISTA_OK: %d checks, %d real source fixture cases, worker + fake residents" % [checks, fixture_cases.size()])
	else:
		for message: String in failures:
			printerr("SOCIAL_FAILURE: " + message)
	quit(0 if failures.is_empty() else 1)

# ---------------------------------------------------------------------------------------------
# (1) Exact port of cuadroSocial08 / enmarcarSocial08 against the real JS output.

func _facts_from_fixture(raw: Dictionary) -> Dictionary:
	var apto_map: Dictionary = raw.get("apto", {})
	var apto_callable := func(id: String) -> bool:
		return bool(apto_map.get(id, false))
	return {
		"dia": int(raw.get("dia", 0)),
		"apto": apto_callable,
		"persecucion": str(raw.get("persecucion", "")),
		"pablo_aislado": raw.get("pablo_aislado", false) == true,
		"silla08": str(raw.get("silla08", "")),
		"silla_obra07": raw.get("silla_obra07", [0.0, 0.0]),
		"maxim_cuarto": raw.get("maxim_cuarto", false) == true,
	}

func _test_tables(fixture: Dictionary) -> void:
	_check(Social.ESPACIOS.size() == 6, "espacios table has 6 rooms")
	for room: String in ["salon", "cocina", "pasillo", "recibidor", "despensa", "investigacion"]:
		_check(Social.ESPACIOS.has(room), "espacios has " + room)
	_check(Social.DE_PIE.size() == 7, "dePie table has 7 residents")
	var cases: Array = fixture.get("cases", [])
	_check(cases.size() >= 40, "fixture covers salón/sofá/cocina-ajedrez/isma-rota/pablo-aislado")
	for raw_case: Variant in cases:
		var c: Dictionary = raw_case
		var name := str(c.get("name", ""))
		fixture_cases[name] = c
		var hechos := _facts_from_fixture(c.get("facts", {}))
		var evento: Variant = c.get("evento")
		_same_enmarcado(Social.enmarcarSocial08(hechos, evento), c.get("enmarcado"), name)
		_same_cuadro(Social.cuadroSocial08(hechos, evento), c.get("expected"), name)
	for required: String in ["salon_sofa_maxim", "cocina_ajedrez", "cocina_isma_rota", "pablo_aislado_investigacion"]:
		_check(fixture_cases.has(required), "fixture includes " + required)
	var empty := _facts_from_fixture({"dia": 12, "apto": {"maxim": true}})
	_check(Social.cuadroSocial08(empty, null) == null, "null event returns null")
	_check(Social.cuadroSocial08(empty, {}) == null, "event without participants returns null")
	_check(Social.enmarcarSocial08(empty, null) == null, "enmarcar null event returns null")

func _same_enmarcado(actual: Variant, expected: Variant, label: String) -> void:
	if expected == null:
		_check(actual == null, label + " enmarcado null")
		return
	if not _check(actual is Dictionary, label + " enmarcado dictionary"):
		return
	var a: Dictionary = actual
	var e: Dictionary = expected
	var el: Variant = e.get("lugar")
	var al: Variant = a.get("lugar")
	if el == null:
		_check(al == null, label + " enmarcado lugar null")
	else:
		_check(al is String and str(al) == str(el), label + " enmarcado lugar " + str(el))
	var ee: Variant = e.get("encuadre")
	var ae: Variant = a.get("encuadre")
	if ee == null:
		_check(ae == null, label + " enmarcado encuadre null")
	else:
		_check(ae is String and str(ae) == str(ee), label + " enmarcado encuadre " + str(ee))
	_check(a.get("participantes", []) == e.get("participantes", []), label + " enmarcado participantes")

func _same_cuadro(actual: Variant, expected: Variant, label: String) -> void:
	if expected == null:
		_check(actual == null, label + " expected null")
		return
	if not _check(actual is Dictionary, label + " returned a cuadro"):
		return
	var a: Dictionary = actual
	var e: Dictionary = expected
	_check(str(a.get("lugar", "")) == str(e.get("lugar", "")), label + " lugar")
	var ae: Variant = a.get("encuadre")
	var ee: Variant = e.get("encuadre")
	if ee == null:
		_check(ae == null, label + " encuadre null")
	else:
		_check(ae is String and str(ae) == str(ee), label + " encuadre")
	_check(_array_near(a.get("cam"), e.get("cam")), label + " cam")
	_check(_array_near(a.get("mira"), e.get("mira")), label + " mira")
	_same_poses(a.get("poses"), e.get("poses"), label, true)

func _same_poses(actual: Variant, expected: Variant, label: String, ordered: bool) -> void:
	if not _check(actual is Dictionary and expected is Dictionary, label + " poses dictionaries"):
		return
	var a: Dictionary = actual
	var e: Dictionary = expected
	var akeys: Array = a.keys()
	var ekeys: Array = e.keys()
	_check(akeys.size() == ekeys.size(), label + " pose count")
	if ordered:
		_check(akeys == ekeys, label + " pose order (first participant)")
	else:
		for key: Variant in ekeys:
			_check(akeys.has(key), label + " has pose " + str(key))
	_check(akeys.has("pablo") == ekeys.has("pablo"), label + " pablo presence")
	for raw_id: Variant in ekeys:
		var id := str(raw_id)
		if not _check(a.has(raw_id) and a[raw_id] is Dictionary, label + " pose " + id):
			continue
		var ap: Dictionary = a[raw_id]
		var ep: Dictionary = e[raw_id]
		var a_fields: Array = ap.keys()
		var e_fields: Array = ep.keys()
		a_fields.sort()
		e_fields.sort()
		_check(a_fields == e_fields, label + " " + id + " fields " + str(a_fields))
		_check(str(ap.get("pose", "")) == str(ep.get("pose", "")), label + " " + id + " pose")
		_check(_array_near(ap.get("base"), ep.get("base")), label + " " + id + " base")
		_check(_near(float(ap.get("yaw", 0.0)), float(ep.get("yaw", 0.0))), label + " " + id + " yaw")
		if ep.has("width"):
			_check(ap.has("width") and _near(float(ap.get("width", 0.0)), float(ep.get("width", 0.0))), label + " " + id + " width")
		else:
			_check(not ap.has("width"), label + " " + id + " no width")
		if ep.has("ancla"):
			_check(str(ap.get("ancla", "")) == str(ep.get("ancla", "")), label + " " + id + " ancla")
		else:
			_check(not ap.has("ancla"), label + " " + id + " no ancla")

# ---------------------------------------------------------------------------------------------
# Controller helpers.

func _make_scene(save: Dictionary, overrides: Dictionary = {}, omit: Array = []) -> void:
	if world != null:
		world.free()
		world = null
	world = Node3D.new()
	world.name = "SocialWorld"
	root.add_child(world)
	viewport = SubViewport.new()
	viewport.size = Vector2i(1600, 900)
	world.add_child(viewport)
	player_cam = Camera3D.new()
	player_cam.name = "PlayerCamera"
	player_cam.near = 0.038
	player_cam.far = 32.0
	player_cam.position = Vector3(1.0, 1.64, 2.0)
	viewport.add_child(player_cam)
	fake = FakeResidents.new()
	fake.name = "FakeResidents"
	world.add_child(fake)
	for raw_id: Variant in save.get("casa", []):
		var id := str(raw_id)
		if omit.has(id):
			continue
		var spec: Dictionary = overrides.get(id, {})
		fake.add_resident(id, spec.get("at", Vector3.ZERO), str(spec.get("estado", "reposo")),
			spec.get("shown", true) == true)
	social = Social.new()
	social.bind(Callable(bridge, "apply"), fake, player_cam)

func _load_case(c: Dictionary) -> Dictionary:
	var reply: Dictionary = bridge.apply("load", {"state": c.get("save", {})})
	_check(reply.get("ok", false) == true and reply.get("state") is Dictionary, "load fixture save: " + str(reply.get("result")))
	return reply

func _test_controller() -> void:
	# --- Salón (isma): poses, hidden-nearby filtering, speaking, restore -----
	var salon: Dictionary = fixture_cases["salon_isma"]
	_make_scene(salon.save, {
		"maxim": {"at": Vector3(-4.11, 0.0, 1.68)},  # 0.90 m from Isma pose: stays visible
		"switchboy": {"at": Vector3(-4.50, 0.0, 3.80)},  # 0.11 m from Juan plaza: hidden
		"gabri": {"at": Vector3(-4.50, 0.0, 3.76), "estado": "muerto"},
		"pablo": {"at": Vector3(-4.50, 0.0, 3.84), "estado": "inconsciente"},
		"astolfo": {"at": Vector3(-4.50, 0.0, 3.80), "shown": false},
	})
	var loaded := _load_case(salon)
	var player_before := player_cam.global_transform
	var player_fov_before := player_cam.fov
	social.set_state(loaded.state)
	_check(social.iniciar(salon.evento), "salon_isma iniciar")
	_check(social.is_active() and social.activa == true, "salon_isma active")
	_check(social.lugar() == "salon", "salon_isma lugar")
	_same_cuadro(social.cuadro(), salon.expected, "salon_isma controller")
	_check(fake.social_calls.size() == 1, "set_social called once")
	if fake.social_calls.size() == 1:
		_same_poses(fake.social_calls[0], salon.expected.poses, "salon_isma set_social", true)
	var hidden_expected: Array = [["switchboy", true]]
	_check(fake.hidden_calls == hidden_expected, "only nearby apto visible non-down resident hidden: " + str(fake.hidden_calls))
	_check(not fake.visible_of("switchboy"), "switchboy temporarily hidden")
	_check(fake.visible_of("maxim") and fake.visible_of("gabri") and fake.visible_of("pablo"), "far/dead/down residents stay visible")
	_check(not fake.visible_of("astolfo"), "already invisible resident untouched")
	_check(not social.iniciar(salon.evento), "second iniciar refused while active")
	_check(fake.social_calls.size() == 1, "refused iniciar does not move actors")
	_check(social.hablar("juan", "ceja"), "hablar juan ceja")
	_check(social.hablar("isma"), "hablar isma")
	_check(social.hablar("relato"), "hablar relato turns previous speaker off")
	_check(social.hablar("relato"), "hablar relato again")
	_check(social.hablar("juan", "triste"), "hablar juan triste")
	var speech_expected: Array = [
		["juan", true, "ceja"], ["juan", false, null], ["isma", true, null], ["isma", false, null],
		["juan", true, "triste"],
	]
	_check(fake.hablar_calls == speech_expected, "speaking swaps match source: " + str(fake.hablar_calls))
	# Camera: internal copy framed on the event; parent camera untouched.
	var cam: Camera3D = social.camara()
	_check(cam != null and cam != player_cam, "camara() returns internal camera while active")
	if cam != null:
		_check(_vec_near(cam.global_position, Vector3(-2.57, 1.52, 4.27)), "internal camera position")
		var forward := -cam.global_transform.basis.z
		var direction := (Vector3(-4.33, 1.14, 2.44) - Vector3(-2.57, 1.52, 4.27)).normalized()
		_check(forward.normalized().dot(direction) > 0.9999, "internal camera looks at mira")
		_check(_near(cam.fov, 64.3, 0.0001), "16:9 fov is 64.3")
	_check(player_cam.global_transform.is_equal_approx(player_before), "parent camera pose untouched")
	_check(_near(player_cam.fov, player_fov_before), "parent camera fov untouched")
	_check(social.cerrar(), "salon_isma cerrar")
	_check(not social.is_active() and social.activa == false, "inactive after cerrar")
	_check(social.lugar() == null, "lugar null when closed")
	_check(social.camara() == player_cam, "camara() returns parent camera when inactive")
	_check(fake.social_calls.size() == 2 and fake.social_calls.back() == null, "set_social(null) on cerrar")
	var hidden_after: Array = [["switchboy", true], ["switchboy", false]]
	_check(fake.hidden_calls == hidden_after, "hidden residents restored on cerrar")
	_check(fake.visible_of("switchboy"), "switchboy visible again")
	_check(not social.cerrar(), "cerrar twice returns false")
	_check(not social.hablar("juan", "ceja"), "hablar inactive returns false")

	# --- Cocina with broken/patched chair (silla08.estado from worker) --------
	var rota: Dictionary = fixture_cases["cocina_isma_rota"]
	_make_scene(rota.save)
	var rota_state := _load_case(rota)
	social.set_state(rota_state.state)
	_check(social.iniciar(rota.evento), "cocina_isma_rota iniciar")
	_same_cuadro(social.cuadro(), rota.expected, "cocina_isma_rota controller")
	_check(fake.hidden_calls.is_empty(), "far residents not hidden in cocina")
	var rota_poses: Dictionary = social.cuadro().poses
	_check(str(rota_poses.isma.pose) == "tabique", "rota: isma keeps tabique pose")
	_check(_array_near(rota_poses.isma.base, [2.336, 0.81, 4.04]) and _near(float(rota_poses.isma.yaw), 0.91), "rota: isma broken-chair transform")
	_check(_array_near(social.cuadro().cam, [4.16, 1.69, 5.42]), "rota: opposite side camera")
	_check(social.cerrar(), "rota cerrar")

	# --- Cocina with renovation chair moved (obra07 offset from renovation_view)
	var movida: Dictionary = fixture_cases["cocina_isma_obra07_movida"]
	_make_scene(movida.save)
	var movida_state := _load_case(movida)
	social.set_state(movida_state.state)
	_check(social.iniciar(movida.evento), "cocina_isma_obra07_movida iniciar")
	_same_cuadro(social.cuadro(), movida.expected, "cocina_isma_obra07_movida controller")
	var movida_base: Array = social.cuadro().poses.isma.base
	_check(not _array_near(movida_base, [2.53, 0.81, 5.32], 0.001), "moved chair offsets Isma base")
	_check(_array_near(movida_base, movida.expected.poses.isma.base), "moved chair offset matches real source rule")
	_check(social.cerrar(), "movida cerrar")

	# --- Pablo aislado (investigacion07.analisisDia + dia + apto from worker) -
	var aislado: Dictionary = fixture_cases["pablo_aislado_investigacion"]
	_make_scene(aislado.save, {"pablo": {"at": Vector3(4.67, 0.0, -4.43)}})
	var aislado_state := _load_case(aislado)
	social.set_state(aislado_state.state)
	_check(social.iniciar(aislado.evento), "pablo_aislado iniciar")
	_check(social.lugar() == "investigacion", "pablo_aislado lugar")
	_same_cuadro(social.cuadro(), aislado.expected, "pablo_aislado controller")
	var pablo_pose: Dictionary = social.cuadro().poses.pablo
	_check(str(pablo_pose.pose) == "aislado", "pablo aislado pose")
	_check(_array_near(pablo_pose.base, [4.67, 0.67, -4.43]) and _near(float(pablo_pose.yaw), -0.80), "pablo aislado anchor")
	_check(_array_near(social.cuadro().cam, [2.13, 1.53, -3.18]), "pablo aislado camera")
	_check(social.cerrar(), "pablo_aislado cerrar")

	# --- Ajedrez board attached to the first participant's parent node -------
	var tablero_case: Dictionary = fixture_cases["cocina_ajedrez_sin_isma"]
	_make_scene(tablero_case.save)
	var tablero_state := _load_case(tablero_case)
	social.set_state(tablero_state.state)
	_check(social.iniciar(tablero_case.evento), "ajedrez iniciar")
	_same_cuadro(social.cuadro(), tablero_case.expected, "ajedrez controller")
	_check(str(social.cuadro().encuadre) == "ajedrez", "ajedrez encuadre")
	var board: Node3D = social.tablero()
	_check(board != null and board.name == "Tablero social 08", "tablero node built")
	_check(board != null and fake.get_node_or_null("Tablero social 08") == board, "tablero attached to residents parent")
	if board != null:
		_check(board.get_parent() == fake.root_of("maxim").get_parent(), "tablero on first participant parent node")
		_check(_vec_near(board.position, Vector3(2.59, 0.817, 4.647)), "tablero position")
		_check_tablero(board)
	_check(social.cerrar(), "ajedrez cerrar")
	_check(fake.get_node_or_null("Tablero social 08") == null, "tablero removed on cerrar")
	_check(board != null and board.get_parent() == null, "tablero detached from tree on cerrar")
	_check(social.iniciar(tablero_case.evento), "ajedrez re-iniciar")
	_check(social.tablero() == board and fake.get_node_or_null("Tablero social 08") == board, "tablero reused on next ajedrez scene")
	_check(social.cerrar(), "ajedrez second cerrar")

	# --- Non-ajedrez scenes do not attach the board --------------------------
	_make_scene(salon.save)
	var salon_state := _load_case(salon)
	social.set_state(salon_state.state)
	_check(social.iniciar(salon.evento), "salon iniciar without board")
	_check(fake.get_node_or_null("Tablero social 08") == null, "no board outside ajedrez")
	_check(social.cerrar(), "salon cerrar without board")

func _check_tablero(board: Node3D) -> void:
	var meshes: Array = []
	for child in board.get_children():
		if child is MeshInstance3D:
			meshes.append(child)
	_check(meshes.size() == 79, "tablero has 1 frame + 64 squares + 14 pieces: %d" % meshes.size())
	var counts: Dictionary = {}
	var boxes: Dictionary = {}
	var cylinders: Dictionary = {}
	for raw: Variant in meshes:
		var mesh := raw as MeshInstance3D
		var material := mesh.material_override as StandardMaterial3D
		if material == null:
			continue
		var key := material.albedo_color.to_html(false)
		counts[key] = int(counts.get(key, 0)) + 1
		if mesh.mesh is BoxMesh:
			var size: Vector3 = (mesh.mesh as BoxMesh).size
			var bk := "%.3f,%.3f,%.3f" % [size.x, size.y, size.z]
			boxes[bk] = int(boxes.get(bk, 0)) + 1
		elif mesh.mesh is CylinderMesh:
			var cyl := mesh.mesh as CylinderMesh
			var ck := "%.3f,%.3f,%.3f,%d" % [cyl.top_radius, cyl.bottom_radius, cyl.height, cyl.radial_segments]
			cylinders[ck] = int(cylinders.get(ck, 0)) + 1
	_check(int(counts.get("502e20", 0)) == 1, "frame colour 0x502e20")
	_check(int(counts.get("e8c999", 0)) == 32, "square colour 0xe8c999 x32")
	_check(int(counts.get("603e2a", 0)) == 32, "square colour 0x603e2a x32")
	_check(int(counts.get("e8dfcf", 0)) == 7, "white piece colour 0xe8dfcf x7")
	_check(int(counts.get("292124", 0)) == 7, "dark piece colour 0x292124 x7")
	_check(int(boxes.get("0.292,0.014,0.292", 0)) == 1, "frame BoxMesh 0.292x0.014x0.292")
	_check(int(boxes.get("0.034,0.004,0.034", 0)) == 64, "8x8 BoxMesh 0.034x0.004x0.034")
	_check(int(cylinders.get("0.007,0.011,0.024,8", 0)) == 8, "8 pawn cylinders r .007/.011 h .024, 8 segments")
	_check(int(cylinders.get("0.011,0.013,0.043,8", 0)) == 6, "6 tall cylinders r .011/.013 h .043, 8 segments")
	var cuadro00 := board.get_node_or_null("Cuadro_0_0") as MeshInstance3D
	_check(cuadro00 != null and _vec_near(cuadro00.position, Vector3(-0.119, 0.009, -0.119)), "first square at board origin corner")
	if cuadro00 != null:
		_check((cuadro00.material_override as StandardMaterial3D).albedo_color.to_html(false) == "e8c999", "first square light colour")
	var cuadro01 := board.get_node_or_null("Cuadro_0_1") as MeshInstance3D
	_check(cuadro01 != null and _vec_near(cuadro01.position, Vector3(-0.085, 0.009, -0.119)), "second square offset .034")
	if cuadro01 != null:
		_check((cuadro01.material_override as StandardMaterial3D).albedo_color.to_html(false) == "603e2a", "second square dark colour")
	var pieza0 := board.get_node_or_null("Pieza_0") as MeshInstance3D
	_check(pieza0 != null and _vec_near(pieza0.position, Vector3(-0.119, 0.033, -0.119)), "first piece tall at y .033")
	if pieza0 != null and pieza0.mesh is CylinderMesh:
		_check(_near((pieza0.mesh as CylinderMesh).height, 0.043), "first piece height .043")
		_check((pieza0.material_override as StandardMaterial3D).albedo_color.to_html(false) == "e8dfcf", "first piece white material")
	var pieza13 := board.get_node_or_null("Pieza_13") as MeshInstance3D
	_check(pieza13 != null and _vec_near(pieza13.position, Vector3(-0.051, 0.023, 0.017)), "last piece pawn at y .023")
	if pieza13 != null and pieza13.mesh is CylinderMesh:
		_check(_near((pieza13.mesh as CylinderMesh).height, 0.024), "last piece height .024")
		_check((pieza13.material_override as StandardMaterial3D).albedo_color.to_html(false) == "292124", "last piece dark material")

# ---------------------------------------------------------------------------------------------
# (3) Refusals and camera aspect rule.

func _test_failures() -> void:
	var salon: Dictionary = fixture_cases["salon_isma"]
	_make_scene(salon.save, {}, ["isma"])
	var loaded := _load_case(salon)
	social.set_state(loaded.state)
	_check(not social.iniciar(salon.evento), "missing resident root rejects the whole scene")
	_check(not social.is_active() and social.lugar() == null, "rejected scene stays inactive")
	_check(fake.social_calls.is_empty() and fake.hidden_calls.is_empty(), "rejected scene mutates nothing")
	_check(social.camara() == player_cam, "rejected scene keeps parent camera")

	_make_scene(salon.save)
	var plain := Node3D.new()
	world.add_child(plain)
	var without_api: RefCounted = Social.new()
	without_api.bind(Callable(bridge, "apply"), plain, player_cam)
	without_api.set_state(loaded.state)
	_check(not without_api.iniciar(salon.evento), "residents without set_social rejected")

	var unbound: RefCounted = Social.new()
	unbound.bind(Callable(), fake, player_cam)
	unbound.set_state(loaded.state)
	_check(not unbound.iniciar(salon.evento), "missing apply callable rejected")

	_make_scene(salon.save)
	var loaded2 := _load_case(salon)
	social.set_state(loaded2.state)
	_check(not social.iniciar({"k": "JI01", "participantes": ["juan", "yo"]}), "participants < 2 rejected")
	_check(not social.iniciar({"k": "JI01", "participantes": ["juan", "juan"]}), "duplicate participant collapses to one")
	_check(fake.social_calls.is_empty(), "no poses on refused events")

	var aislado: Dictionary = fixture_cases["pablo_aislado_investigacion"]
	_make_scene(aislado.save)
	var aislado_state := _load_case(aislado)
	social.set_state(aislado_state.state)
	var fuera: Dictionary = fixture_cases["pablo_aislado_fuera"]
	_check(not social.iniciar(fuera.evento), "isolated Pablo outside investigacion rejected")
	_check(fake.social_calls.is_empty(), "isolated Pablo refusal does not move actors")

func _test_state_paths() -> void:
	# Without set_state/state_setter the controller refreshes facts via `snapshot`.
	var salon: Dictionary = fixture_cases["salon_isma"]
	_make_scene(salon.save)
	var loaded := _load_case(salon)
	var fresh: RefCounted = Social.new()
	fresh.bind(Callable(bridge, "apply"), fake, player_cam)
	_check(fresh.state.is_empty(), "fresh controller has no state")
	_check(fresh.iniciar(salon.evento), "iniciar fetches worker snapshot when state is empty")
	_check(fresh.lugar() == "salon", "snapshot-framed lugar")
	_check(fresh.cerrar(), "snapshot scene cerrar")

	# state_setter feeds the state used for framing rules.
	_make_scene(salon.save)
	var loaded_salon := _load_case(salon)
	var aislado: Dictionary = fixture_cases["pablo_aislado_investigacion"]
	var fuera: Dictionary = fixture_cases["pablo_aislado_fuera"]
	var setter: RefCounted = Social.new()
	setter.bind(Callable(bridge, "apply"), fake, player_cam)
	setter.state_setter = func() -> Dictionary:
		return aislado.save
	_check(not setter.iniciar(fuera.evento), "state_setter state marks Pablo isolated")
	setter.state_setter = Callable()
	setter.set_state(loaded_salon.state)
	_check(setter.iniciar(fuera.evento), "without state_setter, worker snapshot frames the same event")
	_check(setter.lugar() == "cocina", "worker state has Pablo available in cocina")
	_check(setter.cerrar(), "state_setter scene cerrar")

func _test_fov() -> void:
	var salon: Dictionary = fixture_cases["salon_isma"]
	_make_scene(salon.save)
	var loaded := _load_case(salon)
	social.set_state(loaded.state)
	_check(social.iniciar(salon.evento), "fov scene iniciar")
	var wide: Camera3D = social.camara()
	_check(wide != null and wide != player_cam, "fov scene uses internal camera")
	viewport.size = Vector2i(1600, 900)
	_check(_near(wide.fov, 64.3, 0.0001), "aspect 16:9 -> fov 64.3 (%f)" % wide.fov)
	viewport.size = Vector2i(1200, 900)
	var tall: Camera3D = social.camara()
	var expected_tall := 2.0 * atan(tan(PI / 5.6) * 1.6 / (1200.0 / 900.0)) * 180.0 / PI
	_check(_near(tall.fov, expected_tall, 0.001), "aspect 4:3 follows source formula (%f)" % tall.fov)
	_check(absf(tall.fov - 74.0333155868557) < 0.01, "aspect 4:3 fov is ~74.03")
	viewport.size = Vector2i(1600, 1000)
	var edge: Camera3D = social.camara()
	_check(_near(edge.fov, 64.3, 0.0001), "aspect exactly 1.6 keeps 64.3 (%f)" % edge.fov)
	social.aspect_provider = func() -> float:
		return 1.0
	var square: Camera3D = social.camara()
	var expected_square := 2.0 * atan(tan(PI / 5.6) * 1.6) * 180.0 / PI
	_check(_near(square.fov, expected_square, 0.001), "aspect_provider overrides viewport aspect (%f)" % square.fov)
	_check(absf(square.fov - 90.30552199906042) < 0.01, "aspect 1:1 fov is ~90.31")
	social.aspect_provider = Callable()
	_check(_near(player_cam.fov, 75.0, 0.001), "parent camera fov never modified")
	_check(social.cerrar(), "fov scene cerrar")
	_check(social.camara() == player_cam, "inactive camara() is parent camera")

# ---------------------------------------------------------------------------------------------
# Optional: run against the real residents.gd when the parallel task already exposes the API.

func _test_real_residents() -> void:
	var real_path := "res://scripts/residents.gd"
	var methods: Array = ["set_social", "hablar", "root_of", "visible_of", "set_hidden", "estado_of", "place"]
	var has_api := ResourceLoader.exists(real_path)
	if has_api:
		var probe: Variant = load(real_path).new()
		for method: String in methods:
			if not probe.has_method(method):
				has_api = false
		if probe is Node:
			(probe as Node).free()
	if not has_api:
		print("REAL_RESIDENTS_SOCIAL_API=pending (parallel residents.gd task)")
		return
	var salon: Dictionary = fixture_cases["salon_isma"]
	var world_real := Node3D.new()
	root.add_child(world_real)
	var vp_real := SubViewport.new()
	vp_real.size = Vector2i(1600, 900)
	world_real.add_child(vp_real)
	var cam_real := Camera3D.new()
	vp_real.add_child(cam_real)
	var res_real: Node3D = load(real_path).new()
	world_real.add_child(res_real)
	var loaded: Dictionary = bridge.apply("load", {"state": salon.save})
	var world_reply: Dictionary = bridge.apply("world")
	if loaded.get("ok", false) == true and world_reply.get("ok", false) == true:
		var presentation: Dictionary = (loaded.state as Dictionary).duplicate(false)
		presentation["poses"] = world_reply.result.poses
		res_real.call("sync", presentation)
		var real_social: RefCounted = Social.new()
		real_social.bind(Callable(bridge, "apply"), res_real, cam_real)
		real_social.set_state(loaded.state)
		var isma_node: Variant = res_real.call("root_of", "isma")
		var juan_node: Variant = res_real.call("root_of", "juan")
		var visible_before: Dictionary = {}
		for raw_id: Variant in salon.save.get("casa", []):
			visible_before[str(raw_id)] = bool(res_real.call("visible_of", str(raw_id)))
		var isma_before: Vector3 = (isma_node as Node3D).position
		var started: bool = real_social.iniciar(salon.evento)
		_check(started, "real residents iniciar")
		if started:
			# residents.gd places root at base + half height along its local up.
			_check(isma_node is Node3D and _near((isma_node as Node3D).position.x, -5.01, 0.001)
				and _near((isma_node as Node3D).position.z, 1.68, 0.001)
				and (isma_node as Node3D).position.y > 0.525, "real residents places Isma at social anchor")
			_check(juan_node is Node3D and _near((juan_node as Node3D).position.x, -4.39, 0.001)
				and _near((juan_node as Node3D).position.z, 3.8, 0.001), "real residents places Juan on plaza")
			_check(juan_node is Node3D and _near((juan_node as Node3D).scale.x, 0.74, 0.001), "real residents applies juan social width")
			_check(juan_node is Node3D and _near((juan_node as Node3D).rotation.y, atan2(-2.57 + 4.39, 4.27 - 3.8), 0.0001), "real residents faces the camera")
			real_social.hablar("juan", "ceja")
			real_social.hablar("isma")
			_check(bool(real_social.cerrar()), "real residents cerrar")
			_check(isma_node is Node3D and (isma_node as Node3D).position.is_equal_approx(isma_before), "real residents restores routine after cerrar")
			for raw_id: Variant in visible_before:
				_check(bool(res_real.call("visible_of", str(raw_id))) == bool(visible_before[raw_id]), "real residents restores visibility of " + str(raw_id))
	world_real.free()
	print("REAL_RESIDENTS_SOCIAL_API=yes (iniciar/poses/width/hablar/cerrar verified)")
