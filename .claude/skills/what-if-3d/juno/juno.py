"""Juno: the main character from the owner's master sheet (reference.png) as a real 3D model, made only from numbers.
Units: 1.0 = about 1000 pixels of the enlarged sheet. Juno looks along -Y, Z is up, feet on z = 0.
build(pose, face, leg) makes him. A pose is only a list of joint positions, so sleeves and legs always bend without breaking."""
import bpy, numpy as np, math
from mathutils import Vector, Matrix, Euler
from mathutils.geometry import delaunay_2d_cdt
S = bpy.context.scene
YEL, BLU, NAV, INK, PALE, TIP = '#f3b10e', '#2040b6', '#25284f', '#17183a', '#ece7e1', '#c9c9cf'
V = lambda *a: np.array(a, float)
def lin(h): return tuple((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)
def link(o): S.collection.objects.link(o); return o

# ---------- materials (all made in code) ----------
_M = {}
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED')
    def N(kind, **kw):
        n = t.nodes.new('ShaderNode' + kind)
        for k, v in kw.items():
            if k in n.inputs: n.inputs[k].default_value = v
            else: setattr(n, k, v)
        return n
    return m, t, b, N
def cloth(name, col, scale=1, kind='fleece', bump=.5, sheen=.35, rough=.92):
    """fleece = short soft fuzz, twill = diagonal weave, plain = smooth. Texture sticks to the 'rest' positions, so it never swims."""
    if name in _M: return _M[name]
    m, t, b, N = nodes(name); L = t.links.new; at = N('Attribute', attribute_name='rest'); v = at.outputs['Vector']
    big = N('TexNoise', Scale=9 * scale, Detail=3); L(v, big.inputs['Vector']); fine = N('TexNoise', Scale=(115 if kind == 'fleece' else 260) * scale, Detail=4, Roughness=.65); L(v, fine.inputs['Vector'])
    mix = N('Mix', data_type='RGBA', blend_type='MULTIPLY'); mix.inputs[0].default_value = 1; c = lin(col); mix.inputs[6].default_value = c
    ramp = N('ValToRGB'); ramp.color_ramp.elements[0].position = .3; ramp.color_ramp.elements[0].color = (.62,) * 3 + (1,); ramp.color_ramp.elements[1].position = .72; ramp.color_ramp.elements[1].color = (1.2,) * 3 + (1,)
    add = N('Math', operation='MULTIPLY_ADD'); L(big.outputs[0], add.inputs[0]); add.inputs[1].default_value = .45; mul = N('Math', operation='MULTIPLY'); mul.inputs[1].default_value = .55; h = fine.outputs[0]
    if kind == 'twill':
        w = N('TexWave', Scale=95 * scale, Distortion=.8, Detail=2, bands_direction='DIAGONAL'); w.inputs['Detail Scale'].default_value = 3; L(v, w.inputs['Vector']); a2 = N('Math', operation='MULTIPLY_ADD'); L(w.outputs[1], a2.inputs[0]); a2.inputs[1].default_value = .6; m3 = N('Math', operation='MULTIPLY'); L(h, m3.inputs[0]); m3.inputs[1].default_value = .4; L(m3.outputs[0], a2.inputs[2]); h = a2.outputs[0]
    L(h, mul.inputs[0]); L(mul.outputs[0], add.inputs[2]); L(add.outputs[0], ramp.inputs[0]); L(ramp.outputs[0], mix.inputs[7]); L(mix.outputs[2], b.inputs['Base Color'])
    bp = N('Bump', Strength=bump, Distance=.011 if kind == 'fleece' else .0022); L(h, bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough; b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Sheen Roughness'].default_value = .45; b.inputs['Sheen Tint'].default_value = tuple(min(1, x * 1.4 + .12) for x in c[:3]) + (1,); b.inputs['Specular IOR Level'].default_value = .2
    _M[name] = m; return m
def solid(name, col, rough=.4, metal=0, coat=0, sss=0, spec=.5):
    if name in _M: return _M[name]
    m, t, b, N = nodes(name); b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Specular IOR Level'].default_value = spec
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Scale'].default_value = .02; b.inputs['Subsurface Radius'].default_value = (1, .75, .6)
    _M[name] = m; return m
def skin(col=PALE):
    if 'skin' + col in _M: return _M['skin' + col]
    m = solid('skin' + col, col, .52, sss=.12, spec=.35); t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 90; n.inputs['Detail'].default_value = 5; g = t.nodes.new('ShaderNodeBump'); g.inputs['Strength'].default_value = .06; g.inputs['Distance'].default_value = .002
    c = t.nodes.new('ShaderNodeTexCoord'); t.links.new(c.outputs['Object'], n.inputs['Vector']); t.links.new(n.outputs[0], g.inputs['Height']); t.links.new(g.outputs[0], b.inputs['Normal']); return m
def shoe_mat(cols=('#ece6da', NAV, YEL)):
    """leather with two painted panels: the edge of a panel is where a smooth number stored on the surface crosses zero, so it is sharp at any size"""
    if cols in _M: return _M[cols]
    m, t, b, N = nodes('shoe'); L = t.links.new; prev = None; hs = []
    base = N('RGB'); base.outputs[0].default_value = lin(cols[0]); prev = base.outputs[0]
    for a, col in (('navy', cols[1]), ('yellow', cols[2])):
        at = N('Attribute', attribute_name=a); r = N('MapRange'); r.inputs['From Min'].default_value = -.0006; r.inputs['From Max'].default_value = .0006; L(at.outputs['Fac'], r.inputs['Value']); x = N('Mix', data_type='RGBA'); L(r.outputs[0], x.inputs[0]); L(prev, x.inputs[6]); x.inputs[7].default_value = lin(col); prev = x.outputs[2]
        r2 = N('MapRange'); r2.inputs['From Min'].default_value = -.0025; r2.inputs['From Max'].default_value = .0005; L(at.outputs['Fac'], r2.inputs['Value']); hs.append(r2.outputs[0])
    L(prev, b.inputs['Base Color']); s = N('Math', operation='ADD'); L(hs[0], s.inputs[0]); L(hs[1], s.inputs[1]); bp = N('Bump', Strength=.7, Distance=.003); L(s.outputs[0], bp.inputs['Height']); n = N('TexNoise', Scale=420, Detail=2); at = N('Attribute', attribute_name='rest'); L(at.outputs['Vector'], n.inputs['Vector']); b2 = N('Bump', Strength=.12, Distance=.0015); L(n.outputs[0], b2.inputs['Height']); L(bp.outputs[0], b2.inputs['Normal']); L(b2.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = .48; b.inputs['Coat Weight'].default_value = .1; _M[cols] = m; return m

# ---------- shapes ----------
def obj(name, v, f, mat, rest=None, parent=None, smooth=True, attrs=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v], [], [tuple(int(i) for i in q) for q in f]); me.materials.append(mat); me.update()
    a = me.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.asarray(v if rest is None else rest, 'f4').ravel())
    for k, x in (attrs or {}).items(): q = me.attributes.new(k, 'FLOAT', 'POINT'); q.data.foreach_set('value', np.asarray(x, 'f4'))
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
    o = link(bpy.data.objects.new(name, me)); o.parent = parent; return o
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def seg(p, a, b): d = b - a; t = np.clip(((p - a) @ d) / (d @ d), 0, 1); return t, np.linalg.norm(p - a - t[..., None] * d, axis=-1)
def bone(p, a, b, ra, rb): t, d = seg(p, a, b); t = t * t * (3 - 2 * t); return d - (ra + (rb - ra) * t)
def ell(p, c, r): q = (p - c) / r; n = np.linalg.norm(q, axis=-1); return (n - 1) * np.min(r) * np.clip(n, .4, 1.3) ** 0
def mesh_of(fn, lo, hi, h=.004):
    """turns a distance formula into a smooth mesh"""
    lo, hi = np.asarray(lo, float), np.asarray(hi, float); n = np.ceil((hi - lo) / h).astype(int) + 1; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]; p = np.stack(np.meshgrid(*ax, indexing='ij'), -1); d = np.clip(fn(p) / h, -3, 3).astype('f4')
    s = d < 0; pos = np.zeros(tuple(n - 1) + (3,), 'f4'); cnt = np.zeros(tuple(n - 1), 'f4'); c8 = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]; sl = lambda c: tuple(slice(c[x], n[x] - 1 + c[x]) for x in range(3))
    for a in c8:   # one point in every cell the surface goes through ("surface nets")
        for x in range(3):
            if a[x]: continue
            b = tuple(a[y] + (y == x) for y in range(3)); da, db = d[sl(a)], d[sl(b)]; m = s[sl(a)] != s[sl(b)]; u = np.where(m, da / np.where(m, da - db, 1), 0)
            for y in range(3): pos[..., y] += m * (a[y] + (u if y == x else 0))
            cnt += m
    on = cnt > 0; idx = np.full(on.shape, -1); idx[on] = np.arange(on.sum()); v = (pos[on] / cnt[on][:, None] + np.argwhere(on)) * h + lo; Q = []
    for x in range(3):
        y, z = (x + 1) % 3, (x + 2) % 3; A = [slice(1, -1)] * 3; A[x] = slice(0, -1); B = list(A); B[x] = slice(1, None); m = s[tuple(A)] != s[tuple(B)]; e = np.argwhere(m); e[:, y] += 1; e[:, z] += 1; inn = s[tuple(A)][m]
        def at(dy, dz): q = e.copy(); q[:, y] -= dy; q[:, z] -= dz; return idx[q[:, 0], q[:, 1], q[:, 2]]
        q = np.stack([at(1, 1), at(0, 1), at(0, 0), at(1, 0)], 1); q[~inn] = q[~inn][:, ::-1]; Q.append(q)
    return v, np.concatenate(Q)
def relax(v, f, n=2):   # takes the small steps of the grid away
    e = np.concatenate([f[:, [i, (i + 1) % 4]] for i in range(4)]); e = np.concatenate([e, e[:, ::-1]])
    for k in range(n * 2): s = np.zeros_like(v); c = np.bincount(e[:, 0], minlength=len(v)); [np.add.at(s[:, i], e[:, 0], v[e[:, 1], i]) for i in range(3)]; v = v + (.55 if k % 2 == 0 else -.56) * (s / np.maximum(c, 1)[:, None] - v)
    return v
def grid(P, nu, nv, close=False):   # P[nu, nv, 3] -> faces
    i = np.arange(nu if close else nu - 1); a, b = np.meshgrid(i, np.arange(nv - 1), indexing='ij'); a2 = (a + 1) % nu; return np.stack([a * nv + b, a2 * nv + b, a2 * nv + b + 1, a * nv + b + 1], -1).reshape(-1, 4)
def tube(name, pts, r, mat, parent=None, n=14, close=False):
    pts = np.asarray(pts, float); T = np.gradient(pts, axis=0) if not close else np.roll(pts, -1, 0) - np.roll(pts, 1, 0); T /= np.linalg.norm(T, axis=1)[:, None]; u = np.cross(T[0], V(.3, .2, 1)); u /= np.linalg.norm(u); P = []; r = np.broadcast_to(r, len(pts)); s = 0; R = []
    for i in range(len(pts)):
        u = u - T[i] * (u @ T[i]); u /= np.linalg.norm(u); w = np.cross(T[i], u); a = np.linspace(0, 2 * np.pi, n, endpoint=False); P.append(pts[i] + r[i] * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * w)); s += np.linalg.norm(pts[i] - pts[i - 1]) if i else 0; R.append(np.stack([np.cos(a) * r[i], np.sin(a) * r[i], np.full(n, s)], 1))
    P = np.array(P); f = grid(P, len(pts), n); f = np.concatenate([np.stack([a * n + b, a2 * n + b, a2 * n + (b + 1) % n, a * n + (b + 1) % n], -1).reshape(-1, 4) for a, b in [np.meshgrid(np.arange(len(pts) if close else len(pts) - 1), np.arange(n), indexing='ij')] for a2 in [(a + 1) % len(pts)]]).tolist()
    if not close: f += [list(range(n))[::-1], [(len(pts) - 1) * n + i for i in range(n)]]
    me = obj(name, P.reshape(-1, 3), f, mat, np.array(R).reshape(-1, 3), parent); return me
def ball(name, c, r, mat, parent=None, rot=(0, 0, 0), seg_=32):
    u, w = np.meshgrid(np.linspace(0, 2 * np.pi, seg_, endpoint=False), np.linspace(0, np.pi, seg_ // 2 + 1), indexing='ij'); P = np.stack([np.sin(w) * np.cos(u), np.sin(w) * np.sin(u), -np.cos(w)], -1) * (np.ones(3) * r); o = obj(name, P.reshape(-1, 3), grid(P, seg_, seg_ // 2 + 1, True), mat, parent=parent); o.location = c; o.rotation_euler = rot; return o
def stitches(name, lines, mat, parent=None, L=.011, gap=.0062, r=.0014):
    """real thread: small capsules along the lines"""
    P, F, k = [], [], 0
    for pts in lines:
        pts = np.asarray(pts, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; at = lambda s: np.array([np.interp(s, d, pts[:, i]) for i in range(3)])
        for i in range(int(d[-1] / (L + gap))):
            s = i * (L + gap) + gap / 2; a, b = at(s), at(s + L); t = (b - a) / max(1e-9, np.linalg.norm(b - a)); u = np.cross(t, V(.31, .77, .55)); u /= np.linalg.norm(u); w = np.cross(t, u)
            for q, rr in ((a, .35), (a + t * r, 1), (b - t * r, 1), (b, .35)): P += [q + r * rr * (math.cos(x) * u + math.sin(x) * w) for x in np.linspace(0, 2 * np.pi, 6, endpoint=False)]
            F += [[k + j * 6 + x, k + j * 6 + (x + 1) % 6, k + j * 6 + 6 + (x + 1) % 6, k + j * 6 + 6 + x] for j in range(3) for x in range(6)] + [[k + x for x in range(6)][::-1], [k + 18 + x for x in range(6)]]; k += 24
    return obj(name, P, F, mat, parent=parent)
def rib(name, c0, c1, ra, rb, mat, parent=None, n=44, bulge=.006, depth=.0022):
    """knitted cuff between two points; ra, rb = (half width, half depth) at both ends"""
    c0, c1 = np.asarray(c0, float), np.asarray(c1, float); ax = c1 - c0; H = np.linalg.norm(ax); ax /= H; u = V(1, 0, 0) - ax * ax[0]
    if np.linalg.norm(u) < .3: u = V(0, 1, 0) - ax * ax[1]
    u /= np.linalg.norm(u); w = np.cross(ax, u); A = np.linspace(0, 2 * np.pi, n * 8, endpoint=False); T = np.linspace(0, 1, 15); P = np.empty((len(A), len(T), 3)); R = P.copy()
    for j, t in enumerate(T):
        e = 1 - (2 * abs(t - .5)) ** 6; k = bulge * e - .010 * (1 - e) + depth * e * np.sin(A * n); a = ra[0] + (rb[0] - ra[0]) * t + k; b = ra[1] + (rb[1] - ra[1]) * t + k; P[:, j] = c0 + ax * H * t + (np.cos(A) * a)[:, None] * u + (np.sin(A) * b)[:, None] * w; R[:, j] = np.stack([A * .1, np.full(len(A), t * H), A * 0], 1)
    return obj(name, P.reshape(-1, 3), grid(P, len(A), len(T), True), mat, R.reshape(-1, 3), parent)

# ---------- head ----------
HZ, HR = .835, .186   # centre and radius of the head on the sheet
def onhead(x, z, off=0): x, z = np.asarray(x, float), np.asarray(z, float); r = HR + off; return np.stack([x, -np.sqrt(np.maximum(1e-6, r * r - x * x - z * z)), z], -1)   # z counts from the head centre
def inside(p, poly):
    x, y = p[:, 0], p[:, 1]; r = np.zeros(len(p), bool); q = np.roll(poly, -1, 0)
    for (a, b), (c, d) in zip(poly, q): m = (b > y) != (d > y); r ^= m & (x < (c - a) * (y - b) / ((d - b) if d != b else 1e-12) + a)
    return r
def patch(name, poly, off, mat, parent, thick=.0012, step=.0045):
    """a flat drawn shape laid on the round face, with a little real thickness"""
    poly = np.asarray(poly, float); poly = poly[np.linalg.norm(poly - np.roll(poly, 1, 0), axis=1) > 1e-5]; lo, hi = poly.min(0), poly.max(0); g = np.stack(np.meshgrid(np.arange(lo[0], hi[0], step), np.arange(lo[1], hi[1], step)), -1).reshape(-1, 2); d = np.min(np.linalg.norm(g[:, None] - poly[None], axis=-1), 1); g = g[inside(g, poly) & (d > step * .5)]
    n = len(poly); r = delaunay_2d_cdt([Vector(p) for p in np.concatenate([poly, g])], [(i, (i + 1) % n) for i in range(n)], [], 1, 1e-6); xy = np.array([tuple(p) for p in r[0]]); o = obj(name, onhead(xy[:, 0], xy[:, 1], off), r[2], mat, parent=parent)
    me = o.data; me.update(); nn = sum(p.normal.y for p in me.polygons)
    if nn > 0: me.flip_normals()
    m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = thick * 2; m.offset = 0; return o
def clip(poly, conv):   # part of poly inside the convex shape conv
    c = np.mean(conv, 0); out = [tuple(p) for p in poly]
    for a, b in zip(conv, np.roll(conv, -1, 0)):
        n = V(b[1] - a[1], a[0] - b[0]); s = 1 if n @ (c - a) > 0 else -1; q, out = out, []
        for i in range(len(q)):
            p0, p1 = np.array(q[i - 1]), np.array(q[i]); d0, d1 = s * (n @ (p0 - a)), s * (n @ (p1 - a))
            if (d0 > 0) != (d1 > 0): out.append(tuple(p0 + (p1 - p0) * d0 / (d0 - d1)))
            if d1 > 0: out.append(tuple(p1))
        if not out: return []
    return np.array(out)
circ = lambda c, r, n=72: np.stack([c[0] + (r if np.isscalar(r) else r[0]) * np.cos(np.linspace(0, 2 * np.pi, n, endpoint=False)), c[1] + (r if np.isscalar(r) else r[1]) * np.sin(np.linspace(0, 2 * np.pi, n, endpoint=False))], 1)
def curve(pts, n=40):   # smooth line through points
    p = np.asarray(pts, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.linspace(0, d[-1], n)
    m = np.empty_like(p); m[1:-1] = (p[2:] - p[:-2]) / (d[2:] - d[:-2])[:, None] if len(p) > 2 else 0; m[0] = 2 * (p[1] - p[0]) / (d[1] - d[0]) - m[1] if len(p) > 2 else (p[1] - p[0]) / d[1]; m[-1] = 2 * (p[-1] - p[-2]) / (d[-1] - d[-2]) - m[-2] if len(p) > 2 else (p[1] - p[0]) / d[1]
    i = np.clip(np.searchsorted(d, t, 'right') - 1, 0, len(p) - 2); h = (d[i + 1] - d[i])[:, None]; s = ((t - d[i])[:, None]) / h; return (2 * s ** 3 - 3 * s ** 2 + 1) * p[i] + (s ** 3 - 2 * s ** 2 + s) * h * m[i] + (-2 * s ** 3 + 3 * s ** 2) * p[i + 1] + (s ** 3 - s ** 2) * h * m[i + 1]
def stroke(pts, w0, wm, w1, n=40, peak=.5):   # line with changing width and round ends
    c = curve(pts, n); t = np.linspace(0, 1, n); w = np.interp(t, [0, peak, 1], [w0, wm, w1]); w = np.convolve(np.pad(w, 4, 'edge'), np.ones(9) / 9, 'valid'); T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.stack([-T[:, 1], T[:, 0]], 1)
    cap = lambda q, a, r: [q + r * V(math.cos(a + x), math.sin(a + x)) for x in np.linspace(math.pi / 2, -math.pi / 2, 9)[1:-1]]; a0, a1 = math.atan2(T[0, 1], T[0, 0]), math.atan2(T[-1, 1], T[-1, 0]); return np.array(list(c + N * w[:, None]) + cap(c[-1], a1, w[-1]) + list((c - N * w[:, None])[::-1]) + cap(c[0], a0 + math.pi, w[0]))
E0 = HZ - .803   # the eyes sit a little under the middle of the head
# lid = (height at the outer end, height at the inner end) measured from the eye centre, None = open. pup = size of the pupil, look = where it looks
FACES = {
 'calm':  dict(lid=(.026, .012), pup=.036, look=(.012, -.012), brows=[None, [(.026, .052), (.075, .083), (.14, .068)]], mouth=[(-.018, -.128), (.0, -.131), (.022, -.126)]),
 'smug':  dict(lid=(.026, .004), pup=.036, look=(.013, -.014), brows=[None, [(.028, .050), (.085, .086), (.14, .066)]], mouth=[(-.008, -.137), (.036, -.134), (.066, -.119), (.078, -.110)], tick=1),
 'happy': dict(pup=.034, look=(.012, .0), brows=[[(-.118, .064), (-.080, .080), (-.038, .070)], [(.040, .070), (.082, .080), (.120, .064)]], open=[(-.050, -.092), (0, -.099), (.050, -.092), (.036, -.128), (0, -.142), (-.036, -.128)], teeth=1),
 'doubt': dict(lid=(.026, .010), pup=.036, look=(.012, -.014), brows=[None, [(.028, .050), (.080, .082), (.136, .066)]], mouth=[(.004, -.130), (.026, -.119), (.054, -.124)]),
 'worry': dict(pup=.034, look=(.012, -.002), brows=[[(-.130, .050), (-.082, .062), (-.036, .090)], [(.036, .090), (.082, .062), (.130, .050)]], mouth=[(-.036, -.134), (-.004, -.118), (.030, -.132)]),
 'shock': dict(pup=.032, look=(.008, .002), brows=[[(-.118, .070), (-.080, .088), (-.040, .080)], [(.040, .080), (.082, .088), (.120, .070)]], open=[(-.030, -.112), (0, -.082), (.030, -.112), (.034, -.142), (0, -.152), (-.034, -.142)], teeth=0),
 'angry': dict(lid=(.034, -.004), pup=.032, look=(.014, -.010), brows=[None, [(.030, .040), (.070, .070), (.116, .086)]], open=[(-.054, -.124), (-.020, -.104), (.022, -.102), (.056, -.126), (.020, -.132), (-.022, -.132)], teeth=1)}
def face(g, name='smug', blink=0, look=None, brow=None, lash=None):
    q = FACES[name]; ink, white, dark = solid('ink', INK, .5, spec=.3), solid('eyewhite', '#f6f3ee', .3, coat=.4), solid('pupil', '#0d0d26', .3, coat=.25, spec=.25); gl = solid('glint', '#ffffff', .1); lk = look or q['look']; bi = solid('brow' + brow, brow, .8) if brow else ink
    for s in (-1, 1):
        c = V(s * .081, -E0); R = .057; full = circ(c, R); eye = full; lid = q.get('lid')
        if blink: lid = tuple((1 - blink) * a + blink * -.050 for a in (lid or (.06, .06)))
        if lid: a, b = c + V(s * .085, lid[0] + .003), c + V(-s * .085, lid[1] - (lid[0] - lid[1]) * .25); eye = clip(full, np.array([a, b, b - V(0, .3), a - V(0, .3)]))
        if len(eye) < 3: continue
        m = np.mean(eye, 0); grow = lambda P, k: np.array([p + k * (p - c) / max(1e-6, np.linalg.norm(p - c)) for p in P]); ring = clip(circ(c, R + .0036), np.array([a, b, b - V(0, .3), a - V(0, .3)])) if lid else circ(c, R + .0036)
        patch('eyering', ring, .0004, ink, g); patch('eye', eye, .0022, white, g); pc = c + (V(-s * lk[0], lk[1]) if look is None else V(lk[0], lk[1])); pu = clip(circ(pc, q['pup']), eye)
        if len(pu) > 3: patch('pupil', pu, .0036, dark, g)
        h = clip(circ(pc + V(-.010, .012), .0088, 32), eye)
        if len(h) > 3: patch('glint', h, .0050, gl, g, .0004)
        if lid: k = (lid[0] + lid[1]) / 2; w = math.sqrt(max(0, R * R - k * k)); f = lambda x: lid[1] + (lid[0] - lid[1]) * (x / w * .5 + .5); patch('lid', stroke([c + V(s * (w + .009), f(w + .009) + .003), c + V(0, f(0) + .002), c + V(-s * (w + .008), f(-w - .008))], .0022, .0056, .0030), .0052, ink, g, .0022)
    if lash:
        for s in (-1, 1):
            for a in (.45, .75, 1.05): c = V(s * .081, -E0); d = V(s * math.cos(a), math.sin(a)); lidz = q.get('lid', (9, 9))[0] + .004; e = c + d * .058; e[1] = min(e[1], c[1] + lidz); patch('lash', stroke([e, e + V(d[0] * .010, .004), e + V(d[0] * .017, .013)], .0030, .0024, .0007, 14), .0056, ink, g, .0010)
    for b in q['brows']:
        if b: patch('brow', stroke([(x, z - .033) for x, z in b], .0018, .0062, .0014, peak=.45), .0030, bi, g, .0030)
    if 'mouth' in q:
        patch('mouth', stroke(q['mouth'], .0012, .0028, .0016), .0016, ink, g, .0012)
        if q.get('tick'): e = np.array(q['mouth'][-1]); patch('tick', stroke([e + V(-.004, .004), e, e + V(.004, -.004)], .001, .0022, .001, 14), .0018, ink, g)
    if 'open' in q:
        p = np.array(q['open']); P = curve(np.concatenate([p, p[:1], p[1:2]]), 110)[:-1]; d = np.linalg.norm(P - p[0], axis=1); P = P[:np.argmin(np.where(np.arange(len(P)) > 60, d, 9))]; m = P.mean(0); big = m + (P - m) * (1 + .0042 / np.linalg.norm(P - m, axis=1))[:, None]
        patch('mouthline', big, .0010, ink, g); patch('mouthin', P, .0024, solid('mouthin', '#3a1420', .5), g); lo = P[:, 1].min(); hull = P
        def cut(shape): return [p for p in [shape] if len(p)]
        W = P[:, 0].max() - P[:, 0].min(); tongue = circ((m[0], lo + .004), (W * .30, .020), 60); k = inside(tongue, P); T = np.array([t if i else P[np.argmin(np.linalg.norm(P - t, axis=1))] for t, i in zip(tongue, k)]); T = T[np.linalg.norm(T - np.roll(T, 1, 0), axis=1) > 1e-4]; patch('tongue', T, .0036, solid('tongue', '#e0606c', .4), g)
        if q.get('teeth'):
            top = P[P[:, 1] > P[:, 1].max() - .017]; top = top[np.argsort(top[:, 0])]; up = [V(x, P[inside_x(P, x), 1].max()) for x in np.linspace(P[:, 0].min() + .010, P[:, 0].max() - .010, 24)]; patch('teeth', np.array(up + [u - V(0, .0095 * math.sin(math.pi * (i + 1.5) / 27) ** .5) for i, u in list(enumerate(up))[::-1]]), .0034, solid('teeth', '#fbfaf6', .3, coat=.4), g)
def inside_x(P, x): return np.argsort(np.abs(P[:, 0] - x))[:6]
CAPC, CAPR = V(0, .012, .008), V(.203, .205, .222)   # counts from the head centre
def cap(g):
    twill, thread, navy = cloth('captwill', YEL, kind='twill', bump=.55, sheen=.2), cloth('thread', '#ffd95e', kind='plain', bump=.2), solid('capnavy', NAV, .45)
    W, B, H = .094, .072, .172   # opening: half width, bottom, top (above the head centre)
    ze = lambda th: .035 + .036 * np.cos(th)   # lower edge: higher at the face
    pt = lambda th, ph, o=0: CAPC + np.stack([(CAPR[0] + o) * np.cos(ph) * np.sin(th), -(CAPR[1] + o) * np.cos(ph) * np.cos(th), (CAPR[2] + o) * np.sin(ph)], -1)
    pz = lambda z: np.arcsin(np.clip((z - CAPC[2]) / CAPR[2], -1, 1))
    def edge(th):   # angle of the lower edge, with the arch over the forehead
        a = (th + np.pi) % (2 * np.pi) - np.pi; lo = pz(ze(a)); hi = lo.copy() if np.ndim(lo) else np.array(lo); r = np.abs(a) / .56; m = r < 1; return np.where(m, pz(B + (H - B) * np.maximum(0, 1 - np.minimum(r, 1) ** 2.6) ** .42), lo)
    th = np.unique(np.concatenate([np.linspace(-np.pi, np.pi, 361)[:-1], .56 * np.sign(np.linspace(-1, 1, 201)) * (1 - np.abs(np.linspace(-1, 1, 201)) ** 3), [-.5601, .5601]])); th = th[np.r_[True, np.diff(th) > 1e-5]]; n = len(th); e = edge(th); T = np.linspace(0, 1, 110); ph = e[:, None] + (np.pi / 2 - e[:, None]) * T[None]; TH = np.repeat(th[:, None], len(T), 1); P = pt(TH, ph)
    seams = [k * np.pi / 3 for k in range(6)]; g_ = sum(np.exp(-((np.abs((TH - s + np.pi) % (2 * np.pi) - np.pi) * np.cos(ph) * .2) / .0022) ** 2) for s in seams); nrm = (P - CAPC) / CAPR ** 2; nrm /= np.linalg.norm(nrm, axis=-1)[..., None]; P = P - nrm * (.0032 * np.minimum(1, g_))[..., None] + nrm * (.0012 * np.sin(TH * 5 + 1) * np.sin(ph * 6))[..., None]
    R = np.stack([TH * .2, ph * .2, TH * 0], -1); o = obj('cap', P.reshape(-1, 3), grid(P, n, len(T), True), twill, R.reshape(-1, 3), g); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .009; m.offset = -1
    if sum(p.normal.dot(p.center - Vector(CAPC)) for p in list(o.data.polygons)[::50]) < 0: o.data.flip_normals()
    tube('caprim', pt(th, e, -.004), .0052, twill, g, 10, True); L = []
    a = np.linspace(.60, 2 * np.pi - .60, 240); L.append(pt(a, pz(ze(a)) + .075, .0008)); a = np.linspace(-1, 1, 120); a = .665 * np.sign(a) * (1 - (1 - np.abs(a)) ** 1.0); rr = np.abs(a) / .665; top = pz(B + .012 + (H + .006 - B) * np.maximum(0, 1 - rr ** 2.6) ** .42); L.append(pt(a, np.maximum(top, pz(ze(a)) + .075), .0008))
    for k, s in enumerate(seams):
        for d in (-1, 1): f = np.linspace((pz(H) + .10 if k == 0 else pz(ze(s)) + .09), 1.45, 60); L.append(pt(s + d * .0085 / (.2 * np.cos(f)), f, .0008))
    stitches('capstitch', L, thread, g)
    for k in range(6): s = seams[k] + np.pi / 6; q = pt(s, 1.02, .0006); u = V(*(q - CAPC)) / CAPR ** 2; u /= np.linalg.norm(u); w = np.cross(u, V(0, 0, 1)); w /= np.linalg.norm(w); v = np.cross(u, w); a = np.linspace(0, 2 * np.pi, 28, endpoint=False); tube('eyelet', q + .0062 * (np.cos(a)[:, None] * w + np.sin(a)[:, None] * v), .0021, twill, g, 8, True); ball('hole', q - u * .0012, .0045, solid('hole', '#5a3c08', .9), g, seg_=12)
    ball('button', (0, CAPC[1], CAPC[2] + CAPR[2] + .002), V(.026, .026, .013), cloth('capbutton', NAV, kind='plain', bump=.2), g)
    a = np.linspace(-.555, .555, 60); zz = np.linspace(.0745, .1245, 16); A, Z = np.meshgrid(a, zz, indexing='ij'); k = 1 - np.abs((Z - .0995) / .025) ** 8; Q = pt(A, pz(Z), -.0085 + .0025 * k); o = obj('strap', Q.reshape(-1, 3), grid(Q, 60, 16), navy, parent=g); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .006; m.offset = 0
    for s in (-1, 1): tube('strapedge', pt(a, pz(np.full(60, .0995 + s * .0225)), -.0045), .0022, navy, g, 8)
    for i in range(6): ball('stud', pt(-.33 + .118 * i, pz(.0995), -.0035), V(.0078, .0055, .0078), navy, g, seg_=18)
    e2 = np.linspace(-np.pi / 2, np.pi / 2, 24); tube('strapend', pt(.24 + .10 * np.cos(e2), pz(.0995 + .021 * np.sin(e2)), -.0035), .0018, navy, g, 8)
    # the visor, pointing backwards
    U = np.linspace(-1, 1, 90); Vv = np.linspace(0, 1, 34); PP = np.empty((90, 34, 3)); RR = PP.copy()
    for i, u in enumerate(U):
        ps = np.pi + u * 1.22; q0 = pt(ps, pz(ze(ps)) + .02, -.006); ln = .128 * max(0, 1 - abs(u) ** 2.8) ** .5
        for j, v in enumerate(Vv): PP[i, j] = q0 + V(-u * .006 * v, ln * v, -ln * v * .66 - .16 * (ln * v) ** 2 / .15 + .012 * (abs(u) ** 2) * v); RR[i, j] = (u * .2, v * .15, 0)
    o = obj('visor', PP.reshape(-1, 3), grid(PP, 90, 34), twill, RR.reshape(-1, 3), g); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .011; m.offset = 0; tube('visoredge', PP[:, -1], .0062, twill, g, 10)
    stitches('visorstitch', [PP[6:-6, j] + V(0, .0035, .0062) for j in (27,)], thread, g)
def head(g, expr='smug', look=None, **kw):
    lk = look or {}; ball('headball', (0, 0, 0), HR, skin(lk.get('skin', PALE)), g, seg_=128); lk['hair'](g, lk) if lk.get('hair') else cap(g); face(g, expr, brow=lk.get('brow'), lash=lk.get('lash'), **kw)

# ---------- body ----------
def sm(z, zs, vs): i = np.clip(np.searchsorted(zs, z, 'right') - 1, 0, len(zs) - 2); zs, vs = np.asarray(zs), np.asarray(vs); m = np.gradient(vs, zs); h = zs[i + 1] - zs[i]; s = np.clip((z - zs[i]) / h, 0, 1); return (2 * s ** 3 - 3 * s ** 2 + 1) * vs[i] + (s ** 3 - 2 * s ** 2 + s) * h * m[i] + (3 * s ** 2 - 2 * s ** 3) * vs[i + 1] + (s ** 3 - s ** 2) * h * m[i + 1]
TZ, TA_, TB_ = [.340, .372, .42, .48, .55, .61, .655, .69], [.150, .165, .166, .160, .146, .122, .086, .060], [.122, .138, .141, .137, .122, .103, .082, .060]
LOOK = dict(skin=PALE, wx=1, wy=1, arm=1, top='hoodie', col=BLU, rib='#1c35ae', legs='#2b2c50', legrib='#20234a', shoes=('#ece6da', NAV, YEL), size=1, hair=None)
POCK = ((-.128, .008, .588), (-.186, -.006, .455), (-.126, -.094, .414))
POSES = {   # joints for (left of the picture, right of the picture): shoulder, elbow, wrist; heights without the longer legs
 'pockets': dict(arm=[((-.128, .008, .588), (-.186, -.006, .455), (-.126, -.094, .414))] * 2, hand=[None, None]),
 'onehand': dict(arm=[POCK, ((-.128, .008, .588), (-.190, .030, .470), (-.186, -.075, .385))], hand=[None, 'rest']),
 'hands':   dict(arm=[((-.128, .008, .588), (-.188, .030, .468), (-.192, -.020, .352))] * 2, hand=['rest', 'rest']),
 'talk':    dict(arm=[((-.128, .008, .588), (-.200, .010, .480), (-.215, -.120, .470))] * 2, hand=['open', 'open']),
 'wave':    dict(arm=[POCK, ((-.128, .008, .588), (-.262, -.010, .600), (-.275, -.055, .725))], hand=[None, 'open']),
 'walk':    dict(arm=[((-.128, .008, .588), (-.182, .085, .485), (-.178, .040, .365)), ((-.128, .008, .588), (-.182, -.050, .475), (-.150, -.160, .455))], hand=['rest', 'rest'], leg=[((.0, -.055), (.0, -.130, .0, -.25)), ((.0, -.020), (.0, .165, .045, .75))]),
 'lift':    dict(arm=[((-.128, .008, .596), (-.272, -.010, .690), (-.238, -.030, .860))] * 2, hand=['open', 'open'], leg=[((-.03, -.03), (-.05, -.02, 0, 0)), ((.03, -.03), (.05, -.02, 0, 0))]),
}
def build(pose='pockets', expr='smug', leg=.085, turn=0, loc=(0, 0, 0), headrot=(0, 0, 0), look=None, **kw):
    lk = dict(LOOK); lk.update(look or {}); wx, wy, ar, top, col = lk['wx'], lk['wy'], lk['arm'], lk['top'], lk['col']; hoodie = top == 'hoodie'; sk = skin(lk['skin']); TA, TB = [list(np.array(q) * k * (1 + (k - 1) * .0)) for q, k in ((TA_, wx), (TB_, wy))]; w3 = V(wx, 1, 1)
    root = link(bpy.data.objects.new('Juno', None)); root.rotation_euler = (0, 0, turn); root.location = loc; root.scale = (lk['size'],) * 3; q = POSES[pose] if isinstance(pose, str) else pose; U = leg; up = V(0, 0, U)
    blue, bluerib, navy, navyrib, thread = cloth('top' + top + col, col, kind='fleece' if hoodie else 'plain', scale=1 if hoodie else 1.2, bump=.8 if hoodie else .5, sheen=.45 if hoodie else .2), cloth('rib' + lk['rib'], lk['rib'], kind='plain', bump=.25), cloth('legs' + lk['legs'], lk['legs'], bump=.7, sheen=.3), cloth('legrib' + lk['legrib'], lk['legrib'], kind='plain', bump=.2), cloth('yarn' + lk.get('string', YEL), lk.get('string', YEL), kind='twill', scale=2, bump=.6)
    hg = link(bpy.data.objects.new('head', None)); hg.parent = root; hg.location = (0, 0, HZ + U); hg.rotation_euler = headrot; head(hg, expr, lk, **kw)
    sh = V(.128 * (wx - 1) * .95, 0, 0); arms = [tuple(V(*((np.array(j) - sh) * (1 if s < 0 else V(-1, 1, 1)))) + up for j in q['arm'][i]) for i, s in enumerate((-1, 1))]
    def torso(p): z = p[..., 2] - U; a, b = sm(z, TZ, TA), sm(z, TZ, TB); d = (np.sqrt((p[..., 0] / a) ** 2 + (p[..., 1] / b) ** 2) - 1) * np.minimum(a, b); return np.maximum(np.maximum(d, z - .675), .352 - z)
    def fold(p, c, r, n, w): d = np.linalg.norm(p - c, axis=-1); return w * np.exp(-(d / r) ** 2) * np.sin((p @ n) * 2 * np.pi)
    def sleeve(p, a): s, e, w = a; ax = (w - s) / np.linalg.norm(w - s); return smin(bone(p, s, e, .058 * ar, .062 * ar), bone(p, e, w - (w - e) * .16, .062 * ar, .050 * ar), .02) + fold(p, e, .055, ax * 34, .0022) + fold(p, w, .05, (w - e) / np.linalg.norm(w - e) * 42, .0020)
    PB = lambda x, z: np.where(x < 0, q['hand'][0] is None, q['hand'][1] is None) * .044 * np.exp(-((np.abs(x) - .084) / .036) ** 2 - ((z - .420) / .055) ** 2); pk = lambda x, z: np.maximum(np.maximum(z - .490, .372 - z), np.abs(x) - np.interp(z, [.372, .40, .490], [.120, .117, .075]))
    def sweater(p):
        t = torso(p) + .0016 * np.sin(p[..., 2] * 190 + 6 * np.abs(p[..., 0]) * 10) * np.exp(-((p[..., 2] - U - .39) / .03) ** 2); d = t
        for a in arms: d = smin(d, sleeve(p, a) if top not in ('tank', 'tee') else np.maximum(sleeve(p, a) - .009, (p - a[0]) @ ((a[1] - a[0]) / np.linalg.norm(a[1] - a[0])) - (.105 if top == 'tee' else -.012)), .007)
        if not hoodie: return np.maximum(d, -ell(p, V(0, -.012, .700 + U), V(.080 * max(1, wx * .85), .088, .055 if top != 'tank' else .085)))
        front = p[..., 1] < 0; m = np.clip(-pk(p[..., 0], p[..., 2] - U) / .0042, 0, 1); return np.where(front, np.minimum(d, t - m * m * (3 - 2 * m) * (.016 + PB(p[..., 0], p[..., 2] - U))), d)
    pts = np.array([j for a in arms for j in a]); lo = np.minimum(pts.min(0) - .08 * max(1, ar), [-.18 * wx, -.215 * wy, .34 + U]); hi = np.maximum(pts.max(0) + .08 * max(1, ar), [.18 * wx, .16 * wy, .69 + U]); v, f = mesh_of(sweater, lo, hi, .0045); v = relax(v, f)
    # texture positions follow the nearest arm bone, so the fleece moves with the sleeve
    rest = v - up; dT = torso(v)
    for i, a in enumerate(arms):
        s = -1 if i == 0 else 1; r0 = [V(s * .128, 0, .588), V(s * .18, 0, .455), V(s * .20, 0, .33)]; t0, d0 = seg(v, a[0], a[1]); t1, d1 = seg(v, a[1], a[2]); use = d0 < d1; loc_ = np.empty_like(v)
        for m, A, B, C, D in ((use, a[0], a[1], r0[0], r0[1]), (~use, a[1], a[2], r0[1], r0[2])): R = Vector(B - A).rotation_difference(Vector(D - C)).to_matrix(); loc_[m] = (v[m] - A) @ np.array(R).T + C
        w = np.clip((dT - np.minimum(d0, d1) + .058) / .02 + .5, 0, 1)[:, None]; rest = rest * (1 - w) + loc_ * w
    obj('hoodie', v, f, blue, rest, root); rib('hem', V(0, 0, .327) + up, V(0, 0, .368) + up, (.150 * wx, .124 * wy), (.153 * wx, .127 * wy), bluerib, root, 84, .008, .0022)
    # pocket seams
    sz = lambda x, z, o: V(x, -sm(np.array([z]), TZ, TB)[0] * math.sqrt(max(0, 1 - (x / sm(np.array([z]), TZ, TA)[0]) ** 2)) - o, z + U); zz = np.linspace(.380, .482, 24); wd = lambda z: np.interp(z, [.372, .40, .490], [.120, .117, .075]); L = [[sz(s * (wd(z) - .010), z, .0175 + float(PB(s * (wd(z) - .010), z))) for z in zz] for s in (-1, 1)] + [[sz(x, .482, .0180) for x in np.linspace(-.066, .066, 24)]]; hoodie and stitches('pocketstitch', L, cloth('bluethread', '#13226f', kind='plain'), root, .008, .004, .0011)
    for a, h in zip(arms, q['hand']): d = (a[2] - a[1]) / np.linalg.norm(a[2] - a[1]); top in ('tank', 'tee') or rib('cuff', a[2] - d * .016, a[2] + d * (.028 if h else .012), (.045 * ar, .045 * ar), (.041 * ar, .041 * ar), bluerib, root, 34, .004, .0018); h and hand(root, a[2] + d * .020, d, h, a[0][0], sk, 1.28 * (.5 + .5 * ar))
    if top in ('tank', 'tee'):
        for a in arms: fn = lambda p, a=a: smin(smin(bone(p, a[0], a[1], .056 * ar, .046 * ar), bone(p, a[1], a[2] + (a[2] - a[1]) * .15, .050 * ar, .031 * ar), .012), ell(p, a[0] * .52 + a[1] * .48 + V(0, -.012 * ar, .004), V(.056, .054, .056) * ar * (1 if ar > 1.3 else .8)), .02); Q = np.array(a); v, f = mesh_of(fn, Q.min(0) - .10 * ar, Q.max(0) + .10 * ar, .0045); obj('arm', relax(v, f), f, sk, parent=root)
    # hood: a thick soft roll round the neck and the pouch on the back
    def hood(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2] - U; th = np.arctan2(x, -y); c = np.cos(th); R = np.sqrt((x / 1.06) ** 2 + (y - .006) ** 2); zc = .652 - .026 * np.clip(c, 0, 1) ** 2 + .004 * np.clip(-c, 0, 1); rr = .036 + .012 * np.clip(-c, 0, 1) - .008 * np.clip(c, 0, 1) ** 3; ring = np.sqrt((R - .104) ** 2 + ((z - zc) * .92) ** 2) - rr
        w = .134 - .55 * np.clip(.625 - z, 0, .2); pouch = ell(p - up, V(0, .098, .612), V(.128, .070, .088)); pt_ = bone(p - up, V(0, .118, .60), V(0, .124, .562), .055, .036); d = smin(smin(ring, pouch, .030), pt_, .05); d = d + .0055 * np.exp(-(x / .0035) ** 2) * (y > .05)
        vv = np.clip((-y - .05) / .03, 0, 1); gap = np.abs(x) - np.clip((z - .600) * .62, 0, .05); return np.where(vv > 0, np.maximum(d, (.0012 - gap) * vv - (1 - vv) * .05), d)
    if not hoodie:
        tube('neck', [(0, 0, .60 + U), (0, 0, .64 + U), (0, 0, .70 + U)], [.066 * max(1, wx * .9), .060 * max(1, wx * .9), .060], sk, root, 40); a = np.linspace(0, 2 * np.pi, 90, endpoint=False); cw = .080 * max(1, wx * .85); top != 'tank' and tube('collar', np.stack([cw * .92 * np.cos(a), -.004 + .084 * np.sin(a), .652 + U + .010 * np.sin(a)], 1), .012, bluerib, root, 14, True)
    if hoodie: v, f = mesh_of(hood, [-.18, -.18, .50 + U], [.18, .22, .72 + U], .004); v = relax(v, f); obj('hood', v, f, blue, v - up + 3, root); ball('neck', (0, 0, .655 + U), V(.070, .068, .06), sk, root)
    for s in (-1, 1) if hoodie else ():
        c = V(s * .044, -.1275, .628 + U); a = np.linspace(0, 2 * np.pi, 40, endpoint=False); n = V(s * .22, -.95, .18); n /= np.linalg.norm(n); u = np.cross(n, V(0, 0, 1)); u /= np.linalg.norm(u); w = np.cross(u, n); tube('grommet', c + .0125 * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * w), .0048, solid('grommet', '#e9dfc8', .35, coat=.3), root, 12, True); ball('groin', c + n * -.001, .0105, solid('dark', '#0c1030', .9), root, seg_=16)
        st = curve([c + n * .002, c + V(0, -.011, -.008), V(s * .0455, -.1395, .575 + U), V(s * .047, sz(s * .047, .515, .013)[1], .515 + U)], 40); tube('string', st, .0066, thread, root, 14); e = st[-1]; tube('tip', [e + V(0, 0, .004), e + V(0, 0, .0025), e - V(0, 0, .020), e - V(0, 0, .0215)], [.0068, .0082, .0082, .0070], solid('metal', TIP, .28, 1), root, 20)
    # trousers and shoes. A foot = (sideways, forward(-)/back(+), lift, pitch)
    legs = q.get('leg') or [((0, 0), (0, 0, 0, 0))] * 2; J = []
    for i, s in enumerate((-1, 1)):
        (kx, ky), (fx, fy, fz, fp) = legs[i]; hw_ = 1 + (wx - 1) * .55; hip = V(s * .078 * hw_, .004, .318 + U); an = V(s * .094 * hw_ + fx, fy + .012 * (1 - math.cos(fp)), .118 + fz); kn = (hip + an) / 2 + V(s * .004 + kx, ky - .004, .0); J.append((hip, kn, an, s, fp, V(s * .094 * hw_ + fx, fy, fz)))
    def pants(p):
        lr = 1 + (wx - 1) * .5; d = ell(p, V(0, .002, .345 + U), V(.150 * wx, .112 * wy, .080)); P2 = p * V(1, .86, 1)
        for h, k, a, s, *_ in J:
            m = V(1, .86, 1); top = a + (k - a) * .20; l = smin(bone(P2, h * m, k * m, .076 * lr, .070 * lr), bone(P2, k * m, top * m, .070 * lr, .060), .03); ax = (k - a) / np.linalg.norm(k - a); l = l + fold(p, top + ax * .02, .05, ax * 26, .0028) + fold(p, k, .05, ax * 20 + V(3, 0, 0), .0008); cut = (top - p) @ ax - .006; l = -smin(-l, -cut, .014); d = smin(d, l, .022)
        return np.maximum(d, p[..., 2] - .375 - U)
    A = np.array([j for t in J for j in t[:3]]); v, f = mesh_of(pants, [A[:, 0].min() - .1 * wx, A[:, 1].min() - .12 * wy, A[:, 2].min() - .06], [A[:, 0].max() + .1 * wx, A[:, 1].max() + .12 * wy, .39 + U], .0045); v = relax(v, f); r = v.copy()
    for h, k, a, s, *_ in J: pass
    obj('pants', v, f, navy, r, root)
    for h, k, a, s, fp, ft in J: ax = (k - a) / np.linalg.norm(k - a); top = a + (k - a) * .20; rib('ankle', a + ax * .012, top + ax * .012, (.050, .056), (.056, .064), navyrib, root, 40, .004, .0020); tube('sock', [a - ax * .05, a, a + ax * .03], .043, navyrib, root, 28); shoe(root, ft, fp, s, lk['shoes'])
    if lk.get('extra'): lk['extra'](root, lk, U, wx, wy, lambda x, z, o=0: V(x, -sm(np.array([z]), TZ, TB)[0] * math.sqrt(max(0, 1 - (x / sm(np.array([z]), TZ, TA)[0]) ** 2)) - o, z + U))
    return root
def hand(root, c, d, kind, sx, sk=None, G=1.28):
    side = np.cross(d, V(0, 1, 0)); side /= np.linalg.norm(side); s = -1 if sx < 0 else 1; fr = np.cross(side, d); F = []
    palm = c + d * .040 * G; W = lambda a, b, e=0: palm + (side * a + d * b + fr * e) * G   # sideways, along, forward
    if kind == 'open': F = [(W(x * .020, .016), W(x * .036, .070 - .008 * abs(x)), .0150 * G, .0135 * G) for x in (-1.15, 0, 1.15)] + [(W(s * -.014, -.006), W(s * -.056, .020), .0150 * G, .0128 * G)]
    else: F = [f for x in (-1.12, 0, 1.12) for f in ((W(x * .0185, .014), W(x * .0190, .040, .006), .0140 * G, .0135 * G), (W(x * .0190, .040, .006), W(x * .0170, .050, .024), .0135 * G, .0125 * G))] + [(W(s * -.016, -.004, .012), W(s * -.022, .026, .034), .0140 * G, .0125 * G)]
    def fn(p):
        q = p - palm; x = np.stack([q @ side / (.032 * G), q @ fr / (.021 * G), q @ d / (.032 * G)], -1); r = (np.linalg.norm(x, axis=-1) - 1) * .021 * G; r = smin(r, bone(p, c - d * .02, palm, .023, .026), .015); g = 9.
        for a, b, ra, rb in F: g = smin(g, bone(p, a, b, ra, rb), .0035)
        return smin(r, g, .008)
    P = np.array([x for f in F for x in f[:2]] + [c - d * .03, palm]); v, f = mesh_of(fn, P.min(0) - .055, P.max(0) + .055, .0028); obj('hand', relax(v, f), f, sk or skin(), parent=root)
def shoe(root, ft, pitch, s, cols=('#ece6da', NAV, YEL)):
    g = link(bpy.data.objects.new('shoe', None)); g.parent = root; g.location = Vector(ft); g.rotation_euler = (pitch, 0, s * .07)
    A0, A1 = V(0, -.100), V(0, .046)   # outline from above: a wide circle at the toes, a smaller one at the heel
    def flat(p): u, d = seg(p[..., :2], A0, A1); return d - (.071 - .012 * u * u * (3 - 2 * u))
    def sole(z0, z1, grow, rd):
        def fn(p): d2 = flat(p) - grow + rd; z = np.abs(p[..., 2] - (z0 + z1) / 2) - (z1 - z0) / 2 + rd; return np.sqrt(np.maximum(d2, 0) ** 2 + np.maximum(z, 0) ** 2) + np.minimum(np.maximum(d2, z), 0) - rd
        return fn
    for nm, z0, z1, gr, rd, mt in (('outsole', 0, .014, .006, .005, solid('outsole' + cols[1], cols[1], .7)), ('midsole', .011, .040, .008, .008, solid('midsole', '#efe8da', .6))): v, f = mesh_of(sole(z0, z1, gr, rd), [-.1, -.2, -.01], [.1, .13, .055], .0032); obj(nm, relax(v, f), f, mt, parent=g)
    a = np.linspace(0, 2 * np.pi, 160, endpoint=False)
    top_ = lambda y: sm(-y, [-.105, -.07, -.03, .01, .05, .10, .150, .175], [.108, .124, .114, .118, .108, .088, .074, .066])
    def upper(p):
        y, z = p[..., 1], p[..., 2]; h = top_(y); k = np.clip((z - .03) / (h - .03), 0, 1.4); d = -smin(-(flat(p) + .002 + .020 * k ** 2.4), -(z - h), .030); d = np.maximum(d, .024 - z); hole = ell(p, V(0, .035, .140), V(.040, .055, .055)); return -smin(-d, hole, .010)
    v, f = mesh_of(upper, [-.09, -.19, .015], [.09, .12, .135], .0030); v = relax(v, f); x, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]
    toe = np.minimum(-.092 - y + .35 * (z - .05), .068 - z - .25 * (y + .13)); quarter = np.minimum(np.minimum(np.minimum(y + .098 - .55 * (z - .05), -.026 - y + .9 * (z - .07)), z - .046), x - .030 + .25 * (z - .08)); heel = np.minimum(np.minimum(y - .052 - .25 * (z - .05), .090 - z), z - .040); yel = np.maximum(np.maximum(toe, quarter), heel)
    low = .050 - z + .10 * (y + .02); band = np.minimum(np.minimum(y + .030 - .9 * (z - .07), .040 - y - .55 * (z - .08) + .02), .086 - z); collar = np.minimum(z - .094 - .10 * y, y - .055); nav = np.maximum(np.maximum(low, band), collar)
    obj('upper', v, f, shoe_mat(tuple(cols)), parent=g, attrs={'navy': np.where(yel > 0, -.01, nav) if 0 else nav, 'yellow': np.minimum(yel, -low + 0)})
    ball('tongue', (0, -.032, .098), V(.030, .034, .016), cloth('tonguec', '#ece6da', kind='plain', bump=.2), g, (math.radians(24), 0, 0)); lace = cloth('lace', '#f4efe4', kind='twill', scale=2.4, bump=.6)
    for i in range(4): yy = -.030 - .021 * i; hh = top_(np.array([yy]))[0] - .013; tube('laces', curve([(-.034, yy + .004, hh - .012), (-.018, yy, hh + .004), (0, yy - .001, hh + .008), (.018, yy, hh + .004), (.034, yy + .004, hh - .012)], 24), .0052, lace, g, 10)
