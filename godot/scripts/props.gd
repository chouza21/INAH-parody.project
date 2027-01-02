extends RefCounted
## Native presentational props outside the static export: TV screen states
## (src/tele.js), the red Yorick portrait (src/cuadro06.js), the bath stench
## smoke (src/hedor063.js) and the day-5 vigilia silhouette (figuras.vigilia).

const SCREENS := "res://assets/screens/"
const VIGILIA_ASSET := "res://assets/props/vigilia.webp"
const NEWS_DAYS := 5
const SMOKE_PUFFS := 14

var _tv: MeshInstance3D
var _tv_material: StandardMaterial3D
var _tv_textures: Dictionary = {}
var _tv_anomaly := ""
var _tv_emission := -1
var _tv_broken := false
var _tv_light: Light3D

var _cuadro: MeshInstance3D
var _cuadro_material: StandardMaterial3D
var _cuadro_light: OmniLight3D
var _cuadro_glow := 0.0

var _smoke: Node3D
var _puffs: Array[Sprite3D] = []

var _vigilia: MeshInstance3D

func bind(house: Node3D) -> void:
	_tv = house.find_child("TVScreen", true, false) as MeshInstance3D
	if _tv != null:
		var source: Material = _tv.get_active_material(0)
		if source == null and _tv.mesh != null:
			source = _tv.mesh.surface_get_material(0)
		if source is StandardMaterial3D:
			_tv_material = source.duplicate()
			_tv.set_surface_override_material(0, _tv_material)
	_cuadro = house.find_child("CuadroYorick", true, false) as MeshInstance3D
	if _cuadro != null:
		var portrait: Material = _cuadro.get_active_material(0)
		if portrait == null and _cuadro.mesh != null:
			portrait = _cuadro.mesh.surface_get_material(0)
		if portrait is StandardMaterial3D:
			_cuadro_material = portrait.duplicate()
			_cuadro_material.emission_enabled = false
			_cuadro.set_surface_override_material(0, _cuadro_material)
		_cuadro_light = OmniLight3D.new()
		_cuadro_light.name = "CuadroLoveLight"
		_cuadro_light.position = Vector3(-5.24, 1.32, -2.13)
		_cuadro_light.light_color = Color("ff1608")
		_cuadro_light.omni_range = 1.65
		_cuadro_light.omni_attenuation = 2.0
		_cuadro_light.light_energy = 0.0
		house.add_child(_cuadro_light)
	_build_smoke(house)
	_build_vigilia(house)

func _texture(file_name: String) -> Texture2D:
	if _tv_textures.has(file_name):
		return _tv_textures[file_name]
	var path := SCREENS + file_name
	var image := Image.new()
	var texture: Texture2D = null
	if FileAccess.file_exists(ProjectSettings.globalize_path(path)):
		if image.load(ProjectSettings.globalize_path(path)) == OK:
			texture = ImageTexture.create_from_image(image)
	elif ResourceLoader.exists(path):
		var loaded: Resource = load(path)
		if loaded is Texture2D:
			texture = loaded
	_tv_textures[file_name] = texture
	return texture

static func _vigilia_texture() -> Texture2D:
	var path := ProjectSettings.globalize_path(VIGILIA_ASSET)
	if FileAccess.file_exists(path):
		var image := Image.new()
		if image.load_webp_from_buffer(FileAccess.get_file_as_bytes(path)) == OK:
			return ImageTexture.create_from_image(image)
	if ResourceLoader.exists(VIGILIA_ASSET):
		var loaded: Resource = load(VIGILIA_ASSET)
		if loaded is Texture2D:
			return loaded
	return null

## main.js refresh(): tv.update(state.emision(), !!state.novedades062.tele)
static func emission_of(state: Dictionary) -> int:
	var day := int(state.get("dia", 1))
	var seen: bool = state.get("vistos", {}).get("boletin", false) == true
	return 3 if day > 3 and not seen else day

func set_tv_anomaly(mode: String) -> void:
	# source anomaliasVista07: 'invertida' | 'estatica' | 'casa' | null
	_tv_anomaly = mode if mode in ["invertida", "estatica", "casa"] else ""
	_apply_tv()

func update_tv(state: Dictionary) -> void:
	var emission := emission_of(state)
	var broken: bool = bool(state.get("novedades062", {}).get("tele", false))
	if emission == _tv_emission and broken == _tv_broken:
		return
	_tv_emission = emission
	_tv_broken = broken
	_apply_tv()

func _apply_tv() -> void:
	if _tv_light != null:
		_tv_light.light_energy = 0.0 if _tv_broken else 0.62 * 0.22
	if _tv_material == null:
		return
	var texture: Texture2D = null
	var invert := false
	if _tv_anomaly in ["estatica", "casa"]:
		texture = _texture("screen-%s.png" % ("static" if _tv_anomaly == "estatica" else "casa"))
	else:
		invert = _tv_anomaly == "invertida"
		texture = _texture("screen-broken.png") if _tv_broken else \
			_texture("screen-day-%d.png" % clampi(_tv_emission, 1, NEWS_DAYS))
	if texture != null:
		_tv_material.albedo_texture = texture
	_tv_material.uv1_scale = Vector3(-1.0, -1.0, 1.0) if invert else Vector3.ONE
	_tv_material.uv1_offset = Vector3(1.0, 1.0, 0.0) if invert else Vector3.ZERO

func register_tv_light(light: Light3D) -> void:
	_tv_light = light
	_apply_tv()

## src/cuadro06.js: active at night with Astolfo dead.
static func cuadro_invocable(state: Dictionary) -> bool:
	return state.get("noche", false) == true and state.get("estados", {}).get("astolfo") == "muerto"

func update_cuadro(state: Dictionary, time: float) -> void:
	var active := cuadro_invocable(state)
	var glow := (1.0 + 0.15 * sin(time * 2.0)) if active else 0.0
	if _cuadro_material != null:
		if _cuadro_light != null:
			_cuadro_light.light_energy = glow * 0.72
		_cuadro_material.emission_enabled = active
		if active:
			_cuadro_material.emission = Color("ff1406")
			if _cuadro_material.albedo_texture != null:
				_cuadro_material.emission_texture = _cuadro_material.albedo_texture
			_cuadro_material.emission_energy_multiplier = glow * 1.6

## terror07.mjs bano07(): banoDesde > 0 && dia >= banoDesde && dia <= banoHasta.
static func bano(state: Dictionary) -> bool:
	var t: Dictionary = state.get("terror07", {})
	var since := int(t.get("banoDesde", 0))
	if since <= 0:
		return false
	var until := int(t.get("banoHasta", 0))
	if until == 0:
		until = since + 1
	var day := int(state.get("dia", 0))
	return day >= since and day <= until

func _build_smoke(house: Node3D) -> void:
	var gradient := Gradient.new()
	gradient.set_color(0, Color(0.663, 0.741, 0.337, 0.68))
	gradient.set_color(1, Color(0.522, 0.608, 0.188, 0.0))
	gradient.add_point(0.42, Color(0.537, 0.627, 0.247, 0.41))
	var texture := GradientTexture2D.new()
	texture.gradient = gradient
	texture.width = 64
	texture.height = 64
	texture.fill = GradientTexture2D.FILL_RADIAL
	texture.fill_from = Vector2(0.5, 0.5)
	texture.fill_to = Vector2(0.97, 0.5)
	_smoke = Node3D.new()
	_smoke.name = "HedorBath"
	_smoke.position = Vector3.ZERO
	house.add_child(_smoke)
	for i in SMOKE_PUFFS:
		var puff := Sprite3D.new()
		puff.texture = texture
		puff.billboard = BaseMaterial3D.BILLBOARD_ENABLED
		puff.pixel_size = 1.0 / 64.0
		puff.shaded = false
		puff.double_sided = true
		puff.no_depth_test = false
		_smoke.add_child(puff)
		_puffs.append(puff)
	_smoke.visible = false

func update_smoke(state: Dictionary, time: float, player_position: Vector3) -> void:
	if _smoke == null:
		return
	var inside := bano(state) and player_position.x > 1.34 and player_position.z > -2.0 and player_position.z < 1.0
	_smoke.visible = inside
	if not inside:
		return
	for i in SMOKE_PUFFS:
		var a := i * 2.399963
		var f := fposmod(time * (0.33 + (i % 4) * 0.018) + float(i) / SMOKE_PUFFS, 1.0)
		_puffs[i].position = Vector3(
			4.01 + sin(a + f * 5.0) * (0.08 + 0.17 * f),
			0.56 + f * 1.04,
			0.31 + cos(a + f * 6.0) * (0.09 + 0.2 * f))
		_puffs[i].scale = Vector3.ONE * (0.14 + 0.46 * f)
		_puffs[i].modulate = Color(1.0, 1.0, 1.0, sin(PI * f) * 0.68)

func _build_vigilia(house: Node3D) -> void:
	var texture := _vigilia_texture()
	if texture == null:
		return
	var quad := QuadMesh.new()
	quad.size = Vector2(1.0, 1.0)
	_vigilia = MeshInstance3D.new()
	_vigilia.name = "Vigilia"
	_vigilia.mesh = quad
	var material := StandardMaterial3D.new()
	material.albedo_texture = texture
	material.albedo_color = Color("716985")
	material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	material.alpha_scissor_threshold = 0.3
	material.cull_mode = BaseMaterial3D.CULL_DISABLED
	material.roughness = 1.0
	_vigilia.material_override = material
	var aspect := float(texture.get_width()) / float(texture.get_height())
	_vigilia.scale = Vector3(1.72 * aspect, 1.72, 1.0)
	_vigilia.position = Vector3(-3.17, 0.86, -4.21)
	_vigilia.rotation.y = -PI / 2.0
	_vigilia.visible = false
	house.add_child(_vigilia)

func vigilia(on: bool) -> void:
	if _vigilia != null:
		_vigilia.visible = on
