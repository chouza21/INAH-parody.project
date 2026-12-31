extends SceneTree

var failures: int = 0
var events: Array[Dictionary] = []
var ui: CanvasLayer


func _initialize() -> void:
	call_deferred("_run")


func _check(ok: bool, message: String) -> void:
	if not ok:
		failures += 1
		printerr("FAIL: ", message)


func _find(id: String) -> Node:
	return ui.find_child(id, true, false)


func _run() -> void:
	if not ResourceLoader.exists("res://native/ui.gd"):
		_check(false, "native CanvasLayer UI has not been implemented")
		quit(1)
		return
	root.size = Vector2i(1280, 720)
	ui = load("res://native/ui.gd").new()
	root.add_child(ui)
	ui.request.connect(func(event: Dictionary) -> void: events.append(event))
	await _menu_and_reset()
	await _hud_and_end()
	await _audio_settings()
	await _dialogue()
	if failures == 0:
		print("NATIVE_UI_TEST_OK")
	quit(int(failures > 0))


func _menu_and_reset() -> void:
	ui.apply_ui({"locked": false, "nodes": {
		"menu": {"hidden": false}, "hud": {"hidden": true},
		"version": {"text": "Pausa   /   Día 2"},
		"start": {"text": "Continuar", "disabled": true},
		"reset": {"text": "Nueva partida", "hidden": false},
	}, "audioSettings": {}})
	await process_frame
	var start := _find("start") as Button
	var reset := _find("reset") as Button
	_check((_find("menu") as Control).is_visible_in_tree() and start.text == "CONTINUAR", "worker pause frame shows original menu label")
	_check(start.disabled, "loading disables start")
	ui.apply_ui({"locked": false, "nodes": {"start": {"text": "Continuar"}, "reset": {"hidden": false}}, "audioSettings": {}})
	await _click(start)
	_check(events == [{"kind": "button", "id": "start"}], "native click sends original start ID")
	await _click(reset)
	var confirm := _find("resetConfirm") as ConfirmationDialog
	_check(confirm.visible and events.size() == 1, "reset asks before sending the worker event")
	confirm.confirmed.emit()
	confirm.hide()
	_check(events.size() == 2 and events.back() == {"kind": "button", "id": "reset"}, "accepted reset sends original reset ID")


func _hud_and_end() -> void:
	ui.apply_ui({"locked": true, "effects": {"dizzy": true}, "nodes": {
		"menu": {"hidden": true}, "hud": {"hidden": false},
		"caption": {"text": "[E] Mirar por la mirilla"}, "notice": {"text": "Llaman a la puerta."},
		"day": {"text": "NOCHE 2"}, "saldo": {"text": "$10"},
		"chapter063": {"text": "CAPÍTULO 2 · LA REFORMA"}, "encargo062": {"text": "Encargo de Isma · Tele"},
		"energy": {"style": {"width": "42.5%"}}, "black": {"style": {"opacity": "0.4"}},
		"revolver061": {"hidden": false, "text": "2 BALAS · CARGANDO", "progress": 0.6, "progressHidden": false},
	}, "audioSettings": {}})
	await process_frame
	var hud := _find("hud") as Control
	var dizzy := _find("Dizziness") as ColorRect
	_check(dizzy != null and dizzy.is_visible_in_tree() and dizzy.material is ShaderMaterial and dizzy.z_index < hud.z_index, "drunkenness affects the scene but not the HUD")
	_check(hud != null and hud.is_visible_in_tree(), "gameplay shows HUD")
	if hud != null:
		_check((_find("caption") as Label).text == "[E] Mirar por la mirilla", "caption uses original worker text")
		_check((_find("notice") as Label).text == "Llaman a la puerta.", "notice uses original worker text")
		_check((_find("encargo062") as Label).text == "Encargo de Isma · Tele", "quest HUD reads worker text")
		_check(is_equal_approx((_find("energy") as ProgressBar).value, 42.5), "energy percentage respects fractional width")
		_check(is_equal_approx((_find("black") as ColorRect).color.a, 0.4), "cinematic black overlay uses worker opacity")
		var reload_bar := _find("ReloadProgress") as ProgressBar
		_check(reload_bar.is_visible_in_tree() and is_equal_approx(reload_bar.value, 0.6), "reload progress is shown at worker fraction")
		_check((_find("RevolverText") as Label).text == "2 BALAS · CARGANDO", "revolver displays worker status")
		ui.apply_ui({"locked": true, "nodes": {
			"menu": {"hidden": true}, "hud": {"hidden": false},
			"caption": {"text": "[E] Ver las noticias", "style": {"top": "79%"}},
			"chapter063": {"text": "", "hidden": false},
			"revolver061": {"hidden": false, "text": "2 BALAS", "progressHidden": true},
		}, "audioSettings": {}})
		await process_frame
		var caption := _find("caption") as Label
		_check(absf(caption.position.y - root.size.y * 0.79) < 1.0, "television caption respects the worker's lowered placement")
		_check(not (_find("chapter063") as Label).visible, "blank chapter does not reserve a phantom HUD row")
		_check(not reload_bar.is_visible_in_tree(), "revolver progress hides outside reload")
		_check(dizzy != null and not dizzy.visible, "dizziness shader clears with the gameplay state")

	ui.apply_ui({"locked": false, "nodes": {
		"menu": {"hidden": true}, "hud": {"hidden": true}, "end": {"hidden": false},
		"lastnight": {"text": "NOCHE 8"}, "endTitle": {"text": "GAME OVER — INTOXICACIÓN"},
		"endDetail": {"text": "El cuerpo no resistió dos días seguidos bebiendo hasta perder el conocimiento."},
	}, "audioSettings": {}})
	await process_frame
	var end := _find("end") as Control
	_check(end != null and end.is_visible_in_tree(), "game over screen appears")
	if end != null:
		_check((_find("endTitle") as Label).text == "GAME OVER — INTOXICACIÓN", "game over uses original case-specific title")
		await _click(_find("retryDay") as Button)
		await _click(_find("again") as Button)
		_check(events.slice(-2) == [{"kind": "button", "id": "retryDay"}, {"kind": "button", "id": "again"}], "end buttons send the original worker IDs")


func _audio_settings() -> void:
	events.clear()
	var state := {"locked": false, "nodes": {"menu": {"hidden": false}}, "audioSettings": {
		"voz": {"volumen": 77, "silencio": false}, "musica": {"volumen": 31, "silencio": true},
	}}
	ui.apply_ui(state)
	await _click(_find("OpenSettings") as Button)
	var voz := _find("vozVolume") as HSlider
	var musica_mute := _find("musicaMute") as CheckBox
	_check(voz != null and musica_mute != null, "menu includes original audio settings")
	if voz == null or musica_mute == null:
		return
	_check(is_equal_approx(voz.value, 77.0) and musica_mute.button_pressed and events.is_empty(), "audio values mirror the worker without generating input")
	await _click(musica_mute)
	_check(events == [{"kind": "audio", "channel": "musica", "volume": 31, "muted": false}], "mute control sends current original music volume and mute state")
	await _click(voz)
	_check(events.size() == 2 and events.back() == {"kind": "audio", "channel": "voz", "volume": roundi(voz.value), "muted": false}, "mouse slider sends new voice volume and mute state")
	var current_volume := voz.value
	ui.apply_ui(state)
	_check(is_equal_approx(voz.value, current_volume), "older in-flight worker snapshot does not undo a slider change")
	state.audioSettings.voz.volumen = roundi(current_volume)
	ui.apply_ui(state)
	state.audioSettings.voz.volumen = 87
	ui.apply_ui(state)
	_check(is_equal_approx(voz.value, 87.0), "confirmed slider write restores normal worker synchronization")
	await _click(_find("CloseSettings") as Button)


func _dialogue() -> void:
	var image := Image.create_empty(2, 2, false, Image.FORMAT_RGBA8)
	image.fill(Color.TRANSPARENT)
	image.set_pixel(1, 1, Color(1, 0, 0, 0.5))
	var entries: Array = []
	for i in range(25):
		entries.append({"text": str(i) + "　Pregunta", "classes": ["gris"]})
	entries[-1] = {"text": "·　Irse", "classes": ["sel", "amarillo", "importante"]}
	var nodes := {"menu": {"hidden": true}, "talk": {"hidden": false, "classes": ["casa"]},
		"channel": {"text": "En casa   /   Día 2"}, "who": {"text": "Pablo (yapping alert: este personaje habla MUCHO)"},
		"line": {"text": "Primera frase.\n" + "Detalle\n".repeat(80) + "Última frase.", "items": [{"text": "Detalle", "classes": ["verde"]}]},
		"options": {"items": entries}, "avisoCharla": {"text": "Has escuchado todas las conversaciones nuevas disponibles."},
		"portrait": {"src": "data:image/png;base64," + Marshalls.raw_to_base64(image.save_png_to_buffer())},
	}
	ui.apply_ui({"locked": true, "nodes": nodes, "audioSettings": {}})
	await _settle()
	var talk := _find("talk") as Control
	_check(talk != null and talk.is_visible_in_tree(), "dialogue panel is visible")
	if talk == null:
		return
	var panel := _find("TalkArticle") as Panel
	var lens := _find("lens") as Control
	var portrait := _find("portrait") as TextureRect
	var line_scroll := _find("LineScroll") as ScrollContainer
	var options := _find("options") as ScrollContainer
	var selected := _find("Option24") as PanelContainer
	_check(panel.position.x + panel.size.x / 2.0 > root.size.x * 0.7 and not lens.is_visible_in_tree(), "desktop in-house dialogue sits on the right, without lens")
	_check((_find("avisoCharla") as Label).text.begins_with("Has escuchado"), "dialogue status uses worker text")
	_check((_find("line") as RichTextLabel).get_parsed_text().ends_with("Última frase."), "styled line preserves original text")
	_check(options.scroll_vertical > 0 and selected.get_theme_stylebox("panel").border_color == Color("f7d95a"), "keyboard selection scrolls into view and takes the original category color")
	ui.scroll_dialogue(1)
	_check(line_scroll.scroll_vertical > 0, "native PageDown route scrolls the original dialogue line")
	ui.apply_ui({"locked": true, "nodes": nodes, "audioSettings": {}})
	_check(line_scroll.scroll_vertical > 0, "unchanged snapshots retain dialogue scroll")
	ui.scroll_dialogue(-1)
	_check(line_scroll.scroll_vertical == 0, "native PageUp route reverses the scroll")
	var previous_events := events.size()
	await _click(selected)
	_check(events.size() == previous_events, "gameplay dialogue is keyboard-only")
	nodes.talk.classes = ["porche"]
	nodes.channel.text = "Mirilla   /   Noche 2"
	nodes.portrait.erase("src")
	ui.apply_ui({"locked": true, "nodes": nodes, "audioSettings": {}})
	await _settle()
	_check(lens.is_visible_in_tree() and panel.position.x > lens.position.x + lens.size.x, "desktop peephole pairs portrait on left and text on right")
	_check(portrait.texture != null and portrait.texture.get_image().get_pixel(0, 0).a == 0, "portrait texture retains PNG alpha when src is omitted")
	root.size = Vector2i(430, 760)
	await _settle()
	_check(panel.position.y >= lens.position.y + lens.size.y and options.size.y <= root.size.y * 0.23 + 1, "narrow peephole stacks and caps options")
	nodes.portrait.src = ""
	nodes.talk.classes = ["tv"]
	nodes.channel.text = "INVENTARIO    /    $10"
	nodes.who.text = "Objetos personales"
	nodes.line = {"text": "No llevas objetos.\n\nMunición: 0"}
	nodes.options = {"text": "1 / 3    ·    Enter   Continuar"}
	nodes.avisoCharla.text = ""
	ui.apply_ui({"locked": true, "nodes": nodes, "audioSettings": {}})
	await _settle()
	_check(portrait.texture == null and not lens.is_visible_in_tree(), "explicit empty src clears portrait")
	_check((_find("channel") as Label).text.begins_with("INVENTARIO"), "inventory displays original channel through TV dialogue")
	_check((_find("ProgressPrompt") as Label).text == nodes.options.text, "line sequence keeps the original Enter prompt")
	_check(line_scroll.scroll_vertical == 0 and not (_find("avisoCharla") as Label).is_visible_in_tree(), "new dialogue line resets scroll and empty status is hidden")


func _settle() -> void:
	for i in range(5):
		await process_frame


func _click(control: Control) -> void:
	await process_frame
	var position := control.get_global_rect().get_center()
	for down in [true, false]:
		var event := InputEventMouseButton.new()
		event.button_index = MOUSE_BUTTON_LEFT
		event.pressed = down
		event.position = position
		event.global_position = position
		root.push_input(event)
	await process_frame
