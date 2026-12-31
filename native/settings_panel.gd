extends Control
## Modal native settings. Audio controls are provided by the original UI bridge.
signal command(action: String, preferences: Dictionary)
signal dismissed

const Preferences := preload("res://native/settings.gd")
const PAPER := Color("f5e9cf")
const GOLD := Color("dcbb84")
const MUTED := Color("c4b5a2")

var audio_container: VBoxContainer
var _frame: PanelContainer
var _scroll: ScrollContainer
var _content: VBoxContainer
var _fields: VBoxContainer
var _mode: OptionButton
var _resolution: OptionButton
var _fps: HSlider
var _fps_value: Label
var _vsync: CheckBox
var _mouse: HSlider
var _mouse_value: Label
var _meter: CheckBox
var _size_readout: Label
var _status: Label
var _edit_bar: HFlowContainer
var _keep_bar: HFlowContainer
var _keep: Button
var _live: Dictionary = Preferences.DEFAULTS.duplicate()
var _confirming := false

func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_STOP
	var theme_settings := Theme.new()
	var font := SystemFont.new()
	font.font_names = PackedStringArray(["Georgia", "Noto Serif", "DejaVu Serif"])
	theme_settings.default_font = font
	theme_settings.default_font_size = 16
	for type in ["Label", "Button", "OptionButton", "CheckBox", "PopupMenu"]:
		theme_settings.set_color("font_color", type, PAPER)
		theme_settings.set_color("font_hover_color", type, GOLD)
		theme_settings.set_color("font_focus_color", type, GOLD)
		theme_settings.set_color("font_pressed_color", type, PAPER)
		theme_settings.set_color("font_hover_pressed_color", type, GOLD)
	var focus := StyleBoxFlat.new()
	focus.draw_center = false
	focus.border_color = GOLD
	focus.set_border_width_all(1)
	focus.set_corner_radius_all(3)
	for type in ["Button", "OptionButton", "CheckBox", "HSlider"]:
		theme_settings.set_stylebox("focus", type, focus)
	theme_settings.set_icon("unchecked", "CheckBox", _icon('<rect x="1" y="1" width="12" height="12" rx="2" fill="#242220" stroke="#958a78"/>'))
	theme_settings.set_icon("checked", "CheckBox", _icon('<rect x="1" y="1" width="12" height="12" rx="2" fill="#dcbb84"/><path d="M3.3 7l2.4 2.4L10.8 4.5" fill="none" stroke="#222019" stroke-width="1.6"/>'))
	var track := StyleBoxFlat.new()
	track.bg_color = Color("423a32")
	track.content_margin_top = 2
	track.content_margin_bottom = 2
	track.set_corner_radius_all(2)
	var progress := track.duplicate() as StyleBoxFlat
	progress.bg_color = GOLD
	theme_settings.set_stylebox("slider", "HSlider", track)
	theme_settings.set_stylebox("grabber_area", "HSlider", progress)
	theme_settings.set_stylebox("grabber_area_highlight", "HSlider", progress)
	var knob := _icon('<circle cx="7" cy="7" r="6.5" fill="#dcbb84"/>')
	theme_settings.set_icon("grabber", "HSlider", knob)
	theme_settings.set_icon("grabber_highlight", "HSlider", knob)
	theme = theme_settings
	var dim := ColorRect.new()
	dim.color = Color("100e0cd9")
	dim.mouse_filter = MOUSE_FILTER_IGNORE
	add_child(dim)
	dim.set_anchors_and_offsets_preset(PRESET_FULL_RECT)
	_frame = PanelContainer.new()
	var box := StyleBoxFlat.new()
	box.bg_color = Color("1c1917")
	box.border_color = Color("6b5740")
	box.set_border_width_all(1)
	box.set_corner_radius_all(3)
	for side in [SIDE_LEFT, SIDE_TOP, SIDE_RIGHT, SIDE_BOTTOM]:
		box.set_content_margin(side, 20)
	_frame.add_theme_stylebox_override("panel", box)
	add_child(_frame)
	var column := VBoxContainer.new()
	column.add_theme_constant_override("separation", 10)
	_frame.add_child(column)
	_label(column, "Ajustes", 32, PAPER)
	_scroll = ScrollContainer.new()
	_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	_scroll.follow_focus = true
	_scroll.size_flags_vertical = SIZE_EXPAND_FILL
	column.add_child(_scroll)
	_content = VBoxContainer.new()
	_content.size_flags_horizontal = SIZE_EXPAND_FILL
	_content.add_theme_constant_override("separation", 9)
	_scroll.add_child(_content)

	_fields = VBoxContainer.new()
	_fields.add_theme_constant_override("separation", 10)
	_content.add_child(_fields)
	_label(_fields, "PANTALLA", 15, GOLD)
	_mode = _option(_row("Modo de pantalla"), "WindowMode")
	_add_option(_mode, "Ventana", "windowed")
	_add_option(_mode, "Pantalla completa", "fullscreen")
	_resolution = _option(_row("Resolución"), "Resolution")
	for key: String in Preferences.RESOLUTIONS:
		_add_option(_resolution, "Automática" if key == "auto" else key.replace("x", " × "), key)
	_size_readout = _label(_fields, "", 13, MUTED)
	var fps_row := _row("Límite de FPS")
	_fps = _slider(fps_row, "FpsLimit", 30, 144)
	_fps_value = _label(fps_row, "144 FPS", 15, GOLD)
	_fps_value.custom_minimum_size.x = 68
	_fps.value_changed.connect(func(value: float) -> void: _fps_value.text = "%d FPS" % roundi(value))
	_vsync = _check(_fields, "VSync", "Sincronización vertical (VSync)")
	_meter = _check(_fields, "ShowFps", "Mostrar contador de FPS")
	_label(_fields, "VSync también limita los FPS según la frecuencia del monitor.", 13, MUTED)
	_label(_fields, "CONTROLES", 15, GOLD)
	var mouse_row := _row("Sensibilidad del ratón")
	_mouse = _slider(mouse_row, "Sensitivity", 25, 200)
	_mouse_value = _label(mouse_row, "100 %", 15, GOLD)
	_mouse_value.custom_minimum_size.x = 68
	_mouse.value_changed.connect(func(value: float) -> void: _mouse_value.text = "%d %%" % roundi(value))
	_label(_fields, "AUDIO · CAMBIOS INMEDIATOS", 15, GOLD)
	audio_container = VBoxContainer.new()
	_fields.add_child(audio_container)
	_status = _label(column, "", 14, GOLD)
	_edit_bar = HFlowContainer.new()
	column.add_child(_edit_bar)
	_button(_edit_bar, "ApplySettings", "Aplicar", func() -> void: command.emit("apply", _draft()))
	_button(_edit_bar, "DefaultsSettings", "Predeterminados", func() -> void:
		_set_fields(Preferences.DEFAULTS)
		_status.text = "Pulsa Aplicar para usar los valores predeterminados.")
	_button(_edit_bar, "CloseSettings", "Volver", close)
	_keep_bar = HFlowContainer.new()
	column.add_child(_keep_bar)
	_keep = _button(_keep_bar, "KeepDisplay", "Mantener cambios", func() -> void: command.emit("keep", {}))
	_button(_keep_bar, "RevertDisplay", "Revertir", func() -> void: command.emit("revert", {}))
	_keep_bar.hide()
	resized.connect(_layout)
	get_tree().root.size_changed.connect(_refresh_size)
	_set_fields(_live)
	_layout()
	hide()

func open() -> void:
	_set_fields(_live)
	_status.text = ""
	show()
	_scroll.scroll_vertical = 0
	_refresh_size()
	_mode.grab_focus()

func close() -> void:
	if _confirming:
		command.emit("revert", {})
	hide()
	dismissed.emit()

func apply_state(state: Dictionary) -> void:
	_live = state.values
	_confirming = bool(state.confirming)
	_edit_bar.visible = not _confirming
	_keep_bar.visible = _confirming
	_scroll.visible = not _confirming
	_status.text = "%s  (%d s)" % [state.message, state.seconds] if _confirming else str(state.message)
	if state.get("sync_draft", true):
		_set_fields(_live)
		if _confirming:
			_keep.grab_focus()
	_layout()
	_refresh_size()

func _unhandled_key_input(event: InputEvent) -> void:
	if not visible or not event.is_action_pressed("ui_cancel"):
		return
	if _confirming:
		command.emit("revert", {})
	else:
		close()
	get_viewport().set_input_as_handled()

func _layout() -> void:
	var max_height := 180.0 if _confirming else 670.0
	var extent := Vector2(minf(630.0, size.x - 24.0), minf(max_height, size.y - 24.0))
	_frame.size = extent.max(Vector2(100, 100))
	_frame.position = (size - _frame.size) * 0.5

func _refresh_size() -> void:
	var window := get_tree().root
	var area := window.content_scale_size if window.content_scale_mode == Window.CONTENT_SCALE_MODE_VIEWPORT else window.size
	_size_readout.text = "Área de juego: %d × %d" % [area.x, area.y]

func _set_fields(values: Dictionary) -> void:
	_select(_mode, values.mode)
	_select(_resolution, values.resolution)
	_fps.value = values.fps
	_vsync.button_pressed = values.vsync
	_mouse.value = values.sensitivity
	_meter.button_pressed = values.show_fps

func _draft() -> Dictionary:
	return {"mode": _mode.get_selected_metadata(), "resolution": _resolution.get_selected_metadata(),
		"fps": roundi(_fps.value), "vsync": _vsync.button_pressed, "sensitivity": roundi(_mouse.value), "show_fps": _meter.button_pressed}

func _select(node: OptionButton, value: Variant) -> void:
	for i in node.item_count:
		if node.get_item_metadata(i) == value:
			node.select(i)
			return

func _label(parent: Node, text: String, font_size: int, color: Color) -> Label:
	var node := Label.new()
	node.text = text
	node.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	node.add_theme_font_size_override("font_size", font_size)
	node.add_theme_color_override("font_color", color)
	parent.add_child(node)
	return node

func _row(title: String) -> HBoxContainer:
	var node := HBoxContainer.new()
	node.add_theme_constant_override("separation", 12)
	_fields.add_child(node)
	var label := _label(node, title, 16, PAPER)
	label.custom_minimum_size.x = 169
	return node

func _option(parent: Node, id: String) -> OptionButton:
	var node := OptionButton.new()
	node.name = id
	node.custom_minimum_size.y = 31
	node.fit_to_longest_item = false
	node.size_flags_horizontal = SIZE_EXPAND_FILL
	parent.add_child(node)
	return node

func _add_option(node: OptionButton, title: String, value: String) -> void:
	node.add_item(title)
	node.set_item_metadata(node.item_count - 1, value)

func _slider(parent: Node, id: String, from: int, to: int) -> HSlider:
	var node := HSlider.new()
	node.name = id
	node.min_value = from
	node.max_value = to
	node.step = 1
	node.size_flags_horizontal = SIZE_EXPAND_FILL
	node.custom_minimum_size.y = 27
	parent.add_child(node)
	return node

func _check(parent: Node, id: String, title: String) -> CheckBox:
	var node := CheckBox.new()
	node.name = id
	node.text = title
	parent.add_child(node)
	return node

func _button(parent: Node, id: String, title: String, action: Callable) -> Button:
	var node := Button.new()
	node.name = id
	node.text = title
	node.custom_minimum_size = Vector2(94, 34)
	node.pressed.connect(action)
	parent.add_child(node)
	return node

func _icon(fragment: String) -> ImageTexture:
	var image := Image.new()
	image.load_svg_from_string('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">%s</svg>' % fragment)
	return ImageTexture.create_from_image(image)
