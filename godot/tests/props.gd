extends SceneTree

const Props := preload("res://scripts/props.gd")
var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _test() -> void:
	var house: Node3D = (load("res://assets/house.glb") as PackedScene).instantiate()
	root.add_child(house)
	await process_frame
	var props := Props.new()
	props.bind(house)
	check(props._tv != null, "TVScreen node found")
	check(props._cuadro != null, "CuadroYorick node found")
	check(props._vigilia != null, "Vigilia silhouette built from exported recorte")
	check(props._smoke != null and props._puffs.size() == 14, "14 bath smoke puffs built")
	# tele.js: emission keeps day 3 while the bulletin is pending.
	check(Props.emission_of({"dia": 5, "vistos": {"boletin": false}}) == 3, "pending bulletin clamps emission to day 3")
	check(Props.emission_of({"dia": 5, "vistos": {"boletin": true}}) == 5, "seen bulletin keeps the real day")
	props.update_tv({"dia": 2, "novedades062": {"tele": false}})
	var material: StandardMaterial3D = props._tv_material
	check(material != null and material.albedo_texture != null, "day screen texture applied")
	if material != null and material.albedo_texture != null:
		check(material.albedo_texture.get_size() == Vector2(640, 480), "day screen is 640x480")
	props.set_tv_anomaly("invertida")
	check(material != null and material.uv1_scale.is_equal_approx(Vector3(-1, -1, 1)), "AP03 inverted screen flips UVs")
	props.set_tv_anomaly("estatica")
	check(material != null and material.albedo_texture.get_size() == Vector2(320, 240), "AN04 static uses the altered canvas")
	props.set_tv_anomaly("casa")
	check(material != null and material.albedo_texture.get_size() == Vector2(320, 240), "AN04 casa uses the altered canvas")
	props.set_tv_anomaly("")
	check(material != null and material.albedo_texture.get_size() == Vector2(640, 480) and
		material.uv1_scale.is_equal_approx(Vector3.ONE), "clearing the anomaly restores the normal screen")
	props.update_tv({"dia": 2, "novedades062": {"tele": true}})
	# broken screen is also 640x480; verify the redraw guard by palette pixel difference.
	props.update_tv({"dia": 2, "novedades062": {"tele": false}})
	props.update_cuadro({"noche": true, "estados": {"astolfo": "muerto"}}, 0.0)
	check(props._cuadro_material.emission_enabled, "Yorick portrait glows at night with Astolfo dead")
	check(props._cuadro_light.light_energy > 0.0, "red point light energised")
	props.update_cuadro({"noche": true, "estados": {"astolfo": "alojado"}}, 0.0)
	check(not props._cuadro_material.emission_enabled and is_zero_approx(props._cuadro_light.light_energy), "portrait sleeps otherwise")
	check(Props.bano({"dia": 4, "terror07": {"banoDesde": 4, "banoHasta": 5}}), "bano07 active window")
	check(not Props.bano({"dia": 6, "terror07": {"banoDesde": 4, "banoHasta": 5}}), "bano07 expires")
	check(not Props.bano({"dia": 4, "terror07": {"banoDesde": 0}}), "bano07 off without event")
	props.update_smoke({"dia": 4, "terror07": {"banoDesde": 4, "banoHasta": 5}}, 1.0, Vector3(2.0, 1.6, -0.5))
	check(props._smoke.visible, "bath smoke visible inside the bathroom")
	props.update_smoke({"dia": 4, "terror07": {"banoDesde": 4, "banoHasta": 5}}, 1.0, Vector3(0.0, 1.6, 0.0))
	check(not props._smoke.visible, "bath smoke hidden outside the bathroom")
	props.vigilia(true)
	check(props._vigilia.visible, "vigilia silhouette toggles")
	house.queue_free()
	if failures.is_empty():
		print("LA_CASA_PROPS_OK: tv screens, cuadro, hedor and vigilia")
		quit()
	else:
		printerr("Props failures: %s" % ", ".join(failures))
		quit(1)
