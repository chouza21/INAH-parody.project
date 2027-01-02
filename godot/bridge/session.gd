extends RefCounted
## One persistent local Node partida. Call apply() from a single thread.

const REQUEST_TIMEOUT_MS := 1500
const REQUEST_LIMIT := 2 * 1024 * 1024
const RESPONSE_LIMIT := 4 * 1024 * 1024
# Linux PIPE_BUF. Nonblocking writes this size either succeed in full or write nothing;
# on Windows WriteFile blocks until the worker drains the pipe, which it always does.
const WRITE_CHUNK := 4096
const READ_CHUNK := 16384
const STDERR_LIMIT := 4096

var _pid := -1
var _pipe: FileAccess
var _stderr: FileAccess
var _stderr_tail := PackedByteArray()
var _last_state: Dictionary = {}

func apply(op: String, args: Dictionary = {}) -> Dictionary:
	if not _is_json_value(args):
		return _failure("invalid_args", "Arguments must be finite JSON data with string keys.")
	var request := (JSON.stringify({"op": op, "args": args}, "", true, true) + "\n").to_utf8_buffer()
	if request.size() > REQUEST_LIMIT:
		return _failure("request_too_large", "Bridge request exceeds 2 MiB.")
	if _pid < 0:
		if not OS.has_feature("pc"):
			return _failure("unsupported_platform", "This bridge requires a desktop OS (Linux, Windows or macOS).")
		var engine := ProjectSettings.globalize_path("res://bridge/engine.mjs")
		if not FileAccess.file_exists(engine):
			return _failure("missing_engine", "Bridge engine must exist as a loose file: " + engine)
		var node := _node_executable()
		var child := OS.execute_with_pipe(node, PackedStringArray([engine]), false)
		if child.is_empty():
			return _failure("spawn_failed", "Could not launch Node.js (" + node + "). LACASA_NODE can point to a node executable.")
		_pid = child["pid"]
		_pipe = child["stdio"]
		_stderr = child["stderr"]

	var deadline := Time.get_ticks_msec() + REQUEST_TIMEOUT_MS
	var sent := 0
	while sent < request.size():
		var end := mini(sent + WRITE_CHUNK, request.size())
		if _pipe.store_buffer(request.slice(sent, end)):
			sent = end
			continue
		_drain_stderr()
		if not OS.is_process_running(_pid):
			return _transport_failure("worker_exited", "Node stopped while sending a request.")
		if Time.get_ticks_msec() >= deadline:
			return _transport_failure("timeout", "Timed out sending a request to Node.")
		OS.delay_msec(1)

	var incoming := PackedByteArray()
	while true:
		_drain_stderr()
		var available := mini(_pipe.get_length(), READ_CHUNK)
		if available > 0:
			var bytes := _pipe.get_buffer(available)
			var newline := bytes.find(10)
			incoming.append_array(bytes)
			if incoming.size() > RESPONSE_LIMIT:
				return _transport_failure("response_too_large", "Bridge reply exceeds 4 MiB.")
			if newline >= 0:
				if newline != bytes.size() - 1:
					return _transport_failure("invalid_reply", "Unexpected bytes after the bridge reply.")
				return _decode_reply(incoming)
		elif not OS.is_process_running(_pid):
			return _transport_failure("worker_exited", "Node exited without a bridge reply. Is Node.js on PATH?")
		else:
			OS.delay_msec(1)
		if Time.get_ticks_msec() >= deadline:
			return _transport_failure("timeout", "Timed out waiting for a bridge reply.")
	# Unreachable, but required by GDScript's return-path analysis.
	return _transport_failure("invalid_reply", "Bridge reply loop ended unexpectedly.")

## Node executable: LACASA_NODE override, then the runtime bundled in the project
## (Windows ships node.exe under godot/runtime/win-x64), then Node from PATH.
func _node_executable() -> String:
	var override := OS.get_environment("LACASA_NODE")
	if not override.is_empty():
		return override
	var bundled := PackedStringArray()
	if OS.get_name() == "Windows":
		bundled = PackedStringArray(["res://runtime/win-x64/node.exe", "res://runtime/node.exe"])
	else:
		bundled = PackedStringArray(["res://runtime/linux-x64/node", "res://runtime/node"])
	for candidate: String in bundled:
		var absolute := ProjectSettings.globalize_path(candidate)
		if FileAccess.file_exists(absolute):
			return absolute
	return "node.exe" if OS.get_name() == "Windows" else "node"

func close() -> void:
	_stop_worker()
	_last_state = {}

func _notification(what: int) -> void:
	# At PREDELETE, GDScript cannot dispatch other methods on this RefCounted.
	# FileAccess members release their pipes as the script instance is freed.
	if what == NOTIFICATION_PREDELETE and _pid >= 0 and OS.is_process_running(_pid):
		OS.kill(_pid)

func _stop_worker() -> void:
	if _pipe != null:
		_pipe.close()
		_pipe = null
	if _stderr != null:
		_stderr.close()
		_stderr = null
	if _pid >= 0 and OS.is_process_running(_pid):
		OS.kill(_pid)
	_pid = -1
	_stderr_tail.clear()

func _decode_reply(bytes: PackedByteArray) -> Dictionary:
	var parser := JSON.new()
	if parser.parse(bytes.get_string_from_utf8()) != OK:
		return _transport_failure("invalid_reply", "Node emitted invalid JSON.")
	var reply: Variant = parser.data
	if not reply is Dictionary or reply.size() != 3 or not reply.get("ok") is bool or \
		not reply.get("state") is Dictionary or not reply.has("result"):
		return _transport_failure("invalid_reply", "Node emitted an invalid reply envelope.")
	if not reply.state.is_empty():
		_last_state = reply.state.duplicate(true)
	return reply

func _drain_stderr() -> void:
	var available := mini(_stderr.get_length(), READ_CHUNK)
	if available > 0:
		_stderr_tail.append_array(_stderr.get_buffer(available))
		if _stderr_tail.size() > STDERR_LIMIT:
			_stderr_tail = _stderr_tail.slice(_stderr_tail.size() - STDERR_LIMIT)

func _transport_failure(code: String, message: String) -> Dictionary:
	_drain_stderr()
	if not _stderr_tail.is_empty():
		message += " " + _stderr_tail.get_string_from_utf8().strip_edges()
	_stop_worker()
	return _failure(code, message)

func _failure(code: String, message: String) -> Dictionary:
	return {"ok": false, "state": _last_state.duplicate(true), "result": {"code": code, "message": message}}

func _is_json_value(value: Variant, depth := 0) -> bool:
	# Also bounds recursion on cyclic GDScript containers.
	if depth > 64:
		return false
	match typeof(value):
		TYPE_NIL, TYPE_BOOL, TYPE_STRING, TYPE_STRING_NAME:
			return true
		TYPE_INT:
			return value >= -9007199254740991 and value <= 9007199254740991
		TYPE_FLOAT:
			return is_finite(value)
		TYPE_ARRAY:
			for entry: Variant in value:
				if not _is_json_value(entry, depth + 1):
					return false
			return true
		TYPE_DICTIONARY:
			for key: Variant in value:
				if not (key is String or key is StringName) or not _is_json_value(value[key], depth + 1):
					return false
			return true
		_:
			return false
