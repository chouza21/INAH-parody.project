extends RefCounted
## Original swing and slot semantics from src/nevera.js.

const PIVOT := Vector3(3.63, 0.0, 1.885)
const OPEN_ANGLE := 1.64
const SPEED := 2.88
const DRINK_ANGLE := 1.53
const COUNT := 6

var angle := 0.0
var goal := 0.0
var slots: Array = [null, null, null, null, null, null]

func sync(ids: Array) -> void:
	for i in COUNT:
		if slots[i] != null and not ids.has(slots[i]):
			slots[i] = null
	for raw: Variant in ids:
		if slots.has(raw):
			continue
		var available := slots.find(null)
		if available == -1:
			break
		var preferred := posmod(int(raw), COUNT)
		slots[preferred if slots[preferred] == null else available] = raw

func hits(at: Vector2, test_angle: float = -1.0) -> bool:
	var a := angle if test_angle < 0.0 else test_angle
	var local := (at - Vector2(PIVOT.x, PIVOT.z)).rotated(a)
	return Vector2(local.x - clampf(local.x, -1.0, 0.0), local.y).length() < 0.32

func toggle() -> void:
	goal = 0.0 if goal > 0.0 else OPEN_ANGLE

func update(delta: float, player: Vector2) -> bool:
	if angle == goal:
		return true
	var next := move_toward(angle, goal, delta * SPEED)
	if hits(player, next):
		toggle()
		return false
	angle = next
	return true

func drinkable(slot: int) -> Variant:
	if angle <= DRINK_ANGLE or slot < 0 or slot >= COUNT:
		return null
	return slots[slot]

func can_position(slot: int) -> Vector3:
	return Vector3(2.79 + slot * 0.136, 1.162, 1.684)

func zones() -> Array:
	var output: Array = []
	var transform := Transform3D(Basis(Vector3.UP, angle), PIVOT)
	for piece: Array in [
		[Vector3(-1.0, 0.0285, -0.061), Vector3(1.0, 1.527, 0.122)],
		[Vector3(-1.0, 1.5685, -0.061), Vector3(1.0, 0.387, 0.122)],
	]:
		var bounds: AABB = transform * AABB(piece[0], piece[1])
		output.append(["fridge", bounds.get_center(), bounds.size])
	for x: float in [2.67, 3.59]:
		output.append(["fridge", Vector3(x, 1.0, 1.47), Vector3(0.08, 1.98, 0.762)])
	if angle > DRINK_ANGLE:
		for i in COUNT:
			if slots[i] != null:
				output.append(["can_%s" % i, can_position(i), Vector3(0.118, 0.318, 0.118)])
	return output
