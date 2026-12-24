# blender -b --factory-startup -P bake/room.py -- <texture folder> <out folder> <width> <samples> [groups] : the compartment, lit four ways, and its plain mesh
import bpy, bmesh, sys, math, os, random, struct
import numpy as np
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]; TEX, OUT, WID, SPP = A[0], A[1], int(A[2]), int(A[3]); GROUPS = A[4].split(',') if len(A) > 4 else ['lamp', 'window', 'phone', 'sun']
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; C = bpy.context; random.seed(4); solid = []
def add(ob, m=None, keep=True):
    S.collection.objects.link(ob)
    if m: ob.data.materials.clear(); ob.data.materials.append(m)
    if keep: solid.append(ob)
    return ob
def mat(name, base=(.5, .5, .5), rough=.5, metal=0, tex=None, scale=1, tint=None, gain=1, rot=0, bump=1, coat=0, sheen=0, sheen_c=(1, 1, 1), hsv=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = (*base, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; p.inputs['Coat Weight'].default_value = coat; p.inputs['Coat Roughness'].default_value = 0.12; p.inputs['Sheen Weight'].default_value = sheen; p.inputs['Sheen Tint'].default_value = (*sheen_c, 1); p.inputs['Sheen Roughness'].default_value = 0.35
    if tex:
        c = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale,) * 3; mp.inputs['Rotation'].default_value = (0, 0, rot) if not isinstance(rot, tuple) else rot; l.new(c.outputs['Object'], mp.inputs['Vector'])
        def img(k, col):
            t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{TEX}/{tex}_{k}.jpg', check_existing=True); t.image.colorspace_settings.name = col; t.projection = 'BOX'; t.projection_blend = 0.15; l.new(mp.outputs[0], t.inputs[0]); return t
        d = img('Diffuse', 'sRGB'); out = d.outputs[0]
        if hsv: h = n.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value, h.inputs['Saturation'].default_value, h.inputs['Value'].default_value = hsv; l.new(out, h.inputs['Color']); out = h.outputs[0]
        if tint: x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; l.new(out, x.inputs[6]); x.inputs[7].default_value = (*tint, 1); out = x.outputs[2]
        l.new(out, p.inputs['Base Color']); r = img('Rough', 'Non-Color'); q = n.new('ShaderNodeMath'); q.operation = 'MULTIPLY'; q.inputs[1].default_value = gain; l.new(r.outputs[0], q.inputs[0]); l.new(q.outputs[0], p.inputs['Roughness']); b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 0.35 * bump; b.inputs['Distance'].default_value = 0.002; l.new(d.outputs[0], b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal'])
    return m
WOOD = mat('wood', tex='smoked_walnut_veneer', scale=1.15, tint=(.42, .20, .095), gain=.62, coat=.55, rot=(0, math.pi / 2, 0)); WOODH = mat('woodh', tex='smoked_walnut_veneer', scale=1.0, tint=(.50, .245, .12), gain=.55, coat=.7); TRIM = mat('trim', tex='smoked_walnut_veneer', scale=1.6, tint=(.26, .115, .055), gain=.55, coat=.6)
BRASS = mat('brass', (.83, .56, .22), .24, 1); DARK = mat('gasket', (.012, .012, .013), .55); VELVET = mat('velvet', tex='velour_velvet', scale=2.2, hsv=(.90, .75, .36), gain=1, sheen=.9, sheen_c=(.35, .62, .55)); PORC = mat('porcelain', (.80, .77, .70), .16, 0, coat=.6); TEA = mat('tea', (.10, .028, .006), .05); PAPER = mat('paper', (.72, .66, .52), .8); BOOKA = mat('booka', tex='fabric_leather_02', scale=3, hsv=(.42, .8, .30), gain=1); BOOKB = mat('bookb', tex='fabric_leather_02', scale=3, hsv=(.0, 1, .34), gain=1); WOOL = mat('wool', tex='wool_boucle', scale=2.6, tint=(1.0, .80, .60), gain=1, bump=2.2, sheen=.5, rot=.2); WALLP = mat('wallpaper', tex='quatrefoil_jacquard_fabric', scale=2.4, hsv=(.88, .55, .34), gain=1, bump=1.5)
def rrect(w, h, r, cx=0, cy=0, n=10):
    P = []
    for k, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for i in range(n + 1): a = math.pi / 2 * (k + i / n); P.append((cx + sx * (w / 2 - r) + r * math.cos(a), cy + sy * (h / 2 - r) + r * math.sin(a)))
    return P
def curve(loops, extrude, bevel=0, res=3, fill=True, closed=True):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '2D' if fill else '3D'; c.fill_mode = 'BOTH' if fill else 'FULL'; c.extrude = extrude; c.bevel_depth = bevel; c.bevel_resolution = res
    for L in loops:
        s = c.splines.new('POLY'); s.points.add(len(L) - 1); s.use_cyclic_u = closed
        for p, v in zip(s.points, L): p.co = (*v, *([0] if len(v) == 2 else []), 1)
    ob = bpy.data.objects.new('c', c); return ob
def solidify(ob):
    S.collection.objects.link(ob); C.view_layer.update(); d = C.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(d)); me.transform(ob.matrix_world); S.collection.objects.unlink(ob); return bpy.data.objects.new('m', me)
def smooth(ob, ang=40):
    for p in ob.data.polygons: p.use_smooth = True
    ob.data.set_sharp_from_angle(angle=math.radians(ang)); return ob
def upright(ob, y): ob.matrix_world = Matrix.Translation((0, y, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'X'); return solidify(ob)
def box(x, y, z, w, d, h, m, b=.006, keep=True, rot=0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges, offset=min(b, w / 2.1, d / 2.1, h / 2.1), segments=3, affect='EDGES', profile=.5); me = bpy.data.meshes.new('b'); bm.to_mesh(me); me.transform(Matrix.Translation((x, y, z)) @ Matrix.Rotation(rot, 4, 'Z')); return add(smooth(bpy.data.objects.new('b', me)), m, keep)
def lathe(P, x, y, z, m, seg=56, keep=True):
    V = [(r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), h) for r, h in P for k in range(seg)]; F = [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for i in range(len(P) - 1) for k in range(seg)]; me = bpy.data.meshes.new('l'); me.from_pydata([(a + x, b + y, c + z) for a, b, c in V], [], F); return add(smooth(bpy.data.objects.new('l', me), 50), m, keep)
def tube(P, r, m, keep=True, closed=False):
    c = curve([P], 0, r, 4, False, closed); return add(smooth(solidify(c), 80), m, keep)
# window wall
WW, WH, WZ, R = 1.56, .88, 1.42, .11
add(smooth(upright(curve([[(-2.3, -.1), (2.3, -.1), (2.3, 2.75), (-2.3, 2.75)], rrect(WW, WH, R, 0, WZ)], .035, .004), .04)), WOOD)
fr = lambda w, h, r, y, b, m: add(smooth(solidify((lambda o: (setattr(o, 'matrix_world', Matrix.Translation((0, y, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'X')), o)[1])(curve([[(*p, 0) for p in rrect(w, h, r, 0, WZ)]], 0, b, 5, False)))), m)
fr(WW + .085, WH + .085, R + .04, -.002, .026, TRIM); fr(WW + .012, WH + .012, R + .006, -.004, .0085, BRASS); fr(WW - .012, WH - .012, R, .045, .012, DARK)
add(upright(curve([rrect(WW + .03, WH + .03, R)], .004), .05), DARK, False).hide_render = True; solid
# panelled wood below, cloth above
for x in (-1.32, -.44, .44, 1.32):
    add(smooth(solidify((lambda o: (setattr(o, 'matrix_world', Matrix.Translation((0, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'X')), o)[1])(curve([[(*p, 0) for p in rrect(.74, .52, .03, x, .36)]], 0, .012, 4, False)))), TRIM)
box(0, -.012, .80, 4.6, .03, .035, TRIM); box(0, -.03, 1.985, 4.6, .055, .05, TRIM); box(0, -.006, 2.38, 4.6, .012, .72, WALLP, .002)
for x in (-1.02, 1.02): box(x, -.010, 1.40, .075, .026, 1.14, TRIM)
for x in (-1.62, 1.62): box(x, -.004, 1.40, 1.08, .010, 1.12, WALLP, .002)
# table
TZ = .86; t = curve([rrect(1.30, .70, .07, 0, -.30)], .010, .006, 4); t.matrix_world = Matrix.Translation((0, 0, TZ - .016)); add(smooth(solidify(t)), WOODH); t = curve([[(*p, 0) for p in rrect(1.314, .714, .076, 0, -.30)]], 0, .0085, 4, False); t.matrix_world = Matrix.Translation((0, 0, TZ - .016)); add(smooth(solidify(t)), BRASS); box(0, -.30, TZ - .075, 1.12, .52, .09, TRIM, .01)
# curtain rail and curtains, gathered at the side
tube([(-1.5, -.075, 1.93), (1.5, -.075, 1.93)], .0085, BRASS)
for s in (-1, 1):
    n, k = 150, 60; V, F = [], []
    for j in range(k + 1):
        f = j / k; z = 1.925 - f * 1.42; g = math.exp(-((z - 1.20) / .16) ** 2); wd = .34 * (1 - .52 * g) * (1 + .10 * max(0, f - .55)); cx = 1.00 - .05 * g
        for i in range(n + 1):
            u = i / n; ph = u * 2 * math.pi * 7.5; dp = (.030 * (1 - .45 * g)) * (math.sin(ph) + .35 * math.sin(ph * 2 + 1.1 + f) + .25 * math.sin(ph * .5 + 2)) * (.65 + .35 * min(1, f * 4)); V.append((s * (cx + (u - .5) * wd + .008 * math.sin(ph + 1.6)), -.075 + dp - .02 * g, z))
    for j in range(k):
        for i in range(n): a = j * (n + 1) + i; F.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('curt'); me.from_pydata(V, [], F); add(smooth(bpy.data.objects.new('curt', me), 180), VELVET); tube([(s * (.95 + .10 * math.cos(a)), -.075 + .055 * math.sin(a), 1.20 + .008 * math.sin(a * 2)) for a in np.linspace(0, 2 * math.pi, 40)[:-1]], .0085, BRASS, closed=True)
    for x in np.linspace(.86, 1.16, 7): tube([(s * x, -.075 + .013 * math.cos(a), 1.93 + .013 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 14)[:-1]], .002, BRASS, closed=True)
# lamp
LX, LY = -.50, -.13; lathe([(0, 0), (.062, 0), (.064, .006), (.058, .013), (.030, .019), (.013, .030), (.008, .05), (.0075, .10), (.014, .108), (.014, .116), (.0075, .124), (.007, .215), (0, .215)], LX, LY, TZ, BRASS)
SHADE = bpy.data.materials.new('shade'); SHADE.use_nodes = True; n = SHADE.node_tree.nodes; l = SHADE.node_tree.links; n.clear(); o = n.new('ShaderNodeOutputMaterial'); a1 = n.new('ShaderNodeBsdfTranslucent'); a1.inputs[0].default_value = (.52, .34, .17, 1); a2 = n.new('ShaderNodeBsdfDiffuse'); a2.inputs[0].default_value = (.72, .58, .40, 1); mx = n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .42; l.new(a1.outputs[0], mx.inputs[1]); l.new(a2.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], o.inputs[0])
seg = 144; V, F = [], []
for j in range(9):
    f = j / 8; r = .052 + f * .060 - .006 * math.sin(f * math.pi)
    for k in range(seg): a = 2 * math.pi * k / seg; q = r * (1 + .022 * (1 if k % 4 < 2 else -1)); V.append((LX + q * math.cos(a), LY + q * math.sin(a), TZ + .325 - f * .135))
for j in range(8):
    for k in range(seg): F.append((j * seg + k, j * seg + (k + 1) % seg, (j + 1) * seg + (k + 1) % seg, (j + 1) * seg + k))
me = bpy.data.meshes.new('shade'); me.from_pydata(V, [], F); add(smooth(bpy.data.objects.new('shade', me), 60), SHADE)
for r, z in ((.0525, .325), (.1125, .190)): tube([(LX + r * math.cos(a), LY + r * math.sin(a), TZ + z) for a in np.linspace(0, 2 * math.pi, 60)[:-1]], .0028, BRASS, closed=True)
# cup and saucer, spoon
KX, KY = -.525, -.47; lathe([(0, .002), (.036, .002), (.040, .0), (.060, .010), (.078, .016), (.079, .018), (.060, .0135), (.036, .006), (0, .006)], KX, KY, TZ, PORC); lathe([(0, .008), (.021, .008), (.023, .011), (.022, .016), (.034, .030), (.043, .050), (.0465, .072), (.0455, .0725), (.042, .051), (.033, .032), (.018, .020), (0, .019)], KX, KY, TZ, PORC); lathe([(0, .058), (.0436, .058)], KX, KY, TZ, TEA)
tube([(KX + .044 + .030 * math.sin(a), KY - .008, TZ + .046 - .019 * math.cos(a) + .002) for a in np.linspace(.15, math.pi - .15, 18)], .0042, PORC)
tube([(KX - .055, KY - .045, TZ + .021), (KX - .02, KY - .056, TZ + .019), (KX + .03, KY - .056, TZ + .020), (KX + .07, KY - .048, TZ + .025)], .0022, BRASS)
# two books
for i, (m, w, d, h, r) in enumerate(((BOOKA, .215, .150, .032, .10), (BOOKB, .190, .135, .026, -.12))):
    z = TZ + (0 if i == 0 else .033) + h / 2; box(.47, -.115, z, w, d, h * .80, PAPER, .001, rot=r); q = Matrix.Rotation(r, 3, 'Z')
    for sz in (-1, 1): box(.47, -.115, z + sz * h * .43, w + .010, d + .010, .0032, m, .0014, rot=r)
    e = q @ Vector((0, -d / 2 - .003, 0)); box(.47 + e.x, -.115 + e.y, z, w + .010, .0055, h * .92, m, .0025, rot=r)
# blanket: laid over the table and its front edge
BW, BA, BB, TR = .50, .40, .21, .022; nx, ny = 150, 190; V, F, UVW = [], [], []; YE = -.655; ca, sa = math.cos(-.07), math.sin(-.07); hh = lambda x, y: .5 + .5 * math.sin(x) * math.sin(y)
for j in range(ny + 1):
    d = j / ny * (BA + BB + .035)
    for i in range(nx + 1):
        u = (i / nx - .5) * BW; lift = .0035 + .010 * max(0, math.sin(u * 11 + d * 7.5 + 1.2)) ** 3 * math.exp(-((d - .13) / .16) ** 2) + .006 * max(0, math.sin(u * 17 - d * 13 + .4)) ** 4 + .0015 * math.sin(u * 60 + d * 40)
        if d < BA: y, z, nyy, nz = YE + BA - d, 0, 0, 1
        elif d < BA + TR * math.pi / 2: a = (d - BA) / TR; y, z, nyy, nz = YE - TR * math.sin(a), -TR * (1 - math.cos(a)), -math.sin(a), math.cos(a)
        else: h = d - BA - TR * math.pi / 2; y, z, nyy, nz = YE - TR, -TR - h, -1, 0
        hang = max(0, d - BA) / BB; lift += hang * .020 * (.5 + .5 * math.sin(u * 34 + .8 + 1.5 * math.sin(u * 9))) ; w = u * (1 + .02 * hang * math.sin(u * 20)); X, Y = w * ca - (y - YE) * sa * (z > -.001), y + w * sa * (z > -.001) * .6
        V.append((-.12 + X, Y + nyy * lift, TZ + z + nz * lift)); 
for j in range(ny):
    for i in range(nx): a = j * (nx + 1) + i; F.append((a, a + nx + 1, a + nx + 2, a + 1))
me = bpy.data.meshes.new('blanket'); me.from_pydata(V, [], F); BL = bpy.data.objects.new('blanket', me); sd = BL.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .008; sd.offset = -1; add(smooth(BL, 180), WOOL); FR = V[-(nx + 1):]; FRINGE = [mat('fr0', (.055, .045, .035), .95, sheen=.4), mat('fr1', (.55, .46, .34), .95, sheen=.4)]
for i in range(1, nx, 2):
    x, y, z = FR[i]; q = random.random; k = (i // 6) % 2; tube([(x, y, z + .004), (x + .002 * (q() - .5), y - .002 * q(), z - .012), (x + .005 * (q() - .5), y - .001, z - .026 - .006 * q())], .0011, FRINGE[k], False)
# lights
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam; cam.location = (0, -1.80, 1.30); cam.rotation_euler = (math.pi / 2, 0, 0); cam.data.angle_x = math.radians(78); H = round(WID * .86); cam.data.sensor_fit = 'HORIZONTAL'
def light(k, kind, loc, power, size=0, size_y=None, rot=None, colr=(1, 1, 1)):
    d = bpy.data.lights.new(k, kind); d.energy = power; d.color = colr
    if kind == 'AREA': d.shape = 'RECTANGLE'; d.size = size; d.size_y = size_y or size
    elif kind == 'SUN': d.angle = size
    else: d.shadow_soft_size = size
    ob = bpy.data.objects.new(k, d); ob.location = loc; S.collection.objects.link(ob)
    if rot: ob.rotation_euler = rot
    ob.visible_camera = False; return ob
L = {'lamp': [light('lamp', 'POINT', (LX, LY, TZ + .245), 6.4, .020), light('fill', 'AREA', (.4, -2.6, 2.5), 1.6, 1.6, 1.2, (math.radians(48), 0, 0))], 'window': [light('window', 'AREA', (0, .30, WZ + .10), 16, 1.9, 1.2, (math.radians(-90), 0, 0))], 'phone': [light('phone', 'AREA', (.19, -.235, TZ + .165), .9, .13, .28, (math.radians(-90 + 14 + 180), 0, 0))], 'sun': [light('sun', 'SUN', (0, 2, 2), 3.0, math.radians(1.2), rot=Vector((-.42, -1, -.42)).to_track_quat('-Z', 'Y').to_euler())]}
S.render.engine = 'CYCLES'; pr = C.preferences.addons['cycles'].preferences; ok = False
for t in ('OPTIX', 'CUDA'):
    try: pr.compute_device_type = t; pr.get_devices(); [setattr(d, 'use', d.type == t) for d in pr.devices]; ok = any(d.use for d in pr.devices)
    except Exception: pass
    if ok: break
cy = S.cycles; cy.device = 'GPU' if ok else 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .015; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.denoising_use_gpu = True; cy.max_bounces = 8; cy.sample_clamp_indirect = 4; cy.use_auto_tile = True; cy.tile_size = 1024; cy.caustics_reflective = False; S.render.resolution_x, S.render.resolution_y = WID, H; S.render.film_transparent = True; S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '16'; S.render.image_settings.color_mode = 'RGBA'; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; next(x for x in w.node_tree.nodes if x.type == 'BACKGROUND').inputs[1].default_value = 0
# the same shapes, plainly, for the page
C.view_layer.update(); dg = C.evaluated_depsgraph_get(); VV, FF = [], []; nv = 0
for ob in solid:
    e = ob.evaluated_get(dg); me = bpy.data.meshes.new_from_object(e); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004); cnt = len(bm.faces)
    if ob.name.startswith('blanket') or cnt > 3000:
        bm.to_mesh(me); q = bpy.data.objects.new('q', me); S.collection.objects.link(q); d = q.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, 3000 / cnt); C.view_layer.update(); me = bpy.data.meshes.new_from_object(q.evaluated_get(C.evaluated_depsgraph_get())); bpy.data.objects.remove(q); bm.free(); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.verts.ensure_lookup_table(); bm.verts.index_update(); VV += [tuple(v.co) for v in bm.verts]; FF += [tuple(v.index + nv for v in f.verts) for f in bm.faces]; nv = len(VV); bm.free()
np.savez(f'{OUT}/room.npz', v=np.array(VV, np.float32), f=np.array(FF, np.uint32), cam=np.array([0, -1.80, 1.30, math.radians(78), WID, H]), table=TZ, window=np.array([WW, WH, WZ, R, .05]), lamp=np.array([LX, LY, TZ + .25]), cup=np.array([KX, KY, TZ + .06])); print('MESH', len(VV), len(FF), 'device', cy.device)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/room.blend')
import time
for g in GROUPS:
    for k, v in L.items():
        for ob in v: ob.hide_render = k != g
    t0 = time.time(); S.render.filepath = f'{OUT}/room_{g}.exr'; bpy.ops.render.render(write_still=True); print('RENDER', g, round(time.time() - t0, 1), 's', flush=True)
