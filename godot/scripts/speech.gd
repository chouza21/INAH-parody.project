extends Node
## Speech uses its own worker, so decoding never blocks or resets the game rules.

signal clip_ready(stream: AudioStreamWAV)

const Session := preload("res://bridge/session.gd")

class Decoder extends RefCounted:
	var thread := Thread.new()
	var lock := Mutex.new()
	var wake := Semaphore.new()
	var stopping := false
	var pending: Dictionary = {}
	var completed: Dictionary = {}

	func enqueue(job: Dictionary) -> void:
		if not thread.is_started() and thread.start(run) != OK:
			return
		lock.lock()
		pending = job
		lock.unlock()
		wake.post()

	func clear() -> void:
		lock.lock()
		pending = {}
		completed = {}
		lock.unlock()

	func take() -> Dictionary:
		lock.lock()
		var done := completed
		completed = {}
		lock.unlock()
		return done

	func run() -> void:
		var session := Session.new()
		while true:
			wake.wait()
			lock.lock()
			var stop := stopping
			var job := pending
			pending = {}
			lock.unlock()
			if stop:
				break
			if job.is_empty():
				continue
			var args := {"id": job.id, "text": job.text}
			# Optional stable line key (src/charla.js voice line vozId); omitted when empty so the
			# original two-field voice op shape keeps working.
			if str(job.get("vozId", "")) != "":
				args["vozId"] = str(job.vozId)
			var reply := session.apply("voice", args)
			if reply.get("ok") != true or not reply.get("result") is Dictionary:
				continue
			lock.lock()
			completed = {"serial":job.serial, "clip":reply.result}
			lock.unlock()
		session.close()

	func close() -> void:
		lock.lock()
		stopping = true
		lock.unlock()
		if thread.is_started():
			wake.post()
			thread.wait_to_finish()

var auto_play := true
var _player: AudioStreamPlayer
var _decoder := Decoder.new()
var _serial := 0
var _paused := false

func _ready() -> void:
	_player = AudioStreamPlayer.new()
	add_child(_player)

## request(id, text, voz_id). voz_id is the original 0.8 stable line key (src/charla.js vozId,
## e.g. "VGPUERTA01.01"); empty keeps the 0.7 id|text lookup.
func request(id: String, text: String, voz_id: String = "") -> void:
	silence()
	if not id.is_empty() and not text.is_empty():
		_decoder.enqueue({"id":id, "text":text, "vozId":voz_id, "serial":_serial})

func silence() -> void:
	_serial += 1
	_decoder.clear()
	_player.stop()

func set_level(percent: float, muted: bool) -> void:
	var gain := 0.00001 if muted else maxf(0.00001, percent * 0.01 * 0.56)
	_player.volume_db = linear_to_db(gain)

func set_paused(paused: bool) -> void:
	_paused = paused
	_player.stream_paused = paused

func _process(_delta: float) -> void:
	var done := _decoder.take()
	if done.is_empty() or done.serial != _serial:
		return
	var clip: Dictionary = done.clip
	if clip.get("format") != "s16le":
		return
	var data := Marshalls.base64_to_raw(str(clip.get("base64", "")))
	if data.is_empty() or data.size() % 2 != 0:
		return
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = int(clip.rate)
	stream.data = data
	clip_ready.emit(stream)
	if auto_play:
		_player.stream = stream
		_player.play()
		_player.stream_paused = _paused

func _exit_tree() -> void:
	_decoder.close()
