extends SceneTree

var _errors: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func _expect(condition: bool, message: String) -> void:
	if not condition:
		_errors.append(message)

func _finish() -> void:
	for message: String in _errors:
		printerr("RESIDENT_FAILURE: ", message)
	if _errors.is_empty():
		print("LA_CASA_RESIDENTS_OK: imported art, original partida poses, transforms, visibility and alpha picking")
	quit(0 if _errors.is_empty() else 1)

func _test() -> void:
	var path := "res://scripts/residents.gd"
	if not ResourceLoader.exists(path):
		_expect(false, "missing native resident manager")
		_finish()
		return
	var manager: Variant = load(path).new()
	root.add_child(manager)
	var output: Array = []
	var exit_code := OS.execute("node", [ProjectSettings.globalize_path("res://tests/resident_state.mjs")], output, true)
	var fixture: Variant = JSON.parse_string(str(output[0])) if exit_code == 0 and not output.is_empty() else null
	if not fixture is Dictionary:
		_expect(false, "real partida fixture failed: %s" % [output])
		_finish()
		return
	manager.sync(fixture.sofa)
	var juan: MeshInstance3D = manager.get_node_or_null("juan")
	if juan == null or juan.material_override == null:
		_expect(false, "real partida did not produce Juan on the sofa")
		_finish()
		return
	var material: StandardMaterial3D = juan.material_override
	_expect(juan.visible and material.albedo_texture.resource_path.ends_with("/sofa.webp"), "Juan uses original sofa art")
	_expect(not material.texture_repeat, "cutout edge clamps instead of sampling opposite border")
	var height := 1.04 * material.albedo_texture.get_height() / material.albedo_texture.get_width()
	var sofa_position := Vector3(-4.81, 0.522, 2.4) + Basis.from_euler(Vector3(-0.58, PI / 2.0, 0)) * Vector3(0, height / 2.0, 0)
	_expect(juan.position.is_equal_approx(sofa_position), "seated pose translates along tilted local Y")
	_expect(juan.scale.is_equal_approx(Vector3(1.04, height, 1)), "scale preserves original WebP aspect")
	var ray_origin := juan.to_global(Vector3(0, 0, 1))
	var ray_dir := juan.to_global(Vector3.ZERO) - ray_origin
	_expect(manager.target(ray_origin, ray_dir) == "juan", "opaque torso is targetable")
	var hit: Dictionary = manager.target_hit(ray_origin, ray_dir)
	_expect(is_equal_approx(float(hit.get("distance", -1)), 1.0), "ray distance available for prop/wall occlusion")
	_expect(manager.target(juan.to_global(Vector3(0, 0, 2.3)), ray_dir).is_empty(), "original interaction range respected")
	var corner := juan.to_global(Vector3(-0.49, 0.49, 1))
	_expect(manager.target(corner, ray_dir).is_empty(), "transparent cutout is not targetable")
	var night: Dictionary = fixture.sofa.duplicate(true)
	night.noche = true
	manager.sync(night)
	_expect(juan.visible and manager.target(ray_origin, ray_dir).is_empty(), "awake resident is visible but not actionable at night")
	manager.sync(fixture.sofa_moved)
	var pivot := Vector3(-5.23, 0.0, 2.41)
	_expect(juan.position.is_equal_approx(pivot + (sofa_position - pivot).rotated(Vector3.UP, -PI / 90.0)), "resident follows source sofa rotation")
	manager.sync(fixture.floor)
	_expect(material.albedo_texture.resource_path.ends_with("/suelo.webp"), "unconscious Juan uses floor cutout")
	_expect(juan.position.is_equal_approx(Vector3(-4.25, 0.046, 4.49)), "centered floor pose is not raised by half its height")
	_expect(is_equal_approx(juan.rotation.x, -PI / 2.0), "floor pose lies flat")
	manager.sync(fixture.formal)
	var pablo: MeshInstance3D = manager.get_node_or_null("pablo")
	_expect(not juan.visible and pablo != null and pablo.visible, "presence follows casa and removes stale hit")
	_expect(manager.target(ray_origin, ray_dir).is_empty(), "hidden resident is not targetable")
	if pablo != null:
		_expect(pablo.material_override.albedo_texture.resource_path.ends_with("/pabloFormal.webp"), "source day selects Pablo's formal art")
		_expect(is_equal_approx(pablo.scale.x, 0.505), "formal width preserved")
		manager.sync(fixture.chase)
		_expect(not pablo.visible, "active pursuit suppresses ordinary resident pose")
		manager.sync(fixture.body)
		_expect(pablo.visible and pablo.position.is_equal_approx(Vector3(-0.5, 0.035, 1.4)), "pursuit body retains saved floor coordinates")
	manager.sync({"casa": ["juan", "pablo"], "poses": {"juan": "invalid"}})
	_expect(not juan.visible and (pablo == null or not pablo.visible), "invalid or missing pose hides resident without fallback coordinates")
	_asset_sweep(manager)
	_finish()

func _asset_sweep(manager: Node3D) -> void:
	var base := "res://assets/residents/"
	var data: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(base + "residents.json"))
	for filename: String in data.textures.values():
		var texture: Texture2D = load(base + filename)
		_expect(texture != null and texture.get_image().has_mipmaps(), "%s imports with mipmaps" % filename)
	for id: String in data.residents:
		for pose: String in data.residents[id]:
			manager.call("sync", {"casa": [id], "poses": {id: pose}})
			var mesh: MeshInstance3D = manager.get_node_or_null(id)
			var sample: Dictionary = data.residents[id][pose].normal
			if mesh == null or not mesh.visible:
				_expect(false, "%s/%s is missing" % [id, pose])
				continue
			var expected := Vector3(sample.position[0], sample.position[1], sample.position[2])
			_expect(mesh.position.is_equal_approx(expected), "%s/%s matches source position" % [id, pose])
			_expect(mesh.material_override.albedo_texture.resource_path.ends_with("/" + data.textures[sample.texture]),
				"%s/%s matches source texture" % [id, pose])
			var uv: PackedVector2Array = mesh.mesh.surface_get_arrays(0)[Mesh.ARRAY_TEX_UV]
			_expect(is_equal_approx(uv[-1].y, float(sample.crop)), "%s/%s matches source crop" % [id, pose])
