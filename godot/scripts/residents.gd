extends Node3D
## Native two-sided resident cutouts. The mesh samples and textures come from figuras.js.
## `sync` accepts a partida snapshot plus `poses[id] = partida.postura(id)` for residents in casa.

const ASSETS := "res://assets/residents/"
const REACH := 2.14

var _data: Dictionary = {}
var _models: Dictionary = {}
var _active: Dictionary = {}
var _grids: Dictionary = {}
var _textures: Dictionary = {}
var _masks: Dictionary = {}
var _loaded := false

func sync(state: Dictionary) -> void:
	if not _loaded:
		_loaded = true
		var content: Variant = JSON.parse_string(FileAccess.get_file_as_string(ASSETS + "residents.json"))
		if content is Dictionary and content.get("format") == 1:
			_data = content
		else:
			push_error("Godot residents: missing or invalid generated asset catalog")
	if _data.is_empty():
		return
	_active.clear()
	var poses := _dict(state.get("poses"))
	var statuses := _dict(state.get("estados"))
	var events := _dict(state.get("seis"))
	var danger := _dict(_dict(state.get("persecucion")).get("activa"))
	var deaths: Variant = state.get("muertes")
	if deaths == null:
		deaths = [state.bolsa] if state.get("bolsa") is Dictionary else []
	for raw: Variant in _list(deaths):
		var death := _dict(raw)
		var id := str(death.get("id", ""))
		if not _data.residents.has(id) or id in _list(events.get("entregados")):
			continue
		var floor_spot := _list(death.get("suelo"))
		var cause: Variant = death.get("causa")
		if cause == "persecucion" and floor_spot.size() == 2 and _data.pursuit_bodies.has(id):
			var sample: Dictionary = _data.pursuit_bodies[id]
			_place(id, sample, {}, "pursuit", "dead", danger.is_empty(), Vector3(floor_spot[0], float(sample.position[1]), floor_spot[1]))
		elif cause == "alcohol" or id == "switchboy":
			_resident(id, death.get("pos", poses.get(id)), state, true, true, danger.is_empty())
	for raw: Variant in _list(state.get("casa")):
		if not raw is String or raw == danger.get("id") or not _data.residents.has(raw):
			continue
		var down: bool = statuses.get(raw) == "inconsciente"
		_resident(raw, poses.get(raw), state, down, false, danger.is_empty() and (down or not state.get("noche", false)))
	for id: String in _models:
		_models[id].visible = _active.has(id)

func _resident(id: String, pose: Variant, state: Dictionary, down: bool, dead: bool, actionable: bool) -> void:
	if down and id == "switchboy":
		pose = "tumbado"
	if not pose is String or not _data.residents[id].has(pose):
		return
	var spec: Dictionary = _data.residents[id][pose]
	var voice: bool = not down and state.get("speaking") == id
	var wine: bool = id == "maxim" and bool(state.get("vino", 0))
	var sample: Dictionary = spec.get("talk", spec.normal) if voice else spec.normal
	if down:
		sample = spec.get("wine_down", spec.get("down", spec.normal)) if wine else spec.get("down", spec.normal)
	elif id == "juan" and _dict(state.get("estados")).get(id) == "herido":
		sample = spec.get("wounded_talk" if voice else "wounded", sample)
	elif wine:
		sample = spec.get("wine_talk" if voice else "wine", sample)
	elif id == "pablo" and int(state.get("dia", 1)) % 4 == 3:
		sample = spec.get("formal_talk" if voice else "formal", sample)
	elif id == "gojo" and "aura" in _list(_dict(state.get("seis")).get("eventos")):
		sample = spec.get("aura_talk" if voice else "aura", sample)
	var tint := "dead" if dead else "down" if down else "night" if state.get("noche", false) else "day"
	_place(id, sample, _adjustment(state, spec.get("furniture", "")), "regular", tint, actionable)

func _adjustment(state: Dictionary, kind: String) -> Dictionary:
	if kind.is_empty() or not state.get("obra07") is Dictionary:
		return {}
	var data: Dictionary = _data.furniture[kind]
	var work: Dictionary = state.obra07
	var progress := int(work.get("informadas", 0))
	var moved: bool = data.mission < progress or (data.mission == progress and work.get("movida", false))
	var legacy: bool = kind == "silla" and 2 in _list(_dict(state.get("novedades062")).get("movidos"))
	if legacy:
		return {"delta": data.legacy_moved if moved else data.legacy}
	return {"delta": data.moved} if moved else {}

func _place(id: String, sample: Dictionary, adjustment: Dictionary, material_style: String,
		tint: String, actionable: bool, floor_position: Variant = null) -> void:
	var sprite: MeshInstance3D = _models.get(id)
	if sprite == null:
		sprite = MeshInstance3D.new()
		sprite.name = id
		sprite.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		sprite.material_override = StandardMaterial3D.new()
		add_child(sprite)
		_models[id] = sprite
	var grid := _grid(int(sample.shape), float(sample.crop))
	var material: StandardMaterial3D = sprite.material_override
	var style: Dictionary = _data.materials[material_style]
	var texture_key: String = sample.texture
	if not _textures.has(texture_key):
		_textures[texture_key] = load(ASSETS + _data.textures[texture_key])
	sprite.mesh = grid.mesh
	material.albedo_texture = _textures[texture_key]
	material.albedo_color = Color(style[tint])
	material.roughness = 1.0
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	material.alpha_scissor_threshold = float(style.alpha_scissor)
	material.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	material.texture_repeat = false
	material.shading_mode = BaseMaterial3D.SHADING_MODE_PER_PIXEL if material_style == "regular" else BaseMaterial3D.SHADING_MODE_UNSHADED
	material.emission_enabled = style.has("emission")
	if material.emission_enabled:
		material.emission = Color(style.emission)
	var position_in_house := _vec(sample.position) if floor_position == null else Vector3(floor_position)
	var angles := _vec(sample.rotation)
	if adjustment.has("delta"):
		var delta: Array = adjustment.delta
		var pivot := Vector3(_data.sofa_pivot[0], 0, _data.sofa_pivot[1])
		position_in_house = pivot + (position_in_house - pivot).rotated(Vector3.UP, float(delta[3])) + Vector3(delta[0], 0, delta[1])
		angles.y += float(delta[3])
	sprite.rotation_order = EULER_ORDER_YXZ
	sprite.rotation = angles
	sprite.scale = _vec(sample.scale)
	sprite.position = position_in_house
	if sample.has("head"):
		sprite.set_meta("head", _vec(sample.head))
	elif sprite.has_meta("head"):
		sprite.remove_meta("head")
	_active[id] = {"grid": grid, "texture": texture_key, "crop": float(sample.crop),
		"pick": int(style.alpha_pick), "actionable": actionable}

func _grid(index: int, crop: float) -> Dictionary:
	var key := Vector2(index, crop)
	if _grids.has(key):
		return _grids[key]
	var shape: Dictionary = _data.shapes[index]
	var w := int(shape.x)
	var h := int(shape.y)
	var depth: Array = shape.depth
	var vertices := PackedVector3Array()
	var normals := PackedVector3Array()
	var uv := PackedVector2Array()
	var triangles := PackedInt32Array()
	for row in h + 1:
		var v := float(row) / h
		for column in w + 1:
			var u := float(column) / w
			var z := 0.0
			if not depth.is_empty():
				match depth[0]:
					"x": z = depth[1][column]
					"y": z = depth[1][row]
					"xy": z = depth[1][row * (w + 1) + column]
			vertices.append(Vector3(u - 0.5, 0.5 - v, z))
			normals.append(Vector3.BACK)
			uv.append(Vector2(u, v * crop))
			if row < h and column < w:
				var a := row * (w + 1) + column
				var b := a + w + 1
				# Three's diagonal, with Godot's opposite triangle winding.
				triangles.append_array(PackedInt32Array([a, a + 1, b, b, a + 1, b + 1]))
	var arrays: Array = []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = vertices
	arrays[Mesh.ARRAY_NORMAL] = normals
	arrays[Mesh.ARRAY_TEX_UV] = uv
	arrays[Mesh.ARRAY_INDEX] = triangles
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	var result := {"mesh": mesh, "bounds": mesh.get_aabb().grow(0.001), "vertices": vertices, "triangles": triangles}
	_grids[key] = result
	return result

func target(from: Vector3, direction: Vector3) -> String:
	return target_hit(from, direction).get("id", "")

## Nearest opaque resident cutout within original reach (meters), or {}.
## Empty id with a distance is a visible but non-actionable occluder.
func target_hit(from: Vector3, direction: Vector3) -> Dictionary:
	if direction.is_zero_approx():
		return {}
	var to := from + direction.normalized() * REACH
	var distance := REACH + 0.0001
	var result := {}
	for id: String in _active:
		var sprite: MeshInstance3D = _models[id]
		if not sprite.is_visible_in_tree():
			continue
		var inverse := sprite.global_transform.affine_inverse()
		var near := inverse * from
		var far := inverse * to
		var data: Dictionary = _active[id]
		var grid: Dictionary = data.grid
		if grid.bounds.intersects_segment(near, far) == null:
			continue
		var vertices: PackedVector3Array = grid.vertices
		var triangles: PackedInt32Array = grid.triangles
		for i in range(0, triangles.size(), 3):
			var hit: Variant = Geometry3D.segment_intersects_triangle(near, far,
				vertices[triangles[i]], vertices[triangles[i+1]], vertices[triangles[i+2]])
			if hit == null:
				continue
			var traveled := from.distance_to(sprite.global_transform * Vector3(hit))
			if traveled >= distance or not _opaque(data, hit):
				continue
			distance = traveled
			result = {"id": id if data.actionable else "", "distance": distance}
	return result

func _opaque(data: Dictionary, hit: Vector3) -> bool:
	var key: String = data.texture
	if not _masks.has(key):
		var image: Image = _textures[key].get_image()
		image.resize(128, 128, Image.INTERPOLATE_BILINEAR)
		_masks[key] = image
	var mask: Image = _masks[key]
	var u := clampi(floori((hit.x + 0.5) * 128), 0, 127)
	var v := clampi(floori((0.5 - hit.y) * float(data.crop) * 128), 0, 127)
	return mask.get_pixel(u, v).a8 > int(data.pick)

static func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

static func _list(value: Variant) -> Array:
	return value if value is Array else []

static func _vec(value: Array) -> Vector3:
	return Vector3(value[0], value[1], value[2])
