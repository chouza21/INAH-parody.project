extends Control

signal started
signal reset_requested
signal selected(id: String)
signal retry_requested
signal restart_requested
signal voices_changed(level: float, muted: bool)

const PAPER := Color("e4d7bf")
const BRASS := Color("e4bf87")
const MUTED := Color("b8aa96")
const RULE := Color("795a43")

var _menu: Control
var _vitals: Control
var _overlay: Control
var _fade: ColorRect
var _end: Control
var _end_day: Label
var _end_title: Label
var _end_detail: Label
var _retry: Button
var _start: Button
var _reset: Button
var _voice_slider: HSlider
var _voice_mute: CheckButton
var _version: Label
var _day: Label
var _energy: ProgressBar
var _prompt: Label
var _notice: Label
var _channel: Label
var _speaker: Label
var _line: Label
var _choices_box: VBoxContainer
var _choices_scroll: ScrollContainer
var _continue: Label
var _choices: Array = []
var _pages: Array = []
var _page := 0
var _choice := 0
var _choosing := false
var _center: CenterContainer
var _lens_frame: Panel
var _lens: TextureRect
var _portrait_cache: Dictionary = {}
var _image_frame: PanelContainer
var _panel_image: TextureRect

const LENS_SHADER := """
shader_type canvas_item;
void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	float d = length(p);
	if (d > 1.0) { discard; }
	vec4 c = texture(TEXTURE, UV);
	float vig = smoothstep(1.0, 0.68, d);
	COLOR = vec4(c.rgb * mix(0.30, 1.0, vig), c.a);
}
"""

func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var colors := Theme.new()
	colors.set_color("font_color", "Label", PAPER)
	colors.set_color("font_color", "Button", PAPER)
	colors.set_color("font_hover_color", "Button", Color.WHITE)
	colors.set_stylebox("normal", "Button", _style(Color("2c211beb"), RULE, 5, 10))
	colors.set_stylebox("hover", "Button", _style(Color("533929"), BRASS, 5, 10))
	colors.set_stylebox("pressed", "Button", _style(Color("745035"), BRASS, 5, 10))
	colors.set_stylebox("focus", "Button", _style(Color.TRANSPARENT, BRASS, 5))
	theme = colors
	_fade = _screen(Color.TRANSPARENT)
	_make_menu()
	_make_vitals()
	_make_dialogue()
	_make_terror()
	_make_revolver()
	_make_stock()
	_make_end()
	set_menu(true, false, false)

func _style(bg: Color, edge: Color, radius: int, margin: int = 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = edge
	s.set_border_width_all(1)
	s.set_corner_radius_all(radius)
	s.set_content_margin_all(margin)
	return s

func _screen(color: Color) -> ColorRect:
	var c := ColorRect.new()
	c.color = color
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(c)
	c.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	return c

func _label(text: String, size: int, color: Color = PAPER) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l

func _make_menu() -> void:
	_menu = _screen(Color("0f0b09ec"))
	_menu.z_index = 5
	var center := CenterContainer.new()
	center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_menu.add_child(center)
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var body := VBoxContainer.new()
	body.add_theme_constant_override("separation", 19)
	center.add_child(body)
	_version = _label("0.8   /   Convivencia, amistades y absoluto caos", 18, BRASS)
	_version.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	body.add_child(_version)
	var title := _label("La casa", 86)
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	body.add_child(title)
	var desc := _label("Vine al bosque para vivir solo. Hasta hace poco, funcionaba.", 19, MUTED)
	desc.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	body.add_child(desc)
	_error = _label("", 16, Color("f0a487"))
	_error.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_error.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_error.custom_minimum_size = Vector2(680, 0)
	_error.visible = false
	body.add_child(_error)
	_start = Button.new()
	_start.text = "Despertar"
	_start.custom_minimum_size = Vector2(192, 46)
	_start.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_start.pressed.connect(func() -> void: started.emit())
	body.add_child(_start)
	var keys := _label("W A S D   Caminar       Ratón   Mirar\nE   Interactuar       Mayús   Paso rápido       I   Inventario\nN   Esperar a la noche       Esc   Pausa\n↑ ↓   Elegir       Enter   Continuar / confirmar\nPara salir, elige Irse y pulsa Enter", 17, MUTED)
	keys.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	body.add_child(keys)
	_reset = Button.new()
	_reset.text = "Nueva partida"
	_reset.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	body.add_child(_reset)
	var audio := HBoxContainer.new()
	audio.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	audio.add_theme_constant_override("separation", 14)
	var voice_label := _label("Voces", 17, MUTED)
	audio.add_child(voice_label)
	_voice_slider = HSlider.new()
	_voice_slider.max_value = 100.0
	_voice_slider.step = 1.0
	_voice_slider.value = 100.0
	_voice_slider.custom_minimum_size = Vector2(102, 24)
	audio.add_child(_voice_slider)
	_voice_mute = CheckButton.new()
	_voice_mute.text = "Silenciar voces"
	audio.add_child(_voice_mute)
	body.add_child(audio)
	_voice_slider.value_changed.connect(func(level: float) -> void: voices_changed.emit(level, _voice_mute.button_pressed))
	_voice_mute.toggled.connect(func(muted: bool) -> void: voices_changed.emit(_voice_slider.value, muted))
	var confirmation := ConfirmationDialog.new()
	confirmation.title = "Nueva partida"
	confirmation.dialog_text = "¿Borrar la partida y volver al primer día?"
	confirmation.confirmed.connect(func() -> void: reset_requested.emit())
	add_child(confirmation)
	_reset.pressed.connect(confirmation.popup_centered)

func set_voice_settings(level: float, muted: bool) -> void:
	_voice_slider.set_value_no_signal(level)
	_voice_mute.set_pressed_no_signal(muted)

func _make_vitals() -> void:
	_vitals = _screen(Color.TRANSPARENT)
	var mark := _label("·", 28, Color("fff4ddc9"))
	_vitals.add_child(mark)
	mark.set_anchors_and_offsets_preset(Control.PRESET_CENTER)
	mark.offset_left = -12
	mark.offset_right = 12
	mark.offset_top = -20
	mark.offset_bottom = 15
	mark.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var corner := VBoxContainer.new()
	_vitals.add_child(corner)
	corner.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_LEFT)
	corner.offset_left = 40
	corner.offset_right = 270
	corner.offset_top = -104
	corner.offset_bottom = -37
	_day = _label("", 17, BRASS)
	corner.add_child(_day)
	_energy = ProgressBar.new()
	_energy.max_value = 100.0
	_energy.show_percentage = false
	_energy.custom_minimum_size = Vector2(185, 7)
	_energy.add_theme_stylebox_override("fill", _style(Color("af7655"), Color.TRANSPARENT, 2))
	_energy.add_theme_stylebox_override("background", _style(Color("201d19"), Color.TRANSPARENT, 2))
	corner.add_child(_energy)
	_prompt = _vital_caption(-103, 23, PAPER)
	_notice = _vital_caption(-151, 19, BRASS)

func _vital_caption(y: float, size: int, color: Color) -> Label:
	var l := _label("", size, color)
	_vitals.add_child(l)
	l.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	l.offset_top = y
	l.offset_bottom = y + 40
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.add_theme_color_override("font_shadow_color", Color.BLACK)
	l.add_theme_constant_override("shadow_outline_size", 4)
	return l

func _make_dialogue() -> void:
	_overlay = _screen(Color("090807b8"))
	_center = CenterContainer.new()
	_overlay.add_child(_center)
	_center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_lens_frame = Panel.new()
	_lens_frame.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_overlay.add_child(_lens_frame)
	_lens = TextureRect.new()
	_lens.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_lens.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var lens_material := ShaderMaterial.new()
	var lens_shader := Shader.new()
	lens_shader.code = LENS_SHADER
	lens_material.shader = lens_shader
	_lens.material = lens_material
	_lens_frame.add_child(_lens)
	_lens_frame.hide()
	_lens.hide()
	_overlay.move_child(_lens_frame, 0)
	var panel := PanelContainer.new()
	panel.custom_minimum_size.x = 620
	panel.add_theme_stylebox_override("panel", _style(Color("231c18fa"), RULE, 9, 29))
	_center.add_child(panel)
	var body := VBoxContainer.new()
	body.add_theme_constant_override("separation", 13)
	panel.add_child(body)
	_channel = _label("", 15, BRASS)
	_speaker = _label("", 36)
	_line = _label("", 22)
	_line.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_line.custom_minimum_size.x = 560
	body.add_child(_channel)
	body.add_child(_speaker)
	_image_frame = PanelContainer.new()
	_image_frame.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var image_style := StyleBoxFlat.new()
	image_style.bg_color = Color("e8dfcb")
	image_style.set_content_margin_all(5)
	_image_frame.add_theme_stylebox_override("panel", image_style)
	_panel_image = TextureRect.new()
	_panel_image.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_panel_image.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_panel_image.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	_panel_image.custom_minimum_size = Vector2(520, 150)
	_image_frame.add_child(_panel_image)
	_image_frame.hide()
	body.add_child(_image_frame)
	body.add_child(_line)
	_choices_box = VBoxContainer.new()
	_choices_box.add_theme_constant_override("separation", 4)
	_choices_scroll = ScrollContainer.new()
	_choices_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_choices_scroll.add_child(_choices_box)
	body.add_child(_choices_scroll)
	_continue = _label("Enter   Continuar", 15, MUTED)
	body.add_child(_continue)
	_overlay.hide()

func _make_end() -> void:
	_end = _screen(Color("0e0807"))
	_end.z_index = 10
	var center := CenterContainer.new()
	_end.add_child(center)
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var body := VBoxContainer.new()
	body.add_theme_constant_override("separation", 20)
	center.add_child(body)
	_end_day = _label("", 17, BRASS)
	_end_title = _label("", 34)
	_end_detail = _label("", 19, MUTED)
	_end_detail.custom_minimum_size.x = 560
	_end_detail.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	for item: Label in [_end_day, _end_title, _end_detail]:
		item.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		body.add_child(item)
	_retry = Button.new()
	_retry.text = "Reintentar el día"
	_retry.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_retry.pressed.connect(func() -> void: retry_requested.emit())
	body.add_child(_retry)
	var restart := Button.new()
	restart.text = "Empezar de nuevo"
	restart.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	restart.pressed.connect(func() -> void: restart_requested.emit())
	body.add_child(restart)
	_end.hide()

func show_end(day: String, title: String, detail: String) -> void:
	_menu.hide()
	_vitals.hide()
	_overlay.hide()
	_end_day.text = day
	_end_title.text = title
	_end_detail.text = detail
	_end.show()
	_retry.grab_focus()

func end_visible() -> bool:
	return _end.visible

func hide_end() -> void:
	_end.hide()

func set_fade(amount: float) -> void:
	_fade.color = Color(0.0, 0.0, 0.0, clampf(amount, 0.0, 1.0))

func set_menu(open: bool, resumed: bool, has_save: bool, day: int = 1) -> void:
	_menu.visible = open
	_vitals.visible = not open and not dialogue_open()
	_reset.visible = has_save
	if resumed:
		_version.text = "Pausa   /   Día %s" % day
		_start.text = "Continuar"
	else:
		_version.text = "0.8   /   Convivencia, amistades y absoluto caos"
		_start.text = "Despertar"
	if open:
		_start.grab_focus()
	else:
		_start.release_focus()

func menu_visible() -> bool:
	return _menu.visible

func update_state(state: Dictionary) -> void:
	_day.text = "$%d · I INVENTARIO\n%s %d · ENERGÍA" % [int(state.get("dinero", 20)), "NOCHE" if state.get("noche", false) else "DÍA", int(state.get("dia", 1))]
	_energy.value = state.get("energia", 100.0)

func set_prompt(value: String) -> void:
	_prompt.text = "E   " + value if not value.is_empty() else ""

func set_hud_hidden(hidden: bool) -> void:
	_vitals.visible = not hidden and not _menu.visible and not dialogue_open()

## 720x720 peephole portrait currently on screen ("" empty texture if none).
func current_portrait_texture() -> Texture2D:
	if _lens == null or not _lens_frame.visible:
		return null
	return _lens.texture

func notice(value: String) -> void:
	_notice.text = value

func show_dialogue(speaker: String, channel: String, pages: Array, choices: Array) -> void:
	_speaker.text = speaker
	_channel.text = channel
	_pages = pages
	_choices = choices
	_page = 0
	_choice = 0
	_choosing = pages.is_empty() and not choices.is_empty()
	_vitals.hide()
	_overlay.show()
	_refresh_dialogue()

func dialogue_open() -> bool:
	return _overlay.visible

func dialogue_line() -> String:
	return _line.text

func close_dialogue() -> void:
	_overlay.hide()
	_lens_frame.hide()
	_lens.hide()
	_image_frame.hide()
	_set_porche_columns(false)
	_vitals.visible = not _menu.visible

func _panel_image_texture(view: Dictionary) -> Texture2D:
	var path := str(view.get("image_path", ""))
	if not path.is_empty():
		if ResourceLoader.exists(path):
			var loaded: Resource = load(path)
			if loaded is Texture2D:
				return loaded
		var absolute := ProjectSettings.globalize_path(path)
		if FileAccess.file_exists(absolute):
			var image := Image.new()
			if image.load(absolute) == OK:
				return ImageTexture.create_from_image(image)
	var data := str(view.get("image_data", ""))
	if data.is_empty():
		data = str(view.get("image", ""))
	if data.begins_with("data:image/jpeg;base64,"):
		var bytes := Marshalls.base64_to_raw(data.trim_prefix("data:image/jpeg;base64,"))
		var image := Image.new()
		if not bytes.is_empty() and image.load_jpg_from_buffer(bytes) == OK:
			return ImageTexture.create_from_image(image)
	return null

func _show_panel_image(view: Dictionary) -> void:
	var texture := _panel_image_texture(view)
	_panel_image.texture = texture
	_image_frame.visible = texture != null

func _set_porche_columns(porche: bool) -> void:
	_center.anchor_left = 0.40 if porche else 0.0
	_center.offset_left = 0.0

func _layout_lens() -> void:
	if not _lens_frame.visible:
		return
	var viewport_size := get_viewport_rect().size
	var side := minf(viewport_size.x * 0.36, viewport_size.y * 0.69)
	var position := Vector2(viewport_size.x * 0.05, (viewport_size.y - side) * 0.5)
	_lens_frame.position = position - Vector2(5, 5)
	_lens_frame.size = Vector2(side + 10, side + 10)
	_lens.position = Vector2(5, 5)
	_lens.size = Vector2(side, side)
	var frame_style: StyleBoxFlat = _lens_frame.get_theme_stylebox("panel") if _lens_frame.has_theme_stylebox_override("panel") else null
	if frame_style == null:
		frame_style = StyleBoxFlat.new()
		frame_style.bg_color = Color.TRANSPARENT
		frame_style.border_color = Color("513f2a")
		frame_style.set_border_width_all(5)
		_lens_frame.add_theme_stylebox_override("panel", frame_style)
	frame_style.set_corner_radius_all(int(side * 0.5) + 5)

func _portrait_texture(id: String, key: String) -> Texture2D:
	var name := "%s-%s" % [id, key]
	if _portrait_cache.has(name):
		return _portrait_cache[name]
	var path := "res://assets/portraits/%s.png" % name
	var texture: Texture2D = null
	if ResourceLoader.exists(path):
		var loaded: Resource = load(path)
		if loaded is Texture2D:
			texture = loaded
	if texture == null:
		var absolute := ProjectSettings.globalize_path(path)
		if FileAccess.file_exists(absolute):
			var image := Image.new()
			if image.load(absolute) == OK:
				texture = ImageTexture.create_from_image(image)
	_portrait_cache[name] = texture
	return texture

func _show_portrait(view: Dictionary) -> void:
	var porche: bool = view.get("mode") == "porche"
	_set_porche_columns(porche)
	var portrait: Variant = view.get("portrait")
	var texture: Texture2D = null
	if porche and portrait is Dictionary:
		texture = _portrait_texture(str(portrait.get("id", "")), str(portrait.get("key", "default")))
	_lens.texture = texture
	_lens_frame.visible = texture != null
	_lens.visible = texture != null
	if texture != null:
		_layout_lens()

func _clear_options() -> void:
	for child in _choices_box.get_children():
		_choices_box.remove_child(child)
		child.queue_free()

func _refresh_dialogue() -> void:
	_clear_options()
	_line.text = str(_pages[_page]) if not _pages.is_empty() else ""
	_choices_scroll.visible = _choosing
	_choices_scroll.custom_minimum_size.y = minf(_choices.size() * 33.0, 232.0) if _choosing else 0.0
	if _choosing:
		for i in _choices.size():
			var entry: Dictionary = _choices[i]
			var marker := "›  " if i == _choice else "    "
			_choices_box.add_child(_label(marker + str(entry.get("label", "")), 21, BRASS if i == _choice else PAPER))
	_continue.text = "↑ ↓   Elegir     Enter   Confirmar" if _choosing else "Enter   Continuar"

func show_story_panel(view: Dictionary) -> void:
	if view.get("open") != true:
		close_dialogue()
		return
	_vitals.hide()
	_overlay.show()
	_show_portrait(view)
	_channel.text = str(view.get("channel", ""))
	_speaker.text = str(view.get("title", ""))
	_show_panel_image(view)
	_line.text = str(view.get("text", ""))
	_clear_options()
	var options: Array = view.get("options", [])
	_choices_scroll.visible = not options.is_empty()
	_choices_scroll.custom_minimum_size.y = minf(options.size() * 33.0, 232.0)
	var choices_color := {"amarillo": BRASS, "verde": Color("9cc593"), "gris": MUTED, "naranja": Color("e4b286")}
	for option: Dictionary in options:
		var selected_option: bool = option.get("selected") == true
		var color: Color = choices_color.get(option.get("color", ""), PAPER)
		var row := _label(("›  " if selected_option else "    ") + str(option.get("display", "")), 20, color)
		row.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		row.custom_minimum_size.x = 530
		_choices_box.add_child(row)
		if selected_option:
			_see_row.call_deferred(weakref(row))
	var hint := str(view.get("hint", ""))
	_continue.text = hint if not hint.is_empty() else "↑ ↓   Elegir     Enter   Confirmar"

func _see_row(reference: WeakRef) -> void:
	var row := reference.get_ref() as Control
	if row != null and row.get_parent() == _choices_box:
		_choices_scroll.ensure_control_visible(row)

func scroll_story(amount: int) -> void:
	if _choices_scroll.visible:
		_choices_scroll.scroll_vertical += amount

func handle_dialogue_input(action: String) -> bool:
	if not dialogue_open():
		return false
	if _choosing and action in ["ui_up", "ui_down"]:
		_choice = posmod(_choice + (1 if action == "ui_down" else -1), _choices.size())
		_refresh_dialogue()
	elif action == "ui_accept":
		if _choosing:
			selected.emit(str(_choices[_choice].get("id", "continue")))
		elif _page + 1 < _pages.size():
			_page += 1
			_refresh_dialogue()
		elif not _choices.is_empty():
			_choosing = true
			_refresh_dialogue()
		else:
			selected.emit("continue")
	else:
		return false
	return true


# --- Terror cinematic overlay and revolver HUD ---------------------------------

var _terror_layer: Control
var _terror_black: ColorRect
var _terror_vignette: TextureRect
var _terror_clock: Label
var _terror_box: VBoxContainer
var _terror_who: Label
var _terror_line: Label
var _terror_eleccion_panel: PanelContainer
var _terror_eleccion: Label
var _terror_destello: TextureRect
var _revolver: Control
var _revolver_label: Label
var _revolver_bar: ProgressBar

func _make_terror() -> void:
	_terror_layer = _screen(Color.TRANSPARENT)
	_terror_layer.z_index = 8
	_terror_black = ColorRect.new()
	_terror_black.color = Color(0.012, 0.008, 0.008, 0.0)
	_terror_black.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_layer.add_child(_terror_black)
	_terror_black.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_terror_vignette = TextureRect.new()
	_terror_vignette.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_vignette.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_terror_vignette.stretch_mode = TextureRect.STRETCH_SCALE
	var gradient := Gradient.new()
	gradient.set_color(0, Color(0.09, 0.06, 0.05, 0.0))
	gradient.set_color(1, Color(0.035, 0.02, 0.02, 0.92))
	gradient.add_point(0.62, Color(0.05, 0.03, 0.025, 0.0))
	var texture := GradientTexture2D.new()
	texture.gradient = gradient
	texture.width = 256
	texture.height = 144
	texture.fill = GradientTexture2D.FILL_RADIAL
	texture.fill_from = Vector2(0.5, 0.5)
	texture.fill_to = Vector2(1.0, 0.5)
	_terror_vignette.texture = texture
	_terror_layer.add_child(_terror_vignette)
	_terror_vignette.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_terror_clock = _label("", 30, Color("e5c597"))
	_terror_clock.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_clock.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_terror_layer.add_child(_terror_clock)
	_terror_clock.set_anchors_and_offsets_preset(Control.PRESET_TOP_RIGHT)
	_terror_clock.offset_left = -260
	_terror_clock.offset_right = -40
	_terror_clock.offset_top = 34
	_terror_clock.offset_bottom = 92
	_terror_box = VBoxContainer.new()
	_terror_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_box.alignment = BoxContainer.ALIGNMENT_CENTER
	_terror_box.add_theme_constant_override("separation", 8)
	_terror_layer.add_child(_terror_box)
	_terror_box.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	_terror_box.offset_top = -210
	_terror_box.offset_bottom = -36
	_terror_box.offset_left = 120
	_terror_box.offset_right = -120
	_terror_who = _label("", 16, Color("e2af7d"))
	_terror_who.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_terror_box.add_child(_terror_who)
	_terror_line = _label("", 25)
	_terror_line.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_terror_line.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_terror_box.add_child(_terror_line)
	_terror_destello = TextureRect.new()
	_terror_destello.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_destello.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_terror_destello.stretch_mode = TextureRect.STRETCH_SCALE
	var flash := Gradient.new()
	flash.set_color(0, Color(0, 0, 0, 0))
	flash.set_color(1, Color(0, 0, 0, 0))
	flash.add_point(0.42, Color(0, 0, 0, 0))
	flash.add_point(0.48, Color("#b4d2ec"))
	flash.add_point(0.51, Color("#fff5ce"))
	flash.add_point(0.57, Color(0, 0, 0, 0))
	var flash_texture := GradientTexture2D.new()
	flash_texture.gradient = flash
	flash_texture.width = 128
	flash_texture.height = 128
	flash_texture.fill = GradientTexture2D.FILL_LINEAR
	flash_texture.fill_from = Vector2(0.0, 0.0)
	flash_texture.fill_to = Vector2(1.0, 1.0)
	_terror_destello.texture = flash_texture
	_terror_layer.add_child(_terror_destello)
	_terror_destello.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_terror_destello.modulate = Color(1, 1, 1, 0)
	_terror_eleccion_panel = PanelContainer.new()
	_terror_eleccion_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_terror_eleccion_panel.add_theme_stylebox_override("panel", _style(Color("#080704eb"), Color.TRANSPARENT, 4))
	_terror_layer.add_child(_terror_eleccion_panel)
	_terror_eleccion_panel.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	_terror_eleccion_panel.offset_top = -300
	_terror_eleccion_panel.offset_bottom = -228
	_terror_eleccion_panel.offset_left = 160
	_terror_eleccion_panel.offset_right = -160
	_terror_eleccion = _label("", 19, Color("#ffe4ad"))
	_terror_eleccion.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_terror_eleccion.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_terror_eleccion.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_terror_eleccion_panel.add_child(_terror_eleccion)
	_terror_eleccion_panel.hide()
	_terror_layer.hide()

func show_terror_overlay(view: Dictionary, subtitle: Dictionary = {}) -> void:
	if _terror_layer == null:
		return
	_terror_layer.show()
	_terror_black.color = Color(0.012, 0.008, 0.008, clampf(float(view.get("black", 0.0)), 0.0, 1.0))
	var clock_alpha := clampf(float(view.get("clock", 1.0)), 0.0, 1.0)
	var clock_text := str(view.get("clock_text", ""))
	if not clock_text.is_empty():
		_terror_clock.text = clock_text
	_terror_clock.modulate.a = clock_alpha
	_terror_clock.visible = not _terror_clock.text.is_empty() and clock_alpha > 0.01
	var box_alpha := clampf(float(view.get("subtitle_box", 1.0)), 0.0, 1.0)
	_terror_box.modulate.a = box_alpha
	if not subtitle.is_empty():
		_terror_who.text = str(subtitle.get("speaker", "")).to_upper()
		_terror_line.text = str(subtitle.get("text", ""))
	_terror_box.visible = not _terror_line.text.is_empty() and box_alpha > 0.01
	var vig := clampf(float(view.get("vignette", 0.0)) / 34.0, 0.0, 1.0)
	_terror_vignette.modulate.a = vig
	_terror_vignette.visible = vig > 0.01
	var eleccion := str(view.get("eleccion", ""))
	_terror_eleccion.text = eleccion
	_terror_eleccion_panel.visible = not eleccion.is_empty()
	var destello := clampf(float(view.get("destello", 0.0)), 0.0, 1.0)
	_terror_destello.modulate = Color(1, 1, 1, destello)
	_terror_destello.visible = destello > 0.01
	if _terror_destello.visible:
		_terror_layer.move_child(_terror_destello, _terror_layer.get_child_count() - 1)

func hide_terror_overlay() -> void:
	if _terror_layer != null:
		_terror_layer.hide()
	if _terror_eleccion_panel != null:
		_terror_eleccion_panel.hide()
	if _terror_destello != null:
		_terror_destello.visible = false

func _make_revolver() -> void:
	_revolver = Control.new()
	_revolver.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_revolver)
	_revolver.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_RIGHT)
	_revolver.offset_left = -300
	_revolver.offset_right = -40
	_revolver.offset_top = -110
	_revolver.offset_bottom = -40
	_revolver_label = _label("", 14, Color("f4d5ac"))
	_revolver_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	_revolver_label.add_theme_color_override("font_shadow_color", Color.BLACK)
	_revolver_label.add_theme_constant_override("shadow_outline_size", 4)
	_revolver.add_child(_revolver_label)
	_revolver_label.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	_revolver_label.offset_top = -34
	_revolver_label.offset_bottom = 0
	_revolver_bar = ProgressBar.new()
	_revolver_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_revolver_bar.max_value = 1.0
	_revolver_bar.step = 0.001
	_revolver_bar.show_percentage = false
	_revolver_bar.custom_minimum_size = Vector2(200, 8)
	_revolver_bar.add_theme_stylebox_override("fill", _style(Color("e0b66f"), Color.TRANSPARENT, 2))
	_revolver_bar.add_theme_stylebox_override("background", _style(Color("201d19"), Color.TRANSPARENT, 2))
	_revolver.add_child(_revolver_bar)
	_revolver_bar.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	_revolver_bar.offset_top = -12
	_revolver_bar.offset_bottom = -4
	_revolver.hide()

func show_revolver(view: Dictionary) -> void:
	if _revolver == null:
		return
	var visible_now: bool = view.get("visible", false) == true
	_revolver.visible = visible_now
	if not visible_now:
		return
	_revolver_label.text = str(view.get("text", ""))
	var progress_visible: bool = view.get("progress_visible", false) == true
	_revolver_bar.visible = progress_visible
	_revolver_bar.value = clampf(float(view.get("progress", 0.0)), 0.0, 1.0)


# --- Fridge stock readout (0.8: CAPUCHINOS n · CERVEZAS n) ---------------------

var _error: Label
var _stock_panel: PanelContainer
var _stock_label: Label

func _make_stock() -> void:
	_stock_panel = PanelContainer.new()
	_stock_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_stock_panel.add_theme_stylebox_override("panel", _style(Color("#151713ce"), Color.TRANSPARENT, 6))
	add_child(_stock_panel)
	_stock_panel.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_RIGHT)
	_stock_panel.offset_left = -340
	_stock_panel.offset_right = -48
	_stock_panel.offset_top = -104
	_stock_panel.offset_bottom = -44
	_stock_label = Label.new()
	_stock_label.add_theme_font_size_override("font_size", 13)
	_stock_label.add_theme_color_override("font_color", Color("#e8e2d0"))
	_stock_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_stock_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_stock_panel.add_child(_stock_label)
	_stock_panel.hide()

func set_stock(text: String) -> void:
	if _stock_panel == null:
		return
	if text.is_empty():
		_stock_panel.hide()
		return
	_stock_panel.show()
	_stock_label.text = text


func set_error(text: String) -> void:
	if _error == null:
		return
	_error.text = text
	_error.visible = not text.is_empty()
