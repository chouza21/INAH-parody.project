extends SceneTree
## Headless verification of the native audio controller's synthesis, positional math, volume
## settings and score decoding. Audible output cannot be checked headless; this test asserts buffer
## contents, lengths and gains.

const BridgeSession := preload("res://bridge/session.gd")
const AudioPath := "res://scripts/audio_casa.gd"

# Exact sample counts at 24 kHz for round((delay + duration) * 24000) of every recipe's last event.
const EXPECTED := {
	"teleRota": 12720, "ecoRitual": 14160, "arrastre": 28080, "balas": 10440, "carga": 4248,
	"disparo": 13920, "atrapado": 13920, "door": 7680, "can": 27600, "wood": 4560, "tile": 4560,
	"knock": 24480,
	"puerta07": 9600, "respiracion07": 48480, "crujido07": 15360, "impacto07": 15120, "pasos07": 32160,
	"pulso07": 11760, "reloj07": 51360, "interferencia07": 10560, "reforma07": 16080, "atasco07": 29040,
	"destello08": 8880,
}

var failures: PackedStringArray = []
var checks := 0

func check(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures.append(label)
		printerr("Audio check failed: ", label)

func _initialize() -> void:
	call_deferred("_test")

func _energy(stream: AudioStreamWAV, start: float = 0.0, length: float = -1.0) -> float:
	var bytes := stream.data
	var from := int(start * stream.mix_rate)
	var to := mini(int((start + length) * stream.mix_rate), bytes.size() / 2) if length > 0.0 else bytes.size() / 2
	var sum := 0.0
	for i in range(from, to):
		var sample := float(bytes.decode_s16(i * 2)) / 32768.0
		sum += sample * sample
	return sum / maxf(float(to - from), 1.0)

func _peak(stream: AudioStreamWAV) -> int:
	var bytes := stream.data
	var peak := 0
	for i in bytes.size() / 2:
		peak = maxi(peak, absi(bytes.decode_s16(i * 2)))
	return peak

func _test() -> void:
	var maker: Script = load(AudioPath) if ResourceLoader.exists(AudioPath) else null
	if maker == null:
		printerr("Native audio controller missing: ", AudioPath)
		quit(1)
		return
	var audio: Node = maker.new()
	audio.set("auto_play", false)
	root.add_child(audio)

	# --- fx keys -----------------------------------------------------------------------------
	for key: String in ["teleRota", "ecoRitual", "arrastre", "balas", "carga", "disparo", "atrapado", "door", "can"]:
		var stream: AudioStreamWAV = audio.call("fx", key)
		check(stream != null, "fx(%s) produces a stream" % key)
		if stream == null:
			continue
		check(stream.format == AudioStreamWAV.FORMAT_16_BITS and stream.mix_rate == 24000, "%s is 24 kHz s16" % key)
		check(stream.data.size() == EXPECTED[key] * 2, "%s has %d samples, got %d" % [key, EXPECTED[key], stream.data.size() / 2])
		check(absf(stream.get_length() - float(EXPECTED[key]) / 24000.0) < 0.001, "%s length" % key)
		var energy := _energy(stream)
		check(is_finite(energy) and energy > 0.000001, "%s is audible (energy %s)" % [key, energy])
		check(_peak(stream) > 100 and _peak(stream) <= 32767, "%s peak %d" % [key, _peak(stream)])
	# Distinct streams for the keys that must not collapse into the step fallback.
	for pair: Array in [["door", "wood"], ["tile", "wood"], ["disparo", "atrapado"], ["balas", "carga"], ["teleRota", "ecoRitual"]]:
		var left: AudioStreamWAV = audio.call("fx", pair[0])
		var right: AudioStreamWAV = audio.call("fx", pair[1])
		check(left.data != right.data, "%s and %s are distinct" % pair)
	# First teleRota sweep is a 62 Hz tone; the second event is filtered noise.
	check(_energy(audio.call("fx", "tile")) > 0.0001, "tile step energy")
	check(audio.call("wave", "missing") == null, "wave() refuses unknown recipes")

	# --- browser presence semantics ----------------------------------------------------------
	var tile: AudioStreamWAV = audio.call("fx", "tile")
	var wood: AudioStreamWAV = audio.call("fx", "wood")
	check(audio.call("fx", "tile") == tile, "tile key is itself")
	check(audio.call("fx", "anything") == tile, "truthy unknown key falls through to tile (a(key ? 142 : 91))")
	check(audio.call("fx", "") == wood, "empty key falls through to wood")
	check(audio.call("llamar") == audio.call("fx", "knock"), "llamar() is the knock recipe")
	check(audio.call("fx", "knock").data.size() == 24480 * 2, "knock loudness cadence is 1.02 s")
	check(_energy(audio.call("fx", "knock"), 0.57, 0.05) < 0.00001, "silent gap before the final knock")
	# Two calls reuse the cached buffer.
	check(audio.call("fx", "door") == audio.call("fx", "door"), "fx streams are cached")

	# --- terrorVista07 effects ---------------------------------------------------------------
	for clave: String in ["puerta07", "respiracion07", "crujido07", "impacto07", "pasos07", "pulso07", "reloj07",
		"interferencia07", "reforma07", "atasco07", "destello08"]:
		var stream: AudioStreamWAV = audio.call("effect", clave)
		check(stream != null, "effect(%s) produces a stream" % clave)
		if stream == null:
			continue
		check(stream.data.size() == EXPECTED[clave] * 2, "%s has %d samples, got %d" % [clave, EXPECTED[clave], stream.data.size() / 2])
		check(stream.mix_rate == 24000 and stream.format == AudioStreamWAV.FORMAT_16_BITS, "%s format" % clave)
		var energy := _energy(stream)
		check(is_finite(energy) and energy > 0.0000001, "%s is audible (energy %s)" % [clave, energy])
	check(audio.call("effect", "puerta") == null, "unknown terror effect is a no-op")
	check(audio.call("effect", "door") == null, "effect() does not borrow fx recipes")
	check(audio.call("fx", "door") != audio.call("effect", "puerta07"), "fx door and puerta07 stay separate")
	# reloj07 accelerates: the 11 ticks shrink their gap; the last tick is near 2.10 s.
	check(_energy(audio.call("effect", "reloj07"), 2.1, 0.03) > 0.000001, "reloj07 last tick at 2.10 s")
	check(_energy(audio.call("effect", "reloj07"), 2.16, 0.03) < 0.000001, "reloj07 ends after 2.14 s")

	# --- ruido() positional sounds -----------------------------------------------------------
	var plan: Dictionary = audio.call("ruido_plan", 5.4, -2.2, 1.3, -0.4, 0.7)
	var dx := 5.4 - 1.3
	var dz := -2.2 - (-0.4)
	var distance := sqrt(dx * dx + dz * dz)
	check(absf(float(plan.distance) - distance) < 0.00001, "ruido distance")
	check(absf(float(plan.volume) - 1.0 / (1.0 + distance * 0.21)) < 0.00001, "ruido volume 1/(1+dist*.21)")
	check(absf(float(plan.pan) - clampf((dx * cos(0.7) - dz * sin(0.7)) / maxf(0.1, distance), -1.0, 1.0)) < 0.00001, "ruido pan formula")
	for pair: Array in [["eco", 33600], ["telefono", 14880], ["pasos", 6960]]:
		var stream: AudioStreamWAV = audio.call("ruido", pair[0], 5.4, -2.2, 1.3, -0.4, 0.7)
		check(stream != null, "ruido(%s) produces a stream" % pair[0])
		if stream == null:
			continue
		check(stream.data.size() == int(pair[1]) * 2, "ruido(%s) has %d samples, got %d" % [pair[0], pair[1], stream.data.size() / 2])
		check(is_finite(_energy(stream)) and _energy(stream) > 0.0000001, "ruido(%s) audible" % pair[0])
	check(audio.call("ruido", "nada", 0.0, 0.0, 0.0, 0.0, 0.0) == null, "unknown ruido type is null")
	# Distance attenuation: same sound at 4x the distance is quieter by 1/(1+d*.21).
	var near: AudioStreamWAV = audio.call("ruido", "eco", 1.3, -0.4, 1.3, -0.4, 0.0)
	var far: AudioStreamWAV = audio.call("ruido", "eco", 5.3, -0.4, 1.3, -0.4, 0.0)
	var near_energy := _energy(near)
	var far_energy := _energy(far)
	var expected_ratio := pow(1.0 / (1.0 + 4.0 * 0.21), 2.0)
	check(near_energy > far_energy * 3.0, "ruido volume follows 1/(1+dist*.21)")
	# The exponential tail always reaches the 0.00001 floor, so a quieter start decays slightly
	# shallower than a pure volume^2 scale; allow 15% around the squared-volume expectation.
	check(absf(far_energy / near_energy - expected_ratio) / expected_ratio < 0.15, "ruido energy ratio %s ~ %s" % [far_energy / near_energy, expected_ratio])

	# --- volume settings ---------------------------------------------------------------------
	var levels: Dictionary = audio.call("levels")
	check(is_equal_approx(float(levels.musica.volumen), 24.0) and levels.musica.silencio == false, "musica defaults to 24")
	check(is_equal_approx(float(levels.voz.volumen), 100.0) and levels.voz.silencio == false, "voz defaults to 100")
	check(absf(float(audio.call("music_gain")) - 0.24 * 0.39 * 0.56) < 0.00001, "default music gain is level*0.39*0.56")
	audio.call("set_music_level", 100.0, false)
	check(absf(float(audio.call("music_gain")) - 0.39 * 0.56) < 0.00001, "full music gain")
	audio.call("set_music_level", 50.0, true)
	check(float(audio.call("music_gain")) == 0.0, "muted music is silent")
	check(float(audio.get("_music").volume_db) < -60.0, "muted player is at the gain floor")
	audio.call("set_voice_level", 55.0, true)
	check(is_equal_approx(float(audio.call("levels").voz.volumen), 55.0) and audio.call("levels").voz.silencio == true, "voice level parity is stored")
	audio.call("set_music_level", 24.0, false)
	check(absf(float(audio.get("_music").volume_db) - linear_to_db(0.24 * 0.39 * 0.56)) < 0.001, "music player volume matches settings")

	# --- ambient loops -----------------------------------------------------------------------
	audio.call("start_ambient")
	check(audio.get("ambient_started") == true, "ambient starts")
	var hum: AudioStreamPlayer = audio.get("_hum")
	var wind: AudioStreamPlayer = audio.get("_wind")
	check(hum != null and wind != null, "ambient players exist")
	check(hum.stream.loop_mode == AudioStreamWAV.LOOP_FORWARD and hum.stream.loop_end == 24000, "hum loops 54 cycles in one second")
	check(wind.stream.loop_mode == AudioStreamWAV.LOOP_FORWARD and wind.stream.loop_end == 72000, "wind loops three seconds")
	audio.call("sync_ambient", 0.016, 0.0, 0.0, true, 0.0)
	check(is_finite(hum.volume_db) and hum.volume_db > -60.0, "hum audible near the kitchen point")
	check(is_finite(wind.volume_db) and wind.volume_db > -60.0, "wind audible at the door end")
	var night_wind := wind.volume_db
	audio.call("sync_ambient", 0.016, 0.0, 0.0, false, 0.0)
	check(wind.volume_db < night_wind, "day wind is quieter than night wind")
	# Two simulated seconds fire the tick and (at night) the forest chirps without errors.
	for i in 130:
		audio.call("sync_ambient", 0.016, 0.0, 0.0, true, 0.0)
	check(is_finite(hum.volume_db) and is_finite(wind.volume_db), "ambient gains stay finite")

	# --- bridge payload: decode the exact node reply, then the real Session if the op exists -
	var repo := ProjectSettings.globalize_path("res://../").simplify_path()
	var fixture_path := ProjectSettings.globalize_path("user://audio_fixture.json")
	var output: Array = []
	if OS.execute("node", [repo.path_join("godot/tests/audio_fixture.mjs"), fixture_path], output, true) != 0:
		check(false, "audio_fixture.mjs runs: %s" % str(output))
	else:
		var payload: Variant = JSON.parse_string(FileAccess.get_file_as_string(fixture_path))
		check(payload is Dictionary and payload.get("theme") is Dictionary, "fixture has a theme reply")
		if payload is Dictionary:
			var clip: Dictionary = payload.theme
			check(clip.get("id") == "persecucion07" and int(clip.get("rate")) == 22050 and clip.get("format") == "s16le", "theme reply shape")
			var stream: AudioStreamWAV = audio.call("decode_theme", clip)
			check(stream != null, "decode_theme returns a stream")
			if stream != null:
				check(stream.mix_rate == 22050, "theme stream rate 22050")
				check(stream.format == AudioStreamWAV.FORMAT_16_BITS, "theme stream format")
				check(stream.data.size() == 624808, "theme stream is 312404 samples, got %d" % (stream.data.size() / 2))
				check(stream.loop_mode == AudioStreamWAV.LOOP_FORWARD and stream.loop_end == 312404, "theme loops")
				check(absf(stream.get_length() - 312404.0 / 22050.0) < 0.001, "theme length")
				check(_energy(stream) > 0.0001, "theme is audible")
			check(payload.get("effect") is Array and payload.effect.size() == 2, "fixture effect recipe")
		# Unusable replies must not become streams.
		check(audio.call("decode_theme", null) == null, "null clip rejected")
		check(audio.call("decode_theme", {"format": "mp3", "rate": 22050, "base64": "AAA="}) == null, "non s16le rejected")
		check(audio.call("decode_theme", {"format": "s16le", "rate": 0, "base64": "AAA="}) == null, "zero rate rejected")
		check(audio.call("decode_theme", {"format": "s16le", "rate": 22050, "base64": "AAAA"}) == null, "odd byte count rejected")

	# Controller loader thread through the test seam (does not need the shared worker op).
	var fake_clip: Variant = null
	if FileAccess.file_exists(fixture_path):
		var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(fixture_path))
		if parsed is Dictionary:
			fake_clip = parsed.get("theme")
	var received: Array = []
	audio.call("set_bridge_factory", func() -> Variant: return FakeBridge.new(fake_clip))
	audio.tema_ready.connect(func(id: String, stream: AudioStreamWAV) -> void: received.append([id, stream]))
	audio.call("tema", "persecucion07")
	check(audio.call("current_theme") == "persecucion07", "tema records the requested scene")
	await _wait_until(func() -> bool: return received.size() >= 1, 5000)
	check(received.size() == 1, "theme loader delivered one clip, got %d" % received.size())
	if received.size() == 1:
		check(received[0][0] == "persecucion07", "tema_ready carries the id")
		check(received[0][1].mix_rate == 22050, "loader decodes at 22050")
		check(received[0][1].data.size() == 624808, "loader stream length")
	# Repeating the same scene is ignored; local mp3 ids now load AudioStreamMP3; unknown ids stay silent.
	audio.call("tema", "persecucion07")
	for i in 8:
		await process_frame
	check(received.size() == 1, "same scene does not restart")
	audio.call("set_music_level", 100.0, false)
	audio.call("tema", "noche")
	check(audio.call("current_theme") == "noche", "mp3 score id is recorded")
	var mp3_stream: Variant = audio.get("_music").stream
	check(mp3_stream is AudioStreamMP3, "noche loads an AudioStreamMP3")
	if mp3_stream is AudioStreamMP3:
		check(mp3_stream.loop == true, "local mp3 loops")
		check(mp3_stream.data.size() > 100000, "noche.mp3 has audio bytes")
	check(absf(float(audio.call("current_theme_gain")) - 0.32) < 0.00001, "mp3 level 0.32")
	check(absf(float(audio.call("music_gain")) - 0.32 * 0.56) < 0.00001, "mp3 music gain 0.32*0.56")
	# Another local mp3 from the repo media tree (persecucion, ~0.8 MB).
	audio.call("tema", "persecucion")
	var chase: Variant = audio.get("_music").stream
	check(chase is AudioStreamMP3 and chase.loop == true, "persecucion.mp3 loads and loops")
	# Unknown scores are recorded but produce no stream (the original cambiar(null) no-op).
	audio.call("tema", "no-existe")
	check(audio.call("current_theme") == "no-existe", "unknown id recorded")
	check(audio.get("_music").stream == null, "unknown id has no stream")
	# Per-theme levels: originals 0.39, viego 0.24, viegoRomantico 0.28, local mp3 0.32.
	audio.call("tema", "viego")
	check(absf(float(audio.call("current_theme_gain")) - 0.24) < 0.00001, "viego level 0.24")
	check(absf(float(audio.call("music_gain")) - 0.24 * 0.56) < 0.00001, "viego music gain 0.24*0.56")
	audio.call("tema", "viegoRomantico")
	check(absf(float(audio.call("current_theme_gain")) - 0.28) < 0.00001, "viegoRomantico level 0.28")
	check(absf(float(audio.call("music_gain")) - 0.28 * 0.56) < 0.00001, "romantico music gain 0.28*0.56")
	audio.call("tema", "persecucion07")
	check(absf(float(audio.call("current_theme_gain")) - 0.39) < 0.00001, "original level 0.39")
	check(absf(float(audio.call("music_gain")) - 0.39 * 0.56) < 0.00001, "original music gain 0.39*0.56")
	audio.call("tema", null)
	check(audio.call("current_theme") == "", "tema(null) stops the score")
	# decode_theme loops everything except viegoRomantico.
	var tiny := Marshalls.raw_to_base64(PackedByteArray([0, 0, 0, 0, 1, 0, 2, 0]))
	var romantico_wav: AudioStreamWAV = audio.call("decode_theme",
		{"id": "viegoRomantico", "rate": 22050, "format": "s16le", "base64": tiny})
	check(romantico_wav != null and romantico_wav.loop_mode == AudioStreamWAV.LOOP_DISABLED, "viegoRomantico does not loop")
	var viego_wav: AudioStreamWAV = audio.call("decode_theme",
		{"id": "viego", "rate": 22050, "format": "s16le", "base64": tiny})
	check(viego_wav != null and viego_wav.loop_mode == AudioStreamWAV.LOOP_FORWARD and viego_wav.loop_end == 4, "viego loops")

	# viegoRomantico finishes once and switches to the looping viego score, keeping the scene.
	var romantico_clip := {"id": "viegoRomantico", "rate": 22050, "format": "s16le", "base64": tiny}
	var viego_clip := {"id": "viego", "rate": 22050, "format": "s16le", "base64": tiny}
	var received2: Array = []
	audio.tema_ready.connect(func(id: String, stream: AudioStreamWAV) -> void: received2.append([id, stream]))
	audio.call("set_bridge_factory", func() -> Variant:
		return FakeBridge.new(null, {"viegoRomantico": romantico_clip, "viego": viego_clip}))
	# auto_play makes _receive attach the decoded stream to _music (play() stays skipped headless).
	audio.set("auto_play", true)
	audio.call("set_music_level", 100.0, false)
	audio.call("tema", "viegoRomantico")
	await _wait_until(func() -> bool: return received2.size() >= 1, 5000)
	check(received2.size() == 1 and received2[0][0] == "viegoRomantico", "romantico clip delivered")
	check(audio.get("_music").stream is AudioStreamWAV and audio.get("_music").stream.loop_mode == AudioStreamWAV.LOOP_DISABLED,
		"romantico plays without looping")
	check(audio.call("current_theme") == "viegoRomantico", "romantico scene recorded")
	audio.call("_on_music_finished")
	await _wait_until(func() -> bool: return received2.size() >= 2, 5000)
	check(received2.size() == 2 and received2[1][0] == "viego", "romantico finish switches to viego")
	check(audio.get("_music").stream is AudioStreamWAV and audio.get("_music").stream.loop_mode == AudioStreamWAV.LOOP_FORWARD,
		"fallback viego loops")
	check(audio.call("current_theme") == "viegoRomantico", "scene stays viegoRomantico after fallback")
	check(absf(float(audio.call("current_theme_gain")) - 0.24) < 0.00001, "fallback viego level 0.24")
	var fallback_stream: Variant = audio.get("_music").stream
	audio.call("tema", "viegoRomantico")
	for i in 6:
		await process_frame
	check(received2.size() == 2 and audio.get("_music").stream == fallback_stream,
		"repeated romantico request is ignored after fallback")
	audio.call("tema", "")
	audio.set("auto_play", false)
	audio.call("set_music_level", 24.0, false)

	# The real worker op the parent registers in engine.mjs.
	var session := BridgeSession.new()
	var reply := session.apply("audio_theme", {"id": "persecucion07"})
	var bridge_ready := false
	if reply.get("ok") == true:
		bridge_ready = true
		check(reply.get("result") is Dictionary, "audio_theme result is a reply dictionary")
		var live: Dictionary = reply.result
		check(live.get("id") == "persecucion07" and live.get("format") == "s16le" and int(live.get("rate")) == 22050, "audio_theme reply shape")
		check(Marshalls.base64_to_raw(str(live.get("base64", ""))).size() == 624808, "audio_theme PCM length")
		var live_stream: AudioStreamWAV = audio.call("decode_theme", live)
		check(live_stream != null and live_stream.mix_rate == 22050, "real Session audio_theme decodes to a 22050 Hz stream")
		if live_stream != null:
			check(_energy(live_stream) > 0.0001, "real Session audio_theme is audible")
		var missing := session.apply("audio_theme", {"id": "noche"})
		check(missing.get("ok") == true and missing.get("result") == null, "audio_theme unknown id returns null")
	else:
		var code := str(reply.get("result", {}).get("code", ""))
		check(code == "unknown_op", "bridge only fails with unknown_op while audio_theme is unregistered, got %s" % code)
		printerr("LA_CASA_AUDIO_BRIDGE_PENDING: register ['audio_theme', ...] in godot/bridge/engine.mjs; worker said %s" % code)
	session.close()

	if bridge_ready:
		# End to end through the controller's own loader and the real worker.
		var live_audio: Node = maker.new()
		live_audio.set("auto_play", false)
		root.add_child(live_audio)
		var got: Array = []
		live_audio.tema_ready.connect(func(id: String, stream: AudioStreamWAV) -> void: got.append([id, stream]))
		live_audio.call("tema", "persecucion07")
		await _wait_until(func() -> bool: return got.size() >= 1, 6000)
		check(got.size() == 1 and got[0][1].mix_rate == 22050 and got[0][1].data.size() == 624808, "controller tema() plays the real worker score")
		live_audio.free()

	audio.free()
	if not failures.is_empty():
		printerr("Audio failures (%d/%d checks): %s" % [failures.size(), checks, ", ".join(failures)])
		quit(1)
		return
	if not bridge_ready:
		print("LA_CASA_AUDIO_OK: %d checks passed; synthesized scores verified from the bridge module fixture, engine.mjs op pending" % checks)
	else:
		print("LA_CASA_AUDIO_OK: %d checks passed, including audio_theme through the real bridge worker" % checks)
	quit()

func _wait_until(done: Callable, timeout_ms: int) -> void:
	var started := Time.get_ticks_msec()
	while not done.call() and Time.get_ticks_msec() - started < timeout_ms:
		await process_frame
		OS.delay_msec(2)

class FakeBridge extends RefCounted:
	var clips: Dictionary
	func _init(payload: Variant, extra: Dictionary = {}) -> void:
		clips = extra.duplicate()
		if payload != null:
			clips["persecucion07"] = payload
	func apply(op: String, args: Dictionary = {}) -> Dictionary:
		if op == "audio_theme":
			var id := str(args.get("id", ""))
			if clips.has(id):
				return {"ok": true, "state": {}, "result": clips[id]}
		return {"ok": true, "state": {}, "result": null}
	func close() -> void:
		pass
