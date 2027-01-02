extends RefCounted
## Nonmusical foley from src/sonido.js. This does not load or generate a score.

const RATE := 24000
const MIX_GAIN := 0.56
var _cache: Dictionary = {}

func wave(kind: String) -> AudioStreamWAV:
	if _cache.has(kind):
		return _cache[kind]
	var recipe: Array = []
	# [initial frequency, start gain, lowpass Hz, delay, duration, final frequency]
	match kind:
		"knock":
			for at: float in [0.0, 0.28, 0.69]:
				recipe.append_array([[124, 0.54, 0, at, 0.33, 54], [0, 0.39, 1150, at, 0.106, 0], [246, 0.135, 0, at, 0.182, 162]])
		"door": recipe = [[112, 0.14, 0, 0, 0.26, 46], [0, 0.13, 720, 0, 0.32, 0]]
		"can":
			recipe = [[1650, 0.052, 0, 0, 0.063, 790], [0, 0.175, 6400, 0.045, 0.56, 0]]
			for i in 3:
				recipe.append([254, 0.075, 0, 0.52 + i * 0.23, 0.17, 83])
		"wood": recipe = [[91, 0.116, 0, 0, 0.16, 39], [0, 0.16, 710, 0, 0.19, 0]]
		"tile": recipe = [[142, 0.116, 0, 0, 0.16, 39], [0, 0.16, 2400, 0, 0.19, 0]]
		_: return null
	var count := 0
	for event: Array in recipe:
		count = maxi(count, roundi((float(event[3]) + float(event[4])) * RATE))
	var samples := PackedFloat32Array()
	samples.resize(count)
	var rng := RandomNumberGenerator.new()
	rng.seed = 197 + kind.hash()
	for event: Array in recipe:
		_add_event(samples, event, rng)
	var data := PackedByteArray()
	data.resize(count * 2)
	for i in count:
		data.encode_s16(i * 2, roundi(clampf(samples[i] * MIX_GAIN, -1.0, 1.0) * 32767.0))
	var output := AudioStreamWAV.new()
	output.data = data
	output.format = AudioStreamWAV.FORMAT_16_BITS
	output.mix_rate = RATE
	_cache[kind] = output
	return output

func _add_event(samples: PackedFloat32Array, event: Array, rng: RandomNumberGenerator) -> void:
	var from := roundi(float(event[3]) * RATE)
	var length := mini(roundi(float(event[4]) * RATE), samples.size() - from)
	var frequency: float = event[0]
	var initial_gain: float = event[1]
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
