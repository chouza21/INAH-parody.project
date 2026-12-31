extends Node
## Native desktop preferences. Never edits the JavaScript game save.
signal changed(payload: Dictionary)

const PATH := "user://settings.cfg"
const RESOLUTIONS := {
	"auto": Vector2i.ZERO, "960x540": Vector2i(960, 540), "1280x720": Vector2i(1280, 720),
	"1600x900": Vector2i(1600, 900), "1920x1080": Vector2i(1920, 1080),
	"2560x1440": Vector2i(2560, 1440), "3840x2160": Vector2i(3840, 2160),
}
const DEFAULTS := {"mode": "windowed", "resolution": "auto", "fps": 144, "vsync": true,
	"sensitivity": 100, "show_fps": false}
const CONFIRM_SECONDS := 12.0

var values: Dictionary = DEFAULTS.duplicate()
var _prior: Dictionary = {}
var _prior_display: Dictionary = {}
var _last_window_size: Vector2i
var _last_window_position: Vector2i
var _timer: Timer
var _shown_seconds := 0
var _message := ""

func _ready() -> void:
	_timer = Timer.new()
	_timer.one_shot = true
	_timer.ignore_time_scale = true
	_timer.timeout.connect(command.bind("revert", {}))
	add_child(_timer)
	set_process(false)

func load_preferences() -> void:
	var window := get_tree().root
	_last_window_size = window.size
	_last_window_position = window.position
	var config := ConfigFile.new()
	if config.load(PATH) == OK:
		var saved := {}
		for key: String in DEFAULTS:
			saved[key] = config.get_value("settings", key, DEFAULTS[key])
		values = _normalized(saved)
		if not _fits(values):
			values["resolution"] = "auto"
			_message = "La resolución guardada no cabe en este monitor. Se ha usado la automática."
		_apply_display()
	_apply_live()
	_publish()

func command(action: String, edits: Dictionary) -> void:
	match action:
		"apply":
			if not _prior.is_empty():
				return
			var next := _normalized(edits)
			if not _fits(next):
				_message = "Esa resolución no cabe en una ventana en este monitor. Elige otra o usa pantalla completa."
				_publish(false)
				return
			var display_change: bool = next.mode != values.mode or next.resolution != values.resolution
			if display_change and _has_display():
				_prior = values.duplicate()
				_prior_display = _snapshot_display()
			values = next
			_apply_live()
			if display_change:
				_apply_display()
			if not _prior.is_empty():
				_message = "¿Mantener la nueva configuración de pantalla?"
				_timer.start(CONFIRM_SECONDS)
				_shown_seconds = ceili(CONFIRM_SECONDS)
				set_process(true)
			else:
				_save()
			_publish()
		"keep":
			if _prior.is_empty():
				return
			_finish_preview()
			_save()
			_publish()
		"revert":
			if _prior.is_empty():
				return
			values = _prior.duplicate()
			_restore_display(_prior_display)
			_apply_live()
			_finish_preview()
			_message = "Se ha restaurado la configuración anterior."
			_publish()

func _process(_delta: float) -> void:
	var seconds := ceili(_timer.time_left)
	if seconds != _shown_seconds:
		_shown_seconds = seconds
		_publish(false)

func _finish_preview() -> void:
	_prior.clear()
	_prior_display.clear()
	_timer.stop()
	_shown_seconds = 0
	set_process(false)

func _publish(sync_draft: bool = true) -> void:
	changed.emit({"values": values.duplicate(), "confirming": not _prior.is_empty(),
		"seconds": _shown_seconds, "message": _message, "sync_draft": sync_draft})

func _normalized(source: Dictionary) -> Dictionary:
	var result := DEFAULTS.duplicate()
	if source.get("mode") in ["windowed", "fullscreen"]:
		result.mode = source.mode
	if RESOLUTIONS.has(source.get("resolution")):
		result.resolution = source.resolution
	for key: String in ["vsync", "show_fps"]:
		if source.get(key) is bool:
			result[key] = source[key]
	for key: String in ["fps", "sensitivity"]:
		var val: Variant = source.get(key)
		if val is int or (val is float and is_finite(val)):
			result[key] = clampi(int(val), 30, 144) if key == "fps" else clampi(int(val), 25, 200)
	return result

func _has_display() -> bool:
	return DisplayServer.get_name() != "headless"

func _fits(candidate: Dictionary) -> bool:
	if not _has_display() or candidate.mode != "windowed" or candidate.resolution == "auto":
		return true
	var usable := DisplayServer.screen_get_usable_rect(get_tree().root.current_screen).size
	if usable.x <= 0 or usable.y <= 0:
		return true
	var desired: Vector2i = RESOLUTIONS[candidate.resolution]
	return desired.x <= usable.x and desired.y <= usable.y

func _apply_live() -> void:
	Engine.max_fps = values.fps
	if _has_display():
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_ENABLED if values.vsync else DisplayServer.VSYNC_DISABLED)

func _apply_display() -> void:
	if not _has_display():
		return
	var window := get_tree().root
	var wanted: Vector2i = RESOLUTIONS[values.resolution]
	if values.mode == "fullscreen":
		if window.mode == Window.MODE_WINDOWED or window.mode == Window.MODE_MAXIMIZED:
			_last_window_size = window.size
			_last_window_position = window.position
		window.content_scale_size = wanted
		window.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_KEEP
		window.content_scale_mode = Window.CONTENT_SCALE_MODE_VIEWPORT if wanted != Vector2i.ZERO else Window.CONTENT_SCALE_MODE_DISABLED
		window.mode = Window.MODE_FULLSCREEN
		return
	var was_fullscreen := window.mode == Window.MODE_FULLSCREEN or window.mode == Window.MODE_EXCLUSIVE_FULLSCREEN
	window.mode = Window.MODE_WINDOWED
	window.content_scale_mode = Window.CONTENT_SCALE_MODE_DISABLED
	window.content_scale_size = Vector2i.ZERO
	if wanted == Vector2i.ZERO:
		if was_fullscreen:
			window.size = _last_window_size
			if DisplayServer.get_name().to_lower() != "wayland":
				window.position = _last_window_position
		return
	var usable := DisplayServer.screen_get_usable_rect(window.current_screen)
	window.size = wanted
	if DisplayServer.get_name().to_lower() != "wayland" and usable.size != Vector2i.ZERO:
		window.position = usable.position + (usable.size - wanted) / 2

func _snapshot_display() -> Dictionary:
	var window := get_tree().root
	return {"mode": window.mode, "size": window.size, "position": window.position,
		"scale_mode": window.content_scale_mode, "scale_size": window.content_scale_size,
		"scale_aspect": window.content_scale_aspect, "last_size": _last_window_size, "last_position": _last_window_position}

func _restore_display(previous: Dictionary) -> void:
	if not _has_display():
		return
	var window := get_tree().root
	window.content_scale_mode = previous.scale_mode
	window.content_scale_size = previous.scale_size
	window.content_scale_aspect = previous.scale_aspect
	window.mode = previous.mode
	if previous.mode == Window.MODE_WINDOWED:
		window.size = previous.size
		if DisplayServer.get_name().to_lower() != "wayland":
			window.position = previous.position
	_last_window_size = previous.last_size
	_last_window_position = previous.last_position

func _save() -> void:
	var config := ConfigFile.new()
	for key: String in values:
		config.set_value("settings", key, values[key])
	var temp := PATH + ".tmp"
	var result := config.save(temp)
	if result == OK:
		result = DirAccess.rename_absolute(ProjectSettings.globalize_path(temp), ProjectSettings.globalize_path(PATH))
	_message = "Ajustes guardados." if result == OK else "Ajustes aplicados, pero no se han podido guardar."
