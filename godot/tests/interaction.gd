extends SceneTree

func _initialize() -> void:
	call_deferred("_test")

func _test() -> void:
	var path := "res://scripts/interaction.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot interaction implementation missing")
		quit(1)
		return
	var controller: Script = load(path)
	var aim: Variant = controller.new()
	var near := Vector3(0, 1.21, 4.0)
	var far := Vector3(0, 1.21, 3.0)
	var awake := {"visita": "juan"}
	assert(aim.target(near, Vector3.BACK, awake) == "door")
	assert(aim.target(far, Vector3.BACK, awake).is_empty())
	assert(aim.target(near, Vector3.BACK, {}).is_empty())
	assert(aim.target(near, Vector3.FORWARD, awake).is_empty())
	aim.solids = [[0.0, 4.9, 0.94, 0.31]]
	assert(aim.target(near, Vector3.BACK, awake).is_empty())
	assert(aim.target(Vector3(-3.2, 1.64, -3.12), Vector3(-1.44, -1.11, -1.09).normalized(), {}) == "bed")
	print("LA_CASA_INTERACTION_OK: sight angle, original 2.14-unit limit, walls, visitor gating")
	quit()
