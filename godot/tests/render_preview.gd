extends SceneTree

func _initialize() -> void:
	call_deferred("_test")

func _test() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() != 1 or DisplayServer.get_name() == "headless":
		push_error("Pass a writable PNG path to this graphical render test.")
		quit(1)
		return
	var scene: PackedScene = load("res://main.tscn")
	var game: Variant = scene.instantiate()
	game.save_path = "user://render-check.json"
	root.add_child(game)
	if not game.ready_to_play:
		quit(1)
		return
	game.hud.set_menu(false, false, false)
	for i in 4:
		await RenderingServer.frame_post_draw
	var image := root.get_texture().get_image()
	if image == null or image.is_empty() or image.save_png(args[0]) != OK:
		push_error("Godot render image could not be saved")
		quit(1)
		return
	print("LA_CASA_RENDER_OK: %sx%s" % [image.get_width(), image.get_height()])
	game.free()
	quit()
