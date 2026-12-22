"""Dipa hero glass 'D' — Blender 5.x headless scene. Run:
blender.exe --background --factory-startup --python glass_d.py
The backdrop card bakes the same vertical gradient as the hero section so the
PNG (900x1100) sits seamlessly on the page behind the floating dashboard cards.
"""
import bpy, bmesh, math, os
from mathutils import Vector

OUT = os.path.dirname(os.path.abspath(__file__))
SAMPLES = int(os.environ.get("SAMPLES", "256"))
RES_X, RES_Y = 900, 1100
YAW = 6.0        # positive yaw reveals the left extrusion wall to the camera
LEAN = 2.0       # tilt the top toward the camera
TARGET_Z = 0.63  # vertical centre of the frame
ORTHO = 1.78     # world units covered by the frame height
H = ORTHO / 2
W = H * RES_X / RES_Y

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def srgb_to_lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hexlin(h):
    h = h.lstrip("#")
    return tuple(srgb_to_lin(int(h[i:i + 2], 16)) for i in (0, 2, 4)) + (1,)


def make_glass():
    mat = bpy.data.materials.new("GlassBlue")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (0.64, 0.89, 1.0, 1)
    bsdf.inputs["Transmission Weight"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = 0.035
    bsdf.inputs["IOR"].default_value = 1.47
    bsdf.inputs["Coat Weight"].default_value = 0.5
    bsdf.inputs["Coat Roughness"].default_value = 0.01
    absn = nt.nodes.new("ShaderNodeVolumeAbsorption")
    absn.inputs["Color"].default_value = (0.50, 0.74, 1.0, 1)
    absn.inputs["Density"].default_value = 0.30
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    nt.links.new(absn.outputs[0], out.inputs["Volume"])
    return mat


def make_backdrop():
    """Hero-gradient card: opaque in the middle, fading out at the top and side edges."""
    mat = bpy.data.materials.new("Backdrop")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    N = nt.nodes.new
    L = nt.links.new
    out = N("ShaderNodeOutputMaterial")
    # window coords: (0,0) = bottom-left of the camera frame, (1,1) = top-right
    tex = N("ShaderNodeTexCoord")
    sep = N("ShaderNodeSeparateXYZ")
    L(tex.outputs["Window"], sep.inputs[0])

    # vertical gradient v = 0 (bottom) .. 1 (top) matching the CSS hero gradient
    v = sep.outputs["Y"]
    ramp = N("ShaderNodeValToRGB")
    els = ramp.color_ramp.elements
    els[0].position = 0.0
    els[0].color = hexlin("#a6ceff")
    els[1].position = 1.0
    els[1].color = hexlin("#e2f1ff")
    mid = els.new(0.54)
    mid.color = hexlin("#cbe1ff")
    ramp.color_ramp.interpolation = "LINEAR"
    L(v, ramp.inputs["Fac"])

    emi = N("ShaderNodeEmission")
    emi.inputs["Strength"].default_value = 1.0
    L(ramp.outputs["Color"], emi.inputs["Color"])

    # alpha = top fade * side fade
    top = N("ShaderNodeMapRange")
    top.interpolation_type = "SMOOTHSTEP"
    top.inputs["From Min"].default_value = 0.87
    top.inputs["From Max"].default_value = 0.995
    top.inputs["To Min"].default_value = 1.0
    top.inputs["To Max"].default_value = 0.0
    L(v, top.inputs["Value"])
    sx = N("ShaderNodeMath")
    sx.operation = "MULTIPLY_ADD"          # 2x - 1  ->  -1 (left) .. 1 (right)
    sx.inputs[1].default_value = 2.0
    sx.inputs[2].default_value = -1.0
    L(sep.outputs["X"], sx.inputs[0])
    ab = N("ShaderNodeMath")
    ab.operation = "ABSOLUTE"
    L(sx.outputs[0], ab.inputs[0])
    side = N("ShaderNodeMapRange")
    side.interpolation_type = "SMOOTHSTEP"
    side.inputs["From Min"].default_value = 0.955
    side.inputs["From Max"].default_value = 0.998
    side.inputs["To Min"].default_value = 1.0
    side.inputs["To Max"].default_value = 0.0
    L(ab.outputs[0], side.inputs["Value"])
    mul = N("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    L(top.outputs["Result"], mul.inputs[0])
    L(side.outputs["Result"], mul.inputs[1])

    transp = N("ShaderNodeBsdfTransparent")
    mix = N("ShaderNodeMixShader")
    L(mul.outputs[0], mix.inputs["Fac"])
    L(transp.outputs[0], mix.inputs[1])
    L(emi.outputs[0], mix.inputs[2])
    L(mix.outputs[0], out.inputs["Surface"])
    return mat


# ---------------------------------------------------------------- letter D
font = bpy.data.fonts.load(r"C:\Windows\Fonts\seguibl.ttf")
cu = bpy.data.curves.new("Dcurve", type="FONT")
cu.body = "D"
cu.font = font
cu.size = 2.0
cu.extrude = 0.40          # total depth = 2 * extrude
cu.bevel_depth = 0.035     # tight rounded glass edges: keeps a wide flat front face
cu.bevel_resolution = 10
cu.resolution_u = 64
cu.align_x = "CENTER"
cu.align_y = "CENTER"
d_ob = bpy.data.objects.new("GlassD", cu)
scene.collection.objects.link(d_ob)
bpy.context.view_layer.objects.active = d_ob
d_ob.select_set(True)
bpy.ops.object.convert(target="MESH")
d_ob.select_set(False)

# weld the bevel seam at glyph corners, fix normals
me = d_ob.data
bm = bmesh.new()
bm.from_mesh(me)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0008)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(me)
bm.free()
for p in me.polygons:
    p.use_smooth = True

bpy.context.view_layer.objects.active = d_ob
d_ob.select_set(True)
bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
try:
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(34))
except Exception as e:  # noqa
    print("smooth-by-angle skipped:", e)
d_ob.select_set(False)

d_ob.rotation_mode = "XYZ"
d_ob.rotation_euler = (math.radians(90 + LEAN), 0, math.radians(YAW))
d_ob.data.materials.append(make_glass())
bpy.context.view_layer.update()
bb = [d_ob.matrix_world @ Vector(c) for c in d_ob.bound_box]
d_ob.location.z -= min(v.z for v in bb)
bpy.context.view_layer.update()
bb = [d_ob.matrix_world @ Vector(c) for c in d_ob.bound_box]
print("D bounds X", min(v.x for v in bb), max(v.x for v in bb),
      "Z", min(v.z for v in bb), max(v.z for v in bb),
      "Y", min(v.y for v in bb), max(v.y for v in bb))

# ---------------------------------------------------------------- backdrop card
bpy.ops.mesh.primitive_plane_add(size=9.0, location=(0, 1.9, TARGET_Z), rotation=(math.radians(90), 0, 0))
halo = bpy.context.active_object
halo.name = "Backdrop"
halo.data.materials.append(make_backdrop())
halo.visible_shadow = False
if os.environ.get("NO_BACKDROP"):
    halo.hide_render = True

# reflection-only dark card behind the camera: darkens the glass front face like the
# studio softbox void in the reference render, without ever being seen directly
bpy.ops.mesh.primitive_plane_add(size=16.0, location=(0, -6.0, 1.4), rotation=(math.radians(90), 0, 0))
dark = bpy.context.active_object
dark.name = "DarkRefl"
dm = bpy.data.materials.new("DarkReflMat")
dm.use_nodes = True
nt2 = dm.node_tree
nt2.nodes.clear()
o2 = nt2.nodes.new("ShaderNodeOutputMaterial")
e2 = nt2.nodes.new("ShaderNodeEmission")
e2.inputs["Color"].default_value = (0.10, 0.18, 0.30, 1)
e2.inputs["Strength"].default_value = 0.55
nt2.links.new(e2.outputs[0], o2.inputs["Surface"])
dark.data.materials.append(dm)
dark.visible_camera = False
dark.visible_diffuse = False
dark.visible_glossy = True
dark.visible_transmission = True
dark.visible_shadow = False

# same trick overhead: keeps the top face from blowing out to white in reflection
bpy.ops.mesh.primitive_plane_add(size=16.0, location=(0, 0, 6.5), rotation=(math.radians(180), 0, 0))
top_dark = bpy.context.active_object
top_dark.name = "DarkTop"
top_dark.data.materials.append(dm)
top_dark.visible_camera = False
top_dark.visible_diffuse = False
top_dark.visible_glossy = True
top_dark.visible_transmission = True
top_dark.visible_shadow = False

# ---------------------------------------------------------------- lights
def area(name, loc, size, energy, color, shape="DISK", target=(0, 0, 0.8), sy=None):
    ld = bpy.data.lights.new(name, "AREA")
    ld.shape = shape
    ld.size = size
    if shape == "RECTANGLE" and sy is not None:
        ld.size_y = sy
    ld.energy = energy
    ld.color = color
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(ob)
    return ob


# two big softboxes give broad clean gradients on the flat face; two thin strips
# behind give the crisp rim lines of the reference; small kicker keeps the blue edge
area("Key", (-3.6, -3.2, 5.0), 5.0, 420, (1.0, 0.99, 0.97), "RECTANGLE", sy=2.4)
area("Fill", (4.6, -4.0, 2.0), 5.0, 220, (0.70, 0.85, 1.0))
area("RimLeft", (-3.4, 3.4, 3.0), 6.0, 360, (1, 1, 1), "RECTANGLE", target=(0, 0, 1.0), sy=1.6)
area("RimRight", (3.6, 3.8, 3.2), 6.0, 320, (0.85, 0.93, 1.0), "RECTANGLE", target=(0, 0, 1.0), sy=1.6)
area("BlueKick", (3.2, -2.8, -1.4), 3.0, 80, (0.30, 0.55, 1.0), target=(0, 0, 0.7))

# ---------------------------------------------------------------- world
world = bpy.data.worlds.new("W")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.70, 0.85, 1.0, 1)
bg.inputs["Strength"].default_value = 0.27

# ---------------------------------------------------------------- camera (ortho, slightly above)
cam_d = bpy.data.cameras.new("Cam")
cam_d.type = "ORTHO"
cam_d.ortho_scale = ORTHO
cam = bpy.data.objects.new("Cam", cam_d)
scene.collection.objects.link(cam)
cam.location = (0.0, -12.0, TARGET_Z + 1.5)
cam.rotation_euler = (Vector((0.0, 0.0, TARGET_Z)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

# ---------------------------------------------------------------- render
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 16
scene.cycles.transmission_bounces = 16
scene.cycles.glossy_bounces = 8
scene.cycles.transparent_max_bounces = 24
scene.cycles.volume_bounces = 2
scene.cycles.device = "GPU"
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "CUDA"
    prefs.refresh_devices()
    for d in prefs.devices:
        d.use = d.type == "CUDA"
except Exception as e:  # noqa
    print("GPU setup failed, using CPU:", e)
    scene.cycles.device = "CPU"

scene.render.film_transparent = True
scene.render.resolution_x = RES_X
scene.render.resolution_y = RES_Y
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "8"
scene.render.image_settings.compression = 60
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"

if os.environ.get("SAVE_BLEND"):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "glass_d.blend"))

scene.render.filepath = os.path.join(OUT, os.environ.get("OUT_NAME", "glass_d_raw.png"))
bpy.ops.render.render(write_still=True)
print("RENDER DONE", scene.render.filepath)
