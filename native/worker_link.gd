extends Node
## Owns one local simulation child and exchanges newline-delimited UTF-8 JSON.
signal message(value: Dictionary)
signal failed(reason: String)

const CHUNK := 256 * 1024
const MAX_FRAME := 160 * 1024 * 1024
var _pid: int = -1
var _stdio: FileAccess
var _stderr: FileAccess
var _buffer := PackedByteArray()
var _scan: int = 0
var _diagnostics := ""

func launch(entry: String, data_dir: String) -> bool:
	if _pid >= 0 or not FileAccess.file_exists(entry):
		return false
	var executable := OS.get_environment("LA_CASA_NODE")
	var args := PackedStringArray([entry, data_dir])
	if executable.is_empty():
		executable = "/usr/bin/env"
		args.insert(0, "node")
	var child := OS.execute_with_pipe(executable, args, false)
	if child.is_empty():
		return false
	_stdio = child.get("stdio") as FileAccess
	_stderr = child.get("stderr") as FileAccess
	_pid = int(child.get("pid", -1))
	if _stdio == null or _pid < 0:
		shutdown()
		return false
	set_process(true)
	return true

func send(value: Dictionary) -> bool:
	if _stdio == null or _pid < 0:
		return false
	var bytes := (JSON.stringify(value) + "\n").to_utf8_buffer()
	if not _stdio.store_buffer(bytes):
		_fail("Couldn't write to the simulation pipe")
		return false
	_stdio.flush()
	return true

func shutdown() -> void:
	set_process(false)
	_stdio = null
	_stderr = null
	_buffer.clear()
	_scan = 0
	if _pid >= 0 and OS.is_process_running(_pid):
		OS.kill(_pid)
	_pid = -1

func _process(_delta: float) -> void:
	if _pid < 0 or _stdio == null:
		return
	if _stderr != null:
		var diagnostics := _stderr.get_buffer(16384)
		if not diagnostics.is_empty():
			_diagnostics = (_diagnostics + diagnostics.get_string_from_utf8()).right(10000)
	for _attempt in 32:
		var data := _stdio.get_buffer(CHUNK)
		if data.is_empty():
			break
		_buffer.append_array(data)
		if _buffer.size() > MAX_FRAME:
			_fail("Simulation frame exceeded 160 MiB")
			return
		while true:
			var end := _buffer.find(10, _scan)
			if end < 0:
				_scan = _buffer.size()
				break
			var line := _buffer.slice(0, end).get_string_from_utf8()
			_buffer = _buffer.slice(end + 1)
			_scan = 0
			if line.is_empty():
				continue
			var decoded: Variant = JSON.parse_string(line)
			if not decoded is Dictionary:
				_fail("Simulation sent invalid JSON")
				return
			message.emit(decoded)
			if _pid < 0 or _stdio == null:
				return
	if not OS.is_process_running(_pid):
		var exit_code := OS.get_process_exit_code(_pid)
		_fail("Simulation exited (%d)%s" % [exit_code, "" if _diagnostics.is_empty() else ":\n" + _diagnostics])

func _fail(reason: String) -> void:
	shutdown()
	failed.emit(reason)

func _exit_tree() -> void:
	shutdown()
