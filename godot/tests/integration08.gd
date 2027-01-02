extends SceneTree
## End-to-end native integration for the 0.8 systems through the shipped main.tscn:
## capuchino shelf + stock readout, Isolde portraits, social camera scene,
## music override, katana rescue input route and the chair cinematic.

var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func key(code: Key) -> void:
	var event := InputEventKey.new()
	event.keycode = code
	event.physical_keycode = code
	event.pressed = true
	root.push_input(event, true)
	var release := event.duplicate() as InputEventKey
	release.pressed = false
	root.push_input(release, true)

func _seed(extra: Dictionary) -> Dictionary:
	var s: Dictionary = {
		"dia": 2, "noche": false, "dinero": 70, "latas": [0, 1, 2, 3, 4, 5],
		"capuchinos": [0, 1],
		"casa": ["switchboy", "pablo", "gabri"], "estados": {"switchboy": "alojado", "pablo": "alojado", "gabri": "alojado"},
		"llegada": {"switchboy": 1, "pablo": 1, "gabri": 0},
		"naturaleza": {"switchboy": "humano", "pablo": "humano", "gabri": "humano"},
		"pendientes": [], "visita": null, "atendida": true,
		"vistos": {"boletin": true},
		"anomalias07": {"dia": 2, "diurna": null},
		"final": null,
		"seis": {"entregados": [], "pedidos": 0, "agenda": [], "eventos": [], "cubiertos": [],
			"hechos": {"trabajo": true, "cobertura": true, "aura": true, "sofa": true, "intercambio": true,
				"serio": true, "funeral": true, "reforma": true, "mueble": true, "academia": true,
				"silencio": true, "viaje": true, "obra": true},
			"dia": 2, "sofa": null, "agendaDia": 2, "tv": null, "ritual": null,
			"intercambio": null, "trabajo": null, "obra": null, "despido": null, "serio": null,
			"mueble": null, "academia": null, "silencio": null},
	}
	for k: String in extra:
		s[k] = extra[k]
	return s

func _test() -> void:
	var packed: PackedScene = load("res://main.tscn")
	var game: Variant = packed.instantiate()
	game.save_path = "user://integration08-test.json"
	root.add_child(game)
	await process_frame
	check(game.ready_to_play, "main scene boots the rules worker")
	if not game.ready_to_play:
		quit(1)
		return
	game.hud.started.emit()
	check(not game.hud.menu_visible(), "Despertar releases play")

	await _cafe(game)
	await _retratos(game)
	await _social_and_music(game)
	await _katana(game)
	await _silla(game)
	game.free()
	if failures.is_empty():
		print("LA_CASA_INTEGRATION08_OK: cafe, retratos, social, musica, katana, silla")
		quit()
	else:
		for failure in failures:
			printerr("FAIL: " + failure)
		quit(1)

func _cafe(game: Node) -> void:
	var save := _seed({"cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3,
		"pos": "cafeSalon", "secuencia": 3}})
	game.advance("load", {"state": save})
	game.camera.position = Vector3(2.2, 1.6, 2.6)
	game.camera.rotation = Vector3(0, PI * 0.75, 0)
	game.interact("fridge")
	for i in 45:
		await physics_frame
	check(game._fridge.angle > 1.53, "cafe: fridge opens")
	var zones: Array = game._aim.extra_zones
	var has_cafe := false
	for zone: Array in zones:
		if str(zone[0]).begins_with("cafe_"):
			has_cafe = true
	check(has_cafe, "cafe: open fridge exposes capuchino zones")
	check(game._caption("cafe_0") == "Beber capuchino", "cafe: capuchino action label")
	check(game._fridge_cafe_root.get_child_count() == 2, "cafe: two cup meshes built")
	game.interact("cafe_0")
	check((game.state.get("capuchinos", []) as Array).size() == 1, "cafe: drinking removes one capuchino")
	check(game._fridge_cafe_root.get_child_count() == 1, "cafe: cup mesh removed after drinking")
	game._update_stock()
	check(game.hud._stock_panel.visible, "cafe: stock readout visible by the open fridge")
	check(game.hud._stock_label.text == "CAPUCHINOS 1 · CERVEZAS 6", "cafe: stock readout text")

func _retratos(game: Node) -> void:
	var save := _seed({"dia": 5, "viego08": {"primera": 3, "entrada": 3, "retratos": 4},
		"anomalias07": {"dia": 5, "diurna": null}})
	game.advance("load", {"state": save})
	check(game._retratos_isolde, "retratos: Isolde swap active")
	check(game._caption("retrato") == "Examinar el retrato de Isolde", "retratos: examine label")
	var swapped := 0
	for node: Variant in game._retrato_nodes:
		if node is MeshInstance3D and node.material_override == game._isolde_material:
			swapped += 1
	check(swapped >= 3, "retratos: family portraits show Isolde")
	game.interact("retrato")
	check(game._pages_active, "retratos: inspection pages open")
	for i in 40:
		key(KEY_ENTER)
		await process_frame
		if not game._pages_active:
			break
	check(not game._pages_active, "retratos: pages close after last confirm")
	check(int(game.state.get("viego08", {}).get("inspeccion", 0)) == 5, "retratos: inspeccionar recorded")
	# The swap is driven only by state.viego08.retratos, like the browser frame().
	check(game._retratos_isolde, "retratos: Isolde stays while the retratos day flag is set")
	var cleared := _seed({"dia": 6, "viego08": {"primera": 3, "entrada": 3},
		"anomalias07": {"dia": 6, "diurna": null}})
	game.advance("load", {"state": cleared})
	check(not game._retratos_isolde, "retratos: portraits restored when flag clears")
	var restored := 0
	for node: Variant in game._retrato_nodes:
		if node is MeshInstance3D and node.material_override != game._isolde_material:
			restored += 1
	check(restored == game._retrato_nodes.size(), "retratos: original materials back")

func _social_and_music(game: Node) -> void:
	var save := _seed({"dia": 4, "casa": ["isma", "juan", "switchboy"], "estados": {"isma": "alojado", "juan": "alojado", "switchboy": "alojado"},
		"anomalias07": {"dia": 4, "diurna": null}})
	game.advance("load", {"state": save})
	game._show_dialogue({"open": true, "mode": "casa", "id": "isma", "speaker": "isma", "text": "Hola.",
		"musica": "viego", "expresion": null,
		"social": {"k": "S01", "participantes": ["isma", "juan"], "lugar": "salon", "encuadre": null,
			"musica": null, "speaker": "isma", "expresion": null}})
	check(game._social.is_active(), "social: dialogue view starts the social camera")
	check(game._social.camara() != null and game._social.camara().current, "social: social camera is current")
	check(game._dialogue_musica == "viego", "music: dialogue musica override captured")
	for i in 120:
		await physics_frame
		await process_frame
		if game._audio.current_theme() == "viego":
			break
	check(game._audio.current_theme() == "viego", "music: synthesized viego theme playing")
	game._show_dialogue({"open": false, "musica": null, "social": null})
	check(not game._social.is_active(), "social: closing the dialogue stops the social scene")
	check(game.camera.current, "social: player camera restored")
	check(game._dialogue_musica.is_empty(), "music: override cleared on close")

func _katana(game: Node) -> void:
	var save := _seed({"dia": 5, "noche": true, "casa": ["astolfo", "gabri"],
		"estados": {"astolfo": "alojado", "gabri": "alojado"},
		"objetos": {"katana": "yo"}, "final": "giro",
		"anomalias07": {"dia": 5, "noche": 5}})
	game.advance("load", {"state": save})
	for i in 10:
		await physics_frame
	check(game._terror.cinematic_active(), "katana: ultimatum cinematic starts")
	var waited := 0
	while game._terror.overlay_view().get("eleccion", "") == "" and waited < 1300:
		await physics_frame
		waited += 1
	check(game._terror.overlay_view().get("eleccion", "") == "[K] Usar la katana de Maxim (un solo uso) · [Enter] No usarla",
		"katana: choice overlay text shown")
	check(game.hud._terror_eleccion_panel.visible, "katana: HUD choice panel visible")
	key(KEY_K)
	check(game.state.get("objetos", {}).get("katana") == "perdido", "katana: K consumes the katana through input")
	check(int(game.state.get("regalos08", {}).get("katanaUsada", 0)) == 5, "katana: katanaUsada recorded")
	for i in 300:
		await physics_frame
		if not game._terror.bloquea():
			break
	check(not game._terror.bloquea(), "katana: rescue film ends and unblocks")
	check(game.state.get("final") == null, "katana: final cleared after rescue")
	check(game.state.get("estados", {}).get("astolfo") == "expulsado", "katana: astolfo expelled by the ultimatum rescue")
	check(not game.hud._terror_layer.visible, "katana: terror overlay hidden after rescue")
	check(game.hud._notice.text == "Has sobrevivido. Katana de Maxim perdida.", "katana: original rescue notice")
	check(game.residents.visible, "katana: residents shown again after rescue")

func _silla(game: Node) -> void:
	var save := _seed({"dia": 2, "cafe08": {"financiada": true, "diaToma": 2, "diaMax": 2, "tomas": 3, "pos": "cafeSilla", "secuencia": 3},
		"silla08": {"estado": "intacta", "rotura": 0, "intento": 0, "fracaso": 0}})
	game.advance("load", {"state": save})
	check(game._switch_vista.apply("puede_romper_silla", {"id": "switchboy"}).get("result") == true,
		"silla: rules allow switchboy to break the chair")
	game.interact("resident:switchboy")
	check(game._switch_vista.bloquea(), "silla: interacting with switchboy starts the chair cinematic")
	for i in 900:
		if game._pages_active:
			key(KEY_ENTER)
		await physics_frame
		if not game._switch_vista.bloquea():
			break
	check(not game._switch_vista.bloquea(), "silla: cinematic finishes")
	check(game.state.get("silla08", {}).get("estado") == "rota", "silla: rules mark the chair broken")
	check(game.state.get("cafe08", {}).get("pos") == "cafeSalon", "silla: switchboy leaves the broken chair")
	check(game._open_pages_channel_used == "En casa / La silla de Pablo", "silla: dialogue pages used the original channel")
