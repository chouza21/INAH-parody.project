extends Camera3D
## The original player was a planar, axis-separated first-person controller.

const SPAWN := Vector3(-2.51, 1.64, -2.62)
const SPAWN_ROTATION := Vector3(-0.276, 1.003, 0.0)
const WALK_SPEED := 1.62
const SPRINT_SPEED := 2.78
const LOOK_SENSITIVITY := 0.002
const PITCH_LIMIT := 1.45

var solids: Array = []
var extra_collision: Callable

func reset() -> void:
	position = SPAWN
	rotation = SPAWN_ROTATION

func look(movement: Vector2) -> void:
	rotation.y -= movement.x * LOOK_SENSITIVITY
	rotation.x = clampf(rotation.x - movement.y * LOOK_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT)

func blocked(point: Vector2) -> bool:
	for bounds: Array in solids:
		if absf(float(bounds[0]) - point.x) < float(bounds[2]) and absf(float(bounds[1]) - point.y) < float(bounds[3]):
			return true
	return extra_collision.is_valid() and extra_collision.call(point)

func walk(direction: Vector2, fast: bool, delta: float) -> void:
	var input := direction.limit_length(1.0)
	if input == Vector2.ZERO:
		return
	var s := sin(rotation.y)
	var c := cos(rotation.y)
	var speed := (SPRINT_SPEED if fast else WALK_SPEED) * delta
	var offset := Vector2(c * input.x + s * input.y, -s * input.x + c * input.y) * speed
	if not blocked(Vector2(position.x + offset.x, position.z)):
		position.x += offset.x
	if not blocked(Vector2(position.x, position.z + offset.y)):
		position.z += offset.y
