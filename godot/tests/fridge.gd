extends SceneTree

var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _test() -> void:
	var path := "res://scripts/fridge.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot fridge implementation missing")
		quit(1)
		return
	var controller: Script = load(path)
	var fridge: Variant = controller.new()
	fridge.sync([0, 1, 2, 3, 4, 5])
	check(fridge.slots == [0, 1, 2, 3, 4, 5], "starts with original six can slots")
	fridge.sync([1, 2, 3, 4, 5, 6, 12])
	check(fridge.slots == [6, 1, 2, 3, 4, 5], "replacement uses empty slot while untouched cans stay put")
	fridge.toggle()
	check(not fridge.update(0.1, Vector2(3.13, 1.99)) and fridge.goal == 0.0, "needs space to swing")
	fridge.toggle()
	check(fridge.update(0.25, Vector2(4.5, 3.3)), "moves with space")
	check(is_equal_approx(fridge.angle, 0.72), "original opening speed")
	check(fridge.drinkable(0) == null, "cans unavailable behind partly open door")
	fridge.update(1.0, Vector2(4.5, 3.3))
	check(is_equal_approx(fridge.angle, 1.64) and fridge.drinkable(0) == 6, "fully opened exposes real can ID")
	if not failures.is_empty():
		push_error("Fridge failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_FRIDGE_OK: can slots, collision reversal, opening speed, drink threshold")
	quit()
