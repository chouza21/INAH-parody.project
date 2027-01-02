extends SceneTree

var failures: PackedStringArray = []
var selection := ""

func _initialize() -> void:
	call_deferred("_test")

func check(condition: bool, label: String) -> void:
	if not condition:
		failures.append(label)

func _test() -> void:
	var path := "res://scripts/hud.gd"
	if not ResourceLoader.exists(path):
		push_error("Godot HUD implementation missing")
		quit(1)
		return
	var controller: Script = load(path)
	if controller == null or not controller.can_instantiate():
		quit(1)
		return
	var hud: Variant = controller.new()
	root.add_child(hud)
	hud.selected.connect(func(id: String) -> void: selection = id)
	hud.set_menu(true, false, false)
	check(hud.menu_visible(), "menu starts visible")
	hud.set_menu(false, false, false)
	check(not hud.menu_visible(), "menu hides on start")
	hud.show_dialogue("Juan", "Mirilla", ["Primera", "Segunda"], [{"id":"yes","label":"Abrir"},{"id":"no","label":"No abrir"}])
	check(hud.dialogue_open() and hud.dialogue_line() == "Primera", "first scripted dialogue page")
	check(hud.handle_dialogue_input("ui_accept") and hud.dialogue_line() == "Segunda", "Enter advances original line")
	check(hud.handle_dialogue_input("ui_accept") and selection.is_empty(), "reveal choices without choosing them")
	hud.handle_dialogue_input("ui_down")
	hud.handle_dialogue_input("ui_accept")
	check(selection == "no", "arrow and Enter choose the correct option")
	hud.close_dialogue()
	check(not hud.dialogue_open(), "closing dialogue releases the overlay")
	hud.show_dialogue("Canal 6", "Noticias", ["Última"], [])
	hud.handle_dialogue_input("ui_accept")
	check(selection == "continue", "last lecture page emits continue")
	hud.free()
	if not failures.is_empty():
		push_error("HUD failures: %s" % ", ".join(failures))
		quit(1)
		return
	print("LA_CASA_HUD_OK: menu, dialogue pages, choice navigation, completion")
	quit()
