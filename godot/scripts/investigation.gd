extends RefCounted
## Native investigation slice (camera, evidence, gallery, desk, Pablo's notes)
## ported from src/investigacionVista07.js. Every rule stays in the Node worker
## (godot/bridge/investigation.mjs); this controller only owns props, photo
## capture, panel navigation and key routing.

signal notice(text: String)
signal save_requested
signal view_changed(view: Dictionary)

const PHOTO_SIDE := 288
const JPEG_QUALITY := 0.64
const JPEG_PREFIX := "data:image/jpeg;base64,"
const IMAGE_LIMIT := 24000
# 0.64 first (browser parity); lower qualities only keep the wire payload inside
# the worker's 24000-character budget for noisy frames.
const JPEG_QUALITIES: Array[float] = [0.64, 0.5, 0.4, 0.3, 0.2, 0.1]
const AIM_REACH := 2.14
const RESIDENT_CLEAR_DISTANCE := 6.0
const TARGET_DESK := "investigation:desk"
const TARGET_LOT := "investigation:lot"
const DESK_LABEL_NOTES := "Escritorio · Notas de Pablo"
const DESK_LABEL_IDLE := "Escritorio · Investigación"
const LOT_LABEL := "Recoger cámara y notas de Pablo"
const PABLO_LABEL := "Examinar a Pablo"
const CLOSE_LABEL := "Irse"
const DESK_POSITION := Vector3(-4.91, 0.958, -1.73)
const DESK_ROTATION := -0.14
const DESK_FOLDER_SIZE := Vector3(0.43, 0.048, 0.36)
const DESK_PAPER_SIZE := Vector3(0.32, 0.009, 0.30)
const DESK_PAPER_Y := 0.029
const DESK_PAPER_ROTATION := 0.2
const LOT_OFFSET := 0.55
const MENU_HINT := "↑ ↓   Elegir     Enter   Confirmar"
const PAGE_HINT := "Enter   Continuar"
const PHOTO_MISSING_NOTICE := "No hay nada enfocado"

enum Mode { NONE, DESK, GALLERY, SCENE }

var bridge: RefCounted
var world: Node3D
var residents: Variant = null
var camera: Camera3D
var player: Variant = null
var hud: Variant = null
var apply_hud := true
var viewport_provider: Callable
var portrait_provider: Callable
var body_provider: Callable
var wall_distance: Callable
var objetivo_foto: Callable
var portrait_source: Variant = null
var viewport_override: Viewport = null
var state: Dictionary = {}
var mode: int = Mode.NONE
var aim_target_id := ""
var aim_label_text := ""
var last_capture: Dictionary = {}

var _props: Node3D
var _desk: Node3D
var _desk_folder: MeshInstance3D
var _desk_paper: MeshInstance3D
var _lot: Node3D
var _lot_camera: MeshInstance3D
var _lot_lens: MeshInstance3D
var _lot_glass: MeshInstance3D

var view_data: Dictionary = {}
var _options: Array = []
var _selected := 0
var _desk_data: Dictionary = {}
var _gallery_view: Dictionary = {}
var _scene: Dictionary = {}
var _scene_pages: Array = []
var _scene_page := 0
var _scene_finished := false
var _cached_data := ""
var _cached_image: Image = null
var _cached_texture: ImageTexture = null

func setup(bridge_ref: RefCounted, world_ref: Node3D, residents_ref: Variant, camera_ref: Camera3D,
		player_ref: Variant = null, hud_ref: Variant = null, options: Dictionary = {}) -> void:
	bridge = bridge_ref
	world = world_ref
	residents = residents_ref
	camera = camera_ref
	player = player_ref
	hud = hud_ref
	apply_hud = options.get("apply_hud", true) == true
	if options.get("objetivo_foto") is Callable:
		objetivo_foto = options.objetivo_foto
	if options.get("viewport_provider") is Callable:
		viewport_provider = options.viewport_provider
	if options.get("portrait_provider") is Callable:
		portrait_provider = options.portrait_provider
	if options.get("body_provider") is Callable:
		body_provider = options.body_provider
	if options.get("wall_distance") is Callable:
		wall_distance = options.wall_distance
	if options.get("portrait") != null:
		portrait_source = options.portrait
	if options.get("viewport") is Viewport:
		viewport_override = options.viewport
	_free_props()
	_build_props()

func teardown() -> void:
	close_panel()
	_free_props()

# --- State predicates (mirror src/investigacion07.mjs) -----------------------

static func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

static func _list(value: Variant) -> Array:
	return value if value is Array else []

static func investigation_state(current_state: Dictionary) -> Dictionary:
	return _dict(current_state.get("investigacion07"))

static func notes_available(current_state: Dictionary) -> bool:
	var estado := str(_dict(current_state.get("estados")).get("pablo", ""))
	var inv := investigation_state(current_state)
	return estado in ["muerto", "secuestrado", "ausente", "expulsado"] and inv.get("notas", false) != true

static func has_camera(current_state: Dictionary) -> bool:
	return investigation_state(current_state).get("camara") != null

static func camera_calibrated(current_state: Dictionary) -> bool:
	return str(investigation_state(current_state).get("camara", "")) == "modificada"

static func evidence_count(current_state: Dictionary) -> int:
	var seen: Array = []
	for raw: Variant in _list(investigation_state(current_state).get("fotos")):
		if not raw is Dictionary:
			continue
		var evidence: Variant = raw.get("evidencia")
		if evidence == null or str(evidence).is_empty():
			continue
		if not seen.has(str(evidence)):
			seen.append(str(evidence))
	return seen.size()

static func progress_text(current_state: Dictionary) -> String:
	return "%d/3 evidencias" % mini(3, evidence_count(current_state))

static func _danger(current_state: Dictionary) -> bool:
	var active: Variant = _dict(current_state.get("persecucion")).get("activa")
	return active == true or (active is Dictionary and not active.is_empty())

static func _finished(current_state: Dictionary) -> bool:
	var ending: Variant = current_state.get("final")
	return ending != null and str(ending) != "" and str(ending) != "false"

func desk_label(current_state: Dictionary = {}) -> String:
	var st := state if current_state.is_empty() else current_state
	return DESK_LABEL_NOTES if notes_available(st) else DESK_LABEL_IDLE

func aim_label_for(target_id: String, current_state: Dictionary = {}) -> String:
	var st := state if current_state.is_empty() else current_state
	match target_id:
		TARGET_DESK, "desk", DESK_LABEL_NOTES, DESK_LABEL_IDLE:
			return desk_label(st)
		TARGET_LOT, "lot", LOT_LABEL:
			return LOT_LABEL
		PABLO_LABEL:
			return PABLO_LABEL
		"resident:pablo", "pablo":
			var pablo := str(_dict(st.get("estados")).get("pablo", ""))
			if pablo in ["muerto", "inconsciente"]:
				return PABLO_LABEL
	if target_id.begins_with("resident:"):
		var resident_id := target_id.trim_prefix("resident:")
		var estado := str(_dict(st.get("estados")).get(resident_id, ""))
		if estado in ["muerto", "inconsciente"]:
			return "Examinar a " + resident_id.capitalize()
	return ""

# --- World props -------------------------------------------------------------

func _material(color: Color) -> StandardMaterial3D:
	var material := StandardMaterial3D.new()
	material.albedo_color = color
	material.roughness = 1.0
	material.metallic = 0.0
	return material

func _box_mesh(size: Vector3, color: Color) -> MeshInstance3D:
	var mesh := BoxMesh.new()
	mesh.size = size
	var instance := MeshInstance3D.new()
	instance.mesh = mesh
	instance.material_override = _material(color)
	return instance

func _cylinder_mesh(top_radius: float, bottom_radius: float, height: float, color: Color) -> MeshInstance3D:
	var mesh := CylinderMesh.new()
	mesh.top_radius = top_radius
	mesh.bottom_radius = bottom_radius
	mesh.height = height
	mesh.radial_segments = 16
	mesh.rings = 1
	var instance := MeshInstance3D.new()
	instance.mesh = mesh
	instance.material_override = _material(color)
	return instance

func _build_props() -> void:
	if world == null or not is_instance_valid(world):
		return
	_props = Node3D.new()
	_props.name = "InvestigationProps"
	world.add_child(_props)
	# Carpeta en la cómoda del dormitorio principal, delante del cuadro de Yorick.
	_desk = Node3D.new()
	_desk.name = "DeskFolder"
	_desk.position = DESK_POSITION
	_desk.rotation.y = DESK_ROTATION
	_props.add_child(_desk)
	_desk_folder = _box_mesh(DESK_FOLDER_SIZE, Color("c2a06c"))
	_desk_folder.name = "Folder"
	_desk.add_child(_desk_folder)
	_desk_paper = _box_mesh(DESK_PAPER_SIZE, Color("eee7d3"))
	_desk_paper.name = "Paper"
	_desk_paper.position = Vector3(0.0, DESK_PAPER_Y, 0.0)
	_desk_paper.rotation.y = DESK_PAPER_ROTATION
	_desk.add_child(_desk_paper)
func _free_props() -> void:
	if _lot != null and is_instance_valid(_lot):
		if _lot.get_parent() != null:
			_lot.get_parent().remove_child(_lot)
		_lot.free()
	_lot = null
	_lot_camera = null
	_lot_lens = null
	_lot_glass = null
	if _props != null and is_instance_valid(_props):
		if _props.get_parent() != null:
			_props.get_parent().remove_child(_props)
		_props.free()
	_props = null
	_desk = null
	_desk_folder = null
	_desk_paper = null

func _remove_lot() -> void:
	if _lot != null and is_instance_valid(_lot):
		if _lot.get_parent() != null:
			_lot.get_parent().remove_child(_lot)
		_lot.free()
	_lot = null
	_lot_camera = null
	_lot_lens = null
	_lot_glass = null

func _build_lot() -> void:
	# Material de Pablo junto al cuerpo (o en el escritorio si falta el cuerpo).
	_lot = Node3D.new()
	_lot.name = "Material de Pablo"
	var hoja := _box_mesh(Vector3(0.37, 0.024, 0.28), Color("dec89e"))
	hoja.name = "Sheet"
	hoja.position = Vector3(0.0, 0.016, 0.0)
	hoja.rotation.y = 0.3
	_lot.add_child(hoja)
	var papel := _box_mesh(Vector3(0.31, 0.012, 0.24), Color("fff5df"))
	papel.name = "Paper"
	papel.position = Vector3(0.03, 0.04, 0.0)
	_lot.add_child(papel)
	_lot_camera = _box_mesh(Vector3(0.21, 0.08, 0.13), Color("45464c"))
	_lot_camera.name = "Camera"
	_lot_camera.position = Vector3(-0.06, 0.09, 0.0)
	_lot.add_child(_lot_camera)
	_lot_lens = _cylinder_mesh(0.051, 0.059, 0.063, Color("171621"))
	_lot_lens.name = "Lens"
	_lot_lens.position = Vector3(-0.04, 0.16, 0.0)
	_lot.add_child(_lot_lens)
	_lot_glass = _cylinder_mesh(0.035, 0.035, 0.01, Color("53779a"))
	_lot_glass.name = "Glass"
	_lot_glass.position = Vector3(-0.04, 0.194, 0.0)
	_lot.add_child(_lot_glass)


func _sync_props() -> void:
	if not notes_available(state) or _list(_dict(state.get("seis")).get("entregados")).has("pablo"):
		_remove_lot()
		return
	var spot: Variant = null
	for raw: Variant in _list(state.get("muertes")):
		var death := _dict(raw)
		if str(death.get("id", "")) == "pablo":
			var suelo := _list(death.get("suelo"))
			if suelo.size() >= 2:
				spot = Vector3(float(suelo[0]), 0.0, float(suelo[1]))
			break
	if spot == null and body_provider.is_valid():
		var reference: Variant = body_provider.call()
		if reference is Vector3:
			spot = reference
	if spot == null:
		_remove_lot()
		return
	if world == null or not is_instance_valid(world):
		return
	if _lot == null or not is_instance_valid(_lot):
		_build_lot()
	if _lot.get_parent() != world:
		if _lot.get_parent() != null:
			_lot.get_parent().remove_child(_lot)
		world.add_child(_lot)
	_lot.visible = true
	var base: Vector3 = spot
	_lot.position = Vector3(base.x, 0.0, base.z)
	# El lote se aparta del cuerpo hacia el pasillo, como en el navegador.
	_lot.position.z += LOT_OFFSET if _lot.position.z < 0.0 else -LOT_OFFSET
	var hide_camera := has_camera(state)
	for piece: Variant in [_lot_camera, _lot_lens, _lot_glass]:
		if piece is MeshInstance3D and is_instance_valid(piece):
			(piece as MeshInstance3D).visible = not hide_camera

func _mesh_distance(node: Node3D, from: Vector3, to: Vector3) -> float:
	var closest := INF
	if not node.is_inside_tree() or not node.is_visible_in_tree():
		return closest
	if node is MeshInstance3D:
		var mesh := node as MeshInstance3D
		if mesh.mesh != null:
			var bounds: AABB = mesh.global_transform * mesh.get_aabb()
			var hit: Variant = bounds.intersects_segment(from, to)
			if hit != null:
				closest = from.distance_to(hit)
	for child in node.get_children():
		if child is Node3D:
			closest = minf(closest, _mesh_distance(child as Node3D, from, to))
	return closest

## Nearest crosshair hit among the investigation props (desk folder, Pablo's lot).
func prop_target(from: Vector3, direction: Vector3, current_state: Dictionary = {}) -> Dictionary:
	var st := state if current_state.is_empty() else current_state
	var dir := direction.normalized()
	if dir.is_zero_approx():
		return {}
	var to := from + dir * AIM_REACH
	var closest := AIM_REACH + 0.0001
	var hit_id := ""
	if _desk != null and is_instance_valid(_desk):
		var desk_distance := _mesh_distance(_desk, from, to)
		if desk_distance < closest:
			closest = desk_distance
			hit_id = TARGET_DESK
	if _lot != null and is_instance_valid(_lot) and _lot.get_parent() != null:
		var lot_distance := _mesh_distance(_lot, from, to)
		if lot_distance < closest:
			closest = lot_distance
			hit_id = TARGET_LOT
	if hit_id.is_empty():
		return {}
	if wall_distance.is_valid():
		var wall: Variant = wall_distance.call(from, dir)
		if (wall is float or wall is int) and float(wall) < closest - 0.015:
			return {}
	return {"id": hit_id, "label": aim_label_for(hit_id, st), "distance": closest}

func _aim_from_camera() -> Dictionary:
	if camera == null or not is_instance_valid(camera) or not camera.is_inside_tree():
		return {}
	return prop_target(camera.global_position, -camera.global_basis.z, state)

## Per-frame update: state sync, prop placement, aim label. Returns the label.
func tick(_delta: float, current_state: Dictionary, aim_id: String = "") -> String:
	if not current_state.is_empty():
		state = current_state
	_sync_props()
	var target := aim_id
	if target.is_empty():
		target = str(_aim_from_camera().get("id", ""))
	aim_target_id = target
	aim_label_text = aim_label_for(target, state)
	return aim_label_text

# --- Photo capture -----------------------------------------------------------

## Scale so the longest side is 288 px (browser canvas math) and encode a JPEG
## data URL at quality 0.64. Returns "" for empty or unencodable images.
static func image_to_data_url(image: Image) -> String:
	if image == null or image.is_empty():
		return ""
	var width := image.get_width()
	var height := image.get_height()
	if width <= 0 or height <= 0:
		return ""
	var longest := maxi(width, height)
	var target_w := maxi(1, int(round(float(PHOTO_SIDE) * float(width) / float(longest))))
	var target_h := maxi(1, int(round(float(PHOTO_SIDE) * float(height) / float(longest))))
	var copy: Image = image.duplicate()
	if copy.is_compressed():
		copy.decompress()
	if copy.get_format() != Image.FORMAT_RGB8:
		copy.convert(Image.FORMAT_RGB8)
	if copy.get_width() != target_w or copy.get_height() != target_h:
		copy.resize(target_w, target_h, Image.INTERPOLATE_BILINEAR)
	for quality: float in JPEG_QUALITIES:
		var bytes := copy.save_jpg_to_buffer(quality)
		if bytes.size() < 4:
			continue
		var encoded := JPEG_PREFIX + Marshalls.raw_to_base64(bytes)
		if encoded.length() <= IMAGE_LIMIT:
			return encoded
	return ""

static func decode_jpeg_data_url(data: String) -> Image:
	if not data.begins_with(JPEG_PREFIX):
		return null
	var bytes := Marshalls.base64_to_raw(data.substr(JPEG_PREFIX.length()))
	if bytes.size() < 4:
		return null
	var image := Image.new()
	if image.load_jpg_from_buffer(bytes) != OK:
		return null
	return image

func _as_image(value: Variant) -> Image:
	if value == null:
		return null
	if value is Image:
		var direct := value as Image
		return null if direct.is_empty() else direct
	if value is Texture2D:
		var from_texture := (value as Texture2D).get_image()
		return from_texture if from_texture != null and not from_texture.is_empty() else null
	if value is Viewport:
		# The headless dummy renderer has no texture to read back.
		if DisplayServer.get_name() == "headless":
			return null
		var view := value as Viewport
		var texture := view.get_texture()
		if texture == null:
			return null
		var from_viewport := texture.get_image()
		return from_viewport if from_viewport != null and not from_viewport.is_empty() else null
	return null

func capture_viewport_image() -> Image:
	if viewport_provider.is_valid():
		return _as_image(viewport_provider.call())
	if viewport_override != null and is_instance_valid(viewport_override):
		return _as_image(viewport_override)
	if camera != null and is_instance_valid(camera):
		return _as_image(camera.get_viewport())
	return null

func set_portrait_texture(source: Variant) -> void:
	portrait_source = source

func set_portrait_image(image: Image) -> void:
	portrait_source = image

func portrait_image() -> Image:
	if portrait_provider.is_valid():
		return _as_image(portrait_provider.call())
	if portrait_source != null:
		return _as_image(portrait_source)
	return null

## Browser `capturar`: viewport for world photos, the 720x720 peephole portrait
## for `tipo == 'visitante'`. Missing sources yield "" (worker ignores them).
func photo_data_url(portrait: bool = false) -> String:
	var image: Image = portrait_image() if portrait else capture_viewport_image()
	if image == null or image.is_empty():
		return ""
	return image_to_data_url(image)

# --- Panel views -------------------------------------------------------------

func _notify(text: String) -> void:
	notice.emit(text)

func _apply_view() -> void:
	view_data = _build_view()
	view_changed.emit(view_data.duplicate(true))
	if apply_hud and hud != null and hud.has_method("show_story_panel"):
		hud.show_story_panel(view_data)

func _build_options() -> Array:
	var output: Array = []
	for i in _options.size():
		var option: Dictionary = _options[i]
		var label := str(option.get("label", ""))
		output.append({
			"id": str(option.get("id", "")), "label": label, "display": label.to_upper(),
			"selected": i == _selected, "color": "amarillo",
		})
	return output

func _build_view() -> Dictionary:
	match mode:
		Mode.DESK:
			return {
				"open": true, "investigation": true, "mode": "desk",
				"channel": str(_desk_data.get("channel", "")), "title": str(_desk_data.get("title", "")),
				"text": str(_desk_data.get("text", "")), "options": _build_options(), "hint": MENU_HINT,
				"image": "", "photo": null,
			}
		Mode.GALLERY:
			var photo: Variant = _gallery_view.get("photo")
			var image := ""
			if photo is Dictionary:
				var raw_image: Variant = photo.get("imagen")
				if raw_image is String:
					image = raw_image
			return {
				"open": true, "investigation": true, "mode": "gallery",
				"channel": str(_gallery_view.get("channel", "")), "title": str(_gallery_view.get("title", "")),
				"text": str(_gallery_view.get("text", "")), "options": _build_options(), "hint": MENU_HINT,
				"index": int(_gallery_view.get("index", -1)), "count": int(_gallery_view.get("count", 0)),
				"photo": photo, "image": image,
			}
		Mode.SCENE:
			var text := ""
			if _scene_page >= 0 and _scene_page < _scene_pages.size():
				var page: Variant = _scene_pages[_scene_page]
				text = str(page.get("text", "")) if page is Dictionary else str(page)
			return {
				"open": true, "investigation": true, "mode": "scene",
				"channel": str(_scene.get("channel", "")), "title": "", "text": text,
				"options": _build_options(), "hint": MENU_HINT if _scene_finished else PAGE_HINT,
				"page": _scene_page, "page_count": _scene_pages.size(),
				"scene_id": str(_scene.get("id", "")), "finished": _scene_finished,
				"image": "", "photo": null,
			}
	return {}

func view() -> Dictionary:
	return view_data.duplicate(true)

func panel_open() -> bool:
	return mode != Mode.NONE

## JPEG bytes of the gallery photo currently on screen (empty when none).
func photo_bytes() -> PackedByteArray:
	var data := str(view_data.get("image", ""))
	if not data.begins_with(JPEG_PREFIX):
		return PackedByteArray()
	return Marshalls.base64_to_raw(data.substr(JPEG_PREFIX.length()))

func photo_image() -> Image:
	var data := str(view_data.get("image", ""))
	if not data.begins_with(JPEG_PREFIX):
		return null
	if data != _cached_data:
		_cached_data = data
		_cached_image = decode_jpeg_data_url(data)
		_cached_texture = ImageTexture.create_from_image(_cached_image) if _cached_image != null else null
	return _cached_image

func photo_texture() -> Texture2D:
	if photo_image() == null:
		return null
	return _cached_texture

func _clear_photo_cache() -> void:
	_cached_data = ""
	_cached_image = null
	_cached_texture = null

# --- Bridge calls ------------------------------------------------------------

func _call(op: String, args: Dictionary = {}) -> Dictionary:
	if bridge == null:
		return {"ok": false, "state": state, "result": null}
	var reply: Dictionary = bridge.apply(op, args)
	var reply_state: Variant = reply.get("state")
	if reply.get("ok", false) == true and reply_state is Dictionary and not (reply_state as Dictionary).is_empty():
		state = reply_state
	_sync_props()
	return reply

func _cancel_pending() -> void:
	if mode == Mode.SCENE and not _scene_finished:
		_call("investigation_cancel", {})
	view_data = {}
	_options = []
	_selected = 0
	_desk_data = {}
	_gallery_view = {}
	_scene = {}
	_scene_pages = []
	_scene_page = 0
	_scene_finished = false
	_clear_photo_cache()

func _close_panel(dismiss: bool = true) -> void:
	if mode == Mode.NONE:
		return
	if dismiss and mode == Mode.SCENE and not _scene_finished:
		_call("investigation_cancel", {})
	_cancel_pending()
	mode = Mode.NONE
	view_changed.emit({})
	if apply_hud and hud != null and hud.has_method("close_dialogue"):
		hud.close_dialogue()

func close_panel() -> void:
	_close_panel(true)

func _enter_desk() -> bool:
	_cancel_pending()
	var reply := _call("investigation_desk", {})
	var result: Variant = reply.get("result")
	if reply.get("ok", false) != true or not result is Dictionary:
		return false
	_desk_data = result
	mode = Mode.DESK
	_options = []
	for raw: Variant in _list(_desk_data.get("options")):
		var entry := _dict(raw)
		if entry.has("id"):
			_options.append({"id": str(entry.get("id", "")), "label": str(entry.get("label", ""))})
	_options.append({"id": "close", "label": CLOSE_LABEL})
	_selected = 0
	_apply_view()
	return true

## Opens the desk panel ("Escritorio · ...").
func open_desk() -> bool:
	return _enter_desk()

func _enter_gallery(gallery_view: Dictionary) -> void:
	mode = Mode.GALLERY
	_gallery_view = gallery_view
	_options = []
	var index := int(gallery_view.get("index", -1))
	var count := int(gallery_view.get("count", 0))
	if index > 0:
		_options.append({"id": "previous", "label": "Anterior"})
	if index >= 0 and index < count - 1:
		_options.append({"id": "next", "label": "Siguiente"})
	_options.append({"id": "close", "label": CLOSE_LABEL})
	_selected = 0
	_apply_view()

## Opens the album at `index`; -1 uses the worker's default (latest photo).
func open_gallery(index: int = -1) -> bool:
	var reply: Dictionary
	if index < 0:
		reply = _call("investigation_gallery", {})
	else:
		reply = _call("investigation_gallery_at", {"index": index})
	var result: Variant = reply.get("result")
	if reply.get("ok", false) != true or not result is Dictionary:
		return false
	_cancel_pending()
	_enter_gallery(result)
	return true

func _open_scene(scene_id: String, channel: String, pages: Array, confirmable: bool) -> void:
	_cancel_pending()
	mode = Mode.SCENE
	_scene = {"id": scene_id, "channel": channel, "confirmable": confirmable}
	_scene_pages = pages.duplicate(true)
	_scene_page = 0
	_scene_finished = false
	_options = []
	_selected = 0
	_apply_view()

func _open_action(action_id: String) -> bool:
	var reply := _call("investigation_action", {"id": action_id})
	var result: Variant = reply.get("result")
	if reply.get("ok", false) != true or not result is Dictionary:
		return false
	var action: Dictionary = result
	_open_scene(str(action.get("id", action_id)), str(action.get("title", "")), _list(action.get("pages")), true)
	return true

# --- Scene confirmation ------------------------------------------------------

func _finish_scene() -> void:
	var confirm_id := str(_scene.get("id", ""))
	if _scene.get("confirmable", false) == true and not confirm_id.is_empty():
		_call("investigation_confirm", {"id": confirm_id})
	_scene_finished = true
	_options = [{"id": "close", "label": CLOSE_LABEL}]
	_selected = 0
	# charla's escena07 always saves after the acknowledgment.
	save_requested.emit()
	_apply_view()

func _advance_scene() -> void:
	if _scene_page + 1 < _scene_pages.size():
		_scene_page += 1
		_apply_view()
	else:
		_finish_scene()

# --- Options and keys --------------------------------------------------------

func _activate_option() -> void:
	if _selected < 0 or _selected >= _options.size():
		return
	var option_id := str(_options[_selected].get("id", ""))
	match mode:
		Mode.DESK:
			match option_id:
				"close":
					_close_panel(false)
				"gallery":
					open_gallery()
				_:
					_open_action(option_id)
		Mode.GALLERY:
			match option_id:
				"previous":
					open_gallery(int(_gallery_view.get("index", 0)) - 1)
				"next":
					open_gallery(int(_gallery_view.get("index", 0)) + 1)
				"close":
					_close_panel(false)
		Mode.SCENE:
			if option_id == "close":
				_close_panel(false)

func _move_selection(step: int) -> void:
	if _options.is_empty():
		return
	_selected = posmod(_selected + step, _options.size())
	_apply_view()

func _panel_key(code: String) -> void:
	if code in ["Escape", "ui_cancel"]:
		_close_panel(true)
		return
	if mode == Mode.SCENE:
		if code in ["Enter", "NumpadEnter", "ui_accept"]:
			if _scene_finished:
				_activate_option()
			else:
				_advance_scene()
		return
	if code in ["Enter", "NumpadEnter", "ui_accept"]:
		_activate_option()
	elif code == "ArrowDown":
		_move_selection(1)
	elif code == "ArrowUp":
		_move_selection(-1)
	elif code.begins_with("Digit"):
		var number := int(code.trim_prefix("Digit"))
		if number >= 1 and number <= _options.size():
			_selected = number - 1
			_apply_view()

static func _code_from_key(keycode: int, physical: int = 0) -> String:
	var key := keycode if keycode != 0 else physical
	match key:
		KEY_F: return "KeyF"
		KEY_G: return "KeyG"
		KEY_E: return "KeyE"
		KEY_ENTER, KEY_KP_ENTER: return "Enter"
		KEY_UP: return "ArrowUp"
		KEY_DOWN: return "ArrowDown"
		KEY_ESCAPE: return "Escape"
	if key >= KEY_1 and key <= KEY_9:
		return "Digit%d" % (int(key) - int(KEY_0))
	return ""

static func _key_name(event: Variant) -> String:
	if event is InputEventKey:
		var key_event := event as InputEventKey
		if not key_event.pressed or key_event.echo:
			return ""
		return _code_from_key(key_event.keycode, key_event.physical_keycode)
	if event is int:
		return _code_from_key(int(event))
	if event is String:
		var text := str(event)
		match text:
			"ui_accept":
				return "Enter"
			"ui_cancel":
				return "Escape"
		return text
	return ""

func _capture_resident_target() -> Variant:
	if residents == null or not residents.has_method("target_hit"):
		return null
	if camera == null or not is_instance_valid(camera) or not camera.is_inside_tree():
		return null
	var from := camera.global_position
	var direction := -camera.global_basis.z
	var hit: Variant = residents.target_hit(from, direction)
	if not hit is Dictionary:
		return null
	var hit_data: Dictionary = hit
	var resident_id := str(hit_data.get("id", ""))
	if resident_id.is_empty():
		return null
	var resident_state := str(_dict(state.get("estados")).get(resident_id, ""))
	if not _list(state.get("casa")).has(resident_id) or not (resident_state in ["alojado", "herido"]):
		return null
	return {
		"tipo": "residente", "id": resident_id,
		"clara": float(hit_data.get("distance", INF)) <= RESIDENT_CLEAR_DISTANCE,
	}

func _send_capture(target: Dictionary) -> Dictionary:
	var progress := progress_text(state)
	var tipo := str(target.get("tipo", ""))
	var target_id := str(target.get("id", ""))
	var clara: bool = target.get("clara", false) == true
	var imagen := photo_data_url(tipo == "visitante")
	var reply := _call("investigation_capture", {
		"tipo": tipo, "id": target_id, "clara": clara, "imagen": imagen,
	})
	var result: Variant = reply.get("result")
	if reply.get("ok", false) != true or not result is Dictionary:
		return _ignored_capture(progress)
	var capture: Dictionary = result
	last_capture = capture
	if capture.get("save", false) == true:
		save_requested.emit()
	return capture

static func _ignored_capture(progress: String) -> Dictionary:
	return {"photo": null, "new_evidence": false, "notice": "%s · %s" % [PHOTO_MISSING_NOTICE, progress], "scene": null, "save": false}

func _capture() -> void:
	var target: Variant = null
	if objetivo_foto.is_valid():
		target = objetivo_foto.call()
	if not target is Dictionary or not (target as Dictionary).has("tipo") or not (target as Dictionary).has("id"):
		target = _capture_resident_target()
	if target == null:
		_notify("%s · %s" % [PHOTO_MISSING_NOTICE, progress_text(state)])
		return
	var capture := _send_capture(target)
	var text := str(capture.get("notice", "%s · %s" % [PHOTO_MISSING_NOTICE, progress_text(state)]))
	_notify(text)
	var scene: Variant = capture.get("scene")
	if capture.get("photo") != null and scene is Dictionary:
		var scene_data: Dictionary = scene
		var scene_id := str(scene_data.get("id", ""))
		# The worker only queues a confirmation for switchboy_photo; visitor
		# reaction scenes have no pending action and would fail arg validation.
		_open_scene(scene_id, str(scene_data.get("title", text)), _list(scene_data.get("pages")),
			scene_id != "visitor_photo")

## Peephole capture used by the door dialogue (browser talk.fotoPuerta07):
## photographs the current night visitor with the portrait image. Returns the
## worker result ({notice, photo, scene, save} or the ignored payload) without
## showing a panel; pass open_reaction=true to reuse the controller's scene for
## result.scene.pages instead of rendering those lines in the parent dialogue.
func capture_visitor(visitor_id: String, open_reaction: bool = false) -> Dictionary:
	if mode != Mode.NONE or _finished(state) or _danger(state):
		return {}
	if not has_camera(state) or str(state.get("visita", "")) != visitor_id:
		return {}
	var capture := _send_capture({"tipo": "visitante", "id": visitor_id, "clara": true})
	var scene: Variant = capture.get("scene")
	if open_reaction and capture.get("photo") != null and scene is Dictionary:
		var scene_data: Dictionary = scene
		_open_scene(str(scene_data.get("id", "")), str(scene_data.get("title", capture.get("notice", ""))),
			_list(scene_data.get("pages")), false)
	return capture

## Interact (E) on a world target routed by the parent: investigation props or
## Pablo's corpse. Returns true when consumed.
func interact(target_id: String) -> bool:
	if mode != Mode.NONE:
		return true
	match target_id:
		TARGET_DESK, "desk":
			return open_desk()
		TARGET_LOT, "lot":
			if notes_available(state):
				return _open_action("notes")
			return true
		"resident:pablo", "pablo":
			if notes_available(state) and aim_label_for(target_id, state) == PABLO_LABEL:
				return _open_action("notes")
			return false
	return false

## Routes F/G/E and panel input. Accepts an InputEventKey, a Key value, or a
## browser-style code string ("KeyF", "KeyG", "KeyE", "Enter", "ArrowUp",
## "Escape", "Digit1"...). Returns true when the key was consumed.
func handle_key(event: Variant) -> bool:
	if event is InputEventKey and not (event as InputEventKey).pressed:
		return false
	if event is InputEventKey and (event as InputEventKey).echo:
		return false
	var code := _key_name(event)
	if code.is_empty():
		return false
	if mode != Mode.NONE:
		_panel_key(code)
		return true
	if _finished(state) or _danger(state):
		return false
	if code == "KeyE":
		var label := aim_label_text
		if label.is_empty():
			label = aim_label_for(aim_target_id, state)
		if label == PABLO_LABEL and notes_available(state):
			return _open_action("notes")
		if label == LOT_LABEL and notes_available(state):
			return _open_action("notes")
		if (label == DESK_LABEL_NOTES or label == DESK_LABEL_IDLE) and not aim_target_id.is_empty():
			return open_desk()
		return false
	if not has_camera(state):
		return false
	if code == "KeyG":
		return open_gallery()
	if code == "KeyF":
		_capture()
		return true
	return false
