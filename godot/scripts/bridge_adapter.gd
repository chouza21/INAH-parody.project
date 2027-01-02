extends RefCounted
## Routes a controller's bridge.apply() calls through the live game loop.

var apply_fn: Callable

func apply(op: String, args: Dictionary = {}) -> Dictionary:
	if not apply_fn.is_valid():
		return {"ok": false, "state": {}, "result": null}
	return apply_fn.call(op, args)
