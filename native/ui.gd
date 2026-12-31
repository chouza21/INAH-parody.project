extends CanvasLayer
## Native presentation for original DOM snapshots; gameplay stays in the worker.

signal request(event: Dictionary)
signal settings_command(action: String, preferences: Dictionary)

const IVORY := Color("fffff0")
const PAPER := Color("f5e9cf")
const GOLD := Color("dcbb84")
const MENU_COPY := "Vine al bosque para vivir solo. Hasta hace poco, funcionaba."
const CONTROLS_COPY := "W A S D　 Caminar　　 Ratón　 Mirar\nE　 Interactuar　　 Mayús　 Paso rápido\nI　 Inventario\nN　 Esperar a la noche　　 Esc　 Pausa\n↑ ↓　 Elegir　　 Enter　 Continuar / confirmar\nPara salir, elige Irse y pulsa Enter"
const END_TITLE := "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA"
const END_DETAIL := "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti."
const REVOLVER := preload("res://native/ui_assets/revolver.svg")
const Dialogue := preload("res://native/ui_dialogue.gd")
const SettingsPanel := preload("res://native/settings_panel.gd")

var _root: Control
var _menu: Control
var _menu_scroll: ScrollContainer
var _menu_content: VBoxContainer
var _menu_title: Label
var _version: Label
var _start: Button
var _reset: Button
var _reset_confirm: ConfirmationDialog
var _serif: SystemFont
var _italic: SystemFont
var _mono: SystemFont
var _mono_tracked: FontVariation
var _title_font: FontVariation
var _hud: Control
var _hud_labels: Dictionary = {}
var _vitals: VBoxContainer
var _stock: PanelContainer
var _energy: ProgressBar
var _black: ColorRect
var _revolver: VBoxContainer
var _weapon_icon: TextureRect
var _reload: ProgressBar
var _end: Control
var _end_scroll: ScrollContainer
var _end_content: VBoxContainer
var _last_night: Label
var _end_title: Label
var _end_detail: Label
var _retry_day: Button
var _again: Button
var _audio_rows: Dictionary = {}
var _audio_pending: Dictionary = {}
var _dialogue: Control
var _dizzy: ColorRect
var _settings_panel: Control
var _open_settings: Button
var _fps_counter: Label
var _fps_elapsed := 0.0


func _ready() -> void:
	layer = 5
	_serif = _system_font(["Georgia", "Noto Serif", "DejaVu Serif", "Liberation Serif"])
	_italic = _system_font(_serif.font_names, true)
	_mono = _system_font(["monospace", "Noto Sans Mono", "DejaVu Sans Mono"])
	_mono_tracked = _tracked_font(_mono, 3)
	_title_font = _tracked_font(_serif, 0)
	_root = _full(Control.new(), self, "NativeUI")
	_build_scene_filters()
	_build_hud()
	_dialogue = _full(Dialogue.new(), _root, "talk")
	_dialogue.z_index = 2
	_black = _full(ColorRect.new(), _root, "black") as ColorRect
	_black.color = Color.TRANSPARENT
	_black.z_index = 3
	_build_menu()
	_build_settings()
	_build_end()
	_root.resized.connect(_layout)
	_menu_content.minimum_size_changed.connect(_layout.call_deferred)
	_end_content.minimum_size_changed.connect(_layout_end.call_deferred)
	_vitals.minimum_size_changed.connect(_layout_hud.call_deferred)
	_stock.minimum_size_changed.connect(_layout_hud.call_deferred)
	_revolver.minimum_size_changed.connect(_layout_hud.call_deferred)
	_layout()


func apply_ui(ui: Dictionary) -> void:
	var nodes: Dictionary = ui.get("nodes", {})
	_dizzy.visible = bool(ui.get("effects", {}).get("dizzy", false))
	_sync_hud(nodes)
	_dialogue.apply_nodes(nodes)
	_black.color = Color(0, 0, 0, clampf(float(nodes.get("black", {}).get("style", {}).get("opacity", 0)), 0, 1))
	_menu.visible = _shown(nodes, "menu", true)
	if not _menu.visible and _settings_panel.visible:
		_settings_panel.close()
	_version.text = _text(nodes, "version", "0.7.0-alpha.1　 /　 Previa de sprites").to_upper()
	_sync_button(_start, nodes, "start", "Despertar", true)
	_sync_button(_reset, nodes, "reset", "Nueva partida", false)
	_sync_audio(ui.get("audioSettings", {}))
	if _reset_confirm.visible and (not _menu.visible or not _reset.visible):
		_reset_confirm.hide()
	_end.visible = _shown(nodes, "end")
	_last_night.text = _text(nodes, "lastnight").to_upper()
	_end_title.text = _text(nodes, "endTitle", END_TITLE)
	_end_detail.text = _text(nodes, "endDetail", END_DETAIL)
	_sync_button(_retry_day, nodes, "retryDay", "Reintentar el día", true)
	_sync_button(_again, nodes, "again", "Empezar de nuevo", true)


## The parent forwards PageDown (+1) and PageUp (-1) for native line paging.
func scroll_dialogue(direction: int) -> void:
	if not _menu.visible and not _end.visible:
		_dialogue.page_line(direction)


func apply_preferences(state: Dictionary) -> void:
	_settings_panel.apply_state(state)
	_fps_counter.visible = bool(state.values.show_fps)
	_fps_counter.text = "%d FPS" % Engine.get_frames_per_second()
	set_process(_fps_counter.visible)


func _process(delta: float) -> void:
	_fps_elapsed += delta
	if _fps_elapsed >= 0.25:
		_fps_elapsed = 0.0
		_fps_counter.text = "%d FPS" % Engine.get_frames_per_second()


func _build_settings() -> void:
	_settings_panel = _full(SettingsPanel.new(), _root, "SettingsPanel")
	_settings_panel.z_index = 8
	_settings_panel.command.connect(func(action: String, values: Dictionary) -> void: settings_command.emit(action, values))
	_settings_panel.dismissed.connect(func() -> void:
		_menu_scroll.show()
		if _open_settings.is_visible_in_tree():
			_open_settings.grab_focus())
	_build_audio_row(_settings_panel.audio_container, "voz", "Voces", 100)
	_build_audio_row(_settings_panel.audio_container, "musica", "Música", 24)
	_fps_counter = _label(_root, "FpsCounter", "", _mono, 14)
	_fps_counter.add_theme_color_override("font_shadow_color", Color.BLACK)
	_fps_counter.add_theme_constant_override("shadow_outline_size", 4)
	_fps_counter.set_anchors_and_offsets_preset(Control.PRESET_TOP_RIGHT)
	_fps_counter.offset_left = -103
	_fps_counter.offset_right = -12
	_fps_counter.offset_top = 9
	_fps_counter.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_fps_counter.z_index = 6
	_fps_counter.hide()
	set_process(false)


func _build_scene_filters() -> void:
	_dizzy = _full(ColorRect.new(), _root, "Dizziness") as ColorRect
	_dizzy.z_index = -2
	_dizzy.hide()
	var shader := Shader.new()
	shader.code = """
		shader_type canvas_item;
		render_mode unshaded;
		uniform sampler2D game_screen : hint_screen_texture, repeat_disable, filter_linear;
		void fragment() {
			vec2 uv = SCREEN_UV;
			vec2 d = SCREEN_PIXEL_SIZE * 1.25;
			vec3 blur = vec3(0.0);
			for (int x = -1; x <= 1; x++) {
				for (int y = -1; y <= 1; y++) {
					float weight = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0) / 16.0;
					blur += weight * texture(game_screen, uv + vec2(float(x),float(y)) * d).rgb;
				}
			}
			float gray = dot(blur, vec3(0.213,0.715,0.072));
			COLOR = vec4(clamp((mix(vec3(gray), blur, 0.68) - 0.5) * 1.08 + 0.5, 0.0, 1.0), 1.0);
		}
	"""
	var effect := ShaderMaterial.new()
	effect.shader = shader
	_dizzy.material = effect
	var shade := _shader_rect(_root, """
		float r = length((UV - 0.5) * 1.41421356);
		vec4 mid = vec4(.07451,.04706,.04314,.21961);
		vec4 edge = vec4(.03529,.02353,.01961,.56863);
		COLOR = r < .76 ? vec4(mid.rgb, mid.a * clamp((r - .36) / .40, 0.0, 1.0))
		    : mix(mid, edge, clamp((r - .76) / .24, 0.0, 1.0));
	""")
	shade.name = "SceneShade"
	shade.z_index = -1


func _build_menu() -> void:
	_menu = _full(Control.new(), _root, "menu")
	_menu.z_index = 4
	_shader_rect(_menu, """
		vec4 left = vec4(.0353,.0431,.0431,.961);
		vec4 middle = vec4(.0431,.0471,.051,.788);
		vec4 right = vec4(.051,.0392,.0235,.149);
		COLOR = mix(mix(left, middle, min(UV.x / .32, 1.0)), right, clamp((UV.x - .32) / .48, 0.0, 1.0));
	""")
	_menu_scroll = ScrollContainer.new()
	_menu_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_menu_scroll.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_AUTO
	_full(_menu_scroll, _menu, "MenuScroll")
	_menu_content = VBoxContainer.new()
	_menu_content.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_menu_content.add_theme_constant_override("separation", 0)
	_menu_scroll.add_child(_menu_content)
	_version = _label(_menu_content, "version", "0.7.0-ALPHA.1　 /　 PREVIA DE SPRITES", _mono_tracked, 12, GOLD)
	_version.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_menu_title = _label(_menu_content, "Title", "La casa", _title_font, 80)
	var premise := _label(_menu_content, "Premise", MENU_COPY, _serif, 15, Color("d4cbba"))
	premise.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	premise.add_theme_constant_override("line_spacing", 8)
	_gap(_menu_content, 17)
	_start = _button(_menu_content, "start", "Despertar")
	_start.pressed.connect(_button_request.bind("start"))
	_gap(_menu_content, 8)
	_open_settings = _button(_menu_content, "OpenSettings", "Ajustes")
	_open_settings.focus_mode = Control.FOCUS_ALL
	_open_settings.pressed.connect(func() -> void:
		_menu_scroll.hide()
		_settings_panel.open())
	_gap(_menu_content, 15)
	var controls := _label(_menu_content, "Controls", CONTROLS_COPY, _serif, 15, Color("d4cbba"))
	controls.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	controls.add_theme_constant_override("line_spacing", 9)
	_gap(_menu_content, 14)
	_reset = _button(_menu_content, "reset", "Nueva partida", true)
	_reset.hide()
	_reset.pressed.connect(func() -> void: _reset_confirm.popup_centered())
	_reset_confirm = ConfirmationDialog.new()
	_reset_confirm.name = "resetConfirm"
	_reset_confirm.title = "La casa"
	_reset_confirm.dialog_text = "¿Borrar la partida y volver al primer día?"
	_reset_confirm.ok_button_text = "Aceptar"
	_reset_confirm.cancel_button_text = "Cancelar"
	_reset_confirm.confirmed.connect(_button_request.bind("reset"))
	_root.add_child(_reset_confirm)


func _build_audio_row(parent: Control, id: String, title: String, initial: int) -> void:
	var flow := HFlowContainer.new()
	flow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	flow.add_theme_constant_override("h_separation", 12)
	flow.add_theme_constant_override("v_separation", 4)
	parent.add_child(flow)
	var level := HBoxContainer.new()
	level.mouse_filter = Control.MOUSE_FILTER_IGNORE
	flow.add_child(level)
	_label(level, id + "Label", title, _serif, 15)
	var slider := HSlider.new()
	slider.name = id + "Volume"
	slider.focus_mode = Control.FOCUS_NONE
	slider.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	slider.custom_minimum_size = Vector2(129, 18)
	slider.max_value = 100
	slider.value = initial
	var track := _box(Color("423a32"))
	track.content_margin_top = 2
	track.content_margin_bottom = 2
	track.set_corner_radius_all(2)
	var filled := track.duplicate() as StyleBoxFlat
	filled.bg_color = GOLD
	slider.add_theme_stylebox_override("slider", track)
	slider.add_theme_stylebox_override("grabber_area", filled)
	slider.add_theme_stylebox_override("grabber_area_highlight", filled)
	var knob := _ui_icon('<circle cx="7" cy="7" r="6.5" fill="#dcbb84"/>')
	slider.add_theme_icon_override("grabber", knob)
	slider.add_theme_icon_override("grabber_highlight", knob)
	level.add_child(slider)
	var mute := CheckBox.new()
	mute.name = id + "Mute"
	mute.text = "Silenciar " + title.to_lower()
	mute.focus_mode = Control.FOCUS_NONE
	mute.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	mute.add_theme_font_override("font", _serif)
	mute.add_theme_font_size_override("font_size", 15)
	for state in ["font_color", "font_pressed_color", "font_hover_color", "font_hover_pressed_color"]:
		mute.add_theme_color_override(state, PAPER)
	mute.add_theme_constant_override("h_separation", 5)
	for state in ["normal", "hover", "pressed", "hover_pressed"]:
		mute.add_theme_stylebox_override(state, StyleBoxEmpty.new())
	mute.add_theme_icon_override("unchecked", _ui_icon('<rect x="1" y="1" width="12" height="12" rx="2" fill="#242220" stroke="#958a78"/>'))
	mute.add_theme_icon_override("checked", _ui_icon('<rect x="1" y="1" width="12" height="12" rx="2" fill="#dcbb84"/><path d="M3.3 7l2.4 2.4L10.8 4.5" fill="none" stroke="#222019" stroke-width="1.6"/>'))
	flow.add_child(mute)
	_audio_rows[id] = {"slider": slider, "mute": mute}
	slider.value_changed.connect(func(_value: float) -> void: _audio_request(id))
	mute.toggled.connect(func(_muted: bool) -> void: _audio_request(id))


func _audio_request(id: String) -> void:
	var row: Dictionary = _audio_rows[id]
	var volume := roundi(row.slider.value)
	var muted: bool = row.mute.button_pressed
	_audio_pending[id] = Vector2i(volume, int(muted))
	request.emit({"kind": "audio", "channel": id, "volume": volume, "muted": muted})


func _sync_audio(settings: Dictionary) -> void:
	for id in _audio_rows:
		if not settings.has(id):
			continue
		var setting: Dictionary = settings[id]
		var values := Vector2i(clampi(int(setting.get("volumen", 100 if id == "voz" else 24)), 0, 100), int(bool(setting.get("silencio", false))))
		if _audio_pending.has(id):
			# An older worker reply can arrive while a control is still moving.
			if _audio_pending[id] != values:
				continue
			_audio_pending.erase(id)
		_audio_rows[id].slider.set_value_no_signal(values.x)
		_audio_rows[id].mute.set_pressed_no_signal(bool(values.y))


func _ui_icon(svg_shape: String) -> ImageTexture:
	var image := Image.new()
	image.load_svg_from_string('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14">' + svg_shape + '</svg>')
	return ImageTexture.create_from_image(image)


func _build_hud() -> void:
	_shader_rect(_root, """
		float d = length((UV - .5) * 1.414214);
		vec4 edge = mix(vec4(.0745,.0471,.0431,.2196), vec4(.0353,.0235,.0196,.5686), clamp((d - .76) / .24, 0.0, 1.0));
		COLOR = vec4(edge.rgb, edge.a * clamp((d - .36) / .40, 0.0, 1.0));
	""").name = "shade"
	_hud = _full(Control.new(), _root, "hud")
	_hud.z_index = 1
	_hud.hide()
	var dot := Panel.new()
	dot.name = "dot"
	dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var dot_style := _box(IVORY)
	dot_style.set_corner_radius_all(2)
	dot_style.shadow_color = Color.BLACK
	dot_style.shadow_size = 3
	dot.add_theme_stylebox_override("panel", dot_style)
	_hud.add_child(dot)
	dot.set_anchors_preset(Control.PRESET_CENTER)
	dot.offset_left = -2
	dot.offset_right = 2
	dot.offset_top = -2
	dot.offset_bottom = 2
	for id in ["caption", "notice"]:
		var message := _hud_label(_hud, id, _serif if id == "caption" else _italic, 18)
		message.anchor_left = 0.04
		message.anchor_right = 0.96
		message.anchor_top = 0.56 if id == "caption" else 0.73
		message.anchor_bottom = message.anchor_top
		message.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		message.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	var task := _hud_label(_hud, "encargo062", _mono, 12, Color("f0d7a2"))
	task.anchor_left = 0.04
	task.anchor_top = 0.05
	task.anchor_right = 0.96
	task.anchor_bottom = 0.05
	task.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_vitals = VBoxContainer.new()
	_vitals.name = "Vitals"
	_vitals.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_vitals.add_theme_constant_override("separation", 0)
	_hud.add_child(_vitals)
	var vitals_font := _tracked_font(_mono, 2)
	var wallet := HBoxContainer.new()
	wallet.mouse_filter = Control.MOUSE_FILTER_IGNORE
	wallet.add_theme_constant_override("separation", 0)
	_vitals.add_child(wallet)
	_hud_label(wallet, "saldo", vitals_font, 11, Color("e4bf87"))
	_label(wallet, "InventoryHint", " · I INVENTARIO", vitals_font, 11)
	_gap(_vitals, 12)
	_hud_label(_vitals, "day", vitals_font, 11)
	var chapter := _hud_label(_vitals, "chapter063", vitals_font, 11, Color("e4bf87"))
	var chapter_margin := StyleBoxEmpty.new()
	chapter_margin.content_margin_top = 6
	chapter_margin.content_margin_bottom = 6
	chapter.add_theme_stylebox_override("normal", chapter_margin)
	_gap(_vitals, 8)
	_energy = _bar(_vitals, "energy", 100, 3, Color("dfbf84"))
	_energy.custom_minimum_size.x = 144
	_energy.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	_stock = PanelContainer.new()
	_stock.name = "StockPanel"
	_stock.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_stock.add_theme_stylebox_override("panel", _box(Color("151713ce"), 10))
	_hud.add_child(_stock)
	var stock := _hud_label(_stock, "stock", vitals_font, 13)
	stock.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_revolver = VBoxContainer.new()
	_revolver.name = "revolver061"
	_revolver.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_revolver.add_theme_constant_override("separation", 6)
	_hud.add_child(_revolver)
	_weapon_icon = TextureRect.new()
	_weapon_icon.name = "RevolverIcon"
	_weapon_icon.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_weapon_icon.texture = REVOLVER
	_weapon_icon.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_weapon_icon.stretch_mode = TextureRect.STRETCH_SCALE
	_weapon_icon.size_flags_horizontal = Control.SIZE_SHRINK_END
	_weapon_icon.rotation_degrees = 12
	_weapon_icon.modulate.a = 0.9
	_revolver.add_child(_weapon_icon)
	var weapon := _hud_label(_revolver, "RevolverText", _system_font(_mono.font_names, false, 700), 12, Color("f4d5ac"))
	weapon.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	weapon.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_reload = _bar(_revolver, "ReloadProgress", 1, 7, Color("e0b66f"))


func _sync_hud(nodes: Dictionary) -> void:
	_hud.visible = _shown(nodes, "hud")
	for id in _hud_labels:
		var label: Label = _hud_labels[id]
		if id == "RevolverText":
			label.text = _text(nodes, "revolver061")
		elif id == "day":
			label.text = _text(nodes, "day") + " · ENERGÍA"
		else:
			label.text = _text(nodes, id)
		label.visible = _shown(nodes, id, true) and not label.text.is_empty()
	_stock.visible = _shown(nodes, "stock")
	_hud.get_node("dot").visible = _shown(nodes, "dot", true)
	var caption: Label = _hud_labels.caption
	var caption_top := float(str(nodes.get("caption", {}).get("style", {}).get("top", "56%")).trim_suffix("%")) / 100.0
	caption.anchor_top = caption_top
	caption.anchor_bottom = caption_top
	var energy: Dictionary = nodes.get("energy", {})
	_energy.set_value_no_signal(float(str(energy.get("style", {}).get("width", "0%")).trim_suffix("%")))
	var revolver: Dictionary = nodes.get("revolver061", {})
	_revolver.visible = _shown(nodes, "revolver061")
	_reload.visible = not bool(revolver.get("progressHidden", true))
	_reload.set_value_no_signal(float(revolver.get("progress", 0)))


func _build_end() -> void:
	_end = _full(Control.new(), _root, "end")
	_end.z_index = 5
	_end.hide()
	_shader_rect(_end, """
		float d = length((UV - vec2(.5,1.2)) / vec2(.7071,1.6971));
		vec3 near_color = vec3(.1961,.1176,.098);
		vec3 mid_color = vec3(.0353,.0353,.0314);
		vec3 far_color = vec3(.0118,.0118,.0078);
		COLOR = vec4(mix(mix(near_color, mid_color, min(d / .58, 1.0)), far_color, clamp((d - .58) / .42, 0.0, 1.0)), 1.0);
	""")
	_end_scroll = ScrollContainer.new()
	_end_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_full(_end_scroll, _end, "EndScroll")
	_end_content = VBoxContainer.new()
	_end_content.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_end_content.add_theme_constant_override("separation", 0)
	_end_scroll.add_child(_end_content)
	_last_night = _label(_end_content, "lastnight", "", _tracked_font(_mono, 4), 12, Color("c48a70"))
	_last_night.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_gap(_end_content, 17)
	_end_title = _label(_end_content, "endTitle", END_TITLE, _tracked_font(_serif, 1), 38, Color("dbc7ab"))
	_end_title.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_end_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_gap(_end_content, 24)
	_end_detail = _label(_end_content, "endDetail", END_DETAIL, _italic, 15, Color("bea997"))
	_end_detail.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_end_detail.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_end_detail.add_theme_constant_override("line_spacing", 5)
	_end_detail.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_gap(_end_content, 40)
	_retry_day = _button(_end_content, "retryDay", "Reintentar el día")
	_retry_day.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_retry_day.pressed.connect(_button_request.bind("retryDay"))
	_gap(_end_content, 10)
	_again = _button(_end_content, "again", "Empezar de nuevo")
	_again.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_again.pressed.connect(_button_request.bind("again"))


func _layout() -> void:
	var viewport := _root.size
	var menu_font_size := roundi(clampf(viewport.x * 0.08, 48, 130))
	_title_font.spacing_glyph = roundi(-0.05 * menu_font_size)
	_menu_title.add_theme_font_size_override("font_size", menu_font_size)
	var title_style := StyleBoxEmpty.new()
	title_style.content_margin_top = 12
	title_style.content_margin_bottom = viewport.y * 0.05
	_menu_title.add_theme_stylebox_override("normal", title_style)
	var dx := viewport.x * 0.08
	var dy := viewport.y * 0.08
	_menu_scroll.offset_left = dx
	_menu_scroll.offset_right = -dx
	_menu_scroll.offset_top = maxf(dy, (viewport.y - _menu_content.get_combined_minimum_size().y) / 2.0)
	_menu_scroll.offset_bottom = -dy
	_layout_hud()
	_layout_end()


func _layout_hud() -> void:
	var viewport := _root.size
	var bottom := viewport.y * 0.95
	var right := viewport.x * 0.96
	_vitals.reset_size()
	_vitals.position = Vector2(viewport.x * 0.04, bottom - _vitals.size.y)
	_stock.reset_size()
	_stock.position = Vector2(right - _stock.size.x, bottom - _stock.size.y)
	var weapon_width := minf(230, viewport.x * 0.42)
	var icon_width := weapon_width * 0.84
	_weapon_icon.custom_minimum_size = Vector2(icon_width, icon_width * 90.0 / 210.0)
	_weapon_icon.pivot_offset = _weapon_icon.custom_minimum_size / 2
	_revolver.size = Vector2(weapon_width, 0)
	_revolver.position = Vector2(right - weapon_width, bottom - _revolver.size.y)


func _layout_end() -> void:
	var viewport := _root.size
	var size_px := roundi(clampf(viewport.x * 0.03, 22, 48))
	_end_title.add_theme_font_size_override("font_size", size_px)
	_end_title.add_theme_constant_override("line_spacing", roundi(size_px * 0.12))
	_end_detail.custom_minimum_size.x = minf(510, viewport.x * 0.84 - 10)
	var width := minf(viewport.x * 0.84, size_px * 24)
	_end_scroll.offset_left = (viewport.x - width) / 2
	_end_scroll.offset_right = -(viewport.x - width) / 2
	var padding := minf(viewport.x * 0.08, viewport.y * 0.20)
	_end_scroll.offset_top = maxf(padding, (viewport.y - _end_content.get_combined_minimum_size().y) / 2)
	_end_scroll.offset_bottom = -padding


func _button_request(id: String) -> void:
	request.emit({"kind": "button", "id": id})


func _label(parent: Node, id: String, text: String, font: Font, font_size: int, color: Color = PAPER) -> Label:
	var node := Label.new()
	node.name = id
	node.text = text
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	node.add_theme_font_override("font", font)
	node.add_theme_font_size_override("font_size", font_size)
	node.add_theme_color_override("font_color", color)
	parent.add_child(node)
	return node


func _hud_label(parent: Node, id: String, font: Font, font_size: int, color: Color = PAPER) -> Label:
	var label := _label(parent, id, "", font, font_size, color)
	label.add_theme_color_override("font_shadow_color", Color.BLACK)
	label.add_theme_constant_override("shadow_offset_y", 2)
	label.add_theme_constant_override("shadow_outline_size", 4)
	_hud_labels[id] = label
	return label


func _box(color: Color, padding: float = 0) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = color
	style.set_content_margin_all(padding)
	return style


func _bar(parent: Node, id: String, end_value: float, height: float, fill: Color) -> ProgressBar:
	var bar := ProgressBar.new()
	bar.name = id
	bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	bar.show_percentage = false
	bar.max_value = end_value
	bar.step = 0
	bar.custom_minimum_size.y = height
	bar.add_theme_stylebox_override("background", _box(Color("ffffff30")))
	bar.add_theme_stylebox_override("fill", _box(fill))
	parent.add_child(bar)
	return bar


func _button(parent: Node, id: String, text: String, reset_style: bool = false) -> Button:
	var node := Button.new()
	node.name = id
	node.text = text.to_upper()
	node.focus_mode = Control.FOCUS_NONE
	node.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	node.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	node.add_theme_font_override("font", _mono_tracked)
	node.add_theme_font_size_override("font_size", 10 if reset_style else 12)
	node.add_theme_color_override("font_color", Color("ccad81") if reset_style else IVORY)
	node.add_theme_color_override("font_hover_color", Color.WHITE if reset_style else Color("221e17"))
	node.add_theme_color_override("font_pressed_color", Color.WHITE if reset_style else Color("221e17"))
	node.add_theme_color_override("font_disabled_color", Color("bcb09d"))
	for state in ["normal", "hover", "pressed", "disabled"]:
		var style := StyleBoxFlat.new()
		style.bg_color = Color("130f0a66") if state in ["normal", "disabled"] else Color("dabb8b")
		style.border_color = Color("d5ab7299")
		style.set_border_width_all(1)
		if reset_style:
			style.draw_center = false
			style.set_border_width_all(0)
		style.content_margin_left = 0 if reset_style else 27
		style.content_margin_right = 0 if reset_style else 27
		style.content_margin_top = 18 if reset_style else 16
		style.content_margin_bottom = 18 if reset_style else 16
		node.add_theme_stylebox_override(state, style)
	parent.add_child(node)
	return node


func _sync_button(button: Button, nodes: Dictionary, id: String, fallback: String, visible_default: bool) -> void:
	var node: Dictionary = nodes.get(id, {})
	button.text = str(node.get("text", fallback)).to_upper()
	button.disabled = bool(node.get("disabled", false))
	button.visible = _shown(nodes, id, visible_default)


func _full(node: Control, parent: Node, id: String) -> Control:
	node.name = id
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(node)
	node.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	return node


func _gap(parent: Node, height: float) -> Control:
	var node := Control.new()
	node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	node.custom_minimum_size.y = height
	parent.add_child(node)
	return node


func _system_font(families: PackedStringArray, italic: bool = false, weight: int = 400) -> SystemFont:
	var font := SystemFont.new()
	font.font_names = families
	font.font_italic = italic
	font.font_weight = weight
	return font


func _tracked_font(font: Font, tracking: int) -> FontVariation:
	var variation := FontVariation.new()
	variation.base_font = font
	variation.spacing_glyph = tracking
	return variation


func _shader_rect(parent: Node, fragment: String) -> ColorRect:
	var node := _full(ColorRect.new(), parent, "Backdrop") as ColorRect
	var shader := Shader.new()
	shader.code = "shader_type canvas_item; render_mode unshaded; void fragment() {\n" + fragment + "\n}"
	var material := ShaderMaterial.new()
	material.shader = shader
	node.material = material
	return node


func _text(nodes: Dictionary, id: String, fallback: String = "") -> String:
	return str(nodes.get(id, {}).get("text", fallback))


func _shown(nodes: Dictionary, id: String, visible_default: bool = false) -> bool:
	return not bool(nodes.get(id, {}).get("hidden", not visible_default))
