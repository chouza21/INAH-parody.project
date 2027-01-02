extends SceneTree
## End-to-end native integration: renovation, investigation, props, vigilia
## through the shipped main.tscn scene and the real Node rules worker.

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

func read_scene(game: Node) -> void:
	for i in 200:
		var view: Dictionary = game.get("dialogue_view") if game.get("dialogue_view") is Dictionary else {}
		if view.get("pending") != true:
			break
		key(KEY_ENTER)

func select(game: Node, choice: String) -> void:
	for i in 100:
		var view: Dictionary = game.get("dialogue_view") if game.get("dialogue_view") is Dictionary else {}
		var options: Array = view.get("options", [])
		if options.is_empty():
			return
		for option: Dictionary in options:
			if option.get("selected") == true and str(option.get("label", "")) == choice:
				key(KEY_ENTER)
				return
		key(KEY_DOWN)

func _load(game: Node, patch: Dictionary) -> void:
	var save: Dictionary = game.state.duplicate(true)
	for entry: String in patch:
		save[entry] = patch[entry]
	var reply: Dictionary = game.advance("load", {"state": save})
	check(reply.get("ok", false) == true, "load crafted save: " + str(patch.keys()))

func _test() -> void:
	var packed: PackedScene = load("res://main.tscn")
	var game: Variant = packed.instantiate()
	game.save_path = "user://integration-test.json"
	root.add_child(game)
	await process_frame
	check(game.ready_to_play, "main scene boots the rules worker")
	if not game.ready_to_play:
		quit(1)
		return
	game.hud.started.emit()
	check(not game.hud.menu_visible(), "Despertar releases play")

	# --- Renovation: pending Isma job panel, confirm, mesh + solids update ----
	await _renovation(game)

	# --- TV break event + broken screen texture ---------------------------------
	await _tv_break(game)

	# --- Investigation: desk panel, F key notice, peephole visitor photo -------
	await _investigation(game)

	# --- Anomalies: visual sync, examine notice and F photo target -------------
	await _anomalies(game)

	# --- Chase + revolver HUD through the real scene ---------------------------
	await _chase(game)

	# --- Intoxication death cinematic ------------------------------------------
	await _cinematic(game)

	# --- Vigilia day-5 cutscene -------------------------------------------------
	await _vigilia(game)
	game.free()
	if failures.is_empty():
		print("LA_CASA_INTEGRATION_OK: renovation, tv, investigation, anomalies, chase, cinematic, vigilia")
		quit()
	else:
		for failure in failures:
			printerr("FAIL: " + failure)
		quit(1)

func _renovation(game: Node) -> void:
	var base: Dictionary = game.state.duplicate(true)
	base["dia"] = 9
	base["noche"] = false
	base["dinero"] = 70
	base["latas"] = [1, 3]
	base["vistos"] = {"boletin": true}
	base["casa"] = ["isma", "juan", "pablo"]
	base["estados"] = {"isma": "alojado", "juan": "alojado", "pablo": "alojado"}
	base["obra07"] = {"aceptada": true, "informadas": 0}
	var reply: Dictionary = game.advance("load", {"state": base})
	check(reply.get("ok", false) == true, "renovation: crafted save loaded")
	var action: Dictionary = game._renovation.action()
	check(str(action.get("id", "")) == "mesa", "renovation: pending mesa job from original rules")
	var group := game.house.find_child("mesaCocina", true, false) as Node3D
	var before := group.global_position
	# Stand away from the furniture so the prospective point check passes.
	game.camera.position = Vector3(3.9, 1.58, 4.6)
	game.interact("renovation:mesa")
	check(game._panel_active, "renovation: E opens Isma task panel")
	check(game.hud.dialogue_open() and game.hud._speaker.text == "Mover la mesa 2 cm a la derecha",
		"renovation: panel shows original instruction")
	check(game.hud._channel.text == "Encargo de Isma", "renovation: panel channel")
	key(KEY_ENTER)
	check(not game._panel_active and not game.hud.dialogue_open(), "renovation: Enter confirms and closes panel")
	check(game.state.get("obra07", {}).get("movida", false) == true, "renovation: rules mark the job moved")
	check(group.global_position.is_equal_approx(before + Vector3(0.02, 0, 0)),
		"renovation: exported kitchen table moved 2 cm")
	check(game._renovation.offset("mesaCocina").is_equal_approx(Vector3(0.02, 0, 0)), "renovation: offset helper")
	check(game.camera.solids == game._renovation.solids, "renovation: camera shares updated solids")
	check(game.hud._notice.text == "Listo. Vuelve con Isma para confirmar el trabajo.",
		"renovation: original completion notice")
	# Preparation prop panel
	var prep_save: Dictionary = game.state.duplicate(true)
	prep_save["obra07"] = {"informadas": 6, "entregadas": 9}
	prep_save["capitulo063"] = {"numero": 2}
	game.advance("load", {"state": prep_save})
	check(game._renovation.is_preparing(), "renovation: preparations active at chapter 2")
	game.interact("renovation:preparativos")
	check(game._panel_active and game.hud._speaker.text == "Las herramientas de Isma",
		"renovation: preparation panel")
	key(KEY_ESCAPE)
	check(not game._panel_active, "renovation: Escape closes panel")

func _tv_break(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 9
	save["noche"] = true
	save["novedades062"] = {"tele": 9, "roturaOida": false}
	save["anomalias07"] = {"dia": 9, "diurna": null}
	game.advance("load", {"state": save})
	check(game._props._tv_broken == true, "tv: broken flag synced to screen")
	for i in 8:
		await physics_frame
	check(game.state.get("novedades062", {}).get("roturaOida", false) == true,
		"tv: roturaOida acknowledged once at runtime")
	check(game.hud._notice.text == "Un golpe seco en el salón. La televisión se apaga.",
		"tv: original break notice")

func _investigation(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 4
	save["noche"] = true
	save["visita"] = "juan"
	save["vistos"] = {"boletin": true}
	save["estados"] = {"juan": "visitante"}
	save["pendientes"] = []
	save["atendida"] = false
	save["investigacion07"] = {"camara": "basica", "notas": true, "informeConocido": true, "fotos": []}
	save["anomalias07"] = {"dia": 4, "diurna": null}
	game.advance("load", {"state": save})
	check(game._investigation.has_camera(game.state), "investigation: camera present in loaded state")
	game.interact("investigation:desk")
	check(game._investigation.panel_open(), "investigation: desk opens panel")
	check(game.hud.dialogue_open() and game.hud._channel.text == "ESCRITORIO   /   INVESTIGACIÓN",
		"investigation: desk panel shown in HUD")
	var view: Dictionary = game._investigation.view()
	var labels: Array = []
	for option: Dictionary in view.get("options", []):
		labels.append(str(option.get("label", "")))
	check(labels.has("Revisar fotografías"), "investigation: desk offers gallery")
	check(labels.has("Irse"), "investigation: desk offers Irse")
	key(KEY_ESCAPE)
	check(not game._investigation.panel_open() and not game.hud.dialogue_open(),
		"investigation: Escape dismisses desk panel")
	game._investigation.open_gallery()
	check(game._investigation.panel_open(), "investigation: gallery opens")
	key(KEY_ESCAPE)
	# F key with nothing in focus produces the original notice.
	game.camera.position = Vector3(0, 1.6, 2.0)
	game.camera.rotation = Vector3.ZERO
	key(KEY_F)
	check(game.hud._notice.text.begins_with("No hay nada enfocado"), "investigation: F with no target notice")
	# Peephole menu offers the visitor photo once the camera is owned.
	game.camera.position = Vector3(0, 1.21, 4.0)
	game.camera.rotation = Vector3(0, PI, 0)
	check(game._investigation.has_camera(game.state), "investigation: camera still active")
	var before_count: int = game.state.get("investigacion07", {}).get("fotos", []).size()
	# Open the generated read-back state for the peephole via the worker visitor op.
	game.advance("tick", {"dt": 0.0})
	# Direct peephole dialogue flow through the real key route.
	var door_ready: bool = game.state.get("visita") != null
	if door_ready:
		game.interact("door")
		read_scene(game)
		var menu: Dictionary = game.dialogue_view
		var found_photo := false
		for option: Dictionary in menu.get("options", []):
			if str(option.get("label", "")) == "Fotografiar al visitante":
				found_photo = true
		check(found_photo, "investigation: peephole menu offers visitor photo")
		if found_photo:
			select(game, "Fotografiar al visitante")
			read_scene(game)
			var photos: Array = game.state.get("investigacion07", {}).get("fotos", [])
			check(photos.size() == before_count + 1, "investigation: visitor photo recorded in original state")
			if photos.size() > 0:
				check(str(photos[-1].get("tipo", "")) == "visitante", "investigation: photo is a visitor capture")
			# Close the reaction dialogue back to the menu, then leave.
			key(KEY_ENTER)
			for i in 12:
				key(KEY_DOWN)
			select(game, "Irse")
		else:
			key(KEY_ESCAPE)
		read_scene(game)
		if game.hud.dialogue_open():
			game.advance("dialogue_close")

func _vigilia(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 5
	save["noche"] = false
	save["escena"] = true
	save["casa"] = ["astolfo", "juan"]
	save["estados"] = {"astolfo": "alojado", "juan": "alojado"}
	save["final"] = null
	save["persecucion"] = {"activa": null}
	save["anomalias07"] = {"dia": 5, "diurna": null}
	var reply: Dictionary = game.advance("load", {"state": save})
	check(reply.get("ok", false) == true, "vigilia: save with state.escena loaded")
	game.hud.started.emit()
	check(game._mode == "vigilia", "vigilia: day-5 scene starts on play")
	check(game._props._vigilia.visible, "vigilia: silhouette shown")
	check(game.camera.position.is_equal_approx(Vector3(-4.42, 1.01, -4.21)), "vigilia: original camera position")
	for i in 380:
		await physics_frame
	check(game.state.get("escena", true) == false, "vigilia: escena flag cleared")
	check(game.state.get("vistos", {}).get("vigilia", false) == true, "vigilia: vistos.vigilia acknowledged")
	check(not game._props._vigilia.visible, "vigilia: silhouette hidden after scene")
	check(game.camera.position.is_equal_approx(Vector3(-2.51, 1.64, -2.62)), "vigilia: camera restored to spawn")
	check(game._mode == "wake", "vigilia: wake fade follows the scene")
	for i in 70:
		await physics_frame
	check(game._mode == "", "vigilia: wake fade finishes")


func _anomalies(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 2
	save["noche"] = false
	save["final"] = null
	save["vistos"] = {"boletin": true}
	save["casa"] = []
	save["estados"] = {}
	save["pendientes"] = []
	save["visita"] = null
	save["atendida"] = true
	save["anomalias07"] = {"dia": 2, "diurna": {"key": "AP01", "variante": "una"}}
	save["investigacion07"] = {"camara": "basica", "notas": false, "fotos": []}
	game.advance("load", {"state": save})
	var active: Array = game._anomalies.active_anomalies()
	check(active.size() == 1 and str(active[0].get("key", "")) == "AP01", "anomalies: day anomaly active from rules")
	check(game._anomalies.zone_info("AP01").get("present", false) == true, "anomalies: cuadro zone present")
	game.interact("anomaly:AP01")
	check(game.hud._notice.text == "No recuerdas que este cuadro fuese así.", "anomalies: original examine notice")
	check(game.state.get("anomalias07", {}).get("descubiertas", []).has("AP01"), "anomalies: discovered recorded")
	# Photo evidence through the real F key route and anomalies objetivo_foto.
	var cuadro := game.house.find_child("Cuadro", true, false) as MeshInstance3D
	check(cuadro != null, "anomalies: Cuadro node present")
	if cuadro != null:
		game.camera.position = cuadro.global_position + Vector3(0.95, 0.0, 0.0)
		game.camera.rotation = Vector3(0.0, PI / 2.0, 0.0)
		var target: Variant = game._anomalies.objetivo_foto(game.camera)
		check(target is Dictionary and str(target.get("id", "")) == "AP01", "anomalies: photo target AP01")
		key(KEY_F)
		var photos: Array = game.state.get("investigacion07", {}).get("fotos", [])
		check(photos.size() == 1, "anomalies: photo captured through F key")
		if photos.size() > 0:
			check(str(photos[0].get("evidencia", "")) == "AP01", "anomalies: photo records AP01 evidence")
		check(game.hud._notice.text.find("1/3 evidencias") >= 0, "anomalies: evidence progress notice")
	# The visual state must revert when the anomaly is gone.
	var clean: Dictionary = game.state.duplicate(true)
	clean["anomalias07"] = {"dia": 2, "diurna": null}
	game.advance("load", {"state": clean})
	check(game._anomalies.active_anomalies().is_empty(), "anomalies: cleared on next load")
	check(game._anomalies.zone_info("AP01").get("present", false) == false, "anomalies: zone hidden when cleared")

func _chase(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 7
	save["noche"] = true
	save["final"] = null
	save["casa"] = ["astolfo"]
	save["estados"] = {"astolfo": "alojado"}
	save["pendientes"] = []
	save["visita"] = null
	save["atendida"] = true
	save["revolver"] = false
	save["municion"] = 2
	save["anomalias07"] = {"dia": 7, "diurna": null}
	save["persecucion"] = {"noche": 7, "diaReloj": 7, "reloj": 0, "pendiente": null,
		"activa": {"id": "astolfo", "v": 7, "fase": "paseo", "x": 4.6, "z": 2.6, "t": 5.0, "visto": true}}
	game.advance("load", {"state": save})
	game.camera.position = Vector3(-2.51, 1.64, -2.62)
	game._acecho.colocar_guardado()
	check(game._acecho.is_active(), "chase: saved chase restored")
	check(game._acecho.figure_node() != null, "chase: pursuer figure built")
	check(game._caption("tv") == "", "chase: aim filter hides ordinary targets")
	check(game._caption("door") == "Mirar por la mirilla", "chase: peephole remains available")
	check(game._caption("bed") == "Recoger revólver debajo de la cama", "chase: revolver pickup label")
	game.interact("bed")
	check(game.state.get("revolver", false) == true, "chase: revolver collected")
	check(game.hud._notice.text == "Revólver recogido. Pulsa R para cargar.", "chase: pickup notice")
	key(KEY_R)
	check(game.state.get("persecucion", {}).get("activa", {}).get("carga") is Dictionary, "chase: R starts loading")
	check(game.hud._revolver.visible, "chase: revolver HUD visible")
	for i in 85:
		await physics_frame
	var activa: Variant = game.state.get("persecucion", {}).get("activa")
	check(activa is Dictionary and activa.get("lista", false) == true, "chase: bullets loaded after 1.15 s")
	check(game.hud._revolver_label.text.find("disparar") >= 0 or game.hud._revolver_label.text.find("BALAS") >= 0,
		"chase: revolver HUD text")
	game._acecho.retirar()
	check(game.state.get("persecucion", {}).get("activa") == null, "chase: retirar clears the active chase")
	check(game._caption("tv") != "", "chase: aim filter released after chase")
	check(game.hud._revolver.visible == false or game.hud._revolver_label.text == "", "chase: revolver HUD cleared")

func _cinematic(game: Node) -> void:
	var save: Dictionary = game.state.duplicate(true)
	save["dia"] = 5
	save["noche"] = true
	save["casa"] = []
	save["estados"] = {}
	save["pendientes"] = []
	save["visita"] = null
	save["atendida"] = true
	save["final"] = "fin"
	save["capitulo063"] = {"muerte": "intoxicacion"}
	save["terror07"] = {"banoDesde": 0, "banoHasta": 0, "jugador": null, "gabri": null, "muerte": null}
	save["persecucion"] = {"activa": null}
	save["anomalias07"] = {"dia": 5, "diurna": null}
	var reply: Dictionary = game.advance("load", {"state": save})
	check(reply.get("ok", false) == true, "cinematic: intoxication save loaded")
	check(game._terror.bloquea(), "cinematic: terror blocks gameplay")
	for i in 6:
		await physics_frame
	check(game._terror.cinematic_active(), "cinematic: death movie running")
	check(game.hud._terror_layer.visible, "cinematic: overlay shown")
	for i in 980:
		await physics_frame
	check(game.state.get("final") == "fin", "cinematic: final fin after movie")
	check(game.hud.end_visible(), "cinematic: game over screen shown")
	check(game.hud._end_title.text == "GAME OVER — INTOXICACIÓN", "cinematic: original intoxication title")
	game.hud.hide_end()
