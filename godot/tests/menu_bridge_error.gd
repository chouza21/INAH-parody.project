extends SceneTree
## When the Node worker cannot start (missing Node on a fresh computer) the menu
## must say why instead of silently ignoring "Despertar".

func _initialize() -> void:
	call_deferred("_test")

func _test() -> void:
	OS.set_environment("LACASA_NODE", "/nonexistent/node-for-test")
	var packed: PackedScene = load("res://main.tscn")
	var game: Variant = packed.instantiate()
	game.save_path = "user://menu-error-test.json"
	root.add_child(game)
	await process_frame
	var ok := true
	if game.ready_to_play:
		printerr("FAIL: game should not be ready without a node worker")
		ok = false
	if game.hud._error == null or not game.hud._error.visible or game.hud._error.text.is_empty():
		printerr("FAIL: menu error label not shown")
		ok = false
	else:
		print("menu error text: ", game.hud._error.text)
	game.hud.started.emit()
	if not game.hud._error.visible:
		printerr("FAIL: error label hidden after pressing Despertar")
		ok = false
	game.free()
	OS.set_environment("LACASA_NODE", "")
	if ok:
		print("LA_CASA_MENU_BRIDGE_ERROR_OK: visible bridge error on the menu")
		quit()
	else:
		quit(1)
