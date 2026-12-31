extends Node
## Native output for the original AudioCasa control graph. No playback in headless.

const MEDIA := "res://runtime/local-media/"
const RATE := 32000
const GAME_BUS := 0.56 # AudioCasa.bus; HTMLAudio OST did not go through this gain.
const FALLBACK_GAIN := 0.32
const FADE_IN := 0.45
const FADE_OUT := 0.18
const CHASE := "musica/persecucion.mp3"

var _output := false
var _running := false
var _music_gain := 0.24
var _voice_gain := 1.0
var _track := ""
var _track_path := ""
var _track_epoch := -1
var _track_fallback := false
var _music_delay := 0.0
var _envelope := 0.0
var _hum_gain := 0.01
var _wind_gain := 0.04
var _knock_pan := 0.0
var _knock_distance := 1.0

var _music: AudioStreamPlayer
var _voice: AudioStreamPlayer
var _hum: AudioStreamPlayer
var _wind: AudioStreamPlayer
var _chase_stream: AudioStreamMP3
var _knock_bus: StringName
var _panner: AudioEffectPanner
var _noise := PackedFloat32Array()
var _tails: Array[Dictionary] = []
var _pending: Array[Dictionary] = []
var _pending_voice: Dictionary = {}
var _effects: Array[AudioStreamPlayer] = []
var _wave_cache: Dictionary = {}
var _voice_cache: Dictionary = {}
var _warned: Dictionary = {}

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_output = DisplayServer.get_name() != "headless"
	set_process(false)

func apply_audio(audio: Dictionary) -> void:
	var was_running := _running
	_running = bool(audio.get("running", false))
	_music_gain = clampf(float(audio.get("musicGain", 0.24)), 0.0, 1.0)
	_voice_gain = clampf(float(audio.get("voiceGain", 1.0)), 0.0, 1.0)
	var track_value: Variant = audio.get("track")
	var track := String(track_value) if track_value is String else ""
	var path := String(audio.get("trackPath", "musica/%s.mp3" % track)) if not track.is_empty() else ""
	var epoch := int(audio.get("trackEpoch", -1)) if not track.is_empty() else -1
	if track != _track or path != _track_path or epoch != _track_epoch:
		_select_track(track, path, epoch, float(audio.get("trackDelay", 0.0)))

	var events: Array = audio.get("events", [])
	for event in events:
		if event is Dictionary and event.get("kind") == "ambient":
			_hum_gain = absf(float(event.get("hum", 0.0)))
			_wind_gain = absf(float(event.get("wind", 0.0)))
			_knock_pan = clampf(float(event.get("pan", 0.0)), -1.0, 1.0)
			_knock_distance = clampf(float(event.get("distance", 1.0)), 0.0, 1.0)
	if not _output:
		return
	if _running and _hum == null:
		_start_graph()
	if _hum == null:
		return
	if was_running != _running:
		_set_paused(not _running)
	set_process(_running)
	_update_levels()
	if _running and _music_delay <= 0.0:
		_start_music()
	if _running and not _pending_voice.is_empty():
		_play_voice(_pending_voice)
		_pending_voice = {}

	for event in events:
		if not event is Dictionary:
			continue
		match event.get("kind"):
			"voice":
				if _running:
					_play_voice(event)
				else:
					_pending_voice = event
			"stop_voice":
				_pending_voice = {}
				_voice.stop()
				_voice.stream = null
			"source":
				var delay := clampf(float(event.get("delay", 0.0)), 0.0, 10.0)
				if _running and delay == 0.0:
					_play_effect(event)
				else:
					_pending.append({"time": delay, "event": event})

func _select_track(track: String, path: String, epoch: int, delay: float) -> void:
	if _music != null:
		if _track_fallback and _music.playing:
			_tails.append({"player": _music, "time": FADE_OUT, "level": _envelope})
		else:
			_retire(_music)
		_music = null
	_track = track
	_track_path = path
	_track_epoch = epoch
	_track_fallback = path.begins_with("native-voice/fallback/")
	_music_delay = clampf(delay, 0.0, FADE_OUT)
	_envelope = 0.0 if _track_fallback else 1.0

func _start_graph() -> void:
	_knock_bus = StringName("INAH_Knock_%s" % get_instance_id())
	AudioServer.add_bus()
	var index := AudioServer.bus_count - 1
	AudioServer.set_bus_name(index, _knock_bus)
	_panner = AudioEffectPanner.new()
	AudioServer.add_bus_effect(index, _panner)
	_voice = _player()
	_hum = _player(_synth(54.0, 1.0, 0.0, 0.0, 1.0, 0.0, true))
	_wind = _player(_synth(0.0, 1.0, 320.0, 0.0, 3.0, 0.0, true))
	_update_levels()
	_hum.play()
	_wind.play()
	_chase_stream = _load_stream(CHASE) as AudioStreamMP3

func _player(stream: AudioStream = null) -> AudioStreamPlayer:
	var player := AudioStreamPlayer.new()
	player.stream = stream
	add_child(player)
	return player

func _retire(player: AudioStreamPlayer) -> void:
	player.stop()
	player.queue_free()

func _set_paused(paused: bool) -> void:
	for player in [_hum, _wind, _voice, _music]:
		if player != null:
			player.stream_paused = paused
	for player in _effects:
		player.stream_paused = paused
	for tail in _tails:
		tail.player.stream_paused = paused

func _level(player: AudioStreamPlayer, gain: float) -> void:
	if player != null:
		player.volume_db = linear_to_db(gain) if gain > 0.00001 else -100.0

func _update_levels() -> void:
	_level(_hum, GAME_BUS * _hum_gain)
	_level(_wind, GAME_BUS * _wind_gain)
	_level(_voice, GAME_BUS * _voice_gain)
	_level(_music, _music_gain * _envelope * (GAME_BUS * FALLBACK_GAIN if _track_fallback else 1.0))
	for tail in _tails:
		_level(tail.player, _music_gain * GAME_BUS * FALLBACK_GAIN * float(tail.level) * float(tail.time) / FADE_OUT)
	if _panner != null:
		_panner.pan = _knock_pan
		var bus := AudioServer.get_bus_index(_knock_bus)
		AudioServer.set_bus_volume_db(bus, linear_to_db(maxf(0.00001, _knock_distance)))

func _process(delta: float) -> void:
	# AudioContext suspension freezes queued events, envelopes, and stream playback.
	_music_delay -= delta
	if _music == null and _music_delay <= 0.0:
		_start_music()
	elif _track_fallback and _music != null:
		_envelope = minf(1.0, _envelope + delta / FADE_IN)
	for i in range(_tails.size() - 1, -1, -1):
		var tail := _tails[i]
		tail.time -= delta
		if tail.time <= 0.0:
			_retire(tail.player)
			_tails.remove_at(i)
	if _music != null or not _tails.is_empty():
		_update_levels()
	var remaining: Array[Dictionary] = []
	for event in _pending:
		event.time -= delta
		if event.time <= 0.0:
			_play_effect(event.event)
		else:
			remaining.append(event)
	_pending = remaining

func _start_music() -> void:
	if _music != null or _track_path.is_empty() or _warned.has(_track_path):
		return
	var stream: AudioStream = _chase_stream if _track_path == CHASE else null
	if stream == null:
		stream = _load_stream(_track_path)
	if stream == null:
		_warn_missing(_track_path)
		return
	if stream is AudioStreamMP3 or stream is AudioStreamOggVorbis:
		stream.loop = true
	elif stream is AudioStreamWAV:
		stream.loop_end = roundi(stream.get_length() * stream.mix_rate)
		stream.loop_mode = AudioStreamWAV.LOOP_FORWARD
	_music = _player(stream)
	_update_levels()
	_music.play()

func _play_voice(event: Dictionary) -> void:
	_voice.stop()
	_voice.stream = null
	var path := String(event.get("path", ""))
	var offset := int(event.get("offset", -1))
	var size := int(event.get("size", 0))
	var key := "%s:%d:%d" % [path, offset, size]
	var stream := _voice_cache.get(key) as AudioStream
	if stream == null:
		stream = _load_stream(path, offset, size)
		if stream == null:
			_warn_missing(key)
			return
		_cache(_voice_cache, key, stream, 24)
	_voice.stream = stream
	_voice.play()

func _play_effect(event: Dictionary) -> void:
	var wave := _effect_stream(event)
	if wave == null:
		return
	var player := _player(wave)
	if event.get("tag") == "knock":
		player.bus = _knock_bus
	_level(player, GAME_BUS)
	_effects.append(player)
	player.finished.connect(func() -> void:
		_effects.erase(player)
		player.queue_free()
	)
	player.play()

func _effect_stream(event: Dictionary) -> AudioStreamWAV:
	var gain := snappedf(float(event.get("gain", 0.0)), 0.00001)
	var seconds := clampf(float(event.get("length", 0.0)), 0.0, 5.0)
	if gain <= 0.0 or seconds <= 0.0:
		return null
	var hz := float(event.get("hz", 0.0))
	var cutoff := float(event.get("filter", 0.0))
	var end := float(event.get("end", 0.0))
	var pan := 0.0 if event.get("tag") == "knock" else clampf(float(event.get("pan", 0.0)), -1.0, 1.0)
	var key := str([hz, gain, cutoff, seconds, end, pan])
	var wave := _wave_cache.get(key) as AudioStreamWAV
	if wave == null:
		wave = _synth(hz, gain, cutoff, end, seconds, pan)
		_cache(_wave_cache, key, wave, 96)
	return wave

func _synth(hz: float, gain: float, cutoff: float, end: float, seconds: float, pan: float, loop := false) -> AudioStreamWAV:
	# AudioCasa.source: sine or shared looping white noise, optional lowpass,
	# exponential pitch slide and exponential decay to 1e-5.
	var frames := maxi(1, roundi(seconds * RATE))
	var channels := 1 if pan == 0.0 else 2
	var left := cos((pan + 1.0) * PI / 4.0)
	var right := sin((pan + 1.0) * PI / 4.0)
	var pcm := PackedByteArray()
	pcm.resize(frames * channels * 2)
	if hz <= 0.0 and _noise.is_empty():
		var random := RandomNumberGenerator.new()
		random.seed = 7026
		_noise.resize(3 * RATE)
		for i in _noise.size():
			_noise[i] = random.randf_range(-1.0, 1.0)
	var phase := 0.0
	var phase_step := TAU * hz / RATE
	var slide := pow(end / hz, 1.0 / frames) if hz > 0.0 and end > 0.0 else 1.0
	var decay := pow(0.00001 / gain, 1.0 / frames) if not loop else 1.0
	var amplitude := gain
	var b0 := 1.0
	var b1 := 0.0
	var b2 := 0.0
	var a1 := 0.0
	var a2 := 0.0
	if cutoff > 0.0:
		var omega := TAU * minf(cutoff, RATE * 0.49) / RATE
		var c := cos(omega)
		var alpha := sin(omega) / (2.0 * 1.122018454) # Default Web Audio lowpass Q=1 dB.
		var norm := 1.0 / (1.0 + alpha)
		b0 = (1.0 - c) * 0.5 * norm
		b1 = b0 * 2.0
		b2 = b0
		a1 = -2.0 * c * norm
		a2 = (1.0 - alpha) * norm
	var z1 := 0.0
	var z2 := 0.0
	# Warm the continuous noise filter from the tail for a clean circular boundary.
	if loop and hz <= 0.0 and cutoff > 0.0:
		for i in range(_noise.size() - 512, _noise.size()):
			var input := _noise[i]
			var filtered := b0 * input + z1
			z1 = b1 * input - a1 * filtered + z2
			z2 = b2 * input - a2 * filtered
	for i in frames:
		var input: float
		if hz > 0.0:
			input = sin(phase)
			phase += phase_step
			phase_step *= slide
		else:
			input = _noise[i % _noise.size()]
		if cutoff > 0.0:
			var filtered := b0 * input + z1
			z1 = b1 * input - a1 * filtered + z2
			z2 = b2 * input - a2 * filtered
			input = filtered
		var sample := clampf(input * amplitude, -1.0, 1.0) * 32767.0
		amplitude *= decay
		if channels == 1:
			pcm.encode_s16(i * 2, roundi(sample))
		else:
			pcm.encode_s16(i * 4, roundi(sample * left))
			pcm.encode_s16(i * 4 + 2, roundi(sample * right))
	var wave := AudioStreamWAV.new()
	wave.format = AudioStreamWAV.FORMAT_16_BITS
	wave.mix_rate = RATE
	wave.stereo = channels == 2
	wave.data = pcm
	if loop:
		wave.loop_end = frames
		wave.loop_mode = AudioStreamWAV.LOOP_FORWARD
	return wave

func _cache(cache: Dictionary, key: String, stream: AudioStream, limit: int) -> void:
	if cache.size() >= limit:
		cache.erase(cache.keys()[0])
	cache[key] = stream

func _load_stream(relative: String, offset := -1, size := 0) -> AudioStream:
	if relative.is_empty() or relative.is_absolute_path() or ":" in relative or "\\" in relative:
		return null
	for component in relative.split("/"):
		if component.is_empty() or component == "." or component == "..":
			return null
	var path := MEDIA + relative
	if not FileAccess.file_exists(path):
		path = OS.get_executable_path().get_base_dir().path_join("runtime/local-media").path_join(relative)
		if not FileAccess.file_exists(path):
			return null
	if offset >= 0:
		var packed := FileAccess.open(path, FileAccess.READ)
		if packed == null or size <= 0 or offset > packed.get_length() - size:
			return null
		packed.seek(offset)
		return AudioStreamOggVorbis.load_from_buffer(packed.get_buffer(size))
	match relative.get_extension().to_lower():
		"mp3": return AudioStreamMP3.load_from_file(path)
		"ogg": return AudioStreamOggVorbis.load_from_file(path)
		"wav": return AudioStreamWAV.load_from_file(path)
	return null

func _warn_missing(path: String) -> void:
	if not _warned.has(path):
		_warned[path] = true
		push_warning("Unavailable local audio: %s" % path)

func _exit_tree() -> void:
	if not _knock_bus.is_empty():
		var index := AudioServer.get_bus_index(_knock_bus)
		if index >= 0:
			AudioServer.remove_bus(index)
