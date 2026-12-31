extends SceneTree

const WORLD_PATH := "res://native/world.gd"
var failures := 0


func _initialize() -> void:
	call_deferred("_run")


func _check(condition: bool, message: String) -> void:
	if not condition:
		failures += 1
		printerr("WORLD FAIL: ", message)


func _f32(values: Array) -> String:
	return Marshalls.raw_to_base64(PackedFloat32Array(values).to_byte_array())


func _i32(values: Array) -> String:
	return Marshalls.raw_to_base64(PackedInt32Array(values).to_byte_array())


func _pose(x: float = 0.0, y: float = 0.0, z: float = 0.0) -> Array:
	return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]


func _draws(world: Node) -> Array:
	return world.find_children("*", "GeometryInstance3D", true, false)


func _run() -> void:
	if not ResourceLoader.exists(WORLD_PATH):
		_check(false, "native World adapter missing")
		quit(1)
		return
	var script: Script = load(WORLD_PATH)
	if script == null or not script.can_instantiate():
		_check(false, "native World adapter must compile")
		quit(1)
		return
	var world: Node3D = script.new()
	root.add_child(world)
	_geometry_fixture(world)
	_delta_fixture(world)
	_material_fixture(world)
	_lens_and_lights_fixture(world)
	if DisplayServer.get_name() != "headless":
		await _pixel_fixture(world)
	var args := OS.get_cmdline_user_args()
	if args.size() > 0:
		await _exported_fixture(world, args[0], args[1] if args.size() > 1 else "")
	if failures == 0:
		print("WORLD_ADAPTER_PASS")
	quit(int(failures > 0))


func _geometry_fixture(world: Node3D) -> void:
	var indexed := {"p": _f32([0, 0, 0, 1, 0, 0, 0, 1, 0]),
		"n": _f32([0, 0, 1, 0, 0, 1, 0, 0, 1]),
		"uv": _f32([0, 0, 1, 0, 0, 1]), "i": _i32([0, 1, 2])}
	var unindexed := indexed.duplicate()
	unindexed.erase("i")
	world.call("apply_view", {
		"camera": {"matrix": _pose(1, 2, 3), "fov": 69, "near": 0.038, "far": 32},
		"geometries": {"indexed": indexed, "unindexed": unindexed},
		"materials": {"mat": {"color": [1, 0.25, 0]}},
		"meshes": [{"id": "first", "geometry": "indexed", "material": "mat", "matrix": _pose(2, 3, 4), "castShadow": true, "receiveShadow": true},
			{"id": "second", "geometry": "unindexed", "material": "mat", "matrix": _pose(-2, 3, 4)}],
	})
	var camera := world.get("camera") as Camera3D
	_check(camera != null and camera.current and camera.position == Vector3(1, 2, 3), "Three camera column-major translation intact")
	if camera != null:
		_check(is_equal_approx(camera.fov, 69) and is_equal_approx(camera.near, 0.038) and is_equal_approx(camera.far, 32), "camera lens and clips intact")
	var draws := _draws(world)
	_check(draws.size() == 2, "indexed and nonindexed Three meshes both have native draws")
	if draws.size() != 2:
		return
	for draw: MeshInstance3D in draws:
		var arrays := draw.mesh.surface_get_arrays(0)
		_check(arrays[Mesh.ARRAY_VERTEX] == PackedVector3Array([Vector3.ZERO, Vector3.RIGHT, Vector3.UP]), "positions remain unchanged")
		_check(arrays[Mesh.ARRAY_INDEX] == PackedInt32Array([0, 2, 1]), "Three CCW winding becomes Godot CW")
		_check(arrays[Mesh.ARRAY_NORMAL][0].dot(Vector3.BACK) > 0.99999, "winding change does not flip vertex normals")
	var first: MeshInstance3D = draws[0] if draws[0].position.x > 0 else draws[1]
	_check(first.position == Vector3(2, 3, 4), "world-space translation copied without axis remap")
	_check(first.cast_shadow == GeometryInstance3D.SHADOW_CASTING_SETTING_ON, "shadow-casting geometry enabled")


func _delta_fixture(world: Node3D) -> void:
	var first: MeshInstance3D
	for draw: MeshInstance3D in _draws(world):
		if draw.position.x > 0:
			first = draw
	if first == null:
		return
	var shared_mesh := first.mesh
	var shadows := {"id": "batch", "geometry": "indexed", "material": "mat", "matrix": _pose(8, 0, 0),
		"instances": [_pose(0, 1, 0), _pose(0, 2, 0)]}
	var solo := {"id": "first", "geometry": "indexed", "material": "mat", "matrix": _pose(3, 5, 6), "receiveShadow": true}
	world.call("apply_view", {"meshes": [solo, shadows]})
	var draws := _draws(world)
	_check(draws.size() == 2 and first in draws and first.mesh == shared_mesh, "full list removes missing mesh and reuses geometry and retained node")
	_check(first.position == Vector3(3, 5, 6), "existing mesh moves in place")
	var batch: MultiMeshInstance3D
	for draw: GeometryInstance3D in draws:
		if draw is MultiMeshInstance3D:
			batch = draw
	_check(batch != null, "InstancedMesh renders via a native MultiMesh")
	if batch == null:
		return
	var instanced := batch.multimesh
	_check(instanced.instance_count == 2 and instanced.mesh == shared_mesh, "instances share geometry")
	_check(batch.position == Vector3(8, 0, 0), "instanced parent has exported world matrix")
	# Dummy RenderingServer does not store individual MultiMesh transforms.
	if DisplayServer.get_name() != "headless":
		_check(instanced.get_instance_transform(1).origin == Vector3(0, 2, 0), "instance matrices stay local to exported parent")
	shadows["instances"] = [_pose(0, 3, 0)]
	world.call("apply_view", {"meshes": [shadows]})
	_check(_draws(world) == [batch] and batch.multimesh == instanced, "instance resource reused on count change")
	_check(instanced.instance_count == 1, "updated instance count takes effect")
	if DisplayServer.get_name() != "headless":
		_check(instanced.get_instance_transform(0).origin == Vector3(0, 3, 0), "updated instance transform takes effect")
	world.call("apply_view", {"meshes": []})
	_check(_draws(world).is_empty(), "empty live list removes all draws")


func _material_fixture(world: Node3D) -> void:
	var image := Image.create_empty(2, 2, false, Image.FORMAT_RGBA8)
	image.set_pixel(0, 0, Color.RED)
	image.set_pixel(1, 0, Color.TRANSPARENT)
	image.set_pixel(0, 1, Color.YELLOW)
	image.set_pixel(1, 1, Color.BLUE)
	var texture := {"png": Marshalls.raw_to_base64(image.save_png_to_buffer()), "repeat": [2, 3],
		"offset": [0.2, 0.4], "repeatEnabled": true}
	var cutout := {"color": [0.25, 0.5, 0.75], "alphaTest": 0.23, "doubleSided": true,
		"unlit": true, "texture": "sample"}
	var glass := {"color": [0.1, 0.1, 0.1], "transparent": true, "opacity": 0.35,
		"depthTest": false, "depthWrite": false, "side": 1, "emissive": [1, 0.3, 0.2], "emissiveIntensity": 0.7,
		"emissiveTexture": "sample", "fog": false}
	var entries := [
		{"id": "cut", "geometry": "indexed", "material": "cut", "matrix": _pose(1, 0, 0)},
		{"id": "glass", "geometry": "indexed", "material": "glass", "matrix": _pose(-1, 0, 0)},
	]
	world.call("apply_view", {"textures": {"sample": texture}, "materials": {"cut": cutout, "glass": glass}, "meshes": entries})
	var draws := _draws(world)
	if draws.size() != 2:
		_check(false, "material fixture created two draws")
		return
	var cut: MeshInstance3D = draws[0] if draws[0].position.x > 0 else draws[1]
	var transparent: MeshInstance3D = draws[0] if draws[0].position.x < 0 else draws[1]
	var material := cut.material_override as StandardMaterial3D
	var glass_material := transparent.material_override as StandardMaterial3D
	_check(material.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR and is_equal_approx(material.alpha_scissor_threshold, 0.23), "texture alpha cutoff maps to native alpha scissor")
	_check(material.shading_mode == BaseMaterial3D.SHADING_MODE_UNSHADED and material.cull_mode == BaseMaterial3D.CULL_DISABLED, "unlit double-sided Three material rendered as unlit two-sided")
	_check(material.albedo_color.srgb_to_linear().is_equal_approx(Color(0.25, 0.5, 0.75)), "Three linear material tint preserved")
	_check(material.albedo_texture != null and material.albedo_texture.get_size() == Vector2(2, 2), "PNG bytes create a texture")
	_check(material.texture_repeat and material.uv1_scale.is_equal_approx(Vector3(2, 3, 1)) and material.uv1_offset.is_equal_approx(Vector3(0.2, 0.4, 0)), "Three repeat and offset applied to exporter-normalized PNG space")
	var arrays := cut.mesh.surface_get_arrays(0)
	_check(arrays[Mesh.ARRAY_TEX_UV] == PackedVector2Array([Vector2.ZERO, Vector2.RIGHT, Vector2.DOWN]), "exporter's PNG is preflipped, so preserve raw Three UVs")
	_check(glass_material.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA and is_equal_approx(glass_material.albedo_color.a, 0.35), "transparent alpha blending with Three opacity")
	_check(glass_material.no_depth_test and glass_material.depth_draw_mode == BaseMaterial3D.DEPTH_DRAW_DISABLED and glass_material.cull_mode == BaseMaterial3D.CULL_FRONT, "depth disabled and BackSide culling preserved")
	_check(glass_material.emission_enabled and is_equal_approx(glass_material.emission_energy_multiplier, 0.7), "emissive material attributes applied")
	_check(glass_material.emission_texture == material.albedo_texture and glass_material.disable_fog, "emissive map reuses the shared PNG and material can opt out of fog")
	texture["flipY"] = true
	texture["repeatEnabled"] = false
	cutout["color"] = [0.15, 0.25, 0.35]
	world.call("apply_view", {"textures": {"sample": texture}, "materials": {"cut": cutout}, "meshes": entries})
	_check(cut.material_override == material and material.albedo_color.srgb_to_linear().is_equal_approx(Color(0.15, 0.25, 0.35)), "material update propagates without replacing draw material")
	_check(not material.texture_repeat and material.uv1_scale.is_equal_approx(Vector3(2, -3, 1)) and material.uv1_offset.is_equal_approx(Vector3(0.2, 0.6, 0)), "optional unnormalized PNG flipY is applied after repeat and offset")
	world.call("apply_view", {"meshes": []})


func _lens_and_lights_fixture(world: Node3D) -> void:
	var camera := world.get("camera") as Camera3D
	var lens := {"matrix": _pose(0, 0, 0), "near": 0.038, "far": 32, "fov": 69, "shiftX": 0.44}
	var env := {"background": [0.03, 0.05, 0.06], "fogColor": [0.01, 0.02, 0.03],
		"fogDensity": 0.053, "ambient": [0.6, 0.3, 0.2], "ambientEnergy": 0.75}
	var point := {"id": "lamp", "type": "point", "matrix": _pose(1, 2, 3), "color": [1, 0.5, 0.25],
		"intensity": 3.0, "range": 4.2, "decay": 1.65}
	var spot := {"id": "cone", "type": "spot", "matrix": _pose(0, 2.24, 0), "target": [0, 0, 0],
		"color": [1, 1, 1], "intensity": 6.0, "range": 5.0, "angle": 1.18, "castShadow": true}
	var directional := {"id": "dir", "type": "directional", "matrix": _pose(2, 0, 0),
		"target": [0, 0, 0], "color": [1, 1, 1], "intensity": 1.0, "castShadow": true}
	world.call("apply_view", {"camera": lens, "env": env, "lights": [point, spot, directional]})
	var projection := camera.get_camera_projection()
	_check(camera.projection == Camera3D.PROJECTION_FRUSTUM and is_equal_approx(projection.z.x, 0.44), "Three view crop is exact off-axis projection, not camera translation")
	_check(is_equal_approx(projection.y.y, 1.0 / tan(deg_to_rad(69 * 0.5))), "viewport shift preserves vertical field of view")
	var scene_env := camera.environment
	_check(scene_env != null and scene_env.background_color.srgb_to_linear().is_equal_approx(Color(0.03, 0.05, 0.06)), "linear background applied to native environment")
	_check(scene_env != null and scene_env.fog_enabled and scene_env.fog_light_color.srgb_to_linear().is_equal_approx(Color(0.01, 0.02, 0.03)), "fog enabled with Three color")
	_check(scene_env != null and scene_env.ambient_light_source == Environment.AMBIENT_SOURCE_COLOR and scene_env.ambient_light_energy > 0.0, "ambient lighting set from view")
	var omnis := world.find_children("*", "OmniLight3D", true, false)
	var spots := world.find_children("*", "SpotLight3D", true, false)
	var directs := world.find_children("*", "DirectionalLight3D", true, false)
	_check(omnis.size() == 1 and spots.size() == 1 and directs.size() == 1, "native light types mapped")
	if omnis.size() == 1 and spots.size() == 1 and directs.size() == 1:
		var omni: OmniLight3D = omnis[0]
		var cone: SpotLight3D = spots[0]
		var sun: DirectionalLight3D = directs[0]
		_check(omni.position == Vector3(1, 2, 3) and is_equal_approx(omni.omni_range, 4.2) and is_equal_approx(omni.omni_attenuation, 1.65), "point placement, cutoff and decay preserved")
		_check(cone.shadow_enabled and is_equal_approx(cone.spot_angle, rad_to_deg(1.18)) and (-cone.basis.z).is_equal_approx(Vector3.DOWN), "spotlight aims at Three target and casts shadows")
		_check(sun.shadow_enabled and (-sun.basis.z).is_equal_approx(Vector3.LEFT) and sun.directional_shadow_max_distance <= 32.0, "directional target and finite shadow cascades")
		point["intensity"] = 0
		world.call("apply_view", {"lights": [point]})
		_check(world.find_children("*", "Light3D", true, false) == [omni] and not omni.visible, "light removed and retained zero-intensity point switched off")
	lens.erase("shiftX")
	world.call("apply_view", {"camera": lens, "env": {"fogDensity": 0}, "lights": []})
	_check(camera.projection == Camera3D.PROJECTION_PERSPECTIVE and (scene_env == null or not scene_env.fog_enabled), "centered perspective and fog reset on new view")


func _pixel_fixture(world: Node3D) -> void:
	var png := Image.create_empty(2, 2, false, Image.FORMAT_RGBA8)
	png.set_pixel(0, 0, Color.BLUE)
	png.set_pixel(1, 0, Color.TRANSPARENT)
	png.set_pixel(0, 1, Color.RED)
	png.set_pixel(1, 1, Color.GREEN)
	var quad := {"p": _f32([-1, -1, -2, 1, -1, -2, 1, 1, -2, -1, 1, -2]),
		"n": _f32([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]),
		"uv": _f32([0, 0, 1, 0, 1, 1, 0, 1]), "i": _i32([0, 1, 2, 0, 2, 3])}
	var item := {"id": "pixels", "geometry": "quad", "material": "pixels", "matrix": _pose(), "receiveShadow": true}
	world.call("apply_view", {
		"camera": {"matrix": _pose(), "fov": 90, "near": 0.038, "far": 32}, "env": {"background": [0, 0, 0]},
		"geometries": {"quad": quad}, "meshes": [item],
		"materials": {"pixels": {"color": [1, 1, 1], "unlit": true, "alphaTest": 0.23, "texture": "pixels"}},
		"textures": {"pixels": {"png": Marshalls.raw_to_base64(png.save_png_to_buffer()), "magFilter": 1003, "generateMipmaps": false}},
	})
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	var actual := root.get_texture().get_image()
	var camera := world.get("camera") as Camera3D
	var red := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(-0.5, 0.5, -2))))
	var blue := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(-0.5, -0.5, -2))))
	var clear := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(0.5, -0.5, -2))))
	_check(red.r > 0.9 and red.b < 0.1 and blue.b > 0.9 and blue.r < 0.1, "GPU shows intended textured front surface and UV orientation")
	_check(clear.r + clear.g + clear.b < 0.05, "GPU alpha cutout exposes the background")
	world.call("apply_view", {"materials": {"pixels": {"color": [1, 1, 1]}}, "meshes": [item],
		"lights": [{"id": "pixelPoint", "type": "point", "matrix": _pose(0, 0, -1), "color": [1, 1, 1],
			"intensity": 1.0, "range": 10.0, "decay": 2.0}]})
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	actual = root.get_texture().get_image()
	var lit := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(0.0, 0.0, -2))))
	var expected := Color(1.0 / PI, 1.0 / PI, 1.0 / PI).linear_to_srgb()
	_check(absf(lit.r - expected.r) < 0.025, "center pixel matches Three Lambert point-light intensity (%s vs %s)" % [lit.r, expected.r])
	var blocker := {"p": _f32([-0.65, -0.25, -1.25, -0.15, -0.25, -1.25, -0.15, 0.25, -1.25, -0.65, 0.25, -1.25]),
		"n": quad["n"], "i": quad["i"]}
	world.call("apply_view", {"geometries": {"blocker": blocker},
		"meshes": [item, {"id": "blocker", "geometry": "blocker", "material": "pixels", "matrix": _pose(), "castShadow": true}],
		"lights": [{"id": "pixelSpot", "type": "spot", "matrix": _pose(-0.8, 0, -0.5), "target": [0, 0, -2],
			"color": [1, 1, 1], "intensity": 3.0, "range": 10.0, "angle": 1.1, "castShadow": true}]})
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	actual = root.get_texture().get_image()
	var shadow := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(0, 0, -2))))
	var unoccluded := actual.get_pixelv(Vector2i(camera.unproject_position(Vector3(0, 0.8, -2))))
	_check(shadow.r < 0.09 and unoccluded.r > 0.25, "GPU spotlight shadow darkens blocker projection (%s vs %s)" % [shadow.r, unoccluded.r])
	world.call("apply_view", {"lights": [], "meshes": []})


func _exported_fixture(world: Node3D, path: String, screenshot: String) -> void:
	var decoded: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if not decoded is Dictionary:
		_check(false, "worker snapshot fixture is not a view dictionary")
		return
	if decoded.has("view"):
		decoded = decoded["view"]
	var begin := Time.get_ticks_msec()
	world.call("apply_view", decoded)
	var elapsed := Time.get_ticks_msec() - begin
	var nodes := _draws(world)
	var draws := nodes.size()
	var lights := world.find_children("*", "Light3D", true, false).size()
	_check(draws == decoded["meshes"].size(), "every exported game mesh is a native draw")
	_check(lights == decoded["lights"].size(), "every exported game light is represented")
	var no_definitions := {"camera": decoded["camera"], "env": decoded["env"], "meshes": decoded["meshes"], "lights": decoded["lights"]}
	var delta_start := Time.get_ticks_usec()
	world.call("apply_view", no_definitions)
	var delta_us := Time.get_ticks_usec() - delta_start
	_check(_draws(world) == nodes, "incremental frame without definitions does not recreate any imported draw nodes")
	print("WORLD_EXPORT draws=", draws, " lights=", lights, " upload_ms=", elapsed, " unchanged_view_us=", delta_us)
	if not screenshot.is_empty() and DisplayServer.get_name() != "headless":
		await RenderingServer.frame_post_draw
		await RenderingServer.frame_post_draw
		var result := root.get_texture().get_image().save_png(screenshot)
		_check(result == OK, "live exported scene rendered to PNG")
