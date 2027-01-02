extends RefCounted
## Crosshair targets from the same world coordinates as the v0.8 browser scene.

const LIMIT := 2.14
const PLAYER_PADDING := 0.24
const ZONES := [
	["door", Vector3(0, 1.21, 5.585), Vector3(1.31, 2.32, 0.045)],
	["tv", Vector3(-2.163, 0.976, 1.68), Vector3(0.024, 0.848, 1.213)],
	["phone", Vector3(1.005, 1.43, 5.19), Vector3(0.23, 0.49, 0.36)],
	["bed", Vector3(-4.64, 0.45, -4.21), Vector3(2.09, 0.24, 1.69)],
	["bed", Vector3(-4.28, 0.53, -4.21), Vector3(1.46, 0.29, 1.755)],
]

var solids: Array = []
var extra_zones: Array = []
var source_zones: Array = []

func configure(action_groups: Dictionary) -> void:
	source_zones.clear()
	for pair: Array in [["bed", "bed"], ["television", "tv"], ["telephone", "phone"], ["front_door", "door"]]:
		for coords: Array in action_groups.get(pair[0], {}).get("boxes", []):
			if coords.size() == 6:
				source_zones.append([pair[1], Vector3(coords[0], coords[1], coords[2]), Vector3(coords[3], coords[4], coords[5]) * 2.0])

func target(from: Vector3, direction: Vector3, state: Dictionary) -> String:
	return str(target_hit(from, direction, state).get("id", ""))

func target_hit(from: Vector3, direction: Vector3, state: Dictionary) -> Dictionary:
	var to := from + direction.normalized() * LIMIT
	var closest := LIMIT + 0.0001
	var id := ""
	var active: Variant = state.get("persecucion", {}).get("activa")
	var dangerous: bool = not (active as Dictionary).is_empty() if active is Dictionary else active == true
	var main_zones: Array = ZONES if source_zones.is_empty() else source_zones
	for zone: Array in main_zones + extra_zones:
		var kind: String = zone[0]
		if kind == "door" and state.get("visita") == null:
			continue
		if dangerous and kind != "door":
			continue
		var center: Vector3 = zone[1]
		var size: Vector3 = zone[2]
		var hit: Variant = AABB(center - size * 0.5, size).intersects_segment(from, to)
		if hit != null and from.distance_to(hit) < closest:
			closest = from.distance_to(hit)
			id = kind
	if id.is_empty() or wall_distance(from, direction) < closest - 0.015:
		return {}
	return {"id": id, "distance": closest}

func wall_distance(from: Vector3, direction: Vector3) -> float:
	var to := from + direction.normalized() * LIMIT
	var closest := LIMIT + 0.0001
	for bounds: Array in solids:
		var half_x := float(bounds[2]) - PLAYER_PADDING
		var half_z := float(bounds[3]) - PLAYER_PADDING
		if minf(half_x, half_z) > 0.091 or maxf(half_x, half_z) < 0.27:
			continue
		var wall := AABB(Vector3(float(bounds[0]) - half_x, 0.0, float(bounds[1]) - half_z), Vector3(2.0 * half_x, 2.8, 2.0 * half_z))
		var hit: Variant = wall.intersects_segment(from, to)
		if hit != null:
			closest = minf(closest, from.distance_to(hit))
	return closest
