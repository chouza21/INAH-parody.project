extends SceneTree

var failures: PackedStringArray = []

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _energy(wav: AudioStreamWAV, start: float, length: float) -> float:
	var sum := 0.0
	var bytes := wav.data
	var from := int(start * wav.mix_rate)
	var to := mini(int((start + length) * wav.mix_rate), bytes.size() / 2)
	for i in range(from, to):
		var sample := float(bytes.decode_s16(i * 2)) / 32768.0
		sum += sample * sample
	return sum / maxf(float(to - from), 1.0)

func _test() -> void:
	var path := "res://scripts/foley.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot foley implementation missing")
		quit(1)
		return
	var maker: Script = load(path)
	var foley: Variant = maker.new()
	var knock: AudioStreamWAV = foley.wave("knock")
	check(knock.get_length() >= 1.016 and knock.get_length() < 1.025, "original knock cadence lasts roughly 1.02 seconds")
	for pulse: float in [0.0, 0.28, 0.69]:
		check(_energy(knock, pulse, 0.03) > 0.001, "audible knock event at %s" % pulse)
	check(_energy(knock, 0.57, 0.05) < 0.00001, "silent gap before final knock")
	check(foley.wave("wood").data != foley.wave("tile").data, "wood and tile footsteps are distinct")
	check(foley.wave("door").get_length() >= 0.31, "fridge door has its own sound")
	check(foley.wave("can").get_length() >= 1.14, "can pop and three sips have their own sound")
	check(foley.wave("not_playable") == null, "unknown foley cannot emit an audio resource")
	if not failures.is_empty():
		push_error("Foley failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_FOLEY_OK: timed knocks, surface steps, fridge and can")
	quit()
