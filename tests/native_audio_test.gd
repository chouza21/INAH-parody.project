extends SceneTree

const Bridge = preload("res://native/audio.gd")
var failures := 0

func check(condition: bool, message: String) -> void:
	if not condition:
		failures += 1
		push_error(message)

func _initialize() -> void:
	call_deferred("_verify")

func _verify() -> void:
	var args := OS.get_cmdline_user_args()
	if args.is_empty() or not FileAccess.file_exists(args[0]):
		push_error("Pass INAH_AUDIO_FIXTURE from the Node test as the first user argument")
		quit(2)
		return
	var frames: Array = JSON.parse_string(FileAccess.get_file_as_string(args[0]))
	var audio := Bridge.new()
	root.add_child(audio)
	audio.apply_audio(frames[0])
	check(not audio._running and audio._track.is_empty(), "audio stays inactive until original start")
	audio.apply_audio(frames[1])
	check(audio._running and audio._track == "persecucion", "original local OST dispatched")
	check(is_equal_approx(audio._knock_pan, float(frames[1].events[0].pan)), "original listener pan crossed JSON seam")
	check(is_equal_approx(audio._knock_distance, float(frames[1].events[0].distance)), "original door attenuation crossed JSON seam")
	var mp3 := audio._load_stream(frames[1].trackPath) as AudioStreamMP3
	check(mp3 != null and mp3.get_length() > 0, "local MP3 decoded by engine")
	for event in frames[1].events:
		if event.kind == "voice":
			var voice := audio._load_stream(event.path, int(event.offset), int(event.size)) as AudioStreamOggVorbis
			check(voice != null and voice.get_length() > 0, "packed local voice decoded by engine")
		elif event.get("tag") == "knock":
			var knock := audio._effect_stream(event)
			check(knock != null and absf(knock.get_length() - float(event.length)) < 0.001, "original knock rendered at source length")
			check(knock != null and knock.data.count(0) < knock.data.size(), "procedural effect is not silence")
	check(audio._load_stream("../local-media/musica/dia.mp3") == null, "nonlocal path refused")
	check(audio._load_stream("native-voice/voices.pack", 999999999, 300) == null, "voice range outside pack refused")

	audio.apply_audio(frames[2])
	check(not audio._running and audio._music_gain == 0.0, "original suspend and mute crossed JSON seam")
	check(audio._track == "persecucion", "suspend does not reset a retained soundtrack")
	audio.apply_audio(frames[3])
	check(audio._running and audio._track == "maxim" and audio._track_fallback, "original procedural fallback switched after resume")
	var wav := audio._load_stream(frames[3].trackPath) as AudioStreamWAV
	check(wav != null and wav.mix_rate == 22050 and wav.get_length() > 0, "original fallback WAV decoded by engine")
	audio.apply_audio(frames[4])
	check(audio._track.is_empty(), "null track clears selection")
	check(audio.get_child_count() == 0, "headless never created audio players")
	audio.queue_free()
	if failures == 0:
		print("INAH_NATIVE_AUDIO_OK: real bridge fixture, local assets, generated effects; no headless playback")
	quit(failures)
