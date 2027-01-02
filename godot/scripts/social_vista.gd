extends RefCounted
## Native La Casa 0.8 social scenes.
##
## Direct port of src/escenaSocial08.js (`cuadroSocial08`, `tableroSocial08` and the
## `escenaSocial08` controller) plus the framing defaults of `enmarcarSocial08` in
## src/social08.mjs. Rules for who is available, whether the broken chair or the
## moved renovation chair apply, and whether Pablo is isolated stay in the Node
## worker: the controller reads them through worker ops and the state snapshot.
##
## Parent contract (game.gd):
##   var social := Social.new()
##   social.bind(Callable(_rules, "apply"), residents, camera)   # apply(op, args) -> {ok,state,result}
##   social.state_setter = func() -> Dictionary: return state    # optional; otherwise `snapshot` is used
##   # (or call social.set_state(state) whenever state changes)
##   social.iniciar(evento)      # evento = an agenda entry {k, participantes, ...}; true when framed
##   social.hablar(id, expresion)  # per dialogue page while active
##   social.cerrar()             # when the dialogue ends
##   social.camara()             # internal Camera3D while active, the parent camera otherwise
## `iniciar` also makes its internal camera current (and restores the parent one in
## `cerrar`) when both cameras live in the same viewport.

const IGNORADOS := ["yo", "protagonista", "relato"]
const NO_HABLANTES := ["relato", "protagonista", "yo", "narrador", "nota"]
# src/ciclo06.js `especiales`; there is no worker op for `temporal(id)`.
const TEMPORALES := ["doble", "yorick", "inspector", "repartidor", "vendedor", "persona"]

# src/social08.mjs framing tables (used only when the event brings no `lugar`).
const SALON_K := ["JI01", "JI02", "JS01", "JM01", "JA01", "JA08", "JA13", "JA31", "JA34"]
const COCINA_K := ["MI05", "GI01", "GI02", "JG01", "23.3", "20.3", "JA09", "JA37", "16.3",
	"16.4", "16.5", "cafe08:disputa", "cafe08:inversion", "cafe08:historia", "21.2",
	"evento:mueble", "torcido"]
const BEBIDAS_K := ["JM03", "MF05"]
const GP_COCINA := ["GP01", "GP02", "GP03", "GP06", "GP10", "GP11", "GP12"]

# Encuadres dentro de la casa: los puntos son apoyos, no centros de textura.
const ESPACIOS := {
	"salon": {
		"cam": [-2.57, 1.52, 4.27], "mira": [-4.33, 1.14, 2.44],
		"plazas": [[-4.39, 3.8], [-4.45, 0.94], [-3.63, 0.78], [-2.81, 0.72], [-4.25, 4.68]],
		"isma": {"pose": "tercero", "base": [-5.01, 0.525, 1.68], "yaw": PI / 2.0, "ancla": "tercero"},
		"astolfo": {"pose": "butaca", "base": [-2.45, 0.522, -0.28], "yaw": -PI / 2.0},
		"sofa": {"pose": "calvo", "base": [-4.9, 0.525, 2.41], "yaw": PI / 2.0, "ancla": "calvo"},
	},
	"cocina": {
		"cam": [4.67, 1.57, 3.24], "mira": [2.78, 1.15, 4.26],
		"plazas": [[2.20, 3.1], [3.58, 4.94], [3.39, 5.48], [1.78, 3.33], [2.98, 2.72]],
		"isma": {"pose": "tabique", "base": [2.53, 0.81, 5.32], "yaw": 2.33},
	},
	"pasillo": {
		"cam": [0.03, 1.58, -0.16], "mira": [-0.04, 1.12, -4.06],
		"plazas": [[-0.55, -4.28], [0.48, -4.17], [0.01, -5.24], [-0.50, -5.59], [0.5, -5.59]],
	},
	"recibidor": {
		"cam": [0.03, 1.53, 1.67], "mira": [0.03, 1.11, 4.18],
		"plazas": [[-0.49, 4.10], [0.48, 4.07], [0, 5.28], [-0.48, 5.62], [0.41, 5.55]],
	},
	"despensa": {
		"cam": [4.97, 1.43, 1.24], "mira": [5.04, 1.02, 2.42],
		"plazas": [[4.83, 2.38], [5.30, 2.51]],
	},
	"investigacion": {
		"cam": [1.71, 1.54, -3.22], "mira": [3.39, 1.13, -3.88],
		"plazas": [[2.87, -3.17], [3.56, -4.39], [4.03, -3.58], [3.43, -4.93]],
		"astolfo": {"pose": "cama", "base": [4.54, 0.681, -4.58], "yaw": 0},
	},
}

# Recortes de pie, independientes de la actividad que tenían antes de hablar.
const DE_PIE := {
	"maxim": {"pose": "muro"}, "pablo": {"pose": "pasillo"}, "switchboy": {"pose": "aura"},
	"gabri": {"pose": "obra"}, "juan": {"pose": "fregadero", "width": 0.74},
	"gojo": {"pose": "bodega"}, "viego": {"pose": "pasillo"},
}

const TABLERO_NAME := "Tablero social 08"
const TABLERO_POSITION := Vector3(2.59, 0.817, 4.647)
const TABLERO_MARCO := 0x502e20
const TABLERO_COLORES := [0xe8c999, 0x603e2a, 0xe8dfcf, 0x292124]
const TABLERO_PIEZAS := [
	[0, 0, 1], [0, 2, 1], [0, 4, 1], [1, 1, 0], [1, 3, 0], [2, 4, 0], [3, 5, 0],
	[7, 2, 1], [7, 4, 1], [7, 7, 1], [6, 0, 0], [6, 2, 0], [5, 4, 0], [4, 2, 0],
]
const HIDE_RADIUS := 0.76
const FOV_BASE := 64.3

# Dependencies supplied by the parent (see the header contract).
var apply: Callable
var residents: Variant = null
var player_camera: Camera3D = null
var state: Dictionary = {}
var state_setter: Callable
var aspect_provider: Callable

# Active scene state.
var _cuadro: Dictionary = {}
var _hablante := ""
var _ocultos: Array = []
var _cam: Camera3D = null
var _tablero: Node3D = null

# ---------------------------------------------------------------------------------------------
# Pure rule tables (src/escenaSocial08.js + src/social08.mjs).

static func _dict(value: Variant) -> Dictionary:
	return value if value is Dictionary else {}

static func _list(value: Variant) -> Array:
	return value if value is Array else []

static func hablantes(lineas: Array) -> Array:
	var ids: Array = []
	for raw: Variant in lineas:
		if not raw is Dictionary:
			continue
		var id := str((raw as Dictionary).get("id", ""))
		if id in NO_HABLANTES or ids.has(id):
			continue
		ids.append(id)
	return ids

## enmarcarSocial08(s, r): fills `lugar` and `encuadre` defaults from `k`.
static func enmarcarSocial08(hechos: Dictionary, evento: Variant) -> Variant:
	if not evento is Dictionary:
		return null
	var r: Dictionary = evento
	var k := ""
	if r.get("k") is String:
		k = r.get("k")
	var lugar: Variant = r.get("lugar")
	var encuadre: Variant = r.get("encuadre")
	if encuadre == null:
		encuadre = "ajedrez" if k.begins_with("ajedrez08:") else null
	var participantes: Variant = r.get("participantes")
	if not participantes is Array:
		participantes = hablantes(_list(r.get("lineas")))
	var lugar_falsy := false
	match typeof(lugar):
		TYPE_NIL: lugar_falsy = true
		TYPE_BOOL: lugar_falsy = lugar == false
		TYPE_STRING: lugar_falsy = (lugar as String).is_empty()
		TYPE_INT: lugar_falsy = int(lugar) == 0
		TYPE_FLOAT: lugar_falsy = float(lugar) == 0.0
	if lugar_falsy:
		var aislado: bool = bool(hechos.get("pablo_aislado", false))
		if k.begins_with("gagTV062:") or k in SALON_K or k.begins_with("VG") or k.begins_with("tele"):
			lugar = "salon"
		elif k in BEBIDAS_K:
			lugar = "cocina" if (participantes as Array).has("isma") else "despensa"
		elif k == "GP13":
			lugar = "cocina" if (bool(hechos.get("maxim_cuarto", false)) and not aislado) else "investigacion"
		elif k == "PM02" or k == "P08":
			lugar = "pasillo"
		elif k.begins_with("ajedrez08:"):
			lugar = "cocina"
			encuadre = "ajedrez"
		elif k in COCINA_K or k in GP_COCINA:
			lugar = "salon" if (participantes as Array).has("astolfo") else "cocina"
		elif k.begins_with("GP") and aislado:
			lugar = "investigacion"
	var out: Dictionary = r.duplicate(true)
	out["participantes"] = (participantes as Array).duplicate()
	out["lugar"] = lugar
	out["encuadre"] = encuadre
	return out

static func _sitio(e: Dictionary, id: String, sofa: bool) -> Variant:
	if id == "maxim":
		return e.get("sofa") if sofa else null
	return e.get(id)

static func _compatible(lugar: String, ids: Array, sofa: bool) -> bool:
	if not ESPACIOS.has(lugar):
		return false
	var e: Dictionary = ESPACIOS[lugar]
	var plazas_usadas := 0
	for raw: Variant in ids:
		var id := str(raw)
		if _sitio(e, id, sofa) != null:
			continue
		if not DE_PIE.has(id):
			return false
		plazas_usadas += 1
	return plazas_usadas <= (e.get("plazas") as Array).size()

## cuadroSocial08(s, evento). `hechos` carries the state facts derived from the worker:
##   dia: int, apto: Callable(id)->bool, persecucion: String (active chase id or ""),
##   pablo_aislado: bool, silla08: String (estado or ""), silla_obra07: [dx, dz],
##   maxim_cuarto: bool.
## Returns {lugar, poses, cam, mira, encuadre} or null when the scene cannot be framed.
static func cuadroSocial08(hechos: Dictionary, evento: Variant) -> Variant:
	if not evento is Dictionary:
		return null
	var enmarcado: Variant = enmarcarSocial08(hechos, evento)
	if not enmarcado is Dictionary:
		return null
	var ev: Dictionary = enmarcado
	var ids: Array = []
	for raw: Variant in _list(ev.get("participantes")):
		var id := str(raw)
		if id in IGNORADOS or ids.has(id):
			continue
		ids.append(id)
	if ids.size() < 2:
		return null
	var apto: Callable = hechos.get("apto") if hechos.get("apto") is Callable else Callable()
	var persecucion := str(hechos.get("persecucion", ""))
	for raw: Variant in ids:
		var id := str(raw)
		if not apto.is_valid() or not bool(apto.call(id)):
			return null
		if id in TEMPORALES:
			return null
		if not persecucion.is_empty() and persecucion == id:
			return null
	var aislado: bool = bool(hechos.get("pablo_aislado", false))
	if ids.has("pablo") and aislado and ev.get("lugar") != "investigacion":
		return null
	# El sofá es el tema de este evento. Los demás encuadres de salón se quedan de pie.
	var sofa: bool = ev.get("encuadre") == "sofa"
	var eleccion: Array = []
	for candidate: String in ["salon", "cocina", "pasillo", "recibidor"]:
		if _compatible(candidate, ids, sofa):
			eleccion.append(candidate)
	var dia_val: Variant = hechos.get("dia", 0)
	var semilla := 0
	if dia_val is int or dia_val is float:
		semilla = int(dia_val)
	if semilla == 0:
		semilla = 1
	var k := ""
	if ev.get("k") is String:
		k = ev.get("k")
	for i in k.length():
		semilla = (semilla * 31 + k.unicode_at(i)) & 0xFFFFFFFF
	var lugar_val: Variant = ev.get("lugar")
	var lugar := ""
	if lugar_val == null:
		if eleccion.is_empty() or semilla < 0:
			return null
		lugar = str(eleccion[semilla % eleccion.size()])
	else:
		lugar = str(lugar_val)
	if not _compatible(lugar, ids, sofa):
		return null
	var e: Dictionary = (ESPACIOS[lugar] as Dictionary).duplicate(true)
	# Astolfo ocupa su butaca real; cambia el encuadre para mostrar también el extremo norte.
	if lugar == "salon" and ids.has("astolfo"):
		e["cam"] = [-3.1, 1.54, 2.98]
		e["mira"] = [-3.42, 1.12, 0.60]
		e["plazas"] = [[-4.89, 0.83], [-3.94, 0.39], [-2.97, 0.70], [-4.55, 1.14], [-2.08, 0.82]]
	elif lugar == "salon" and sofa and ids.has("maxim"):
		e["cam"] = [-2.79, 1.51, 2.53]
		e["mira"] = [-4.66, 1.04, 2.49]
		e["plazas"] = [[-4.0, 1.19], [-4.02, 3.62], [-4.46, 4.23]]
	elif lugar == "salon" and not ids.has("isma"):
		e["cam"] = [-2.68, 1.51, 3.93]
		e["mira"] = [-4.42, 1.13, 2.51]
		e["plazas"] = [[-4.51, 3.72], [-4.45, 1.11], [-3.33, 0.98], [-4.97, 4.49], [-3.46, 4.98]]
	if lugar == "cocina" and ev.get("encuadre") == "ajedrez":
		e["cam"] = [4.31, 1.75, 4.60]
		e["mira"] = [2.52, 1.16, 4.58]
		e["plazas"] = [[2.24, 3.37], [3.27, 5.22], [2.02, 5.40]]
	if lugar == "cocina" and ids.has("isma"):
		if str(hechos.get("silla08", "")) in ["rota", "apanada"]:
			# Desde el lado opuesto, la mesa oculta el borde inferior del recorte de busto.
			e["cam"] = [4.16, 1.69, 5.42]
			e["mira"] = [2.72, 1.12, 4.2]
			e["plazas"] = [[2.03, 5.31], [3.20, 3.19], [2.58, 2.77], [4.09, 3.39]]
			e["isma"] = {"pose": "tabique", "base": [2.336, 0.81, 4.04], "yaw": 0.91}
		else:
			var offset: Array = _list(hechos.get("silla_obra07"))
			var dx := float(offset[0]) if offset.size() > 0 else 0.0
			var dz := float(offset[1]) if offset.size() > 1 else 0.0
			var ancla: Dictionary = (e["isma"] as Dictionary).duplicate(true)
			ancla["base"] = [2.53 + dx, 0.81, 5.32 + dz]
			e["isma"] = ancla
	if lugar == "investigacion" and aislado and ids.has("pablo"):
		e["cam"] = [2.13, 1.53, -3.18]
		e["mira"] = [4.02, 1.15, -3.91]
		e["pablo"] = {"pose": "aislado", "base": [4.67, 0.67, -4.43], "yaw": -0.80}
	var n := 0
	var poses: Dictionary = {}
	var plazas: Array = e.get("plazas", [])
	var cam: Array = e.get("cam", [0.0, 0.0, 0.0])
	for raw: Variant in ids:
		var rid := str(raw)
		var fija: Variant = null
		if rid == "maxim":
			if sofa:
				fija = e.get("sofa")
		else:
			fija = e.get(rid)
		if fija is Dictionary:
			poses[rid] = (fija as Dictionary).duplicate(true)
		else:
			if n >= plazas.size():
				return null
			var plaza: Array = plazas[n]
			n += 1
			var x := float(plaza[0])
			var z := float(plaza[1])
			var pose: Dictionary = {}
			if DE_PIE.has(rid):
				pose = (DE_PIE[rid] as Dictionary).duplicate(true)
			pose["base"] = [x, 0.024, z]
			pose["yaw"] = atan2(float(cam[0]) - x, float(cam[2]) - z)
			poses[rid] = pose
	return {
		"lugar": lugar, "poses": poses, "cam": cam.duplicate(), "mira": (e.get("mira", []) as Array).duplicate(),
		"encuadre": ev.get("encuadre"),
	}

# ---------------------------------------------------------------------------------------------
# Tablero social 08 (src/escenaSocial08.js `tableroSocial08`).

static func _material(color: int) -> StandardMaterial3D:
	var material := StandardMaterial3D.new()
	material.albedo_color = Color8((color >> 16) & 0xFF, (color >> 8) & 0xFF, color & 0xFF)
	material.roughness = 1.0
	return material

static func tableroSocial08() -> Node3D:
	var group := Node3D.new()
	group.name = TABLERO_NAME
	group.position = TABLERO_POSITION
	var marcos := _material(TABLERO_MARCO)
	var colores: Array = []
	for color: int in TABLERO_COLORES:
		colores.append(_material(color))
	var marco_mesh := BoxMesh.new()
	marco_mesh.size = Vector3(0.292, 0.014, 0.292)
	var pieza := func(mesh: Mesh, material: Material, x: float, y: float, z: float, nombre: String) -> MeshInstance3D:
		var instance := MeshInstance3D.new()
		instance.name = nombre
		instance.mesh = mesh
		instance.material_override = material
		instance.position = Vector3(x, y, z)
		group.add_child(instance)
		return instance
	pieza.call(marco_mesh, marcos, 0.0, 0.0, 0.0, "Marco")
	var cuadrito := BoxMesh.new()
	cuadrito.size = Vector3(0.034, 0.004, 0.034)
	for f in 8:
		for c in 8:
			pieza.call(cuadrito, colores[(f + c) % 2], (c - 3.5) * 0.034, 0.009, (f - 3.5) * 0.034,
				"Cuadro_%d_%d" % [f, c])
	var peon := CylinderMesh.new()
	peon.top_radius = 0.007
	peon.bottom_radius = 0.011
	peon.height = 0.024
	peon.radial_segments = 8
	peon.rings = 1
	var alta := CylinderMesh.new()
	alta.top_radius = 0.011
	alta.bottom_radius = 0.013
	alta.height = 0.043
	alta.radial_segments = 8
	alta.rings = 1
	var index := 0
	for raw: Variant in TABLERO_PIEZAS:
		var entry: Array = raw
		var f := int(entry[0])
		var c := int(entry[1])
		var t := int(entry[2])
		pieza.call(alta if t != 0 else peon, colores[2 if f < 4 else 3], (c - 3.5) * 0.034,
			0.033 if t != 0 else 0.023, (f - 3.5) * 0.034, "Pieza_%d" % index)
		index += 1
	return group

# ---------------------------------------------------------------------------------------------
# Controller (src/escenaSocial08.js `escenaSocial08`).

func bind(p_apply: Callable, p_residents: Variant, p_camera: Camera3D) -> void:
	apply = p_apply
	residents = p_residents
	player_camera = p_camera

func _notification(what: int) -> void:
	# The board survives between ajedrez scenes like the source's cached group, but a
	# detached Node3D is not owned by the tree: release it with the controller.
	if what == NOTIFICATION_PREDELETE and _tablero != null and is_instance_valid(_tablero):
		if _tablero.get_parent() == null:
			_tablero.free()

func set_state(next: Dictionary) -> void:
	state = next

func refresh_state() -> void:
	_call("snapshot")

func is_active() -> bool:
	return not _cuadro.is_empty()

var activa: bool:
	get:
		return is_active()

func lugar() -> Variant:
	if _cuadro.is_empty():
		return null
	return _cuadro.get("lugar")

func cuadro() -> Dictionary:
	return _cuadro

func tablero() -> Node3D:
	return _tablero

func _call(op: String, args: Dictionary = {}) -> Dictionary:
	if not apply.is_valid():
		return {"ok": false, "state": {}, "result": null}
	var reply: Variant = apply.call(op, args)
	if not reply is Dictionary:
		return {"ok": false, "state": {}, "result": null}
	var out: Dictionary = reply
	if out.get("ok", false) == true and out.get("state") is Dictionary and not (out.get("state") as Dictionary).is_empty():
		state = out.get("state")
	return out

func _apto(id: String) -> bool:
	var reply := _call("apto", {"id": id})
	return reply.get("ok", false) == true and reply.get("result", false) == true

func _has_resident_method(name: String) -> bool:
	return residents != null and residents is Object and (residents as Object).has_method(name)

func _root_of(id: String) -> Variant:
	if not _has_resident_method("root_of"):
		return null
	return residents.call("root_of", id)

## Worker-backed state facts consumed by `cuadroSocial08`:
## apto(id) via the `apto` op, silla08.estado / investigacion07.analisisDia /
## persecucion / maxim08.cuarto from the state snapshot, and the renovation chair
## offset from `renovation_view` (src/obra07.mjs transformacionMuebleObra07).
## pabloAislado07 (src/investigacion07.mjs) is `analisisDia && 1 <= dia - analisisDia + 1
## <= 3 && apto('pablo')`; it is computed here from those same state fields.
func _hechos() -> Dictionary:
	var st: Dictionary = state
	if state_setter.is_valid():
		var fresh: Variant = state_setter.call()
		if fresh is Dictionary:
			st = fresh
			state = st
	elif apply.is_valid():
		_call("snapshot")
		st = state
	var apto_cache: Dictionary = {}
	var apto_callable := func(id: String) -> bool:
		if not apto_cache.has(id):
			apto_cache[id] = _apto(id)
		return bool(apto_cache[id])
	var dia := 0
	if st.get("dia") is int or st.get("dia") is float:
		dia = int(st.get("dia"))
	var analisis := 0
	var analisis_val: Variant = _dict(st.get("investigacion07")).get("analisisDia")
	if analisis_val is int or analisis_val is float:
		analisis = int(analisis_val)
	var aislado := false
	if analisis != 0:
		var day := dia - analisis + 1
		aislado = day >= 1 and day <= 3 and bool(apto_callable.call("pablo"))
	var persecucion := ""
	var activa: Variant = _dict(st.get("persecucion")).get("activa")
	if activa is Dictionary and (activa as Dictionary).get("id") != null:
		persecucion = str((activa as Dictionary).get("id"))
	var silla_estado := str(_dict(st.get("silla08")).get("estado", ""))
	var maxim_cuarto := false
	var cuarto: Variant = _dict(st.get("maxim08")).get("cuarto")
	if cuarto is int or cuarto is float:
		maxim_cuarto = int(cuarto) != 0
	elif cuarto is String or cuarto is bool:
		maxim_cuarto = bool(cuarto)
	var offset := [0.0, 0.0]
	if apply.is_valid():
		var view := _call("renovation_view")
		if view.get("ok", false) == true and view.get("result") is Dictionary:
			var transforms: Variant = (view.get("result") as Dictionary).get("transforms")
			if transforms is Dictionary:
				var silla: Variant = (transforms as Dictionary).get("silla")
				if silla is Array and (silla as Array).size() >= 2:
					offset = [float((silla as Array)[0]), float((silla as Array)[1])]
	return {
		"dia": dia, "apto": apto_callable, "persecucion": persecucion,
		"pablo_aislado": aislado, "silla08": silla_estado,
		"silla_obra07": offset, "maxim_cuarto": maxim_cuarto,
	}

func _ensure_cam() -> void:
	if _cam == null:
		_cam = Camera3D.new()
		_cam.name = "SocialCamera08"
		_cam.keep_aspect = Camera3D.KEEP_HEIGHT
	if player_camera != null:
		_cam.near = player_camera.near
		_cam.far = player_camera.far
	if _cam.get_parent() == null and player_camera != null:
		var host: Node = player_camera.get_parent()
		if host == null:
			host = player_camera
		host.add_child(_cam)

func _place_cam(cam: Array, mira: Array) -> void:
	if _cam == null:
		return
	var eye := Vector3(float(cam[0]), float(cam[1]), float(cam[2]))
	var target := Vector3(float(mira[0]), float(mira[1]), float(mira[2]))
	var direction := target - eye
	if direction.is_zero_approx():
		return
	var up := Vector3.UP
	if absf(direction.normalized().dot(up)) > 0.999:
		up = Vector3.BACK
	_cam.global_transform = Transform3D(Basis.looking_at(direction, up), eye)

func _aspect() -> float:
	if aspect_provider.is_valid():
		var value: Variant = aspect_provider.call()
		if value is float or value is int:
			return float(value)
	if player_camera != null:
		var viewport: Viewport = player_camera.get_viewport()
		if viewport != null:
			var size := viewport.get_visible_rect().size
			if size.x > 0.0 and size.y > 0.0:
				return size.x / size.y
	return 16.0 / 9.0

func camara() -> Camera3D:
	if _cuadro.is_empty() or _cam == null:
		return player_camera
	var aspect := _aspect()
	var fov := FOV_BASE
	if aspect < 1.6:
		fov = 2.0 * atan(tan(PI / 5.6) * 1.6 / aspect) * 180.0 / PI
	_cam.fov = fov
	return _cam

func iniciar(evento: Dictionary) -> bool:
	if not _cuadro.is_empty():
		return false
	if not _has_resident_method("set_social"):
		return false
	if not apply.is_valid():
		return false
	var hechos := _hechos()
	var nuevo: Variant = cuadroSocial08(hechos, evento)
	if not nuevo is Dictionary:
		return false
	var cuadro_nuevo: Dictionary = nuevo
	var poses: Dictionary = cuadro_nuevo.get("poses", {})
	for raw: Variant in poses.keys():
		var root: Variant = _root_of(str(raw))
		if not root is Node3D or (root as Node3D).get_parent() == null:
			return false
	_ensure_cam()
	_place_cam(_list(cuadro_nuevo.get("cam")), _list(cuadro_nuevo.get("mira")))
	_cuadro = cuadro_nuevo
	_hablante = ""
	_ocultos.clear()
	residents.call("set_social", poses)
	_hide_nearby(poses, hechos)
	if str(cuadro_nuevo.get("encuadre", "")) == "ajedrez":
		_attach_board(poses)
	if _cam != null and _cam.is_inside_tree():
		_cam.make_current()
	return true

func _hide_nearby(poses: Dictionary, hechos: Dictionary) -> void:
	var apto: Callable = hechos.get("apto") if hechos.get("apto") is Callable else Callable()
	var candidates: Array = _list(state.get("casa"))
	for raw: Variant in candidates:
		var id := str(raw)
		if poses.has(id):
			continue
		var root: Variant = _root_of(id)
		if not root is Node3D or (root as Node3D).get_parent() == null:
			continue
		if not _has_resident_method("visible_of") or not bool(residents.call("visible_of", id)):
			continue
		if not apto.is_valid() or not bool(apto.call(id)):
			continue
		var estado := ""
		if _has_resident_method("estado_of"):
			estado = str(residents.call("estado_of", id))
		if estado == "muerto" or estado == "inconsciente":
			continue
		var at: Vector3 = (root as Node3D).position
		var close := false
		for raw_id: Variant in poses.keys():
			var base: Array = _list((poses[raw_id] as Dictionary).get("base"))
			if base.size() < 3:
				continue
			if Vector2(at.x - float(base[0]), at.z - float(base[2])).length() < HIDE_RADIUS:
				close = true
				break
		if close:
			if _has_resident_method("set_hidden"):
				residents.call("set_hidden", id, true)
			_ocultos.append(id)

func _attach_board(poses: Dictionary) -> void:
	if _tablero == null:
		_tablero = tableroSocial08()
	var first := ""
	for raw: Variant in poses.keys():
		first = str(raw)
		break
	if first.is_empty():
		return
	var root: Variant = _root_of(first)
	if not root is Node3D:
		return
	var parent: Node = (root as Node3D).get_parent()
	if parent == null:
		return
	if _tablero.get_parent() != null:
		_tablero.get_parent().remove_child(_tablero)
	parent.add_child(_tablero)
	_tablero.position = TABLERO_POSITION

func hablar(id: String, expresion: Variant = null) -> bool:
	if _cuadro.is_empty():
		return false
	var poses: Dictionary = _cuadro.get("poses", {})
	if not _hablante.is_empty() and _hablante != id and _has_resident_method("hablar"):
		residents.call("hablar", _hablante, false)
	_hablante = id if poses.has(id) else ""
	if not _hablante.is_empty() and _has_resident_method("hablar"):
		residents.call("hablar", _hablante, true, expresion)
	return true

func cerrar() -> bool:
	if _cuadro.is_empty():
		return false
	_cuadro = {}
	_hablante = ""
	if _tablero != null and _tablero.get_parent() != null:
		_tablero.get_parent().remove_child(_tablero)
	for raw: Variant in _ocultos:
		if _has_resident_method("set_hidden"):
			residents.call("set_hidden", str(raw), false)
	_ocultos.clear()
	if _has_resident_method("set_social"):
		residents.call("set_social", null)
	if player_camera != null and player_camera.is_inside_tree():
		player_camera.make_current()
	return true
