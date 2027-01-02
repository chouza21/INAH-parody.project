extends Node3D
## Native port of src/anomaliasVista07.js (La Casa v0.8).
##
## The live partida (Node worker through `apply`) owns every rule transition;
## this node owns only the view: textures, lights, furniture, silhouette sprites,
## interaction zones and the photo target resolver.
##
## Wiring contract (parent controller):
##   var anomalies := preload("res://scripts/anomalies.gd").new()
##   add_child(anomalies)
##   anomalies.bind(house_glb_root, house_json, {
##       "apply": func(op, args): return advance(op, args),   # required: engine.mjs ops
##       "camera": camera,                                    # Camera3D
##       "solids": camera.solids,                             # same Array mutated in place
##       "residents": residents,                              # optional: room emptiness
##       "lights": {"Light_15": light, ...},                  # optional; else finds parent Light_*
##       "talk_open": func(): return hud.dialogue_open(),     # optional
##       "tv_hook": func(mode): return false,                 # optional TV screen hook
##       "extra_occupants": func(): return [],                # optional extra body positions
##   })
##   every frame: anomalies.tick(delta)            # skipped while dialogue is open
##   after state changes: anomalies.sync(reply.state)
##   E key / crosshair: anomalies.zone_hit(from, dir, reach) -> {key, label, distance}
##   examine the hit: anomalies.examine(key)
##   KeyP: if anomalies.key("KeyP"): show the panel (plano_requested signal)
##   photos: if anomalies.objetivo_foto() != null: pass it to the camera capture op
##   solids: assign camera.solids = anomalies.solids (same Array instance; chair and
##           AN05 door solids are mutated in place)
##
## Signals (parent audio/dialogue/HUD layers connect to these; nothing is played here):
##   notice_requested(text: String)
##   scene_requested(id: String, title: String, pages: Array)   # AN03 phone call
##   speech_requested(speaker: String, text: String)            # AN07 Juan echo voice
##   sound_requested(effect: String, params: Dictionary)        # eco/pasos/telefono/tv_noise/door
##   tv_mode_changed(mode: Variant)                             # null|"invertida"|"estatica"|"casa"
##   plano_requested(panel: Dictionary)                         # 'P' document panel
##   invalidate_requested()                                     # shadows changed
##   save_requested()
##   examined(key: String)
##   visitante_ofrecido(id: String)

signal notice_requested(text: String)
signal scene_requested(id: String, title: String, pages: Array)
signal speech_requested(speaker: String, text: String)
signal sound_requested(effect: String, params: Dictionary)
signal tv_mode_changed(mode: Variant)
signal plano_requested(panel: Dictionary)
signal invalidate_requested()
signal save_requested()
signal examined(key: String)
signal visitante_ofrecido(id: String)

const ASSETS := "res://assets/anomalies/"
const ROOM_KEYS := ["principal", "secundario", "bano"]
const VARIANTES_CUADRO := ["dos", "una", "ninguna", "cuatro", "vigila"]
const ROOM_ANOMALIES := ["AN02", "AN05", "AN07"]
const FILTERED_ANOMALIES := ["AN02", "AN04", "AN05", "AN06", "AN07"]
const CHAIR_HOME := Vector2(2.336, 3.976)
const CHAIR_TARGET := Vector2(4.46, 5.5)
# Source zone() coordinates: key -> [center (house coords), size, movable parent name]
const ZONE_SPECS := {
	"AP01": [Vector3(-1.05, 1.52, -0.65), Vector3(0.018, 0.5, 0.71), "cuadroPasillo"],
	"AP02": [Vector3(-4.2, 1.16, -0.31), Vector3(2.7, 2.1, 0.02), ""],
	"AP03": [Vector3(-2.2, 0.98, 1.68), Vector3(0.016, 0.84, 1.21), "televisor"],
	"AP04": [Vector3(-1.48, 1.92, 1.719), Vector3(0.016, 0.62, 0.62), ""],
	"AP05": [Vector3(-5.06, 1.556, -0.339), Vector3(0.48, 0.36, 0.016), ""],
	"AP06": [Vector3(4.46, 0.54, 5.5), Vector3(0.52, 1.06, 0.53), ""],
	"AP07": [Vector3(3.04, 1.77, -1.75), Vector3(1.18, 0.97, 0.01), ""],
	"AN01": [Vector3(-3.6, 1.55, 5.722), Vector3(1.43, 1.5, 0.015), ""],
	"AN02": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23), ""],
	"AN03": [Vector3(0.968, 1.4, 5.19), Vector3(0.18, 0.55, 0.35), ""],
	"AN04": [Vector3(-2.2, 0.98, 1.68), Vector3(0.016, 0.84, 1.21), "televisor"],
	"AN05": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23), ""],
	"AN06": [Vector3(0.0, 1.0, -5.43), Vector3(0.88, 2.0, 0.02), ""],
	"AN07": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23), ""],
}
const ZONE_DEFAULTS := {
	"AN02": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23)],
	"AN05": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23)],
	"AN07": [Vector3(-1.2, 1.1, -2.38), Vector3(0.21, 2.18, 1.23)],
}

# Caller-provided collaborators.
var apply: Callable
var camera: Camera3D
var player_solids: Array = []
var residents: Node3D
var talk_open: Callable
var tv_hook: Callable
var extra_occupants: Callable

var _bound := false
var _world: Node3D
var _state: Dictionary = {}
var _active: Array = []
var _meta: Dictionary = {}
var _labels: Dictionary = {}
var _rooms: Dictionary = {}
var _room_order: Array = []
var _etiquetas_llamada: Dictionary = {}
var _eco: Dictionary = {}

# Scene nodes (from house.glb; all named by export_house.mjs).
var _cuadro: MeshInstance3D
var _cuadro_template: Material
var _cuadro_key := ""
var _foto: MeshInstance3D
var _foto_template: Material
var _foto_normal: Texture2D
var _foto_key := ""
var _reloj: Array = []
var _libros: Array = []
var _bombillas: Array = []
var _silla: Node3D
var _silla_home := Vector3.ZERO
var _silla_movida := false
var _chair_solid: Variant = null
var _door_solid: Array = [0.0, 0.0, 0.29, 0.86]
var _tv_screen: MeshInstance3D
var _tv_template: Material
var _tv_saved_override: Material
var _tv_saved_basis: Basis
var _tv_applied := false
var _tv_applied_mode: Variant = null
var _tv_fallback_active := false
var _tv_mode_cache_key := ""
var _tv_mode_cache_value := "estatica"
var _tv_mode_cache_valid := false
var _tv_mode_cooldown := 0.0
var _mirror: Node3D
var _cuadro_yorick: MeshInstance3D
var _espectro: MeshInstance3D
var _vigia: MeshInstance3D
var _sombras: MeshInstance3D
var _puerta: Node3D
var _hallway: Array = []
var _zones: Dictionary = {}
var _zones_parent: Dictionary = {}
var _texture_cache: Dictionary = {}

# Runtime view state mirroring the browser closure.
var _firma := ""
var _segundo := -1
var _pulso := 0.0
var _ultimo_key := ""
var _ray_built := false
var _ray_all: StaticBody3D
var _ray_yorick: StaticBody3D

func bind(world: Node3D, baseline: Dictionary, options: Dictionary = {}) -> bool:
	if world == null:
		push_error("anomalies: bind needs the instantiated house.glb root")
		return false
	_world = world
	apply = options.get("apply", apply)
	camera = options.get("camera", camera)
	if options.has("solids"):
		player_solids = options.solids
	residents = options.get("residents", residents)
	talk_open = options.get("talk_open", talk_open)
	tv_hook = options.get("tv_hook", tv_hook)
	extra_occupants = options.get("extra_occupants", extra_occupants)
	if not apply.is_valid():
		push_error("anomalies: bind needs an apply(op, args) callable")
		return false
	var meta_reply: Dictionary = _call("anomalies_meta", {})
	if meta_reply.get("ok", false) != true or not meta_reply.get("result") is Dictionary:
		push_error("anomalies: engine.mjs must register the anomaly ops before bind")
		return false
	_meta = meta_reply.result
	_labels = _meta.get("labels", {})
	_rooms = _meta.get("rooms", {})
	_room_order = _meta.get("room_order", ROOM_KEYS)
	_etiquetas_llamada = _meta.get("llamada", {})
	_eco = _meta.get("eco", {})

	# Window (ventana = deco.ventanas.find(v => v.x < 0 && v.z > 0)) derived from
	# the exported house.json windows: pane z = source z + 0.05 * inward.
	var ventana_x := -3.6
	var ventana_z := 5.84
	for entry: Dictionary in baseline.get("windows", []):
		var pos: Array = entry.get("position", [])
		var inward: Array = entry.get("inward", [0, 0, 0])
		if pos.size() == 3 and float(pos[0]) < 0.0 and float(pos[2]) > 0.0:
			ventana_x = float(pos[0])
			ventana_z = float(pos[2]) - 0.05 * signf(float(inward[2]))
			break

	# Named GLB targets.
	_cuadro = world.find_child("Cuadro", true, false) as MeshInstance3D
	_foto = world.find_child("Foto", true, false) as MeshInstance3D
	for i in 2:
		var hand := world.find_child("Reloj_%d" % i, true, false) as MeshInstance3D
		if hand != null:
			_reloj.append(hand)
	for node: Node in world.find_children("Libro_*", "MeshInstance3D", true, false):
		_libros.append(node)
	for i in 2:
		var bulb := world.find_child("Bombilla_%d" % i, true, false) as MeshInstance3D
		if bulb != null:
			_bombillas.append(bulb)
	if _bombillas.is_empty():
		for node: Node in world.find_children("*", "MeshInstance3D", false, false):
			var mesh := node as MeshInstance3D
			if mesh != null and absf(mesh.position.x) < 0.001 and absf(mesh.position.y - 2.305) < 0.001 \
					and (absf(mesh.position.z - 4.46) < 0.001 or absf(mesh.position.z + 1.93) < 0.001):
				_bombillas.append(mesh)
	_silla = world.find_child("SillaCocina", true, false) as Node3D
	if _silla == null:
		# Coordinate fallback if a future export drops the group name.
		for node: Node in world.find_children("*", "MeshInstance3D", true, false):
			var mesh := node as MeshInstance3D
			if mesh != null and absf(mesh.position.x - 2.336) < 0.25 and absf(mesh.position.z - 3.976) < 0.25 \
					and mesh.position.y < 1.0 and mesh.position.y > 0.4:
				_silla = mesh.get_parent() as Node3D
				break
	if _silla != null:
		_silla_home = _silla.position
	_tv_screen = world.find_child("TVScreen", true, false) as MeshInstance3D
	_mirror = world.find_child("BathroomMirror", true, false) as Node3D
	_cuadro_yorick = world.find_child("CuadroYorick", true, false) as MeshInstance3D

	for parent_name: String in ["cuadroPasillo", "televisor"]:
		var holder := world.find_child(parent_name, true, false) as Node3D
		if holder != null:
			_zones_parent[parent_name] = holder

	# Materials: duplicate once as templates, then swap albedo textures per state.
	if _cuadro != null and _cuadro.mesh != null:
		var cuadro_material: Material = _cuadro.get_active_material(0)
		if cuadro_material == null and _cuadro.mesh.get_surface_count() > 0:
			cuadro_material = _cuadro.mesh.surface_get_material(0)
		if cuadro_material != null:
			_cuadro_template = cuadro_material.duplicate()
	if _foto != null and _foto.mesh != null:
		var base: Material = _foto.get_active_material(0)
		if base == null and _foto.mesh.get_surface_count() > 0:
			base = _foto.mesh.surface_get_material(0)
		if base != null:
			_foto_template = base.duplicate()
			if base is BaseMaterial3D:
				_foto_normal = base.albedo_texture
	if _tv_screen != null and _tv_screen.mesh != null:
		var tv_base: Material = _tv_screen.get_active_material(0)
		if tv_base == null and _tv_screen.mesh.get_surface_count() > 0:
			tv_base = _tv_screen.mesh.surface_get_material(0)
		if tv_base != null:
			_tv_template = tv_base.duplicate()
		_tv_saved_override = _tv_screen.get_surface_override_material(0)
		_tv_saved_basis = _tv_screen.transform.basis

	# Zones (invisible logical boxes from the source coordinates).
	for key: String in ZONE_SPECS:
		var spec: Array = ZONE_SPECS[key]
		var center: Vector3 = spec[0]
		var size: Vector3 = spec[1]
		if key == "AN01":
			center = Vector3(ventana_x, 1.55, ventana_z - 0.118)
		var holder: Node3D = null
		var parent_name: String = spec[2]
		if parent_name != "" and _zones_parent.has(parent_name):
			holder = _zones_parent[parent_name]
		_zones[key] = {"key": key, "center": center, "size": size, "parent": holder}

	# Dynamic visuals matching figura()/hoja() from the source.
	_espectro = _make_figure("Espectro", Vector2(0.5, 0.92), Vector3(3.18, 1.76, -1.759), 0.0, "espectro", 0.68)
	_vigia = _make_figure("Vigia", Vector2(0.73, 1.44), Vector3(ventana_x + 0.25, 1.54, ventana_z - 0.069), PI, "vigia", 1.0)
	_sombras = _make_figure("Sombras", Vector2(0.94, 1.98), Vector3(0.0, 1.0, -5.43), 0.0, "espectro", 1.0)
	_puerta = _make_door()

	# Chair collision entry (source solids.find(v => v[0] === x && v[1] === z)).
	for entry: Variant in player_solids:
		if entry is Array and entry.size() >= 4 and absf(float(entry[0]) - CHAIR_HOME.x) < 0.01 \
				and absf(float(entry[1]) - CHAIR_HOME.y) < 0.01:
			_chair_solid = entry
			break

	# Hallway lights from house.json (role = hallway) and their authored energy.
	var light_map: Dictionary = options.get("lights", {})
	for fixture: Dictionary in baseline.get("lights", []):
		if fixture.get("role") != "hallway":
			continue
		var id: String = str(fixture.get("id", ""))
		var node: Light3D = null
		if light_map.has(id) and light_map[id] is Light3D:
			node = light_map[id]
		elif get_parent() != null:
			node = get_parent().find_child(id, true, false) as Light3D
		if node != null:
			_hallway.append({"light": node, "base": node.light_energy, "id": id})
	_bound = true
	_firma = ""
	_segundo = -1
	if is_inside_tree():
		_build_raycast()
	return true

func _call(op: String, args: Dictionary = {}) -> Dictionary:
	if not apply.is_valid():
		return {}
	var reply: Dictionary = apply.call(op, args)
	if reply.get("ok", false) == true and reply.get("state") is Dictionary and not reply.state.is_empty():
		_state = reply.state
	return reply

func get_state() -> Dictionary:
	return _state

func _refresh_active() -> void:
	var reply: Dictionary = _call("anomalies_active", {})
	if reply.get("ok", false) == true and reply.get("result") is Array:
		_active = reply.result.duplicate(true)

func active_anomalies() -> Array:
	return _active.duplicate(true)

func _merge_active() -> void:
	var a: Dictionary = _dict(_state.get("anomalias07"))
	var fresh := {}
	for slot: String in ["diurna", "ventana", "nocturna"]:
		var entry: Variant = a.get(slot)
		if entry is Dictionary and entry.get("key") is String:
			fresh[entry.key] = entry
	var out: Array = []
	for item: Variant in _active:
		if not item is Dictionary:
			continue
		var key: String = str(item.get("key", ""))
		if not fresh.has(key):
			continue
		var now: Dictionary = fresh[key]
		if now.get("fin", false) == true:
			continue
		var copy: Dictionary = item.duplicate(true)
		for field: String in ["variante", "mirada", "examinada", "resta", "sala"]:
			if now.has(field):
				copy[field] = now[field]
			else:
				copy.erase(field)
		out.append(copy)
	_active = out

func sync(state: Dictionary = {}) -> void:
	if not _bound:
		return
	if not state.is_empty():
		_state = state
	_refresh_active()
	actualizar()

func _find_active(key: String) -> Variant:
	for item: Variant in _active:
		if item is Dictionary and item.get("key") == key:
			return item
	return null

func _has_sala(a: Dictionary) -> bool:
	return a.get("sala") is String and not str(a.sala).is_empty()

func _has_resta(a: Dictionary) -> bool:
	var resta: Variant = a.get("resta")
	return (resta is float or resta is int) and float(resta) > 0.0

func _filtered_active() -> Array:
	var out: Array = []
	for item: Variant in _active:
		if not item is Dictionary:
			continue
		var key: String = str(item.get("key", ""))
		if key in FILTERED_ANOMALIES and not _has_sala(item) and not _has_resta(item):
			continue
		out.append(item)
	return out

func _find_in(list: Array, key: String) -> Variant:
	for item: Variant in list:
		if item is Dictionary and item.get("key") == key:
			return item
	return null

func _locate_chair_solid() -> Variant:
	for entry: Variant in player_solids:
		if entry is Array and entry.size() >= 4 and _near(float(entry[2]), 0.485) and _near(float(entry[3]), 0.48):
			var x: float = float(entry[0])
			var z: float = float(entry[1])
			if (_near(x, CHAIR_HOME.x) and _near(z, CHAIR_HOME.y)) \
					or (_near(x, CHAIR_TARGET.x) and _near(z, CHAIR_TARGET.y)):
				return entry
	return null

func _near(a: float, b: float, epsilon: float = 0.01) -> bool:
	return absf(a - b) <= epsilon

## Keeps the chair and AN05 door collision entries in the shared solids Array.
## Called on every actualizar()/tick() so a renovation rebuild (which recreates
## entries from house.json) cannot drop the anomaly collision state.
func _apply_solids_state() -> void:
	_chair_solid = _locate_chair_solid()
	if _chair_solid is Array and _silla_movida:
		_chair_solid[0] = CHAIR_TARGET.x
		_chair_solid[1] = CHAIR_TARGET.y
	var index: int = player_solids.find(_door_solid)
	if index != -1:
		player_solids.remove_at(index)
	var door_room := ""
	for item: Variant in _active:
		if item is Dictionary and item.get("key") == "AN05" and _has_sala(item) and item.get("fin", false) != true:
			door_room = str(item.sala)
			break
	if door_room != "" and _rooms.has(door_room):
		var room: Dictionary = _rooms[door_room]
		_door_solid[0] = float(room.x)
		_door_solid[1] = float(room.z)
		_door_solid[2] = 0.29
		_door_solid[3] = float(room.w) / 2.0 + 0.24
		player_solids.append(_door_solid)

func sync_solids() -> void:
	if _bound:
		_apply_solids_state()

func actualizar() -> void:
	if not _bound:
		return
	_apply_solids_state()
	var activos: Array = _filtered_active()
	var parts: Array = []
	for a: Dictionary in activos:
		parts.append("%s:%s:%s:%s:%s" % [str(a.get("key", "")), str(a.get("variante", "")),
			"1" if a.get("examinada", false) == true else "0", str(a.get("sala", "")),
			"1" if _has_resta(a) else "0"])
	var firma: String = "|".join(parts) if not parts.is_empty() else "-"
	if firma == _firma:
		return
	_firma = firma
	var hay := func(key: String) -> Variant: return _find_in(activos, key)
	if not _mover_silla(bool(hay.call("AP06") != null)):
		_firma = ""
	var ap01: Variant = hay.call("AP01")
	var variante: Variant = ap01.get("variante") if ap01 is Dictionary else null
	_set_cuadro(variante if variante is String else null)
	_set_foto(hay.call("AP05") != null)
	var hay_ap02: bool = hay.call("AP02") != null
	for mesh: MeshInstance3D in _libros:
		mesh.visible = not hay_ap02
	if hay.call("AP03") != null:
		_set_tv_mode("invertida")
	elif hay.call("AN04") is Dictionary:
		_set_tv_mode(_modo_tv(hay.call("AN04")))
	else:
		_set_tv_mode(null)
	var an06: bool = hay.call("AN06") != null
	for entry: Dictionary in _hallway:
		var light: Light3D = entry.light
		light.light_energy = 0.0 if an06 else float(entry.base)
	for bulb: MeshInstance3D in _bombillas:
		bulb.visible = not an06
	if _sombras != null:
		_sombras.visible = an06
	# Reset room zones to their default (no sala) shape, then apply active rooms.
	for key: String in ZONE_DEFAULTS:
		if _zones.has(key):
			_zones[key].center = ZONE_DEFAULTS[key][0]
			_zones[key].size = ZONE_DEFAULTS[key][1]
	for a: Dictionary in activos:
		if not _has_sala(a):
			continue
		var sala: String = str(a.sala)
		if not _rooms.has(sala):
			continue
		var room: Dictionary = _rooms[sala]
		var key: String = str(a.key)
		if _zones.has(key):
			_zones[key].center = Vector3(float(room.x), 1.1, float(room.z))
			_zones[key].size = Vector3(0.21, 2.18, float(room.w))
		if key == "AN05" and _puerta != null:
			_puerta.position = Vector3(float(room.x), 0.0, float(room.z))
			_puerta.scale = Vector3(1.0, 1.0, float(room.w))
	_apply_solids_state()
	if _puerta != null:
		_puerta.visible = hay.call("AN05") != null
	if _espectro != null:
		_espectro.visible = hay.call("AP07") != null
	if _vigia != null:
		_vigia.visible = hay.call("AN01") != null
	invalidate_requested.emit()

func _remove_door_solid() -> void:
	var index: int = player_solids.find(_door_solid)
	if index != -1:
		player_solids.remove_at(index)

func _mover_silla(move: bool) -> bool:
	if _silla_movida == move:
		return true
	var a: float = CHAIR_TARGET.x if move else CHAIR_HOME.x
	var b: float = CHAIR_TARGET.y if move else CHAIR_HOME.y
	var px: float = _player_x()
	var pz: float = _player_z()
	if absf(px - a) < 0.49 and absf(pz - b) < 0.49:
		return false
	_chair_solid = _locate_chair_solid()
	if _chair_solid is Array:
		_chair_solid[0] = a
		_chair_solid[1] = b
	if _silla != null:
		_silla.position = _silla_home + Vector3(a - CHAIR_HOME.x, 0.0, b - CHAIR_HOME.y)
	_silla_movida = move
	return true

func _player_x() -> float:
	return camera.global_position.x if camera != null else 0.0

func _player_z() -> float:
	return camera.global_position.z if camera != null else 0.0

func _set_cuadro(variante: Variant) -> void:
	if _cuadro == null or _cuadro_template == null:
		return
	var name := "cuadro_normal"
	if variante is String and variante in VARIANTES_CUADRO:
		name = "cuadro_" + variante
	if name == _cuadro_key:
		return
	_cuadro_key = name
	var material: Material = _cuadro_template.duplicate()
	if material is BaseMaterial3D:
		material.albedo_texture = _texture(name)
	_cuadro.set_surface_override_material(0, material)

func _set_foto(active: bool) -> void:
	if _foto == null or _foto_template == null:
		return
	var name := "foto_ap05" if active else "foto_normal"
	if name == _foto_key:
		return
	_foto_key = name
	var material: Material = _foto_template.duplicate()
	if material is BaseMaterial3D:
		material.albedo_texture = _texture(name) if active else _foto_normal
	_foto.set_surface_override_material(0, material)

func _texture(name: String) -> Texture2D:
	if _texture_cache.has(name):
		return _texture_cache[name]
	var tex: Texture2D = null
	var path := ASSETS + name + ".png"
	if FileAccess.file_exists(path):
		var image := Image.load_from_file(ProjectSettings.globalize_path(path))
		if image != null:
			image.generate_mipmaps()
			tex = ImageTexture.create_from_image(image)
	if tex == null and ResourceLoader.exists(path):
		tex = load(path)
	if tex == null:
		push_warning("anomalies: missing texture " + path)
	_texture_cache[name] = tex
	return tex

func _make_figure(node_name: String, size: Vector2, house_pos: Vector3, angle: float,
		texture_name: String, opacity: float) -> MeshInstance3D:
	var mesh := MeshInstance3D.new()
	mesh.name = node_name
	var quad := QuadMesh.new()
	quad.size = size
	mesh.mesh = quad
	var material := StandardMaterial3D.new()
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	material.albedo_texture = _texture(texture_name)
	material.albedo_color = Color(1.0, 1.0, 1.0, opacity)
	material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	material.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_DISABLED
	material.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	material.texture_repeat = false
	mesh.material_override = material
	mesh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mesh.position = house_pos
	mesh.rotation.y = angle
	mesh.visible = false
	_world.add_child(mesh)
	return mesh

func _make_door() -> Node3D:
	var group := Node3D.new()
	group.name = "PuertaAN05"
	var pieces := [
		[Vector3(0.0, 1.08, 0.0), Vector3(0.07, 2.13, 1.0), "553025"],
		[Vector3(0.0, 0.56, -0.21), Vector3(0.086, 0.87, 0.36), "724632"],
		[Vector3(0.0, 0.56, 0.21), Vector3(0.086, 0.87, 0.36), "724632"],
		[Vector3(0.0, 1.59, -0.21), Vector3(0.086, 0.87, 0.36), "724632"],
		[Vector3(0.0, 1.59, 0.21), Vector3(0.086, 0.87, 0.36), "724632"],
		[Vector3(0.0, 1.0, 0.39), Vector3(0.17, 0.055, 0.14), "bf9658"],
	]
	for piece: Array in pieces:
		var mesh := MeshInstance3D.new()
		var box := BoxMesh.new()
		box.size = piece[1]
		mesh.mesh = box
		var material := StandardMaterial3D.new()
		material.albedo_color = Color(str("#", piece[2]))
		material.roughness = 1.0
		mesh.material_override = material
		mesh.position = piece[0]
		mesh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		group.add_child(mesh)
	group.visible = false
	_world.add_child(group)
	return group

func _tv_restore() -> void:
	if _tv_screen == null:
		return
	_tv_screen.set_surface_override_material(0, _tv_saved_override)
	_tv_screen.transform.basis = _tv_saved_basis
	_tv_fallback_active = false

func _set_tv_mode(mode: Variant) -> void:
	if _tv_screen == null:
		if mode != _tv_applied_mode:
			_tv_applied_mode = mode
			tv_mode_changed.emit(mode)
		return
	if _tv_applied and _tv_applied_mode == mode:
		return
	if mode == null and not _tv_applied:
		_tv_applied_mode = null
		return
	if not _tv_applied:
		# Snapshot whatever the parent TV system had on screen when the anomaly
		# starts, so leaving the anomaly restores it instead of clobbering it.
		_tv_saved_override = _tv_screen.get_surface_override_material(0)
		_tv_saved_basis = _tv_screen.transform.basis
		var active: Material = _tv_screen.get_active_material(0)
		_tv_template = active.duplicate() if active != null else _tv_template
	# A hook owns the screen completely: release our own fallback first.
	if _tv_fallback_active:
		_tv_restore()
	_tv_applied = true
	_tv_applied_mode = mode
	var handled := false
	if tv_hook.is_valid():
		handled = tv_hook.call(mode) == true
	if not handled:
		if mode == null:
			_tv_restore()
		elif mode == "invertida":
			# Three rotates the normal texture PI about its center; rotating the
			# screen quad about its own normal is pixel-equivalent.
			_tv_screen.set_surface_override_material(0, _tv_saved_override)
			_tv_screen.transform.basis = _tv_saved_basis * Basis(Vector3(0, 0, 1), PI)
			_tv_fallback_active = true
		else:
			var material: Material = _tv_template.duplicate() if _tv_template != null else StandardMaterial3D.new()
			if material is BaseMaterial3D:
				material.albedo_texture = _texture("tv_" + str(mode))
				if material is StandardMaterial3D:
					material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
			_tv_screen.set_surface_override_material(0, material)
			_tv_screen.transform.basis = _tv_saved_basis
			_tv_fallback_active = true
	if mode == null:
		_tv_applied = false
	tv_mode_changed.emit(mode)

func _modo_tv(a: Dictionary) -> String:
	var variante: Variant = a.get("variante")
	if variante != "casa":
		return "estatica"
	var resta: float = float(a.get("resta", 0.0))
	var key := "casa:%.4f" % resta
	if key == _tv_mode_cache_key and _tv_mode_cache_valid:
		return _tv_mode_cache_value
	# The JS selector stays authoritative; a short cooldown only avoids one IPC
	# round-trip per physics frame during the 7 s countdown.
	if _tv_mode_cache_valid and _tv_mode_cooldown > 0.0:
		return _tv_mode_cache_value
	var reply: Dictionary = _call("anomalies_tv_mode", {"variante": "casa", "resta": resta})
	var value := "estatica"
	if reply.get("ok", false) == true and reply.get("result") is String:
		value = reply.result
	_tv_mode_cache_key = key
	_tv_mode_cache_value = value
	_tv_mode_cache_valid = true
	_tv_mode_cooldown = 0.05
	return value

func _reloj_update() -> void:
	if _reloj.size() < 2:
		return
	var ahora: int = int(floor(float(_state.get("tiempo", 0.0))))
	if ahora == _segundo:
		return
	if _find_active("AP04") != null:
		return
	_segundo = ahora
	for i in 2:
		var angle: float = (float(ahora) * PI) / (360.0 if i == 1 else 30.0) - (PI / 2.0 if i == 1 else 0.0)
		var r: float = 0.061 if i == 1 else 0.08
		var pos := Vector3(-1.45, 1.92 + r * cos(angle), 1.719 + r * sin(angle))
		var tilt := angle + (PI / 2.0 if i == 1 else 0.0)
		_set_house_transform(_reloj[i], Basis(Vector3.RIGHT, tilt), pos)
	if Vector2(_player_x() + 1.45, _player_z() - 1.719).length() < 5.0:
		invalidate_requested.emit()

func _set_house_transform(node: Node3D, local_basis: Basis, house_pos: Vector3) -> void:
	var parent := node.get_parent() as Node3D
	if parent != null and parent.is_inside_tree() and _world != null and _world.is_inside_tree():
		var target: Transform3D = _world.global_transform * Transform3D(local_basis, house_pos)
		node.transform = parent.global_transform.affine_inverse() * target
	else:
		node.transform = Transform3D(local_basis, house_pos)

func _ndc(world_point: Vector3) -> Vector3:
	if camera == null:
		return Vector3(9, 9, 9)
	var view: Vector3 = camera.global_transform.affine_inverse() * world_point
	var p: Projection = camera.get_camera_projection()
	var clip := Vector4(
		p.x.x * view.x + p.y.x * view.y + p.z.x * view.z + p.w.x,
		p.x.y * view.x + p.y.y * view.y + p.z.y * view.z + p.w.y,
		p.x.z * view.x + p.y.z * view.y + p.z.z * view.z + p.w.z,
		p.x.w * view.x + p.y.w * view.y + p.z.w * view.z + p.w.w)
	if clip.w <= 0.000001 or view.z >= 0.0:
		return Vector3(9, 9, 9)
	return Vector3(clip.x / clip.w, clip.y / clip.w, clip.z / clip.w)

func _blocked() -> bool:
	return talk_open.is_valid() and talk_open.call() == true

func _ruido(tipo: String, x: float, z: float) -> void:
	var px: float = _player_x()
	var pz: float = _player_z()
	var yaw: float = camera.global_rotation.y if camera != null else 0.0
	var dx: float = x - px
	var dz: float = z - pz
	var dist: float = sqrt(dx * dx + dz * dz)
	var pan: float = (dx * cos(yaw) - dz * sin(yaw)) / maxf(0.1, dist)
	var volume: float = 1.0 / (1.0 + dist * 0.21)
	sound_requested.emit(tipo, {"x": x, "z": z, "pan": pan, "volume": volume})

func _inside_room(sala: String, x: float, z: float) -> bool:
	if not _rooms.has(sala):
		return false
	var bounds: Dictionary = _rooms[sala].get("inside", {})
	if bounds.has("x_lt") and not (x < float(bounds.x_lt)):
		return false
	if bounds.has("x_gt") and not (x > float(bounds.x_gt)):
		return false
	if bounds.has("z_lt") and not (z < float(bounds.z_lt)):
		return false
	if bounds.has("z_gt") and not (z > float(bounds.z_gt)):
		return false
	return true

func _vacia(sala: String) -> bool:
	if residents != null:
		for child: Node in residents.get_children():
			if child is Node3D and child.is_visible_in_tree():
				var p: Vector3 = child.global_position
				if _inside_room(sala, p.x, p.z):
					return false
	if extra_occupants.is_valid():
		var list: Variant = extra_occupants.call()
		if list is Array:
			for p: Variant in list:
				if p is Vector3 and _inside_room(sala, p.x, p.z):
					return false
				if p is Vector2 and _inside_room(sala, p.x, p.y):
					return false
	return true

func _nocturna(a: Dictionary, dt: float) -> void:
	var key: String = str(a.get("key", ""))
	if _ultimo_key != key:
		_ultimo_key = key
		_pulso = 0.0
	if key == "AN03":
		_pulso -= dt
		if _pulso <= 0.0:
			_pulso = 3.0
			_ruido("telefono", 1.0, 5.19)
		return
	var px: float = _player_x()
	var pz: float = _player_z()
	if key == "AN04":
		var tv_pos: Vector3 = _tv_screen.global_position if _tv_screen != null \
			else (_world.global_transform * Vector3(-2.151, 0.984, 1.775))
		if not _has_resta(a) and px < -1.25 and pz > -1.1 and camera != null \
				and tv_pos.distance_to(camera.global_position) < 4.0:
			_call("iniciar_anomalia", {"key": key, "segundos": 7.0})
			_merge_active()
			sound_requested.emit("tv_noise", {"frequency": 0.0, "volume": 0.1, "lowpass": 3600.0,
				"delay": 0.0, "duration": 0.85, "end_frequency": 0.0})
			var started: Variant = _find_active("AN04")
			if started is Dictionary:
				a = started
		if _has_resta(a):
			var mode: String = _modo_tv(a)
			if _tv_applied_mode != mode:
				_set_tv_mode(mode)
				invalidate_requested.emit()
		return
	if key == "AN06":
		if not _has_resta(a) and absf(px) < 1.1 and pz > -3.3:
			_call("iniciar_anomalia", {"key": key, "segundos": 6.0})
			_merge_active()
		return
	if not (key in ROOM_ANOMALIES):
		return
	if not _has_sala(a):
		var empty := {}
		for sala: String in _room_order:
			empty[sala] = _vacia(sala)
		var reply: Dictionary = _call("anomalies_room", {"key": key, "x": px, "z": pz, "empty": empty})
		if reply.get("ok", false) != true or not reply.get("result") is String:
			return
		var sala: String = reply.result
		if key == "AN05":
			_call("asignar_sala_anomalia", {"key": key, "sala": sala})
		else:
			_call("iniciar_anomalia", {"key": key, "segundos": 18.0 if key == "AN02" else 15.0, "sala": sala})
		_merge_active()
		if key == "AN07":
			var texto: String = str(_eco.get(str(a.get("variante", "")), _eco.get("saludo", "")))
			var room: Dictionary = _rooms[sala]
			_ruido("eco", float(room.x) * 2.0, float(room.z))
			speech_requested.emit("juan", texto)
			notice_requested.emit("Desde %s: «%s»" % [str(room.name), texto])
		var refreshed: Variant = _find_active(key)
		if not (refreshed is Dictionary):
			return
		a = refreshed
	var sala_a: String = str(a.get("sala", ""))
	if not _rooms.has(sala_a):
		return
	if not _vacia(sala_a):
		_call("agotar_anomalia", {"key": key})
		_merge_active()
		return
	if _inside_room(sala_a, px, pz):
		examine(key)
		return
	if key == "AN02":
		_pulso -= dt
		if _pulso <= 0.0:
			_pulso = 0.58
			_ruido("pasos", -2.9, -3.3)

func tick(dt: float) -> void:
	if not _bound or _blocked():
		return
	if _tv_mode_cooldown > 0.0:
		_tv_mode_cooldown = maxf(0.0, _tv_mode_cooldown - dt)
	var offer: Dictionary = _call("ofrecer_visitante", {})
	if offer.get("ok", false) == true and offer.get("result") is String:
		visitante_ofrecido.emit(offer.result)
	_refresh_active()
	var snapshot: Array = _active.duplicate(true)
	for item: Variant in snapshot:
		if not item is Dictionary:
			continue
		var key: String = str(item.get("key", ""))
		var a: Variant = item
		if _has_resta(a):
			var reply: Dictionary = _call("avanzar_anomalia", {"key": key, "dt": dt})
			_merge_active()
			if reply.get("ok", false) == true and reply.get("result", false) == true:
				continue
			a = _find_active(key)
			if not (a is Dictionary):
				continue
		if _state.get("noche", false) == true and key != "AN01":
			_nocturna(a, dt)
	actualizar()
	_reloj_update()
	var ap07: Variant = _find_active("AP07")
	if ap07 is Dictionary and _mirror != null and camera != null:
		var centro: Vector3 = _ndc(_mirror.global_position)
		var px: float = _player_x()
		var pz: float = _player_z()
		var mira: bool = px > 1.2 and pz < 1.0 and pz > -2.0 and centro.z < 1.0 and centro.z > -1.0 \
			and absf(centro.x) < 0.8 and absf(centro.y) < 0.85
		var mirada: int = int(ap07.get("mirada", 0))
		if mira and mirada == 2:
			examine("AP07")
		elif mira:
			if mirada != 1:
				_set_mirada(1)
		elif mirada == 1:
			_set_mirada(2)

func _set_mirada(value: int) -> void:
	var reply: Dictionary = _call("marcar_mirada_anomalia", {"key": "AP07", "mirada": value})
	if reply.get("ok", false) == true:
		_merge_active()

func examine(key: String) -> bool:
	if not _bound or not _labels.has(key):
		return false
	var reply: Dictionary = _call("examinar_anomalia", {"key": key})
	if reply.get("ok", false) != true or reply.get("result", false) != true:
		return false
	_merge_active()
	actualizar()
	save_requested.emit()
	if key == "AN03":
		var title: String = str(_etiquetas_llamada.get("title", ""))
		var pages: Array = _etiquetas_llamada.get("pages", [])
		scene_requested.emit("AN03", title, pages)
	else:
		var pair: Array = _labels.get(key, ["", ""])
		notice_requested.emit(str(pair[1]))
	if key == "AN05":
		sound_requested.emit("door", {})
	examined.emit(key)
	return true

func key(code: String) -> bool:
	if code != "KeyP" or not _bound or _blocked():
		return false
	var reply: Dictionary = _call("anomalies_plano", {})
	if reply.get("ok", false) != true or not reply.get("result") is Dictionary:
		return false
	plano_requested.emit(reply.result)
	return true

# --- Zones: logical ray boxes at the source coordinates ---------------------

func _zone_present(key: String) -> bool:
	for item: Variant in _active:
		if item is Dictionary and item.get("key") == key:
			if key in FILTERED_ANOMALIES and not _has_sala(item) and not _has_resta(item):
				return false
			return item.get("examinada", false) != true
	return false

func _label_for(key: String) -> String:
	var pair: Variant = _labels.get(key)
	if pair is Array and pair.size() > 0:
		return str(pair[0])
	return ""

func _zone_space(key: String) -> Transform3D:
	var zone: Dictionary = _zones[key]
	var parent: Node3D = zone.get("parent")
	if parent != null and parent.is_inside_tree():
		return parent.global_transform
	if _world != null and _world.is_inside_tree():
		return _world.global_transform
	return Transform3D.IDENTITY

func _zone_ray_distance(key: String, from: Vector3, direction: Vector3, reach: float) -> float:
	if not _zones.has(key):
		return -1.0
	var zone: Dictionary = _zones[key]
	var xform: Transform3D = _zone_space(key)
	var inv: Transform3D = xform.affine_inverse()
	var local_from: Vector3 = inv * from
	var local_to: Vector3 = inv * (from + direction.normalized() * reach)
	var center: Vector3 = zone.center
	var size: Vector3 = zone.size
	var box := AABB(center - size * 0.5, size)
	var hit: Variant = box.intersects_segment(local_from, local_to)
	if hit == null:
		return -1.0
	var world_hit: Vector3 = xform * (hit as Vector3)
	return from.distance_to(world_hit)

## Nearest active, unexamined anomaly zone along the crosshair ray (source aim()).
func zone_hit(from: Vector3, direction: Vector3, reach: float = 2.14) -> Dictionary:
	if not _bound or direction.is_zero_approx():
		return {}
	var best := {}
	var best_distance: float = reach + 0.0001
	for key: String in _zones:
		if not _zone_present(key):
			continue
		var distance: float = _zone_ray_distance(key, from, direction, reach)
		if distance >= 0.0 and distance < best_distance:
			best_distance = distance
			best = {"key": key, "label": _label_for(key), "distance": distance}
	return best

func zone_info(key: String) -> Dictionary:
	if not _zones.has(key):
		return {}
	var zone: Dictionary = _zones[key]
	var xform: Transform3D = _zone_space(key)
	return {
		"key": key,
		"center": xform * (zone.center as Vector3),
		"local_center": zone.center,
		"size": zone.size,
		"present": _zone_present(key),
		"label": _label_for(key) if _zone_present(key) else "",
	}

func zones() -> Array:
	var out: Array = []
	for key: String in _zones:
		out.append(zone_info(key))
	return out

# --- objetivoFoto: house raycast + zone boxes --------------------------------

func _build_raycast() -> void:
	if _ray_built or _world == null or not _world.is_inside_tree():
		return
	_ray_built = true
	_ray_all = StaticBody3D.new()
	_ray_all.name = "AnomalyRaycast"
	_ray_all.collision_layer = 1
	_ray_all.collision_mask = 0
	_world.add_child(_ray_all)
	var skip := ["Espectro", "Vigia", "Sombras", "PuertaAN05"]
	for node: Node in _world.find_children("*", "MeshInstance3D", true, false):
		var mesh := node as MeshInstance3D
		if mesh == null or mesh.mesh == null:
			continue
		if _is_dynamic_or_shadow(mesh, skip):
			continue
		var shape: Shape3D = mesh.mesh.create_trimesh_shape()
		if shape == null:
			continue
		var collision := CollisionShape3D.new()
		collision.shape = shape
		collision.transform = _relative_transform(mesh, _world)
		_ray_all.add_child(collision)
	if _cuadro_yorick != null and _cuadro_yorick.mesh != null:
		var yorick_shape: Shape3D = _cuadro_yorick.mesh.create_trimesh_shape()
		if yorick_shape != null:
			_ray_yorick = StaticBody3D.new()
			_ray_yorick.name = "AnomalyRaycastYorick"
			_ray_yorick.collision_layer = 2
			_ray_yorick.collision_mask = 0
			_cuadro_yorick.add_child(_ray_yorick)
			var yorick_collision := CollisionShape3D.new()
			yorick_collision.shape = yorick_shape
			_ray_yorick.add_child(yorick_collision)

func _is_dynamic_or_shadow(mesh: Node, skip: Array) -> bool:
	var node: Node = mesh
	while node != null and node != _world:
		if node.name in skip or node.name == "ContactShadows":
			return true
		node = node.get_parent()
	return false

func _relative_transform(node: Node3D, ancestor: Node3D) -> Transform3D:
	var result := Transform3D.IDENTITY
	var current: Node = node
	while current != null and current != ancestor:
		if current is Node3D:
			result = (current as Node3D).transform * result
		current = current.get_parent()
	return result

func _house_ray(from: Vector3, direction: Vector3, far: float, mask: int) -> float:
	if not is_inside_tree():
		return -1.0
	var space := get_world_3d().direct_space_state
	if space == null:
		return -1.0
	var query := PhysicsRayQueryParameters3D.create(from, from + direction.normalized() * far)
	query.collide_with_areas = false
	query.collide_with_bodies = true
	query.collision_mask = mask
	var hit: Dictionary = space.intersect_ray(query)
	if hit.is_empty():
		return -1.0
	return from.distance_to(hit.get("position", from))

func objetivo_foto(view_camera: Camera3D = null) -> Variant:
	var cam: Camera3D = view_camera if view_camera != null else camera
	if not _bound or cam == null:
		return null
	if not _ray_built:
		_build_raycast()
	var from: Vector3 = cam.global_position
	var direction: Vector3 = -cam.global_basis.z
	var far := 11.0
	var house_distance: float = _house_ray(from, direction, far, 1) if _ray_all != null else -1.0
	if house_distance < 0.0:
		house_distance = INF
	var yorick_distance: float = INF
	if _ray_yorick != null and _cuadro_yorick != null:
		var hit_distance: float = _house_ray(from, direction, far, 2)
		if hit_distance >= 0.0:
			yorick_distance = hit_distance
	var zone_key := ""
	var zone_distance: float = INF
	for key: String in _zones:
		if not _zone_present(key):
			continue
		var distance: float = _zone_ray_distance(key, from, direction, far)
		if distance >= 0.0 and distance < zone_distance:
			zone_distance = distance
			zone_key = key
	# Source: if (o === actualizarCuadro.malla && s.noche && s.estados.astolfo === 'muerto')
	if yorick_distance < INF and yorick_distance <= minf(house_distance, zone_distance) + 0.001:
		if _state.get("noche", false) == true and _dict(_state.get("estados")).get("astolfo") == "muerto":
			return {"tipo": "cuadro", "id": "cuadroYorick", "clara": true}
	var id := ""
	if zone_key != "" and zone_distance <= house_distance + 0.001:
		id = zone_key
	elif house_distance < INF:
		# Examined anomalies remain photographable while physically present.
		for a: Variant in _active:
			if not a is Dictionary or a.get("examinada", false) != true:
				continue
			var key: String = str(a.get("key", ""))
			var distance: float = _zone_ray_distance(key, from, direction, far)
			if distance >= 0.0 and distance <= house_distance + 0.001:
				id = key
				break
	if id != "" and _find_active(id) is Dictionary:
		return {"tipo": "anomalia", "id": id, "clara": true}
	return null

# --- helpers -----------------------------------------------------------------

static func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}
