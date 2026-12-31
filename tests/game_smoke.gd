extends SceneTree

func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var scene := load("res://game.tscn") as PackedScene
	if scene == null:
		_abort("Cannot load the shipped Blazium scene")
		return
	var game: Node = scene.instantiate()
	root.add_child(game)
	if not await _until(func() -> bool: return game.phase == "playing", game, 25000):
		_abort("No initial native frame: %s" % game.failure)
		return
	var world: Node = game.get_node("World")
	if world.camera == null or _mesh_count(world) < 30:
		_abort("The original cabin was not rendered as native mesh nodes")
		return
	if game.last_model.get("day") != 1 or game.last_model.get("night") or game.last_ui.get("locked"):
		_abort("First menu or initial player state is wrong: %s" % [game.last_model])
		return
	game.queue_event({"kind": "button", "id": "start"})
	if not await _until(func() -> bool: return game.last_ui.get("locked", false) and not game.last_model.get("mode"), game, 10000):
		_abort("Despertar did not enter the game: %s" % [game.last_model])
		return
	var x := float(game.last_model.get("x", 0))
	var z := float(game.last_model.get("z", 0))
	var initial_camera: Vector3 = world.camera.position
	root.push_input(_key(KEY_S, true))
	if not await _until(func() -> bool:
		return Vector2(x, z).distance_to(Vector2(float(game.last_model.get("x", 0)), float(game.last_model.get("z", 0)))) > 0.13,
		game, 4000):
		_abort("Native keyboard input did not move the original player")
		return
	root.push_input(_key(KEY_S, false))
	if initial_camera.distance_to(world.camera.position) < 0.1:
		_abort("Native camera did not follow simulation movement")
		return
	root.push_input(_key(KEY_I, true))
	root.push_input(_key(KEY_I, false))
	if not await _until(func() -> bool: return not game.last_ui.get("nodes", {}).get("talk", {}).get("hidden", true), game, 4000):
		_abort("Inventory did not open via native input")
		return
	var inv: Dictionary = game.last_ui.get("nodes", {})
	if not str(inv.get("channel", {}).get("text", "")).to_lower().contains("inventario"):
		_abort("Inventory UI did not receive the original title")
		return
	root.push_input(_key(KEY_ENTER, true))
	root.push_input(_key(KEY_ENTER, false))
	if not await _until(func() -> bool: return game.last_ui.get("nodes", {}).get("talk", {}).get("hidden", false), game, 4000):
		_abort("Inventory did not close via Enter")
		return
	root.push_input(_key(KEY_N, true))
	root.push_input(_key(KEY_N, false))
	if not await _until(func() -> bool: return bool(game.last_model.get("night", false)), game, 4000):
		_abort("The original day/night interaction did not fire")
		return
	root.push_input(_key(KEY_ESCAPE, true))
	root.push_input(_key(KEY_ESCAPE, false))
	if not await _until(func() -> bool: return not game.last_ui.get("locked", true), game, 4000):
		_abort("Escape did not pause the native game")
		return
	var mesh_count := _mesh_count(world)
	game.queue_free()
	await process_frame
	var resumed: Node = scene.instantiate()
	root.add_child(resumed)
	if not await _until(func() -> bool: return resumed.phase == "playing", resumed, 25000):
		_abort("Could not reopen the saved Blazium game: %s" % resumed.failure)
		return
	if resumed.last_model.get("day") != 1 or not resumed.last_model.get("night", false):
		_abort("The original night did not persist across native sessions")
		return
	resumed.queue_event({"kind": "button", "id": "reset"})
	if not await _until(func() -> bool: return resumed.last_model.get("day") == 1 and not resumed.last_model.get("night", true), resumed, 10000):
		_abort("New Game did not reset the original save")
		return
	print("PASS real Blazium scene: %d mesh nodes, start, movement, camera sync, inventory, night, pause, reopen, and reset" % mesh_count)
	resumed.queue_free()
	await process_frame
	quit()

func _until(check: Callable, game: Node, timeout_ms: int) -> bool:
	var limit := Time.get_ticks_msec() + timeout_ms
	while Time.get_ticks_msec() < limit and game.phase != "failed":
		if check.call():
			return true
		await create_timer(0.01).timeout
	return false

func _mesh_count(node: Node) -> int:
	var count: int = 1 if node is MeshInstance3D or node is MultiMeshInstance3D else 0
	for child in node.get_children():
		count += _mesh_count(child)
	return count

func _key(code: Key, down: bool) -> InputEventKey:
	var event := InputEventKey.new()
	event.physical_keycode = code
	event.keycode = code
	event.pressed = down
	return event

func _abort(reason: String) -> void:
	push_error(reason)
	quit(1)
