extends Node
## Native La Casa v0.8 audio.
##
## Synthesizes the original src/sonido.js AudioCasa.fx recipes, the terrorVista07.js efecto() recipes
## and the anomaliasVista07.js ruido() sounds, drives the ambient layer of AudioCasa.update(), and plays
## the original synthesized PCM scores (src/sonido07.js + src/sonidoViego08.js) requested from the
## Node bridge plus the local mp3 score tracks from local-media/musica/*.mp3.
##
## Recipes use the browser event shape [frequency, gain, lowpass, delay, duration, endFrequency] of
## AudioCasa.source(hz, vol, filter, time, len, end): frequency > 0 is a sine with an exponential bend
## towards endFrequency (0 = constant); frequency == 0 is white noise, lowpass > 0 selects the filter
## cutoff in Hz. Like scripts/foley.gd, buffers are 24 kHz 16-bit mono with the browser bus gain 0.56
## baked in; the browser's AudioContext rate only changes buffer length resolution.
##
## Score playback mirrors src/sonido.js tema() + src/musica.js cambiar():
##   1. synthesized originals (THEME_IDS) go through the bridge worker as s16le PCM;
##   2. otherwise ids listed in window.temasCasa (local-media/ost.js) play their mp3;
##   3. anything else is a no-op (the scene id is still recorded, like this.escena = key).
## Level 0.39 for original scores, 0.24 for viego, 0.28 for viegoRomantico (which does not loop and
## on finish switches to 'viego' while keeping the requested scene) and 0.32 for local mp3 tracks.
##
## MP3 asset decision: local-media/musica holds ~100 MB of read-only source media that must stay in
## sync with the browser build, so it is NOT copied into godot/assets/music. _load_mp3() reads the
## bytes directly from res://../local-media/musica/<id>.mp3 (with an optional res://assets/music/
## override first, should an exporter ever populate it). No exporter/--check tool is shipped.

signal tema_ready(id: String, stream: AudioStreamWAV)

const Session := preload("res://bridge/session.gd")

const RATE := 24000
const MIX_GAIN := 0.56
const BUS_GAIN := 0.56
const THEME_RATE := 22050
# musica.js cambiar() start gain inside musicGain (ajustes.musica) -> musicDuck (1) -> bus (0.56).
const THEME_GAIN := 0.39
const VIEGO_GAINS := {"viego": 0.24, "viegoRomantico": 0.28}
const LOCAL_GAIN := 0.32
const MUSIC_DEFAULT := 24.0
const VOICE_DEFAULT := 100.0
const VOICE_GAIN := 0.56  # Owned by speech.gd; kept here only to mirror ajustes and its 0.56 bus.
const BRIDGE_OP := "audio_theme"

const FX_KEYS := ["teleRota", "ecoRitual", "arrastre", "balas", "carga", "disparo", "atrapado", "door", "can"]
const STEP_KEYS := ["tile", "wood"]
const EFFECT_KEYS := ["puerta07", "respiracion07", "crujido07", "impacto07", "pasos07", "pulso07", "reloj07",
	"interferencia07", "reforma07", "atasco07", "destello08"]
const RUIDO_KEYS := ["eco", "telefono", "pasos"]
const THEME_IDS := ["persecucion07", "muerte07-astolfo", "muerte07-pablo", "muerte07-switchboy",
	"muerte07-isma", "viego", "viegoRomantico"]
# window.temasCasa from local-media/ost.js (same order); asserted against the source file in tests.
const LOCAL_TRACK_IDS := ["dia", "noche", "final", "monoco", "astolfo", "gabri", "isma", "juan", "pablo",
	"switchboy", "persecucion"]

# [frequency, gain, lowpass, delay, duration, endFrequency]; identical to godot/bridge/audio.mjs.
const FX_RECIPES := {
	"teleRota": [[62, 0.13, 0, 0, 0.15, 36], [0, 0.35, 500, 0.16, 0.34, 0], [0, 0.26, 4100, 0.25, 0.28, 0]],
	"ecoRitual": [[0, 0.15, 170, 0, 0.17, 0], [0, 0.29, 230, 0.39, 0.2, 0]],
	"arrastre": [[0, 0.27, 140, 0, 0.33, 0], [49, 0.11, 0, 0, 0.22, 31],
		[0, 0.27, 198, 0.18, 0.33, 0], [58, 0.11, 0, 0.18, 0.22, 34],
		[0, 0.27, 256, 0.36, 0.33, 0], [67, 0.11, 0, 0.36, 0.22, 37],
		[0, 0.27, 314, 0.54, 0.33, 0], [76, 0.11, 0, 0.54, 0.22, 40],
		[0, 0.27, 372, 0.72, 0.33, 0], [85, 0.11, 0, 0.72, 0.22, 43],
		[115, 0.19, 0, 0.79, 0.38, 26], [0, 0.14, 2600, 0.54, 0.42, 0]],
	"balas": [[940, 0.105, 0, 0, 0.091, 730], [0, 0.09, 2200, 0, 0.05, 0],
		[1137, 0.105, 0, 0.086, 0.091, 860], [0, 0.09, 2200, 0.086, 0.05, 0],
		[1334, 0.105, 0, 0.172, 0.091, 990], [0, 0.09, 2200, 0.172, 0.05, 0],
		[1531, 0.105, 0, 0.258, 0.091, 1120], [0, 0.09, 2200, 0.258, 0.05, 0],
		[1728, 0.105, 0, 0.344, 0.091, 1250], [0, 0.09, 2200, 0.344, 0.05, 0]],
	"carga": [[940, 0.105, 0, 0, 0.091, 730], [0, 0.09, 2200, 0, 0.05, 0],
		[1137, 0.105, 0, 0.086, 0.091, 860], [0, 0.09, 2200, 0.086, 0.05, 0]],
	"disparo": [[0, 0.58, 1900, 0, 0.21, 0], [101, 0.32, 0, 0, 0.31, 28], [0, 0.16, 220, 0.18, 0.4, 0]],
	"atrapado": [[0, 0.58, 490, 0, 0.21, 0], [101, 0.32, 0, 0, 0.31, 28], [0, 0.16, 220, 0.18, 0.4, 0]],
	"door": [[112, 0.14, 0, 0, 0.26, 46], [0, 0.13, 720, 0, 0.32, 0]],
	"can": [[1650, 0.052, 0, 0, 0.063, 790], [0, 0.175, 6400, 0.045, 0.56, 0],
		[254, 0.075, 0, 0.52, 0.17, 83], [254, 0.075, 0, 0.75, 0.17, 83], [254, 0.075, 0, 0.98, 0.17, 83]],
	# Generic step branch of AudioCasa.fx: a truthy key is tile, a falsy key is wood.
	"tile": [[142, 0.116, 0, 0, 0.16, 39], [0, 0.16, 2400, 0, 0.19, 0]],
	"wood": [[91, 0.116, 0, 0, 0.16, 39], [0, 0.16, 710, 0, 0.19, 0]],
	# llamar(): three double knocks.
	"knock": [[124, 0.54, 0, 0, 0.33, 54], [0, 0.39, 1150, 0, 0.106, 0], [246, 0.135, 0, 0, 0.182, 162],
		[124, 0.54, 0, 0.28, 0.33, 54], [0, 0.39, 1150, 0.28, 0.106, 0], [246, 0.135, 0, 0.28, 0.182, 162],
		[124, 0.54, 0, 0.69, 0.33, 54], [0, 0.39, 1150, 0.69, 0.106, 0], [246, 0.135, 0, 0.69, 0.182, 162]],
}

# terrorVista07.js efecto(sound, clave).
const EFFECT_RECIPES := {
	"puerta07": [[95, 0.14, 0, 0, 0.4, 35], [0, 0.1, 860, 0.15, 0.25, 0]],
	"respiracion07": [[0, 0.14, 820, 0, 0.7, 0], [0, 0.19, 450, 0.72, 1.3, 0]],
	"crujido07": [[223, 0.055, 0, 0, 0.42, 94], [0, 0.12, 520, 0.18, 0.46, 0]],
	"impacto07": [[103, 0.24, 0, 0, 0.55, 26], [0, 0.28, 480, 0, 0.63, 0]],
	"pasos07": [[105, 0.14, 0, 0, 0.18, 42], [105, 0.14, 0, 0.29, 0.18, 42], [105, 0.14, 0, 0.58, 0.18, 42],
		[105, 0.14, 0, 0.87, 0.18, 42], [105, 0.14, 0, 1.16, 0.18, 42]],
	"pulso07": [[64, 0.16, 0, 0, 0.26, 40], [53, 0.13, 0, 0.26, 0.23, 34]],
	"reloj07": [[1210, 0.04, 0, 0, 0.04, 540], [1210, 0.04, 0, 0.309, 0.04, 540],
		[1210, 0.04, 0, 0.596, 0.04, 540], [1210, 0.04, 0, 0.861, 0.04, 540],
		[1210, 0.04, 0, 1.104, 0.04, 540], [1210, 0.04, 0, 1.325, 0.04, 540],
		[1210, 0.04, 0, 1.524, 0.04, 540], [1210, 0.04, 0, 1.701, 0.04, 540],
		[1210, 0.04, 0, 1.856, 0.04, 540], [1210, 0.04, 0, 1.989, 0.04, 540],
		[1210, 0.04, 0, 2.1, 0.04, 540]],
	"interferencia07": [[0, 0.075, 3500, 0, 0.08, 0], [820, 0.026, 0, 0, 0.06, 110],
		[0, 0.075, 3500, 0.09, 0.08, 0], [820, 0.026, 0, 0.09, 0.06, 197],
		[0, 0.075, 3500, 0.18, 0.08, 0], [820, 0.026, 0, 0.18, 0.06, 284],
		[0, 0.075, 3500, 0.27, 0.08, 0], [820, 0.026, 0, 0.27, 0.06, 371],
		[0, 0.075, 3500, 0.36, 0.08, 0], [820, 0.026, 0, 0.36, 0.06, 458]],
	"reforma07": [[0, 0.2, 650, 0, 0.21, 0], [164, 0.14, 0, 0, 0.18, 54],
		[0, 0.2, 650, 0.23, 0.21, 0], [164, 0.14, 0, 0.23, 0.18, 54],
		[0, 0.2, 650, 0.46, 0.21, 0], [164, 0.14, 0, 0.46, 0.18, 54]],
	"atasco07": [[83, 0.08, 0, 0, 0.19, 202], [120, 0.08, 0, 0.17, 0.19, 253],
		[157, 0.08, 0, 0.34, 0.19, 304], [83, 0.08, 0, 0.51, 0.19, 355],
		[120, 0.08, 0, 0.68, 0.19, 202], [157, 0.08, 0, 0.85, 0.19, 253],
		[83, 0.08, 0, 1.02, 0.19, 304]],
	# terrorVista07.js 0.8 katana flash effect.
	"destello08": [[0, 0.23, 1200, 0, 0.37, 0], [704, 0.18, 0, 0.05, 0.22, 214]],
}

# anomaliasVista07.js ruido(sound, player, x, z, tipo). Gains are per unit of the positional
# volume 1 / (1 + dist * 0.21), which this controller multiplies in.
const RUIDO_RECIPES := {
	"eco": [[0, 0.15, 930, 0, 1.4, 0], [0, 0.09, 1450, 0.35, 0.8, 0]],
	"telefono": [[850, 0.058, 0, 0, 0.22, 824.5], [1220, 0.058, 0, 0, 0.22, 1183.4],
		[850, 0.058, 0, 0.08, 0.22, 824.5], [1220, 0.058, 0, 0.08, 0.22, 1183.4],
		[850, 0.058, 0, 0.16, 0.22, 824.5], [1220, 0.058, 0, 0.16, 0.22, 1183.4],
		[850, 0.058, 0, 0.24, 0.22, 824.5], [1220, 0.058, 0, 0.24, 0.22, 1183.4],
		[850, 0.058, 0, 0.32, 0.22, 824.5], [1220, 0.058, 0, 0.32, 0.22, 1183.4],
		[850, 0.058, 0, 0.4, 0.22, 824.5], [1220, 0.058, 0, 0.4, 0.22, 1183.4]],
	"pasos": [[0, 0.35, 320, 0, 0.29, 0], [101, 0.16, 0, 0.038, 0.21, 39]],
}

## Loads synthesized scores from the Node bridge without blocking the game loop (speech.gd pattern).
class ThemeLoader extends RefCounted:
	var thread := Thread.new()
	var lock := Mutex.new()
	var wake := Semaphore.new()
	var stopping := false
	var pending: Dictionary = {}
	var completed: Dictionary = {}
	var session_factory: Callable = Callable()

	func enqueue(id: String, serial: int) -> void:
		if not thread.is_started() and thread.start(run) != OK:
			return
		lock.lock()
		pending = {"id": id, "serial": serial}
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
		# Callable factories exist only for tests; production always talks to res://bridge/engine.mjs.
		var session: Variant = session_factory.call() if session_factory.is_valid() else Session.new()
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
			var reply: Dictionary = session.apply(BRIDGE_OP, {"id": job.id})
			lock.lock()
			if reply.get("ok") == true:
				completed = {"serial": job.serial, "id": job.id, "clip": reply.get("result")}
			else:
				var result: Variant = reply.get("result")
				var code := "bridge_error"
				if result is Dictionary:
					code = str(result.get("code", code))
				completed = {"serial": job.serial, "id": job.id, "error": code}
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
var _cache: Dictionary = {}
var _mp3_cache: Dictionary = {}
var _music: AudioStreamPlayer
var _loader := ThemeLoader.new()
var _serial := 0
var _escena := ""
var _wanted_id := ""
var _theme_gain := THEME_GAIN
var _music_percent := MUSIC_DEFAULT
var _music_muted := false
var _voice_percent := VOICE_DEFAULT
var _voice_muted := false
var last_bridge_error := ""
var ambient_started := false
var _hum: AudioStreamPlayer
var _wind: AudioStreamPlayer
var _ambient_time := 0.0
var _tick := 0.0
var _wood := 12.0
var _bosque := 0.0
var _ambient_rng := RandomNumberGenerator.new()

func _ready() -> void:
	_music = AudioStreamPlayer.new()
	add_child(_music)
	_music.finished.connect(_on_music_finished)
	_apply_music_level()

func _process(_delta: float) -> void:
	var done := _loader.take()
	if done.is_empty() or done.get("serial") != _serial:
		return
	if done.has("error"):
		last_bridge_error = str(done.error)
		return
	_receive(str(done.get("id", "")), done.get("clip"))

func _exit_tree() -> void:
	_loader.close()

# --- Recipes and synthesis ---------------------------------------------------------------

## Cached AudioStreamWAV for an fx, step, knock or terror effect key. Null for unknown keys.
func wave(key: String) -> AudioStreamWAV:
	if _cache.has(key):
		return _cache[key]
	var recipe: Variant = null
	if FX_RECIPES.has(key):
		recipe = FX_RECIPES[key]
	elif EFFECT_RECIPES.has(key):
		recipe = EFFECT_RECIPES[key]
	if recipe == null:
		return null
	var stream := _render(recipe, key)
	_cache[key] = stream
	return stream

## AudioCasa.fx(key). Named keys keep their recipe; "knock" is llamar(); "tile"/"wood" are the
## explicit steps. The original else branch is `a(key ? 142 : 91, ...)`, so any other non-empty key
## is a tile step and an empty key is a wood step.
func fx(key: String) -> AudioStreamWAV:
	if key == "":
		return wave("wood")
	if FX_RECIPES.has(key):
		return wave(key)
	return wave("tile")

## llamar(): the double knock played at the door.
func llamar() -> AudioStreamWAV:
	return wave("knock")

## terrorVista07.js efecto(sound, clave). Unknown keys are a no-op, as in the original switch.
func effect(clave: String) -> AudioStreamWAV:
	if not EFFECT_RECIPES.has(clave):
		return null
	return wave(clave)

## anomaliasVista07.js ruido() position and volume: dist, 1 / (1 + dist * 0.21) and the yaw pan.
func ruido_plan(x: float, z: float, px: float, pz: float, yaw: float) -> Dictionary:
	var dx := x - px
	var dz := z - pz
	var distance := sqrt(dx * dx + dz * dz)
	return {
		"distance": distance,
		"volume": 1.0 / (1.0 + distance * 0.21),
		"pan": clampf((dx * cos(yaw) - dz * sin(yaw)) / maxf(0.1, distance), -1.0, 1.0),
	}

## ruido() stream with the positional volume already baked in. Null for unknown types.
func ruido(tipo: String, x: float, z: float, px: float, pz: float, yaw: float) -> AudioStreamWAV:
	if not RUIDO_RECIPES.has(tipo):
		return null
	var plan := ruido_plan(x, z, px, pz, yaw)
	return _render(RUIDO_RECIPES[tipo], "ruido:" + tipo, float(plan.volume))

func _render(recipe: Array, seed_key: String, gain_scale := 1.0, mix := MIX_GAIN) -> AudioStreamWAV:
	var count := 0
	for event: Array in recipe:
		count = maxi(count, roundi((float(event[3]) + float(event[4])) * RATE))
	var samples := PackedFloat32Array()
	samples.resize(count)
	var rng := RandomNumberGenerator.new()
	rng.seed = 197 + seed_key.hash()
	for event: Array in recipe:
		_add_event(samples, event, rng, gain_scale)
	return _encode(samples, mix)

func _encode(samples: PackedFloat32Array, mix: float, looped := false) -> AudioStreamWAV:
	var data := PackedByteArray()
	data.resize(samples.size() * 2)
	for i in samples.size():
		data.encode_s16(i * 2, roundi(clampf(samples[i] * mix, -1.0, 1.0) * 32767.0))
	var output := AudioStreamWAV.new()
	output.data = data
	output.format = AudioStreamWAV.FORMAT_16_BITS
	output.mix_rate = RATE
	if looped:
		output.loop_mode = AudioStreamWAV.LOOP_FORWARD
		output.loop_begin = 0
		output.loop_end = samples.size()
	return output

func _add_event(samples: PackedFloat32Array, event: Array, rng: RandomNumberGenerator, gain_scale: float) -> void:
	var from := roundi(float(event[3]) * RATE)
	if from >= samples.size():
		return
	var length := mini(roundi(float(event[4]) * RATE), samples.size() - from)
	if length <= 0:
		return
	var frequency: float = event[0]
	var initial_gain: float = float(event[1]) * gain_scale
	if initial_gain <= 0.0:
		return
	var lowpass: float = event[2]
	var final_frequency: float = event[5]
	var blend := 1.0 - exp(-TAU * lowpass / RATE)
	var slope := pow(0.00001 / initial_gain, 1.0 / maxf(float(length - 1), 1.0))
	var bend := pow(final_frequency / frequency, 1.0 / maxf(float(length - 1), 1.0)) if frequency > 0.0 and final_frequency > 0.0 else 1.0
	var phase := 0.0
	var filtered := 0.0
	for i in length:
		var sample: float
		if frequency > 0.0:
			sample = sin(phase)
			phase = fposmod(phase + TAU * frequency / RATE, TAU)
			frequency *= bend
		else:
			var white := rng.randf_range(-1.0, 1.0)
			filtered += (white - filtered) * blend
			sample = filtered if lowpass > 0.0 else white
		samples[from + i] += initial_gain * sample
		initial_gain *= slope

# --- Scores through the bridge -----------------------------------------------------------

func _receive(id: String, clip: Variant) -> void:
	var stream := decode_theme(clip)
	if stream == null:
		return
	tema_ready.emit(id, stream)
	if auto_play and id == _wanted_id and _music != null:
		_music.stream = stream
		_apply_music_level()
		if DisplayServer.get_name() != "headless":
			_music.play()

## src/musica.js cambiar() onended: viegoRomantico does not loop and, once finished, changes to the
## looping 'viego' score without changing the requested scene (so a repeated request is ignored).
func _on_music_finished() -> void:
	if _escena != "viegoRomantico" or _wanted_id != "viegoRomantico":
		return
	_serial += 1
	_loader.clear()
	_wanted_id = "viego"
	_theme_gain = float(VIEGO_GAINS["viego"])
	_apply_music_level()
	if _music != null:
		_music.stop()
		_music.stream = null
	_loader.enqueue("viego", _serial)

## Decodes the bridge reply {id, rate, format:"s16le", base64}. Null when it is not usable PCM.
func decode_theme(clip: Variant) -> AudioStreamWAV:
	if not clip is Dictionary:
		return null
	if str(clip.get("format", "")) != "s16le":
		return null
	var rate := int(clip.get("rate", 0))
	if rate <= 0:
		return null
	var data := Marshalls.base64_to_raw(str(clip.get("base64", "")))
	if data.is_empty() or data.size() % 2 != 0:
		return null
	var stream := AudioStreamWAV.new()
	stream.format = AudioStreamWAV.FORMAT_16_BITS
	stream.mix_rate = rate
	stream.data = data
	# musica.js loops every score buffer except viegoRomantico (src.loop = !romantico).
	if str(clip.get("id", "")) == "viegoRomantico":
		stream.loop_mode = AudioStreamWAV.LOOP_DISABLED
	else:
		stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
		stream.loop_begin = 0
		stream.loop_end = data.size() / 2
	return stream

## Loads a local mp3 score without copying it into the project. Prefers godot/assets/music/<id>.mp3
## when present (optional exporter output), otherwise reads the read-only browser media tree via
## res://../local-media/musica/<id>.mp3. Returns null when the file is missing or unreadable.
func _load_mp3(key: String) -> AudioStreamMP3:
	if _mp3_cache.has(key):
		return _mp3_cache[key]
	var path := "res://assets/music/%s.mp3" % key
	if not FileAccess.file_exists(path):
		path = ProjectSettings.globalize_path("res://").path_join("../local-media/musica/%s.mp3" % key).simplify_path()
		if not FileAccess.file_exists(path):
			return null
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return null
	var bytes := file.get_buffer(file.get_length())
	file.close()
	if bytes.is_empty():
		return null
	var stream := AudioStreamMP3.new()
	stream.data = bytes
	stream.loop = true
	# Keep the two most recent decoded tracks to bound memory (~100 MB for the whole set).
	if _mp3_cache.size() >= 2:
		_mp3_cache.erase(_mp3_cache.keys()[0])
	_mp3_cache[key] = stream
	return stream

## Plays the score for id following src/sonido.js tema(): synthesized originals through the bridge
## (worker thread), then local mp3 tracks listed in window.temasCasa, else no-op. Switching to the
## current scene is ignored and null/empty stops the score.
func tema(id: Variant) -> void:
	var key := "" if id == null else str(id)
	if key == _escena:
		return
	_escena = key
	_serial += 1
	_loader.clear()
	_wanted_id = ""
	if _music != null:
		_music.stop()
		_music.stream = null
	if key == "":
		return
	if THEME_IDS.has(key):
		_wanted_id = key
		_theme_gain = float(VIEGO_GAINS.get(key, THEME_GAIN))
		_apply_music_level()
		_loader.enqueue(key, _serial)
		return
	if LOCAL_TRACK_IDS.has(key):
		var mp3 := _load_mp3(key)
		if mp3 == null:
			return
		_wanted_id = key
		_theme_gain = LOCAL_GAIN
		_apply_music_level()
		if _music != null:
			_music.stream = mp3
			if auto_play and DisplayServer.get_name() != "headless":
				_music.play()
		return

func current_theme() -> String:
	return _escena

func current_theme_gain() -> float:
	return _theme_gain

## Test seam: replace the bridge session script used by the theme loader. Call before tema().
func set_bridge_factory(factory: Callable) -> void:
	_loader.close()
	_loader = ThemeLoader.new()
	_loader.session_factory = factory
	_serial += 1
	_escena = ""

func is_theme_loading() -> bool:
	return _loader.thread.is_started() and _serial > 0 and _music.stream == null and _escena != ""

# --- Volume ------------------------------------------------------------------------------

## Browser ajustes: musica defaults to 24, voz to 100. Voice gain stays owned by speech.gd;
## these values are stored for settings parity only.
func set_voice_level(percent: float, muted: bool) -> void:
	_voice_percent = clampf(percent, 0.0, 100.0)
	_voice_muted = muted

func set_music_level(percent: float, muted: bool) -> void:
	_music_percent = clampf(percent, 0.0, 100.0)
	_music_muted = muted
	_apply_music_level()

func levels() -> Dictionary:
	return {
		"musica": {"volumen": _music_percent, "silencio": _music_muted},
		"voz": {"volumen": _voice_percent, "silencio": _voice_muted},
	}

## Music gain reaching the master bus: level * per-theme gain (musica.js) * 0.56 (bus).
func music_gain() -> float:
	var level := 0.0 if _music_muted else _music_percent * 0.01
	return level * _theme_gain * BUS_GAIN

func _apply_music_level() -> void:
	if _music != null:
		_music.volume_db = linear_to_db(maxf(0.00001, music_gain()))

# --- Playback ----------------------------------------------------------------------------

## Plays an fx, step, knock or terror effect key. A Vector3 origin uses AudioStreamPlayer3D with the
## same unit_size rule as game.gd's foley playback (3.0 for the knock, 1.0 otherwise).
func play(key: String, origin: Variant = null, gain: float = 1.0) -> Node:
	var stream: AudioStreamWAV = null
	if EFFECT_RECIPES.has(key):
		stream = effect(key)
	else:
		stream = fx(key)
	if stream == null:
		return null
	return _spawn(stream, origin, gain, 3.0 if key == "knock" else 1.0)

func _spawn(stream: AudioStreamWAV, origin: Variant = null, gain: float = 1.0, unit: float = 1.0) -> Node:
	var player: Variant
	if origin is Vector3:
		var spatial := AudioStreamPlayer3D.new()
		spatial.position = origin
		spatial.unit_size = unit
		player = spatial
	else:
		player = AudioStreamPlayer.new()
	player.stream = stream
	player.volume_db = linear_to_db(maxf(gain, 0.00001))
	add_child(player)
	player.finished.connect(player.queue_free)
	if auto_play and DisplayServer.get_name() != "headless":
		player.play()
	return player

## Plays a ruido() sound at the given origin with its distance volume baked into the buffer. The
## AudioStreamPlayer3D panner positions it against the camera; ruido_plan() holds the original yaw
## formula for callers that need the exact pan value.
func play_ruido(tipo: String, x: float, z: float, px: float, pz: float, yaw: float) -> AudioStreamPlayer3D:
	var stream := ruido(tipo, x, z, px, pz, yaw)
	if stream == null:
		return null
	var spatial := AudioStreamPlayer3D.new()
	spatial.position = Vector3(x, 1.4, z)
	spatial.attenuation_model = AudioStreamPlayer3D.ATTENUATION_DISABLED
	spatial.panning_strength = 1.0
	spatial.stream = stream
	add_child(spatial)
	spatial.finished.connect(spatial.queue_free)
	if auto_play and DisplayServer.get_name() != "headless":
		spatial.play()
	return spatial

# --- Ambient layer (AudioCasa.update) ----------------------------------------------------

const AMBIENT_HUM_Z := Vector2(3.1, 1.6)
const AMBIENT_TICK_Z := Vector2(-1.5, 1.7)

## Generates the hum and wind loops and starts them. Call from the scene that owns the listener.
func start_ambient() -> void:
	if ambient_started:
		return
	ambient_started = true
	_hum = AudioStreamPlayer.new()
	_hum.stream = _loop_stream(_hum_samples())
	add_child(_hum)
	_wind = AudioStreamPlayer.new()
	_wind.stream = _loop_stream(_wind_samples())
	add_child(_wind)
	if auto_play and DisplayServer.get_name() != "headless":
		_hum.play()
		_wind.play()

## Mirrors the ambient half of AudioCasa.update(dt, x, z, noche, yaw): hum/wind by position and
## night, a tick every second, tile-aware creaks and night forest chirps.
func sync_ambient(delta: float, x: float, z: float, night: bool, _yaw: float = 0.0) -> void:
	if not ambient_started:
		return
	_ambient_time += delta
	if _hum != null:
		var hum_dist := Vector2(x, z).distance_to(AMBIENT_HUM_Z)
		_hum.volume_db = linear_to_db(maxf(0.072 / (1.0 + hum_dist * hum_dist) * BUS_GAIN, 0.00001))
	if _wind != null:
		var wind := 0.125 + 0.035 * sin(_ambient_time) if night else 0.047
		_wind.volume_db = linear_to_db(maxf(wind / (1.0 + (6.0 - absf(z)) * 0.8) * BUS_GAIN, 0.00001))
	_tick -= delta
	if _tick <= 0.0:
		_tick = 1.0
		var tick_dist := Vector2(x, z).distance_to(AMBIENT_TICK_Z)
		var tick_gain := 0.186 / (1.0 + tick_dist * tick_dist)
		_spawn(_render([[0, tick_gain, 3680, 0, 0.049, 0]], "ambient_tick"), null, 1.0, 1.0)
	_wood -= delta
	if _wood <= 0.0:
		_wood = _ambient_rng.randf_range(8.0, 25.0) if night else _ambient_rng.randf_range(18.0, 43.0)
		# Same tile predicate as game.gd footsteps: tiles right of x=1.2 and past z=-2.0.
		if not (x > 1.2 and z > -2.0):
			_spawn(_render([[349, 0.013, 0, 0, 0.58, 187]], "ambient_creak"), null, 1.0, 1.0)
	if night:
		_bosque -= delta
		if _bosque <= 0.0:
			_bosque = _ambient_rng.randf_range(12.0, 31.0)
			for i in 5:
				_spawn(_render([[3180, 0.004, 0, 0.082 * i, 0.056, 3580]], "ambient_chirp"), null, 1.0, 1.0)

func _hum_samples() -> PackedFloat32Array:
	var samples := PackedFloat32Array()
	samples.resize(RATE)  # 1 s = 54 exact cycles of 54 Hz at 24 kHz: seamless loop.
	for i in RATE:
		samples[i] = sin(TAU * 54.0 * float(i) / RATE)
	return samples

func _wind_samples() -> PackedFloat32Array:
	var samples := PackedFloat32Array()
	samples.resize(RATE * 3)
	var rng := RandomNumberGenerator.new()
	rng.seed = 320
	var blend := 1.0 - exp(-TAU * 320.0 / RATE)
	var filtered := 0.0
	for i in samples.size():
		filtered += (rng.randf_range(-1.0, 1.0) - filtered) * blend
		samples[i] = filtered
	return samples

func _loop_stream(samples: PackedFloat32Array) -> AudioStreamWAV:
	return _encode(samples, 1.0, true)
