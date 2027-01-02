extends SceneTree

var _errors: PackedStringArray = []

class FakeRenovation extends RefCounted:
	var offset_value: Vector3 = Vector3.ZERO
	func offset(_group: String) -> Vector3:
		return offset_value

func _initialize() -> void:
	call_deferred("_test")

func _expect(condition: bool, message: String) -> void:
	if not condition:
		_errors.append(message)

func _finish() -> void:
	for message: String in _errors:
		printerr("RESIDENTS08_FAILURE: ", message)
	if _errors.is_empty():
		print("LA_CASA_RESIDENTS08_OK: 0.8 poses, expressions, gift variants, chair transform and social API")
	quit(0 if _errors.is_empty() else 1)

func _texture(sprite: MeshInstance3D) -> String:
	if sprite == null or sprite.material_override == null:
		return ""
	var material: StandardMaterial3D = sprite.material_override
	if material.albedo_texture == null:
		return ""
	return material.albedo_texture.resource_path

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
	var data: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://assets/residents/residents.json"))

	# Viego 0.8 poses and expressions.
	manager.sync(fixture.viego_pasillo)
	var viego: MeshInstance3D = manager.root_of("viego")
	_expect(viego != null and manager.visible_of("viego"), "Viego is placed in pasillo")
	_expect(_texture(viego).ends_with("/viego4.webp"), "pasillo uses viego4 art")
	_expect(manager.estado_of("viego") == "reposo", "Viego starts at rest")
	manager.hablar("viego", true, "viego2")
	_expect(_texture(viego).ends_with("/viego2.webp"), "expression viego2 switches texture")
	_expect(manager.estado_of("viego") == "habla", "speaking estado")
	manager.hablar("viego", true, "viego5")
	_expect(_texture(viego).ends_with("/viego5.webp"), "expression viego5 switches texture")
	manager.hablar("viego", true, "unknown")
	_expect(_texture(viego).ends_with("/viego4.webp"), "unknown expression falls back to pose map")
	manager.hablar("viego", false)
	_expect(_texture(viego).ends_with("/viego4.webp") and manager.estado_of("viego") == "reposo",
		"talking off restores pose art")
	manager.sync(fixture.viego_alt)
	_expect(_texture(manager.root_of("viego")).ends_with("/viego4B.webp"), "pasilloAlt uses viego4B")
	manager.sync(fixture.viego_estanteria)
	_expect(_texture(manager.root_of("viego")).ends_with("/viego3.webp"), "estanteria uses viego3")

	# maxim cuartoMaxim08 pose.
	manager.sync(fixture.maxim_cuarto)
	var maxim: MeshInstance3D = manager.root_of("maxim")
	_expect(maxim != null and manager.visible_of("maxim"), "Maxim placed in cuartoMaxim08")
	var cuarto: Dictionary = data.residents.maxim.cuartoMaxim08.normal
	_expect(_texture(maxim).ends_with("/muro.webp"), "cuartoMaxim08 inherits muro art")
	_expect(maxim.position.is_equal_approx(Vector3(cuarto.position[0], cuarto.position[1], cuarto.position[2])),
		"cuartoMaxim08 position")
	_expect(is_equal_approx(maxim.rotation.y, float(cuarto.rotation[1])), "cuartoMaxim08 yaw")

	# Switchboy cafe poses and the 0.8 chair transform for poses08 chair occupants.
	manager.sync(fixture.switch_maxima)
	var sw: MeshInstance3D = manager.root_of("switchboy")
	_expect(sw != null and manager.visible_of("switchboy"), "Switchboy placed in cafeSilla")
	_expect(_texture(sw).ends_with("/cascosCompleto07.webp"), "cafeSilla seated art")
	var chair_normal: Dictionary = data.residents.switchboy.cafeSilla.normal
	var chair_state: Dictionary = fixture.switch_maxima.duplicate(true)
	chair_state["obra07"] = {"informadas": 2}
	manager.sync(chair_state)
	var delta: Array = data.furniture.silla.moved
	var moved_expected := Vector3(chair_normal.position[0], chair_normal.position[1], chair_normal.position[2]) + Vector3(delta[0], delta[2], delta[1])
	_expect(sw.position.is_equal_approx(moved_expected), "cafeSilla follows moved silla from obra07")
	var fake := FakeRenovation.new()
	fake.offset_value = Vector3(0.1, 0.0, -0.2)
	manager.set_renovation(fake)
	var fake_expected := Vector3(chair_normal.position[0], chair_normal.position[1], chair_normal.position[2]) + fake.offset_value
	_expect(sw.position.is_equal_approx(fake_expected), "cafeSilla accepts renovation.offset('silla')")
	manager.set_renovation(null)
	manager.sync(fixture.switch_maxima)
	_expect(sw.position.is_equal_approx(Vector3(chair_normal.position[0], chair_normal.position[1], chair_normal.position[2])),
		"without obra07 the chair stays at its source position")
	manager.sync(fixture.cafe_caida)
	var fallen: MeshInstance3D = manager.root_of("switchboy")
	var fall_normal: Dictionary = data.residents.switchboy.cafeCaida.normal
	_expect(fallen != null and _texture(fallen).ends_with("/switchSuelo.webp"), "cafeCaida uses switchSuelo")
	_expect(is_equal_approx(fallen.rotation.x, float(fall_normal.rotation[0])), "cafeCaida lies flat")
	manager.sync(fixture.pablo_silla)
	var pablo_chair: Dictionary = fixture.pablo_silla.duplicate(true)
	pablo_chair["obra07"] = {"informadas": 2}
	manager.sync(pablo_chair)
	var pablo: MeshInstance3D = manager.root_of("pablo")
	var pablo_normal: Dictionary = data.residents.pablo.pabloSilla08.normal
	var pablo_delta: Array = data.furniture.silla.moved
	var pablo_expected := Vector3(pablo_normal.position[0], pablo_normal.position[1], pablo_normal.position[2]) + Vector3(pablo_delta[0], pablo_delta[2], pablo_delta[1])
	_expect(pablo != null and pablo.position.is_equal_approx(pablo_expected), "pabloSilla08 follows moved silla")
	manager.sync(fixture.pablo_suelo)
	_expect(_texture(manager.root_of("pablo")).ends_with("/pasillo.webp"), "pabloSuelo08 uses pasillo art")

	# Gift variants: derived from the synced save and explicit variantesRegalos08 setter.
	manager.sync(fixture.gift_maxim)
	maxim = manager.root_of("maxim")
	_expect(_texture(maxim).ends_with("/maximSinKatana08.webp"), "received katana shows maximSinKatana08")
	manager.set_variantes({"maximSinKatana": false})
	_expect(_texture(maxim).ends_with("/muro.webp"), "explicit variantes setter can disable maximSinKatana")
	manager.set_variantes({"maximSinKatana": true})
	_expect(_texture(maxim).ends_with("/maximSinKatana08.webp"), "explicit variantes setter enables maximSinKatana")
	manager.set_variantes(null)
	_expect(_texture(maxim).ends_with("/maximSinKatana08.webp"), "null setter restores save-derived variant")
	manager.sync(fixture.gift_switchboy)
	sw = manager.root_of("switchboy")
	_expect(_texture(sw).ends_with("/switchSinCascos08.webp"), "received cascos shows switchSinCascos08")
	var down_state: Dictionary = fixture.gift_switchboy.duplicate(true)
	down_state["estados"] = {"switchboy": "inconsciente"}
	down_state["poses"] = {"switchboy": "tumbado"}
	manager.sync(down_state)
	_expect(sw.visible and not _texture(sw).ends_with("/switchSinCascos08.webp"),
		"unconscious switchboy does not use switchSinCascos08")
	_expect(manager.estado_of("switchboy") == "inconsciente", "down estado")
	manager.set_variantes({"switchboySinCascos": true})
	_expect(not _texture(sw).ends_with("/switchSinCascos08.webp"), "caido ignores switchboySinCascos")
	manager.set_variantes(null)

	# Social API: set_social overrides, hablar expression, root_of/visible_of/set_hidden/estado_of/place.
	manager.sync(fixture.switch_maxima)
	_expect(manager.root_of("missing") == null, "root_of missing returns null")
	var social_view := {
		"switchboy": {"pose": "cafeSilla", "base": [2.53, 0.485, 5.31], "yaw": 2.86, "width": 0.7, "cabeza": 0.31},
		"pablo": {"pose": "pasillo", "base": [-0.5, 0.024, -4.2], "yaw": 0.5, "width": 0.75, "tilt": 0.1, "centro": true},
	}
	manager.set_social(social_view)
	sw = manager.root_of("switchboy")
	pablo = manager.root_of("pablo")
	var seated: Dictionary = data.residents.switchboy.cafeSilla.normal
	var new_height: float = float(seated.scale[1]) * (0.7 / float(seated.scale[0]))
	var expected_sw := Vector3(2.53, 0.485, 5.31) + Basis.from_euler(Vector3(0.0, 2.86, 0.0), EULER_ORDER_YXZ) * Vector3(0.0, new_height / 2.0, 0.0)
	_expect(sw.position.is_equal_approx(expected_sw), "social base and width place switchboy")
	_expect(is_equal_approx(sw.scale.x, 0.7) and is_equal_approx(sw.scale.y, new_height), "social width rescales cutout")
	_expect(is_equal_approx(sw.rotation.y, 2.86), "social yaw")
	_expect(sw.has_meta("head") and is_equal_approx(float(sw.get_meta("head").y), 0.31), "social cabeza override")
	_expect(pablo.position.is_equal_approx(Vector3(-0.5, 0.024, -4.2)), "social centro keeps exact base")
	_expect(is_equal_approx(pablo.rotation.x, 0.1) and is_equal_approx(pablo.rotation.y, 0.5), "social tilt and yaw")
	_expect(is_equal_approx(pablo.scale.x, 0.75), "social width for pablo")
	manager.hablar("switchboy", true, "viego2")
	_expect(_texture(sw).ends_with("/cascosCompleto07.webp"), "unknown expression keeps pose map")
	manager.hablar("switchboy", false)
	_expect(manager.visible_of("pablo"), "pablo visible before hiding")
	manager.set_hidden("pablo", true)
	_expect(not manager.visible_of("pablo") and pablo.visible == false, "set_hidden hides resident")
	manager.set_hidden("pablo", false)
	_expect(manager.visible_of("pablo") and pablo.visible, "set_hidden restores resident")
	manager.place()
	_expect(_texture(sw).ends_with("/cascosCompleto07.webp") and sw.position.is_equal_approx(expected_sw),
		"place() keeps social overrides")
	manager.set_social(null)
	var routine: Dictionary = data.residents.switchboy.cafeSilla.normal
	_expect(sw.position.is_equal_approx(Vector3(routine.position[0], routine.position[1], routine.position[2])),
		"set_social(null) restores routine pose")
	_expect(is_equal_approx(sw.scale.x, float(routine.scale[0])), "set_social(null) restores routine width")

	# Social voice + expression on Viego and clearing on close.
	manager.sync(fixture.viego_pasillo)
	manager.set_social({"viego": {"pose": "pasillo", "base": [0.15, 0.04, -5.27], "yaw": -0.45, "width": 0.66}})
	manager.hablar("viego", true, "viego2")
	_expect(_texture(manager.root_of("viego")).ends_with("/viego2.webp"), "social expression switches Viego")
	manager.set_social(null)
	_expect(_texture(manager.root_of("viego")).ends_with("/viego4.webp"), "closing social clears expression")

	# Saved death state and estado_of for absent residents.
	manager.sync(fixture.body)
	_expect(manager.estado_of("pablo") == "muerto" and manager.visible_of("pablo"), "pursuit body reports muerto")
	_expect(manager.estado_of("juan") == "ausente", "absent resident reports ausente")
	manager.sync({})
	_expect(not manager.visible_of("pablo"), "empty snapshot hides everyone")
	_finish()
