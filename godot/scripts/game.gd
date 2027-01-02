extends Node3D

const Interaction := preload("res://scripts/interaction.gd")
const Fridge := preload("res://scripts/fridge.gd")
const Foley := preload("res://scripts/foley.gd")
const Renovation := preload("res://scripts/renovation.gd")
const Investigation := preload("res://scripts/investigation.gd")
const Props := preload("res://scripts/props.gd")
const Acecho := preload("res://scripts/acecho.gd")
const Terror := preload("res://scripts/terror.gd")
const Anomalies := preload("res://scripts/anomalies.gd")
const AudioCasa := preload("res://scripts/audio_casa.gd")
const BridgeAdapter := preload("res://scripts/bridge_adapter.gd")
const SocialVista := preload("res://scripts/social_vista.gd")
const SwitchVista := preload("res://scripts/switch_vista.gd")
const HOUSE_DATA := "res://assets/house.json"
const HOUSE_MESH := "res://assets/house.glb"
const RULES_BRIDGE := "res://bridge/session.gd"
const TICK_INTERVAL := 0.10
const RESIDENT_STATE_KEYS := ["casa", "estados", "dia", "noche", "seis", "obra07", "muertes", "persecucion", "vino", "novedades062", "investigacion07", "objetos"]

@onready var camera: Camera3D = $Camera
@onready var hud: Control = $Interface/HUD
@onready var house: Node3D = $House
@onready var residents: Node3D = $Residents
@onready var speech: Node = $Speech

var save_path := "user://godot-save.json"
var ready_to_play := false
var state: Dictionary = {}
var dialogue_view: Dictionary = {}
var _world: Dictionary = {}
var _before_dialogue_view: Variant = null
var _social_time := 0.0
var _rules: RefCounted
var _aim := Interaction.new()
var _fridge := Fridge.new()
var _foley := Foley.new()
var _renovation: RefCounted
var _investigation: RefCounted
var _props: RefCounted
var _audio: Node
var _acecho: Node3D
var _terror: Node3D
var _anomalies: Node3D
var _social: RefCounted
var _switch_vista: Node3D
var _baseline: Dictionary = {}
var _dialogue_musica := ""
var _bridge_error := ""
var _house_speaker := ""
var _from_controller := false
var _game_over_active := false
var _syncing := false
var _last_fridge_angle := 0.0
var _pages_active := false
var _pages_pages: Array = []
var _pages_index := 0
var _pages_channel := ""
var _pages_title := ""
var _pages_last_text := ""
var _pages_done := Callable()
var _open_pages_channel_used := ""
var _panel_image_path := ""
var _step_distance := 0.0
var _fridge_hinge: Node3D
var _fridge_cans: Array = []
var _fridge_cafe_root: Node3D
var _fridge_cafe_ids: Array = []
var _retrato_nodes: Array = []
var _retrato_originals: Array = []
var _retrato_zones: Array = []
var _retratos_isolde := false
var _isolde_material: StandardMaterial3D
var _environment: Environment
var _ambient: Dictionary
var _lights: Array[Dictionary] = []
var _panes: Array[Dictionary] = []
var _fridge_light: Light3D
var _playing := false
var _started := false
var _time_buffer := 0.0
var _save_buffer := 0.0
var _notice_time := 0.0
var _repicar := 0.0
var _body_phase := ""
var _body_time := 0.0
var _mode := ""
var _mode_time := 0.0
var _clock := 0.0
const WAKE_FADE := 0.88
const VIGILIA_FADE_IN := 1.6
const VIGILIA_FADE_HOLD := 5.8
const VIGILIA_FADE_OUT := 0.22
const VIGILIA_END := 5.87 + VIGILIA_FADE_OUT
var _panel_active := false
var _panel_options: Array = []
var _panel_selected := 0
var _panel_channel := ""
var _panel_title := ""
var _panel_text := ""

func _ready() -> void:
	camera.reset()
	hud.started.connect(_start)
	hud.reset_requested.connect(_reset_game)
	hud.retry_requested.connect(_retry_game)
	hud.restart_requested.connect(_reset_game)
	hud.voices_changed.connect(_store_voice_settings)
	_load_voice_settings()
	var baseline: Variant = _read_dictionary(HOUSE_DATA)
	if not baseline is Dictionary or not baseline.get("solids") is Array or not ResourceLoader.exists(HOUSE_MESH):
		push_error("Godot port: missing or invalid exported house resources")
		return
	if not ResourceLoader.exists(RULES_BRIDGE):
		push_error("Godot port: original rules bridge is missing")
		return
	var visual: PackedScene = load(HOUSE_MESH)
	if visual == null:
		push_error("Godot port: could not instantiate house geometry")
		return
	house.add_child(visual.instantiate())
	_props = Props.new()
	_props.bind(house)
	_renovation = Renovation.new()
	if not _renovation.bind(house, baseline):
		_fail_bridge("No se pudo preparar la vista de reforma.")
		return
	camera.solids = _renovation.solids
	_aim.solids = _renovation.solids
	_aim.configure(baseline.actions)
	_setup_fridge()
	_setup_lighting(baseline)
	_baseline = baseline
	_setup_retratos(baseline)
	var script: Script = load(RULES_BRIDGE)
	if script == null or not script.can_instantiate():
		_fail_bridge("No se pudo cargar el puente de reglas (bridge/session.gd).")
		return
	_rules = script.new()
	_investigation = Investigation.new()
	_investigation.notice.connect(_notice)
	_investigation.save_requested.connect(save_game)
	var adapter := BridgeAdapter.new()
	adapter.apply_fn = _apply_live
	_investigation.setup(adapter, house, residents, camera, self, hud, {
		"objetivo_foto": _photo_target,
		"body_provider": _pablo_body_position,
		"wall_distance": _aim.wall_distance,
	})
	_setup_subsystems()
	var previous: Variant = _read_dictionary(save_path)
	var opened := advance("load", {"state": previous}) if previous is Dictionary else advance("reset")
	if not opened.get("ok", false) or state.is_empty():
		var detail := ""
		if opened.get("result") is Dictionary:
			detail = str(opened.result.get("message", ""))
		_fail_bridge("No se pudo iniciar el motor de reglas (Node.js)." + (" " + detail if not detail.is_empty() else ""))
		return
	if not _anomalies.bind(house, baseline, {
		"apply": _apply_live,
		"camera": camera,
		"solids": _renovation.solids,
		"residents": residents,
		"talk_open": _talk_open,
		"tv_hook": _tv_hook,
	}):
		_fail_bridge("No se pudo preparar la vista de anomalías.")
		return
	if _acecho != null:
		_acecho.colocar_guardado()
	_sync_subsystems()
	ready_to_play = true
	if state.get("final") == "fin" and not (_terror != null and _terror.bloquea()):
		_game_over()
	else:
		hud.set_menu(true, false, previous is Dictionary)
		if not previous is Dictionary:
			_capture_day()
	print("LA_CASA_NATIVE_READY")

func _exit_tree() -> void:
	if _rules != null:
		_rules.close()
	if _started and DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_WINDOW_FOCUS_OUT and _playing:
		_pause()
	elif what == NOTIFICATION_WM_CLOSE_REQUEST and _started:
		save_game()

func _vec(values: Array) -> Vector3:
	return Vector3(values[0], values[1], values[2])

func _sync_renovation() -> void:
	if _renovation == null or _rules == null:
		return
	var reply: Dictionary = _rules.apply("renovation_view")
	if reply.get("ok", false) and reply.get("result") is Dictionary:
		_renovation.sync(reply.result)

func _sync_props_state() -> void:
	if _props != null:
		_props.update_tv(state)
		_props.update_cuadro(state, _clock)

func _photo_target() -> Variant:
	if _anomalies != null:
		return _anomalies.objetivo_foto(camera)
	return null

func _pablo_body_position() -> Variant:
	var body := residents.get_node_or_null(NodePath("pablo")) as Node3D
	if body != null and body.visible:
		return body.global_position
	return null

func _resident_guard(point: Vector2, group: String, delta: Transform3D) -> bool:
	if _renovation == null:
		return false
	return _renovation.occupant_hits(residents, _world.get("poses", {}), point, group, delta)

func _commit_renovation(id: String) -> bool:
	var reply := advance("renovation_commit", {"id": id})
	return reply.get("ok", false) and reply.get("result", false) == true

func _interact_renovation(id: String) -> void:
	if _renovation == null:
		return
	if id == "renovation:preparativos":
		_open_panel("Reforma / Pasillo", "Las herramientas de Isma",
			"Una cinta métrica, unas tablas y el plano de dos habitaciones. La línea roja señala por dónde subirán las escaleras. Todavía no hay segundo piso.",
			[{"id": "close", "label": "Irse", "act": Callable()}])
		return
	var action: Dictionary = _renovation.action()
	if action.is_empty() or id != "renovation:" + str(action.get("id", "")):
		return
	var data: Dictionary = _renovation.panel()
	if data.is_empty():
		return
	var options: Array = [{"id": "confirm", "label": str(data.get("confirm", "")), "act": _confirm_renovation}]
	if str(action.get("id", "")) == "tele":
		options.append({"id": "news", "label": "Ver las noticias", "act": _open_tv_news})
	options.append({"id": "close", "label": "Irse", "act": Callable()})
	_open_panel("Encargo de Isma", str(data.get("heading", "")), str(data.get("body", "")), options)

func _open_tv_news() -> void:
	_open_dialogue("bulletin")

func _confirm_renovation() -> void:
	var action: Dictionary = _renovation.action()
	if action.is_empty():
		return
	var id := str(action.get("id", ""))
	var spot := Vector2(camera.position.x, camera.position.z)
	var result: Dictionary = _renovation.confirm(id, spot, _fridge.hits, _resident_guard, _commit_renovation)
	if result.get("ok") == true:
		_notice("Listo. Vuelve con Isma para confirmar el trabajo.")
		_play_foley("arrastre")
		save_game()
	elif str(result.get("reason", "")) == "blocked":
		_notice("Apártate un poco para poder moverlo.")
	_sync_renovation()

func _open_panel(channel: String, title: String, text: String, options: Array, image_path: String = "") -> void:
	_panel_channel = channel
	_panel_title = title
	_panel_text = text
	_panel_options = options
	_panel_selected = 0
	_panel_active = true
	_panel_image_path = image_path
	dialogue_view = {}
	speech.silence()
	_refresh_panel()

func _refresh_panel() -> void:
	var view := {"open": true, "mode": "tv", "channel": _panel_channel, "title": _panel_title,
		"text": _panel_text, "hint": "↑ ↓   Elegir     Enter   Confirmar", "options": [],
		"image_path": _panel_image_path}
	for i in _panel_options.size():
		var entry: Dictionary = _panel_options[i]
		view.options.append({"id": str(entry.get("id", "")), "label": str(entry.get("label", "")),
			"display": str(entry.get("label", "")), "selected": i == _panel_selected,
			"color": str(entry.get("color", "amarillo"))})
	hud.show_story_panel(view)

func _close_panel() -> void:
	if not _panel_active:
		return
	_panel_active = false
	_panel_options = []
	_panel_channel = ""
	_panel_image_path = ""
	hud.close_dialogue()

func _panel_key(event: InputEventKey) -> bool:
	match event.keycode:
		KEY_UP:
			_panel_selected = posmod(_panel_selected - 1, maxi(_panel_options.size(), 1))
			_refresh_panel()
			return true
		KEY_DOWN:
			_panel_selected = posmod(_panel_selected + 1, maxi(_panel_options.size(), 1))
			_refresh_panel()
			return true
		KEY_ENTER, KEY_KP_ENTER:
			if _panel_options.is_empty():
				return true
			var entry: Dictionary = _panel_options[_panel_selected]
			var act: Variant = entry.get("act")
			_close_panel()
			if act is Callable and (act as Callable).is_valid():
				(act as Callable).call()
			return true
		KEY_ESCAPE:
			_close_panel()
			return true
	return false

func _start_vigilia() -> void:
	_mode = "vigilia"
	_mode_time = 0.0
	hud.set_hud_hidden(true)
	camera.position = Vector3(-4.42, 1.01, -4.21)
	camera.look_at(Vector3(-3.18, 1.38, -4.21))
	_props.vigilia(true)
	hud.set_fade(1.0)

func _mode_tick(delta: float) -> void:
	_mode_time += delta
	if _mode == "wake":
		hud.set_fade(maxf(0.0, 1.0 - _mode_time / WAKE_FADE))
		if _mode_time >= WAKE_FADE:
			hud.set_fade(0.0)
			_mode = ""
			_mode_time = 0.0
	elif _mode == "vigilia":
		var opacity := maxf(0.0, 1.0 - (_mode_time - VIGILIA_FADE_IN) / 1.65)
		opacity = maxf(opacity, minf(1.0, (_mode_time - VIGILIA_FADE_HOLD) / VIGILIA_FADE_OUT))
		hud.set_fade(opacity)
		if _mode_time >= VIGILIA_END:
			advance("finish_vigilia")
			_props.vigilia(false)
			camera.reset()
			hud.set_hud_hidden(false)
			_mode = "wake"
			_mode_time = 0.0
			save_game()

func _house_tick() -> void:
	var novedades: Dictionary = state.get("novedades062", {})
	if bool(novedades.get("tele", false)) and not bool(novedades.get("roturaOida", false)) and not _danger():
		var reply := advance("renovation_tick")
		if reply.get("ok", false) and reply.get("result", false) == true:
			_notice("Un golpe seco en el salón. La televisión se apaga.")
			_play_foley("teleRota")
			save_game()
	var eco: Variant = novedades.get("eco")
	if eco is Dictionary and not int(eco.get("observado", 0)) and int(state.get("dia", 0)) >= int(eco.get("primeraNoche", 0)) \
			and state.get("noche", false) == true and not _danger():
		var eco_reply := advance("casa_eco")
		if eco_reply.get("ok", false) and eco_reply.get("result", false) == true:
			_play_foley("ecoRitual")
			_notice("Dos golpes. El segundo ha sonado dentro de la casa.")
			save_game()

func _setup_subsystems() -> void:
	_audio = AudioCasa.new()
	_audio.name = "AudioCasa"
	add_child(_audio)
	_acecho = Acecho.new()
	_acecho.name = "Acecho"
	add_child(_acecho)
	_terror = Terror.new()
	_terror.name = "Terror"
	add_child(_terror)
	_anomalies = Anomalies.new()
	_anomalies.name = "Anomalies"
	add_child(_anomalies)
	_acecho.bind(_apply_live, camera, residents, _blocked_point, _renovation.solids)
	_acecho.fx.connect(_on_acecho_fx)
	_acecho.music.connect(_on_music)
	_acecho.notice.connect(_notice)
	_acecho.hud_changed.connect(_on_revolver_hud)
	_acecho.save_requested.connect(save_game)
	_acecho.chase_started.connect(_on_chase_changed)
	_acecho.chase_ended.connect(_on_chase_changed)
	_acecho.shot_fired.connect(_on_shot_fired)
	_acecho.voice_stop.connect(speech.silence)
	_terror.bind(_apply_live, camera)
	_terror.talk_open = _talk_open
	_terror.fx.connect(_on_terror_fx)
	_terror.music.connect(_on_music)
	_terror.subtitle.connect(_on_terror_subtitle)
	_terror.voice.connect(_on_terror_voice)
	_terror.overlay.connect(_on_terror_overlay)
	_terror.cinematic_started.connect(_on_cinematic_started)
	_terror.cinematic_finished.connect(_on_cinematic_finished)
	_terror.game_over.connect(_on_terror_game_over)
	_terror.notice.connect(_notice)
	_terror.save_requested.connect(save_game)
	_terror.hide_residents.connect(_hide_residents)
	_terror.voice_stop.connect(speech.silence)
	_terror.scene_view.connect(_on_terror_scene_view)
	_terror.gabri_finished.connect(_on_terror_gabri_finished)
	_anomalies.notice_requested.connect(_notice)
	_anomalies.scene_requested.connect(_on_anomaly_scene)
	_anomalies.speech_requested.connect(_on_anomaly_speech)
	_anomalies.sound_requested.connect(_on_anomaly_sound)
	_anomalies.tv_mode_changed.connect(_on_tv_mode)
	_anomalies.plano_requested.connect(_on_anomaly_plano)
	_anomalies.save_requested.connect(save_game)
	_terror.rescue_finished.connect(_on_rescue_finished)
	_social = SocialVista.new()
	_social.bind(_apply_live, residents, camera)
	_social.state_setter = func() -> Dictionary: return state
	_switch_vista = SwitchVista.new()
	_switch_vista.name = "SwitchVista"
	add_child(_switch_vista)
	_switch_vista.bind(_apply_live, camera, residents, _renovation.solids, {
		"session": _rules,
		"chair_node": house.find_child("silla", true, false),
		"renovation": _renovation,
		"baseline": _baseline,
		"door_sync": _sync_fridge,
		"request_scene": _request_silla_scene,
		"talk_open": _talk_open,
		"close_talk": _close_talk,
		"player_pos": _player_xz,
		"reduced_motion": func() -> bool: return false,
		"root_of": _resident_root,
		"clear_keys": func() -> void: pass,
		"invalidate_cb": func() -> void: pass,
		"redraw_cb": func() -> void: pass,
	})
	_switch_vista.fx.connect(_on_switch_fx)
	_switch_vista.save_requested.connect(save_game)

## RefCounted bridge façade for controllers that call bridge.apply().
func apply(op: String, args: Dictionary = {}) -> Dictionary:
	return _apply_live(op, args)

func _apply_live(op: String, args: Dictionary = {}) -> Dictionary:
	var outer := not _from_controller
	if outer:
		_from_controller = true
	var reply := advance(op, args)
	if outer:
		_from_controller = false
		_sync_subsystems()
	return reply

func _sync_subsystems() -> void:
	if _syncing:
		return
	_syncing = true
	if _acecho != null and not state.is_empty():
		_acecho.set_state(state)
	if _terror != null and not state.is_empty():
		_terror.set_state(state)
	if _social != null and not state.is_empty():
		_social.set_state(state)
	if _switch_vista != null and not state.is_empty():
		_switch_vista.set_state(state)
	if _anomalies != null and bool(_anomalies.get("_bound")):
		_anomalies.sync(state)
	_syncing = false

func _refresh_world() -> void:
	if _rules == null:
		return
	var snapshot: Dictionary = _rules.apply("world")
	if snapshot.get("ok") == true and snapshot.get("result") is Dictionary:
		_world = snapshot.result

func _sync_residents() -> void:
	_refresh_world()
	var presentation := state.duplicate(false)
	presentation.poses = _world.get("poses", {})
	presentation.speaking = dialogue_view.get("id") if dialogue_view.get("mode") == "casa" else null
	residents.sync(presentation)
	_apply_dialogue_speaking()

func _apply_dialogue_speaking() -> void:
	var view := dialogue_view
	if view.get("open") == true and view.get("mode") == "casa" and view.get("id") is String \
			and not (view.get("social") is Dictionary):
		_house_speaker = str(view.id)
		residents.hablar(str(view.id), str(view.get("speaker", "")) == str(view.id), view.get("expresion"))
	elif not _house_speaker.is_empty():
		residents.hablar(_house_speaker, false)
		_house_speaker = ""

func _blocked_point(x: float, z: float) -> bool:
	return camera.blocked(Vector2(x, z))

func _talk_open() -> bool:
	if _panel_active or _pages_active:
		return true
	if _investigation != null and _investigation.panel_open():
		return true
	return hud.dialogue_open()

func _tv_hook(mode: Variant) -> bool:
	if _props != null:
		_props.set_tv_anomaly("" if mode == null else str(mode))
	return true

func _on_tv_mode(mode: Variant) -> void:
	if _props != null:
		_props.set_tv_anomaly("" if mode == null else str(mode))

func _on_music(name: String) -> void:
	if _audio != null:
		_audio.tema("" if name.is_empty() else name)

func _on_acecho_fx(name: String) -> void:
	if _audio != null:
		_audio.play("" if name == "pasos" else name)

func _on_terror_fx(name: String) -> void:
	if _audio != null:
		_audio.play(name)

func _on_revolver_hud(view: Dictionary) -> void:
	hud.show_revolver(view)

func _on_chase_changed(_reason: String) -> void:
	_sync_residents()

func _on_shot_fired(_id: String) -> void:
	_sync_residents()

func _on_terror_voice(speaker_id: String, text: String, _space: float) -> void:
	speech.request(speaker_id, text)

func _on_terror_overlay(view: Dictionary) -> void:
	hud.show_terror_overlay(view, _terror.subtitle_view())

func _on_terror_subtitle(view: Dictionary) -> void:
	hud.show_terror_overlay(_terror.overlay_view(), view)

func _on_cinematic_started(_guion: Dictionary) -> void:
	_close_panel()
	if _investigation != null:
		_investigation.close_panel()
	hud.set_hud_hidden(true)
	hud.show_revolver({"visible": false})

func _on_cinematic_finished() -> void:
	hud.hide_terror_overlay()

func _talk_close_dialogue() -> void:
	hud.close_dialogue()

func _close_talk() -> void:
	if hud.dialogue_open():
		hud.close_dialogue()

func _player_xz() -> Vector2:
	return Vector2(camera.position.x, camera.position.z)

func _resident_root(id: String) -> Node3D:
	return residents.root_of(id) if residents.has_method("root_of") else null

func _request_silla_scene(channel: String, lines: Array, done: Callable) -> void:
	_open_pages(channel, lines, done)

func _on_switch_fx(name: String) -> void:
	if _audio != null:
		_audio.play("" if name == "pasos" else name)

func _on_rescue_finished() -> void:
	hud.hide_terror_overlay()
	hud.set_hud_hidden(false)
	residents.visible = true
	_reset_escape_screen()
	_sync_subsystems()
	_refresh_world()
	_sync_residents()
	_update_music()

func _reset_escape_screen() -> void:
	# After a katana rescue the death movie was abandoned: restore the HUD state.
	hud.show_revolver({"visible": false})

func _persona_label(id: String) -> String:
	match id:
		"yo", "protagonista": return "Tú"
		"relato": return ""
		"switchboy": return "Switchboy"
		"astolfo": return "Astolfo"
		"vigo", "viego": return "Viego"
		"arqueologo": return "Arqueólogo"
		"vigia": return "La Vigía"
		"plano": return "El Hombre del Plano"
		"doble": return "Juan²"
		"juan": return "Juan"
		"pablo": return "Pablo"
		"gabri": return "Gabri"
		"isma": return "Isma"
		"maxim": return "Maxim"
		"gojo": return "Gojo"
		"monoco": return "Monoco"
	return id.capitalize() if not id.is_empty() else ""

func _on_terror_game_over() -> void:
	if not hud.end_visible():
		_game_over()

func _hide_residents() -> void:
	residents.visible = false

func _on_terror_scene_view(view: Dictionary) -> void:
	if view.get("open") == true:
		hud.show_story_panel(view)
	else:
		hud.close_dialogue()

func _on_terror_gabri_finished() -> void:
	if _acecho != null:
		_acecho.on_gabri_finished()

func _on_anomaly_speech(speaker: String, text: String) -> void:
	speech.request(speaker, text)

func _on_anomaly_sound(effect: String, params: Dictionary) -> void:
	if _audio == null:
		return
	match effect:
		"eco", "telefono", "pasos":
			_audio.play_ruido(effect, float(params.get("x", 0.0)), float(params.get("z", 0.0)),
				camera.position.x, camera.position.z, camera.rotation.y)
		"door":
			_audio.play("door")
		_:
			pass

func _on_anomaly_scene(_id: String, title: String, pages: Array) -> void:
	_open_pages(title, pages)

func _on_anomaly_plano(panel: Dictionary) -> void:
	_open_panel(str(panel.get("channel", "")), str(panel.get("title", "")), str(panel.get("text", "")),
		[{"id": "close", "label": "Irse", "act": Callable()}], str(panel.get("image", "")))

func _open_pages(channel: String, pages: Array, done: Callable = Callable()) -> void:
	_open_pages_channel_used = channel
	_pages_pages = pages.duplicate(true)
	_pages_index = 0
	_pages_channel = channel
	_pages_title = channel
	_pages_last_text = ""
	_pages_done = done
	_pages_active = true
	dialogue_view = {}
	speech.silence()
	_refresh_pages()

func _finish_pages() -> void:
	_pages_active = false
	_pages_pages = []
	hud.close_dialogue()
	var done := _pages_done
	_pages_done = Callable()
	if done.is_valid():
		done.call()

func _refresh_pages() -> void:
	var view := {"open": true, "mode": "tv", "channel": _pages_channel, "title": "", "text": _pages_last_text,
		"hint": "", "options": []}
	if _pages_index < _pages_pages.size():
		var page: Variant = _pages_pages[_pages_index]
		_pages_last_text = str(page.get("text", "")) if page is Dictionary else str(page)
		view.title = _persona_label(str(page.get("id", ""))) if page is Dictionary else ""
		view.text = _pages_last_text
		view.hint = "%d / %d    ·    Enter   Continuar" % [_pages_index + 1, _pages_pages.size()]
	else:
		view.options.append({"id": "close", "label": "Irse", "display": "Irse", "selected": true, "color": "amarillo"})
		view.hint = "↑ ↓   Elegir     Enter   Confirmar"
	hud.show_story_panel(view)

func _pages_key(event: InputEventKey) -> bool:
	match event.keycode:
		KEY_ENTER, KEY_KP_ENTER:
			if _pages_index < _pages_pages.size():
				_pages_index += 1
				_refresh_pages()
			else:
				_finish_pages()
			return true
		KEY_ESCAPE:
			_finish_pages()
			return true
	return false

func _setup_lighting(data: Dictionary) -> void:
	_environment = Environment.new()
	_environment.background_mode = Environment.BG_COLOR
	_environment.background_color = Color("19191c")
	_environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	var world := WorldEnvironment.new()
	world.environment = _environment
	add_child(world)
	for fixture: Dictionary in data.lights:
		if fixture.role == "ambient":
			_ambient = fixture
			continue
		var light: Light3D
		if fixture.type == "SpotLight":
			var spot := SpotLight3D.new()
			spot.spot_range = fixture.range
			spot.spot_attenuation = fixture.decay
			spot.spot_angle = rad_to_deg(float(fixture.angle))
			light = spot
		else:
			var omni := OmniLight3D.new()
			omni.omni_range = fixture.range
			omni.omni_attenuation = fixture.decay
			light = omni
		light.name = fixture.id
		light.position = _vec(fixture.position)
		light.light_color = Color(fixture.color)
		light.shadow_enabled = fixture.shadow == true
		add_child(light)
		if fixture.has("target"):
			light.look_at(to_global(_vec(fixture.target)), Vector3.FORWARD)
		if fixture.role == "fridge":
			_fridge_light = light
		_lights.append({"light":light, "role":str(fixture.get("role", "")),
			"day":float(fixture.dayIntensity) * 0.22, "night":float(fixture.nightIntensity) * 0.22})
		if fixture.role == "television":
			_props.register_tv_light(light)
	for window: Dictionary in data.windows:
		var mesh := house.find_child(str(window.node), true, false) as MeshInstance3D
		if mesh != null and mesh.get_active_material(0) is StandardMaterial3D:
			var material: StandardMaterial3D = mesh.get_active_material(0).duplicate()
			mesh.set_surface_override_material(0, material)
			_panes.append({"material":material, "day":Color(window.dayColor), "night":Color(window.nightColor)})

func _phase_visuals(night: bool) -> void:
	var phase := "night" if night else "day"
	_environment.ambient_light_color = Color(_ambient.get("color", "#fff1de"))
	_environment.ambient_light_energy = float(_ambient.get(phase + "Intensity", 0.75)) * 0.70
	for entry in _lights:
		entry.light.light_energy = entry[phase]
	for pane in _panes:
		pane.material.albedo_color = pane[phase]
	if _fridge_light != null:
		_fridge_light.light_energy = 0.22 * 0.72 * _fridge.angle

func _fail_bridge(message: String) -> void:
	# Surface worker/transport failures on the menu instead of a dead "Despertar".
	_bridge_error = message
	push_error("Godot port: " + message)
	if hud != null:
		hud.set_error(message)

func _setup_retratos(data: Dictionary) -> void:
	# 0.8: the Viego day swaps every family portrait (retratosSalon08) for Isolde.
	var texture := load("res://assets/props/isolde08.webp") as Texture2D
	if texture != null:
		_isolde_material = StandardMaterial3D.new()
		_isolde_material.albedo_texture = texture
		_isolde_material.roughness = 1.0
	for entry: Variant in data.get("retratos", []):
		var node := house.find_child(str(entry), true, false) as MeshInstance3D
		if node == null or node.mesh == null:
			continue
		_retrato_nodes.append(node)
		_retrato_originals.append(node.material_override)
		var bounds: AABB = node.global_transform * node.get_aabb()
		_retrato_zones.append(["retrato", bounds.get_center().snapped(Vector3.ONE * 0.0001),
			(bounds.size + Vector3.ONE * 0.02)])

func _retratos_activos() -> bool:
	var raw: Variant = state.get("viego08", {}).get("retratos")
	if raw == null:
		return false
	if raw is bool:
		return raw
	if raw is float or raw is int:
		return raw != 0
	return true

func _sync_retratos() -> void:
	var active: bool = _retratos_activos()
	if active == _retratos_isolde:
		return
	_retratos_isolde = active
	for i in _retrato_nodes.size():
		var node: MeshInstance3D = _retrato_nodes[i]
		if active and _isolde_material != null:
			node.material_override = _isolde_material
		else:
			node.material_override = _retrato_originals[i]
	_update_extra_zones()

func _update_extra_zones() -> void:
	if _aim == null or _fridge == null:
		return
	_aim.extra_zones = _fridge.zones() + (_retrato_zones if _retratos_isolde else [])

func _setup_fridge() -> void:
	_fridge_hinge = house.find_child("FridgeHinge", true, false) as Node3D
	if _fridge_hinge == null:
		return
	camera.extra_collision = _fridge.hits
	for i in Fridge.COUNT:
		_fridge_cans.append(house.find_child("Can_%s" % i, true, false) as Node3D)
	_fridge_cafe_root = Node3D.new()
	_fridge_cafe_root.name = "CafeCups"
	house.add_child(_fridge_cafe_root)
	_update_extra_zones()

func _cafe_cup() -> Node3D:
	# Original taza(): cup, rim, coffee and label pieces (src/nevera.js taza()).
	var cup := Node3D.new()
	var pieces := [
		[0.053, 0.131, Color("#c69b6b"), Vector3(0, 0.068, 0)],
		[0.059, 0.019, Color("#e6d9bc"), Vector3(0, 0.143, 0)],
		[0.055, 0.061, Color("#603e37"), Vector3(0, 0.096, 0)],
	]
	for entry: Array in pieces:
		var cylinder := CylinderMesh.new()
		cylinder.top_radius = entry[0]
		cylinder.bottom_radius = entry[0]
		cylinder.height = entry[1]
		cylinder.radial_segments = 16
		var material := StandardMaterial3D.new()
		material.albedo_color = entry[2]
		material.roughness = 1.0
		var mesh := MeshInstance3D.new()
		mesh.mesh = cylinder
		mesh.material_override = material
		mesh.position = entry[3]
		cup.add_child(mesh)
	var label_box := BoxMesh.new()
	label_box.size = Vector3(0.045, 0.036, 0.004)
	var label_material := StandardMaterial3D.new()
	label_material.albedo_color = Color("#f2dcab")
	label_material.roughness = 1.0
	var label := MeshInstance3D.new()
	label.mesh = label_box
	label.material_override = label_material
	label.position = Vector3(0, 0.098, 0.052)
	cup.add_child(label)
	return cup

func _sync_fridge() -> void:
	if _fridge_hinge == null:
		return
	_fridge.sync(state.get("latas", []))
	for i in _fridge_cans.size():
		if _fridge_cans[i] != null:
			_fridge_cans[i].visible = _fridge.slots[i] != null
	_fridge.sync_cafe(state.get("capuchinos", []))
	if _fridge_cafe_root != null and _fridge_cafe_ids != _fridge.cafe_ids:
		_fridge_cafe_ids = _fridge.cafe_ids.duplicate()
		for child in _fridge_cafe_root.get_children():
			_fridge_cafe_root.remove_child(child)
			child.free()
		for i in _fridge.cafe_ids.size():
			var cup := _cafe_cup()
			cup.position = _fridge.cafe_positions[i]
			cup.scale = Vector3.ONE * _fridge.cafe_scale
			_fridge_cafe_root.add_child(cup)
	_update_extra_zones()

func _start() -> void:
	if not ready_to_play or state.get("final") == "fin":
		if not ready_to_play:
			hud.set_error(_bridge_error if not _bridge_error.is_empty() else "El motor de reglas todavía no responde.")
		return
	_playing = true
	_started = true
	speech.set_paused(false)
	if _audio != null:
		_audio.start_ambient()
	hud.set_menu(false, true, true, int(state.dia))
	if DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
	if state.get("escena", false) == true:
		_start_vigilia()

func _pause() -> void:
	_playing = false
	speech.set_paused(true)
	if DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	hud.set_menu(true, true, true, int(state.dia))
	save_game()

func _reset_game() -> void:
	if not ready_to_play:
		return
	var reply := advance("reset")
	if not reply.get("ok", false):
		return
	_capture_day()
	_return_to_menu()

func _return_to_menu() -> void:
	_playing = false
	_started = false
	speech.silence()
	dialogue_view = {}
	_before_dialogue_view = null
	_social_time = 0.0
	_time_buffer = 0.0
	_save_buffer = 0.0
	_repicar = 0.0
	_body_phase = ""
	_body_time = 0.0
	_mode = ""
	_mode_time = 0.0
	_pages_active = false
	_pages_pages = []
	_close_panel()
	if _investigation != null:
		_investigation.close_panel()
	if _terror != null and _terror.scene_open():
		hud.close_dialogue()
	residents.visible = true
	hud.hide_terror_overlay()
	hud.show_revolver({"visible": false})
	if _acecho != null:
		_acecho.invalidate_grid()
	camera.reset()
	_step_distance = 0.0
	_fridge.angle = 0.0
	_fridge.goal = 0.0
	if _fridge_hinge != null:
		_fridge_hinge.rotation.y = 0.0
		_sync_fridge()
	if _fridge_light != null:
		_fridge_light.light_energy = 0.0
	hud.hide_end()
	hud.close_dialogue()
	hud.set_fade(0.0)
	hud.notice("")
	hud.set_menu(true, false, true)
	save_game()
	if _acecho != null:
		_acecho.colocar_guardado()
	_sync_subsystems()

func _retry_game() -> void:
	var checkpoint: Variant = _read_dictionary(save_path + ".dawn")
	if advance("retry_day", {"checkpoint": checkpoint}).get("ok", false):
		_return_to_menu()

func _game_over() -> void:
	if _game_over_active or (ready_to_play and hud.end_visible()):
		return
	_game_over_active = true
	_playing = false
	_close_panel()
	if _investigation != null:
		_investigation.close_panel()
	speech.silence()
	_body_phase = ""
	hud.hide_terror_overlay()
	hud.show_revolver({"visible": false})
	if DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	var texts: Dictionary = {}
	if _terror != null and not state.is_empty():
		texts = _terror.screen_text()
	var title := str(texts.get("titulo", "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA"))
	var detail := str(texts.get("detalle", "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti."))
	hud.show_end(("NOCHE " if state.get("noche") == true else "DÍA ") + str(state.dia), title, detail)
	save_game()
	_game_over_active = false

func _input(event: InputEvent) -> void:
	if not _playing:
		return
	if _terror != null and _terror.bloquea():
		if event is InputEventKey and event.pressed and not event.echo:
			var tcode := _terror_key_code(event.keycode)
			if not tcode.is_empty() and _terror.tecla(tcode):
				get_viewport().set_input_as_handled()
		return
	if _terror != null and _terror.scene_open():
		if event is InputEventKey and event.pressed and not event.echo:
			_terror.gabri_key(_dialogue_code(event.keycode))
			get_viewport().set_input_as_handled()
		return
	if _pages_active:
		if event is InputEventKey and event.pressed and not event.echo:
			if _pages_key(event):
				get_viewport().set_input_as_handled()
		return
	if _panel_active:
		if event is InputEventKey and event.pressed and not event.echo:
			if _panel_key(event):
				get_viewport().set_input_as_handled()
		return
	if _investigation != null and _investigation.panel_open():
		if event is InputEventKey and event.pressed and not event.echo:
			_investigation.handle_key(event)
			get_viewport().set_input_as_handled()
		return
	if _mode != "":
		if event.is_action_pressed("ui_cancel"):
			_pause()
			get_viewport().set_input_as_handled()
		return
	if event.is_action_pressed("ui_cancel"):
		_pause()
		get_viewport().set_input_as_handled()
		return
	if not _body_phase.is_empty():
		return
	if hud.dialogue_open():
		if event is InputEventKey and event.pressed and not event.echo:
			var code := _dialogue_code(event.keycode)
			if not code.is_empty():
				advance("dialogue_key", {"code": code})
				get_viewport().set_input_as_handled()
			elif event.keycode in [KEY_PAGEUP, KEY_PAGEDOWN]:
				hud.scroll_story(190 if event.keycode == KEY_PAGEDOWN else -190)
		return
	if state.get("final") != null:
		return
	if _switch_vista != null and _switch_vista.bloquea():
		return
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		if _acecho != null and not _danger_blocked():
			_acecho.click()
		return
	if event is InputEventKey and event.pressed and not event.echo:
		if _anomalies != null and _anomalies.key("KeyP"):
			get_viewport().set_input_as_handled()
			return
		if _investigation != null and _investigation.handle_key(event):
			get_viewport().set_input_as_handled()
			return
		if event.keycode == KEY_R and _danger() and _acecho != null:
			_acecho.cargar()
			get_viewport().set_input_as_handled()
			return
	if event is InputEventMouseMotion:
		camera.look(event.relative)
	elif event.is_action_pressed("wait_night") and not state.noche:
		advance("night")
	elif event.is_action_pressed("open_inventory") and not _danger():
		_open_dialogue("inventory")
	elif event.is_action_pressed("interact"):
		var target := _target()
		if not _caption(target).is_empty():
			interact(target)

func _danger_blocked() -> bool:
	return _terror != null and _terror.bloquea()

func _terror_key_code(key: Key) -> String:
	match key:
		KEY_K: return "K"
		KEY_ENTER: return "Enter"
		KEY_KP_ENTER: return "NumpadEnter"
	return ""

func _dialogue_code(key: Key) -> String:
	match key:
		KEY_UP: return "ArrowUp"
		KEY_DOWN: return "ArrowDown"
		KEY_ENTER: return "Enter"
		KEY_KP_ENTER: return "NumpadEnter"
	if key >= KEY_1 and key <= KEY_9:
		return "Digit%d" % (int(key) - int(KEY_0))
	return ""

func _physics_process(delta: float) -> void:
	if not _playing:
		return
	_clock += delta
	if _terror != null and _terror.tick(delta):
		return
	if _switch_vista != null:
		var talking: bool = hud.dialogue_open() or _panel_active or _pages_active
		var social_on: bool = _social != null and _social.is_active()
		if _switch_vista.tick(delta, {
			"reposicion": _mode == "" and not talking and not social_on,
			"cinematica": _mode == "" and not talking and state.get("visita") == null and not _danger() and not social_on,
		}):
			return
	if _mode != "":
		_mode_tick(delta)
		return
	if hud.dialogue_open():
		return
	if _audio != null:
		_audio.sync_ambient(delta, camera.position.x, camera.position.z, state.get("noche", false) == true, camera.rotation.y)
	if _body_tick(delta):
		return
	if _world.get("forced_resident") is String:
		_open_dialogue("resident", _world.forced_resident)
		if hud.dialogue_open():
			return
	if _nearby_dialogue(delta):
		return
	var direction := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	var before := camera.position
	camera.walk(direction, Input.is_action_pressed("move_fast"), delta)
	_step_distance += before.distance_to(camera.position)
	if _step_distance > 0.72:
		_step_distance = 0.0
		_play_foley("tile" if camera.position.x > 1.2 and camera.position.z > -2.0 else "wood")
	if _fridge_hinge != null and not is_equal_approx(_fridge.angle, _fridge.goal):
		if not _fridge.update(delta, Vector2(camera.position.x, camera.position.z)):
			_notice("Necesito dejar espacio a la puerta.")
		_fridge_hinge.rotation.y = _fridge.angle
		if _fridge_light != null:
			_fridge_light.light_energy = 0.22 * 0.72 * _fridge.angle
		_update_extra_zones()
	if not is_equal_approx(_fridge.angle, _last_fridge_angle):
		_last_fridge_angle = _fridge.angle
		if _acecho != null:
			_acecho.invalidate_grid()
	var target := _target()
	hud.set_prompt(_caption(target))
	_update_stock()
	_update_music()
	if _investigation != null:
		_investigation.tick(delta, state, target)
	if _props != null:
		_props.update_smoke(state, _clock, camera.position)
		_props.update_cuadro(state, _clock)
	if _anomalies != null:
		_anomalies.tick(delta)
	if _acecho != null and (state.get("noche", false) == true or _acecho.is_active() or _acecho.is_falling() \
			or state.get("terror07", {}).get("gabri") is Dictionary):
		_acecho.paso(delta)
	if state.get("final") != null or state.get("terror07", {}).get("gabri") is Dictionary:
		return
	_time_buffer += delta
	_save_buffer += delta
	if _time_buffer >= TICK_INTERVAL:
		var elapsed := _time_buffer
		_time_buffer = 0.0
		advance("tick", {"dt": elapsed})
		_house_tick()
	if state.get("visita") != null:
		_repicar -= delta
		if _repicar <= 0.0:
			_notice("Llaman a la puerta.")
			_play_foley("knock", Vector3(0, 1.25, 5.8))
			_repicar = 36.0
	if _save_buffer >= 1.0:
		_save_buffer = 0.0
		save_game()
	if _notice_time > 0.0:
		_notice_time -= delta
		if _notice_time <= 0.0:
			hud.notice("")

func _body_tick(delta: float) -> bool:
	var chapter: Dictionary = state.get("capitulo063", {})
	if _body_phase.is_empty():
		if chapter.get("desmayo") == state.get("dia"):
			_body_phase = "faint"
			_body_time = 0.0
		elif chapter.get("suelo") == state.get("dia"):
			_body_phase = "rise"
			_body_time = 0.0
			camera.position = Vector3(0, 0.22, 2.55)
			camera.rotation = Vector3(-0.05, -PI / 2.0, 0)
		else:
			camera.rotation.z = sin(float(state.get("tiempo", 0)) * 3.1) * 0.047 if chapter.get("bebidasDia") == state.get("dia") and int(chapter.get("bebidas", 0)) >= 3 else 0.0
			return false
	_body_time += delta
	if _body_phase == "faint":
		camera.position.y = maxf(0.22, 1.64 - _body_time * 1.65)
		hud.set_fade(_body_time / 0.65)
		if _body_time >= 2.12 and _accepted(advance("recover")):
			_body_phase = ""
			_capture_day()
			save_game()
			_notice("Has despertado en el suelo. Día %s" % state.dia)
			_step_distance = 0.0
	else:
		camera.position.y = 0.22 + 1.42 * minf(1.0, _body_time / 1.5)
		hud.set_fade(1.0 - _body_time / 0.75)
		if _body_time >= 1.5:
			advance("clear_floor")
			_body_phase = ""
			save_game()
	return true

func advance(op: String, args: Dictionary = {}) -> Dictionary:
	if _rules == null:
		return {"ok": false}
	var previous := state
	var reply: Dictionary = _rules.apply(op, args)
	if reply.get("ok", false) and reply.get("state") is Dictionary:
		state = reply.state
		var rescene: bool = previous.is_empty() or op in ["reset", "load", "retry_day"]
		if rescene:
			dialogue_view = {}
			_before_dialogue_view = null
			hud.close_dialogue()
			speech.silence()
		var dialogue_changed := op.begins_with("dialogue_") and reply.get("result") is Dictionary
		if dialogue_changed:
			_show_dialogue(reply.result)
		for key in RESIDENT_STATE_KEYS:
			if previous.get(key) != state.get(key):
				rescene = true
				break
		if rescene:
			var snapshot: Dictionary = _rules.apply("world")
			if snapshot.get("ok") == true:
				_world = snapshot.result
		if rescene:
			residents.visible = true
		if rescene or dialogue_changed:
			_sync_residents()
		hud.update_state(state)
		_sync_props_state()
		if rescene or previous.get("obra07") != state.get("obra07") or \
				previous.get("novedades062") != state.get("novedades062") or \
				previous.get("capitulo063") != state.get("capitulo063") or \
				previous.get("seis") != state.get("seis"):
			_sync_renovation()
		if previous.get("latas") != state.get("latas") or previous.get("capuchinos") != state.get("capuchinos"):
			_sync_fridge()
		if rescene or previous.get("viego08") != state.get("viego08"):
			_sync_retratos()
		if previous.is_empty() or previous.get("noche") != state.get("noche"):
			_phase_visuals(state.get("noche", false))
			if state.get("noche", false):
				_notice("Ha caído la noche.")
		if state.get("visita") != previous.get("visita"):
			_repicar = 0.0
		if not _from_controller:
			_sync_subsystems()
		if ready_to_play and state.get("final") == "fin" and not hud.end_visible() \
				and not (_terror != null and _terror.bloquea()):
			_game_over()
	return reply

func _target() -> String:
	var from := camera.global_position
	var dir := -camera.global_basis.z
	var wall := _aim.wall_distance(from, dir)
	var prop := _aim.target_hit(from, dir, state)
	var best := str(prop.get("id", ""))
	var best_distance := float(prop.get("distance", INF))
	var actor: Dictionary = residents.target_hit(from, dir)
	if not actor.is_empty() and float(actor.distance) < minf(best_distance, wall):
		return "resident:" + str(actor.id) if not str(actor.id).is_empty() else ""
	if _renovation != null:
		var ren: Dictionary = _renovation.target_hit(from, dir)
		if not ren.is_empty() and float(ren.distance) < best_distance and float(ren.distance) < wall:
			best = str(ren.get("id", ""))
			best_distance = float(ren.distance)
	if _investigation != null:
		var inv: Dictionary = _investigation.prop_target(from, dir, state)
		if not inv.is_empty() and float(inv.get("distance", INF)) < best_distance and float(inv.distance) < wall:
			best = str(inv.get("id", ""))
			best_distance = float(inv.distance)
	if _anomalies != null:
		var anom: Dictionary = _anomalies.zone_hit(from, dir, 2.14)
		if not anom.is_empty() and float(anom.get("distance", INF)) < best_distance and float(anom.distance) < wall:
			best = "anomaly:" + str(anom.get("key", ""))
			best_distance = float(anom.distance)
	return best

func _caption(id: String) -> String:
	var label := _caption_raw(id)
	if _acecho != null and _acecho.is_active():
		return _acecho.aim_label(label)
	return label

func _caption_raw(id: String) -> String:
	if id.begins_with("renovation:") and _renovation != null:
		return _renovation.label_for(id)
	if id.begins_with("anomaly:") and _anomalies != null:
		var info: Dictionary = _anomalies.zone_info(id.trim_prefix("anomaly:"))
		return str(info.get("label", ""))
	if _investigation != null and (id.begins_with("investigation:") or id == "resident:pablo"):
		var investigation_label: String = _investigation.aim_label_for(id, state)
		if not investigation_label.is_empty():
			return investigation_label
	if id == "retrato":
		return "Examinar el retrato de Isolde" if _retratos_activos() else ""
	match id:
		"door": return "Mirar por la mirilla"
		"tv": return "Examinar la tele rota" if state.get("novedades062", {}).get("tele", false) and state.get("vistos", {}).get("boletin", false) else "Ver las noticias"
		"phone": return "Usar teléfono"
		"bed":
			if _danger():
				return "" if bool(state.get("revolver", false)) else "Recoger revólver debajo de la cama"
			return "Dormir"
		"fridge": return "Cerrar nevera" if _fridge.goal > 0 else "Abrir nevera"
	if id.begins_with("can_"):
		return "Beber cerveza"
	if id.begins_with("cafe_"):
		return "Beber capuchino"
	if id.begins_with("resident:"):
		return "Hablar con " + id.trim_prefix("resident:").capitalize()
	return ""

func _danger() -> bool:
	var active: Variant = state.get("persecucion", {}).get("activa")
	if active is Dictionary:
		return not (active as Dictionary).is_empty()
	return active == true

func _blocked() -> bool:
	return (int(state.get("dia", 1)) == 3 or state.get("capitulo063", {}).get("boletinAplazado", false) == true) and state.get("vistos", {}).get("boletin", false) != true

func _notice(text: String) -> void:
	hud.notice(text)
	_notice_time = 2.3

func _play_foley(id: String, origin: Variant = null) -> void:
	if DisplayServer.get_name() == "headless":
		return
	if _audio != null:
		_audio.play(id, origin)

func interact(id: String) -> void:
	if id.begins_with("renovation:"):
		_interact_renovation(id)
		return
	if id.begins_with("anomaly:"):
		if _anomalies != null and not _danger():
			_anomalies.examine(id.trim_prefix("anomaly:"))
		return
	if id == "retrato":
		if _retratos_activos() and not _danger():
			var lines_reply: Dictionary = advance("viego_inspeccion")
			var pages: Array = lines_reply.get("result", []) if lines_reply.get("ok", false) else []
			if not pages.is_empty():
				_open_pages("Salón / Retratos", pages, func() -> void:
					advance("inspeccionar_retratos_viego")
					save_game())
		return
	if id == "bed" and _danger():
		if _acecho != null:
			_acecho.recoger()
		return
	if id.begins_with("investigation:"):
		if _investigation != null:
			_investigation.interact(id)
		return
	if id == "resident:pablo" and _investigation != null and _investigation.interact(id):
		return
	match id:
		"door":
			if _danger():
				_notice("No es buen momento, estoy en peligro.")
			elif _blocked():
				_notice("Parece que hay algo importante en las noticias")
			elif state.get("visita") != null:
				_open_dialogue("door")
		"tv": _open_dialogue("bulletin")
		"phone": _open_dialogue("phone")
		"bed": _sleep()
		"fridge":
			_fridge.toggle()
			_play_foley("door", Fridge.PIVOT)
		_:
			if id.begins_with("can_") and not _danger():
				var slot: Variant = _fridge.drinkable(id.trim_prefix("can_").to_int())
				if slot != null and _accepted(advance("drink", {"id": slot})):
					_play_foley("can")
					save_game()
			elif id.begins_with("cafe_") and not _danger():
				if _fridge.angle > Fridge.DRINK_ANGLE and \
						_accepted(advance("drink_cafe", {"id": id.trim_prefix("cafe_").to_int()})):
					_play_foley("can")
					save_game()
			elif id.begins_with("resident:") and not _danger():
				var resident_id := id.trim_prefix("resident:")
				if _switch_vista != null and _switch_vista.interactuar(resident_id):
					return
				_open_dialogue("resident", resident_id)

func _update_music() -> void:
	# 0.8 track selection mirroring main.js frame(): dialogue musica08 overrides
	# the global ambient track; panic/no-track cases stay silent.
	if _audio == null:
		return
	if _terror != null and _terror.bloquea():
		return
	var track := ""
	if not _dialogue_musica.is_empty():
		track = _dialogue_musica
	elif state.get("finPersecucion") == true:
		track = ""
	elif state.get("final") == "fin":
		track = "final"
	elif _mode != "":
		track = ""
	elif hud.dialogue_open() and not (_panel_active or _pages_active or _investigation != null and _investigation.panel_open()):
		if dialogue_view.get("mode") == "casa" and dialogue_view.get("id") is String and not (dialogue_view.get("social") is Dictionary):
			var speaker_id := str(dialogue_view.id)
			track = "calvo" if speaker_id == "maxim" and bool(state.get("vino", false)) else speaker_id
	else:
		var activa: Variant = state.get("persecucion", {}).get("activa")
		var visto: bool = activa is Dictionary and bool((activa as Dictionary).get("visto", false))
		if visto:
			track = "persecucion07"
		elif state.get("noche", false) == true:
			track = "monoco" if state.get("visita") == "monoco" else "noche"
		else:
			track = "dia"
	_audio.tema(track)

func _update_stock() -> void:
	# 0.8 fridge stock readout: shown while the fridge is open and close enough.
	var text := ""
	if _mode == "" and not _blocked() and _fridge.angle >= Fridge.DRINK_ANGLE and \
			Vector2(camera.position.x - 3.13, camera.position.z - 1.885).length() <= 2.35:
		text = "CAPUCHINOS %d · CERVEZAS %d" % [_fridge.cafe_ids.size(), (state.get("latas", []) as Array).size()]
	hud.set_stock(text)

func _sleep() -> void:
	if _danger():
		return
	if _blocked():
		_notice("Antes de dormir tengo que ver el boletín de Canal 6.")
	elif not state.noche:
		_notice("Aún es de día. Pulsa N para esperar a la noche.")
	elif state.get("visita") != null:
		_notice("Hay alguien esperando en la puerta.")
	elif not state.get("atendida", false):
		_notice("Voy a esperar un momento.")
	elif float(state.energia) > 30.0:
		_notice("Todavía no tengo sueño.")
	elif _accepted(advance("sleep")):
		camera.reset()
		_step_distance = 0.0
		_repicar = 0.0
		_notice("Día %s" % state.dia)
		_capture_day()
		save_game()
		if state.get("escena", false) == true:
			_start_vigilia()
		else:
			_mode = "wake"
			_mode_time = 0.0
			hud.set_fade(1.0)

func _accepted(reply: Dictionary) -> bool:
	return reply.get("ok", false) and reply.get("result", false) != false

func _open_dialogue(channel: String, id: String = "") -> void:
	var args := {"channel": channel}
	if not id.is_empty():
		args.id = id
	advance("dialogue_open", args)

func _show_dialogue(view: Dictionary) -> void:
	var was_open: bool = dialogue_view.get("open") == true
	var changed_line: bool = dialogue_view.get("speaker") != view.get("speaker") or dialogue_view.get("text") != view.get("text")
	if view.get("gallery") == true:
		advance("dialogue_close")
		if _investigation != null:
			_investigation.open_gallery()
		return
	dialogue_view = view
	hud.show_story_panel(view)
	var musica: Variant = view.get("musica")
	_dialogue_musica = str(musica) if musica is String and view.get("open") == true else ""
	var social: Variant = view.get("social")
	if _social != null:
		if social is Dictionary and view.get("open") == true:
			if not _social.is_active():
				_social.iniciar({
					"k": str(social.get("k", "")),
					"participantes": social.get("participantes", []),
					"lugar": social.get("lugar"),
					"encuadre": social.get("encuadre"),
					"musica": social.get("musica"),
				})
			var soc_speaker: Variant = social.get("speaker")
			_social.hablar(str(soc_speaker) if soc_speaker is String else "", social.get("expresion"))
		elif _social.is_active():
			_social.cerrar()
	if view.get("open") == true and view.get("mode") == "casa" and view.get("id") is String:
		_house_speaker = str(view.id)
	if view.get("open") == true and view.get("mode") == "porche" and view.get("portrait") is Dictionary \
			and _investigation != null and _rules != null:
		if _investigation.has_camera(state):
			_investigation.set_portrait_texture(hud.current_portrait_texture())
			var image_data: String = _investigation.photo_data_url(true)
			_rules.apply("dialogue_portrait_photo", {"id": str(view.portrait.get("id", "")), "imagen": image_data})
	if changed_line and DisplayServer.get_name() != "headless":
		if view.get("speaker") is String and view.get("text") is String:
			speech.request(view.speaker, view.text, str(view.get("vozId")) if view.get("vozId") is String else "")
		else:
			speech.silence()
	if view.get("open") == true and not was_open and view.get("mode") == "casa" and view.get("id") is String:
		var actor := residents.get_node_or_null(NodePath(view.id)) as Node3D
		if actor != null and actor.visible:
			_before_dialogue_view = camera.rotation
			var face: Vector3 = actor.get_meta("head", actor.position)
			if not camera.position.is_equal_approx(face):
				camera.look_at(face)
	elif view.get("open") != true and _before_dialogue_view != null:
		camera.rotation = _before_dialogue_view
		_before_dialogue_view = null
	if view.get("save") == true:
		save_game()
	_update_music()

func _load_voice_settings() -> void:
	var settings := ConfigFile.new()
	settings.load(save_path + ".audio.cfg")
	var level := clampf(float(settings.get_value("voices", "level", 100.0)), 0.0, 100.0)
	var muted: bool = settings.get_value("voices", "muted", false) == true
	hud.set_voice_settings(level, muted)
	speech.set_level(level, muted)
	if _audio != null:
		_audio.set_voice_level(level, muted)

func _store_voice_settings(level: float, muted: bool) -> void:
	speech.set_level(level, muted)
	if _audio != null:
		_audio.set_voice_level(level, muted)
	var settings := ConfigFile.new()
	settings.set_value("voices", "level", level)
	settings.set_value("voices", "muted", muted)
	if settings.save(save_path + ".audio.cfg") != OK:
		push_warning("Could not save Godot voice settings")

func _nearby_dialogue(delta: float) -> bool:
	var social: Variant = state.get("social")
	if state.get("noche") == true or _danger() or not social is Dictionary or social.get("escuchada") == true:
		_social_time = 0.0
		return false
	if social.get("k") == "18.1":
		advance("dialogue_listen")
		return hud.dialogue_open()
	var close := false
	for id: String in social.get("participantes", []):
		if state.get("estados", {}).get(id) not in ["alojado", "herido"]:
			_social_time = 0.0
			return false
		var actor := residents.get_node_or_null(NodePath(id)) as Node3D
		if actor != null and actor.visible and Vector2(camera.position.x - actor.position.x, camera.position.z - actor.position.z).length() < 1.9:
			close = true
	_social_time = _social_time + delta if close else 0.0
	if _social_time >= 5.0:
		_social_time = 0.0
		advance("dialogue_listen")
		return hud.dialogue_open()
	return false

func _read_dictionary(path: String) -> Variant:
	if not FileAccess.file_exists(path):
		return null
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	return parsed if parsed is Dictionary else null

func save_game() -> void:
	if not state.is_empty():
		_write_state(save_path)

func _capture_day() -> void:
	if not state.is_empty() and state.get("final") == null:
		_write_state(save_path + ".dawn")

func _write_state(path: String) -> void:
	var temporary := path + ".tmp"
	var stream := FileAccess.open(temporary, FileAccess.WRITE)
	if stream == null:
		push_warning("Could not write Godot save")
		return
	stream.store_string(JSON.stringify(state))
	stream.close()
	if DirAccess.rename_absolute(temporary, path) != OK:
		push_warning("Could not replace Godot save")
