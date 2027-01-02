extends Node3D
## Native controller for src/switchVista08.js (La Casa 0.8: "La silla de Pablo").
##
## Rules live in the Node worker (godot/bridge/engine.mjs + v08.mjs); this node mirrors the
## browser view: chair debris group `restosSilla08`, collision swap in the shared `solids`
## array, café cup door re-sync, watch glitch (wobble + 5 tinted `estela08` quads), camera
## framing and the two blocking cinematics (Switchboy breaks the chair / Pablo falls in it).
##
## Parent (game.gd) contract:
##   - call bind(apply, camera, residents, solids, lookups) or assign the fields directly;
##   - pass the same `solids` Array instance it gives camera.solids / renovation.solids
##     (boxes are spliced/inserted in place);
##   - call tick(dt, {reposicion,cinematica}) once per gameplay tick. While it returns true
##     the cinematic is active (bloquea() is true too);
##   - call interactuar(id) before opening a resident dialogue; a true result starts the
##     blocking chair cinematic;
##   - provide `request_scene(channel, lines, done)`: show `lines` (Array of
##     {id, text, literal:true} from src/silla08.mjs) in channel "En casa / La silla de Pablo"
##     and call `done` when the dialogue closes. The controller continues on the next tick;
##   - provide `talk_open()`/`close_talk()` mirroring talk.abierta/talk.cerrar();
##   - provide `door_sync()` (= fridge door sync), `re_place()` (= models.place(); it must
##     re-place residents from the world op and re-attach the switchboy sprite, which the
##     'restos' step detaches), `player_pos()`, `rng()`, `reduced_motion()`, optional
##     `root_of(id)`, `postura_visible(id)`, `clear_keys()`, `invalidate_cb()`,
##     `redraw_cb()`;
##   - connect signals `fx(name)` ('arrastre', 'door'), `save_requested`, `invalidated`.
##
## Ops used: puede_romper_silla, romper_silla, puede_caer_pablo, caer_pablo_silla,
## mover_cafe, intensidad_cafe, cafeina, postura, silla_planos, apto (+ world for the
## default re_place).
##
## Note on cafe08.pos: v08 has no op that writes cafe08.pos, yet the source mutates it twice
## (wander revert near the player, terminar() moving cafeSilla -> cafeSalon). Since
## moverCafe08() can land on any eligible pos, the controller performs those writes with a
## second `mover_cafe` call whose rng value picks the wanted pos (`_forzar_pos_cafe`), so the
## worker's rule state really moves back. It only falls back to mutating this controller's
## `state` copy when the rule refuses to move (cafeina not maxima/elevada).

signal fx(name: String)
signal save_requested
signal invalidated

const S := "switchboy"
const P := "pablo"
const CHANNEL := "En casa / La silla de Pablo"
const DEBRIS_NAME := "restosSilla08"
const ESTELA_NAME := "estela08"
const ESTELA_COLORS := [Color("e7d3b1"), Color("aabaee")]
const DEBRIS_WOOD := Color("885337")
const DEBRIS_DARK := Color("492e26")
# [dx, y, dz, w, h, d, ry, rz] from restosSilla().
const DEBRIS_PIECES := [
	[-0.09, 0.095, -0.09, 0.28, 0.064, 0.43, 0.24, 0.28],
	[0.14, 0.055, -0.05, 0.20, 0.067, 0.41, -0.19, -0.32],
	[-0.23, 0.085, 0.19, 0.41, 0.075, 0.079, 0.72, 0.16],
	[0.23, 0.067, 0.18, 0.39, 0.066, 0.071, -0.31, -0.15],
	[-0.19, 0.058, -0.26, 0.34, 0.06, 0.065, -0.25, 0.04],
	[0.2, 0.075, -0.24, 0.39, 0.075, 0.06, 1.08, -0.09],
	[0.04, 0.052, 0.28, 0.47, 0.12, 0.064, 0.15, 0.13],
	[-0.3, 0.043, -0.02, 0.16, 0.03, 0.044, 1.32, 0.08],
]
# guionSilla08 snippets used by this controller (src/silla08.mjs).
const GUION := {
	"sentado": [
		{"id": S, "text": "Tío, creo que esta es la mejor posición de toda la casa.", "literal": true},
		{"id": S, "text": "¿Por qué nunca me había sentado aquí?", "literal": true},
	],
	"cruje": [
		{"id": S, "text": "Espera.", "literal": true},
	],
	"suelo": [
		{"id": S, "text": "Oh, mierda.", "literal": true},
		{"id": S, "text": "Perdón, Pablo.", "literal": true},
	],
	"pablo": [
		{"id": P, "text": "Me cago en tu puta madre, Switchboy.", "literal": true},
	],
	"seSienta": [
		{"id": P, "text": "Bueno, por fin puedo volver a sentarme.", "literal": true},
	],
	"fracaso": [
		{"id": P, "text": "ME CAGO EN TU PUTA MADRE, GABRIEL.", "literal": true},
		{"id": "gabri", "text": "¿Qué?", "literal": true},
		{"id": P, "text": "¿QUÉ COÑO HAS HECHO?", "literal": true},
		{"id": "gabri", "text": "Una silla.", "literal": true},
		{"id": P, "text": "¡ESTO NO ES UNA SILLA!", "literal": true},
		{"id": "gabri", "text": "Bueno, técnicamente ahora tampoco era una silla.", "literal": true},
	],
}
# poses08.switchboy base coordinates (only base x/z are used by the wander check).
const POSES_S := {
	"cafeEntrada": [-0.56, 0.02, 4.76],
	"cafePasillo": [0.22, 0.02, -0.85],
	"cafeTele": [-2.81, 0.02, 1.56],
	"cafeSalon": [-5.46, 0.02, 5.29],
	"cafeNevera": [3.67, 0.02, 2.52],
	"cafeCocina": [4.37, 0.02, 4.42],
	"cafeBodega": [4.00, 0.02, 3.28],
	"cafeSilla": [2.53, 0.52, 5.31],
	"cafeCaida": [2.93, 0.035, 5.39],
	"cafeSiesta": [-4.98, 0.65, 2.45],
	"cafeSiestaAstolfo": [-2.61, 0.64, -0.25],
}
const SITIOS_CAFE := ["cafeEntrada", "cafePasillo", "cafeTele", "cafeSalon", "cafeNevera",
	"cafeCocina", "cafeBodega", "cafeSilla"]
const CHAIR_PIVOT_DEFAULT := Vector2(2.53, 5.392)
const CHAIR_BASE_SOLID_DEFAULT := [2.53, 5.392, 0.485, 0.48]
const CHAIR_SOLID_INDICES_DEFAULT := [33]

# Dependencies supplied by the parent (directly or through bind's lookups dictionary).
var apply_op: Callable
var session: RefCounted
var state: Dictionary = {}
var camera: Camera3D
var residents: Node3D
var solids: Array = []
var chair_node: Node3D = null
var renovation: Object = null
var chair_pivote: Vector2 = CHAIR_PIVOT_DEFAULT
var chair_solid_indices: Array = CHAIR_SOLID_INDICES_DEFAULT.duplicate()
var chair_base_solid: Array = CHAIR_BASE_SOLID_DEFAULT.duplicate()
var door_sync: Callable
var request_scene: Callable
var re_place: Callable
var talk_open: Callable
var close_talk: Callable
var player_pos: Callable
var rng: Callable
var reduced_motion: Callable
var root_of: Callable
var postura_visible: Callable
var clear_keys: Callable
var invalidate_cb: Callable
var redraw_cb: Callable

# Internal state.
var _silla_rota: Variant = null
var _firma_cafe: Variant = null
var _scene_state: Variant = null
var _fase: Variant = null
var _siguiente: Variant = null
var _reloj := 0.0
var _mover_en := 0.0
var _ultima_postura: Variant = null
var _ultima_intensidad := 0.0
var _posicion_original: Variant = null
var _efecto_pos: Variant = null
var _escala_original: Variant = null
var _mat_original: Variant = null
var _debris: Array = []
var _restos: Node3D
var _piezas: Array = []
var _estelas: Array = []
var _removed_sprite: Node3D = null
var _chair_refs: Dictionary = {}
var _removed_vols: Array = []
var _bound := false

func _init() -> void:
	_build_restos()
	_debris = [chair_pivote.x, chair_pivote.y, 0.33, 0.31]

func _notification(what: int) -> void:
	# Debris and estela nodes are kept detached for reuse; free them with the controller.
	if what == NOTIFICATION_PREDELETE:
		for item: Variant in _estelas:
			if item is Node and is_instance_valid(item) and item.get_parent() == null:
				item.free()
		_estelas.clear()
		if _restos != null and is_instance_valid(_restos) and _restos.get_parent() == null:
			_restos.free()
		_restos = null
		# When the chair is broken its original pieces are detached (source removes
		# them from the group); free any still-orphaned pieces with the controller.
		for piece: Variant in _piezas:
			if piece is Node and is_instance_valid(piece) and piece.get_parent() == null:
				piece.free()
		_piezas = []
		if _removed_sprite != null and is_instance_valid(_removed_sprite) and _removed_sprite.get_parent() == null:
			_removed_sprite.free()
		_removed_sprite = null

## lookups keys (all optional): apply/session, camera, residents, solids, state, chair_node,
## renovation, baseline (house.json), chair_pivote, chair_solid_indices, chair_base_solid,
## door_sync, request_scene, re_place, talk_open, close_talk, player_pos, rng,
## reduced_motion, root_of, postura_visible, clear_keys, invalidate_cb, redraw_cb.
func bind(p_apply: Callable, p_camera: Camera3D, p_residents: Node3D, p_solids: Array,
		lookups: Dictionary = {}) -> void:
	apply_op = p_apply
	camera = p_camera
	residents = p_residents
	solids = p_solids
	if lookups.has("session"):
		session = lookups["session"]
	if lookups.has("chair_node") and lookups["chair_node"] is Node3D:
		chair_node = lookups["chair_node"]
	if lookups.has("renovation") and lookups["renovation"] is Object:
		renovation = lookups["renovation"]
	if lookups.has("baseline") and lookups["baseline"] is Dictionary:
		configure_from_baseline(lookups["baseline"])
	if lookups.has("chair_pivote"):
		chair_pivote = _to_vector2(lookups["chair_pivote"])
	if lookups.has("chair_solid_indices") and lookups["chair_solid_indices"] is Array:
		chair_solid_indices = lookups["chair_solid_indices"].duplicate()
	if lookups.has("chair_base_solid") and lookups["chair_base_solid"] is Array:
		chair_base_solid = lookups["chair_base_solid"].duplicate()
	for key: String in ["door_sync", "request_scene", "re_place", "talk_open", "close_talk",
			"player_pos", "rng", "reduced_motion", "root_of", "postura_visible", "clear_keys",
			"invalidate_cb", "redraw_cb"]:
		if lookups.has(key) and lookups[key] is Callable:
			set(key, lookups[key])
	if lookups.has("state") and lookups["state"] is Dictionary:
		state = lookups["state"]
	_prepare_chair()
	if state.is_empty():
		refresh_state()
	_bound = true
	sync()

## Reads movable.silla metadata from the exported house.json baseline.
func configure_from_baseline(baseline: Dictionary) -> void:
	var movable: Variant = baseline.get("movable")
	var boxes: Variant = baseline.get("solids")
	if not movable is Dictionary or not movable.has("silla") or not movable["silla"] is Dictionary:
		return
	var spec: Dictionary = movable["silla"]
	var pivote: Variant = spec.get("pivot")
	if pivote is Array and pivote.size() >= 2:
		chair_pivote = Vector2(float(pivote[0]), float(pivote[1]))
		_debris = [chair_pivote.x, chair_pivote.y, 0.33, 0.31]
	var raw_indices: Variant = spec.get("solidIndices")
	if raw_indices is Array and not raw_indices.is_empty():
		chair_solid_indices = []
		for raw_index: Variant in raw_indices:
			chair_solid_indices.append(int(raw_index))
	if boxes is Array and chair_solid_indices.size() == 1:
		var index := int(chair_solid_indices[0])
		if index >= 0 and index < boxes.size() and boxes[index] is Array and boxes[index].size() >= 4:
			var box: Array = boxes[index]
			chair_base_solid = [float(box[0]), float(box[1]), float(box[2]), float(box[3])]

func configure_chair(p_pivote: Vector2, p_indices: Array, p_base_solid: Array = []) -> void:
	chair_pivote = p_pivote
	if not p_indices.is_empty():
		chair_solid_indices = p_indices.duplicate()
	if p_base_solid.size() >= 4:
		chair_base_solid = p_base_solid.duplicate()
	_debris = [chair_pivote.x, chair_pivote.y, 0.33, 0.31]
	if _bound:
		_prepare_chair()

func _prepare_chair() -> void:
	_chair_refs.clear()
	_removed_vols = []
	_piezas = []
	if chair_node != null and is_instance_valid(chair_node):
		for child in chair_node.get_children():
			if child != _restos:
				_piezas.append(child)
	for raw_slot: Variant in chair_solid_indices:
		var slot := int(raw_slot)
		if slot >= 0 and slot < solids.size() and solids[slot] is Array:
			_chair_refs[slot] = solids[slot]

# ---------------------------------------------------------------------------------------------
# Bridge access.
func apply(op: String, args: Dictionary = {}) -> Dictionary:
	var reply: Dictionary = {"ok": false, "state": state, "result": null}
	if apply_op.is_valid():
		reply = apply_op.call(op, args)
	elif session != null:
		reply = session.apply(op, args)
	if reply.get("ok", false) == true and reply.get("state") is Dictionary and not reply.state.is_empty():
		state = reply.state
	return reply

func refresh_state() -> void:
	apply("snapshot")

func set_state(next: Dictionary) -> void:
	state = next

func _op_bool(op: String, args: Dictionary = {}) -> bool:
	return apply(op, args).get("result") == true

func _postura(id: String) -> Variant:
	var result: Variant = apply("postura", {"id": id}).get("result")
	return result if result is String else null

func _intensidad() -> float:
	var result: Variant = apply("intensidad_cafe").get("result")
	if result is float or result is int:
		return float(result)
	return 0.0

func _apto(id: String) -> bool:
	return _op_bool("apto", {"id": id})

func _estado_silla() -> String:
	var silla: Variant = state.get("silla08")
	return str(silla.get("estado", "")) if silla is Dictionary else ""

func _capuchinos_sig() -> String:
	var cups: Variant = state.get("capuchinos")
	if not cups is Array:
		return ""
	var parts := PackedStringArray()
	for cup: Variant in cups:
		parts.append(str(int(cup)))
	return ",".join(parts)

# ---------------------------------------------------------------------------------------------
# Dependencies helpers.
func _root(id: String) -> Node3D:
	if root_of.is_valid():
		var found: Variant = root_of.call(id)
		return found if found is Node3D else null
	if residents == null:
		return null
	return residents.get_node_or_null(NodePath(id)) as Node3D

func _talk_abierta() -> bool:
	return talk_open.is_valid() and talk_open.call() == true

func _cerrar_talk() -> void:
	if close_talk.is_valid():
		close_talk.call()

func _player() -> Vector2:
	if not player_pos.is_valid():
		return Vector2.ZERO
	return _to_vector2(player_pos.call())

func _next_rng() -> float:
	if rng.is_valid():
		return float(rng.call())
	return randf()

func _movimiento_reducido() -> bool:
	return reduced_motion.is_valid() and reduced_motion.call() == true

func _invalidate() -> void:
	if invalidate_cb.is_valid():
		invalidate_cb.call()
	invalidated.emit()

func _redraw() -> void:
	if redraw_cb.is_valid():
		redraw_cb.call()

## Source models.place(): placements follow state.postura() through the world op.
func _re_place() -> void:
	if re_place.is_valid():
		re_place.call()
		return
	if residents == null or not residents.has_method("sync") or state.is_empty():
		return
	if _removed_sprite != null and is_instance_valid(_removed_sprite) and _removed_sprite.get_parent() == null:
		residents.add_child(_removed_sprite)
	_removed_sprite = null
	var reply := apply("world")
	var result: Variant = reply.get("result")
	var presentation: Dictionary = state.duplicate(false)
	if result is Dictionary:
		presentation["poses"] = result.get("poses", {})
	residents.call("sync", presentation)

# ---------------------------------------------------------------------------------------------
# Chair geometry / collision swap (source restosSilla + sync + actualizarRestos).
func _build_restos() -> void:
	if _restos != null:
		return
	_restos = Node3D.new()
	_restos.name = DEBRIS_NAME
	var madera := StandardMaterial3D.new()
	madera.albedo_color = DEBRIS_WOOD
	madera.roughness = 1.0
	var oscuro := StandardMaterial3D.new()
	oscuro.albedo_color = DEBRIS_DARK
	oscuro.roughness = 1.0
	for spec: Array in DEBRIS_PIECES:
		var w := float(spec[3])
		var h := float(spec[4])
		var d := float(spec[5])
		var box := BoxMesh.new()
		box.size = Vector3(w, h, d)
		var piece := MeshInstance3D.new()
		piece.mesh = box
		piece.material_override = oscuro if w < 0.25 else madera
		piece.position = Vector3(chair_pivote.x + float(spec[0]), float(spec[1]), chair_pivote.y + float(spec[2]))
		# Three's Euler XYZ (Rx * Ry * Rz) for rotation.set(0, ry, rz).
		piece.rotation_order = EULER_ORDER_XYZ
		piece.rotation = Vector3(0.0, float(spec[6]), float(spec[7]))
		piece.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
		_restos.add_child(piece)

func restos_group() -> Node3D:
	return _restos

## World pivot of chair.pivote: chair node transform, else renovation offset, else base.
func pivot_world() -> Vector3:
	if chair_node != null and is_instance_valid(chair_node):
		return chair_node.global_transform * Vector3(chair_pivote.x, 0.0, chair_pivote.y)
	if renovation != null and renovation.has_method("offset"):
		var off: Variant = renovation.call("offset", "silla")
		if off is Vector3:
			return Vector3(chair_pivote.x + off.x, 0.0, chair_pivote.y + off.z)
	return Vector3(chair_pivote.x, 0.0, chair_pivote.y)

## The chair's current solid box as renovation would have moved it (yaw is always 0).
func chair_box() -> Array:
	var p := pivot_world()
	return [p.x, p.z, float(chair_base_solid[2]), float(chair_base_solid[3])]

func debris_volume() -> Array:
	return _debris

## Chair volume arrays currently present in solids (empty while the chair is broken).
func chair_solids() -> Array:
	var found: Array = []
	for slot: Variant in chair_solid_indices:
		var ref: Variant = _chair_refs.get(int(slot))
		var index := _index_in_solids(ref, true)
		if index < 0:
			index = _index_in_solids(chair_box(), false)
		if index >= 0:
			found.append(solids[index])
	return found

func _index_in_solids(box: Variant, identity: bool) -> int:
	if not box is Array:
		return -1
	for i in solids.size():
		if identity:
			if is_same(solids[i], box):
				return i
		elif _box_equal(solids[i], box):
			return i
	return -1

func _box_equal(a: Variant, b: Variant) -> bool:
	if not a is Array or not b is Array or a.size() < 4 or b.size() < 4:
		return false
	for i in 4:
		if absf(float(a[i]) - float(b[i])) > 1e-4:
			return false
	return true

func _take_chair_volumes() -> Array:
	var removed: Array = []
	var slots: Array = []
	for raw_slot: Variant in chair_solid_indices:
		slots.append(int(raw_slot))
	slots.sort()
	for k in range(slots.size() - 1, -1, -1):
		var slot := int(slots[k])
		var index := _index_in_solids(_chair_refs.get(slot), true)
		if index < 0:
			index = _index_in_solids(chair_box(), false)
		if index < 0:
			continue
		var vol: Array = solids[index]
		solids.remove_at(index)
		removed.push_front({"slot": slot, "vol": vol})
		_chair_refs.erase(slot)
	return removed

func _release_chair_solids() -> void:
	_removed_vols = _take_chair_volumes()
	solids.append(_debris)

func _restore_chair_solids() -> void:
	var index := _index_in_solids(_debris, true)
	if index < 0:
		index = _index_in_solids(_debris, false)
	if index >= 0:
		solids.remove_at(index)
	var pending: Array = _removed_vols
	_removed_vols = []
	for entry: Dictionary in pending:
		var vol: Array = entry["vol"]
		if _index_in_solids(vol, true) >= 0 or _index_in_solids(vol, false) >= 0:
			continue
		# Source pushes the volumes at the end; inserting at the original slot keeps
		# renovation's solidIndices valid for every other movable piece.
		var at := clampi(int(entry["slot"]), 0, solids.size())
		solids.insert(at, vol)

func _solids_has_debris() -> bool:
	return _index_in_solids(_debris, true) >= 0 or _index_in_solids(_debris, false) >= 0

func _reapply_broken_solids() -> void:
	# Native guard: renovation.gd rebuilds its 54 boxes on every sync, which would put the
	# chair box back and drop the debris volume. Re-apply the swap while silla08 is rota.
	var index := _index_in_solids(chair_box(), false)
	if index >= 0:
		solids.remove_at(index)
	if not _solids_has_debris():
		solids.append(_debris)

func _drop_pieces() -> void:
	if chair_node == null or not is_instance_valid(chair_node):
		return
	if _restos.get_parent() == null:
		chair_node.add_child(_restos)
	for piece: Variant in _piezas:
		if piece is Node and piece.get_parent() == chair_node:
			chair_node.remove_child(piece)

func _restore_pieces() -> void:
	if _restos.get_parent() != null:
		_restos.get_parent().remove_child(_restos)
	if chair_node == null or not is_instance_valid(chair_node):
		return
	for piece: Variant in _piezas:
		if piece is Node and piece.get_parent() == null:
			chair_node.add_child(piece)

func _actualizar_restos() -> void:
	if _silla_rota != true:
		return
	var pivot := pivot_world()
	_debris[0] = pivot.x
	_debris[1] = pivot.z

## Source sync(): café cup signature -> door.sync + invalidate; chair state -> swap solids.
func sync() -> void:
	if state.is_empty():
		return
	var ids := _capuchinos_sig()
	if ids != _firma_cafe:
		_firma_cafe = ids
		if door_sync.is_valid():
			door_sync.call()
		_invalidate()
	var roto := _estado_silla() == "rota"
	if roto == _silla_rota:
		if roto and not _solids_has_debris():
			_reapply_broken_solids()
		return
	_silla_rota = roto
	if roto:
		_drop_pieces()
		_release_chair_solids()
	else:
		_restore_pieces()
		_restore_chair_solids()
	if chair_node != null and is_instance_valid(chair_node):
		chair_node.force_update_transform()
	_invalidate()

# ---------------------------------------------------------------------------------------------
# Watch glitch (estelas) helpers.
func _root_material(root: Node3D) -> StandardMaterial3D:
	if root is MeshInstance3D:
		var mesh := root as MeshInstance3D
		if mesh.material_override is StandardMaterial3D:
			return mesh.material_override
		if mesh.mesh != null and mesh.mesh.surface_get_material(0) is StandardMaterial3D:
			return mesh.mesh.surface_get_material(0) as StandardMaterial3D
	return null

func _set_root_alpha(root: Node3D, value: float) -> void:
	var mat := _root_material(root)
	if mat == null:
		return
	if _mat_original == null:
		_mat_original = {"color": mat.albedo_color, "transparency": mat.transparency}
	if value >= 1.0:
		var saved: Dictionary = _mat_original
		mat.albedo_color = saved["color"]
		mat.transparency = saved["transparency"]
		_mat_original = null
		return
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	var color := mat.albedo_color
	color.a = value
	mat.albedo_color = color

func _estela_parent(root: Node3D) -> Node:
	var parent := root.get_parent()
	return parent if parent != null else self

func _new_estela() -> MeshInstance3D:
	var node := MeshInstance3D.new()
	node.name = ESTELA_NAME
	node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	node.extra_cull_margin = 4096.0
	var material := StandardMaterial3D.new()
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	material.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_DISABLED
	material.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	material.texture_repeat = false
	node.material_override = material
	return node

func _forma_estelas(root: Node3D, t: float, cantidad: int, opacidad: float, warp: float = 0.0) -> void:
	var root_mesh: Mesh = (root as MeshInstance3D).mesh if root is MeshInstance3D else null
	var root_mat := _root_material(root)
	var parent := _estela_parent(root)
	for i in 5:
		var node: MeshInstance3D = _estelas[i] if i < _estelas.size() else null
		if i >= cantidad:
			if node != null and node.get_parent() != null:
				node.get_parent().remove_child(node)
			continue
		if node == null:
			node = _new_estela()
			while _estelas.size() <= i:
				_estelas.append(null)
			_estelas[i] = node
		node.mesh = root_mesh
		var material: StandardMaterial3D = node.material_override
		material.albedo_texture = root_mat.albedo_texture if root_mat != null else null
		var tint: Color = ESTELA_COLORS[i % 2]
		tint.a = opacidad * (1.0 - 0.12 * i)
		material.albedo_color = tint
		node.position = root.position
		node.position.x += sin(t * 23.0 + i * 2.7) * (0.055 + i * 0.037 + warp * 0.45)
		node.position.z += cos(t * 18.0 + i * 2.7) * (0.035 + i * 0.011 + warp * 0.2)
		node.quaternion = root.quaternion * Quaternion(Vector3(0.0, 0.0, 1.0), warp * sin(t * 29.0 + i) * 0.15)
		node.scale = root.scale * Vector3(1.0 + warp * i * 0.28, maxf(0.13, 1.0 - warp * 0.73), 1.0)
		if node.get_parent() == null:
			parent.add_child(node, true)

func estela_nodes() -> Array:
	var found: Array = []
	for item: Variant in _estelas:
		if item is Node and item.get_parent() != null:
			found.append(item)
	return found

func limpiar_estelas() -> void:
	for item: Variant in _estelas:
		if item is Node and item.get_parent() != null:
			item.get_parent().remove_child(item)
	var root := _root(S)
	if _escala_original != null and root != null:
		root.scale = _escala_original
		_set_root_alpha(root, 1.0)
		_escala_original = null

func _deshacer_vibracion(root: Node3D) -> void:
	if _efecto_pos != null and root != null and root.position == _efecto_pos:
		if _posicion_original is Vector3:
			root.position = _posicion_original
	_efecto_pos = null

# ---------------------------------------------------------------------------------------------
# Camera framing (source encuadrar).
func _look_quat(target: Vector3) -> Quaternion:
	if camera == null:
		return Quaternion.IDENTITY
	var from := camera.global_position
	if from.distance_squared_to(target) < 1e-10:
		return camera.global_basis.get_rotation_quaternion()
	var basis := Transform3D(Basis.IDENTITY, from).looking_at(target, Vector3.UP).basis
	var parent := camera.get_parent()
	if parent is Node3D:
		basis = (parent as Node3D).global_transform.basis.inverse() * basis
	return basis.get_rotation_quaternion()

func _encuadrar(id: String, dt: float) -> void:
	if camera == null:
		return
	var root := _root(id)
	if root == null or root.get_parent() == null:
		return
	var destino := root.global_position + Vector3(0.0, 0.35, 0.0)
	if root.has_meta("head"):
		var head: Variant = root.get_meta("head")
		if head is Vector3:
			destino = root.global_transform * head
	if root.position.y < 0.2:
		destino = root.global_position + Vector3(0.0, 0.19, 0.0)
	camera.quaternion = camera.quaternion.slerp(_look_quat(destino), minf(1.0, dt * 7.0))
	_redraw()

# ---------------------------------------------------------------------------------------------
# Cinematic state machine (source arrancar / avanzar / tramo / espera / fijar / terminar).
func _guion(nombre: String) -> Array:
	var lines: Array = []
	for line: Dictionary in GUION.get(nombre, []):
		lines.append(line.duplicate())
	return lines

func _tramo(nombre: String, proximo: String) -> void:
	_fase["lina"] = true
	if request_scene.is_valid():
		var cb := func() -> void:
			_siguiente = proximo
		request_scene.call(CHANNEL, _guion(nombre), cb)
	else:
		_siguiente = proximo

func _espera(duracion: float, proximo: String) -> void:
	_fase["lina"] = false
	_fase["duracion"] = duracion
	_fase["proximo"] = proximo

func _fijar(planos: Dictionary) -> void:
	apply("silla_planos", {"planos": planos})
	_re_place()
	_invalidate()

func _arrancar(tipo: String) -> bool:
	if _scene_state != null:
		return false
	_mover_en = 0.0
	if clear_keys.is_valid():
		clear_keys.call()
	var inicio := Quaternion.IDENTITY
	if camera != null:
		inicio = camera.quaternion
	_scene_state = {"tipo": tipo, "inicio": inicio}
	_avanzar("sentado" if tipo == "switch" else "seSienta")
	return true

func bloquea() -> bool:
	return _scene_state != null

## Supports the field-based API: first use prepares the chair, refreshes state and syncs.
func _ensure_ready() -> void:
	if _bound:
		return
	if state.is_empty():
		refresh_state()
	_prepare_chair()
	_bound = true
	sync()

func terminar() -> void:
	if _scene_state == null:
		return
	if _talk_abierta():
		_cerrar_talk()
	limpiar_estelas()
	apply("silla_planos", {"planos": null})
	# Sale por su cuenta: no hay un segundo actor, sólo cambia su pose canónica.
	if str(_scene_state.get("tipo", "")) == "switch":
		var cafe: Variant = state.get("cafe08")
		if cafe is Dictionary and cafe.get("pos") == "cafeSilla":
			if not _forzar_pos_cafe("cafeSalon"):
				cafe["pos"] = "cafeSalon"
	_re_place()
	if camera != null and _scene_state.get("inicio") is Quaternion:
		camera.quaternion = _scene_state["inicio"]
	_scene_state = null
	_fase = null
	_siguiente = null
	save_requested.emit()
	_invalidate()

## Source posts a pose from state.cafe08.pos; the worker only moves it through mover_cafe.
## Picks the eligible destination with a synthetic rng draw so the rule state matches.
func _forzar_pos_cafe(objetivo: String) -> bool:
	var cafe: Variant = state.get("cafe08")
	if not cafe is Dictionary:
		return false
	if str(cafe.get("pos", "")) == objetivo:
		return true
	var estado_reply: Variant = apply("cafeina").get("result")
	var estado := str(estado_reply) if estado_reply is String else ""
	if estado != "maxima" and estado != "elevada":
		return false
	var actual := ""
	var cafe_now: Variant = state.get("cafe08")
	if cafe_now is Dictionary:
		actual = str(cafe_now.get("pos", ""))
	var sitios: Array = SITIOS_CAFE if estado == "maxima" else ["cafeSalon", "cafeTele", "cafeNevera"]
	var posibles: Array = []
	for raw: String in sitios:
		if raw == actual:
			continue
		if raw == "cafeSilla" and not _puede_ocupar_silla():
			continue
		posibles.append(raw)
	var idx := posibles.find(objetivo)
	if idx < 0:
		return false
	var value := (float(idx) + 0.5) / float(posibles.size())
	var reply := apply("mover_cafe", {"rng": [value]})
	if reply.get("ok", false) != true or reply.get("result") != true:
		return false
	var after: Variant = state.get("cafe08")
	return after is Dictionary and str(after.get("pos", "")) == objetivo

## Native mirror of silla08.mjs puedeOcuparSilla08() (only used to pick the wander rng).
func _puede_ocupar_silla() -> bool:
	if state.get("noche", false) == true or _estado_silla() != "intacta" or not _apto(P):
		return false
	var pablo: Variant = _postura(P)
	if pablo in ["mesa", "movil", "pabloSilla08"]:
		return false
	if _apto("gabri"):
		var gabri: Variant = _postura("gabri")
		if gabri in ["movil", "pabloSilla08"]:
			return false
	return true

func _avanzar(nombre: String) -> void:
	if _talk_abierta():
		_cerrar_talk()
	var mirar := S if str(_scene_state.get("tipo", "")) == "switch" else P
	_fase = {"nombre": nombre, "t": 0.0, "mirar": mirar}
	match nombre:
		"sentado":
			_tramo("sentado", "cruje")
		"cruje":
			fx.emit("arrastre")
			_tramo("cruje", "suelo")
		"suelo":
			if not _op_bool("romper_silla"):
				terminar()
				return
			fx.emit("door")
			_fijar({S: "cafeCaida", P: "pabloRestos08"})
			sync()
			save_requested.emit()
			_tramo("suelo", "silencio")
		"silencio":
			_fijar({S: "cafeCaida", P: "pabloEntra08"})
			_fase["mirar"] = P
			_espera(0.66, "pablo")
		"pablo":
			_fase["mirar"] = P
			_tramo("pablo", "pausa")
		"pausa":
			_espera(1.0, "distorsion")
		"distorsion":
			fx.emit("arrastre")
			_espera(0.46, "restos")
		"restos":
			limpiar_estelas()
			_fijar({S: "cafeCaida", P: "pabloRestos08"})
			var root := _root(S)
			if root != null and root.get_parent() != null:
				_removed_sprite = root
				root.get_parent().remove_child(root)
			_fase["mirar"] = P
			_espera(0.52, "fin")
		"seSienta":
			_fijar({P: "pabloSilla08"})
			_tramo("seSienta", "rotura")
		"rotura":
			if not _op_bool("caer_pablo_silla"):
				terminar()
				return
			fx.emit("door")
			_fijar({P: "pabloSuelo08"})
			sync()
			save_requested.emit()
			_espera(0.63, "fracaso")
		"fracaso":
			_tramo("fracaso", "fin")
		"fin":
			terminar()

## Source interactuar(id): parent calls this before opening a resident dialogue.
func interactuar(id: String) -> bool:
	_ensure_ready()
	if _scene_state != null:
		return false
	if not _op_bool("puede_romper_silla", {"id": id}):
		return false
	_deshacer_vibracion(_root(S))
	limpiar_estelas()
	return _arrancar("switch")

# ---------------------------------------------------------------------------------------------
# Per-tick loop (source tick).
func tick(dt: float, options: Dictionary = {}) -> bool:
	if not is_finite(dt) or dt < 0.0:
		return bloquea()
	var reposicion: bool = options.get("reposicion", true) == true
	var cinematica: bool = options.get("cinematica", true) == true
	_ensure_ready()
	sync()
	_actualizar_restos()
	_reloj += dt
	var root := _root(S)
	_deshacer_vibracion(root)
	if _scene_state != null:
		if _siguiente != null:
			var paso: Variant = _siguiente
			_siguiente = null
			_avanzar(str(paso))
		if _fase == null:
			return true
		_fase["t"] = float(_fase.get("t", 0.0)) + dt
		_encuadrar(str(_fase.get("mirar", S)), dt)
		if str(_fase.get("nombre", "")) == "distorsion" and root != null and root.get_parent() != null:
			var duracion := maxf(1e-6, float(_fase.get("duracion", 0.0)))
			var progreso := minf(1.0, float(_fase["t"]) / duracion)
			if not _movimiento_reducido():
				if _escala_original == null:
					_escala_original = root.scale
				root.scale = _escala_original
				_forma_estelas(root, _reloj, 5, 0.31 * (1.0 - progreso), progreso)
				root.scale.x *= 1.0 + progreso * 0.78
				root.scale.y *= 1.0 - progreso * 0.86
				_set_root_alpha(root, 1.0 - progreso)
		if _fase.get("lina", false) != true and float(_fase["t"]) >= float(_fase.get("duracion", 0.0)):
			_avanzar(str(_fase.get("proximo", "")))
		return true
	var pivot := pivot_world()
	if cinematica and not _talk_abierta() and _op_bool("puede_caer_pablo"):
		var player := _player()
		if Vector2(player.x - pivot.x, player.y - pivot.z).length() < 2.65:
			return _arrancar("gabri")
	var intensidad := _intensidad()
	var pos_actual: Variant = _postura(S)
	if (intensidad >= 0.75) != (_ultima_intensidad >= 0.75):
		_mover_en = 0.0
	_ultima_intensidad = intensidad
	if reposicion and not _talk_abierta() and root != null and root.get_parent() != null \
			and _apto(S) and state.get("noche", false) != true:
		_mover_en -= dt
		if intensidad > 0.0 and _mover_en <= 0.0 and str(pos_actual).begins_with("cafe"):
			_mover_en = (10.0 + _next_rng() * 10.0) if intensidad >= 0.75 else (24.0 + _next_rng() * 11.0)
			var anterior: Variant = null
			var cafe: Variant = state.get("cafe08")
			if cafe is Dictionary:
				anterior = cafe.get("pos")
			var reply := apply("mover_cafe", {"rng": [_next_rng()]})
			if reply.get("ok", false) == true and reply.get("result") == true:
				var candidata: Variant = _postura(S)
				var cand: Variant = POSES_S.get(candidata)
				if cand is Array:
					var player := _player()
					if Vector2(float(cand[0]) - player.x, float(cand[2]) - player.y).length() < 0.7 and anterior is String:
						if not _forzar_pos_cafe(str(anterior)):
							var moved: Variant = state.get("cafe08")
							if moved is Dictionary:
								moved["pos"] = anterior
		var nueva: Variant = _postura(S)
		var visible: Variant = _ultima_postura if _ultima_postura != null else pos_actual
		if postura_visible.is_valid():
			var placed: Variant = postura_visible.call(S)
			if placed is String:
				visible = placed
		if nueva != visible:
			_re_place()
			_invalidate()
		_ultima_postura = nueva
		pos_actual = nueva
	if intensidad <= 0.0 or state.get("noche", false) == true or root == null \
			or root.get_parent() == null or not str(pos_actual).begins_with("cafe") \
			or _movimiento_reducido():
		limpiar_estelas()
		return false
	_posicion_original = root.position
	var amplitud := 0.062 * intensidad if intensidad >= 0.75 else 0.018
	root.position.x += sin(_reloj * 47.0) * amplitud
	root.position.z += cos(_reloj * 57.0) * amplitud * 0.43
	_efecto_pos = root.position
	if intensidad >= 0.75:
		_forma_estelas(root, _reloj, 3 if sin(_reloj * 8.0) > 0.45 else 2, 0.30 * intensidad)
	else:
		limpiar_estelas()
	_redraw()
	return false

static func _to_vector2(value: Variant) -> Vector2:
	if value is Vector2:
		return value
	if value is Vector3:
		return Vector2(value.x, value.z)
	if value is Array and value.size() >= 2:
		return Vector2(float(value[0]), float(value[1]))
	return Vector2.ZERO
