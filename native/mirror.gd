extends Node
## Single planar reflector, rendered by Blazium into its own texture.
const REFLECTOR_LAYER := 2
const VIEWPORT_WIDTH := 384
const SURFACE := """
shader_type spatial;
render_mode unshaded, cull_back, fog_disabled;
uniform sampler2D reflected_world : repeat_disable, filter_linear;
uniform vec4 tint : source_color = vec4(0.5, 0.5, 0.5, 1.0);
void fragment() {
	vec3 source = texture(reflected_world, vec2(1.0) - UV).rgb;
	vec3 low = 2.0 * source * tint.rgb;
	vec3 high = 1.0 - 2.0 * (1.0 - source) * (1.0 - tint.rgb);
	ALBEDO = mix(low, high, step(vec3(0.5), source));
}
"""
var _viewport: SubViewport
var _camera: Camera3D
var _surface: ShaderMaterial
var _tint := Color.TRANSPARENT

func reflect(node: GeometryInstance3D, viewer: Camera3D, size: Vector2, tint: Color) -> bool:
	var frame := node.global_transform.orthonormalized()
	var actual: Vector3 = frame.affine_inverse() * viewer.global_position
	if actual.z <= 0.015 or size.x <= 0.0 or size.y <= 0.0:
		return false
	_ensure(viewer)
	var reflected_eye := Vector3(actual.x, actual.y, -actual.z)
	# Looking through the reflector plane from behind it keeps the near plane
	# parallel to the glass. This clips the backing wall without touching meshes.
	_camera.global_transform = Transform3D(Basis(-frame.basis.x, frame.basis.y, -frame.basis.z), frame * reflected_eye)
	var near := actual.z + 0.001
	var scale := near / actual.z
	var dims := Vector2(size.x * node.global_basis.x.length(), size.y * node.global_basis.y.length())
	var pixels := Vector2i(VIEWPORT_WIDTH, maxi(1, roundi(VIEWPORT_WIDTH * dims.y / dims.x)))
	if _viewport.size != pixels:
		_viewport.size = pixels
	_camera.set_frustum(dims.y * scale, Vector2(actual.x, -actual.y) * scale, near, maxf(near + 1.0, viewer.far))
	if _tint != tint:
		_tint = tint
		_surface.set_shader_parameter("tint", tint)
	node.layers = 1 << (REFLECTOR_LAYER - 1)
	node.material_override = _surface
	_viewport.render_target_update_mode = SubViewport.UPDATE_ONCE
	return true

func sleep() -> void:
	if _viewport != null:
		_viewport.render_target_update_mode = SubViewport.UPDATE_DISABLED

func _ensure(viewer: Camera3D) -> void:
	if _viewport != null:
		return
	_viewport = SubViewport.new()
	_viewport.name = "PlanarReflection"
	_viewport.world_3d = viewer.get_viewport().find_world_3d()
	_viewport.render_target_update_mode = SubViewport.UPDATE_DISABLED
	add_child(_viewport)
	_camera = Camera3D.new()
	_camera.keep_aspect = Camera3D.KEEP_HEIGHT
	_camera.environment = viewer.environment
	_camera.set_cull_mask_value(REFLECTOR_LAYER, false)
	_viewport.add_child(_camera)
	_camera.make_current()
	var shader := Shader.new()
	shader.code = SURFACE
	_surface = ShaderMaterial.new()
	_surface.shader = shader
	_surface.set_shader_parameter("reflected_world", _viewport.get_texture())
