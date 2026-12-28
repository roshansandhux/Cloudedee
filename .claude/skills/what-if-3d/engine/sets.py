"""3D sets for what-if-3d (Blender as a Python module). Metres: +x right, +y into the picture, +z up.
Set function: def name(K, o): build things with the kit K; o = the plate's "opts". Register it in SETS, or put it in PROJECT/sets.py (same form, own SETS dict)."""
import bpy, bmesh, math, random, json, os
from mathutils import Vector as V
pi = math.pi; PAL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'palette.json')))
def lin(h): h = PAL.get(h, h); return tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)
class Kit:
    def __init__(s, seed=1): s.R = random.Random(seed); s.M = {}; s.sc = bpy.context.scene; s.me = {}
    def link(s, o): s.sc.collection.objects.link(o); return o
    def mat(s, c, rough=.75, em=0, coat=0, metal=0, alpha=1):
        k = (c, rough, em, coat, metal, alpha)
        if k not in s.M:
            m = bpy.data.materials.new(c); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); I = b.inputs
            I['Base Color'].default_value = lin(c); I['Roughness'].default_value = rough; I['Coat Weight'].default_value = coat; I['Metallic'].default_value = metal; I['Alpha'].default_value = alpha
            if em: I['Emission Color'].default_value = lin(c); I['Emission Strength'].default_value = em
            s.M[k] = m
        return s.M[k]
    def m(s, c): return s.mat(c) if isinstance(c, str) else c
    def mesh(s, name, build, smooth):
        me = bpy.data.meshes.new(name); b = bmesh.new(); build(b); b.to_mesh(me); b.free()
        if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        return me
    def obj(s, me, c, loc, rot=(0, 0, 0), scale=(1, 1, 1)):
        k = (me.name, s.m(c).name)
        if k not in s.me: q = me.copy(); q.materials.clear(); q.materials.append(s.m(c)); s.me[k] = q
        o = s.link(bpy.data.objects.new(me.name, s.me[k])); o.location = loc; o.rotation_euler = rot; o.scale = scale; return o
    def ball(s, x, y, z, r, c, rot=(0, 0, 0)):
        if not hasattr(s, '_b'): s._b = s.mesh('ball', lambda b: bmesh.ops.create_uvsphere(b, u_segments=32, v_segments=18, radius=1), True)
        return s.obj(s._b, c, (x, y, z), rot, (r,) * 3 if isinstance(r, (int, float)) else r)
    def box(s, x, y, z, sx, sy, sz, c, bevel=.015, rot=(0, 0, 0), soft=False):   # x,y centre, z = bottom
        me = s.mesh('box', lambda b: (bmesh.ops.create_cube(b, size=1), bmesh.ops.scale(b, vec=(sx, sy, sz), verts=b.verts)), soft); me.materials.append(s.m(c)); o = s.link(bpy.data.objects.new('box', me)); o.location = (x, y, z + sz / 2); o.rotation_euler = rot
        if bevel: q = o.modifiers.new('b', 'BEVEL'); q.width = min(bevel, min(sx, sy, sz) * .49); q.segments = 8 if soft else 2
        return o
    def cone(s, x, y, z, r1, r2, h, c, rot=(0, 0, 0)):   # z = middle
        return s.obj(s.mesh('cone', lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=40, radius1=r1, radius2=r2, depth=h), False), c, (x, y, z), rot)
    def poly(s, pts, c, thick=0, plane='xz', at=0):   # flat shape; plane xz stands up at y=at, plane xy lies at z=at
        def b(bm): bm.faces.new([bm.verts.new((p[0], at, p[1]) if plane == 'xz' else (p[0], p[1], at)) for p in pts])
        o = s.obj(s.mesh('poly', b, False), c, (0, 0, 0))
        if thick: q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = thick
        return o
    def tube(s, pts, r, c):
        u = bpy.data.curves.new('t', 'CURVE'); u.dimensions = '3D'; u.bevel_depth = r; u.use_fill_caps = True; p = u.splines.new('NURBS'); p.points.add(len(pts) - 1); p.use_endpoint_u = True; p.order_u = 3
        for a, b in zip(p.points, pts): a.co = (*b, 1)
        u.materials.append(s.m(c)); return s.link(bpy.data.objects.new('tube', u))
    # ---------- things ----------
    def tree(s, x, y, h=3.2, cols=('sage', '#86a873', '#b7cc9b'), z=0):
        s.cone(x, y, z + h * .27, .13, .08, h * .54, 'walnut'); q = h * .27
        for i, (a, b, c, r) in enumerate(((0, 0, .8, 1), (.62, .1, .66, .68), (-.6, -.12, .68, .72), (.1, .55, .72, .7), (.05, -.6, .7, .66), (.08, 0, 1.02, .66), (-.35, .3, .92, .6))): s.ball(x + a * q, y + b * q, z + c * h, r * q, cols[i % len(cols)])
    def bush(s, x, y, w=1, cols=('sage', '#86a873')):
        for i in range(6): s.ball(x + (i / 5 - .5) * w, y + s.R.uniform(-.1, .1), .22 + .1 * (i % 2), .3 + .06 * (i % 3), cols[i % 2])
    def lamp(s, x, y, h=3.4): 
        i = s.mat('plum', .4); s.cone(x, y, .12, .13, .09, .24, i); s.cone(x, y, h / 2, .045, .035, h, i); s.box(x, y, h, .3, .3, .06, i); s.box(x, y, h + .06, .22, .22, .32, s.mat('#ffe9b0', .3, 1.0), .03); s.cone(x, y, h + .47, .22, .03, .2, i)
    def car(s, x, y, c, rot=0, L=3.3, z=-.14):   # z = height of the road (street and avenue: -.14)
        old = set(s.sc.collection.objects); s._car(x, y, c, rot, L)
        for o in s.sc.collection.objects:
            if o not in old: o.location.z += z
    def _car(s, x, y, c, rot, L):   # rounded little car; rot 0 = nose towards -y
        co, si = math.cos(rot), math.sin(rot); P = lambda a, b: (x + a * co - b * si, y + a * si + b * co); p = s.mat(c, .28, coat=1); g = s.mat('#4b3a55', .1, coat=1); r = (0, 0, rot)
        s.box(*P(0, 0), .27, 1.6, L, .56, p, .22, r, True); s.box(*P(0, .2), .76, 1.36, L * .52, .62, p, .26, r, True); s.box(*P(0, .2), .9, 1.39, L * .4, .32, g, .05, r); s.box(*P(0, .2), .9, 1.1, L * .53, .32, g, .05, r); s.box(*P(0, -L / 2 + .02), .3, 1.4, .12, .14, 'cream', .05, r); s.box(*P(0, L / 2 - .02), .3, 1.4, .12, .14, 'cream', .05, r)
        for a in (-.74, .74):
            for b in (-L * .31, L * .31): s.cone(*P(a, b), .31, .31, .31, .24, '#3a2a35', (0, pi / 2, rot)); s.cone(*P(a * 1.08, b), .31, .17, .17, .2, 'cream', (0, pi / 2, rot))
        for a in (-.52, .52): s.ball(*P(a, -L / 2 - .0), .6, (.13, .13, .13), s.mat('#fff0c0', .2, .8)); s.box(*P(a, L / 2 - .04), .55, .24, .1, .12, s.mat('coral', .3, .4), .03, r)
    def window(s, x, y, z, w, h, side=0, glass='#8fcfd0', frame='cream', box=None):   # flat on a wall that faces -y; side=1/-1: on a wall that faces -x/+x
        def b(dx, dn, dz, a, t, hh, c, bv=.01):
            if side: s.box(x - side * dn, y + dx, z + dz, t, a, hh, c, bv)
            else: s.box(x + dx, y - dn, z + dz, a, t, hh, c, bv)
        gl = s.mat(glass, .12, coat=1); b(0, .02, -.07, w + .16, .08, h + .14, frame, .02); b(0, .05, 0, w, .06, h, gl, 0); b(0, .085, 0, .05, .03, h, frame, 0); b(0, .085, h * .52, w, .03, .05, frame, 0); b(0, .1, -.12, w + .26, .22, .08, frame, .02)
        if box:
            b(0, .2, -.06, w * .95, .24, .2, box, .03); n = int(w / .16)
            for i in range(n): q = (i + .5) / n * w - w / 2; s.ball(x - side * .22 if side else x + q, y + q if side else y - .22, z + .2, .1, ['coral', 'mustard', 'rose', 'sage'][i % 4])
    def awning(s, x, y, z, w, c1, c2='cream', side=0, d=1.05):
        n = max(5, int(w / .28))
        for i in range(n):
            q = (i + .5) / n * w - w / 2; c = c1 if i % 2 else c2
            if side: s.box(x - side * d / 2, y + q, z, d, w / n, .05, c, .005, (0, side * .4, 0))
            else: s.box(x + q, y - d / 2, z, w / n, d, .05, c, .005, (-.4 * -1, 0, 0))
    def door(s, x, y, z, c, side=0, w=.95, h=2.15):
        if side: s.box(x - side * .05, y, z, .12, w + .2, h + .1, 'cream', .02); s.box(x - side * .1, y, z, .1, w, h, c, .03); s.ball(x - side * .19, y - w * .36, z + h * .47, .05, s.mat('mustard', .25, metal=1))
        else: s.box(x, y - .05, z, w + .2, .12, h + .1, 'cream', .02); s.box(x, y - .1, z, w, .1, h, c, .03); s.ball(x + w * .36, y - .19, z + h * .47, .05, s.mat('mustard', .25, metal=1))
    def facade(s, x, y, w, floors, wall, k=0, side=0, shop=True):   # house front; side: which way it faces (see window)
        H = 3.1 + floors * 2.2; D = 4
        if side: s.box(x + side * D / 2, y, 0, D, w - .04, H, wall, .04); s.box(x + side * D / 2, y, H, D + .4, w + .1, .2, 'cream', .04); s.box(x - side * .06, y, 2.95, .16, w - .06, .14, 'cream', .02)
        else: s.box(x, y + D / 2, 0, w - .04, D, H, wall, .04); s.box(x, y + D / 2, H, w + .1, D + .4, .2, 'cream', .04); s.box(x, y - .06, 2.95, w - .06, .16, .14, 'cream', .02)
        at = lambda q: (x, y + q) if side else (x + q, y); n = max(2, round(w / 1.7)); C = ['teal', 'coral', 'plum', 'olive', 'brick']
        for f in range(floors):
            for i in range(n):
                q = (i + .5) / n * w - w / 2; s.window(*at(q), 3.65 + f * 2.2, .85, 1.25, side, box='brick' if (i + f + k) % 3 == 0 else None)
                for z in (-1, 1): s.box(*(lambda p: (p[0] - side * .07, p[1]) if side else (p[0], p[1] - .07))(at(q + z * .66)), 3.6 + f * 2.2, .06 if side else .3, .3 if side else .06, 1.35, C[(k + 1) % 5], .02)
        if shop: s.window(*at(-w * .2), .75, w * .46, 1.6, side); s.awning(*at(-w * .2), 2.55, w * .52, C[k % 5], side=side); s.door(*at(w * .3), .02, C[(k + 2) % 5], side)
        else: s.door(*at(0), .02, C[(k + 2) % 5], side); [s.window(*at(z * w * .32), 1.0, .9, 1.35, side, box='brick') for z in (-1, 1)]
    def hills(s, y=70, cols=('#b9cfa2', '#a9c6b5', '#cfd9a8')):
        for i, (x, q) in enumerate(((-40, 16), (-14, 20), (12, 15), (34, 19), (60, 17))): s.ball(x, y + (i % 2) * 8, -6, (q * 1.3, 10, q * .8), cols[i % 3])
    def clouds(s, y=85, z=22):
        w = s.mat('#fff6ea', 1, .35)
        for x, dz, q in ((-34, 2, 3.4), (-4, 8, 4.2), (26, 0, 3.2), (52, 7, 4)):
            for a, b, r in ((0, 0, 1), (1.05, -.15, .72), (-1.05, -.12, .74), (.4, .4, .7), (1.8, -.32, .45), (-1.8, -.3, .42)): s.ball(x + a * q, y, z + dz + b * q, r * q, w)
def street(K, o):
    """Pavement in front of a row of houses (camera looks +y at the fronts), road in front. y=0: fronts. Pavement y -3.4..0 at z=0, road beyond at z=-.14."""
    s = K; s.box(0, -1.7, -.3, 80, 3.4, .3, 'sand', 0); s.box(0, -3.48, -.3, 80, .16, .31, 'cream', .02); s.box(0, -8.6, -.44, 80, 10.1, .3, s.mat('slate', .9), 0)
    for i in range(-26, 27): s.box(i * 1.5, -1.7, -.001, .025, 3.4, .004, '#cdb18d', 0)
    s.box(0, -1.7, -.001, 80, .025, .004, '#cdb18d', 0)
    for i in range(-14, 15): s.box(i * 2.6, -8.4, -.14, 1.3, .15, .006, 'cream', 0)
    W = ['#f4b183', '#e9d5a1', '#d9877a', '#a8c9b4', '#edc27a', '#c69bb0']; x = -27; k = o.get('first', 0)
    while x < 27: w = s.R.uniform(4.6, 6.2); s.facade(x + w / 2, 0, w, s.R.choice([1, 2, 2]), W[k % 6], k); x += w; k += 1
    for i in range(-5, 6):
        if i != o.get('gap', 99): s.tree(i * 5.2 + 2.2, -2.95, 3.3); s.box(i * 5.2 + 2.2, -2.95, 0, .8, .8, .03, 'walnut', .01)
        s.lamp(i * 5.2 - .5, -3.1)
    for x, c in ((-9, 'teal'), (7.5, 'mustard'), (15, 'coral')): s.car(x, -4.6, c, pi / 2)
def alley(K, o):
    """One big plain sunlit wall for shadows (y=0, x -6.5..6.5), pavement in front (y -4..0). Sun should come from behind the camera, low: {az:136, el:10}."""
    s = K; s.box(0, -3, -.3, 60, 6, .3, 'sand', 0); s.box(0, .3, 0, 13, .6, 5.4, '#ee9f6a', .02); s.box(0, .24, 5.4, 13.2, .7, .16, 'cream', .03); s.box(0, -.02, 0, 13, .08, .42, 'brick', .015)
    for i in range(-20, 21): s.box(i * 1.5, -3, -.001, .025, 6, .004, '#cdb18d', 0)
    for y in (-1.5, -3, -4.5): s.box(0, y, -.001, 60, .025, .004, '#cdb18d', 0)
    for x, z in ((-4.6, 1.2), (-4.3, 1.42), (4.4, 1.9), (4.75, 1.68), (.4, 2.95), (-1.0, .6), (2.2, .7), (-3.2, 1.8), (5.3, .8)):   # bare bricks
        for i, (a, b) in enumerate(((0, 0), (.36, 0), (.18, .17))): s.box(x + a, -.005, z + b, .33, .03, .14, ['brick', '#c9694c', '#a94b37'][i], .015)
    for x in (-2.55, 2.6): s.window(x, 0, 2.6, 1.0, 1.35, box='brick'); [s.box(x + a, -.05, 2.55, .32, .06, 1.45, 'teal', .02) for a in (-.78, .78)]
    frame(s, 2.2, 0, 1.25, .62, .86, 'cream', 'mustard'); s.poly([(2.02, 1.5), (2.38, 1.5), (2.2, 1.92)], 'teal', .02, at=-.085); s.box(2.2, -.09, 1.36, .36, .012, .05, 'plum', 0); s.facade(-9.6, 0, 6.0, 2, '#a8c9b4', 1); s.facade(9.6, 0, 6.0, 2, '#d9877a', 2); s.lamp(3.3, -.42, 2.9); s.cone(-5.55, -.55, .32, .36, .44, .64, 'brick'); s.bush(-5.55, -.55, .7)
    for i in range(7): s.ball(-5.55 + .3 * math.cos(i * 2.4), -.6 + .3 * math.sin(i * 2.4), .98 + .07 * (i % 3), .08, ['coral', 'mustard', 'cream'][i % 3])
def avenue(K, o):
    """Looking down a street: road and pavements run along y. Right pavement x 2.4..5.6 at z=0 (walk here), houses on both sides."""
    s = K; s.box(-1.2, 20, -.4, 7.2, 110, .26, s.mat('slate', .9), 0); W = ['#f4b183', '#a8c9b4', '#d9877a', '#e9d5a1', '#c69bb0', '#edc27a']
    for sx in (1, -1): s.box(-1.2 + sx * 5.2, 20, -.3, 3.2, 110, .3, 'sand', 0); s.box(-1.2 + sx * 3.66, 20, -.3, .16, 110, .31, 'cream', .02)
    for i in range(-16, 40): s.box(4.0, i * 1.6, -.001, 3.2, .025, .004, '#cdb18d', 0)
    for i in range(-9, 24): s.box(-1.2, i * 3, -.14, .15, 1.5, .006, 'cream', 0)
    for sd in (1, -1):
        y, k = -20, 0 if sd > 0 else 2
        while y < 58: w = s.R.uniform(4.6, 6.2); s.facade(-1.2 + sd * 6.8, y + w / 2, w, s.R.choice([1, 2, 2]), W[k % 6], k, sd); y += w; k += 1
    for i, y in enumerate(range(-18, 56, 7)):
        for x in (2.9, -5.3):
            if x < 0 or not (o.get('clear', [0, 0])[0] < y < o.get('clear', [0, 0])[1]): s.tree(x, y, 3.3); s.box(x, y, 0, .7, .7, .03, 'walnut', .01)
            if x < 0 or not (o.get('clear', [0, 0])[0] < y + 3.5 < o.get('clear', [0, 0])[1]): s.lamp(x, y + 3.5)
    for x, y, c in ((1.2, 7, 'coral'), (1.2, 16, 'mustard'), (-3.7, 4, 'teal'), (-3.7, 13, 'rose'), (1.2, 27, 'mint')): s.car(x, y, c)
def room(s, w, d, h, wall, floor, planks=True, stripe=None, win=None, skirt='cream'):
    """Room: back wall y=d, left wall x=-w/2, right wall x=w/2, open to the camera (-y). win=(x, z, w, h) in the back wall, or ('L'|'R', y, z, w, h)."""
    t = .15; hole = None; wm = s.m(wall)
    def wallpart(ax, a0, a1, z0, z1):
        if a1 - a0 < .01 or z1 - z0 < .01: return
        if ax == 'B': s.box((a0 + a1) / 2, d + t / 2, z0, a1 - a0, t, z1 - z0, wm, 0)
        else: s.box((-w / 2 - t / 2) if ax == 'L' else (w / 2 + t / 2), (a0 + a1) / 2, z0, t, a1 - a0, z1 - z0, wm, 0)
    W = None if not win else (win if isinstance(win[0], str) else ('B', *win))
    for ax, a0, a1 in (('B', -w / 2, w / 2), ('L', -3, d), ('R', -3, d)):
        if W and W[0] == ax:
            c, z, ww, hh = W[1:]; wallpart(ax, a0, c - ww / 2, 0, h); wallpart(ax, c + ww / 2, a1, 0, h); wallpart(ax, c - ww / 2, c + ww / 2, 0, z); wallpart(ax, c - ww / 2, c + ww / 2, z + hh, h)
            F = 'cream'; X = (lambda q: (q, d)) if ax == 'B' else (lambda q: ((-w / 2) if ax == 'L' else w / 2, q))
            bx = lambda q, zz, a, b: s.box(*X(q), zz, *((a, .22) if ax == 'B' else (.22, a)), b, F, .01)
            bx(c - ww / 2, z, .09, hh); bx(c + ww / 2, z, .09, hh); bx(c, z, .06, hh); bx(c, z - .05, ww + .3, .09); bx(c, z + hh, ww + .1, .09); bx(c, z + hh * .55, ww, .05)
        else: wallpart(ax, a0, a1, 0, h)
    if stripe:
        n = int(w / .34)
        for i in range(0, n, 2):
            x = -w / 2 + (i + .5) * w / n
            if not (W and W[0] == 'B' and abs(x - W[1]) < W[3] / 2 + .1): s.box(x, d - .004, 0, w / n, .008, h, stripe, 0)
    s.box(0, (d - 3) / 2, -.1, w, d + 3, .1, floor, 0)
    if planks:
        for i in range(int(w / .28)): s.box(-w / 2 + i * .28, (d - 3) / 2, 0, .012, d + 3, .002, 'walnut', 0)
    s.box(0, d - .02, 0, w, .05, .16, skirt, .01); s.box(-w / 2 + .02, (d - 3) / 2, 0, .05, d + 3, .16, skirt, .01); s.box(w / 2 - .02, (d - 3) / 2, 0, .05, d + 3, .16, skirt, .01)
    if o_ceiling(s): s.box(0, (d - 3) / 2, h, w + .4, d + 3, .1, 'cream', 0)
def o_ceiling(s): return getattr(s, 'ceiling', False)
def frame(s, x, d, z, w, h, c, inner='mint'): s.box(x, d - .03, z, w, .06, h, c, .02); s.box(x, d - .065, z + .07, w - .14, .02, h - .14, inner, 0)
def bedroom(K, o):
    """Bed against the back wall on the right, big empty wall on the left for shadows. Sun comes in from a window on the left. Room x -3..3, back wall y=3."""
    s = K; s.ceiling = True; room(s, 6, 3, 2.9, '#f0ac82', '#b9763f', win=('L', .6, .75, 1.7, 1.75))
    s.box(1.5, 1.72, .14, 1.75, 2.4, .3, 'wood', .04); s.box(1.5, 2.9, 0, 1.95, .14, 1.35, 'wood', .06); s.box(1.5, 1.66, .4, 1.64, 2.26, .24, 'cream', .1, soft=True); s.box(1.5, 1.24, .5, 1.78, 1.5, .24, 'teal', .11, soft=True); s.box(1.5, 2.05, .56, 1.8, .34, .22, 'mint', .1, soft=True); s.box(1.5, 2.55, .6, .95, .42, .24, 'cream', .11, (.25, 0, 0), True)
    for a in (-.8, .8): s.cone(1.5 + a, .58, .1, .05, .04, .2, 'walnut')
    s.box(2.75, 2.6, 0, .46, .5, .62, 'brick', .03); s.box(2.75, 2.34, .32, .4, .03, .22, 'coral', .01); s.cone(2.75, 2.6, .72, .09, .05, .2, 'mustard'); s.cone(2.75, 2.6, .95, .2, .11, .26, s.mat('#ffe3a6', .6, .5)); frame(s, 1.5, 3, 1.72, .9, .62, 'mustard'); s.ball(1.3, 2.93, 1.98, (.12, .01, .12), 'coral')
    s.cone(-.35, .9, .008, .95, .95, .016, 'rose'); s.cone(-.35, .9, .014, .72, .72, .02, 'cream'); s.cone(-.35, .9, .02, .5, .5, .024, 'coral')
    s.box(-2.6, 2.72, 0, .5, .5, .06, 'walnut', .01); s.cone(-2.62, 2.66, .22, .17, .22, .42, 'brick')
    for i in range(9): a = i * 2.4; s.ball(-2.62 + .2 * math.cos(a), 2.66 + .16 * math.sin(a), .72 + .09 * (i % 4), (.1, .05, .26), ['olive', 'sage'][i % 2], (.5 * math.cos(a), .5 * math.sin(a), a))
def kitchen(K, o):
    s = K; s.ceiling = True; room(s, 6.4, 3, 2.9, '#e9cf96', 'cream', False, '#e2c17f', win=(-.3, 1.15, 1.5, 1.2)); C = 'teal'
    for i in range(-10, 10):
        for j in range(-6, 6):
            if (i + j) % 2: s.box(i * .5 + .25, j * .5 + .25, 0, .5, .5, .004, 'coral', 0)
    s.box(-.3, 2.65, 0, 4.0, .68, .88, C, .02); s.box(-.3, 2.62, .88, 4.1, .78, .06, 'cream', .015)
    for i in range(5): s.box(-1.9 + i * .8, 2.29, .12, .7, .03, .66, 'mint', .02); s.ball(-1.62 + i * .8, 2.25, .66, .03, s.mat('mustard', .3, metal=1))
    s.box(2.45, 2.55, 0, .95, .85, 1.95, 'coral', .12, soft=True); s.box(2.45, 2.11, 1.16, .96, .02, .02, 'ink', 0); s.box(2.1, 2.08, 1.26, .05, .06, .4, 'cream', .02); s.box(2.1, 2.08, .72, .05, .06, .36, 'cream', .02)
    s.box(-1.95, 2.8, 1.75, 1.0, .3, .05, 'wood', .01); [s.cone(-2.3 + i * .24, 2.8, 1.89, .08, .08, .2, c) for i, c in enumerate(('mustard', 'coral', 'olive', 'plum'))]; s.box(1.25, 2.8, 1.75, 1.0, .3, .05, 'wood', .01); [s.cone(.95 + i * .28, 2.8, 1.87, .07, .1, .17, c) for i, c in enumerate(('cream', 'rose', 'mint'))]
    s.cone(.1, .9, .74, .85, .85, .06, 'wood'); s.cone(.1, .9, .37, .07, .07, .74, 'walnut'); s.cone(.1, .9, .04, .4, .3, .06, 'walnut')
def park(K, o):
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#b4c787', 0); s.poly([(-20, 1.2), (20, .4), (20, -1.6), (-20, -.9)], 'sand', plane='xy', at=.004)
    for i in range(26): x, y = s.R.uniform(-22, 22), s.R.uniform(4, 26); s.tree(x, y, s.R.uniform(2.8, 4.4), (('sage', '#86a873', '#b7cc9b') if i % 4 else ('rose', '#f2b1ae', '#e07f8b')))
    for x in (-3.2, 3.6): s.lamp(x, 1.9); s.bush(x + 1.4, 2.6, 1.6)
    s.box(.2, 1.9, .42, 1.8, .44, .06, 'wood', .02); s.box(.2, 2.12, .6, 1.8, .06, .38, 'wood', .02); [s.box(.2 + a, 1.9, 0, .07, .4, .42, 'plum', .01) for a in (-.7, .7)]
    for i in range(60): s.ball(s.R.uniform(-8, 8), s.R.uniform(1.6, 9), .06, .06, ['coral', 'mustard', 'cream', 'rose'][i % 4])
SETS = dict(street=street, alley=alley, avenue=avenue, bedroom=bedroom, kitchen=kitchen, park=park); INDOOR = {'bedroom', 'kitchen'}
