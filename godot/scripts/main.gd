extends Control

const BG := Color("#080d15")
const PANEL := Color("#111b29")
const GOLD := Color("#d6a64d")
const MUTED := Color("#91a0b2")
const TEXT := Color("#f1f4f8")

class GarageIllustration extends Control:
	func _draw() -> void:
		var w := size.x
		var h := size.y
		# Deep garage backdrop and illuminated wall panels.
		draw_rect(Rect2(Vector2.ZERO, size), Color("#0c1724"))
		for i in range(7):
			var x := w * float(i) / 6.0
			draw_line(Vector2(x, 0), Vector2(x, h * 0.73), Color(0.13, 0.21, 0.30, 0.22), 1.0)
		draw_rect(Rect2(Vector2(0, h * 0.72), Vector2(w, h * 0.28)), Color("#111d2b"))
		draw_line(Vector2(0, h * 0.72), Vector2(w, h * 0.72), Color("#34485e"), 2.0)
		# Overhead light cones.
		draw_colored_polygon(PackedVector2Array([Vector2(w*0.18, 0), Vector2(w*0.32, 0), Vector2(w*0.52, h*0.69), Vector2(w*0.08, h*0.69)]), Color(0.72, 0.79, 0.88, 0.035))
		draw_colored_polygon(PackedVector2Array([Vector2(w*0.69, 0), Vector2(w*0.82, 0), Vector2(w*0.96, h*0.69), Vector2(w*0.49, h*0.69)]), Color(0.72, 0.79, 0.88, 0.03))
		# Floor perspective markings.
		for i in range(5):
			var y := h * (0.77 + float(i) * 0.045)
			draw_line(Vector2(w*0.08, y), Vector2(w*0.92, y), Color(0.30, 0.39, 0.49, 0.12), 1.0)
		# Car shadow.
		draw_ellipse_placeholder(Vector2(w*0.52, h*0.78), Vector2(w*0.38, h*0.055), Color(0,0,0,0.42))
		# Wheels, in perspective.
		draw_circle(Vector2(w*0.29, h*0.70), h*0.095, Color("#080d14"))
		draw_circle(Vector2(w*0.29, h*0.70), h*0.056, Color("#78899a"))
		draw_circle(Vector2(w*0.29, h*0.70), h*0.028, Color("#1b2a3a"))
		draw_circle(Vector2(w*0.72, h*0.69), h*0.095, Color("#080d14"))
		draw_circle(Vector2(w*0.72, h*0.69), h*0.056, Color("#78899a"))
		draw_circle(Vector2(w*0.72, h*0.69), h*0.028, Color("#1b2a3a"))
		# Main classic sedan silhouette, three-quarter view.
		var body := PackedVector2Array([Vector2(w*0.12,h*0.60),Vector2(w*0.18,h*0.51),Vector2(w*0.34,h*0.47),Vector2(w*0.43,h*0.36),Vector2(w*0.66,h*0.36),Vector2(w*0.78,h*0.49),Vector2(w*0.88,h*0.54),Vector2(w*0.90,h*0.64),Vector2(w*0.84,h*0.70),Vector2(w*0.17,h*0.72),Vector2(w*0.11,h*0.67)])
		draw_colored_polygon(body, Color("#24547c"))
		draw_polyline(PackedVector2Array([Vector2(w*0.12,h*0.60),Vector2(w*0.18,h*0.51),Vector2(w*0.34,h*0.47),Vector2(w*0.43,h*0.36),Vector2(w*0.66,h*0.36),Vector2(w*0.78,h*0.49),Vector2(w*0.88,h*0.54)]), Color("#8ab0ce"), 2.0)
		var windows := PackedVector2Array([Vector2(w*0.37,h*0.47),Vector2(w*0.45,h*0.385),Vector2(w*0.63,h*0.385),Vector2(w*0.72,h*0.49)])
		draw_colored_polygon(windows, Color("#142b40"))
		draw_polyline(windows, Color("#7897b1"), 1.5, true)
		draw_line(Vector2(w*0.55,h*0.39), Vector2(w*0.55,h*0.49), Color("#7897b1"), 1.2)
		draw_line(Vector2(w*0.17,h*0.62), Vector2(w*0.86,h*0.62), Color("#9fc1da",0.48), 1.2)
		# Headlamps and grille.
		draw_circle(Vector2(w*0.86,h*0.57), h*0.025, Color("#f3dba4"))
		draw_line(Vector2(w*0.88,h*0.61), Vector2(w*0.88,h*0.66), Color("#d7e0e8"), 2.0)
		# Gold accent strip and small status glow.
		draw_line(Vector2(w*0.22,h*0.665), Vector2(w*0.80,h*0.65), Color("#d6a64d",0.85), 2.0)
		draw_circle(Vector2(w*0.5,h*0.84), 3.0, Color("#d6a64d",0.75))

	func draw_ellipse_placeholder(center: Vector2, radii: Vector2, color: Color) -> void:
		for i in range(12):
			var t := float(i) / 12.0 * TAU
			var points := PackedVector2Array()
			for j in range(24):
				var a := float(j) / 24.0 * TAU
				points.append(center + Vector2(cos(a)*radii.x, sin(a)*radii.y))
			draw_colored_polygon(points, color)

var player_name := ""
var screen := "intro"
var name_input: LineEdit
var content: VBoxContainer
var car_view: SubViewportContainer

func _ready() -> void:
	_load_save()
	_build_shell()
	_show_screen()

func _load_save() -> void:
	var cfg := ConfigFile.new()
	if cfg.load("user://profile.cfg") == OK:
		player_name = str(cfg.get_value("profile", "name", ""))

func _save_name(value: String) -> void:
	player_name = value.strip_edges()
	var cfg := ConfigFile.new()
	cfg.set_value("profile", "name", player_name)
	cfg.save("user://profile.cfg")

func _build_shell() -> void:
	var bg := ColorRect.new()
	bg.color = BG
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)
	var root := VBoxContainer.new()
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.add_theme_constant_override("separation", 0)
	add_child(root)
	var header := HBoxContainer.new()
	header.custom_minimum_size.y = 76
	header.add_theme_constant_override("separation", 12)
	root.add_child(header)
	var brand := Label.new()
	brand.text = "АВТОИМПЕРИЯ"
	brand.add_theme_font_size_override("font_size", 25)
	brand.add_theme_color_override("font_color", GOLD)
	brand.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	header.add_child(brand)
	var version := Label.new()
	version.text = "MOBILE  /  2.0"
	version.add_theme_color_override("font_color", MUTED)
	version.add_theme_font_size_override("font_size", 12)
	header.add_child(version)
	var line := ColorRect.new()
	line.color = Color("#253448")
	line.custom_minimum_size.y = 1
	root.add_child(line)
	content = VBoxContainer.new()
	content.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_theme_constant_override("separation", 12)
	content.add_theme_constant_override("margin_left", 24)
	content.add_theme_constant_override("margin_right", 24)
	root.add_child(content)
	var footer := Label.new()
	footer.text = "FACTOR K GAMES     •     ТВОЯ ДОРОГА НАЧИНАЕТСЯ ЗДЕСЬ"
	footer.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	footer.custom_minimum_size.y = 42
	footer.add_theme_color_override("font_color", Color("#617187"))
	footer.add_theme_font_size_override("font_size", 10)
	root.add_child(footer)

func _clear_content() -> void:
	for child in content.get_children():
		child.queue_free()

func _show_screen() -> void:
	_clear_content()
	if player_name.is_empty():
		_show_intro()
	else:
		_show_garage()

func _show_intro() -> void:
	var spacer := Control.new()
	spacer.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(spacer)
	var eyebrow := _label("ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ В ГАРАЖЕ ДЕДА", 13, GOLD)
	content.add_child(eyebrow)
	var title := _label("С НУЛЯ\nДО АВТОИМПЕРИИ", 38, TEXT)
	title.add_theme_font_size_override("font_size", 38)
	content.add_child(title)
	var desc := _label("Восстанови первую машину. Построй своё дело.\nСтань легендой автомобильного мира.", 17, MUTED)
	content.add_child(desc)
	var gap := Control.new()
	gap.custom_minimum_size.y = 22
	content.add_child(gap)
	name_input = LineEdit.new()
	name_input.placeholder_text = "Введи имя игрока"
	name_input.custom_minimum_size.y = 62
	name_input.add_theme_font_size_override("font_size", 19)
	content.add_child(name_input)
	var start := _button("НАЧАТЬ ИГРУ", true)
	start.pressed.connect(_on_start_pressed)
	content.add_child(start)
	var note := _label("Тебя ждёт старый ВАЗ-2107 и дедовский гараж.", 13, MUTED)
	content.add_child(note)
	var bottom := Control.new()
	bottom.size_flags_vertical = Control.SIZE_EXPAND_FILL
	content.add_child(bottom)

func _on_start_pressed() -> void:
	var entered := name_input.text.strip_edges()
	if entered.is_empty():
		name_input.grab_focus()
		return
	_save_name(entered)
	_show_screen()

func _show_garage() -> void:
	var top := HBoxContainer.new()
	top.add_theme_constant_override("separation", 8)
	content.add_child(top)
	var welcome_col := VBoxContainer.new()
	welcome_col.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	top.add_child(welcome_col)
	welcome_col.add_child(_label("ТВОЙ ГАРАЖ", 11, MUTED))
	welcome_col.add_child(_label("Привет, %s" % player_name, 22, TEXT))
	var level := _label("УРОВЕНЬ  01", 11, GOLD)
	level.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	top.add_child(level)

	var title_row := HBoxContainer.new()
	content.add_child(title_row)
	var car_title := _label("ВАЗ-2107", 25, TEXT)
	car_title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	title_row.add_child(car_title)
	var inherited := _label("НАСЛЕДСТВО ДЕДА", 10, GOLD)
	inherited.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	title_row.add_child(inherited)

	var scene := PanelContainer.new()
	scene.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scene.custom_minimum_size = Vector2(0, 360)
	var scene_style := StyleBoxFlat.new()
	scene_style.bg_color = Color("#0d1724")
	scene_style.border_color = Color("#26384b")
	scene_style.set_border_width_all(1)
	scene_style.corner_radius_top_left = 14
	scene_style.corner_radius_top_right = 14
	scene_style.corner_radius_bottom_left = 14
	scene_style.corner_radius_bottom_right = 14
	scene.add_theme_stylebox_override("panel", scene_style)
	content.add_child(scene)
	var scene_stack := Control.new()
	scene_stack.custom_minimum_size = Vector2(0, 360)
	scene.add_child(scene_stack)
	var art := GarageIllustration.new()
	art.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	scene_stack.add_child(art)
	var scene_caption := Label.new()
	scene_caption.text = "ВАШ ПЕРВЫЙ ПРОЕКТ"
	scene_caption.position = Vector2(16, 14)
	scene_caption.add_theme_font_size_override("font_size", 10)
	scene_caption.add_theme_color_override("font_color", MUTED)
	scene_stack.add_child(scene_caption)
	var condition := Label.new()
	condition.text = "СОСТОЯНИЕ  42%"
	condition.position = Vector2(16, 37)
	condition.add_theme_font_size_override("font_size", 13)
	condition.add_theme_color_override("font_color", GOLD)
	scene_stack.add_child(condition)
	var model_tag := Label.new()
	model_tag.text = "2107"
	model_tag.anchor_left = 1.0
	model_tag.anchor_right = 1.0
	model_tag.offset_left = -82
	model_tag.offset_right = -14
	model_tag.offset_top = 14
	model_tag.add_theme_font_size_override("font_size", 12)
	model_tag.add_theme_color_override("font_color", Color("#7d91a7"))
	model_tag.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	scene_stack.add_child(model_tag)
	var scene_bottom := Label.new()
	scene_bottom.text = "ПРОЕКТ ВОССТАНОВЛЕНИЯ  •  ЭТАП 1 ИЗ 8"
	scene_bottom.anchor_top = 1.0
	scene_bottom.anchor_bottom = 1.0
	scene_bottom.offset_left = 16
	scene_bottom.offset_top = -28
	scene_bottom.offset_right = -12
	scene_bottom.offset_bottom = -10
	scene_bottom.add_theme_font_size_override("font_size", 9)
	scene_bottom.add_theme_color_override("font_color", MUTED)
	scene_stack.add_child(scene_bottom)

	var stats := HBoxContainer.new()
	stats.add_theme_constant_override("separation", 7)
	content.add_child(stats)
	stats.add_child(_stat_card("СОСТОЯНИЕ", "42%", GOLD))
	stats.add_child(_stat_card("БАЛАНС", "15 000 ₽", TEXT))
	stats.add_child(_stat_card("РЕПУТАЦИЯ", "Новичок", MUTED))

	var task := _panel_label("ТВОЯ ПЕРВАЯ ЗАДАЧА", "Осмотри дедовскую «семёрку». Найди неисправности и верни машину на дорогу.")
	content.add_child(task)
	var actions := HBoxContainer.new()
	actions.add_theme_constant_override("separation", 8)
	content.add_child(actions)
	var repair := _button("НАЧАТЬ ОСМОТР", true)
	repair.pressed.connect(func(): _show_message("Осмотр автомобиля", "Следующий этап — полноценная диагностика двигателя, кузова и ходовой части."))
	actions.add_child(repair)
	var parts := _button("ЗАПЧАСТИ", false)
	parts.pressed.connect(func(): _show_message("Магазин запчастей", "Каталог деталей будет доступен после первичной диагностики."))
	actions.add_child(parts)

	var nav := HBoxContainer.new()
	nav.add_theme_constant_override("separation", 5)
	content.add_child(nav)
	for item in ["ГАРАЖ", "БИЗНЕС", "РАБОТА", "ГОНКИ", "МИР"]:
		var b := _button(item, item == "ГАРАЖ")
		b.add_theme_font_size_override("font_size", 10)
		b.custom_minimum_size.y = 48
		b.pressed.connect(func(): _show_message(item, "Раздел будет подключён поэтапно."))
		nav.add_child(b)

func _build_car_scene(viewport: SubViewport) -> void:
	var world := Node3D.new()
	viewport.add_child(world)
	var env := WorldEnvironment.new()
	var environment := Environment.new()
	environment.background_mode = Environment.BG_COLOR
	environment.background_color = Color("#0b1420")
	environment.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	environment.ambient_light_color = Color("#9bb2d0")
	environment.ambient_light_energy = 0.65
	environment.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.environment = environment
	world.add_child(env)
	var key := DirectionalLight3D.new()
	key.rotation_degrees = Vector3(-48, -32, 0)
	key.light_energy = 1.8
	world.add_child(key)
	var fill := OmniLight3D.new()
	fill.position = Vector3(-3, 2.5, 2.5)
	fill.light_color = Color("#4b8fc9")
	fill.light_energy = 1.3
	fill.omni_range = 9
	world.add_child(fill)
	var camera := Camera3D.new()
	camera.position = Vector3(4.2, 2.7, 5.4)
	camera.look_at(Vector3(0, 0.85, 0), Vector3.UP)
	camera.fov = 48
	world.add_child(camera)
	camera.current = true
	var floor := MeshInstance3D.new()
	var floor_mesh := PlaneMesh.new()
	floor_mesh.size = Vector2(14, 14)
	floor.mesh = floor_mesh
	floor.position.y = -0.05
	var floor_mat := StandardMaterial3D.new()
	floor_mat.albedo_color = Color("#101a27")
	floor_mat.roughness = 0.32
	floor_mat.metallic = 0.25
	floor.material_override = floor_mat
	world.add_child(floor)
	var car := Node3D.new()
	car.scale = Vector3(1.25, 1.25, 1.25)
	world.add_child(car)
	var paint := _material(Color("#286ca3"), 0.32, 0.55)
	var glass := _material(Color("#31536d"), 0.2, 0.18)
	var rubber := _material(Color("#080b10"), 0.92, 0.0)
	var chrome := _material(Color("#aebdca"), 0.22, 0.8)
	_add_box(car, Vector3(0, 0.75, 0), Vector3(3.55, 0.72, 1.55), paint)
	_add_box(car, Vector3(-0.15, 1.38, 0), Vector3(1.95, 0.72, 1.35), paint)
	_add_box(car, Vector3(-0.15, 1.43, 0), Vector3(1.72, 0.5, 1.29), glass)
	_add_box(car, Vector3(1.77, 0.92, 0), Vector3(0.08, 0.38, 1.38), chrome)
	_add_box(car, Vector3(-1.78, 0.9, 0), Vector3(0.08, 0.32, 1.38), chrome)
	for x in [-1.12, 1.12]:
		for z in [-0.82, 0.82]:
			_add_wheel(car, Vector3(x, 0.48, z), rubber, chrome)
	for z in [-0.48, 0.48]:
		_add_box(car, Vector3(1.81, 0.88, z), Vector3(0.08, 0.18, 0.22), _material(Color("#e8d7a2"), 0.25, 0.1))
	_add_box(car, Vector3(-1.82, 0.88, 0), Vector3(0.08, 0.22, 0.8), _material(Color("#9b2930"), 0.3, 0.1))
	car.rotation_degrees.y = -8
	car.position.y = 0.08

func _material(color: Color, rough: float, metal: float) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metal
	return m

func _add_box(parent: Node3D, pos: Vector3, size: Vector3, mat: Material) -> void:
	var mesh := BoxMesh.new()
	mesh.size = size
	var node := MeshInstance3D.new()
	node.mesh = mesh
	node.position = pos
	node.material_override = mat
	parent.add_child(node)

func _add_wheel(parent: Node3D, pos: Vector3, rubber: Material, rim: Material) -> void:
	var tire_mesh := CylinderMesh.new()
	tire_mesh.top_radius = 0.38
	tire_mesh.bottom_radius = 0.38
	tire_mesh.height = 0.22
	var tire := MeshInstance3D.new()
	tire.mesh = tire_mesh
	tire.position = pos
	tire.rotation_degrees.z = 90
	tire.material_override = rubber
	parent.add_child(tire)
	var rim_mesh := CylinderMesh.new()
	rim_mesh.top_radius = 0.2
	rim_mesh.bottom_radius = 0.2
	rim_mesh.height = 0.235
	var wheel_rim := MeshInstance3D.new()
	wheel_rim.mesh = rim_mesh
	wheel_rim.position = pos
	wheel_rim.rotation_degrees.z = 90
	wheel_rim.material_override = rim
	parent.add_child(wheel_rim)

func _label(value: String, size: int, color: Color) -> Label:
	var l := Label.new()
	l.text = value
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	return l

func _button(value: String, primary: bool) -> Button:
	var b := Button.new()
	b.text = value
	b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b.custom_minimum_size.y = 54
	b.add_theme_font_size_override("font_size", 14)
	var normal := StyleBoxFlat.new()
	normal.bg_color = GOLD if primary else PANEL
	normal.corner_radius_top_left = 9
	normal.corner_radius_top_right = 9
	normal.corner_radius_bottom_left = 9
	normal.corner_radius_bottom_right = 9
	b.add_theme_stylebox_override("normal", normal)
	var hover := normal.duplicate()
	hover.bg_color = Color("#edbd61") if primary else Color("#1c2b3d")
	b.add_theme_stylebox_override("hover", hover)
	b.add_theme_color_override("font_color", Color("#101722") if primary else TEXT)
	return b

func _stat_card(caption: String, value: String, color: Color) -> PanelContainer:
	var panel := PanelContainer.new()
	panel.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var style := StyleBoxFlat.new()
	style.bg_color = PANEL
	style.corner_radius_top_left = 8
	style.corner_radius_top_right = 8
	style.corner_radius_bottom_left = 8
	style.corner_radius_bottom_right = 8
	style.content_margin_left = 10
	style.content_margin_right = 10
	style.content_margin_top = 10
	style.content_margin_bottom = 10
	panel.add_theme_stylebox_override("panel", style)
	var col := VBoxContainer.new()
	panel.add_child(col)
	col.add_child(_label(caption, 10, MUTED))
	col.add_child(_label(value, 16, color))
	return panel

func _panel_label(caption: String, body: String) -> PanelContainer:
	var panel := PanelContainer.new()
	var style := StyleBoxFlat.new()
	style.bg_color = PANEL
	style.corner_radius_top_left = 8
	style.corner_radius_top_right = 8
	style.corner_radius_bottom_left = 8
	style.corner_radius_bottom_right = 8
	style.content_margin_left = 14
	style.content_margin_right = 14
	style.content_margin_top = 12
	style.content_margin_bottom = 12
	panel.add_theme_stylebox_override("panel", style)
	var col := VBoxContainer.new()
	panel.add_child(col)
	col.add_child(_label(caption, 11, GOLD))
	col.add_child(_label(body, 14, TEXT))
	return panel

func _show_message(heading: String, body: String) -> void:
	var dialog := AcceptDialog.new()
	dialog.title = heading
	dialog.dialog_text = body
	add_child(dialog)
	dialog.popup_centered()
	dialog.confirmed.connect(func(): dialog.queue_free())
