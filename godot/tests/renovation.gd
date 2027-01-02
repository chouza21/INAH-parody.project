extends SceneTree

const Renovation := preload("res://scripts/renovation.gd")
const Fridge := preload("res://scripts/fridge.gd")
const Player := preload("res://scripts/player.gd")
const Interaction := preload("res://scripts/interaction.gd")
const Residents := preload("res://scripts/residents.gd")
const ORIGINS := [Vector2(3.9, 4.6), Vector2(3.5, 5.4), Vector2(3.1, 2.7),
	Vector2(-4.45, 2.4), Vector2(0, -0.65), Vector2(-2.8, 1.65)]
var failures: Array[String] = []
var commits: Array[String] = []

func _initialize() -> void:
	_run.call_deferred()

func _check(condition: bool, message: String) -> void:
	if not condition:
		failures.append(message)

func _coords_equal(a: Array, b: Array) -> bool:
	if a.size() != b.size():
		return false
	for i in a.size():
		for j in 4:
			if absf(float(a[i][j]) - float(b[i][j])) > 0.00001:
				return false
	return true

func _run() -> void:
	var repo := ProjectSettings.globalize_path("res://../").simplify_path()
	var output: Array = []
	if OS.execute("node", [repo.path_join("godot/tests/renovation_fixture.mjs")], output, true) != 0:
		printerr(output)
		quit(1)
		return
	var sample: Dictionary = JSON.parse_string(output[0])
	var baseline: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://assets/house.json"))
	var world := Node3D.new()
	root.add_child(world)
	var visual := (load("res://assets/house.glb") as PackedScene).instantiate()
	world.add_child(visual)
	var ren := Renovation.new()
	if not ren.bind(world, baseline):
		printerr("Renovation import contract failed")
		quit(1)
		return
	var player := Player.new()
	world.add_child(player)
	var residents := Residents.new()
	world.add_child(residents)
	player.solids = ren.solids
	var aim := Interaction.new()
	aim.solids = ren.solids
	aim.configure(baseline.actions)
	var fridge := Fridge.new()
	var resident_guard := func(point: Vector2, group: String, delta: Transform3D) -> bool:
		return ren.occupant_hits(residents, {}, point, group, delta)
	var commit := func(id: String) -> bool:
		commits.append(id)
		return true
	var origins: Dictionary = {}
	for group: String in baseline.movable:
		origins[group] = _mesh(world.find_child(group, true, false)).global_position
	_check(ren.sync(sample.initial.view), "initial view schema")
	_check(ren.target_hit(Vector3(3.9, 1.58, 4.6), Vector3(-1, -0.7, 0)).is_empty(), "no action before offer accepted")
	for i in sample.jobs.size():
		var pair: Dictionary = sample.jobs[i]
		var action: Dictionary = pair.before.view.action
		var id: String = action.id
		var group: String = action.group
		_check(ren.sync(pair.before.view), id + " pending view")
		_check(_coords_equal(ren.solids, pair.before.solids), id + " before padded solids")
		var spot: Vector2 = ORIGINS[i]
		player.position = Vector3(spot.x, 1.58, spot.y)
		var node := world.find_child(group, true, false) as Node3D
		_check(not player.blocked(spot) and not fridge.hits(spot), id + " free source viewpoint")
		_check(_aim_group(ren, node, player.position, id), id + " reachable on imported scene")
		var child := _mesh(node)
		var original_position: Vector3 = origins[group]
		var p: Array = baseline.movable[group].pivot
		var pivot := Vector3(p[0], 0, p[1])
		var d: Array = action.next
		var expected := pivot + (original_position - pivot).rotated(Vector3.UP, d[3]) + Vector3(d[0], d[2], d[1])
		if id == "mesa":
			var encroached := Vector2(3.58, 4.65)
			_check(not player.blocked(encroached), "edge position is initially free")
			var rejected: Dictionary = ren.confirm(id, encroached, fridge.hits, resident_guard, commit)
			_check(rejected.get("reason") == "blocked" and commits.is_empty(), "blocked move does not call worker")
			_check(child.global_position.is_equal_approx(original_position) and not player.blocked(encroached), "no visible or solid mutation on rejection")
		_check(ren.confirm(id, spot, fridge.hits, resident_guard, commit).get("ok") == true, id + " safe confirmation")
		_check(ren.sync(pair.after.view), id + " committed view")
		_check(child.global_position.is_equal_approx(expected), id + " mesh source pivot transform")
		_check(_coords_equal(player.solids, pair.after.solids) and aim.solids == player.solids, id + " camera/ray use updated source solids")
		if id == "mesa":
			_check(player.blocked(Vector2(3.58, 4.65)), "updated collision blocks old edge position")
		_check(ren.sync(pair.after.view) and child.global_position.is_equal_approx(expected), id + " idempotent on reload")
		_check(ren.confirm(id, spot, fridge.hits, resident_guard, commit).get("ok") == false, id + " duplicate confirmation refused")
	_check(commits == ["mesa", "silla", "nevera", "sofa", "cuadro", "tele"], "only approved move attempts committed")
	var hinge := world.find_child("FridgeHinge", true, false) as Node3D
	var can := world.find_child("Can_3", true, false) as Node3D
	_check(absf(hinge.global_position.x - Fridge.PIVOT.x - 0.04) < 0.00001, "hinge is a moving descendant")
	_check(absf(can.global_position.x - fridge.can_position(3).x - 0.04) < 0.00001, "can is a moving descendant")
	_check(ren.sync(sample.legacy.view), "legacy load with preparations")
	_check(_coords_equal(ren.solids, sample.legacy.solids), "saved legacy moves and exact preparation solid")
	_check(ren.offset("televisor").is_equal_approx(Vector3(0.14, 0, 0.13)), "legacy broken TV plus renovation")
	for group: String in ["mesa", "mesita", "silla", "televisor"]:
		var child := _mesh(world.find_child(group, true, false))
		_check(child.global_position.is_equal_approx(origins[group] + ren.offset(group)), group + " legacy mesh position")
	_check(player.blocked(Vector2(0.78, -4.97)), "preparations add the source obstruction")
	var prep := world.find_child("RenovationPreparations", true, false) as Node3D
	_check(prep != null and prep.visible, "preparation resources visible")
	_check(ren.target_hit(Vector3(0.2, 1.4, -4.7), Vector3(0.8, -0.25, -0.2)).get("id") == "renovation:preparativos", "preparation examination ray")
	_check(ren.sync(sample.initial.view) and not player.blocked(Vector2(0.78, -4.97)), "reset removes preparation obstruction")
	_check(not prep.visible, "reset hides preparation mesh")
	if failures.is_empty():
		print("LA_CASA_RENOVATION_IMPORTED_OK")
	else:
		for failure in failures:
			printerr(failure)
	quit(0 if failures.is_empty() else 1)

func _mesh(node: Node) -> MeshInstance3D:
	if node is MeshInstance3D:
		return node
	for child in node.get_children():
		var found := _mesh(child)
		if found != null:
			return found
	return null

func _aim_group(ren: RefCounted, node: Node, from: Vector3, id: String) -> bool:
	if node is MeshInstance3D:
		var mesh := node as MeshInstance3D
		var points := mesh.mesh.get_faces()
		for i in range(0, points.size(), 3):
			var center := mesh.to_global((points[i] + points[i+1] + points[i+2]) / 3.0)
			if ren.target_hit(from, center - from).get("id") == "renovation:" + id:
				return true
	for child in node.get_children():
		if _aim_group(ren, child, from, id):
			return true
	return false
