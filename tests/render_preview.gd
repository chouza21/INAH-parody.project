extends SceneTree
## Graphical smoke screenshot, never points at the user's save directory by default.

func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() != 1 or DisplayServer.get_name() == "headless":
		push_error("Use a graphical display and pass -- /absolute/output.png")
		quit(2)
		return
	var scene := load("res://game.tscn") as PackedScene
	if scene == null:
		quit(1)
		return
	var game: Node = scene.instantiate()
	game.capture_platform_mouse = false
	root.add_child(game)
	if not await _until(func() -> bool: return game.phase == "playing", game):
		push_error("Graphical boot failed: %s" % game.failure)
		quit(1)
		return
	game.queue_event({"kind": "button", "id": "start"})
	if not await _until(func() -> bool: return game.last_ui.get("locked", false) and not game.last_model.get("mode"), game):
		push_error("Could not enter the native 3D cabin")
		quit(1)
		return
	var game_audio := game.get_node("Audio")
	if not await _until(func() -> bool:
		var stream := game_audio.get("_music") as AudioStreamPlayer
		return game_audio.get("_track") == "dia" and stream != null and stream.playing and stream.get_playback_position() > 0.1,
		game):
		push_error("Native daytime soundtrack stream did not advance")
		quit(1)
		return
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	var image := root.get_texture().get_image()
	if image == null or image.is_empty() or image.save_png(args[0]) != OK:
		push_error("Native viewport did not produce a screenshot")
		quit(1)
		return
	print("PASS real Blazium viewport capture: %dx%d : %s" % [image.get_width(), image.get_height(), args[0]])
	game.queue_event({"kind": "key", "code": "KeyN", "down": true})
	game.queue_event({"kind": "key", "code": "KeyN", "down": false})
	if not await _until(func() -> bool:
		var stream := game_audio.get("_music") as AudioStreamPlayer
		return game_audio.get("_track") == "noche" and stream != null and stream.playing and stream.get_playback_position() > 0.1,
		game):
		push_error("Native nighttime soundtrack stream did not advance")
		quit(1)
		return
	print("PASS native soundtrack streams advance and switch from day to night")
	game.queue_event({"kind": "key", "code": "Escape", "down": true})
	await _until(func() -> bool: return not game.last_ui.get("locked", false), game)
	game.queue_free()
	await process_frame
	quit()

func _until(check: Callable, game: Node) -> bool:
	var limit := Time.get_ticks_msec() + 25000
	while Time.get_ticks_msec() < limit and game.phase != "failed":
		if check.call():
			return true
		await create_timer(0.01).timeout
	return false
