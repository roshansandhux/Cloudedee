# 5 s 3D test: Pip walks down a street. Run: /opt/tools/blender/bin/python walk.py still 1 60 | video | blend
import bpy, sys, math, random
from mathutils import Vector as V, Matrix
R = random.Random(7); FPS, N = 24, 120; pi = math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; D = bpy.data
def link(o): S.collection.objects.link(o); return o
def lin(h): return tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)
M = {}
def mat(h, rough=.6, em=0, metal=0, coat=0):
    k = (h, rough, em, metal, coat)
    if k not in M:
        m = D.materials.new(h); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = lin(h); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
        if em: b.inputs['Emission Color'].default_value = lin(h); b.inputs['Emission Strength'].default_value = em
        M[k] = m
    return M[k]
import bmesh
def mesh(name, build, smooth=True):
    me = D.meshes.new(name); b = bmesh.new(); build(b); b.to_mesh(me); b.free()
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return me
BALL = mesh('ball', lambda b: bmesh.ops.create_uvsphere(b, u_segments=32, v_segments=18, radius=1))
def put(me, m, loc, scale=(1, 1, 1), rot=(0, 0, 0), parent=None, bevel=0):
    o = link(D.objects.new(me.name, me.copy() if bevel or not me.materials else me)); o.data = o.data if o.data.users == 1 else me.copy(); o.data.materials.clear(); o.data.materials.append(m); o.location = loc; o.scale = scale; o.rotation_euler = rot; o.parent = parent
    return o
def ball(loc, r, m, parent=None, rot=(0, 0, 0)): return put(BALL, m, loc, (r,) * 3 if isinstance(r, (int, float)) else r, rot, parent)
def box(x, y, z, sx, sy, sz, m, bevel=.02, parent=None, rot=(0, 0, 0)):   # centre x,y / bottom z / full size
    me = mesh('box', lambda b: (bmesh.ops.create_cube(b, size=1), bmesh.ops.scale(b, vec=(sx, sy, sz), verts=b.verts)), False); o = link(D.objects.new('box', me)); me.materials.append(m); o.location = (x, y, z + sz / 2); o.rotation_euler = rot; o.parent = parent
    if bevel: q = o.modifiers.new('b', 'BEVEL'); q.width = bevel; q.segments = 3 if bevel < .1 else 8
    if bevel >= .1: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o
def cone(loc, r1, r2, h, m, parent=None, rot=(0, 0, 0)): return put(mesh('cone', lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=32, radius1=r1, radius2=r2, depth=h)), m, loc, rot=rot, parent=parent)
def tube(pts, r, m, parent=None):
    c = D.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; c.use_fill_caps = True; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.use_endpoint_u = True; s.order_u = 3
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    c.materials.append(m); o = link(D.objects.new('tube', c)); o.parent = parent; return o
# ---------- street (runs along Y, Pip walks towards -Y on the right pavement) ----------
box(-1.2, 0, -.3, 7.4, 90, .3, mat('#565b6b', .85), 0)
for sx in (1, -1): x = -1.2 + sx * 5.2; box(x, 0, -.3, 3.0, 90, .42, mat('#d9cdbb', .8), .03); box(x - sx * 1.55, 0, -.3, .14, 90, .43, mat('#f1e9dc', .7), .02)
for i in range(-22, 23): box(4.0, i * 2, .119, 3.0, .025, .004, mat('#a89b8a', .9), 0)
for i in range(-14, 15): box(-1.2, i * 3, .001, .16, 1.5, .006, mat('#fff4d6', .7), 0)
WC = ['#ff9f6b', '#ffd166', '#7fd8be', '#f78fb3', '#8fb8ff', '#ffe1b0', '#b79cf0', '#ff7f6e']; win = mat('#79c4ea', .12, .12, 0, 1); fr = mat('#fffaf0', .5)
def house(side, y, w, h, col, k):
    x0 = -1.2 + side * 6.7; box(x0 + side * 3, y, 0, 6, w - .06, h, mat(col, .75), .05); box(x0 + side * 2.9, y, h, 6.3, w + .1, .22, mat('#fff3df', .6), .05); box(x0 - side * .03, y, 3.05, .16, w - .1, .16, fr, .03)
    n = max(2, int(w / 1.5))
    for f in range(int((h - 3.3) / 1.75)):
        for i in range(n):
            wy = y - w / 2 + (i + .5) * w / n; z = 3.65 + f * 1.75; box(x0 - side * .02, wy, z, .1, .96, 1.2, fr, .03); box(x0 - side * .06, wy, z + .08, .06, .8, 1.04, win, .01); box(x0 - side * .09, wy, z + .08, .05, .05, 1.04, fr, 0); box(x0 - side * .1, wy, z - .1, .28, 1.08, .1, fr, .02)
            if (i + f + k) % 3 == 0:
                box(x0 - side * .17, wy, z, .22, .9, .16, mat('#9a5a3c'), .03)
                for j in range(6): ball((x0 - side * .18, wy - .37 + j * .15, z + .22), .09, mat(['#ff4f7a', '#ffd23f', '#58b368'][(i + j) % 3]))
    box(x0 - side * .03, y - w * .22, .12, .1, w * .46, 2.0, fr, .03); box(x0 - side * .07, y - w * .22, .5, .06, w * .42, 1.54, win, .01); box(x0 - side * .04, y + w * .3, .12, .12, 1.0, 2.2, mat(['#c8443c', '#2f7f79', '#6b4fa0', '#e08a2c'][k % 4], .4), .04); ball((x0 - side * .13, y + w * .3 - .36, 1.15), .05, mat('#ffd23f', .25, 0, 1))
    aw = ['#e8483f', '#2f9f8f', '#3f6fd8', '#f0a020'][k % 4]; m = int(w * .5 / .24)
    for i in range(m): box(x0 - side * .5, y - w * .22 - w * .25 + (i + .5) * w * .5 / m, 2.35, 1.1, w * .5 / m, .06, mat(aw if i % 2 else '#fffaf0', .7), .01, rot=(0, side * .42, 0))
for side in (1, -1):
    y, k = -21.0, 0 if side > 0 else 3
    while y < 40: w = R.uniform(4.2, 6.0); house(side, y + w / 2, w, R.choice([5.3, 7.05, 8.8, 7.05]), WC[(k * 3 + (side > 0)) % 8], k); y += w; k += 1
for a, b, q in ((-14, 62, 15), (3, 66, 17), (18, 60, 14), (-30, 70, 18)): ball((a, b, -5), (q, 9, q * .8), mat('#7ecb7a' if a != 3 else '#93d98a', .9))
bark, leaf = mat('#7a4a30', .9), [mat(c, .8) for c in ('#4fae57', '#66c263', '#3f9a55')]
for i, y in enumerate(range(-19, 40, 7)):
    for x in (3.0, -5.4):
        yy = y + (0 if x > 0 else 3); box(x, yy, .1, .8, .8, .05, mat('#6b4a38', .9), .02); cone((x, yy, 1.1), .12, .08, 2.1, bark)
        for a, b, c, r in ((0, 0, 2.7, .75), (.42, .1, 2.45, .5), (-.4, -.15, 2.5, .52), (.1, .4, 2.5, .5), (.05, -.42, 2.55, .5), (.1, .05, 3.2, .5)): ball((x + a, yy + b, c), r, leaf[(i + int(r * 100)) % 3])
        ly = yy + 3.5
        if x > 0 and -5 < ly < 2: continue   # keeps the view of Pip free
        cone((x, ly, 1.75), .06, .045, 3.3, mat('#2f3550', .4)); cone((x, ly, .2), .14, .1, .25, mat('#2f3550', .4)); ball((x, ly, 3.55), .2, mat('#fff1b8', .3, 1.2)); cone((x, ly, 3.76), .26, .04, .14, mat('#2f3550', .4))
def car(x, y, col):
    p = mat(col, .25, 0, 0, 1); box(x, y, .28, 1.65, 3.5, .62, p, .2); box(x, y + .15, .8, 1.42, 1.9, .62, p, .24); g = mat('#22344d', .08, 0, 0, 1); box(x, y + .15, .92, 1.45, 1.5, .36, g, .06); box(x, y + .15, .92, 1.2, 1.93, .36, g, .06)
    for a in (-.78, .78):
        for b in (-1.1, 1.1): cone((x + a, y + b, .32), .32, .32, .24, mat('#20222c', .8), rot=(0, pi / 2, 0)); cone((x + a * 1.07, y + b, .32), .17, .17, .2, mat('#dfe4ee', .3), rot=(0, pi / 2, 0))
    for a in (-.55, .55): ball((x + a, y - 1.74, .64), (.15, .06, .12), mat('#fff6cf', .2, 1.5)); ball((x + a, y + 1.74, .64), (.15, .06, .1), mat('#ff3b30', .3, .5))
car(1.45, 5.6, '#e8483f'); car(1.45, 13.5, '#ffd23f'); car(-3.9, 2.5, '#3f8fe0'); car(-3.9, 11, '#58b368'); car(1.45, 22, '#ffffff')
for x, y, z, s in ((-9, 60, 17, 3.2), (6, 66, 21, 4), (-1, 62, 14, 2.4)):
    for a, b, r in ((0, 0, 1), (1, -.15, .75), (-1, -.15, .7), (.45, .35, .7), (1.8, -.3, .45), (-1.75, -.3, .4)): ball((x + a * s, y, z + b * s), r * s, mat('#ffffff', 1, .5))
# ---------- Pip ----------
SK, OR, TE, DK, HR = mat('#d99a66', .5), mat('#f5791f', .85), mat('#1f7f78', .8), mat('#12080c', .25, 0, 0, 1), mat('#3a1c12', .7)
body = link(D.objects.new('body', None)); head = link(D.objects.new('head', None)); head.parent = body
prof = [(0, .60), (.17, .60), (.225, .64), (.245, .74), (.235, .9), (.2, 1.05), (.14, 1.14), (.085, 1.17), (0, 1.17)]
def lathe(b, pr):
    rings = [[b.verts.new((r * math.cos(a / 40 * 2 * pi), r * .8 * math.sin(a / 40 * 2 * pi), z)) for a in range(40)] for r, z in pr[1:-1]]
    for p, q in zip(rings, rings[1:]):
        for i in range(40): b.faces.new((p[i], p[(i + 1) % 40], q[(i + 1) % 40], q[i]))
    b.faces.new(rings[0][::-1]); b.faces.new(rings[-1])
def smooth(o, l=2): q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = l; return o
smooth(put(mesh('torso', lambda b: lathe(b, prof)), OR, (0, 0, 0), parent=body))
for z, h, r, m in ((.80, .05, .252, mat('#fff3dc', .85)), (.735, .035, .254, TE)): smooth(put(mesh('band', lambda b: lathe(b, [(0, 0), (r - .01, z), (r, z + .004), (r - .002, z + h), (r - .012, z + h + .004), (0, 0)])), m, (0, 0, 0), parent=body), 1)
put(mesh('collar', lambda b: lathe(b, [(0, 0), (.1, 1.13), (.125, 1.16), (.115, 1.2), (.09, 1.2), (0, 0)])), OR, (0, 0, 0), parent=body); smooth(put(mesh('hips', lambda b: lathe(b, [(0, 0), (.1, .54), (.2, .57), (.205, .66), (.18, .7), (0, 0)])), mat('#2c4a78', .8), (0, 0, 0), parent=body))
head.location = (0, 0, 1.2); H = lambda *a, **k: ball(*a, parent=head, **k)   # head centre is .27 above the neck
H((0, 0, .27), (.29, .275, .285), SK)
for s in (1, -1):
    H((s * .285, .01, .25), (.045, .055, .07), SK); H((s * .102, -.232, .3), (.078, .05, .092), mat('#ffffff', .15, 0, 0, 1), rot=(0, 0, s * .3)); H((s * .094, -.272, .295), (.043, .022, .052), mat('#5a2d14', .15, 0, 0, 1), rot=(0, 0, s * .28)); H((s * .092, -.284, .293), (.027, .014, .034), DK, rot=(0, 0, s * .28)); H((s * .092 - .013, -.299, .313), .0095, mat('#ffffff', .2, 2))
    tube([(s * .035, -.28, .425), (s * .1, -.268, .452), (s * .175, -.222, .42)], .0135, HR, head); H((s * .175, -.2, .195), (.045, .02, .028), mat('#e8805a', .7), rot=(0, 0, s * .7))
H((0, -.287, .235), (.03, .028, .024), mat('#cf8a56', .5)); tube([(-.085, -.262, .172), (-.045, -.283, .138), (0, -.287, .126), (.045, -.283, .138), (.085, -.262, .172)], .0095, mat('#6a1f1a', .5), head)
for i in range(190):   # curls: spread evenly over the top and back of the head
    z = 1 - 2 * (i + .5) / 190; a = i * 2.39996; r = math.sqrt(1 - z * z); p = V((r * math.cos(a), r * math.sin(a), z))
    if p.z < (.62 if p.y < -.35 else -.05 + max(0, -p.y) * 1.3 if p.y < .1 else -.42): continue
    H((p.x * .285, p.y * .275 + .01, .28 + p.z * .29), R.uniform(.062, .085), HR)
UP = V((0, 0, 1))
def limb(m, r1, r2, L):   # capsule along +Z from the origin, thicker at the start
    def b(bm):
        pr = [(0, 0)] + [(r1 * math.cos(t), r1 * math.sin(t)) for t in (-1.3, -.9, -.45, 0)] + [(r2 * math.cos(t), L + r2 * math.sin(t)) for t in (0, .45, .9, 1.3)] + [(0, 0)]; rings = [[bm.verts.new((r * math.cos(a / 24 * 2 * pi), r * math.sin(a / 24 * 2 * pi), z)) for a in range(24)] for r, z in pr[1:-1]]
        for p, q in zip(rings, rings[1:]):
            for i in range(24): bm.faces.new((p[i], p[(i + 1) % 24], q[(i + 1) % 24], q[i]))
        bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    o = put(mesh('limb', b), m, (0, 0, 0)); o.rotation_mode = 'QUATERNION'; return o
JE = mat('#2c4a78', .8); TH, SH, UA, FA = .33, .33, .25, .22; L = {}
for s in (1, -1):
    ft = link(D.objects.new('foot', None)); sh = mat('#f4f4f8', .5); smooth(box(0, -.05, -.075, .125, .27, .09, mat('#e8483f', .5), .035, ft), 0); box(0, -.05, -.082, .135, .285, .035, sh, .015, ft); ball((0, .02, .01), (.062, .08, .055), mat('#e8483f', .5), ft); ball((0, -.13, -.02), (.062, .06, .045), sh, ft)
    hd = link(D.objects.new('hand', None)); hd.rotation_mode = 'QUATERNION'; ball((0, 0, .055), (.042, .052, .062), SK, hd)
    for i in range(3): ball((0, -.03 + i * .03, .105), (.018, .017, .036), SK, hd)
    ball((0, -.055, .06), (.018, .018, .035), SK, hd, (.7, 0, 0)); tube([(.047 * math.cos(a / 12 * 2 * pi), .047 * math.sin(a / 12 * 2 * pi), 0) for a in range(14)], .013, OR, hd)
    L[s] = (limb(JE, .092, .072, TH), limb(JE, .074, .062, SH), ft, limb(OR, .078, .062, UA), limb(OR, .064, .05, FA), hd)
def key(o, f):
    o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion' if o.rotation_mode == 'QUATERNION' else 'rotation_euler', frame=f)
def aim(o, a, b): q = UP.rotation_difference((b - a).normalized()); o.location = a; o.rotation_quaternion = q
T, SPEED, ST, X0, Y0, G = 1.0, .98, .6, 3.95, 2.6, .12; A = SPEED * T * ST / 2
def foot(ph):   # -> forward, up, pitch (toe up +). The sole stays still on the ground while standing
    ph %= 1
    if ph < ST: u = ph / ST; return A - 2 * A * u, .1 * max(0, (u - .72) / .28) ** 1.5, .38 * max(0, 1 - u / .16) - .75 * max(0, (u - .72) / .28) ** 1.4
    u = (ph - ST) / (1 - ST); e = u * u * (3 - 2 * u); return -A + 2 * A * e, .1 * (1 - u) ** 1.5 + .11 * math.sin(pi * u), -.75 * (1 - u) ** 1.5 + .38 * u ** 2
cam = link(D.objects.new('cam', D.cameras.new('cam'))); S.camera = cam; cam.data.lens = 36; cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 2.2; cam.data.dof.focus_object = head
for f in range(-1, N + 3):
    t = f / FPS; ph = t / T; y = Y0 - SPEED * t; bob = .016 * math.cos(4 * pi * (ph - .3)); sway = .022 * math.sin(2 * pi * ph + .6); tw = .13 * math.cos(2 * pi * ph)
    body.location = (X0 + sway, y, G + bob - .012); body.rotation_euler = (.045, .025 * math.sin(2 * pi * ph + .6), tw); key(body, f); head.rotation_euler = (-.03 + .025 * math.cos(4 * pi * ph), -.03 * math.sin(2 * pi * ph), -tw * .9 + .22 * math.sin(2 * pi * t / 5.2 + .4) - .12); key(head, f)
    for s, off in ((1, 0), (-1, .5)):
        th, sh, ft, ua, fa, hd = L[s]; fw, up, pit = foot(ph + off); hip = V((X0 + sway + s * .092, y - s * tw * -.05, G + .665 + bob)); an = V((X0 + s * .085, y - fw, G + .082 + up)); d = an - hip; q = min(d.length, TH + SH - .002); d = d.normalized() * q; an2 = hip + d; h = math.sqrt(max(0, TH * TH - q * q / 4)); kn = hip + d / 2 + V((s * .1, -1, 0)).cross(V((0, 0, 0))) + (V((s * .06, -1, 0)) - d.normalized() * V((s * .06, -1, 0)).dot(d.normalized())).normalized() * h
        aim(th, hip, kn); aim(sh, kn, an2); ft.location = an2; ft.rotation_euler = (-pit, 0, s * .08); [key(o, f) for o in (th, sh, ft)]
        sw = -math.cos(2 * pi * (ph + off)); a1 = .52 * sw + .02; a2 = a1 + .45 + .22 * sw; shd = V((X0 + sway + s * .2, y + s * tw * -.2, G + 1.07 + bob)); out = s * .27; el = shd + V((out, -math.sin(a1), -math.cos(a1))).normalized() * UA; wr = el + V((-s * .06, -math.sin(a2), -math.cos(a2))).normalized() * FA; aim(ua, shd, el); aim(fa, el, wr); hd.location = wr; hd.rotation_quaternion = fa.rotation_quaternion; [key(o, f) for o in (ua, fa, hd)]
    u = max(0, min(1, f / N)); e = u * u * (3 - 2 * u); an = -.13 + .3 * e; ds = 5.6 - 1.5 * e; tgt = V((X0 - .42 + .1 * e, y, G + 1.0 + .05 * e)); cam.location = tgt + V((math.sin(an) * ds, -math.cos(an) * ds, .05 + .75 * (1 - e))); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler(); key(cam, f)
# ---------- light and render ----------
sun = link(D.objects.new('sun', D.lights.new('sun', 'SUN'))); sun.data.energy = 4.2; sun.data.angle = .03; sun.data.color = (1, .88, .7); sun.rotation_euler = (.75, 0, -.75)
W = D.worlds.new('w'); S.world = W; W.use_nodes = True; bg = next(n for n in W.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = lin('#8fd0ff'); bg.inputs[1].default_value = .85
r = S.render; r.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = 12; c.use_adaptive_sampling = True; c.adaptive_threshold = .04; c.use_denoising = True; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; r.resolution_x, r.resolution_y = 1920, 1080; r.resolution_percentage = 67; r.threads_mode = 'FIXED'; r.threads = 2; r.fps = FPS; r.use_motion_blur = True; r.motion_blur_shutter = .35; r.use_persistent_data = True; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy' if 'AgX - Punchy' in S.view_settings.bl_rna.properties['look'].enum_items else S.view_settings.look; S.view_settings.exposure = .35
S.frame_start, S.frame_end = 0, N - 1; r.image_settings.file_format = 'PNG'
import os; here = os.path.dirname(os.path.abspath(__file__)); mode = sys.argv[1]
if mode == 'still':
    for f in map(int, sys.argv[2:]): S.frame_set(f); r.filepath = f'{here}/out/still{f:03d}.png'; bpy.ops.render.render(write_still=True)
if mode == 'video':   # video FROM TO : finished frames are kept
    a, b = int(sys.argv[2]), int(sys.argv[3])
    for f in range(a, b):
        p = f'{here}/out/frames/{f:04d}.png'
        if not os.path.exists(p): S.frame_set(f); r.filepath = p; bpy.ops.render.render(write_still=True)
if mode == 'blend': bpy.ops.wm.save_as_mainfile(filepath=f'{here}/out/street-walk.blend')
