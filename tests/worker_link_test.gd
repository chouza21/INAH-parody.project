extends SceneTree

func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var script := load("res://native/worker_link.gd") as Script
	if script == null:
		push_error("Missing worker link")
		quit(1)
		return
	var link: Node = script.new()
	root.add_child(link)
	var inbox: Array[Dictionary] = []
	var failures: Array[String] = []
	link.message.connect(func(msg: Dictionary): inbox.append(msg))
	link.failed.connect(func(reason: String): failures.append(reason))
	var entry := ProjectSettings.globalize_path("res://tests/echo_worker.mjs")
	if not link.launch(entry, ProjectSettings.globalize_path("user://echo")):
		push_error("Worker did not launch")
		quit(1)
		return
	var until := Time.get_ticks_msec() + 5000
	while inbox.is_empty() and failures.is_empty() and Time.get_ticks_msec() < until:
		await create_timer(0.01).timeout
	if inbox.is_empty() or inbox[0].get("type") != "ready":
		push_error("Missing worker ready message: %s" % [failures])
		quit(1)
		return
	var sent := {"kind": "key", "code": "KeyW", "down": true, "label": "ñ · 明日"}
	if not link.send({"type": "tick", "input": [sent]}):
		push_error("Could not send tick")
		quit(1)
		return
	while inbox.size() < 3 and failures.is_empty() and Time.get_ticks_msec() < until:
		await create_timer(0.01).timeout
	if inbox.size() != 3 or inbox[1].get("input") != [sent] or inbox[1].get("blob", "").length() != 160000 or inbox[2].get("value") != "cabaña · 明日":
		push_error("Worker pipe did not preserve large frame and UTF-8 boundaries. Messages: %d; errors: %s" % [inbox.size(), failures])
		quit(1)
		return
	link.shutdown()
	print("PASS real OS worker pipe, UTF-8, large frame, and cleanup")
	quit()
