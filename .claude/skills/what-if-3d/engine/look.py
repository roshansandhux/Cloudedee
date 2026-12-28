"""look.py : the detailed look (plate option "look": 1). Everything comes from maths, no picture files.
K.tex(kind, colour, ...) gives a material: plaster, wood, brick, tile, cobble, fabric, metal, asphalt (wet=0..1 with puddles), soil, bark, stone, leaf, water, glass, glow.
Every plain colour of the kit also gets a little noise, bump and uneven gloss. scatter() places thousands of copies that share one shape."""
import bpy, bmesh, math, random
from mathutils import Vector as V, Matrix
import sets as S
class G:   # short way to write a node graph
    def __init__(s, m): s.m = m; m.use_nodes = True; s.T = m.node_tree; s.N = s.T.nodes; s.b = next(n for n in s.N if n.type == 'BSDF_PRINCIPLED'); s.I = s.b.inputs
    def n(s, t, _o=0, **k):
        q = s.N.new('ShaderNode' + t)
        for a, v in k.items():
            if a[0] == '_': setattr(q, a[1:], v)
        for a, v in k.items():
            if a[0] != '_': s.set(q.inputs[int(a[1:])] if a[0] == 'i' and a[1:].isdigit() else q.inputs[a.replace('__', ' ')], v)
        return q
    def set(s, i, v): s.T.links.new(v, i) if hasattr(v, 'links') or isinstance(v, bpy.types.NodeSocket) else setattr(i, 'default_value', v)
    def ma(s, op, a, b=0, clamp=False): q = s.N.new('ShaderNodeMath'); q.operation = op; q.use_clamp = clamp; s.set(q.inputs[0], a); s.set(q.inputs[1], b); return q.outputs[0]
    def ramp(s, f, a, b, lo=0, hi=1): q = s.N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; s.set(q.inputs[0], f); [s.set(q.inputs[i + 1], v) for i, v in enumerate((a, b, lo, hi))]; return q.outputs[0]
    def noise(s, v, sc, det=3, rough=.55, stretch=None):
        if stretch: v = s.n('VectorMath', _operation='MULTIPLY', i0=v, i1=stretch).outputs[0]
        return s.n('TexNoise', Vector=v, Scale=sc, Detail=det, Roughness=rough).outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        q = s.N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = mode; s.set(q.inputs[0], f); s.set(q.inputs[6], a); s.set(q.inputs[7], b); return q.outputs[2]
    def shade(s, c, f): return s.n('HueSaturation', Color=c, Value=f).outputs[0]   # f = brightness
    def bump(s, h, st, dist=.01, n=None): q = s.n('Bump', Height=h, Strength=st, Distance=dist); n and s.set(q.inputs['Normal'], n); return q.outputs[0]
    @property
    def pos(s):
        if not hasattr(s, '_p'): s._p = s.n('NewGeometry')
        return s._p.outputs['Position']
    def wall(s, turn=0):   # flat coordinates in metres for floors and walls, whichever way they face
        s.pos; n = s.n('SeparateXYZ', Vector=s._p.outputs['True Normal']); p = s.n('SeparateXYZ', Vector=s.pos); x, y, z = p.outputs; f = lambda o: s.ma('GREATER_THAN', s.ma('ABSOLUTE', o), .6); c = lambda a, b: s.n('CombineXYZ', X=a, Y=b).outputs[0]
        def mx(k, a, b): q = s.N.new('ShaderNodeMix'); q.data_type = 'VECTOR'; s.set(q.inputs[0], k); s.set(q.inputs[4], a); s.set(q.inputs[5], b); return q.outputs[1]
        return mx(f(n.outputs[2]), mx(f(n.outputs[0]), c(x, z), c(y, z)), c(x, y)) if not turn else mx(f(n.outputs[2]), mx(f(n.outputs[0]), c(z, x), c(z, y)), c(y, x))
    def rnd(s): return s.n('ObjectInfo').outputs['Random']
def lum(c, k): l = S.lin(c); return tuple(min(1, v * k) for v in l[:3]) + (1,)
def tex(s, kind, c='cream', c2=None, w=None, h=None, rough=None, turn=0, wet=0, bump=1, em=0):
    key = ('tex', kind, c, c2, w, h, rough, turn, wet, bump, em)
    if key in s.M: return s.M[key]
    m = bpy.data.materials.new(f'{kind}{len(s.M)}'); g = G(m); I = g.I; L = S.lin(c); r = lambda d: d if rough is None else rough; big = lambda sc, a: g.ramp(g.noise(g.pos, sc, 3), .3, .7, 1 - a, 1 + a)
    if kind in ('wood', 'brick', 'tile', 'cobble'):
        W, H, mo, off = dict(wood=(1.5, .16, .004, .37), brick=(.27, .09, .011, .5), tile=(.34, .34, .008, 0), cobble=(.24, .18, .022, .5))[kind]; W = w or W; H = h or H; uv = g.wall(turn); sp, dk = dict(wood=(.24, .3), brick=(.3, .9), tile=(.12, .8), cobble=(.28, .45))[kind]
        if kind == 'cobble': uv = g.n('VectorMath', _operation='ADD', i0=uv, i1=g.n('VectorMath', _operation='SCALE', i0=g.n('TexNoise', Vector=uv, Scale=3).outputs[1], Scale=.05).outputs[0]).outputs[0]
        t = g.n('TexBrick', _offset=off, _offset_frequency=2, Vector=uv, Color1=lum(c, 1 - sp), Color2=lum(c2 or c, 1 + sp), Mortar=lum('#d9c3a5' if kind == 'brick' else c, .8 if kind == 'brick' else dk * .5 if kind != 'tile' else 1.15), Scale=1, Mortar__Size=mo, Mortar__Smooth=.25, Bias=0, Brick__Width=W, Row__Height=H)   # Bias 0 = every piece its own shade
        F = t.outputs[1]; col = t.outputs[0]; hgt = g.ma('SUBTRACT', 1, F)
        if kind == 'wood':
            gr = g.noise(uv, 5, 5, .65, (1.2, 16, 1)); fine = g.noise(uv, 26, 3, .6, (1, 14, 1)); col = g.shade(col, g.ma('MULTIPLY', g.ramp(gr, .3, .72, .72, 1.18), g.ramp(fine, .35, .65, .93, 1.05))); g.set(I['Base Color'], col); g.set(I['Roughness'], g.ma('ADD', r(.34), g.ma('MULTIPLY', g.ramp(g.noise(g.pos, 2.2, 4), .35, .7), .28))); g.set(I['Normal'], g.bump(g.ma('ADD', g.ma('MULTIPLY', hgt, 1), g.ma('MULTIPLY', gr, .22)), .55 * bump, .006)); I['Coat Weight'].default_value = .15; I['Coat Roughness'].default_value = .2
        elif kind == 'brick':
            n1 = g.noise(g.pos, 34, 4, .7); col = g.shade(col, g.ma('MULTIPLY', g.ramp(n1, .3, .75, .8, 1.12), big(.8, .14))); g.set(I['Base Color'], col); I['Roughness'].default_value = r(.9); g.set(I['Normal'], g.bump(g.ma('ADD', hgt, g.ma('MULTIPLY', n1, .5)), .9 * bump, .014))
        elif kind == 'tile':
            g.set(I['Base Color'], g.shade(col, big(2.4, .06))); g.set(I['Roughness'], g.ma('ADD', g.ma('ADD', r(.1), g.ma('MULTIPLY', F, .5)), g.ma('MULTIPLY', g.ramp(g.noise(g.pos, 3.3, 5, .65), .42, .72), .3))); g.set(I['Normal'], g.bump(g.ma('ADD', hgt, g.ma('MULTIPLY', g.noise(g.pos, 3, 1), .12)), .5 * bump, .006)); I['Specular IOR Level'].default_value = .6
        else:
            n1 = g.noise(g.pos, 22, 4, .7); g.set(I['Base Color'], g.shade(col, g.ma('MULTIPLY', g.ramp(n1, .3, .7, .82, 1.1), 1 - .35 * wet))); g.set(I['Roughness'], g.ma('ADD', .08 if wet else .6, g.ma('MULTIPLY', g.ramp(n1, .35, .7), .3))); g.set(I['Normal'], g.bump(g.ma('ADD', hgt, g.ma('MULTIPLY', n1, .25)), .9 * bump, .02))
    elif kind == 'plaster': n1 = g.noise(g.pos, 55, 4, .6); g.set(I['Base Color'], g.shade(L, g.ma('MULTIPLY', big(.7, .07), g.ramp(n1, .3, .7, .97, 1.03)))); g.set(I['Roughness'], g.ramp(g.noise(g.pos, 4), .3, .7, r(.8) - .14, r(.8) + .1)); g.set(I['Normal'], g.bump(g.ma('ADD', n1, g.ma('MULTIPLY', g.noise(g.pos, 9, 2), 1.4)), .2 * bump, .006))
    elif kind == 'fabric':
        p = g.wall(); wv = g.n('TexWave', _wave_type='BANDS', _bands_direction='X', Vector=p, Scale=48, Distortion=.6, i3=1).outputs[1]; wu = g.n('TexWave', _wave_type='BANDS', _bands_direction='Y', Vector=p, Scale=48, Distortion=.6, i3=1).outputs[1]; q = g.ma('MAXIMUM', wv, wu); g.set(I['Base Color'], g.shade(L, g.ma('MULTIPLY', g.ramp(q, .2, 1, .86, 1.06), big(3, .06)))); I['Roughness'].default_value = .95; I['Sheen Weight'].default_value = .35; g.set(I['Normal'], g.bump(g.ma('ADD', q, g.ma('MULTIPLY', g.noise(g.pos, 7, 3), 3)), .3 * bump, .004))
    elif kind == 'metal': sc = g.noise(g.pos, 30, 4, .7, (1, 1, 14)); g.set(I['Base Color'], g.shade(L, big(2, .08))); I['Metallic'].default_value = 1; g.set(I['Roughness'], g.ma('ADD', g.ramp(sc, .35, .7, r(.2), r(.2) + .12), g.ma('MULTIPLY', g.ramp(g.noise(g.pos, 2.6, 5), .5, .7), .22)))
    elif kind == 'asphalt':
        n1 = g.noise(g.pos, 90, 3, .7); pd = g.ramp(g.noise(g.pos, .42, 3, .5), .60 - .09 * wet, .635 - .09 * wet) if wet else 0; g.set(I['Base Color'], g.shade(L, g.ma('MULTIPLY', g.ramp(n1, .3, .75, .72, 1.3), g.ma('SUBTRACT', 1 - .3 * wet, g.ma('MULTIPLY', pd, .28)) if wet else big(.5, .1))))
        if wet: g.set(I['Roughness'], g.ma('SUBTRACT', g.ramp(g.noise(g.pos, 1.7, 5, .6), .3, .75, .2, .5), g.ma('MULTIPLY', pd, .5), True)); g.set(I['Normal'], g.bump(g.ma('MULTIPLY', n1, g.ma('SUBTRACT', 1, pd)), .5, .01)); I['Specular IOR Level'].default_value = .8
        else: I['Roughness'].default_value = .88; g.set(I['Normal'], g.bump(n1, .6, .01))
    elif kind in ('soil', 'stone', 'bark'):
        a, b, st = dict(soil=(14, .3, .7), stone=(5, .22, .8), bark=(9, .34, 1))[kind]; n1 = g.noise(g.pos, a, 6, .68, (1, 1, .16) if kind == 'bark' else None); cr = g.n('TexVoronoi', _feature='DISTANCE_TO_EDGE', Vector=g.pos, Scale=1.6).outputs[0] if kind == 'stone' else 1; g.set(I['Base Color'], g.shade(L, g.ma('MULTIPLY', g.ma('MULTIPLY', g.ramp(n1, .25, .75, 1 - b, 1 + b), g.ramp(g.rnd(), 0, 1, .84, 1.14)), big(.6, .1)))); I['Roughness'].default_value = r(.92); g.set(I['Normal'], g.bump(n1, st * bump, .03 if kind != 'bark' else .02))
    elif kind == 'leaf': g.set(I['Base Color'], g.mix(g.rnd(), lum(c, .72), lum(c2 or c, 1.22))); I['Roughness'].default_value = .5; I['Transmission Weight'].default_value = 0; I['Subsurface Weight'].default_value = 0
    elif kind == 'water': g.set(I['Base Color'], L); I['Transmission Weight'].default_value = 1; I['IOR'].default_value = 1.33; I['Roughness'].default_value = .02; g.set(I['Normal'], g.bump(g.ma('ADD', g.noise(g.pos, 5, 2), g.ma('MULTIPLY', g.noise(g.pos, 17, 2), .3)), .25 * bump, .05))
    elif kind == 'glass': g.set(I['Base Color'], L); I['Transmission Weight'].default_value = 1; I['IOR'].default_value = 1.45; I['Roughness'].default_value = .0; lp = g.n('LightPath'); tr = g.n('BsdfTransparent'); mx = g.n('MixShader'); out = next(q for q in g.N if q.type == 'OUTPUT_MATERIAL'); g.T.links.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); g.T.links.new(g.b.outputs[0], mx.inputs[1]); g.T.links.new(tr.outputs[0], mx.inputs[2]); g.T.links.new(mx.outputs[0], out.inputs[0])   # lets the light through
    elif kind == 'glow': g.set(I['Base Color'], L); g.set(I['Emission Color'], L); I['Emission Strength'].default_value = em or 4
    s.M[key] = m; return m
_mat = S.Kit.mat
def mat(s, c, rough=.75, em=0, coat=0, metal=0, alpha=1):   # plain kit colours: a little uneven, never flat
    new = (c, rough, em, coat, metal, alpha) not in s.M; m = _mat(s, c, rough, em, coat, metal, alpha)
    if new and not em and alpha == 1:
        g = G(m); a = g.noise(g.pos, 2.3, 4, .6); b = g.noise(g.pos, 48, 3, .6); g.set(g.I['Base Color'], g.shade(S.lin(c), g.ma('MULTIPLY', g.ma('MULTIPLY', g.ramp(a, .3, .7, .93, 1.07), g.ramp(b, .3, .7, .975, 1.025)), g.ramp(g.rnd(), 0, 1, .96, 1.04)))); g.set(g.I['Roughness'], g.ramp(a, .35, .7, max(.03, rough - .1), min(1, rough + .12)))
        if not coat: g.set(g.I['Normal'], g.bump(b, .1, .004))
    return m
def scatter(s, me, c, spots, name='sc'):   # thousands of copies of one mesh. spots: (x, y, z, size, turn[, normal])
    ma = c if not isinstance(c, str) else s.mat(c); q = me.copy(); q.materials.clear(); q.materials.append(ma); kid = s.link(bpy.data.objects.new(name, q)); vs, fs = [], []
    for p in spots:
        x, y, z, k, a = p[:5]; n = V(p[5]) if len(p) > 5 else V((0, 0, 1)); R = n.to_track_quat('Z', 'Y').to_matrix() @ Matrix.Rotation(a, 3, 'Z'); i = len(vs); vs += [V((x, y, z)) + R @ V((u * k / 2, v * k / 2, 0)) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; fs.append((i, i + 1, i + 2, i + 3))
    pm = bpy.data.meshes.new(name + 'p'); pm.from_pydata(vs, [], fs); par = s.link(bpy.data.objects.new(name + 'p', pm)); par.instance_type = 'FACES'; par.use_instance_faces_scale = True; par.show_instancer_for_render = par.show_instancer_for_viewport = False; kid.parent = par; return par
def tuft(s, n=9, h=1, w=.09, spread=.5):   # a clump of grass, height 1
    def b(bm):
        R = random.Random(n)
        for i in range(n):
            a = R.uniform(0, 6.28); r = R.uniform(0, spread * .5); x, y = r * math.cos(a), r * math.sin(a); d = V((math.cos(a), math.sin(a), 0)); sd = V((-d.y, d.x, 0)) * w; hh = h * R.uniform(.6, 1); ln = R.uniform(.12, .5); P = [V((x, y, 0)) + d * ln * t * t + V((0, 0, hh * (t - .18 * t * t * ln * 2))) for t in (0, .4, .75, 1)]
            L = [(bm.verts.new(p - sd * k), bm.verts.new(p + sd * k)) for p, k in zip(P[:3], (1, .8, .45))]; tip = bm.verts.new(P[3]); [bm.faces.new((q[0], q[1], u[1], u[0])) for q, u in zip(L, L[1:])]; bm.faces.new((L[2][0], L[2][1], tip))
    return s.mesh('tuft', b, True)
def leafm(s, n=5):   # a few folded leaves, size 1
    def b(bm):
        R = random.Random(n * 7)
        for i in range(n):
            a = i / n * 6.28 + R.uniform(-.4, .4); up = R.uniform(.1, .9); d = V((math.cos(a), math.sin(a), up)).normalized(); sd = V((-math.sin(a), math.cos(a), 0)); o = V((0, 0, 0)); q = [o, o + d * .3 + sd * .17, o + d * .62, o + d * .3 - sd * .17]; mid = o + d * .3 - V((0, 0, .05)); v = [bm.verts.new(p) for p in q]; m = bm.verts.new(mid); [bm.faces.new((v[j], v[(j + 1) % 4], m)) for j in range(4)]
    return s.mesh('leaf', b, False)
def crown(s, x, y, z, r, c, c2, n=900, size=.26, seed=1):   # leaves around a ball: a real tree or bush
    R = random.Random(seed); P = []
    for i in range(n): a = R.uniform(0, 6.28); u = R.uniform(-.75, 1); q = math.sqrt(1 - u * u); d = V((q * math.cos(a), q * math.sin(a), u)); k = R.uniform(.82, 1.04); rr = r if isinstance(r, tuple) else (r, r, r); P.append((x + d.x * rr[0] * k, y + d.y * rr[1] * k, z + d.z * rr[2] * k, size * R.uniform(.7, 1.3), R.uniform(0, 6.28), d))
    return P
def tree(s, x, y, h=3.2, cols=('sage', '#86a873', '#b7cc9b'), z=0, leaves=1):
    if not hasattr(s, '_lf'): s._lf = s.leafm()
    q = h * .27; s.cone(x, y, z + h * .27, .15, .07, h * .54, s.tex('bark', '#8a5a3c')); [s.tube([(x, y, z + h * .4), (x + a * q * .5, y + b * q * .5, z + h * .52), (x + a * q, y + b * q, z + h * .66)], .035, s.tex('bark', '#8a5a3c')) for a, b in ((.62, .1), (-.6, -.12), (.1, .55))]; P = []
    for i, (a, b, c, r) in enumerate(((0, 0, .8, 1), (.62, .1, .66, .68), (-.6, -.12, .68, .72), (.1, .55, .72, .7), (.05, -.6, .7, .66), (.08, 0, 1.02, .66), (-.35, .3, .92, .6))): s.ball(x + a * q, y + b * q, z + c * h, r * q * .9, cols[1 % len(cols)]); P += s.crown(x + a * q, y + b * q, z + c * h, r * q, 0, 0, int(330 * r * leaves), .1 * h ** .7, i)
    s.scatter(s._lf, s.tex('leaf', cols[1 % len(cols)], cols[-1]), P, 'leaves')
def bush(s, x, y, w=1, cols=('sage', '#86a873')):
    if not hasattr(s, '_lf'): s._lf = s.leafm()
    P = []
    for i in range(6): a, b, r = x + (i / 5 - .5) * w, y + s.R.uniform(-.1, .1), .3 + .06 * (i % 3); s.ball(a, b, .22 + .1 * (i % 2), r * .88, cols[1]); P += s.crown(a, b, .22 + .1 * (i % 2), r, 0, 0, 170, .13, i)
    s.scatter(s._lf, s.tex('leaf', cols[1], cols[0]), P, 'leaves')
def grass(s, x0, x1, y0, y1, n=5000, h=.12, c='#7f9f4f', c2='#c2cf78', skip=None, z=0):   # skip(x, y) -> no grass here
    if not hasattr(s, '_tf'): s._tf = s.tuft()
    P = []
    while len(P) < n:
        x, y = s.R.uniform(x0, x1), s.R.uniform(y0, y1); n -= 0 if not (skip and skip(x, y)) else 1
        if not (skip and skip(x, y)): P.append((x, y, z, h * s.R.uniform(.6, 1.35), s.R.uniform(0, 6.28)))
    return s.scatter(s._tf, s.tex('leaf', c, c2), P, 'grass')
def cloth(s, x, y, z, w, d, c, amp=.03, n=60, drop=.25, seed=0, rot=0):   # a blanket with soft folds that hangs over the edges (centre x, y; z = top)
    from mathutils import noise as N
    def b(bm):
        g = [[bm.verts.new((0, 0, 0)) for _ in range(n + 1)] for _ in range(n + 1)]
        for i in range(n + 1):
            for j in range(n + 1):
                u, v = (i / n - .5) * (w + 2 * drop), (j / n - .5) * (d + 2 * drop); ox, oy = max(0, abs(u) - w / 2), max(0, abs(v) - d / 2); f = N.noise(V((u * 2.1 + seed, v * 1.3, seed))) + .5 * N.noise(V((u * 5 + v * 2, v * 3.4, seed + 4))); hang = min(1, (ox + oy) / .1); px = max(-w / 2, min(w / 2, u)) + math.copysign(min(ox, .035) + .02 * math.sin(v * 17 + seed) * hang, u) * (ox > 0); py = max(-d / 2, min(d / 2, v)) + math.copysign(min(oy, .035) + .02 * math.sin(u * 17 + seed) * hang, v) * (oy > 0)
                g[i][j].co = (px, py, amp * f * (1 - hang * .7) - max(0, max(ox, oy) - .02))
        [bm.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1])) for i in range(n) for j in range(n)]
    o = s.obj(s.mesh('cloth', b, True), c, (x, y, z), (0, 0, rot)); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .02; return o
def pillow(s, x, y, z, w, d, t, c, rot=(0, 0, 0)):
    def b(bm):
        bmesh.ops.create_grid(bm, x_segments=20, y_segments=20, size=.5); top = list(bm.verts); r = bmesh.ops.duplicate(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces)); lo = [v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]
        for sg, L in ((1, top), (-1, lo)):
            for v in L: e = max(0, (1 - (2 * v.co.x) ** 4) * (1 - (2 * v.co.y) ** 4)) ** .6; k = 1 - .07 * (1 - e) * (1 - abs(2 * abs(v.co.x) - 2 * abs(v.co.y))); v.co = V((v.co.x * w * k, v.co.y * d * k, sg * t / 2 * e + .012 * math.sin(v.co.x * 9) * math.cos(v.co.y * 11) * e))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return s.obj(s.mesh('pillow', b, True), c, (x, y, z), rot)
def curtain(s, x, y, z, w, h, c, side=0, n=9, amp=.045):   # folds along x (or along y when side); z = bottom
    def b(bm):
        m = n * 10; R = []
        for j in range(9): t = j / 8; R.append([bm.verts.new(((0 if not side else amp * (.6 + .5 * t) * math.sin(i / m * n * 6.28 + .5 * math.sin(3 * t))) + (w * (i / m - .5) * (1 - .08 * math.sin(t * 3.1)) if not side else 0), (w * (i / m - .5) if side else amp * (.6 + .5 * (1 - t)) * math.sin(i / m * n * 6.28 + .5 * math.sin(3 * t))), h * t)) for i in range(m + 1)])
        [bm.faces.new((a[i], a[i + 1], q[i + 1], q[i])) for a, q in zip(R, R[1:]) for i in range(m)]
    o = s.obj(s.mesh('curtain', b, True), c, (x, y, z)); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .012; return o
def books(s, x, y, z, w, d=.2, h=.26, side=0):
    q = 0; C = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum', 'brick', 'cream', 'olive']
    while q < w - .03:
        t = s.R.uniform(.022, .05); hh = h * s.R.uniform(.72, 1); c = s.R.choice(C); a = (x, y + q + t / 2) if side else (x + q + t / 2, y); s.box(*a, z, *((d, t) if side else (t, d)), hh, c, .004); s.box(a[0] - (d / 2 + .001 if side else 0), a[1] - (0 if side else d / 2 + .001), z + hh * .7, *((.002, t * .8) if side else (t * .8, .002)), hh * .08, 'cream' if c != 'cream' else 'coral', 0); q += t + .002
def tumbler(s, x, y, z, r=.05, h=.13, fill=.7, liquid=None):   # a real drinking glass: light bends in it
    gl = s.tex('glass', '#ffffff')
    def shell(prof): 
        def b(bm):
            n = 48; R = [[bm.verts.new((p[0] * math.cos(i / n * 6.2832), p[0] * math.sin(i / n * 6.2832), p[1])) for i in range(n)] for p in prof]; [bm.faces.new((a[i], a[(i + 1) % n], q[(i + 1) % n], q[i])) for a, q in zip(R, R[1:]) for i in range(n)]; bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        return b
    s.obj(s.mesh('tumbler', shell([(r * .82, 0), (r * .9, h * .3), (r, h), (r * .93, h), (r * .84, h * .3), (r * .74, h * .09)]), False), gl, (x, y, z)); f = h * fill
    s.obj(s.mesh('drink', shell([(r * .742, h * .092), (r * .842, h * .3), (r * (.84 + .09 * (fill - .3) / .7), f)]), True), s.mat('#fffaf0', .25, .35) if liquid == 'milk' else s.mat(liquid, .25) if liquid else s.tex('water', '#e8f6ff', bump=0), (x, y, z))
def light(s, x, y, z, e, c='#ffcf80', r=.12): l = bpy.data.lights.new('p', 'POINT'); l.energy = e; l.shadow_soft_size = r; l.color = S.lin(c)[:3]; q = s.link(bpy.data.objects.new('p', l)); q.location = (x, y, z); return q
def softbox(s, pos, to, e, size=(2.4, 1.6), c='#fff1dc'): l = bpy.data.lights.new('sb', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = e; l.color = S.lin(c)[:3]; o = s.link(bpy.data.objects.new('sb', l)); o.location = pos; o.rotation_euler = (V(to) - V(pos)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o
def panel(s, x, y, z, w, h, c, side=0, t=.02):   # a frame on a door or a wall: four thin trims
    f = lambda a, b, ww, hh: s.box(*((x, y + a) if side else (x + a, y)), z + b, *((t, ww) if side else (ww, t)), hh, c, .006)
    f(0, 0, w, .03); f(0, h - .03, w, .03); f(-w / 2 + .015, 0, .03, h); f(w / 2 - .015, 0, .03, h)
def fog(s, dens, c='#cfd8ff', box=(0, 20, 6, 120, 90, 16), g=.35):   # air with real depth: lamps get a halo, light makes beams
    m = bpy.data.materials.new('fog'); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); o = T.nodes.new('ShaderNodeOutputMaterial'); v = T.nodes.new('ShaderNodeVolumeScatter'); v.inputs[0].default_value = S.lin(c); v.inputs[1].default_value = dens; v.inputs['Anisotropy'].default_value = g; T.links.new(v.outputs[0], o.inputs[1]); x, y, z, a, b, h = box; q = s.box(x, y, z - h / 2, a, b, h, m, 0); q.visible_shadow = False; q.name = 'fogbox'; q['nodepth'] = 1; return q
def on():
    for k, f in dict(tex=tex, mat=mat, scatter=scatter, tuft=tuft, leafm=leafm, crown=crown, tree=tree, bush=bush, grass=grass, cloth=cloth, pillow=pillow, curtain=curtain, books=books, tumbler=tumbler, light=light, softbox=softbox, panel=panel, fog=fog).items(): setattr(S.Kit, k, f)
def off(): S.Kit.mat = _mat
