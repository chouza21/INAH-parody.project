extends Control
## Worker-controlled conversation, inventory and television overlay.

const PAPER := Color("f5e9cf")
const GOLD := Color("dcbb84")
const PABLO_NOTE := " (yapping alert: este personaje habla MUCHO)"
const CHOICE_COLORS := {"naranja": Color("ffa05c"), "amarillo": Color("f7d95a"), "gris": Color("adb1b5"), "verde": Color("93e8a1")}
enum Mode { BASE, CASA, PORCHE, TV, SENTENCIA }

var _mode := Mode.BASE
var _background: ShaderMaterial
var _fade: Tween
var _lens: Panel
var _lens_style: StyleBoxFlat
var _portrait: TextureRect
var _portrait_src := ""
var _article: Panel
var _scan: ColorRect
var _content: VBoxContainer
var _channel: Label
var _who: RichTextLabel
var _rule: ColorRect
var _line_scroll: ScrollContainer
var _line: RichTextLabel
var _status: Label
var _options_scroll: ScrollContainer
var _options: VBoxContainer
var _selected: Control
var _choice_labels: Array[Label] = []
var _heading: Label
var _who_text := ""
var _line_state: Dictionary = {}
var _options_state: Dictionary = {}
var _line_target := -1
var _restore_queued := false
var _selection_changed := false
var _who_size := 22
var _choice_size := 12
var _serif := SystemFont.new()
var _italic := SystemFont.new()
var _mono := SystemFont.new()
var _mono_caps := FontVariation.new()
var _mono_more := FontVariation.new()
var _sans := SystemFont.new()


func _ready() -> void:
	hide()
	_serif.font_names = ["Georgia", "Noto Serif", "DejaVu Serif", "Liberation Serif"]
	_italic.font_names = _serif.font_names
	_italic.font_italic = true
	_mono.font_names = ["monospace", "Noto Sans Mono", "DejaVu Sans Mono"]
	_sans.font_names = ["system-ui", "Noto Sans", "DejaVu Sans"]
	_mono_caps.base_font = _mono
	_mono_caps.spacing_glyph = 3
	var bold := SystemFont.new()
	bold.font_names = _mono.font_names
	bold.font_weight = 700
	_mono_more.base_font = bold
	_mono_more.spacing_glyph = 1
	_background = _paint(self, "uniform int mode = 0;", """
		if (mode == 2) {
			float d = length(vec2(UV.x, (UV.y - .5) * 1.414214));
			COLOR = vec4(mix(vec3(.1569,.1412,.1412), vec3(.0353,.0392,.0431), min(d / .83, 1.0)), 1.0);
		} else if (mode == 3) {
			COLOR = vec4(.0196,.0235,.0353,.7412);
		} else if (mode == 4) {
			COLOR = vec4(.0157,.0157,.0196,1.0);
		} else {
			float f = mode == 1 ? UV.x : UV.y;
			COLOR = vec4(.0275,.0275,.0353, clamp((f - .25) / .75, 0.0, 1.0) * (mode == 1 ? .6 : .667));
		}
	""").material as ShaderMaterial
	_lens = _add(Panel.new(), self, "lens") as Panel
	_lens_style = _box(Color.TRANSPARENT)
	_lens_style.border_color = Color("513f2a")
	_lens_style.set_border_width_all(5)
	_lens_style.corner_detail = 24
	_lens.add_theme_stylebox_override("panel", _lens_style)
	_portrait = _add(TextureRect.new(), _lens, "portrait") as TextureRect
	_portrait.set_anchors_and_offsets_preset(PRESET_FULL_RECT)
	_portrait.offset_left = 5
	_portrait.offset_top = 5
	_portrait.offset_right = -5
	_portrait.offset_bottom = -5
	_portrait.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_portrait.material = _material("", """
		vec4 image = texture(TEXTURE, UV);
		float dist = length(UV - vec2(.5));
		float shadow = smoothstep(.20, .52, dist) * .87;
		float alpha = image.a * (1.0 - shadow) + shadow;
		vec3 rgb = (image.rgb * image.a * (1.0 - shadow) + vec3(.0118,.0157,.0157) * shadow) / max(alpha, .001);
		float aa = max(fwidth(dist), .001);
		COLOR = vec4(rgb, alpha * (1.0 - smoothstep(.5 - aa, .5, dist)));
	""")
	_article = _add(Panel.new(), self, "TalkArticle") as Panel
	_scan = _paint(_article, "uniform vec2 extent = vec2(1.0);", """
		vec2 p = UV * extent;
		vec2 q = abs(p - extent / 2.0) - (extent / 2.0 - vec2(22.0));
		float d = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - 22.0;
		vec3 rgb = mod(p.y, 4.0) < 2.0 ? vec3(.0784,.2078,.2392) : vec3(.0941,.2235,.2588);
		COLOR = vec4(rgb, 1.0 - smoothstep(-1.0, 0.0, d));
	""")
	_scan.offset_left = 9
	_scan.offset_right = -9
	_scan.offset_top = 9
	_scan.offset_bottom = -9
	_content = _column(_article, "TalkContent")
	_channel = _label(_content, "channel", "", _mono_caps, 12, GOLD)
	_gap(_content, 5)
	_who = _rich(_content, "who", _serif, _who_size)
	_rule = _add(ColorRect.new(), _content, "TitleRule") as ColorRect
	_rule.color = Color("91aba7")
	_rule.custom_minimum_size.y = 1
	_gap(_content, 8)
	_line_scroll = _scroll(_content, "LineScroll")
	_line = _rich(_line_scroll, "line", _serif, 15)
	_status = _label(_content, "avisoCharla", "", _italic, 13, Color("bbccc7"))
	var status_style := StyleBoxEmpty.new()
	status_style.content_margin_top = 8
	_status.add_theme_stylebox_override("normal", status_style)
	_gap(_content, 12)
	_options_scroll = _scroll(_content, "options")
	_options = _column(_options_scroll, "OptionRows")
	_options.size_flags_horizontal = SIZE_EXPAND_FILL
	resized.connect(_layout)
	for control in [_channel, _who, _line, _status, _options]:
		control.minimum_size_changed.connect(_layout.call_deferred)
	_style()


func apply_nodes(nodes: Dictionary) -> void:
	var portrait: Dictionary = nodes.get("portrait", {})
	if portrait.has("src"):
		_set_portrait(str(portrait.src))
	var entering := not visible
	var talk: Dictionary = nodes.get("talk", {})
	visible = not bool(talk.get("hidden", true))
	if not visible:
		return
	var classes: Array = talk.get("classes", [])
	var mode := Mode.BASE
	if classes.has("casa"):
		mode = Mode.CASA
	elif classes.has("porche"):
		mode = Mode.PORCHE
	elif classes.has("tv"):
		mode = Mode.TV
	elif classes.has("sentencia"):
		mode = Mode.SENTENCIA
	var changed := entering or mode != _mode
	if changed:
		_mode = mode
		_style()
		_line_target = 0
	var channel := _text(nodes, "channel").to_upper()
	var who := _text(nodes, "who")
	var status := _text(nodes, "avisoCharla")
	changed = changed or _channel.text != channel or _who_text != who or _status.text != status
	_channel.text = channel
	if _who_text != who:
		_who_text = who
		_speaker()
	_status.text = status
	_status.visible = not status.is_empty() and not bool(nodes.get("avisoCharla", {}).get("hidden", false))
	var line: Dictionary = nodes.get("line", {})
	var next_line := {"text": str(line.get("text", "")), "items": line.get("items", [])}
	if entering or next_line != _line_state:
		_line_state = next_line.duplicate(true)
		_body()
		_line_scroll.scroll_vertical = 0
		_line_target = 0
		changed = true
	if line.has("scrollTop"):
		_line_target = maxi(0, roundi(float(line.scrollTop)))
	var options: Dictionary = nodes.get("options", {})
	var next_options := {"text": str(options.get("text", "")), "items": options.get("items", []), "classes": options.get("classes", []), "dataset": options.get("dataset", {})}
	if entering or next_options != _options_state:
		_options_state = next_options.duplicate(true)
		_choices()
		changed = true
	if changed:
		_layout()
	if _line_target >= 0 or _selection_changed:
		_restore_scroll()


func page_line(direction: int) -> void:
	if is_visible_in_tree():
		_line_target = -1
		_line_scroll.scroll_vertical += signi(direction) * roundi(_line_scroll.size.y * 0.8)


func _set_portrait(src: String) -> void:
	if src == _portrait_src:
		return
	_portrait_src = src
	_portrait.texture = null
	var comma := src.find(",")
	if comma < 0 or not src.begins_with("data:image/") or not src.left(comma).ends_with(";base64"):
		return
	var mime := src.substr(11, comma - 11).trim_suffix(";base64")
	var buffer := Marshalls.base64_to_raw(src.substr(comma + 1))
	var image := Image.new()
	var result := ERR_UNAVAILABLE
	match mime:
		"png": result = image.load_png_from_buffer(buffer)
		"jpeg", "jpg": result = image.load_jpg_from_buffer(buffer)
		"webp": result = image.load_webp_from_buffer(buffer)
	if result == OK and not image.is_empty():
		_portrait.texture = ImageTexture.create_from_image(image)


func _style() -> void:
	var tv := _mode == Mode.TV
	_lens.visible = _mode == Mode.PORCHE
	_scan.visible = tv
	_rule.visible = tv
	_channel.add_theme_color_override("font_color", Color("acf1da") if tv else GOLD)
	_line.add_theme_font_override("normal_font", _sans if tv else _serif)
	for rich in [_who, _line]:
		rich.add_theme_color_override("default_color", Color("e6f4f3") if tv else PAPER)
	var style := _box(Color("242220") if tv else Color("121313ef"))
	style.border_color = Color("242220") if tv else Color("b78a54")
	style.border_width_top = 9 if tv else 2
	style.shadow_size = 34 if tv else 26
	style.shadow_color = Color("4baaba3d") if tv else Color("00000099")
	style.shadow_offset.y = 0 if tv else 12
	if tv:
		style.set_corner_radius_all(31)
	_article.add_theme_stylebox_override("panel", style)
	if _fade != null:
		_fade.kill()
	modulate = Color.WHITE
	if _mode == Mode.SENTENCIA:
		modulate = Color.BLACK
		_fade = create_tween().set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
		_fade.tween_property(self, "modulate", Color.WHITE, 1.2)


func _speaker() -> void:
	_who.clear()
	if _who_text.ends_with(PABLO_NOTE):
		_who.add_text(_who_text.trim_suffix(PABLO_NOTE))
		_who.push_font(_mono, roundi(_who_size * 0.39))
		_who.push_color(Color("efba74"))
		_who.add_text(PABLO_NOTE)
		_who.pop()
		_who.pop()
	else:
		_who.add_text(_who_text)


func _body() -> void:
	_line.clear()
	var text: String = _line_state.text
	var items: Array = _line_state.items
	if text.is_empty():
		var parts := PackedStringArray()
		for item in items:
			parts.append(str(item.get("text", "")))
		text = "\n".join(parts)
	var offset := 0
	for item in items:
		var detail := str(item.get("text", ""))
		if detail.is_empty():
			continue
		var start := text.find(detail, offset)
		if start < 0:
			continue
		_line.add_text(text.substr(offset, start - offset))
		_line.push_color(_color(item.get("classes", []), Color("bbccc7")))
		_line.add_text(detail)
		_line.pop()
		offset = start + detail.length()
	_line.add_text(text.substr(offset))


func _choices() -> void:
	for child in _options.get_children():
		_options.remove_child(child)
		child.queue_free()
	_choice_labels.clear()
	_heading = null
	_selected = null
	_selection_changed = true
	var items: Array = _options_state.items
	if items.is_empty():
		_choice_labels.append(_label(_options, "ProgressPrompt", _options_state.text, _mono, _choice_size, Color("e3c597")))
		return
	var long: bool = _options_state.dataset.has("largo") or _options_state.classes.has("largo")
	var prompt := "↑ ↓  Elegir   ·   Intro  Confirmar   ·   E  Salir" if long else "↑ ↓  Elegir   ·   Enter  Confirmar"
	_heading = _label(_options, "OptionHeading", prompt, _mono, roundi(_choice_size * 0.94), Color("9eb8b7") if long else Color("aec8c7"))
	_gap(_options, 4)
	for index in items.size():
		var item: Dictionary = items[index]
		var classes: Array = item.get("classes", [])
		var selected := classes.has("sel")
		var more := classes.has("mas")
		var important := classes.has("importante")
		var color := _color(classes, Color.WHITE if selected else Color("e3c597"))
		if important:
			_gap(_options, 3)
		var row := _add(PanelContainer.new(), _options, "Option" + str(index)) as PanelContainer
		var background := Color.TRANSPARENT
		if more:
			background = Color("1e1c19")
		if selected:
			background = Color("39342f")
		if important:
			background = Color("31291a")
		var style := _box(background)
		style.set_border_width_all(1 if important else 0)
		style.border_width_left = 3 if selected else 1 if important else 0
		style.border_width_top = 1
		style.border_width_bottom = 1 if important or more else 0
		style.border_color = color if selected else Color("a68e4d") if important else Color("aa855c") if more else Color("ffffff14")
		style.content_margin_left = 10
		style.content_margin_right = 7
		style.content_margin_top = 5 if important or more else 3
		style.content_margin_bottom = style.content_margin_top
		row.add_theme_stylebox_override("panel", style)
		var label := _label(row, "OptionText", str(item.get("text", "")), _mono_more if more else _mono, _choice_size, color)
		label.add_theme_constant_override("line_spacing", 4)
		_choice_labels.append(label)
		if more or important:
			_gap(_options, 4)
		if selected and index > 0:
			_selected = row


func _layout() -> void:
	if not visible:
		return
	var narrow := size.x <= 620
	var door := _mode == Mode.PORCHE
	var home := _mode == Mode.CASA and not narrow
	var tv := _mode == Mode.TV
	_background.set_shader_parameter("mode", Mode.BASE if narrow and _mode == Mode.CASA else _mode)
	var gap := size.y * 0.01 if narrow else size.x * 0.05
	var lens_size := minf(size.y * 0.26, size.x * 0.42) if narrow else minf(size.x * 0.36, size.y * 0.69)
	var width := minf(size.x * 0.90, 590)
	if home:
		width = minf(size.x * 0.48, 620)
	elif door and not narrow:
		width = minf(width, size.x * 0.90 - gap - lens_size)
	var padding := clampf(size.x * 0.024, 12, 36) + (9 if tv else 0)
	var line_size := roundi(clampf(size.x * 0.0142, 15, 22))
	_line.add_theme_font_size_override("normal_font_size", line_size)
	_line.add_theme_constant_override("line_separation", roundi(line_size * 0.2))
	_status.add_theme_font_size_override("font_size", roundi(clampf(size.x * 0.01, 13, 17)))
	var new_who_size := roundi(clampf(size.x * 0.03, 22, 39))
	if _who_size != new_who_size:
		_who_size = new_who_size
		_who.add_theme_font_size_override("normal_font_size", _who_size)
		_speaker()
	var new_choice_size := roundi(clampf(size.x * 0.01, 12, 17))
	if _choice_size != new_choice_size:
		_choice_size = new_choice_size
		for label in _choice_labels:
			label.add_theme_font_size_override("font_size", _choice_size)
		if _heading != null:
			_heading.add_theme_font_size_override("font_size", roundi(_choice_size * 0.94))
		_selection_changed = true
		_restore_scroll()
	var article_max := size.y * (0.64 if door and narrow else 0.91)
	var header := _channel.get_combined_minimum_size().y + _who.get_combined_minimum_size().y + (1 if tv else 0)
	var status_height := _status.get_combined_minimum_size().y if _status.visible else 0.0
	var fixed := header + status_height + 25.0 + padding * 2.0 + (2 if not tv else 0)
	var minimum_line := ceilf(line_size * 1.42)
	var option_limit := minf(size.y * (0.23 if door and narrow else 0.34), maxf(0, article_max - fixed - minimum_line))
	var option_height := minf(option_limit, _options.get_combined_minimum_size().y)
	var line_height := clampf(_line.get_combined_minimum_size().y, minimum_line, maxf(minimum_line, article_max - fixed - option_height))
	_line_scroll.custom_minimum_size.y = line_height
	_options_scroll.custom_minimum_size.y = option_height
	var height := fixed + line_height + option_height
	_content.position = Vector2(padding, padding + (0 if tv else 2))
	_content.size = Vector2(maxf(1, width - padding * 2), 0)
	_article.size = Vector2(width, height)
	if tv:
		(_scan.material as ShaderMaterial).set_shader_parameter("extent", _article.size - Vector2(18, 18))
	if door:
		_lens.size = Vector2(lens_size, lens_size)
		var radius := roundi(lens_size / 2)
		if _lens_style.corner_radius_top_left != radius:
			_lens_style.set_corner_radius_all(radius)
		if narrow:
			var top := (size.y - height - lens_size - gap) / 2.0
			_lens.position = Vector2((size.x - lens_size) / 2.0, top)
			_article.position = Vector2((size.x - width) / 2.0, top + lens_size + gap)
		else:
			var left := (size.x - width - lens_size - gap) / 2.0
			_lens.position = Vector2(left, (size.y - lens_size) / 2.0)
			_article.position = Vector2(left + lens_size + gap, (size.y - height) / 2.0)
	elif home:
		_article.position = Vector2(size.x * 0.97 - width, (size.y - height) / 2.0)
	elif tv:
		_article.position = (size - _article.size) / 2.0
	else:
		_article.position = Vector2((size.x - width) / 2.0, size.y * 0.96 - height)


func _restore_scroll() -> void:
	if _restore_queued:
		return
	_restore_queued = true
	# Wait for the width-dependent wrapping and the scrollbar ranges to settle.
	await get_tree().process_frame
	await get_tree().process_frame
	_restore_queued = false
	if not is_visible_in_tree():
		return
	if _line_target >= 0:
		_line_scroll.scroll_vertical = _line_target
		_line_target = -1
	if _selection_changed:
		if _selected == null:
			_options_scroll.scroll_vertical = 0
		else:
			_options_scroll.ensure_control_visible(_selected)
		_selection_changed = false


func _text(nodes: Dictionary, id: String) -> String:
	return str(nodes.get(id, {}).get("text", ""))


func _color(classes: Array, fallback: Color) -> Color:
	for category in CHOICE_COLORS:
		if classes.has(category):
			return CHOICE_COLORS[category]
	return fallback


func _add(control: Control, parent: Node, id: String) -> Control:
	control.name = id
	control.mouse_filter = MOUSE_FILTER_IGNORE
	parent.add_child(control)
	return control


func _column(parent: Node, id: String) -> VBoxContainer:
	var column := _add(VBoxContainer.new(), parent, id) as VBoxContainer
	column.add_theme_constant_override("separation", 0)
	return column


func _gap(parent: Node, height: float) -> void:
	var gap := _add(Control.new(), parent, "Gap")
	gap.custom_minimum_size.y = height


func _label(parent: Node, id: String, text: String, font: Font, font_size: int, color: Color) -> Label:
	var label := _add(Label.new(), parent, id) as Label
	label.text = text
	label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	label.add_theme_font_override("font", font)
	label.add_theme_font_size_override("font_size", font_size)
	label.add_theme_color_override("font_color", color)
	return label


func _rich(parent: Node, id: String, font: Font, font_size: int) -> RichTextLabel:
	var rich := _add(RichTextLabel.new(), parent, id) as RichTextLabel
	rich.fit_content = true
	rich.scroll_active = false
	rich.size_flags_horizontal = SIZE_EXPAND_FILL
	rich.add_theme_font_override("normal_font", font)
	rich.add_theme_font_size_override("normal_font_size", font_size)
	rich.add_theme_color_override("default_color", PAPER)
	return rich


func _scroll(parent: Node, id: String) -> ScrollContainer:
	var scroll := _add(ScrollContainer.new(), parent, id) as ScrollContainer
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	var bar := scroll.get_v_scroll_bar()
	bar.mouse_filter = MOUSE_FILTER_IGNORE
	bar.focus_mode = FOCUS_NONE
	var track := _box(Color("292421"))
	track.content_margin_left = 3
	track.content_margin_right = 3
	var thumb := _box(Color("b78a54"))
	thumb.set_corner_radius_all(2)
	bar.add_theme_stylebox_override("scroll", track)
	bar.add_theme_stylebox_override("grabber", thumb)
	return scroll


func _box(color: Color) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = color
	return style


func _paint(parent: Node, uniforms: String, fragment: String) -> ColorRect:
	var rect := _add(ColorRect.new(), parent, "Backdrop") as ColorRect
	rect.set_anchors_and_offsets_preset(PRESET_FULL_RECT)
	rect.material = _material(uniforms, fragment)
	return rect


func _material(uniforms: String, fragment: String) -> ShaderMaterial:
	var shader := Shader.new()
	shader.code = "shader_type canvas_item; render_mode unshaded; " + uniforms + "\nvoid fragment() {\n" + fragment + "\n}"
	var material := ShaderMaterial.new()
	material.shader = shader
	return material
