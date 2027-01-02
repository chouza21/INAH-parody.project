extends SceneTree

const Session = preload("res://bridge/session.gd")
var checks := 0
var failures := 0

func check(condition: bool, label: String) -> void:
	checks += 1
	if not condition:
		failures += 1
		printerr("Bridge check failed: ", label)

func _initialize() -> void:
	var bridge := Session.new()
	var first := bridge.apply("snapshot")
	check(first.get("ok") == true and first.get("state", {}).get("dia") == 1, "lazy process starts: " + str(first.get("result")))
	var isolated := Session.new()
	var order := bridge.apply("order")
	check(order.get("result") == true and order.state.dinero == 18, "order persists in first partida")
	check(isolated.apply("snapshot").get("state", {}).get("dinero") == 20, "instances start independently")
	isolated.close()
	check(bridge.apply("night").get("state", {}).get("noche") == true, "manual night")
	check(bridge.apply("tick", {"dt": 4.0}).get("state", {}).get("visita") == "juan", "tick opens first visit")
	var visitor := bridge.apply("visitor")
	check(visitor.get("ok") == true and visitor.result.id == "juan" and visitor.result.pages.size() > 0, "first-door pages")
	var visit := bridge.apply("visit", {"accept": true})
	check(visit.get("result") == true and visit.state.casa.has("juan"), "visitor admitted")
	var invalid := bridge.apply("tick", {"dt": "bad"})
	check(invalid.get("ok") == false and invalid.state.casa.has("juan"), "malformed input keeps last state")
	var seen := {}
	for i in range(6000):
		seen["página_%d" % i] = true
	var loaded := bridge.apply("load", {"state": {"dia": 3, "vistos": seen, "pendientes": ["gojo"]}})
	check(loaded.get("ok") == true and loaded.state.get("vistos", {}).size() == 6000, "request and reply larger than OS pipe capacity: " + str(loaded.get("result")))
	var opened := bridge.apply("bulletin")
	check(opened.get("ok") == true and opened.result.requires_read and not opened.state.vistos.has("boletin"), "bulletin opening is read-only")
	check(opened.get("ok") == true and opened.result.pages[0].text.contains("continúan"), "UTF-8 bulletin survives RPC")
	var read := bridge.apply("read_bulletin")
	check(read.get("result") == true and read.state.vistos.boletin == true, "finish bulletin")
	read.state.vistos.erase("boletin")
	check(bridge.apply("snapshot").state.vistos.boletin == true, "returned state is detached")
	var invalid_json := bridge.apply("tick", {"dt": INF})
	check(invalid_json.get("ok") == false and invalid_json.state.vistos.boletin, "client rejects non-JSON data")
	var worker_pid: int = bridge._pid
	check(OS.execute("kill", ["-STOP", str(worker_pid)]) == 0, "pause the test worker")
	var started := Time.get_ticks_msec()
	var stopped := bridge.apply("tick", {"dt": 0.125})
	check(stopped.get("ok") == false and stopped.result.code == "timeout" and stopped.state.vistos.boletin, "timeout returns the last confirmed state")
	check(Time.get_ticks_msec() - started < 3500 and not DirAccess.dir_exists_absolute("/proc/%d" % worker_pid), "timeout terminates the child within the budget")
	bridge.close()
	bridge.close()
	check(bridge.apply("snapshot").get("state", {}).get("dia") == 1, "close is idempotent and next call creates a new partida")
	worker_pid = bridge._pid
	bridge = null
	check(not DirAccess.dir_exists_absolute("/proc/%d" % worker_pid), "releasing the session terminates its child")
	print("GODOT BRIDGE SMOKE: %d/%d checks passed" % [checks - failures, checks])
	quit(0 if failures == 0 else 1)
