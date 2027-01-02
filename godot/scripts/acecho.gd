extends Node3D
## Native controller for src/acecho061.js (v0.8 chase / revólver).
##
## Rules live in the Node worker (godot/bridge/pursuit.mjs); this node owns rendering, camera
## vision, the revolver-under-the-bed prop, HUD state text and input intent. The parent game loop
## must:
##   - call bind()/assign `apply_op` (or `session`), `camera`, `residents`, `blocked`, `state`;
##   - call paso(dt) once per gameplay tick while the player is not in a menu;
##   - call cargar() for the R key while `is_active()`; click() for the primary mouse button;
##   - call recoger() when the aim action is "Recoger revólver debajo de la cama";
##   - call colocar_guardado() after loading/resetting, and on_gabri_finished() when
##     terror.gd emits gabri_finished;
##   - honour aim_label() after aim_allowed() (danger filter from main.js aim()).
## Audio/notice/save are emitted as signals; nothing is played here.

signal fx(name: String)            # 'door', 'carga', 'balas', 'disparo', 'pasos'
signal music(name: String)         # theme name; "" means sound.tema(null)
signal notice(text: String)
signal hud_changed(view: Dictionary)  # {visible, text, progress_visible, progress}
signal save_requested
signal chase_started(id: String)
signal chase_ended(reason: String)    # 'retirado', 'contacto', 'disparo'
signal shot_fired(id: String)
signal voice_stop
signal player_teleported(position: Vector3)

const ASSETS := "res://assets/pursuit/"
const FIGURE_IDS := ["astolfo", "gabri", "isma", "pablo", "switchboy"]
const SPAWN_POINTS := [[0.0, -2.36], [0.0, 3.54], [0.0, -0.42], [2.0, -3.56], [-2.0, 3.5], [1.94, -0.38]]
const HIDE_SPOT := Vector3(-3.59, 0.05, -4.22)
const HIDE_YAW := -0.25
const HIDE_PARTS := [
	[Vector3(0.065, 0.0, 0.0), Vector3(0.24, 0.055, 0.086), Color("35373a")],
	[Vector3(-0.055, 0.0, 0.0), Vector3(0.12, 0.064, 0.091), Color("222326")],
	[Vector3(-0.135, -0.015, 0.057), Vector3(0.12, 0.048, 0.095), Color("3d2923")],
]
const FIGURE_Y := 0.885
const BOB_HEIGHT := 0.018
const BOB_RATE := 7.0
const FALL_TIME := 0.36
const GRID_ORIGIN := -5.8
const GRID_STEP := 0.1
const GRID_N := 116
const GUARD_INTERVAL := 0.2
const ACTION_LABELS := ["Mirar por la mirilla", "Recoger revólver debajo de la cama"]

# Dependencies supplied by the parent.
var apply_op: Callable          # (op, args) -> reply; e.g. game.advance
var session: RefCounted         # bridge/session.gd when apply_op is unset
var camera: Camera3D
var residents: Node3D           # residents.gd; may be null (everyone counts as visible)
var blocked: Callable           # (x, z) -> bool native collision (house + renovation + fridge + residents)
var occluders: Callable         # optional (from: Vector3, to: Vector3, ignore: Variant) -> bool
var state: Dictionary = {}
var solids: Array = []          # accepted for older call sites; occlusion uses the exported height map

# Internal state.
var _catalog: Dictionary = {}
var _textures: Dictionary = {}
var _vision: Dictionary = {}
var _grid: Dictionary = {}
var _grid_valid := false
var _figure: MeshInstance3D
var _figure_spec: Dictionary = {}
var _figure_id := ""
var _fall: Dictionary = {}
var _camino: Array = []
var _espera_ruta := 0.0
var _espera_vista := 0.0
var _pasos := 0.0
var _guard_wait := 0.0
var _hud_view: Dictionary = {}
var _hide_prop: Node3D
var _hide_visible := false
var _data_loaded := false

# ---------------------------------------------------------------------------------------------
# Static asset helpers (shared with terror.gd).
static func load_asset_catalog() -> Dictionary:
	var path := ASSETS + "pursuit.json"
	if not FileAccess.file_exists(path):
		return {}
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if parsed is Dictionary and parsed.get("format") == 1 and parsed.get("figures") is Dictionary:
		return parsed
	return {}

static func texture_for(catalog: Dictionary, cache: Dictionary, key: String) -> Texture2D:
	if cache.has(key):
		return cache[key]
	var texture: Texture2D = null
	var textures: Dictionary = catalog.get("textures", {})
	if textures.has(key):
		var path: String = ASSETS + str(textures[key])
		if ResourceLoader.exists(path):
			texture = load(path)
		if texture == null and FileAccess.file_exists(path):
			var bytes := FileAccess.get_file_as_bytes(path)
			var image := Image.new()
			var error := OK
			if path.ends_with(".webp"):
				error = image.load_webp_from_buffer(bytes)
			else:
				error = image.load_png_from_buffer(bytes)
			if error == OK and not image.is_empty():
				texture = ImageTexture.create_from_image(image)
	cache[key] = texture
	return texture

static func build_figure(catalog: Dictionary, cache: Dictionary, id: String, variant: String) -> Dictionary:
	var figures: Dictionary = catalog.get("figures", {})
	if not figures.has(id) or not figures[id].has(variant):
		return {}
	var spec: Dictionary = figures[id][variant]
	var mesh := MeshInstance3D.new()
	mesh.name = "Figure_%s_%s" % [id, variant]
	var quad := QuadMesh.new()
	quad.size = Vector2(float(spec.width), float(spec.height))
	mesh.mesh = quad
	mesh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var material := StandardMaterial3D.new()
	material.albedo_texture = texture_for(catalog, cache, str(spec.texture))
	material.albedo_color = Color(str(spec.get("color", "ffffff")))
	material.roughness = 1.0
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	material.alpha_scissor_threshold = float(catalog.get("materials", {}).get("alpha_scissor", 0.23))
	material.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	material.texture_repeat = false
	material.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mesh.material_override = material
	var frente: Array = spec.get("frente", [0.0, 0.0, 0.0])
	return {"node": mesh, "width": float(spec.width), "height": float(spec.height),
		"frente": Vector3(float(frente[0]), float(frente[1]), float(frente[2])),
		"texture": str(spec.texture)}

# ---------------------------------------------------------------------------------------------
func _ready() -> void:
	_ensure_assets()
	_ensure_hide_prop()

func _ensure_assets() -> void:
	if _data_loaded:
		return
	_data_loaded = true
	_catalog = load_asset_catalog()
	if _catalog.is_empty():
		push_error("Godot pursuit: missing or invalid generated asset catalog")
		return
	var vision: Dictionary = _catalog.get("vision", {})
	if vision.has("heights"):
		_vision = {"origin": float(vision.origin), "step": float(vision.step), "n": int(vision.n),
			"heights": Marshalls.base64_to_raw(str(vision.heights))}

func _ensure_hide_prop() -> void:
	if _hide_prop != null:
		return
	_hide_prop = Node3D.new()
	_hide_prop.name = "RevolverEscondite"
	_hide_prop.position = HIDE_SPOT
	_hide_prop.rotation = Vector3(0, HIDE_YAW, 0)
	_hide_prop.visible = false
	add_child(_hide_prop)
	for part: Array in HIDE_PARTS:
		var mesh := MeshInstance3D.new()
		var box := BoxMesh.new()
		box.size = part[1]
		mesh.mesh = box
		mesh.position = part[0]
		mesh.rotation = Vector3(0, 0, 0)
		var material := StandardMaterial3D.new()
		material.albedo_color = part[2]
		material.roughness = 1.0
		mesh.material_override = material
		mesh.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		_hide_prop.add_child(mesh)

func bind(p_apply: Callable, p_camera: Camera3D, p_residents: Node3D, p_blocked: Callable, p_solids: Array = []) -> void:
	apply_op = p_apply
	camera = p_camera
	residents = p_residents
	blocked = p_blocked
	solids = p_solids
	_ensure_assets()

# ---------------------------------------------------------------------------------------------
func apply(op: String, args: Dictionary = {}) -> Dictionary:
	var reply: Dictionary = {"ok": false, "state": state, "result": null}
	if apply_op.is_valid():
		reply = apply_op.call(op, args)
	elif session != null:
		reply = session.apply(op, args)
	if reply.get("ok", false) == true and reply.get("state") is Dictionary and not reply.state.is_empty():
		state = reply.state
	return reply

func refresh_state() -> void:
	apply("snapshot")

func set_state(next: Dictionary) -> void:
	state = next

func invalidate_grid() -> void:
	_grid_valid = false

# ---------------------------------------------------------------------------------------------
# Small state readers.
func _activa() -> Dictionary:
	var p: Variant = state.get("persecucion")
	if p is Dictionary and p.get("activa") is Dictionary:
		return p.activa
	return {}

func _terror() -> Dictionary:
	var t: Variant = state.get("terror07")
	return t if t is Dictionary else {}

func _gabri() -> Variant:
	var gabri: Variant = _terror().get("gabri")
	return gabri if gabri is Dictionary else null

func _is_final() -> bool:
	return state.get("final") != null

func is_active() -> bool:
	return not _activa().is_empty()

func is_falling() -> bool:
	return not _fall.is_empty()

func figure_node() -> MeshInstance3D:
	return _figure

func hide_prop_visible() -> bool:
	return _hide_visible

func hud_view() -> Dictionary:
	return _hud_view

func activa() -> Dictionary:
	return _activa().duplicate(true)

func _player_pos() -> Vector2:
	if camera == null:
		return Vector2.ZERO
	return Vector2(camera.global_position.x, camera.global_position.z)

func _resident_node(id: String) -> Node3D:
	if residents == null:
		return null
	return residents.get_node_or_null(NodePath(id)) as Node3D

func _resident_placed(id: String) -> bool:
	var node := _resident_node(id)
	return node != null and node.is_visible_in_tree()

# ---------------------------------------------------------------------------------------------
# Collision / vision.
func _libre(x: float, z: float) -> bool:
	# acecho061.js calls this "libre" but it is the obstacle predicate: true means blocked.
	if absf(x) > 5.79 or absf(z) > 5.72:
		return true
	return blocked.is_valid() and bool(blocked.call(x, z))

func _grid_data() -> Dictionary:
	if _grid_valid and not _grid.is_empty():
		return _grid
	var n := GRID_N
	var bytes := PackedByteArray()
	bytes.resize((n * n + 7) / 8)
	for j in n:
		var z := GRID_ORIGIN + (j + 0.5) * GRID_STEP
		for i in n:
			var x := GRID_ORIGIN + (i + 0.5) * GRID_STEP
			if blocked.is_valid() and bool(blocked.call(x, z)):
				var k := j * n + i
				bytes[k >> 3] = bytes[k >> 3] | (1 << (k & 7))
	_grid = {"origin": GRID_ORIGIN, "step": GRID_STEP, "n": n, "bits": Marshalls.raw_to_base64(bytes)}
	_grid_valid = true
	return _grid

func _height_at(x: float, z: float) -> float:
	if _vision.is_empty():
		return 0.0
	var n: int = _vision.n
	var i := int(floor((x - float(_vision.origin)) / float(_vision.step)))
	var j := int(floor((z - float(_vision.origin)) / float(_vision.step)))
	if i < 0 or j < 0 or i >= n or j >= n:
		return 0.0
	var heights: PackedByteArray = _vision.heights
	return float(heights[j * n + i]) * 0.01

func _in_frustum(point: Vector3) -> bool:
	if camera == null:
		return false
	var local := camera.global_transform.affine_inverse() * point
	var projection: Projection = camera.get_camera_projection()
	var clip: Vector4 = projection * Vector4(local.x, local.y, local.z, 1.0)
	if clip.w <= 0.0:
		return false
	return absf(clip.x) <= clip.w and absf(clip.y) <= clip.w and clip.z >= -clip.w and clip.z <= clip.w

func _resident_blocks(node: Node3D, from: Vector3, to: Vector3) -> bool:
	var inverse := node.global_transform.affine_inverse()
	var near := inverse * from
	var far := inverse * to
	var scale := node.scale
	var half := Vector3(absf(scale.x) * 0.5, absf(scale.y) * 0.5, 0.06)
	var hit: Variant = AABB(-half, half * 2.0).intersects_segment(near, far)
	if hit == null:
		return false
	# Ignore the alpha=0 border so a cutout does not hide what is beside it.
	return absf(hit.x) < half.x * 0.82 and absf(hit.y) < half.y * 0.82

func _occluded(from: Vector3, to: Vector3, ignore: Variant = null) -> bool:
	if occluders.is_valid() and bool(occluders.call(from, to, ignore)):
		return true
	if residents != null:
		for child in residents.get_children():
			if child is MeshInstance3D and child != ignore and child.is_visible_in_tree():
				if _resident_blocks(child, from, to):
					return true
	var delta := to - from
	var length := delta.length()
	if length <= 0.0:
		return false
	var direction := delta / length
	var t := 0.12
	var end := length - 0.09
	while t <= end:
		var sample := from + direction * t
		var height := _height_at(sample.x, sample.z)
		if height > 0.06 and sample.y < height - 0.02:
			return true
		t += 0.07
	return false

func en_vision(x: float, y: float, z: float, ignore: Variant = null) -> bool:
	if camera == null:
		return false
	var point := Vector3(x, y, z)
	if not _in_frustum(point):
		return false
	var from := camera.global_position
	var delta := point - from
	var length := delta.length()
	if length <= 0.0:
		return false
	var reach := maxf(0.0, length - 0.05)
	return not _occluded(from, from + delta / length * reach, ignore)

func ve_al_residente(id: String) -> bool:
	var root := _resident_node(id)
	if root == null or not root.is_visible_in_tree():
		return true
	var origin := root.position
	var height := root.scale.y
	for factor: float in [0.0, 0.28, -0.28]:
		if en_vision(origin.x, origin.y + height * factor, origin.z, root):
			return true
	var yaw := root.rotation.y
	var width := root.scale.x
	for side: float in [-1.0, 1.0]:
		if en_vision(origin.x + cos(yaw) * width * 0.24 * side, origin.y,
				origin.z - sin(yaw) * width * 0.24 * side, root):
			return true
	return false

func _visibles() -> Array:
	var visible_ids: Array = []
	for id: String in FIGURE_IDS:
		if state.get("casa", []).has(id) and ve_al_residente(id):
			visible_ids.append(id)
	return visible_ids

func front_point() -> Vector3:
	if _figure == null or _figure_spec.is_empty():
		return Vector3.ZERO
	return _figure.global_transform * _figure_spec.frente

func ve() -> bool:
	if _figure == null or camera == null:
		return false
	var from := camera.global_position
	var target := front_point()
	var delta := target - from
	var length := delta.length()
	if length <= 0.0:
		return false
	var direction := delta / length
	var view_direction := -camera.global_basis.z
	if view_direction.dot(direction) < 0.95:
		return false
	return not _occluded(from, target, _figure)

func en_mira() -> bool:
	if _figure == null or _figure_spec.is_empty() or camera == null:
		return false
	var from := camera.global_position
	var direction := (-camera.global_basis.z).normalized()
	var inverse := _figure.global_transform.affine_inverse()
	var local_from := inverse * from
	var local_direction := inverse.basis * direction
	if absf(local_direction.z) < 1e-6:
		return false
	var travel := -local_from.z / local_direction.z
	if travel <= 0.0 or travel > camera.far:
		return false
	var hit := local_from + local_direction * travel
	if absf(hit.x) > float(_figure_spec.width) * 0.5 or absf(hit.y) > float(_figure_spec.height) * 0.5:
		return false
	return not _occluded(from, from + direction * travel, _figure)

# ---------------------------------------------------------------------------------------------
# Figure lifecycle.
func _clear_figure() -> void:
	if _figure != null and is_instance_valid(_figure):
		if _figure.get_parent() == self:
			remove_child(_figure)
		_figure.queue_free()
	_figure = null
	_figure_spec = {}
	_figure_id = ""

func _limpiar() -> void:
	_clear_figure()

func _sync_sprite() -> void:
	var a := _activa()
	var id := ""
	var x := 0.0
	var z := 0.0
	var t := 0.0
	if not a.is_empty():
		id = str(a.id)
		x = float(a.x)
		z = float(a.z)
		t = float(a.get("t", 0.0))
	else:
		var gabri: Variant = _gabri()
		if gabri is Dictionary:
			id = "gabri"
			x = float(gabri.x)
			z = float(gabri.z)
	if id.is_empty():
		return
	_ensure_assets()
	if _figure == null or _figure_id != id:
		_clear_figure()
		var built := build_figure(_catalog, _textures, id, "plain")
		if built.is_empty():
			return
		_figure = built.node
		_figure_spec = built
		_figure_id = id
		add_child(_figure)
		_espera_ruta = 0.0
		_espera_vista = 0.0
		_camino = []
	var player := _player_pos()
	_figure.position = Vector3(x, FIGURE_Y + BOB_HEIGHT * sin(t * BOB_RATE), z)
	_figure.rotation = Vector3(0.0, atan2(player.x - x, player.y - z), 0.0)

func _start_fall(id: String, spot: Vector2, player: Vector2) -> void:
	_limpiar()
	var built := build_figure(_catalog, _textures, id, "body")
	if built.is_empty():
		return
	var node: MeshInstance3D = built.node
	# Original: obj.rotation.set(0, Math.atan2(player.x-a.x, player.z-a.z), 0, "YXZ"); obj.position.y = .885
	node.rotation_order = EULER_ORDER_YXZ
	node.rotation = Vector3(0.0, atan2(player.x - spot.x, player.y - spot.y), 0.0)
	node.position = Vector3(spot.x, FIGURE_Y, spot.y)
	add_child(node)
	_fall = {"node": node, "t": 0.0, "id": id}

func _fall_tick(dt: float) -> void:
	if _fall.is_empty():
		return
	_fall.t = float(_fall.t) + dt
	var f: float = minf(1.0, float(_fall.t) / FALL_TIME)
	var node: MeshInstance3D = _fall.node
	if node != null and is_instance_valid(node):
		node.rotation.x = -PI / 2.0 * f
		node.position.y = 0.035 + 0.85 * (1.0 - f)
	if f >= 1.0:
		# The parent's Residents manager draws the persistent pursuit body from state.muertes.
		var placed := _resident_node(str(_fall.id))
		if placed != null and placed.is_visible_in_tree() and placed.rotation.x < -1.0 and node != null:
			node.visible = false
		_fall = {}

func body_node() -> MeshInstance3D:
	return _fall.get("node") if not _fall.is_empty() else null

# ---------------------------------------------------------------------------------------------
# HUD + prop.
func action_label() -> String:
	return "Recoger revólver debajo de la cama" if not _activa().is_empty() and state.get("revolver", false) != true else ""

func aim_allowed(label: String) -> bool:
	# main.js aim(): during a chase only the peephole and the revolver can be used.
	if is_active() and not ACTION_LABELS.has(label):
		return false
	return true

func aim_label(label: String) -> String:
	return label if aim_allowed(label) else ""

func _refresh() -> void:
	var a := _activa()
	var hallazgo: bool = not a.is_empty() and state.get("revolver", false) != true
	if hallazgo != _hide_visible and _hide_prop != null:
		_hide_visible = hallazgo
		_hide_prop.visible = hallazgo
	var hud_visible: bool = not a.is_empty() and state.get("revolver", false) == true
	var view := {"visible": hud_visible, "text": "", "progress_visible": false, "progress": 0.0}
	if hud_visible:
		var ammunition := int(state.get("municion", 0))
		var carga: Variant = a.get("carga")
		var status := ""
		if carga is Dictionary:
			status = "CARGANDO"
		elif a.get("lista", false) == true:
			status = "Clic para disparar"
		elif ammunition > 0:
			status = "[R] Cargar"
		else:
			status = "SIN MUNICIÓN"
		view.text = "%d BALAS · %s" % [ammunition, status]
		if carga is Dictionary:
			view.progress_visible = true
			view.progress = 1.0 - float(carga.get("falta", 0.0)) / maxf(1e-6, float(carga.get("total", 1.0)))
	if view != _hud_view:
		_hud_view = view
		hud_changed.emit(view)

# ---------------------------------------------------------------------------------------------
# Public actions.
func empezar(id: String) -> bool:
	if state.is_empty():
		refresh_state()
	if not _activa().is_empty() or _is_final() or state.get("noche", false) != true or int(state.get("dia", 1)) < 5:
		return false
	if apply("pursuit_prioridad").get("result") == true:
		return false
	if apply("pursuit_puede", {"id": id}).get("result") != true:
		return false
	var node := _resident_node(id)
	if node == null:
		return false
	var origin := Vector3(node.position.x, 0.0, node.position.z)
	var player := _player_pos()
	var points: Array = []
	for spot: Array in SPAWN_POINTS:
		var sx: float = spot[0]
		var sz: float = spot[1]
		if _libre(sx, sz):
			continue
		if Vector2(sx, sz).distance_to(player) <= 2.6:
			continue
		if en_vision(sx, 1.35, sz):
			continue
		points.append([sx, sz])
	var radius := 0.38
	while radius < 4.0:
		for i in 16:
			var angle := float(i) * PI / 8.0
			var rx := origin.x + radius * cos(angle)
			var rz := origin.z + radius * sin(angle)
			if Vector2(rx, rz).distance_to(player) < 2.05 or _libre(rx, rz) or en_vision(rx, 1.35, rz):
				continue
			points.append([rx, rz])
		radius += 0.33
	var grid := _grid_data()
	for spot: Array in points.slice(0, 55):
		var path: Variant = apply("pursuit_ruta", {"desde": spot, "hasta": [player.x, player.y], "grid": grid}).get("result")
		if not path is Array or path.is_empty():
			continue
		var reply := apply("pursuit_start", {"id": id, "x": spot[0], "z": spot[1], "player": [player.x, player.y]})
		if reply.get("result") == true:
			_sync_sprite()
			fx.emit("door")
			_refresh()
			save_requested.emit()
			chase_started.emit(id)
			return true
	return false

func retirar() -> void:
	apply("pursuit_retirar")
	_limpiar()
	_refresh()
	save_requested.emit()
	chase_ended.emit("retirado")

func fin_gabri() -> void:
	# acecho061.finGabri07(): s.finGabri07() then retirar().
	if apply("terror_fin_gabri").get("result") != true:
		return
	retirar()

func on_gabri_finished() -> void:
	# terror.gd already called terror_fin_gabri.
	retirar()

func colocar_guardado() -> void:
	if state.is_empty():
		refresh_state()
	var gabri: Variant = _gabri()
	if gabri is Dictionary:
		if apply("pursuit_apto", {"id": "gabri"}).get("result") == true:
			var follow: Variant = _terror().get("jugador")
			if follow is Array and follow.size() == 2 and not _libre(float(follow[0]), float(follow[1])):
				_teleport(float(follow[0]), float(follow[1]))
			_sync_sprite()
			return
	var a := _activa()
	if not a.is_empty():
		if state.get("noche", false) != true or int(state.get("dia", 1)) < 5:
			retirar()
			return
		if apply("pursuit_prioridad").get("result") == true or apply("pursuit_puede", {"id": str(a.id)}).get("result") != true:
			retirar()
			return
		if int(a.get("v", 0)) != 7:
			apply("pursuit_migrar")
			a = _activa()
		var saved: Variant = a.get("jugador")
		if saved is Array and saved.size() == 2 and not _libre(float(saved[0]), float(saved[1])):
			_teleport(float(saved[0]), float(saved[1]))
		_sync_sprite()
		_refresh()

func recoger() -> bool:
	if apply("pursuit_recoger").get("result") != true:
		return false
	notice.emit("Revólver recogido. Pulsa R para cargar.")
	_refresh()
	save_requested.emit()
	return true

func cargar() -> bool:
	if apply("pursuit_carga_start").get("result") != true:
		return false
	fx.emit("carga")
	_refresh()
	save_requested.emit()
	return true

func click() -> bool:
	var a := _activa()
	if a.is_empty() or a.get("lista", false) != true:
		return false
	if not en_mira():
		return false
	var id := str(a.id)
	var spot := Vector2(float(a.x), float(a.z))
	if apply("pursuit_shot", {"id": id}).get("result") != true:
		return false
	# acecho061.click(): limpiar(); stopVoice; tema(visita === 'monoco' ? 'monoco' : 'noche'); fx('disparo');
	# models.place(); fall onto models.bolsa; notice('Ha caído.'); refrescar(); save();
	_start_fall(id, spot, _player_pos())
	voice_stop.emit()
	music.emit("monoco" if state.get("visita") == "monoco" else "noche")
	fx.emit("disparo")
	notice.emit("Ha caído.")
	_refresh()
	save_requested.emit()
	shot_fired.emit(id)
	chase_ended.emit("disparo")
	return true

func _teleport(x: float, z: float) -> void:
	if camera == null:
		return
	var y := camera.global_position.y
	camera.global_position = Vector3(x, y, z)
	player_teleported.emit(camera.global_position)

func _guards_ok(a: Dictionary) -> bool:
	if state.get("noche", false) != true:
		return false
	if _guard_wait > 0.0:
		return true
	_guard_wait = GUARD_INTERVAL
	if apply("pursuit_prioridad").get("result") == true:
		return false
	return apply("pursuit_puede", {"id": str(a.id)}).get("result") == true

# ---------------------------------------------------------------------------------------------
# Per-tick loop (acecho061.paso).
func paso(dt: float) -> void:
	if not is_finite(dt) or dt < 0.0:
		return
	_fall_tick(dt)
	if state.is_empty():
		refresh_state()
	if not (state.get("persecucion") is Dictionary):
		return
	if _is_final() or _gabri() is Dictionary:
		return
	_guard_wait = maxf(0.0, _guard_wait - dt)
	var a := _activa()
	if a.is_empty():
		# Original: if ((esperaVista-=dt)>0 && s.persecucion.pendiente) return;
		_espera_vista -= dt
		if _espera_vista > 0.0 and state.persecucion.get("pendiente") != null:
			return
		var night_before: Variant = state.persecucion.get("noche")
		var pending_before: Variant = state.persecucion.get("pendiente")
		var reply := apply("pursuit_turno", {"dt": dt, "visible": _visibles()})
		var id: Variant = reply.get("result")
		if state.persecucion.get("pendiente") != null:
			_espera_vista = 0.09
		if id is String and not str(id).is_empty():
			if not empezar(str(id)):
				apply("pursuit_pendiente", {"id": str(id)})
				_espera_vista = 0.4
		if _activa().is_empty() and (state.persecucion.get("noche") != night_before or
				state.persecucion.get("pendiente") != pending_before):
			save_requested.emit()
		return
	if not _guards_ok(a):
		retirar()
		return
	if _figure == null:
		_sync_sprite()
	var player := _player_pos()
	var b: Array = [player.x, player.y]
	var phase := str(a.get("fase", ""))
	var mirar: bool = phase != "seguir" or (player.x < -1.65 and player.y < -1.45)
	var distance := Vector2(float(a.x), float(a.z)).distance_to(player)
	var grid := _grid_data()
	var tramo_ok := false
	if mirar and distance < 5.5:
		tramo_ok = apply("pursuit_tramo", {"a": [a.x, a.z], "b": b, "grid": grid}).get("result") == true
	var marcha := apply("pursuit_marcha", {"dt": dt, "player": b, "tramo": tramo_ok, "mirar": mirar})
	var result: Variant = marcha.get("result")
	if not result is Dictionary:
		return
	var plan: Dictionary = result.get("plan", {})
	a = _activa()
	if plan.get("retirar", false) == true:
		notice.emit("Los pasos se alejan.")
		retirar()
		return
	var meta: Variant = plan.get("meta")
	if meta is Array:
		if phase != str(a.get("fase", "")):
			_update_route(meta, a, grid)
		else:
			_espera_ruta -= dt
			if _espera_ruta <= 0.0:
				_update_route(meta, a, grid)
		a = _activa()
	var x0 := float(a.x)
	var z0 := float(a.z)
	var advance := float(plan.get("velocidad", 0.0)) * dt
	while _camino.size() > 0 and advance > 1e-5:
		var point: Array = _camino[0]
		var dx := float(point[0]) - float(a.x)
		var dz := float(point[1]) - float(a.z)
		var length := sqrt(dx * dx + dz * dz)
		if length <= advance:
			if _libre(float(point[0]), float(point[1])):
				_camino = []
				break
			a.x = float(point[0])
			a.z = float(point[1])
			_camino.pop_front()
			advance -= length
		else:
			var nx := float(a.x) + dx * advance / length
			var nz := float(a.z) + dz * advance / length
			if not _libre(nx, nz):
				a.x = nx
				a.z = nz
			break
	if float(a.x) != x0 or float(a.z) != z0:
		apply("pursuit_mover", {"x": float(a.x), "z": float(a.z)})
		a = _activa()
	_sync_sprite()
	var now_distance := Vector2(float(a.x), float(a.z)).distance_to(player)
	var clear := false
	if now_distance < 0.65:
		clear = apply("pursuit_tramo", {"a": [a.x, a.z], "b": b, "grid": _grid_data()}).get("result") == true
	if now_distance <= 0.56 and clear:
		var contact := apply("pursuit_contact", {"dist": now_distance, "despejado": clear, "player": b})
		if contact.get("result") != null:
			if _gabri() == null:
				_limpiar()
			_refresh()
			voice_stop.emit()
			music.emit("")
			save_requested.emit()
			chase_ended.emit("contacto")
			return
	_pasos += sqrt((float(a.x) - x0) * (float(a.x) - x0) + (float(a.z) - z0) * (float(a.z) - z0))
	if _pasos > 0.79:
		_pasos = 0.0
		fx.emit("pasos")
	if a.get("visto", false) != true:
		_espera_vista -= dt
		if _espera_vista <= 0.0:
			_espera_vista = 0.09
			if ve():
				apply("pursuit_visto")
				a = _activa()
				music.emit("persecucion07")
				if state.get("revolver", false) == true:
					notice.emit("Pulsa R para cargar. Clic para disparar.")
				else:
					notice.emit("El revólver está bajo la cama. También puedes esconderte.")
				save_requested.emit()
	if a.get("carga") is Dictionary:
		var step := apply("pursuit_carga_step", {"dt": dt})
		var outcome: Variant = step.get("result")
		if outcome is String:
			fx.emit("balas" if outcome == "caida" else "carga")
			if outcome == "caida":
				notice.emit("¡Se me han caído las balas! Pulsa R para volver a cargar.")
			else:
				notice.emit("Listo. Apunta y haz clic para disparar.")
			save_requested.emit()
			a = _activa()
	_refresh()

func _update_route(meta: Array, a: Dictionary, grid: Dictionary) -> void:
	var path: Variant = apply("pursuit_ruta", {"desde": [a.x, a.z], "hasta": meta, "grid": grid}).get("result")
	_camino = path if path is Array else []
	if _camino.is_empty() and str(a.get("fase", "")) == "paseo":
		apply("pursuit_reiniciar_punto")
	_espera_ruta = 0.24
