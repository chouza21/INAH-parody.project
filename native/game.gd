extends Node
## Native frontend controller. The worker remains authoritative for all game rules.

const DesktopSettings := preload("res://native/settings.gd")
const KEY_CODES := {
	KEY_W: "KeyW", KEY_A: "KeyA", KEY_S: "KeyS", KEY_D: "KeyD",
	KEY_E: "KeyE", KEY_I: "KeyI", KEY_N: "KeyN", KEY_R: "KeyR",
	KEY_UP: "ArrowUp", KEY_DOWN: "ArrowDown", KEY_LEFT: "ArrowLeft", KEY_RIGHT: "ArrowRight",
	KEY_ENTER: "Enter", KEY_KP_ENTER: "NumpadEnter", KEY_ESCAPE: "Escape", KEY_SHIFT: "ShiftLeft",
	KEY_PAGEUP: "PageUp", KEY_PAGEDOWN: "PageDown",
	KEY_SPACE: "Space", KEY_TAB: "Tab", KEY_BACKSPACE: "Backspace",
}

@onready var _world: Node = $World
@onready var _ui: CanvasLayer = $UI
@onready var _audio: Node = $Audio
@onready var _link: Node = $Worker
var phase := "loading"
var failure := ""
var last_model := {}
var last_ui := {}
var capture_platform_mouse := true
var _settings: Node
var _events: Array[Dictionary] = []
var _worker_ready := false
var _pending := false
var _delta := 0.0
var _locked := false
var _label: Label
var _overlay: CanvasLayer
var _wait_time := 0.0

func _ready() -> void:
	_loading_overlay()
	_settings = DesktopSettings.new()
	add_child(_settings)
	_settings.changed.connect(_ui.apply_preferences)
	_ui.settings_command.connect(_settings.command)
	_settings.load_preferences()
	# Drain replies before deciding whether this render frame can send a new tick.
	_link.process_priority = -1
	_link.message.connect(_on_message)
	_link.failed.connect(_on_failed)
	_ui.request.connect(queue_event)
	var entry := ProjectSettings.globalize_path("res://runtime/worker.mjs")
	var saves := ProjectSettings.globalize_path("user://progress")
	if not _link.launch(entry, saves):
		_on_failed("No se pudo iniciar el motor de juego. Hace falta Node.js 22.15 o posterior y runtime/node_modules (npm ci).")

func queue_event(event: Dictionary) -> void:
	if phase == "failed":
		return
	if event.get("kind") == "mouse" and not _events.is_empty() and _events[-1].get("kind") == "mouse":
		_events[-1]["dx"] += event["dx"]
		_events[-1]["dy"] += event["dy"]
		return
	_events.append(event)

func _input(event: InputEvent) -> void:
	if not _locked or phase != "playing":
		return
	if event is InputEventKey:
		var code: Key = event.physical_keycode if event.physical_keycode != 0 else event.keycode
		var dom_code: String = KEY_CODES.get(code, "")
		if dom_code.is_empty():
			return
		if code == KEY_SHIFT and event.location == KEY_LOCATION_RIGHT:
			dom_code = "ShiftRight"
		if event.pressed and not event.echo and (code == KEY_PAGEUP or code == KEY_PAGEDOWN):
			_ui.scroll_dialogue(1 if code == KEY_PAGEDOWN else -1)
		queue_event({"kind": "key", "code": dom_code, "down": event.pressed, "repeat": event.echo})
		get_viewport().set_input_as_handled()
	elif event is InputEventMouseMotion:
		var sensitivity := float(_settings.values.sensitivity) / 100.0
		queue_event({"kind": "mouse", "dx": event.screen_relative.x * sensitivity, "dy": event.screen_relative.y * sensitivity})
		get_viewport().set_input_as_handled()
	elif event is InputEventMouseButton and event.pressed:
		var mouse_buttons := {MOUSE_BUTTON_LEFT: 0, MOUSE_BUTTON_MIDDLE: 1, MOUSE_BUTTON_RIGHT: 2}
		if mouse_buttons.has(event.button_index):
			queue_event({"kind": "mouse_button", "button": mouse_buttons[event.button_index]})
			get_viewport().set_input_as_handled()

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT and _locked:
		queue_event({"kind": "focus_lost"})
		_pointer(false)

func _process(delta: float) -> void:
	if phase == "failed":
		return
	_wait_time += delta
	if (phase == "loading" or _pending) and _wait_time > 30.0:
		_on_failed("El motor de juego no respondió en 30 segundos.")
		return
	_delta = minf(_delta + delta, 0.1)
	if not _worker_ready or _pending:
		return
	var size := get_viewport().get_visible_rect().size
	_pending = true
	_wait_time = 0.0
	if not _link.send({"type": "tick", "delta": _delta, "width": maxi(1, int(size.x)), "height": maxi(1, int(size.y)), "input": _events}):
		if phase != "failed":
			_on_failed("No se pudo enviar el siguiente fotograma.")
	_events.clear()
	_delta = 0.0

func _on_message(data: Dictionary) -> void:
	match str(data.get("type", "")):
		"ready":
			_worker_ready = true
			_wait_time = 0.0
		"frame":
			_pending = false
			_wait_time = 0.0
			if data.get("view") is Dictionary:
				_world.apply_view(data["view"])
			if data.get("ui") is Dictionary:
				last_ui = data["ui"]
				_ui.apply_ui(last_ui)
				_pointer(bool(last_ui.get("locked", false)))
			if data.get("model") is Dictionary:
				last_model = data["model"]
			if data.get("audio") is Dictionary:
				_audio.apply_audio(data["audio"])
			if phase == "loading":
				phase = "playing"
				_overlay.hide()
		"error":
			_on_failed(str(data.get("stack", data.get("message", "Error de simulación"))))
		_:
			_on_failed("Respuesta desconocida del motor de juego.")

func _pointer(locked: bool) -> void:
	if locked == _locked:
		return
	_locked = locked
	if capture_platform_mouse and DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED if locked else Input.MOUSE_MODE_VISIBLE

func _loading_overlay() -> void:
	_overlay = CanvasLayer.new()
	_overlay.layer = 100
	add_child(_overlay)
	var back := ColorRect.new()
	_overlay.add_child(back)
	back.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	back.color = Color("151713")
	var center := CenterContainer.new()
	back.add_child(center)
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_label = Label.new()
	_label.text = "LA CASA   /   CARGANDO…"
	_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_label.set_custom_minimum_size(Vector2(640, 0))
	_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	center.add_child(_label)

func _on_failed(reason: String) -> void:
	phase = "failed"
	failure = reason
	_pointer(false)
	_link.shutdown()
	_overlay.show()
	_label.text = "LA CASA   /   ERROR\n\n" + reason.left(1900)
	push_error(reason)

func _exit_tree() -> void:
	_pointer(false)
