extends SceneTree

var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _test() -> void:
	var scene: PackedScene = load("res://main.tscn")
	var game: Variant = scene.instantiate()
	game.save_path = "user://beer-recovery-test.json"
	root.add_child(game)
	await process_frame
	check(game.ready_to_play, "native scene starts")
	if game.ready_to_play:
		game.hud.started.emit()
		game.advance("order")
		for i in 6:
			game.advance("drink", {"id": i})
		check(int(game.state.get("capitulo063", {}).get("desmayo", 0)) == 1, "six cans trigger original day-one fainting flag")
		for i in 224:
			await physics_frame
		check(int(game.state.get("dia", 0)) == 2, "Godot fainting transition invokes original recovery path")
		check(game.camera.position.is_equal_approx(Vector3(0, 1.64, 2.55)), "wake-up changes to the original floor location")
		check(is_equal_approx(game.camera.rotation.y, -PI / 2.0), "wake-up faces the original direction")
		check(game.state.get("latas", []).size() == 6, "ordered beer arrives at the recovered dawn")
		for i in 6:
			game.advance("drink", {"id": i})
		check(game._terror.bloquea(), "consecutive fainting days start the original intoxication death scene")
		for i in 1000:
			await physics_frame
		check(game.hud.end_visible(), "consecutive fainting days trigger native Game Over")
		check(game.hud._end_title.text == "GAME OVER — INTOXICACIÓN", "original intoxication Game Over title")
		game.hud.retry_requested.emit()
		check(not game.hud.end_visible() and game.hud.menu_visible(), "retry returns from Game Over")
		check(int(game.state.get("dia", 0)) == 2 and game.state.get("final") == null and game.state.get("latas", []).size() == 6, "retry restores the dawn checkpoint for the same day")
	game.free()
	if not failures.is_empty():
		push_error("Recovery failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_RECOVERY_OK: original six-can faint, native floor wake, dawn order delivery")
	quit()
