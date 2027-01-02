extends Node3D
## Native two-sided resident cutouts. The mesh samples and textures come from figuras.js.
## `sync` accepts a partida snapshot plus `poses[id] = partida.postura(id)` for residents in casa.

const ASSETS := "res://assets/residents/"
const REACH := 2.14
const CHAIR_POSES := ["cafeSilla", "cafeCaida", "pabloSilla08", "pabloSuelo08"]

var _data: Dictionary = {}
var _models: Dictionary = {}
var _active: Dictionary = {}
var _grids: Dictionary = {}
var _textures: Dictionary = {}
var _masks: Dictionary = {}
var _loaded := false
var _state: Dictionary = {}
var _social: Variant = null
var _variants: Dictionary = {}
var _variants_set := false
var _hidden: Dictionary = {}
var _talking: Dictionary = {}
var _expressions: Dictionary = {}
var _estados: Dictionary = {}
var _renovation_ref: Variant = null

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
	_state = state
	_rebuild(false)

## Re-place every resident from the last synced snapshot. Clears transient
## talk/expression state, like figuras.js place().
func place() -> void:
	if _data.is_empty():
		return
	_rebuild(false)

func _rebuild(preserve_runtime: bool) -> void:
	if _data.is_empty():
		return
	_active.clear()
	if not preserve_runtime:
		_talking.clear()
		_expressions.clear()
	for id: String in _data.residents:
		_estados[id] = "ausente"
	var state := _state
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
			_estados[id] = "muerto"
		elif cause == "alcohol" or id == "switchboy":
			_resident(id, death.get("pos", poses.get(id)), state, true, true, danger.is_empty())
	for raw: Variant in _list(state.get("casa")):
		if not raw is String or raw == danger.get("id") or not _data.residents.has(raw):
			continue
		var down: bool = statuses.get(raw) == "inconsciente"
		_resident(raw, poses.get(raw), state, down, false, danger.is_empty() and (down or not state.get("noche", false)))
	for id: String in _models:
		var sprite: MeshInstance3D = _models[id]
		sprite.visible = _active.has(id) and not _truth(_hidden.get(id, false))

func _resident(id: String, pose: Variant, state: Dictionary, down: bool, dead: bool, actionable: bool) -> void:
	var social: Dictionary = {}
	if not dead and _social is Dictionary:
		var raw_social: Variant = _social.get(id)
		if raw_social is Dictionary and raw_social.get("pose") is String and not str(raw_social.get("pose", "")).is_empty():
			social = raw_social
	var pose_name := ""
	if not social.is_empty():
		pose_name = str(social.get("pose"))
	elif pose is String:
		pose_name = pose
	if down and id == "switchboy":
		pose_name = "tumbado"
	var table: Dictionary = _dict(_data.residents.get(id))
	if table.is_empty():
		return
	if not table.has(pose_name):
		if not social.is_empty():
			if pose is String and table.has(pose):
				pose_name = pose
			elif not table.is_empty():
				pose_name = str(table.keys()[0])
			else:
				return
		else:
			return
	var base_spec: Dictionary = table[pose_name]
	var variant := _variant_for(id, down, dead)
	var spec: Dictionary = base_spec
	if not variant.is_empty() and base_spec.get("variantes") is Dictionary:
		var variants_dict: Dictionary = base_spec.get("variantes")
		if variants_dict.get(variant) is Dictionary:
			spec = variants_dict.get(variant)
	var voice: bool = not down and not dead and _is_talking(id)
	var wine: bool = id == "maxim" and _truth(state.get("vino", 0))
	var sample: Dictionary = spec.get("talk", spec.normal) if voice else spec.normal
	if down:
		sample = spec.get("wine_down", spec.get("down", spec.normal)) if wine else spec.get("down", spec.normal)
	else:
		var expression := str(_expressions.get(id, ""))
		var expresiones: Variant = spec.get("expresiones")
		if not expression.is_empty() and expresiones is Dictionary and expresiones.has(expression):
			sample = expresiones[expression]
		elif id == "juan" and _dict(state.get("estados")).get(id) == "herido":
			sample = spec.get("wounded_talk" if voice else "wounded", sample)
		elif wine:
			sample = spec.get("wine_talk" if voice else "wine", sample)
		elif id == "pablo" and int(state.get("dia", 1)) % 4 == 3:
			sample = spec.get("formal_talk" if voice else "formal", sample)
		elif id == "gojo" and "aura" in _list(_dict(state.get("seis")).get("eventos")):
			sample = spec.get("aura_talk" if voice else "aura", sample)
	var tint := "dead" if dead else "down" if down else "night" if state.get("noche", false) else "day"
	var position := _vec(sample.position)
	var angles := _vec(sample.rotation)
	var scale_vec := _vec(sample.scale)
	var head_value: Variant = null
	if sample.has("head"):
		head_value = _vec(sample.head)
	if not social.is_empty():
		var cfg: Variant = base_spec.get("config")
		var config: Dictionary = cfg if cfg is Dictionary else {}
		var width := scale_vec.x
		if social.get("width") != null:
			width = float(social.get("width"))
		if not is_zero_approx(scale_vec.x):
			scale_vec.y *= width / scale_vec.x
		scale_vec.x = width
		var yaw := angles.y
		if social.get("yaw") != null:
			yaw = float(social.get("yaw"))
		var tilt := angles.x
		if social.get("tilt") != null:
			tilt = float(social.get("tilt"))
		var roll := angles.z
		var centro := _truth(config.get("centro", false))
		if social.get("centro") != null:
			centro = _truth(social.get("centro"))
		var base_pos := position
		var social_base: Variant = social.get("base")
		var config_base: Variant = config.get("base")
		if social_base is Array and social_base.size() >= 3:
			base_pos = Vector3(float(social_base[0]), float(social_base[1]), float(social_base[2]))
		elif config_base is Array and config_base.size() >= 3:
			base_pos = Vector3(float(config_base[0]), float(config_base[1]), float(config_base[2]))
		angles = Vector3(tilt, yaw, roll)
		if not centro:
			base_pos += Basis.from_euler(angles, EULER_ORDER_YXZ) * Vector3(0.0, scale_vec.y / 2.0, 0.0)
		position = base_pos
		if social.get("cabeza") != null:
			var head_y := float(social.get("cabeza"))
			if head_value == null:
				head_value = Vector3(0.0, head_y, 0.0)
			else:
				var head_vec: Vector3 = head_value
				head_value = Vector3(head_vec.x, head_y, head_vec.z)
	else:
		var kind := str(spec.get("furniture", ""))
		if not kind.is_empty() and state.get("obra07") is Dictionary:
			var delta: Variant = _delta_for(kind, state)
			if delta is Array and delta.size() >= 4:
				var pivot := Vector3(float(_data.sofa_pivot[0]), 0.0, float(_data.sofa_pivot[1]))
				position = pivot + (position - pivot).rotated(Vector3.UP, float(delta[3])) + Vector3(float(delta[0]), 0.0, float(delta[1]))
				angles.y += float(delta[3])
		if state.get("obra07") is Dictionary and pose_name in CHAIR_POSES:
			position += _chair_offset(state)
	_place(id, sample, {}, "regular", tint, actionable, null,
		{"position": position, "rotation": angles, "scale": scale_vec, "head": head_value})
	_estados[id] = "muerto" if dead else "inconsciente" if down else "habla" if voice else "reposo"

func _delta_for(kind: String, state: Dictionary) -> Variant:
	if not _data.furniture.has(kind) or not state.get("obra07") is Dictionary:
		return null
	var data: Dictionary = _data.furniture[kind]
	var work: Dictionary = state.get("obra07")
	var progress := int(work.get("informadas", 0))
	var moved: bool = data.mission < progress or (data.mission == progress and work.get("movida", false))
	var legacy: bool = kind == "silla" and 2 in _list(_dict(state.get("novedades062")).get("movidos"))
	if legacy:
		return data.legacy_moved if moved else data.legacy
	return data.moved if moved else null

## Ground / sofa offsets mirror transformacionMuebleObra07 via exported furniture data.
## The chair (poses08) can also be fed by renovation.gd offset("silla") when set.
func _chair_offset(state: Dictionary) -> Vector3:
	if _renovation_ref != null and _renovation_ref.has_method("offset"):
		var offset: Variant = _renovation_ref.call("offset", "silla")
		if offset is Vector3:
			return offset
	var delta: Variant = _delta_for("silla", state)
	if delta is Array and delta.size() >= 4:
		return Vector3(float(delta[0]), float(delta[2]), float(delta[1]))
	return Vector3.ZERO

func _variant_for(id: String, down: bool, dead: bool) -> String:
	if id == "maxim" and _variant_active("maximSinKatana"):
		return "maximSinKatana"
	if id == "switchboy" and not down and not dead and _variant_active("switchboySinCascos"):
		return "switchboySinCascos"
	return ""

func _variant_active(flag: String) -> bool:
	if _variants_set:
		return _truth(_variants.get(flag, false))
	var state := _state
	var regalos := _dict(state.get("regalos08"))
	var objetos := _dict(state.get("objetos"))
	if flag == "maximSinKatana":
		return _truth(regalos.get("maxim")) or str(objetos.get("katana", "")) == "yo"
	if flag == "switchboySinCascos":
		var day: Variant = regalos.get("switchboy")
		return _truth(day) and int(day) == int(state.get("dia", 1))
	return false

## variantesRegalos08({maximSinKatana, switchboySinCascos}) setter. null returns
## to deriving the same flags from the synced save (regalos08/objetos/dia).
func set_variantes(variantes: Variant) -> void:
	if variantes == null:
		_variants_set = false
		_variants.clear()
	elif variantes is Dictionary:
		_variants_set = true
		_variants = {
			"maximSinKatana": variantes.get("maximSinKatana", false) == true,
			"switchboySinCascos": variantes.get("switchboySinCascos", false) == true,
		}
	place()

## Optional explicit renovation view (renovation.gd) for offset("silla").
func set_renovation(value: Variant) -> void:
	_renovation_ref = value
	place()

## Social-scene overrides: id -> {pose, base, yaw, width, optional cabeza/tilt/centro}.
## Pass null to clear and return everyone to their routine poses.
func set_social(poses: Variant) -> void:
	_social = null
	if poses is Dictionary:
		var copy: Dictionary = {}
		for key: Variant in poses:
			if poses[key] is Dictionary:
				copy[str(key)] = poses[key].duplicate(true)
		_social = copy
	place()

func hablar(id: String, on: bool, expresion: Variant = null) -> void:
	_talking[id] = on
	if on and expresion is String and not expresion.is_empty():
		_expressions[id] = expresion
	else:
		_expressions.erase(id)
	if _data.is_empty():
		return
	_rebuild(true)

func root_of(id: String) -> Node3D:
	if not _models.has(id):
		return null
	return _models[id] as Node3D

func visible_of(id: String) -> bool:
	if not _models.has(id):
		return false
	var sprite: MeshInstance3D = _models[id]
	return sprite.visible and sprite.is_visible_in_tree()

func set_hidden(id: String, hidden: bool) -> void:
	if hidden:
		_hidden[id] = true
	else:
		_hidden.erase(id)
	if _models.has(id):
		var sprite: MeshInstance3D = _models[id]
		sprite.visible = _active.has(id) and not _truth(_hidden.get(id, false))

func estado_of(id: String) -> String:
	return str(_estados.get(id, "ausente"))

func _is_talking(id: String) -> bool:
	if _talking.has(id):
		return _truth(_talking[id])
	return str(_state.get("speaking", "")) == id

func _place(id: String, sample: Dictionary, adjustment: Dictionary, material_style: String,
		tint: String, actionable: bool, floor_position: Variant = null, placement: Dictionary = {}) -> void:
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
	var position_in_house: Vector3
	var angles: Vector3
	var scale_vec: Vector3
	var head_value: Variant = null
	if placement.has("position"):
		position_in_house = _vector(placement.get("position"))
		angles = _vector(placement.get("rotation"))
		scale_vec = _vector(placement.get("scale"))
		head_value = placement.get("head")
	else:
		position_in_house = _vec(sample.position) if floor_position == null else Vector3(floor_position)
		angles = _vec(sample.rotation)
		scale_vec = _vec(sample.scale)
		if sample.has("head"):
			head_value = _vec(sample.head)
		if adjustment.has("delta"):
			var delta: Array = adjustment.delta
			var pivot := Vector3(_data.sofa_pivot[0], 0, _data.sofa_pivot[1])
			position_in_house = pivot + (position_in_house - pivot).rotated(Vector3.UP, float(delta[3])) + Vector3(delta[0], 0, delta[1])
			angles.y += float(delta[3])
	sprite.rotation_order = EULER_ORDER_YXZ
	sprite.rotation = angles
	sprite.scale = scale_vec
	sprite.position = position_in_house
	if head_value != null:
		sprite.set_meta("head", head_value)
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

static func _truth(value: Variant) -> bool:
	if value is bool:
		return value
	if value is int:
		return value != 0
	if value is float:
		return not is_zero_approx(value)
	return false

static func _vector(value: Variant) -> Vector3:
	if value is Vector3:
		return value
	if value is Array and value.size() >= 3:
		return Vector3(float(value[0]), float(value[1]), float(value[2]))
	return Vector3.ZERO
