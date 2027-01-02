extends SceneTree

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
		var result: Dictionary = game.get("dialogue_view") if game.get("dialogue_view") is Dictionary else {}
		if result.get("pending") != true:
			break
		key(KEY_ENTER)

func select(game: Node, choice: String) -> void:
	for i in 100:
		var result: Dictionary = game.get("dialogue_view") if game.get("dialogue_view") is Dictionary else {}
		var options: Array = result.get("options", [])
		if options.is_empty():
			return
		for option: Dictionary in options:
			if option.get("selected") == true and option.get("label") == choice:
				key(KEY_ENTER)
				return
		key(KEY_DOWN)

func _test() -> void:
	if not ResourceLoader.exists("res://main.tscn"):
		push_error("Godot opening scene missing")
		quit(1)
		return
	var packed: PackedScene = load("res://main.tscn")
	var game: Variant = packed.instantiate()
	game.save_path = "user://opening-test.json"
	root.add_child(game)
	await process_frame
	check(game.ready_to_play, "native scene imports house data and boots v0.8 rules")
	if game.ready_to_play:
		check(game.camera.solids.size() == 54, "54 original collision rectangles are connected to the camera")
		for i in 6:
			check(game.house.find_child("Can_%s" % i, true, false) != null, "native fridge can group %s" % i)
		check(game.find_children("Light_*", "Light3D", true, false).size() == 25, "house lighting uses all 25 exported fixtures")
		var first_window: Light3D = game.find_child("Light_1", true, false)
		var day_intensity := first_window.light_energy if first_window != null else 0.0
		game.hud.started.emit()
		check(not game.hud.menu_visible(), "Despertar releases native play")
		# Leave the original 1.0 m door sweep plus its 0.32 m clearance.
		game.camera.position = Vector3(3.13, 1.35, 3.35)
		game.camera.rotation = Vector3.ZERO
		key(KEY_E)
		for i in 42:
			await physics_frame
		var hinge: Node3D = game.house.find_child("FridgeHinge", true, false)
		check(hinge != null and is_equal_approx(hinge.rotation.y, 1.64), "E opens the original hinge to 1.64 radians")
		game.camera.position = Vector3(3.13, 1.35, 2.65)
		game.camera.look_at(Vector3(2.79, 1.162, 1.684))
		key(KEY_E)
		check(game.state.get("latas", []).size() == 5 and not game.house.find_child("Can_0", true, false).visible, "drinking the aimed can removes its world prop")
		check(is_equal_approx(float(game.state.get("energia", 0)), 65.0), "original beer rule applies 35 energy cost")
		key(KEY_N)
		check(game.state.get("noche", false), "night starts")
		check(first_window != null and first_window.light_energy < day_intensity, "N dims the exported window lights")
		game.advance("tick", {"dt": 4.1})
		check(game.state.get("visita") == "juan", "Juan arrives first")
		game.camera.position = Vector3(0, 1.21, 4.0)
		game.camera.rotation = Vector3(0, PI, 0)
		key(KEY_E)
		check(game.hud.dialogue_open() and not game.hud.dialogue_line().is_empty(), "peephole opens an original Juan dialogue")
		check(game.hud._lens_frame.visible and game.hud._lens.texture != null, "original peephole portrait lens shown")
		var paused_time := float(game.state.tiempo)
		for i in 14:
			await physics_frame
		check(is_equal_approx(float(game.state.tiempo), paused_time), "world clock pauses during original dialogue")
		read_scene(game)
		select(game, "¿De dónde vienes?")
		read_scene(game)
		check(game.state.get("vistos", {}).get("tema:juan:puerta:¿De dónde vienes?") == true, "answering the original question completes its topic")
		select(game, "Dejar entrar")
		check(game.state.get("casa", []).has("juan"), "visitor decision changes rules state")
		game.advance("tick", {"dt": 34.0})
		game.interact("bed")
		check(game.state.get("dia") == 2 and not game.state.get("noche", true), "sleep reaches day two")
		check(game.camera.position.is_equal_approx(Vector3(-2.51, 1.64, -2.62)), "wake resets camera to original spawn")
		# The original wake fade blocks input for 0.88 s at 60 fps.
		for i in 70:
			await physics_frame
		var resident: Node3D = game.get_node_or_null("Residents/juan")
		check(resident != null and resident.visible, "Juan is actually rendered after dawn")
		if resident != null:
			var from := resident.to_global(Vector3(0, 0, 1))
			game.camera.position = from
			game.camera.look_at(resident.global_position)
			key(KEY_E)
			check(game.dialogue_view.get("mode") == "casa" and game.dialogue_view.get("id") == "juan", "aimed native resident opens original in-house dialogue")
			read_scene(game)
			select(game, "Irse")
		game.save_game()
		check(FileAccess.file_exists(game.save_path), "autosave data is written to the native user dir")
	game.free()
	if failures.is_empty():
		var reloaded: Variant = packed.instantiate()
		reloaded.save_path = "user://opening-test.json"
		root.add_child(reloaded)
		await process_frame
		check(reloaded.ready_to_play and reloaded.state.get("dia") == 2 and reloaded.state.get("casa", []).has("juan"), "fresh process restores day and resident from native save")
		reloaded.free()
	if not failures.is_empty():
		push_error("Opening flow failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_OPENING_OK: house, menu, night, visitor, sleep and save")
	quit()
