extends SceneTree

var failures: int = 0

func _initialize() -> void:
	_run.call_deferred()

func _run() -> void:
	root.size = Vector2i(1280, 720)
	var game: Node = load("res://game.tscn").instantiate()
	game.capture_platform_mouse = false
	root.add_child(game)
	if not await _until(func() -> bool: return game.phase == "playing", 25000):
		_fail("Game did not boot: %s" % game.failure)
		quit(1)
		return
	var ui := game.get_node("UI")
	var opener := ui.find_child("OpenSettings", true, false) as Button
	var panel := ui.find_child("SettingsPanel", true, false) as Control
	if opener == null or panel == null:
		_fail("The game menu has no native Settings panel")
		quit(1)
		return
	await _click(opener)
	_check(panel.is_visible_in_tree(), "Settings opens from the game menu")
	var slider := panel.find_child("FpsLimit", true, false) as HSlider
	var vsync := panel.find_child("VSync", true, false) as CheckBox
	var mouse := panel.find_child("Sensitivity", true, false) as HSlider
	var meter := panel.find_child("ShowFps", true, false) as CheckBox
	var apply := panel.find_child("ApplySettings", true, false) as Button
	var resolution := panel.find_child("Resolution", true, false) as OptionButton
	var mode := panel.find_child("WindowMode", true, false) as OptionButton
	_check(slider != null and slider.min_value == 30 and slider.max_value == 144 and slider.step == 1, "FPS slider has the exact 30–144 range")
	_check(vsync != null and mouse != null and meter != null and apply != null and resolution != null and mode != null, "All settings controls are present")
	if failures:
		quit(1)
		return
	_check(panel.find_child("musicaVolume", true, false) != null, "Existing audio settings are reachable in the same panel")
	_check(slider.value == 144 and Engine.max_fps == 144, "144 FPS is the default effective engine cap")
	var screenshot := OS.get_cmdline_user_args()
	if DisplayServer.get_name() != "headless" and not screenshot.is_empty():
		await RenderingServer.frame_post_draw
		await RenderingServer.frame_post_draw
		_check(root.get_texture().get_image().save_png(screenshot[0]) == OK, "Settings screenshot was captured")
	slider.value = 96
	vsync.button_pressed = false
	mouse.value = 135
	meter.button_pressed = true
	await _click(apply)
	_check(Engine.max_fps == 96, "Apply reaches the live engine frame cap")
	var config := ConfigFile.new()
	_check(config.load("user://settings.cfg") == OK and config.get_value("settings", "fps", 0) == 96 and config.get_value("settings", "sensitivity", 0) == 135, "Stored settings match the live choices")
	_check((ui.find_child("FpsCounter", true, false) as Label).is_visible_in_tree(), "FPS counter is enabled immediately")
	if DisplayServer.get_name() != "headless":
		_check(DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED, "Native renderer VSync is disabled")
		var starting_size := root.size
		_select(resolution, "960x540")
		await _click(apply)
		_check(await _until(func() -> bool: return root.size == Vector2i(960, 540), 5000), "The actual window resizes to 960×540")
		var confirm := panel.find_child("KeepDisplay", true, false) as Button
		var revert := panel.find_child("RevertDisplay", true, false) as Button
		_check(confirm.is_visible_in_tree() and revert.is_visible_in_tree(), "A size change asks for confirmation")
		config.load("user://settings.cfg")
		_check(config.get_value("settings", "resolution", "") == "auto", "Unconfirmed display changes are not persisted")
		await _click(revert)
		_check(await _until(func() -> bool: return root.size == starting_size, 5000), "Revert restores the exact former window size")
		_select(resolution, "960x540")
		await _click(apply)
		_check(await _until(func() -> bool: return root.size == Vector2i(960,540), 5000), "Second resize is applied")
		await _click(confirm)
		config.load("user://settings.cfg")
		_check(config.get_value("settings", "resolution", "") == "960x540", "Confirm saves the chosen resolution")
		_select(mode, "fullscreen")
		await _click(apply)
		_check(await _until(func() -> bool: return root.mode == Window.MODE_FULLSCREEN and root.content_scale_mode == Window.CONTENT_SCALE_MODE_VIEWPORT and root.content_scale_size == Vector2i(960,540), 5000), "Fullscreen uses the chosen render resolution")
		await RenderingServer.frame_post_draw
		_check(root.get_texture().get_size() == Vector2(960, 540), "Fullscreen framebuffer actually matches the chosen resolution")
		await _click(revert)
		_check(await _until(func() -> bool: return root.mode == Window.MODE_WINDOWED and root.size == Vector2i(960,540), 5000), "Revert leaves fullscreen and restores windowed size (mode %s, size %s)" % [root.mode, root.size])
		_select(resolution, "1280x720")
		await _click(apply)
		_check(await _until(func() -> bool: return root.size == Vector2i(1280,720), 5000), "Window resize applies before confirmation")
		_check(await _until(func() -> bool: return not confirm.is_visible_in_tree() and root.size == Vector2i(960,540), 15000), "Confirmation timeout automatically restores the previous size")
	_press_escape()
	await process_frame
	_check(not panel.visible, "Escape closes Settings without resuming gameplay")
	_check(not game.last_ui.get("locked", false), "Simulation remains paused")
	game.queue_event({"kind": "button", "id": "start"})
	if await _until(func() -> bool: return game.last_ui.get("locked", false) and not game.last_model.get("mode"), 10000):
		var camera := game.get_node("World").get("camera") as Camera3D
		var before := camera.rotation.y
		var motion := InputEventMouseMotion.new()
		motion.screen_relative = Vector2(100, 0)
		root.push_input(motion, true)
		_check(await _until(func() -> bool: return absf(angle_difference(before, camera.rotation.y) + 0.27) < 0.01, 5000), "135% sensitivity scales the real mouse-to-camera input")
	else:
		_fail("Could not start to check sensitivity")
	game.queue_free()
	await process_frame
	Engine.max_fps = 0
	game = load("res://game.tscn").instantiate()
	game.capture_platform_mouse = false
	root.add_child(game)
	_check(await _until(func() -> bool: return game.phase == "playing", 25000), "Game restarts with a saved preferences file")
	_check(Engine.max_fps == 96, "FPS cap is restored after reopening the project")
	if DisplayServer.get_name() != "headless":
		_check(root.size == Vector2i(960,540), "Confirmed resolution is restored after reopening")
	if failures == 0:
		print("PASS real Blazium settings: menu, FPS, controls, VSync and persistence%s" % (", resize, fullscreen render resolution and display rollback" if DisplayServer.get_name() != "headless" else ""))
	game.queue_free()
	await process_frame
	quit(int(failures > 0))

func _select(control: OptionButton, value: String) -> void:
	for i in control.item_count:
		if control.get_item_metadata(i) == value:
			control.select(i)
			control.item_selected.emit(i)
			return
	_fail("Missing option %s" % value)

func _press_escape() -> void:
	var event := InputEventKey.new()
	event.keycode = KEY_ESCAPE
	event.physical_keycode = KEY_ESCAPE
	event.pressed = true
	root.push_input(event)

func _click(control: Control) -> void:
	await process_frame
	await process_frame
	var location := control.get_global_rect().get_center()
	for pressed in [true, false]:
		var e := InputEventMouseButton.new()
		e.position = location
		e.global_position = location
		e.button_index = MOUSE_BUTTON_LEFT
		e.pressed = pressed
		root.push_input(e, true)
		await process_frame

func _until(check: Callable, timeout_ms: int) -> bool:
	var deadline := Time.get_ticks_msec() + timeout_ms
	while Time.get_ticks_msec() < deadline:
		if check.call():
			return true
		await create_timer(0.01).timeout
	return false

func _check(condition: bool, reason: String) -> void:
	if not condition:
		_fail(reason)

func _fail(reason: String) -> void:
	push_error(reason)
	failures += 1
