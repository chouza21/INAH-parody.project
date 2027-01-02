extends SceneTree
## Headless gate for the native investigation controller against the real Node
## bridge (godot/bridge/session.gd -> engine.mjs -> investigation.mjs).
## Run with isolated XDG dirs:
##   godot --headless --path godot --script res://tests/investigation.gd

const Session := preload("res://bridge/session.gd")
const Investigation := preload("res://scripts/investigation.gd")

class StubResidents:
	var hit: Dictionary = {}
	var calls := 0
	func target_hit(_from: Vector3, _direction: Vector3) -> Dictionary:
		calls += 1
		return hit

class FakeHud:
	var last_view: Dictionary = {}
	var shows := 0
	var closes := 0
	func show_story_panel(view: Dictionary) -> void:
		last_view = view.duplicate(true)
		shows += 1
	func close_dialogue() -> void:
		closes += 1

var failures: Array[String] = []
var checks := 0
var notices: Array = []
var saves: Array = []
var views: Array = []

var bridge: RefCounted
var world: Node3D
var camera: Camera3D
var stub: StubResidents
var controller
var screen_image: Image
var portrait_image_ref: Image
var photo_target: Variant = null
var body_reference: Variant = null

func _initialize() -> void:
	_run.call_deferred()

func _check(condition: bool, message: String) -> void:
	checks += 1
	if not condition:
		failures.append(message)
		printerr("FAIL: " + message)

func _img_provider() -> Variant:
	return screen_image

func _portrait_provider() -> Variant:
	return portrait_image_ref

func _objective() -> Variant:
	return photo_target

func _body() -> Variant:
	return body_reference

func _pattern_image(width: int, height: int) -> Image:
	var image := Image.create(width, height, false, Image.FORMAT_RGB8)
	image.fill(Color(0.16, 0.2, 0.28))
	image.fill_rect(Rect2i(0, 0, width / 3, height / 2), Color(0.72, 0.42, 0.18))
	image.fill_rect(Rect2i(width / 2, height / 3, width / 4, height / 3), Color(0.24, 0.55, 0.32))
	image.fill_rect(Rect2i(width / 5, height / 2, width / 6, height / 3), Color(0.85, 0.82, 0.7))
	return image

func _save_state(overrides: Dictionary) -> Dictionary:
	var base: Dictionary = {
		"dia": 4, "noche": false, "casa": ["juan", "switchboy"],
		"estados": {"juan": "alojado", "switchboy": "alojado"},
		"naturaleza": {"juan": "impostor", "switchboy": "humano"},
		"objetos": {"colmillo": "yo"}, "vistos": {},
		"investigacion07": {"camara": "basica", "notas": true, "informeConocido": true, "fotos": []},
		# Pin the day's anomaly roll so the worker never invents a random one.
		"anomalias07": {"dia": 4, "diurna": null},
	}
	for key: Variant in overrides:
		if base.get(key) is Dictionary and overrides[key] is Dictionary:
			base[key] = _merged(base[key], overrides[key])
		else:
			base[key] = overrides[key]
	return base

func _merged(first: Dictionary, second: Dictionary) -> Dictionary:
	var output := first.duplicate(true)
	for key: Variant in second:
		if output.get(key) is Dictionary and second[key] is Dictionary:
			output[key] = _merged(output[key], second[key])
		else:
			output[key] = second[key]
	return output

func _load(overrides: Dictionary, label: String) -> Dictionary:
	if controller.panel_open():
		controller.close_panel()
	stub.hit = {}
	photo_target = null
	body_reference = null
	camera.position = Vector3(0.0, 1.64, 0.0)
	camera.rotation = Vector3.ZERO
	var reply: Dictionary = bridge.apply("load", {"state": _save_state(overrides)})
	_check(reply.get("ok", false) == true and reply.get("state") is Dictionary and not reply.state.is_empty(),
		label + ": load crafted save: " + str(reply.get("result")))
	var loaded: Dictionary = reply.get("state", {})
	notices.clear()
	saves.clear()
	views.clear()
	controller.tick(0.0, loaded, "")
	return loaded

func _option_ids(view: Dictionary) -> Array:
	var ids: Array = []
	for raw: Variant in view.get("options", []):
		ids.append(str(raw.get("id", "")))
	return ids

func _option_labels(view: Dictionary) -> Array:
	var labels: Array = []
	for raw: Variant in view.get("options", []):
		labels.append(str(raw.get("label", "")))
	return labels

func _run() -> void:
	screen_image = _pattern_image(640, 360)
	portrait_image_ref = _pattern_image(720, 720)
	world = Node3D.new()
	root.add_child(world)
	camera = Camera3D.new()
	world.add_child(camera)
	camera.position = Vector3(0.0, 1.64, 0.0)
	stub = StubResidents.new()
	bridge = Session.new()
	controller = Investigation.new()
	controller.setup(bridge, world, stub, camera, null, null, {
		"objetivo_foto": _objective, "viewport_provider": _img_provider,
		"portrait_provider": _portrait_provider, "body_provider": _body,
	})
	controller.notice.connect(func(text: String) -> void: notices.append(text))
	controller.save_requested.connect(func() -> void: saves.append(true))
	controller.view_changed.connect(func(view: Dictionary) -> void: views.append(view))

	_test_photo_encoding()
	_test_capture_and_gallery()
	_test_resident_distance()
	_test_switchboy_scene()
	_test_visitor_portrait()
	_test_desk_and_notes()
	_test_pablo_examine()

	controller.teardown()
	bridge.close()
	if failures.is_empty():
		print("LA_CASA_INVESTIGATION_OK %d checks" % checks)
	else:
		for failure: String in failures:
			printerr(failure)
		print("LA_CASA_INVESTIGATION_FAILED %d/%d checks" % [failures.size(), checks])
	quit(0 if failures.is_empty() else 1)

func _test_photo_encoding() -> void:
	var data := Investigation.image_to_data_url(screen_image)
	_check(data.begins_with("data:image/jpeg;base64,"), "photo: data URL prefix")
	_check(data.length() <= 24000, "photo: payload under worker limit (%d)" % data.length())
	var bytes := Marshalls.base64_to_raw(data.substr("data:image/jpeg;base64,".length()))
	_check(bytes.size() > 4 and bytes[0] == 0xff and bytes[1] == 0xd8, "photo: JPEG SOI")
	_check(bytes[bytes.size() - 2] == 0xff and bytes[bytes.size() - 1] == 0xd9, "photo: JPEG EOI")
	var decoded := Investigation.decode_jpeg_data_url(data)
	_check(decoded != null and decoded.get_size() == Vector2i(288, 162), "photo: landscape scaled to 288x162, got " + str(decoded.get_size() if decoded != null else Vector2i.ZERO))
	var square := Investigation.image_to_data_url(portrait_image_ref)
	var square_image := Investigation.decode_jpeg_data_url(square)
	_check(square_image != null and square_image.get_size() == Vector2i(288, 288), "photo: square portrait scaled to 288x288")
	var tall := _pattern_image(300, 900)
	var tall_image := Investigation.decode_jpeg_data_url(Investigation.image_to_data_url(tall))
	_check(tall_image != null and tall_image.get_size() == Vector2i(96, 288), "photo: portrait orientation 96x288")
	_check(Investigation.image_to_data_url(Image.new()) == "", "photo: empty image yields empty string")
	_check(Investigation.decode_jpeg_data_url("") == null and Investigation.decode_jpeg_data_url("https://example.test/x.jpg") == null, "photo: invalid data URL rejected")

func _test_capture_and_gallery() -> void:
	var st := _load({"anomalias07": {"dia": 4, "diurna": {"key": "AP01", "variante": "una"}}}, "capture")
	var status: Dictionary = bridge.apply("investigation_status").result
	_check(status.camera == true and status.calibrated == false and status.evidence_count == 0 and status.progress == "0/3 evidencias", "capture: status with camera")
	_check(controller.state.investigacion07.fotos.size() == 0, "capture: controller state synced")
	photo_target = {"tipo": "anomalia", "id": "AP01", "clara": true}
	controller.tick(0.0, st)
	_check(controller.handle_key(KEY_F) == true, "capture: F consumed")
	_check(notices == ["Cuadro alterado · Evidencia paranormal · 1/3 evidencias"], "capture: AP01 notice " + str(notices))
	_check(saves.size() == 1, "capture: save requested when result.save")
	_check(not controller.panel_open(), "capture: no panel for a plain photo")
	var snap: Dictionary = bridge.apply("snapshot").state
	var fotos: Array = snap.investigacion07.fotos
	_check(fotos.size() == 1 and fotos[0].id == "AP01" and fotos[0].tipo == "anomalia" and fotos[0].evidencia == "AP01"
		and fotos[0].clara == true and fotos[0].resultado == null and int(fotos[0].dia) == 4 and fotos[0].noche == false,
		"capture: worker recorded photo " + str(fotos))
	_check(controller.state.investigacion07.fotos.size() == 1, "capture: controller state updated from reply")
	var imagen := str(fotos[0].get("imagen", ""))
	_check(imagen.begins_with("data:image/jpeg;base64,"), "capture: stored native JPEG data URL")
	var decoded := Investigation.decode_jpeg_data_url(imagen)
	_check(decoded != null and decoded.get_size() == Vector2i(288, 162), "capture: stored photo is 288x162")
	# Album from the gallery key, image exposure, and close.
	_check(controller.handle_key(KEY_G) == true, "gallery: G consumed")
	var gv: Dictionary = controller.view()
	_check(gv.get("mode") == "gallery", "gallery: mode")
	_check(gv.get("channel") == "EVIDENCIAS   /   1/3 evidencias", "gallery: channel " + str(gv.get("channel")))
	_check(gv.get("title") == "1 de 1   ·   Cuadro alterado", "gallery: title " + str(gv.get("title")))
	_check(gv.get("text") == "Día 4   /   Evidencia paranormal", "gallery: text " + str(gv.get("text")))
	_check(_option_ids(gv) == ["close"] and _option_labels(gv) == ["Irse"], "gallery: only Irse for one photo")
	_check(gv.options[0].selected == true and gv.options[0].display == "IRSE", "gallery: close selected and uppercased")
	_check(int(gv.get("index", -9)) == 0 and int(gv.get("count", -9)) == 1, "gallery: index/count")
	_check(str(gv.get("image", "")) == imagen, "gallery: view image is photo.imagen")
	_check(str(gv.get("photo", {}).get("id", "")) == "AP01", "gallery: photo metadata")
	var shown: Image = controller.photo_image()
	_check(shown != null and shown.get_size() == Vector2i(288, 162), "gallery: photo_image decodes data URL")
	_check(controller.photo_texture() != null, "gallery: photo_texture available")
	_check(controller.photo_bytes().size() > 100, "gallery: photo_bytes available")
	_check(views.size() == 1 and views[0].get("mode") == "gallery", "gallery: view_changed emitted")
	_check(controller.handle_key(KEY_ESCAPE) == true and not controller.panel_open(), "gallery: escape closes")
	_check(controller.view().is_empty() and views.back().is_empty(), "gallery: closed view is empty")
	var saves_after_gallery := saves.size()
	# Second photo: residente hit via residents.target_hit (distance <= 6 clara).
	photo_target = null
	controller.objetivo_foto = Callable()
	stub.hit = {"id": "juan", "distance": 5.75}
	controller.tick(0.0, st)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "resident capture: F consumed")
	_check(stub.calls > 0, "resident capture: residents.target_hit used")
	_check(notices == ["Juan · Sin evidencia útil para calibrar · 1/3 evidencias"], "resident capture: notice " + str(notices))
	_check(saves.size() == 1, "resident capture: save requested")
	_check(bridge.apply("snapshot").state.investigacion07.fotos.size() == 2, "resident capture: photo appended")
	_check(saves_after_gallery == 1, "gallery: closing did not save")
	# Gallery navigation across two photos.
	_check(controller.handle_key(KEY_G) == true, "gallery nav: G consumed")
	gv = controller.view()
	_check(gv.get("title") == "2 de 2   ·   Juan" and int(gv.index) == 1 and int(gv.count) == 2, "gallery nav: starts at latest " + str(gv.get("title")))
	_check(gv.get("text") == "Día 4   /   Sin evidencia útil para calibrar", "gallery nav: latest text " + str(gv.get("text")))
	_check(_option_ids(gv) == ["previous", "close"] and _option_labels(gv) == ["Anterior", "Irse"], "gallery nav: Anterior for last photo")
	_check(gv.options[0].selected == true, "gallery nav: Anterior selected")
	_check(controller.handle_key(KEY_ENTER) == true, "gallery nav: Enter on Anterior")
	gv = controller.view()
	_check(gv.get("title") == "1 de 2   ·   Cuadro alterado" and int(gv.index) == 0, "gallery nav: At index 0 " + str(gv.get("title")))
	_check(_option_ids(gv) == ["next", "close"] and _option_labels(gv) == ["Siguiente", "Irse"], "gallery nav: Siguiente for first photo")
	_check(str(gv.get("image", "")) == imagen, "gallery nav: first photo image kept")
	_check(controller.handle_key(KEY_ENTER) == true, "gallery nav: Enter on Siguiente")
	gv = controller.view()
	_check(gv.get("title") == "2 de 2   ·   Juan" and int(gv.index) == 1, "gallery nav: back to latest")
	_check(controller.handle_key(KEY_DOWN) == true, "gallery nav: ArrowDown consumed")
	_check(controller.view().options[1].selected == true, "gallery nav: ArrowDown selects Irse")
	_check(controller.handle_key(KEY_ENTER) == true and not controller.panel_open(), "gallery nav: Enter closes on Irse")
	var bad: Dictionary = bridge.apply("investigation_gallery_at", {"index": 5})
	_check(bad.get("ok") == true and bad.get("result") == null, "gallery: out of range index returns null")
	_check(controller.open_gallery(5) == false and not controller.panel_open(), "gallery: controller ignores out-of-range index")
	# Reload keeps gallery metadata and stored image.
	var reloaded: Dictionary = bridge.apply("load", {"state": bridge.apply("snapshot").state})
	_check(reloaded.get("ok") == true and reloaded.state.investigacion07.fotos.size() == 2, "gallery: save/load keeps photos")
	var first: Dictionary = bridge.apply("investigation_gallery_at", {"index": 0})
	_check(first.get("ok") == true and first.result.photo.imagen == imagen, "gallery: saved image survives reload")
	controller.objetivo_foto = _objective

func _test_resident_distance() -> void:
	_load({}, "distance")
	# Exactly 6 m is clear; beyond 6 m is blurry (browser: hit.distance <= 6).
	stub.hit = {"id": "juan", "distance": 6.0}
	controller.tick(0.0, bridge.apply("snapshot").state)
	notices.clear()
	_check(controller.handle_key(KEY_F) == true, "distance: F consumed at 6 m")
	_check(notices == ["Juan · Sin evidencia útil para calibrar · 0/3 evidencias"], "distance: 6 m is clara " + str(notices))
	_check(bridge.apply("snapshot").state.investigacion07.fotos[0].clara == true, "distance: clara true at 6 m")
	_load({}, "distance")
	stub.hit = {"id": "juan", "distance": 6.5}
	controller.tick(0.0, bridge.apply("snapshot").state)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "distance: F consumed beyond 6 m")
	_check(notices == ["Juan · Imagen borrosa · Acércate más · 0/3 evidencias"], "distance: beyond 6 m is blurry " + str(notices))
	_check(saves.size() == 1, "distance: blurry photo still saved")
	_check(bridge.apply("snapshot").state.investigacion07.fotos[0].clara == false, "distance: clara false beyond 6 m")
	# Inactive anomaly is rejected by the worker and mirrored as an ignored notice.
	photo_target = {"tipo": "anomalia", "id": "AP02", "clara": true}
	stub.hit = {}
	controller.tick(0.0, bridge.apply("snapshot").state)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "reject: F consumed")
	var before: int = bridge.apply("snapshot").state.investigacion07.fotos.size()
	_check(notices == ["No hay nada enfocado · 0/3 evidencias"], "reject: inactive AP02 notice " + str(notices))
	_check(saves.is_empty() and before == 1, "reject: no photo and no save")
	_check(not controller.panel_open(), "reject: no panel")
	# No target at all uses the same fallback notice.
	stub.hit = {}
	notices.clear()
	controller.objetivo_foto = Callable()
	_check(controller.handle_key(KEY_F) == true, "reject: F with no target consumed")
	_check(notices == ["No hay nada enfocado · 0/3 evidencias"], "reject: empty aim notice " + str(notices))
	controller.objetivo_foto = _objective
	photo_target = null

func _test_switchboy_scene() -> void:
	var st := _load({}, "switchboy")
	stub.hit = {"id": "switchboy", "distance": 2.0}
	controller.tick(0.0, st)
	notices.clear()
	saves.clear()
	var pages: int = 0
	_check(controller.handle_key(KEY_F) == true, "switchboy: F consumed")
	_check(notices == ["Switchboy · Sin evidencia útil para calibrar · 0/3 evidencias"], "switchboy: notice " + str(notices))
	_check(saves.size() == 1, "switchboy: capture save")
	_check(controller.panel_open() and controller.view().get("mode") == "scene", "switchboy: scene panel opened")
	var sv: Dictionary = controller.view()
	pages = int(sv.get("page_count", 0))
	_check(sv.get("scene_id") == "switchboy_photo", "switchboy: scene id " + str(sv.get("scene_id")))
	_check(sv.get("channel") == notices[0] and sv.get("title") == "" and sv.get("text", "") != "", "switchboy: scene header/text")
	_check(pages > 1, "switchboy: multi-page scene (%d)" % pages)
	_check(sv.get("finished") == false and sv.get("hint") == "Enter   Continuar", "switchboy: not finished before acknowledgment")
	_check(bridge.apply("snapshot").state.vistos.get("SW706") == null, "switchboy: flag not set before confirmation")
	for _i in range(pages - 1):
		_check(controller.handle_key(KEY_ENTER) == true, "switchboy: Enter consumed")
		_check(bridge.apply("snapshot").state.vistos.get("SW706") == null, "switchboy: no confirmation while paging")
	_check(saves.size() == 1, "switchboy: no save while paging")
	_check(int(controller.view().get("page", -1)) == pages - 1, "switchboy: on last page")
	# Acknowledging the last page triggers the single confirmation.
	_check(controller.handle_key(KEY_ENTER) == true, "switchboy: Enter on last page")
	var after: Dictionary = bridge.apply("snapshot").state
	_check(after.vistos.get("SW706") == true, "switchboy: SW706 set after acknowledgment")
	_check(saves.size() == 2, "switchboy: save after confirmation (%d)" % saves.size())
	sv = controller.view()
	_check(sv.get("finished") == true and _option_ids(sv) == ["close"] and _option_labels(sv) == ["Irse"], "switchboy: finished menu")
	_check(sv.get("hint") == "↑ ↓   Elegir     Enter   Confirmar", "switchboy: menu hint after finish")
	_check(controller.handle_key(KEY_ENTER) == true and not controller.panel_open(), "switchboy: Enter closes Irse")
	_check(saves.size() == 2, "switchboy: closing does not save")
	_check(bridge.apply("investigation_confirm", {"id": "switchboy_photo"}).get("result") == false, "switchboy: confirmation only once")
	stub.hit = {"id": "switchboy", "distance": 2.0}
	controller.tick(0.0, bridge.apply("snapshot").state)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "switchboy: second F consumed")
	_check(not controller.panel_open(), "switchboy: scene only once")
	_check(notices == ["Switchboy · Sin evidencia útil para calibrar · 0/3 evidencias"], "switchboy: second notice " + str(notices))
	_check(saves.size() == 1, "switchboy: second capture saves once")
	stub.hit = {}

func _test_visitor_portrait() -> void:
	var overrides := {
		"noche": true, "visita": "vigia", "casa": ["juan"],
		"investigacion07": {"camara": "basica", "notas": true, "informeConocido": true, "fotos": []},
	}
	var st := _load(overrides, "visitor")
	_check(st.get("visita") == "vigia" and st.get("noche") == true, "visitor: save kept night visitor")
	photo_target = {"tipo": "visitante", "id": "vigia", "clara": true}
	controller.tick(0.0, st)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "visitor: F consumed")
	_check(notices == ["La Vigía · Evidencia paranormal · 1/3 evidencias"], "visitor: notice " + str(notices))
	_check(saves.size() == 1, "visitor: capture save")
	var sv: Dictionary = controller.view()
	_check(controller.panel_open() and sv.get("mode") == "scene" and sv.get("scene_id") == "visitor_photo", "visitor: reaction scene")
	_check(sv.get("channel") == notices[0], "visitor: reaction channel is the notice")
	var snap: Dictionary = bridge.apply("snapshot").state
	var foto: Dictionary = snap.investigacion07.fotos[0]
	_check(foto.evidencia == "vigia" and foto.tipo == "visitante" and foto.clara == true, "visitor: evidence recorded")
	var imagen := str(foto.get("imagen", ""))
	var decoded := Investigation.decode_jpeg_data_url(imagen)
	_check(imagen.begins_with("data:image/jpeg;base64,") and decoded != null and decoded.get_size() == Vector2i(288, 288),
		"visitor: 720x720 portrait becomes 288x288 JPEG")
	var pages := int(sv.get("page_count", 0))
	_check(pages >= 1, "visitor: reaction pages")
	for _i in range(pages):
		controller.handle_key(KEY_ENTER)
	_check(controller.view().get("finished") == true, "visitor: scene finishes")
	_check(saves.size() == 2, "visitor: finish saves")
	_check(bridge.apply("snapshot").state.vistos.get("SW706") == null, "visitor: does not set Switchboy flag")
	controller.handle_key(KEY_ESCAPE)
	_check(not controller.panel_open(), "visitor: escape closes reaction")
	# Peephole helper: the door dialogue captures without showing a panel.
	st = _load(overrides, "visitor")
	notices.clear()
	saves.clear()
	var peephole: Dictionary = controller.capture_visitor("vigia")
	var peep_scene: Variant = peephole.get("scene")
	_check(peephole.get("photo") != null and str(peephole.get("notice", "")).begins_with("La Vigía · Evidencia paranormal"),
		"visitor peephole: capture result " + str(peephole.get("notice")))
	_check(peep_scene is Dictionary and str(peep_scene.get("id", "")) == "visitor_photo" and peep_scene.get("pages", []).size() >= 1,
		"visitor peephole: reaction pages returned to caller")
	_check(not controller.panel_open() and saves.size() == 1, "visitor peephole: no panel, save requested")
	_check(notices.is_empty(), "visitor peephole: no HUD notice emitted")
	_check(str(bridge.apply("snapshot").state.investigacion07.fotos[0].get("imagen", "")).begins_with("data:image/jpeg;base64,"),
		"visitor peephole: portrait JPEG recorded")
	_check(controller.capture_visitor("gojo").is_empty(), "visitor peephole: other visitor rejected")
	# Portrait passed as an Image source (parent texture path without provider).
	st = _load(overrides, "visitor")
	photo_target = {"tipo": "visitante", "id": "vigia", "clara": true}
	controller.portrait_provider = Callable()
	controller.set_portrait_image(portrait_image_ref)
	controller.tick(0.0, st)
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_F) == true, "visitor image: F consumed")
	_check(saves.size() == 1, "visitor image: capture accepted")
	var stored := str(bridge.apply("snapshot").state.investigacion07.fotos[0].get("imagen", ""))
	var stored_img := Investigation.decode_jpeg_data_url(stored)
	_check(stored_img != null and stored_img.get_size() == Vector2i(288, 288), "visitor image: portrait source produces 288x288")
	_check(controller.panel_open(), "visitor image: reaction scene opened")
	_check(controller.handle_key(KEY_ESCAPE) == true and not controller.panel_open(), "visitor image: escape cancels reaction")
	# Missing portrait: tolerated, worker ignores the capture.
	st = _load(overrides, "visitor")
	photo_target = {"tipo": "visitante", "id": "vigia", "clara": true}
	controller.set_portrait_texture(null)
	controller.tick(0.0, st)
	notices.clear()
	saves.clear()
	_check(controller.photo_data_url(true) == "", "visitor missing: empty photo payload")
	_check(controller.handle_key(KEY_F) == true, "visitor missing: F consumed")
	_check(notices == ["No hay nada enfocado · 0/3 evidencias"], "visitor missing: ignored notice " + str(notices))
	_check(saves.is_empty() and not controller.panel_open(), "visitor missing: no save and no scene")
	_check(bridge.apply("snapshot").state.investigacion07.fotos.size() == 0, "visitor missing: no photo stored")
	controller.portrait_provider = _portrait_provider
	photo_target = null

func _test_desk_and_notes() -> void:
	var overrides := {
		"estados": {"pablo": "muerto"}, "objetos": {"colmillo": "pablo"},
		"muertes": [{"id": "pablo", "suelo": [-1.2, -3.4], "causa": "persecucion"}],
		"investigacion07": {"camara": null, "notas": false, "informeConocido": false, "colmilloDia": 0, "analisisDia": 0, "fotos": []},
	}
	var st := _load(overrides, "desk")
	_check(str(st.get("estados", {}).get("pablo", "")) == "muerto", "desk: pablo dead in state")
	_check(Investigation.notes_available(st) == true, "desk: notes available derived from state")
	_check(Investigation.has_camera(st) == false, "desk: no camera yet")
	_check(controller.desk_label(st) == "Escritorio · Notas de Pablo", "desk: notes label")
	var lot := world.find_child("Material de Pablo", true, false) as Node3D
	_check(lot != null, "desk: Pablo lot shown next to the body")
	if lot != null:
		_check(lot.is_inside_tree(), "desk: lot parented to world")
		_check(absf(lot.position.x + 1.2) < 0.0001 and absf(lot.position.y) < 0.0001 and absf(lot.position.z + 2.85) < 0.0001,
			"desk: lot position " + str(lot.position))
		_check(lot.find_child("Camera", true, false) != null and (lot.find_child("Camera", true, false) as Node3D).visible,
			"desk: camera piece visible while camera is missing")
	_check(world.find_child("DeskFolder", true, false) != null, "desk: folder prop exists")
	var folder := world.find_child("Folder", true, false) as MeshInstance3D
	_check(folder != null and folder.get_aabb().size.is_equal_approx(Vector3(0.43, 0.048, 0.36)), "desk: folder box size")
	_check(folder != null and folder.get_parent().position.is_equal_approx(Vector3(-4.91, 0.958, -1.73))
		and absf((folder.get_parent() as Node3D).rotation.y + 0.14) < 0.0001, "desk: folder placement")
	var paper := world.find_child("Paper", true, false) as MeshInstance3D
	_check(paper != null and paper.position.is_equal_approx(Vector3(0, 0.029, 0))
		and absf(paper.rotation.y - 0.2) < 0.0001 and paper.get_aabb().size.is_equal_approx(Vector3(0.32, 0.009, 0.3)),
		"desk: paper sheet offset/rotation")
	_check(controller.tick(0.0, st, "investigation:desk") == "Escritorio · Notas de Pablo", "desk: prompt label")
	_check(controller.aim_label_for("resident:pablo", st) == "Examinar a Pablo", "desk: Pablo corpse label")
	_check(controller.aim_label_for("resident:juan", st) == "", "desk: living resident is not an investigate target")
	# Without a camera, F and G are not consumed.
	stub.hit = {}
	notices.clear()
	_check(controller.handle_key(KEY_G) == false and controller.handle_key(KEY_F) == false, "desk: F/G ignored without camera")
	# Aim at the folder from the player camera.
	camera.position = Vector3(-4.35, 1.25, -1.73)
	camera.look_at(Vector3(-4.91, 0.982, -1.73), Vector3.UP)
	var label: String = controller.tick(0.0, st)
	_check(label == "Escritorio · Notas de Pablo" and controller.aim_target_id == "investigation:desk",
		"desk: camera aim hits folder (%s / %s)" % [label, controller.aim_target_id])
	var hit: Dictionary = controller.prop_target(camera.global_position, -camera.global_basis.z, st)
	_check(hit.get("id") == "investigation:desk" and hit.get("label") == "Escritorio · Notas de Pablo", "desk: prop_target " + str(hit))
	_check(controller.handle_key(KEY_E) == true, "desk: E on folder opens panel")
	var dv: Dictionary = controller.view()
	_check(dv.get("mode") == "desk" and dv.get("channel") == "ESCRITORIO   /   INVESTIGACIÓN", "desk: panel channel " + str(dv.get("channel")))
	_check(dv.get("title") == "0/3 evidencias", "desk: panel title progress " + str(dv.get("title")))
	_check(dv.get("text") == "Entre sus papeles hay una cámara y unas instrucciones.", "desk: panel hint " + str(dv.get("text")))
	_check(_option_ids(dv) == ["notes", "close"], "desk: options " + str(_option_ids(dv)))
	_check(_option_labels(dv) == ["Recoger la cámara y las notas de Pablo", "Irse"], "desk: option labels " + str(_option_labels(dv)))
	_check(dv.options[0].selected == true and dv.options[0].display == "RECOGER LA CÁMARA Y LAS NOTAS DE PABLO", "desk: selected display")
	_check(controller.handle_key(KEY_ESCAPE) == true and not controller.panel_open(), "desk: escape closes panel")
	# Aim at Pablo's lot from the floor.
	camera.position = Vector3(-1.2, 0.55, -2.25)
	camera.look_at(Vector3(-1.2, 0.10, -2.85), Vector3.UP)
	label = controller.tick(0.0, st)
	_check(label == "Recoger cámara y notas de Pablo" and controller.aim_target_id == "investigation:lot",
		"desk: camera aim hits lot (%s / %s)" % [label, controller.aim_target_id])
	_check(controller.handle_key(KEY_E) == true, "desk: E on lot opens notes scene")
	var sv: Dictionary = controller.view()
	_check(sv.get("mode") == "scene" and sv.get("scene_id") == "notes", "desk: notes scene id " + str(sv.get("scene_id")))
	_check(sv.get("channel") == "NOTAS DE INVESTIGACIÓN" and int(sv.get("page_count", 0)) == 2, "desk: pendientes + instrucciones pages")
	_check(str(sv.get("text", "")).begins_with("La muestra del bosque"), "desk: first notes page " + str(sv.get("text")))
	_check(controller.state.investigacion07.notas == false, "desk: notes not collected before acknowledgment")
	_check(controller.handle_key(KEY_ESCAPE) == true and not controller.panel_open(), "desk: escape dismisses notes")
	_check(controller.state.investigacion07.notas == false, "desk: dismissal did not collect notes")
	_check(bridge.apply("investigation_confirm", {"id": "notes"}).get("result") == false, "desk: cancel cleared pending confirmation")
	# Desk option -> notes scene; confirmation only after the last page.
	camera.position = Vector3(0.0, 1.64, 0.0)
	camera.rotation = Vector3.ZERO
	_check(controller.interact("investigation:desk") == true and controller.view().get("mode") == "desk", "desk: interact opens desk")
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_ENTER) == true, "desk: Enter on notes option")
	sv = controller.view()
	_check(sv.get("scene_id") == "notes" and int(sv.get("page", -1)) == 0 and int(sv.get("page_count", 0)) == 2, "desk: notes scene opened")
	_check(sv.get("hint") == "Enter   Continuar" and _option_ids(sv).is_empty(), "desk: page hint under scene")
	_check(controller.handle_key(KEY_ENTER) == true and int(controller.view().get("page", -1)) == 1, "desk: Enter advances page")
	_check(bridge.apply("snapshot").state.investigacion07.notas == false, "desk: still uncollected before last acknowledgment")
	_check(saves.is_empty(), "desk: no save while reading pages")
	_check(controller.handle_key(KEY_ENTER) == true, "desk: Enter past last page confirms")
	var after: Dictionary = bridge.apply("snapshot").state
	_check(after.investigacion07.notas == true and after.investigacion07.camara == "basica", "desk: notes collected with basic camera")
	_check(str(after.objetos.get("colmillo", "")) == "yo", "desk: fang moved to player " + str(after.objetos.get("colmillo")))
	_check(controller.state.investigacion07.notas == true, "desk: controller state updated on confirm")
	_check(saves.size() == 1, "desk: confirmation requests save")
	sv = controller.view()
	_check(sv.get("finished") == true and _option_ids(sv) == ["close"], "desk: finished scene menu")
	_check(controller.handle_key(KEY_ENTER) == true and not controller.panel_open(), "desk: Enter closes finished scene")
	# After collecting notes the lot disappears and the desk label changes.
	controller.tick(0.0, controller.state)
	_check(world.find_child("Material de Pablo", true, false) == null, "desk: lot removed after notes")
	_check(controller.desk_label(controller.state) == "Escritorio · Investigación", "desk: idle label after notes")
	# Desk now offers analyze/gallery/instructions.
	_check(controller.interact("investigation:desk") == true, "desk: reopen desk")
	dv = controller.view()
	_check(_option_ids(dv) == ["analyze", "gallery", "instructions", "close"], "desk: post-notes options " + str(_option_ids(dv)))
	_check(dv.get("text") == "Hace falta el colmillo de Juan para completar el informe.", "desk: post-notes hint")
	var fake_hud := FakeHud.new()
	controller.hud = fake_hud
	controller.apply_hud = true
	controller.open_desk()
	_check(fake_hud.last_view.get("mode") == "desk" and fake_hud.shows == 1, "desk: hud receives panel view")
	controller.handle_key(KEY_ESCAPE)
	_check(fake_hud.closes == 1, "desk: hud closed with panel")
	controller.hud = null
	# Analyze: confirmation flips informeConocido.
	_check(controller.interact("investigation:desk") == true, "desk: open for analyze")
	notices.clear()
	saves.clear()
	_check(controller.handle_key(KEY_ENTER) == true, "desk: Enter on analyze")
	sv = controller.view()
	_check(sv.get("scene_id") == "analyze" and sv.get("channel") == "INFORME SOBRE EL COLMILLO", "desk: analyze scene " + str(sv.get("channel")))
	var analyze_pages := int(sv.get("page_count", 0))
	_check(analyze_pages > 3, "desk: analyze pages (%d)" % analyze_pages)
	for _i in range(analyze_pages - 1):
		controller.handle_key(KEY_ENTER)
		_check(bridge.apply("snapshot").state.investigacion07.informeConocido == false, "desk: analyze unconfirmed while paging")
	_check(controller.handle_key(KEY_ENTER) == true, "desk: analyze last Enter confirms")
	_check(bridge.apply("snapshot").state.investigacion07.informeConocido == true, "desk: informeConocido set")
	_check(saves.size() == 1, "desk: analyze save")
	controller.handle_key(KEY_ENTER)
	_check(not controller.panel_open(), "desk: analyze panel closed")
	# Desk options evolve; gallery option opens the empty album.
	controller.interact("investigation:desk")
	dv = controller.view()
	_check(_option_ids(dv) == ["gallery", "report", "instructions", "close"], "desk: options after report " + str(_option_ids(dv)))
	_check(dv.get("text") == "Busca tres fenómenos diferentes. F para fotografiar.", "desk: gallery hint " + str(dv.get("text")))
	_check(controller.handle_key(KEY_ENTER) == true, "desk: Enter on gallery option")
	var gv: Dictionary = controller.view()
	_check(gv.get("mode") == "gallery" and gv.get("title") == "Álbum vacío", "desk: empty album " + str(gv.get("title")))
	_check(gv.get("channel") == "EVIDENCIAS   /   0/3 evidencias", "desk: empty album channel " + str(gv.get("channel")))
	_check(gv.get("text") == "Apunta al fenómeno y pulsa F. En la mirilla, selecciona «Fotografiar al visitante» y pulsa Enter.", "desk: empty album text")
	_check(_option_ids(gv) == ["close"] and gv.get("photo") == null and gv.get("image") == "" and controller.photo_image() == null, "desk: empty album has no photo")
	_check(controller.handle_key(KEY_ENTER) == true and not controller.panel_open(), "desk: empty album closes on Irse")

func _test_pablo_examine() -> void:
	var overrides := {
		"estados": {"pablo": "muerto"}, "objetos": {"colmillo": "pablo"},
		"muertes": [{"id": "pablo", "suelo": [-1.2, -3.4], "causa": "persecucion"}],
		"investigacion07": {"camara": null, "notas": false, "informeConocido": false, "colmilloDia": 0, "analisisDia": 0, "fotos": []},
	}
	var st := _load(overrides, "examine")
	_check(controller.tick(0.0, st, "resident:pablo") == "Examinar a Pablo", "examine: corpse label")
	notices.clear()
	_check(controller.handle_key(KEY_E) == true, "examine: E on Pablo")
	var sv: Dictionary = controller.view()
	_check(controller.panel_open() and sv.get("mode") == "scene" and sv.get("scene_id") == "notes", "examine: notes scene")
	_check(sv.get("channel") == "NOTAS DE INVESTIGACIÓN", "examine: channel " + str(sv.get("channel")))
	_check(controller.handle_key(KEY_ESCAPE) == true and not controller.panel_open(), "examine: escape cancels")
	_check(controller.state.investigacion07.notas == false, "examine: cancelled notes not collected")
	_check(bridge.apply("investigation_confirm", {"id": "notes"}).get("result") == false, "examine: pending cancelled")
	# interact() path on the corpse, when the parent routes the aim target there.
	controller.tick(0.0, controller.state, "resident:pablo")
	_check(controller.interact("resident:pablo") == true and controller.view().get("scene_id") == "notes", "examine: interact opens notes")
	controller.close_panel()
	# Once notes are collected, E is no longer an investigation action.
	bridge.apply("reset")
	var fresh := _load(overrides, "examine")
	_check(controller.interact("investigation:desk") == true, "examine: desk open")
	controller.handle_key(KEY_ENTER)
	for _i in range(int(controller.view().get("page_count", 1))):
		controller.handle_key(KEY_ENTER)
	controller.handle_key(KEY_ENTER)
	_check(not controller.panel_open() and controller.state.investigacion07.notas == true, "examine: notes collected through desk")
	_check(controller.tick(0.0, controller.state, "resident:pablo") == "Examinar a Pablo", "examine: dead label persists")
	_check(controller.handle_key(KEY_E) == false, "examine: E ignored once notes are collected")
	_check(not controller.panel_open(), "examine: no panel after notes collected")
	_check(controller.interact("resident:pablo") == false, "examine: interact yields to corpse notice after notes")
	_check(fresh.get("dia") == 4, "examine: fixture day")
