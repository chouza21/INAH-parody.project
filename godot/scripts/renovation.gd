extends RefCounted
## Native view of the v0.8 renovation (obra07) presentation.
## The rules live in the Node worker (bridge/renovation.mjs); this script only
## mirrors the source transforms/solids and builds the preparation prop.

const PREP_SOLID := [1.01, -4.92, 0.35, 0.81]
const PREP_NAME := "RenovationPreparations"
const PREP_Z := -6.45
const PREP_LABEL := "Examinar los preparativos de Isma"
const PANEL_TITLE := "Encargo de Isma"
const PANEL_BODY := "Pulsa Enter para confirmar el cambio."
const MARGIN := 0.24
const REACH := 2.14
const SEATS := ["silla", "sofa"]
const TRANSFORM_KEYS := ["dx", "dz", "dy", "yaw"]

var solids: Array = []

var _bound := false
var _world: Node3D
var _baseline: Dictionary = {}
var _base_solids: Array = []
var _groups: Dictionary = {}
var _pivots: Dictionary = {}
var _solid_indices: Dictionary = {}
var _base_transforms: Dictionary = {}
var _handled_indices: Dictionary = {}
var _transforms: Dictionary = {}
var _action: Dictionary = {}
var _preparing := false
var _tv_broken := false
var _prep: Node3D
var _prep_aabb := AABB()

func bind(world: Node3D, baseline: Dictionary) -> bool:
	if world == null or not baseline.get("movable") is Dictionary or not baseline.get("solids") is Array:
		return false
	_world = world
	_baseline = baseline
	_base_solids.clear()
	for raw: Variant in baseline.solids:
		if not raw is Array or raw.size() < 4:
			return false
		_base_solids.append([float(raw[0]), float(raw[1]), float(raw[2]), float(raw[3])])
	_groups.clear()
	_pivots.clear()
	_solid_indices.clear()
	_base_transforms.clear()
	_handled_indices.clear()
	_transforms.clear()
	var movable: Dictionary = baseline.movable
	for raw_group: Variant in movable:
		var group := str(raw_group)
		var spec: Variant = movable[raw_group]
		if not spec is Dictionary:
			return false
		var node := world.find_child(group, true, false) as Node3D
		if node == null or _first_mesh(node) == null:
			return false
		_groups[group] = node
		var pivot: Array = spec.get("pivot", [0.0, 0.0])
		_pivots[group] = [float(pivot[0]), float(pivot[1])]
		var indices: Array = []
		for raw_index: Variant in spec.get("solidIndices", []):
			var index := int(raw_index)
			indices.append(index)
			_handled_indices[index] = true
		_solid_indices[group] = indices
		_base_transforms[group] = node.global_transform
		_transforms[group] = [0.0, 0.0, 0.0, 0.0]
	_build_preparations()
	solids.clear()
	for box: Array in _base_solids:
		solids.append([box[0], box[1], box[2], box[3]])
	_bound = true
	return true

func sync(view: Dictionary) -> bool:
	if not _bound or not view is Dictionary:
		return false
	var raw_transforms: Variant = view.get("transforms")
	if not raw_transforms is Dictionary:
		return false
	for group: String in _groups:
		if not raw_transforms.has(group):
			return false
		var raw: Variant = raw_transforms[group]
		if not raw is Array or raw.size() < 4:
			return false
	var raw_action: Variant = view.get("action")
	var action: Dictionary = {}
	if raw_action != null:
		if not raw_action is Dictionary:
			return false
		if not raw_action.get("id") is String or not raw_action.get("group") is String:
			return false
		var next_raw: Variant = raw_action.get("next")
		if not next_raw is Array or next_raw.size() < 4:
			return false
		var next: Array = []
		for i in 4:
			next.append(float(next_raw[i]))
		var action_group := str(raw_action.group)
		if not _groups.has(action_group):
			return false
		action = {
			"id": str(raw_action.id),
			"group": action_group,
			"instruction": str(raw_action.get("instruction", "")),
			"confirm": str(raw_action.get("confirm", "")),
			"next": next,
		}
	for group: String in _groups:
		var values: Array = raw_transforms[group]
		var t: Array = []
		for i in 4:
			t.append(float(values[i]))
		_transforms[group] = t
		_apply_group_transform(group)
	_action = action
	_preparing = view.get("preparing", false) == true
	_tv_broken = view.get("tv_broken", false) == true
	_rebuild_solids()
	if _prep != null:
		_prep.visible = _preparing
	return true

func offset(group: String) -> Vector3:
	if not _transforms.has(group):
		return Vector3.ZERO
	var t: Array = _transforms[group]
	return Vector3(float(t[0]), float(t[2]), float(t[1]))

func confirm(id: String, spot: Vector2, fridge_hits: Callable, resident_guard: Callable, commit: Callable) -> Dictionary:
	if not _bound:
		return {"ok": false, "reason": "unbound"}
	if _action.is_empty() or str(_action.get("id", "")) != id:
		return {"ok": false, "reason": "inactive"}
	var group := str(_action.get("group", ""))
	if not _groups.has(group):
		return {"ok": false, "reason": "inactive"}
	var next_raw: Array = _action.get("next", [])
	if next_raw.size() < 4:
		return {"ok": false, "reason": "inactive"}
	var prospective: Dictionary = {}
	for name: String in _transforms:
		var current: Array = _transforms[name]
		prospective[name] = [float(current[0]), float(current[1]), float(current[2]), float(current[3])]
	prospective[group] = [float(next_raw[0]), float(next_raw[1]), float(next_raw[2]), float(next_raw[3])]
	if _point_blocked(prospective, _preparing, spot):
		return {"ok": false, "reason": "blocked"}
	if fridge_hits.is_valid() and fridge_hits.call(spot) == true:
		return {"ok": false, "reason": "blocked"}
	if resident_guard.is_valid() and SEATS.has(id):
		var delta := _pivot_transform(group, prospective[group]) * _pivot_transform(group, _transforms[group]).affine_inverse()
		if resident_guard.call(spot, group, delta) == true:
			return {"ok": false, "reason": "blocked"}
	if not commit.is_valid() or commit.call(id) != true:
		return {"ok": false, "reason": "rejected"}
	_transforms[group] = prospective[group]
	_action = {}
	_apply_group_transform(group)
	_rebuild_solids()
	return {"ok": true, "id": id, "group": group}

func target_hit(from: Vector3, direction: Vector3) -> Dictionary:
	if not _bound or direction.is_zero_approx():
		return {}
	var reach := from + direction.normalized() * REACH
	var best := REACH + 0.0001
	var result := ""
	if not _action.is_empty():
		var group := str(_action.get("group", ""))
		if _groups.has(group):
			var distance := _group_hit_distance(_groups[group], from, reach)
			if distance < best:
				best = distance
				result = "renovation:" + str(_action.get("id", ""))
	if _preparing and _prep != null and _prep.visible:
		var hit: Variant = _prep_aabb.intersects_segment(from, reach)
		if hit != null:
			var distance := from.distance_to(hit)
			if distance < best:
				best = distance
				result = "renovation:preparativos"
	if result.is_empty():
		return {}
	return {"id": result, "distance": best}

func occupant_hits(residents: Variant, poses: Dictionary, point: Vector2, group: String, delta: Transform3D) -> bool:
	if residents == null or not residents is Node:
		return false
	var node := residents as Node
	var raw_active: Variant = node.get("_active")
	if not raw_active is Dictionary or raw_active.is_empty():
		return false
	var active: Dictionary = raw_active
	var raw_data: Variant = node.get("_data")
	var data: Dictionary = raw_data if raw_data is Dictionary else {}
	for child in node.get_children():
		if not child is MeshInstance3D or not child.visible:
			continue
		var id := str(child.name)
		if not active.has(id):
			continue
		var pose: Variant = poses.get(id)
		if not pose is String:
			continue
		if not data.has("residents") or not data.residents.has(id) or not data.residents[id].has(pose):
			continue
		var spec: Dictionary = data.residents[id][pose]
		if str(spec.get("furniture", "")) != group:
			continue
		var entry: Dictionary = active[id]
		var grid: Dictionary = entry.get("grid", {})
		if grid.is_empty() or not grid.has("bounds"):
			continue
		var bounds: AABB = grid.bounds
		var moved: Transform3D = delta * (child as Node3D).global_transform
		var min_x := INF
		var max_x := -INF
		var min_z := INF
		var max_z := -INF
		for corner in 8:
			var local := bounds.position + Vector3(
				bounds.size.x if corner & 1 else 0.0,
				bounds.size.y if corner & 2 else 0.0,
				bounds.size.z if corner & 4 else 0.0)
			var world := moved * local
			min_x = minf(min_x, world.x)
			max_x = maxf(max_x, world.x)
			min_z = minf(min_z, world.z)
			max_z = maxf(max_z, world.z)
		if point.x > min_x - 0.2 and point.x < max_x + 0.2 and point.y > min_z - 0.2 and point.y < max_z + 0.2:
			return true
	return false

## Integration helpers -------------------------------------------------------

func instruction() -> String:
	return str(_action.get("instruction", ""))

func confirm_label() -> String:
	return str(_action.get("confirm", ""))

func label_for(id: String) -> String:
	if id == "renovation:preparativos":
		return PREP_LABEL
	if not _action.is_empty() and id == "renovation:" + str(_action.get("id", "")):
		return instruction()
	return ""

func panel() -> Dictionary:
	if _action.is_empty():
		return {}
	return {"title": PANEL_TITLE, "heading": instruction(), "body": PANEL_BODY, "confirm": confirm_label()}

func action() -> Dictionary:
	return _action.duplicate(true)

func is_preparing() -> bool:
	return _preparing

func tv_broken() -> bool:
	return _tv_broken

func preparations() -> Node3D:
	return _prep

## Internal helpers ---------------------------------------------------------

func _apply_group_transform(group: String) -> void:
	var node: Node3D = _groups.get(group)
	if node == null:
		return
	node.global_transform = _pivot_transform(group, _transforms[group]) * _base_transforms[group]

func _pivot_transform(group: String, t: Array) -> Transform3D:
	var pivot: Array = _pivots[group]
	var pivot_point := Vector3(float(pivot[0]), 0.0, float(pivot[1]))
	var yaw := float(t[3])
	var basis := Basis(Vector3.UP, yaw)
	var translation := pivot_point + Vector3(float(t[0]), float(t[2]), float(t[1]))
	return Transform3D(basis, translation) * Transform3D(Basis.IDENTITY, -pivot_point)

func _mover_punto(x: float, z: float, pivot_x: float, pivot_z: float, dx: float, dz: float, yaw: float) -> Array:
	var c := cos(yaw)
	var s := sin(yaw)
	var a := x - pivot_x
	var b := z - pivot_z
	return [pivot_x + dx + c * a + s * b, pivot_z + dz - s * a + c * b]

func _mover_caja(box: Array, pivot_x: float, pivot_z: float, dx: float, dz: float, yaw: float) -> Array:
	var c := absf(cos(yaw))
	var s := absf(sin(yaw))
	var w := float(box[2]) - MARGIN
	var d := float(box[3]) - MARGIN
	var center := _mover_punto(float(box[0]), float(box[1]), pivot_x, pivot_z, dx, dz, yaw)
	return [center[0], center[1], w * c + d * s + MARGIN, w * s + d * c + MARGIN]

func _rebuild_solids() -> void:
	var count := _base_solids.size()
	var entries: Array = []
	for i in count:
		var base: Array = _base_solids[i]
		entries.append([base[0], base[1], base[2], base[3]])
	for group: String in _transforms:
		if not _solid_indices.has(group):
			continue
		var t: Array = _transforms[group]
		var pivot: Array = _pivots[group]
		for raw_index: Variant in _solid_indices[group]:
			var index := int(raw_index)
			if index < 0 or index >= count:
				continue
			var base: Array = _base_solids[index]
			entries[index] = _mover_caja(base, float(pivot[0]), float(pivot[1]),
				float(t[0]), float(t[1]), float(t[3]))
	var total := count + (1 if _preparing else 0)
	if solids.size() > total:
		solids.resize(total)
	else:
		while solids.size() < total:
			solids.append([])
	for i in count:
		solids[i] = entries[i]
	if _preparing:
		solids[count] = [float(PREP_SOLID[0]), float(PREP_SOLID[1]), float(PREP_SOLID[2]), float(PREP_SOLID[3])]

func _point_blocked(transforms: Dictionary, preparing: bool, point: Vector2) -> bool:
	var count := _base_solids.size()
	for group: String in _solid_indices:
		if not _groups.has(group):
			continue
		var indices: Array = _solid_indices[group]
		if indices.is_empty():
			continue
		var t: Array = transforms.get(group, [0.0, 0.0, 0.0, 0.0])
		var pivot: Array = _pivots[group]
		var pivot_x := float(pivot[0])
		var pivot_z := float(pivot[1])
		var dx := float(t[0])
		var dz := float(t[1])
		var yaw := float(t[3])
		var c := cos(yaw)
		var s := sin(yaw)
		for raw_index: Variant in indices:
			var index := int(raw_index)
			if index < 0 or index >= count:
				continue
			var base: Array = _base_solids[index]
			var held_x := float(base[2])
			var held_z := float(base[3])
			if absf(yaw) < 1e-9:
				var center := _mover_punto(float(base[0]), float(base[1]), pivot_x, pivot_z, dx, dz, yaw)
				if absf(float(center[0]) - point.x) < held_x and absf(float(center[1]) - point.y) < held_z:
					return true
			else:
				var qx := point.x - dx - pivot_x
				var qz := point.y - dz - pivot_z
				var local_x := c * qx - s * qz
				var local_z := s * qx + c * qz
				if absf(local_x - (float(base[0]) - pivot_x)) < held_x and absf(local_z - (float(base[1]) - pivot_z)) < held_z:
					return true
	for i in count:
		if _handled_indices.has(i):
			continue
		var base: Array = _base_solids[i]
		if absf(float(base[0]) - point.x) < float(base[2]) and absf(float(base[1]) - point.y) < float(base[3]):
			return true
	if preparing:
		if absf(float(PREP_SOLID[0]) - point.x) < float(PREP_SOLID[2]) and absf(float(PREP_SOLID[1]) - point.y) < float(PREP_SOLID[3]):
			return true
	return false

func _group_hit_distance(group_node: Node3D, from: Vector3, to: Vector3) -> float:
	var best := INF
	for item: Variant in _mesh_instances(group_node):
		var mesh_instance := item as MeshInstance3D
		if mesh_instance == null or not mesh_instance.is_visible_in_tree():
			continue
		var mesh: Mesh = mesh_instance.mesh
		if mesh == null:
			continue
		var transform: Transform3D = mesh_instance.global_transform
		var bounds: AABB = transform * mesh.get_aabb()
		if bounds.intersects_segment(from, to) == null:
			continue
		var faces := mesh.get_faces()
		for i in range(0, faces.size(), 3):
			var hit: Variant = Geometry3D.segment_intersects_triangle(from, to,
				transform * faces[i], transform * faces[i + 1], transform * faces[i + 2])
			if hit != null:
				best = minf(best, from.distance_to(hit))
	return best

func _first_mesh(node: Node) -> MeshInstance3D:
	if node is MeshInstance3D:
		return node
	for child in node.get_children():
		var found := _first_mesh(child)
		if found != null:
			return found
	return null

func _mesh_instances(node: Node) -> Array:
	var found: Array = []
	if node is MeshInstance3D:
		found.append(node)
	for child in node.get_children():
		found.append_array(_mesh_instances(child))
	return found

func _build_preparations() -> void:
	if _prep != null and is_instance_valid(_prep) and _prep.get_parent() != null:
		_prep.get_parent().remove_child(_prep)
	_prep = Node3D.new()
	_prep.name = PREP_NAME
	_prep.position = Vector3(0.0, 0.0, PREP_Z)
	_prep.visible = false
	_world.add_child(_prep)
	var mecha := "#8e3927"
	var wood := "#885337"
	var cream := "#e6d9bc"
	var iron := "#363537"
	var dark := "#492e26"
	var brass := "#ce9752"
	for i in 6:
		_prep_piece(1.114, 0.45 + i * 0.21, 1.09 + i * 0.17, 0.01, 0.018, 0.17, mecha)
		_prep_piece(1.114, 0.555 + i * 0.21, 1.175 + i * 0.17, 0.01, 0.21, 0.018, mecha)
	for i in 3:
		_prep_piece(1.065, 0.76, 1.94 + i * 0.104, 0.065, 1.52, 0.092, wood, -0.035)
	_prep_piece(1.09, 1.71, 1.31, 0.013, 0.46, 0.61, "#304d69")
	for z: float in [1.08, 1.54]:
		_prep_piece(1.08, 1.71, z, 0.01, 0.34, 0.008, cream)
	for i in 8:
		_prep_piece(1.08, 1.55 + i * 0.046, 1.31, 0.01, 0.006, 0.46, cream)
	_prep_piece(1.013, 0.129, 1.48, 0.21, 0.23, 0.47, "#923a24")
	_prep_piece(1.013, 0.215, 1.48, 0.22, 0.036, 0.48, iron)
	_prep_piece(1.013, 0.267, 1.48, 0.036, 0.045, 0.18, dark)
	_prep_piece(1.014, 0.06, 1.15, 0.095, 0.102, 0.091, brass)
	_prep_piece(1.014, 0.018, 1.04, 0.023, 0.006, 0.17, brass)
	_prep_aabb = _prep_bounds()

func _prep_piece(x: float, y: float, z: float, w: float, h: float, d: float, color: String, tilt: float = 0.0) -> void:
	var box := BoxMesh.new()
	box.size = Vector3(w, h, d)
	var material := StandardMaterial3D.new()
	material.albedo_color = Color(color)
	material.roughness = 0.9
	box.material = material
	var piece := MeshInstance3D.new()
	piece.mesh = box
	piece.position = Vector3(x, y, z)
	if tilt != 0.0:
		piece.rotation.z = tilt
	_prep.add_child(piece)

func _prep_bounds() -> AABB:
	var result := AABB()
	var first := true
	var offset := Vector3(0.0, 0.0, PREP_Z)
	for child in _prep.get_children():
		if not child is MeshInstance3D:
			continue
		var piece := child as MeshInstance3D
		if piece.mesh == null:
			continue
		var local := piece.mesh.get_aabb()
		var xf := piece.transform
		var minimum := Vector3(INF, INF, INF)
		var maximum := Vector3(-INF, -INF, -INF)
		for corner in 8:
			var point := xf * (local.position + Vector3(
				local.size.x if corner & 1 else 0.0,
				local.size.y if corner & 2 else 0.0,
				local.size.z if corner & 4 else 0.0)) + offset
			minimum = Vector3(minf(minimum.x, point.x), minf(minimum.y, point.y), minf(minimum.z, point.z))
			maximum = Vector3(maxf(maximum.x, point.x), maxf(maximum.y, point.y), maxf(maximum.z, point.z))
		var box := AABB(minimum, maximum - minimum)
		if first:
			result = box
			first = false
		else:
			result = result.merge(box)
	# Include the source obstruction footprint so aiming at the prop is forgiving.
	var footprint := AABB(
		Vector3(float(PREP_SOLID[0]) - float(PREP_SOLID[2]), 0.0, float(PREP_SOLID[1]) - float(PREP_SOLID[3])),
		Vector3(float(PREP_SOLID[2]) * 2.0, 1.94, float(PREP_SOLID[3]) * 2.0))
	return result.merge(footprint)
