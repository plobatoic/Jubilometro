"""Reel 3D «La puerta»: de una oficina oscura a una playa al atardecer. Render con Blender (bpy, Cycles).
Uso: python3 reels/blender_puerta.py <carpeta_frames> [frame_inicio frame_fin] [--prueba]
"""
import bpy, math, sys, os
from mathutils import Vector

out = sys.argv[1]; args = sys.argv[2:]
prueba = "--prueba" in args; nums = [int(a) for a in args if a.isdigit()]
f0, f1 = (nums + [1, 240])[:2] if nums else (1, 240)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 16 if prueba else 24; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1080, 1920
sc.render.resolution_percentage = 50
sc.render.fps = 30; sc.frame_start, sc.frame_end = f0, f1
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Punchy"

def mat(name, col, rough=.5, emit=None, metal=0.0, strength=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = strength
    return m

def box(name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = (size[0] / 2, size[1] / 2, size[2] / 2)
    o.data.materials.append(m); return o

# --- Cielo de atardecer ---
w = bpy.data.worlds.new("cielo"); sc.world = w; w.use_nodes = True
nt = w.node_tree; sky = nt.nodes.new("ShaderNodeTexSky")
try: sky.sky_type = "NISHITA"
except Exception: pass
for attr, v in [("sun_elevation", math.radians(4)), ("sun_rotation", math.radians(0)), ("altitude", 50), ("air_density", 2.0), ("dust_density", 3.0)]:
    if hasattr(sky, attr): setattr(sky, attr, v)
bg = nt.nodes["Background"]; bg.inputs["Strength"].default_value = 0.35
nt.links.new(sky.outputs[0], bg.inputs[0])
bpy.ops.object.light_add(type="SUN", rotation=(math.radians(86), 0, math.radians(180)))
sun = bpy.context.object.data; sun.energy = 2.5; sun.color = (1, .62, .35); sun.angle = math.radians(2)

# --- Habitación (oficina) ---
pared = mat("pared", (.28, .3, .34), .9); suelo = mat("suelo", (.12, .1, .09), .4)
madera = mat("madera", (.35, .2, .1), .45); negro = mat("negro", (.02, .02, .02), .3)
box("suelo", (0, -3, -0.05), (6, 8, .1), suelo); box("techo", (0, -3, 3.05), (6, 8, .1), pared)
box("pared_izq", (-3, -3, 1.5), (.1, 8, 3), pared); box("pared_der", (3, -3, 1.5), (.1, 8, 3), pared)
box("pared_trasera", (0, -7, 1.5), (6, .1, 3), pared)
# pared del fondo con hueco de puerta (puerta de 1.1 x 2.2 en x=0)
box("fondo_izq", (-1.8, 1, 1.5), (2.5, .15, 3), pared); box("fondo_der", (1.8, 1, 1.5), (2.5, .15, 3), pared)
box("dintel", (0, 1, 2.6), (1.1, .15, .8), pared)
bpy.ops.object.empty_add(location=(-.55, 1, 0)); bisagra = bpy.context.object
puerta = box("puerta", (.55, 0, 1.1), (1.1, .06, 2.2), madera); puerta.parent = bisagra
pomo = box("pomo", (.95, -.06, 1.05), (.06, .06, .06), mat("pomo", (.8, .7, .4), .2, metal=1)); pomo.parent = bisagra
# escritorio, lámpara y montón de papeles
box("mesa", (-1.6, -2.2, .75), (1.4, .7, .06), madera)
for x in (-2.2, -1.0): box("pata", (x, -2.2, .37), (.06, .6, .74), negro)
for i in range(6): box(f"papel{i}", (-1.75 + i * .01, -2.2, .8 + i * .025), (.3, .42, .02), mat(f"p{i}", (.85, .85, .8), .9), rot=(0, 0, .1 * i))
box("pantalla", (-1.3, -2.4, 1.05), (.55, .04, .35), mat("pant", (.05, .05, .07), .2, emit=(.4, .55, .9), strength=1.5))
bpy.ops.object.light_add(type="POINT", location=(-1.6, -2.0, 1.4)); l = bpy.context.object.data; l.energy = 60; l.color = (.6, .7, 1)

# --- Exterior: arena, mar, hamaca y sombrilla ---
arena = mat("arena", (.76, .6, .42), .95)
_n = arena.node_tree.nodes; _l = arena.node_tree.links
_tx = _n.new("ShaderNodeTexNoise"); _tx.inputs["Scale"].default_value = 40
_bm = _n.new("ShaderNodeBump"); _bm.inputs["Strength"].default_value = .25
_l.new(_tx.outputs["Fac"], _bm.inputs["Height"]); _l.new(_bm.outputs["Normal"], _n["Principled BSDF"].inputs["Normal"])
_cr = _n.new("ShaderNodeValToRGB"); _cr.color_ramp.elements[0].color = (.6, .45, .3, 1); _cr.color_ramp.elements[1].color = (.85, .7, .5, 1)
_l.new(_tx.outputs["Fac"], _cr.inputs[0]); _l.new(_cr.outputs[0], _n["Principled BSDF"].inputs["Base Color"])
bpy.ops.mesh.primitive_plane_add(size=24, location=(0, 4, -0.05)); bpy.context.object.data.materials.append(arena)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 40, -0.6)); mar = bpy.context.object
oc = mar.modifiers.new("ocean", "OCEAN"); oc.resolution = 8 if prueba else 12; oc.spatial_size = 50; oc.repeat_x = 4; oc.repeat_y = 4; oc.wave_scale = .25; oc.size = 4
mar.scale = (1, 1, 1)
m_mar = mat("agua", (.01, .06, .1), .08); m_mar.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .3
mar.data.materials.append(m_mar)
lona = mat("lona", (.95, .45, .1), .7); blanco = mat("blanco", (.9, .9, .88), .6)
box("hamaca_asiento", (1.2, 7, .35), (.65, 1.4, .05), lona, rot=(math.radians(-8), 0, math.radians(-15)))
box("hamaca_respaldo", (1.4, 7.75, .7), (.65, .05, .8), lona, rot=(math.radians(-25), 0, math.radians(-15)))
bpy.ops.mesh.primitive_cylinder_add(radius=.03, depth=2.4, location=(2.1, 7.3, 1.1)); bpy.context.object.data.materials.append(blanco)
bpy.ops.mesh.primitive_cone_add(radius1=1.4, radius2=.05, depth=.5, location=(2.1, 7.3, 2.3)); bpy.context.object.data.materials.append(lona)
for i, (x, y) in enumerate([(-6, 20), (7, 26), (-12, 30)]):  # palmeras sencillas
    bpy.ops.mesh.primitive_cylinder_add(radius=.15, depth=6, location=(x, y, 3), rotation=(0, math.radians(8 if i % 2 else -8), 0))
    bpy.context.object.data.materials.append(mat("tronco", (.25, .17, .1), .9))
    for k in range(7):
        a = k / 7 * 2 * math.pi
        box("hoja", (x + math.cos(a) * 1.2, y + math.sin(a) * 1.2, 5.9), (2.4, .35, .04), mat("hoja", (.05, .18, .05), .6), rot=(math.radians(-25) * math.sin(a), math.radians(25) * math.cos(a), a))

# --- Animación: la puerta se abre (frames 20-70) y la cámara la atraviesa ---
bisagra.rotation_euler = (0, 0, 0); bisagra.keyframe_insert("rotation_euler", frame=20)
bisagra.rotation_euler = (0, 0, math.radians(105)); bisagra.keyframe_insert("rotation_euler", frame=70)
bpy.ops.object.camera_add(); cam = bpy.context.object; sc.camera = cam
cam.data.lens = 24; cam.data.dof.use_dof = False
def cam_key(f, loc, look):
    cam.location = loc; d = Vector(look) - Vector(loc)
    cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler(); cam.keyframe_insert("location", frame=f); cam.keyframe_insert("rotation_euler", frame=f)
cam_key(1, (.3, -5.5, 1.5), (0, 1, 1.3))
cam_key(60, (.1, -3.0, 1.45), (0, 1, 1.3))
cam_key(150, (0, 2.5, 1.4), (0.5, 10, 1.1))
cam_key(240, (0.3, 5.0, 1.2), (1.3, 7.6, .6))

os.makedirs(out, exist_ok=True)
sc.render.filepath = os.path.join(out, "f_")
sc.render.image_settings.file_format = "PNG"
bpy.ops.render.render(animation=True)
