extends SceneTree

func _initialize() -> void:
	call_deferred("_test")

func _test() -> void:
	var path := "res://scripts/speech.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot speech controller missing")
		quit(1)
		return
	var speech: Node = load(path).new()
	speech.set("auto_play", false)
	root.add_child(speech)
	var received: Array[AudioStreamWAV] = []
	speech.connect("clip_ready", func(wave: AudioStreamWAV) -> void: received.append(wave))
	# Optional third argument (vozId) keeps the original lookup when empty.
	speech.call("request", "juan", "¡Holaaaa!", "")
	var start := Time.get_ticks_msec()
	while received.is_empty() and Time.get_ticks_msec() - start < 3000:
		await process_frame
		OS.delay_msec(2)
	if received.size() != 1 or received[0].mix_rate != 24000 or received[0].get_length() < 0.1:
		push_error("Native voice did not receive decoded original speech")
		speech.free()
		quit(1)
		return
	speech.call("request", "juan", "¡Holaaaa!", "")
	speech.call("silence")
	for i in 12:
		await process_frame
	check_no_second_clip(received)
	speech.free()

func check_no_second_clip(received: Array[AudioStreamWAV]) -> void:
	if received.size() != 1:
		push_error("A cancelled native voice leaked into the next panel")
		quit(1)
		return
	print("LA_CASA_SPEECH_OK: original local Opus decoded by native audio controller")
	quit()
