extends SceneTree

var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _test() -> void:
	var path := "res://scripts/player.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot movement implementation missing")
		quit(1)
		return
	var controller: Script = load(path)
	if controller == null or not controller.can_instantiate():
		quit(1)
		return
	var player: Variant = controller.new()
	root.add_child(player)
	player.reset()
	check(player.position.is_equal_approx(Vector3(-2.51, 1.64, -2.62)), "original camera spawn")
	check(is_equal_approx(player.rotation.y, 1.003), "original yaw")
	check(is_equal_approx(player.rotation.x, -0.276), "original pitch")
	player.look(Vector2(50, -10000))
	check(is_equal_approx(player.rotation.y, 0.903), "mouse look yaw")
	check(is_equal_approx(player.rotation.x, 1.45), "mouse look pitch clamp")
	player.rotation = Vector3.ZERO
	player.position = Vector3(0, 1.64, 0)
	player.walk(Vector2(1, -1), false, 1.0)
	check(is_equal_approx(Vector2(player.position.x, player.position.z).length(), 1.62), "normalized diagonal walking speed")
	player.position = Vector3(0, 1.64, 0)
	player.walk(Vector2(0, -1), true, 1.0)
	check(is_equal_approx(player.position.z, -2.78), "sprint speed")
	player.position = Vector3(0, 1.64, 0)
	player.solids = [[0.38, 0.0, 0.24, 0.24]]
	player.walk(Vector2(1, -1), false, 0.2)
	check(is_zero_approx(player.position.x) and player.position.z < -0.2, "blocked X should still slide on Z")
	player.position = Vector3(0, 1.64, 0)
	player.solids = []
	player.walk(Vector2(0, -1), false, 0.1)
	var key := InputEventKey.new()
	key.physical_keycode = KEY_W
	key.pressed = true
	Input.parse_input_event(key)
	Input.flush_buffered_events()
	check(Input.is_action_pressed("move_forward"), "W reaches the real input map")
	var release := key.duplicate() as InputEventKey
	release.pressed = false
	Input.parse_input_event(release)
	Input.flush_buffered_events()
	check(not Input.is_action_pressed("move_forward"), "W release clears the real input map")
	check(InputMap.action_get_events("move_fast")[0].keycode == KEY_SHIFT, "Shift is mapped symbolically")
	player.free()
	if not failures.is_empty():
		push_error("Movement failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_MOVEMENT_OK: spawn, look, walking, sprint, collision slide, key map")
	quit()
