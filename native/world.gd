extends Node3D
## Native renderer for the Three scene snapshots described in docs/bridge.md.

const PlanarMirror := preload("res://native/mirror.gd")
var camera: Camera3D
var _mirror: Node
var _environment: Environment
var _env_def: Dictionary = {}
var _lights: Dictionary = {}
var _meshes: Dictionary = {}
var _geometries: Dictionary = {}
var _textures: Dictionary = {}
var _material_defs: Dictionary = {}
var _material_variants: Dictionary = {}


func _ready() -> void:
	_ensure_camera()


func apply_view(view: Dictionary) -> void:
	if view.is_empty():
		return
	_ensure_camera()
	if view.has("camera"):
		_apply_camera(view["camera"])
	if view.has("env") and view["env"] != _env_def:
		_apply_environment(view["env"])
	if view.has("lights"):
		_apply_lights(view["lights"])
	for key: String in view.get("geometries", {}):
		var mesh := _make_geometry(view["geometries"][key])
		if mesh != null:
			_geometries[key] = mesh
	var texture_updates: Dictionary = view.get("textures", {})
	for key: String in texture_updates:
		_update_texture(key, texture_updates[key])
	var material_updates: Dictionary = view.get("materials", {})
	for key: String in material_updates:
		_material_defs[key] = material_updates[key].duplicate()
	if not material_updates.is_empty() or not texture_updates.is_empty():
		for key: String in _material_variants:
			var def: Dictionary = _material_defs.get(key, {})
			if material_updates.has(key) or texture_updates.has(def.get("texture", "")) or texture_updates.has(def.get("emissiveTexture", "")):
				for material: StandardMaterial3D in _material_variants[key].values():
					_configure_material(material, def)
	if view.has("meshes"):
		_apply_meshes(view["meshes"])


func _ensure_camera() -> void:
	if camera != null:
		return
	camera = Camera3D.new()
	camera.name = "ThreeCamera"
	camera.keep_aspect = Camera3D.KEEP_HEIGHT
	camera.current = true
	_environment = Environment.new()
	_environment.background_mode = Environment.BG_COLOR
	_environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	_environment.ambient_light_sky_contribution = 0.0
	_environment.ambient_light_energy = 0.0
	camera.environment = _environment
	add_child(camera)


func _apply_camera(def: Dictionary) -> void:
	if def.has("matrix"):
		var pose := _transform(def["matrix"])
		if camera.transform != pose:
			camera.transform = pose
	var fov: float = def.get("fov", 69.0)
	var near: float = def.get("near", 0.038)
	var far: float = def.get("far", 32.0)
	# The producer emits an NDC shift. A full viewport spans two NDC units.
	var shift := 0.5 * Vector2(def.get("shiftX", 0.0), -def.get("shiftY", 0.0))
	var viewport := get_viewport().get_visible_rect().size
	var aspect := viewport.x / maxf(viewport.y, 1.0)
	if def.get("orthographic", false):
		var size: float = def.get("size", 1.0)
		camera.h_offset = shift.x * size * aspect
		camera.v_offset = shift.y * size
		camera.set_orthogonal(size, near, far)
		return
	if not is_zero_approx(camera.h_offset):
		camera.h_offset = 0.0
	if not is_zero_approx(camera.v_offset):
		camera.v_offset = 0.0
	if not shift.is_zero_approx():
		var size := 2.0 * near * tan(deg_to_rad(fov * 0.5))
		var offset := shift * size * Vector2(aspect, 1.0)
		if camera.projection != Camera3D.PROJECTION_FRUSTUM or not is_equal_approx(camera.size, size) or not camera.frustum_offset.is_equal_approx(offset) or not is_equal_approx(camera.near, near) or not is_equal_approx(camera.far, far):
			camera.set_frustum(size, offset, near, far)
	elif camera.projection != Camera3D.PROJECTION_PERSPECTIVE or not is_equal_approx(camera.fov, fov) or not is_equal_approx(camera.near, near) or not is_equal_approx(camera.far, far):
		camera.set_perspective(fov, near, far)


func _apply_environment(def: Dictionary) -> void:
	_env_def = def.duplicate()
	_environment.background_color = _color(def.get("background", [0, 0, 0]))
	_environment.ambient_light_color = _color(def.get("ambient", [0, 0, 0]))
	# Three's diffuse BRDF divides ambient irradiance by pi; Godot's ambient term doesn't.
	_environment.ambient_light_energy = maxf(def.get("ambientEnergy", 0.0), 0.0) / PI
	_environment.fog_light_color = _color(def.get("fogColor", [0, 0, 0]))
	var density: float = def.get("fogDensity", 0.0)
	var linear: bool = def.get("fogType", "exp2") == "linear"
	_environment.fog_enabled = linear or density > 0.0
	if _environment.fog_enabled:
		# Depth fog's smoothstep more closely tracks Three FogExp2 than exponential fog.
		# It is radial rather than axial in Blazium, most noticeable at screen edges.
		_environment.fog_mode = Environment.FOG_MODE_DEPTH
		_environment.fog_depth_begin = def.get("fogNear", 1.0) if linear else 0.0
		_environment.fog_depth_end = def.get("fogFar", 100.0) if linear else 1.7 / density
		_environment.fog_depth_curve = 1.0
		_environment.fog_density = 1.0 if linear else 0.97
		_environment.fog_sky_affect = 0.0


func _apply_lights(entries: Array) -> void:
	var live := {}
	for def: Dictionary in entries:
		var id: String = def["id"]
		var type: String = def["type"]
		var record: Dictionary = _lights.get(id, {})
		var light: Light3D = record.get("node")
		if light != null and record.get("type") != type:
			_remove_light(id)
			light = null
		if light == null:
			match type:
				"point": light = OmniLight3D.new()
				"spot": light = SpotLight3D.new()
				"directional": light = DirectionalLight3D.new()
				_: continue
			add_child(light)
			record = {"type": type, "node": light}
			_lights[id] = record
		live[id] = true
		if record.get("def") != def:
			_configure_light(light, def)
			record["def"] = def.duplicate()
		if light is DirectionalLight3D and not is_equal_approx(light.directional_shadow_max_distance, camera.far):
			light.directional_shadow_max_distance = camera.far
	for id: String in _lights.keys():
		if not live.has(id):
			_remove_light(id)


func _remove_light(id: String) -> void:
	var light: Light3D = _lights[id]["node"]
	remove_child(light)
	light.queue_free()
	_lights.erase(id)


func _configure_light(light: Light3D, def: Dictionary) -> void:
	var pose := _transform(def["matrix"]).orthonormalized()
	if not light is OmniLight3D and def.has("target"):
		var target: Array = def["target"]
		var aim := Vector3(target[0], target[1], target[2]) - pose.origin
		if not aim.is_zero_approx():
			# Vertical pendant spotlights are parallel to Y, so choose a non-collinear up.
			var up := Vector3.RIGHT if absf(aim.normalized().dot(Vector3.UP)) > 0.999 else Vector3.UP
			pose = pose.looking_at(pose.origin + aim, up)
	light.transform = pose
	light.light_color = _color(def.get("color", [1, 1, 1]))
	var energy: float = def.get("intensity", 1.0)
	light.visible = energy > 0.00001
	# Compatibility multiplies nonphysical direct-light energy by pi before Lambert shading.
	light.light_energy = maxf(energy, 0.0) / PI
	light.shadow_enabled = def.get("castShadow", false)
	light.shadow_bias = maxf(absf(def.get("shadowBias", -0.0006)) * 100.0, 0.015)
	light.shadow_normal_bias = maxf(def.get("shadowNormalBias", 0.018) * 10.0, 0.0)
	if light is DirectionalLight3D:
		light.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
		light.directional_shadow_blend_splits = true
		return
	var distance: float = def.get("range", 0.0)
	var radius := distance if distance > 0.0 else camera.far * 2.0
	var decay: float = def.get("decay", 2.0)
	if light is OmniLight3D:
		light.omni_range = radius
		light.omni_attenuation = decay
	elif light is SpotLight3D:
		light.spot_range = radius
		light.spot_attenuation = decay
		var angle := clampf(def.get("angle", PI / 3.0), 0.001, PI / 2.0 - 0.001)
		light.spot_angle = rad_to_deg(angle)
		var penumbra: float = def.get("penumbra", 0.68)
		# Match the midpoint of Three's cosine smoothstep using Godot's power-law cone.
		var rim := (1.0 - (cos(angle * (1.0 - penumbra)) + cos(angle)) * 0.5) / (1.0 - cos(angle))
		light.spot_angle_attenuation = clampf(log(clampf(rim, 0.01, 0.9999)) / log(0.5), 0.01, 4.0)


static func _transform(m: Array) -> Transform3D:
	return Transform3D(Vector3(m[0], m[1], m[2]), Vector3(m[4], m[5], m[6]),
		Vector3(m[8], m[9], m[10]), Vector3(m[12], m[13], m[14]))


static func _f32(value: String) -> PackedFloat32Array:
	return Marshalls.base64_to_raw(value).to_float32_array() if not value.is_empty() else PackedFloat32Array()


static func _vec3s(values: PackedFloat32Array) -> PackedVector3Array:
	var result := PackedVector3Array()
	result.resize(values.size() / 3)
	for i in result.size():
		var j := i * 3
		result[i] = Vector3(values[j], values[j + 1], values[j + 2])
	return result


static func _make_geometry(def: Dictionary) -> ArrayMesh:
	var vertices := _vec3s(_f32(def.get("p", "")))
	if vertices.is_empty():
		return null
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = vertices
	var normals := _vec3s(_f32(def.get("n", "")))
	if normals.size() == vertices.size():
		arrays[Mesh.ARRAY_NORMAL] = normals
	var uv := _f32(def.get("uv", ""))
	if uv.size() == 2 * vertices.size():
		var uvs := PackedVector2Array()
		uvs.resize(vertices.size())
		for i in vertices.size():
			uvs[i] = Vector2(uv[2 * i], uv[2 * i + 1])
		arrays[Mesh.ARRAY_TEX_UV] = uvs
	var c := _f32(def.get("c", ""))
	if c.size() == 3 * vertices.size():
		var colors := PackedColorArray()
		colors.resize(vertices.size())
		for i in vertices.size():
			var j := i * 3
			colors[i] = Color(c[j], c[j + 1], c[j + 2]).linear_to_srgb()
		arrays[Mesh.ARRAY_COLOR] = colors
	var indices := PackedInt32Array()
	var raw_indices: String = def.get("i", "")
	if raw_indices.is_empty():
		indices.resize(vertices.size() - vertices.size() % 3)
		for i in range(0, indices.size(), 3):
			indices[i] = i
			indices[i + 1] = i + 2
			indices[i + 2] = i + 1
	else:
		indices = Marshalls.base64_to_raw(raw_indices).to_int32_array()
		indices.resize(indices.size() - indices.size() % 3)
		for i in range(0, indices.size(), 3):
			var swap := indices[i + 1]
			indices[i + 1] = indices[i + 2]
			indices[i + 2] = swap
	if indices.is_empty():
		return null
	arrays[Mesh.ARRAY_INDEX] = indices
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	return mesh if mesh.get_surface_count() == 1 else null


static func _color(rgb: Array) -> Color:
	# Forward+ converts material/environment colors from sRGB back into linear.
	return Color(rgb[0], rgb[1], rgb[2]).linear_to_srgb()


func _update_texture(key: String, def: Dictionary) -> void:
	var previous: Dictionary = _textures.get(key, {})
	var texture: ImageTexture = previous.get("resource")
	var png: String = def.get("png", "")
	var mipmaps: bool = def.get("generateMipmaps", true)
	if not png.is_empty():
		var image := Image.new()
		if image.load_png_from_buffer(Marshalls.base64_to_raw(png)) != OK:
			push_warning("Could not load exported PNG texture %s" % key)
			return
		image.convert(Image.FORMAT_RGBA8)
		if mipmaps:
			image.generate_mipmaps()
		if texture != null and texture.get_size() == Vector2(image.get_size()) and previous.get("mipmaps") == mipmaps:
			texture.update(image)
		else:
			texture = ImageTexture.create_from_image(image)
	var repeat: Array = def.get("repeat", [1, 1])
	var offset: Array = def.get("offset", [0, 0])
	var flip_y: bool = def.get("flipY", false)
	var filter := BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS if mipmaps else BaseMaterial3D.TEXTURE_FILTER_LINEAR
	if def.get("magFilter", 1006) == 1003:
		filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST_WITH_MIPMAPS if mipmaps else BaseMaterial3D.TEXTURE_FILTER_NEAREST
	elif mipmaps and def.get("anisotropy", 1) > 1:
		filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	# Exported PNG rows already follow Three's sampling orientation unless explicitly flagged.
	_textures[key] = {"resource": texture, "mipmaps": mipmaps, "filter": filter,
		"repeat": def.get("repeatEnabled", false),
		"uv_scale": Vector3(repeat[0], -repeat[1] if flip_y else repeat[1], 1),
		"uv_offset": Vector3(offset[0], 1.0 - offset[1] if flip_y else offset[1], 0)}


func _configure_material(material: StandardMaterial3D, def: Dictionary) -> void:
	var tint := _color(def.get("color", [1, 1, 1]))
	tint.a = def.get("opacity", 1.0)
	material.albedo_color = tint
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED if def.get("unlit", false) else BaseMaterial3D.SHADING_MODE_PER_PIXEL
	material.diffuse_mode = BaseMaterial3D.DIFFUSE_LAMBERT
	material.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX if def.has("roughness") else BaseMaterial3D.SPECULAR_DISABLED
	material.roughness = def.get("roughness", 1.0)
	material.metallic = def.get("metalness", 0.0)
	var side: int = def.get("side", 0)
	material.cull_mode = BaseMaterial3D.CULL_DISABLED if side == 2 or def.get("doubleSided", false) else (BaseMaterial3D.CULL_FRONT if side == 1 else BaseMaterial3D.CULL_BACK)
	var alpha_test: float = def.get("alphaTest", 0.0)
	if alpha_test > 0.0:
		material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
		material.alpha_scissor_threshold = alpha_test
	else:
		material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA if def.get("transparent", false) else BaseMaterial3D.TRANSPARENCY_DISABLED
	material.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_ALWAYS if def.get("depthWrite", true) else BaseMaterial3D.DEPTH_DRAW_DISABLED
	material.no_depth_test = not def.get("depthTest", true)
	material.disable_fog = not def.get("fog", true)
	var emission := _color(def.get("emissive", [0, 0, 0]))
	material.emission_enabled = emission != Color.BLACK
	material.emission = emission
	material.emission_energy_multiplier = def.get("emissiveIntensity", 1.0)
	var emission_map: Dictionary = _textures.get(def.get("emissiveTexture", ""), {})
	material.emission_texture = emission_map.get("resource")
	material.emission_operator = BaseMaterial3D.EMISSION_OP_MULTIPLY if material.emission_texture != null else BaseMaterial3D.EMISSION_OP_ADD
	var texture: Dictionary = _textures.get(def.get("texture", ""), {})
	material.albedo_texture = texture.get("resource")
	material.texture_repeat = texture.get("repeat", false)
	material.texture_filter = texture.get("filter", BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS)
	material.uv1_scale = texture.get("uv_scale", Vector3.ONE)
	material.uv1_offset = texture.get("uv_offset", Vector3.ZERO)


func _get_material(key: String, has_colors: bool, receive_shadows: bool) -> StandardMaterial3D:
	if not _material_variants.has(key):
		_material_variants[key] = {}
	var variants: Dictionary = _material_variants[key]
	var variant := int(has_colors) | (int(receive_shadows) << 1)
	if not variants.has(variant):
		var def: Dictionary = _material_defs.get(key, {})
		var material := StandardMaterial3D.new()
		material.vertex_color_use_as_albedo = has_colors
		material.vertex_color_is_srgb = true
		material.disable_receive_shadows = not receive_shadows
		_configure_material(material, def)
		variants[variant] = material
	return variants[variant]


func _apply_meshes(entries: Array) -> void:
	var live := {}
	var mirror_active := false
	for entry: Dictionary in entries:
		var id: String = entry["id"]
		var mesh: ArrayMesh = _geometries.get(entry["geometry"])
		if mesh == null:
			continue
		live[id] = true
		var instanced := entry.has("instances")
		var record: Dictionary = _meshes.get(id, {})
		var node: GeometryInstance3D = record.get("node")
		if node != null and (node is MultiMeshInstance3D) != instanced:
			_remove_draw(id)
			node = null
		if node == null:
			if instanced:
				var batch := MultiMeshInstance3D.new()
				batch.multimesh = MultiMesh.new()
				batch.multimesh.transform_format = MultiMesh.TRANSFORM_3D
				node = batch
			else:
				node = MeshInstance3D.new()
			add_child(node)
			record = {"node": node}
			_meshes[id] = record
		if instanced:
			var batch := (node as MultiMeshInstance3D).multimesh
			if batch.mesh != mesh:
				batch.mesh = mesh
			var matrices: Array = entry["instances"]
			var previous: Array = record.get("instances", [])
			var resized := batch.instance_count != matrices.size()
			if resized:
				batch.instance_count = matrices.size()
			if resized or matrices != previous:
				for i in matrices.size():
					if resized or matrices[i] != previous[i]:
						batch.set_instance_transform(i, _transform(matrices[i]))
				record["instances"] = matrices.duplicate(true)
		else:
			var single := node as MeshInstance3D
			if single.mesh != mesh:
				single.mesh = mesh
		var has_colors := bool(mesh.surface_get_format(0) & Mesh.ARRAY_FORMAT_COLOR)
		var material := _get_material(entry["material"], has_colors, entry.get("receiveShadow", false))
		if node.material_override != material:
			node.material_override = material
		var shadow := GeometryInstance3D.SHADOW_CASTING_SETTING_ON if entry.get("castShadow", false) else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		if node.cast_shadow != shadow:
			node.cast_shadow = shadow
		var pose := _transform(entry["matrix"])
		if node.transform != pose:
			node.transform = pose
		if entry.has("mirrorSize") and not mirror_active:
			if _mirror == null:
				_mirror = PlanarMirror.new()
				add_child(_mirror)
			var dims: Array = entry["mirrorSize"]
			mirror_active = _mirror.reflect(node, camera, Vector2(dims[0], dims[1]), material.albedo_color)
	for id: String in _meshes.keys():
		if not live.has(id):
			_remove_draw(id)
	if not mirror_active and _mirror != null:
		_mirror.sleep()


func _remove_draw(id: String) -> void:
	var node: GeometryInstance3D = _meshes[id]["node"]
	remove_child(node)
	node.queue_free()
	_meshes.erase(id)
