extends SceneTree

func _initialize() -> void:
	_run.call_deferred()

func _run() -> void:
	var world: Node3D = load("res://native/world.gd").new()
	root.add_child(world)
	var surface := {"id":"mirror", "geometry":"large", "material":"mirror", "matrix":_pose(Vector3.ZERO), "mirrorSize":[2.0, 2.0]}
	var red := {"id":"red", "geometry":"small", "material":"red", "matrix":_pose(Vector3(-0.60, 0.40, 1.15))}
	var blue := {"id":"blue", "geometry":"small", "material":"blue", "matrix":_pose(Vector3(0.60, -0.35, 1.15))}
	var wall := {"id":"wall", "geometry":"large", "material":"wall", "matrix":_pose(Vector3(0, 0, -0.08))}
	var lens := {"matrix":_pose(Vector3(0, 0, 2)), "fov":55, "near":0.038, "far":32}
	world.apply_view({"camera":lens, "env":{"background":[0,0,0]}, "geometries":{"large":_plane(1), "small":_plane(0.215)},
		"materials":{"mirror":_material([0.3,0.3,0.3]), "red":_material([1,0,0]), "blue":_material([0,0,1]), "wall":_material([0,1,0])},
		"meshes":[surface,red,blue,wall]})
	var mirrors := world.find_children("*", "SubViewport", true, false)
	if mirrors.size() != 1:
		_abort("Native mirror must use one rendering viewport")
		return
	var viewport := mirrors[0] as SubViewport
	var camera := viewport.get_camera_3d()
	if camera == null or not camera.global_position.is_equal_approx(Vector3(0,0,-2)) or camera.near <= 2.0:
		_abort("Reflected eye or near-plane occlusion is wrong")
		return
	var main := world.get("camera") as Camera3D
	if DisplayServer.get_name() != "headless":
		await RenderingServer.frame_post_draw
		await RenderingServer.frame_post_draw
		var image := root.get_texture().get_image()
		var a := image.get_pixelv(Vector2i(main.unproject_position(Vector3(-0.381,0.254,0))))
		var b := image.get_pixelv(Vector2i(main.unproject_position(Vector3(0.381,-0.222,0))))
		var c := image.get_pixelv(Vector2i(main.unproject_position(Vector3.ZERO)))
		if a.r < 0.6 or a.b > 0.2 or b.b < 0.6 or b.r > 0.2 or c.g > 0.2:
			_abort("Bad reflected pixels (left red, right blue, no green blocker): %s %s %s" % [a,b,c])
			return
	lens["matrix"] = _pose(Vector3(0.2,-0.25,2))
	world.apply_view({"camera":lens, "meshes":[surface,red,blue,wall]})
	if not camera.global_position.is_equal_approx(Vector3(0.2,-0.25,-2)) or camera.frustum_offset.is_zero_approx():
		_abort("Moving the viewer did not update off-axis mirror perspective")
		return
	world.apply_view({"meshes":[red,blue,wall]})
	if viewport.render_target_update_mode != SubViewport.UPDATE_DISABLED:
		_abort("A hidden mirror should not render")
		return
	print("PASS real Blazium native mirror: reflected viewpoint, clipping, parallax, visibility%s" % (" and GPU pixel orientation" if DisplayServer.get_name() != "headless" else ""))
	world.queue_free()
	await process_frame
	quit()

func _abort(reason: String) -> void:
	push_error(reason)
	quit(1)

func _pose(v: Vector3) -> Array:
	return [1,0,0,0,0,1,0,0,0,0,1,0,v.x,v.y,v.z,1]

func _plane(r: float) -> Dictionary:
	var positions := PackedFloat32Array([-r,-r,0,r,-r,0,r,r,0,-r,r,0])
	var uv := PackedFloat32Array([0,0,1,0,1,1,0,1])
	var indices := PackedInt32Array([0,1,2,0,2,3])
	return {"p":Marshalls.raw_to_base64(positions.to_byte_array()), "uv":Marshalls.raw_to_base64(uv.to_byte_array()), "i":Marshalls.raw_to_base64(indices.to_byte_array())}

func _material(color: Array) -> Dictionary:
	return {"color":color, "unlit":true, "doubleSided":true}
