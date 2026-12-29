"""Places and big props of the Juno film. 1 unit = Juno is about 1.17 tall."""
from cast3d import *
from juno import _M
def pbr(name, kind, a, b_, scale=1., bump=.6, rough=.85):
    """brick, tiles, plaster, asphalt, wood: colour, relief and shine change from piece to piece"""
    if name in _M: return _M[name]
    m, t, b, N = nodes(name); L = t.links.new; g = N('TexCoord'); mp = N('Mapping'); L(g.outputs['Object'], mp.inputs['Vector']); v = mp.outputs[0]; nz = N('TexNoise', Scale=6 * scale, Detail=9, Roughness=.65); L(g.outputs['Object'], nz.inputs['Vector']); mp.inputs['Scale'].default_value = (scale,) * 3
    if kind in ('brick', 'tiles'):
        if kind == 'brick': mp.inputs['Rotation'].default_value = (math.pi / 2, 0, 0)
        x = N('TexBrick', Scale=1); x.inputs['Color1'].default_value = lin(a); x.inputs['Color2'].default_value = lin(b_); x.inputs['Mortar'].default_value = lin('#b9a58f' if kind == 'brick' else '#8d857c'); x.inputs['Mortar Size'].default_value = .012 if kind == 'brick' else .008; x.inputs['Mortar Smooth'].default_value = .3; x.inputs['Brick Width'].default_value = .30 if kind == 'brick' else .5; x.inputs['Row Height'].default_value = .10 if kind == 'brick' else .5; x.inputs['Bias'].default_value = -.1; L(v, x.inputs['Vector']); col, h = x.outputs[0], x.outputs[1]; inv = N('Math', operation='SUBTRACT'); inv.inputs[0].default_value = 1; L(h, inv.inputs[1]); hh = N('Math', operation='MULTIPLY_ADD'); L(nz.outputs[0], hh.inputs[0]); hh.inputs[1].default_value = .35; L(inv.outputs[0], hh.inputs[2]); h = hh.outputs[0]
    else:
        if kind == 'wood': mp.inputs['Scale'].default_value = (scale * 14, scale * 14, scale * 1.2)
        n = N('TexNoise', Scale=(2 if kind == 'wood' else 60 if kind == 'asphalt' else 3), Detail=8, Roughness=.7); L(v, n.inputs['Vector']); r = N('ValToRGB'); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[0].color = lin(a); r.color_ramp.elements[1].position = .7; r.color_ramp.elements[1].color = lin(b_); L(n.outputs[0], r.inputs[0]); col, h = r.outputs[0], n.outputs[0]
    mx = N('Mix', data_type='RGBA', blend_type='MULTIPLY'); mx.inputs[0].default_value = .55; r2 = N('ValToRGB'); r2.color_ramp.elements[0].position = .3; r2.color_ramp.elements[0].color = (.55, .55, .55, 1); r2.color_ramp.elements[1].position = .7; r2.color_ramp.elements[1].color = (1.15, 1.15, 1.15, 1); L(nz.outputs[0], r2.inputs[0]); L(col, mx.inputs[6]); L(r2.outputs[0], mx.inputs[7]); L(mx.outputs[2], b.inputs['Base Color'])
    bp = N('Bump', Strength=bump, Distance=.012); L(h, bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal']); rr = N('MapRange'); rr.inputs['To Min'].default_value = rough - .25; rr.inputs['To Max'].default_value = min(1, rough + .1); L(nz.outputs[0], rr.inputs['Value']); L(rr.outputs[0], b.inputs['Roughness']); _M[name] = m; return m
def glow(name, col, k):
    if name in _M: return _M[name]
    m, t, b, N = nodes(name); b.inputs['Base Color'].default_value = lin(col); b.inputs['Emission Color'].default_value = lin(col); b.inputs['Emission Strength'].default_value = k; _M[name] = m; return m
def box(c, s, mat, parent=None, bev=.008, name='box'):
    x, y, z = np.array(s) / 2; P = [(a * x, b * y, d * z) for a in (-1, 1) for b in (-1, 1) for d in (-1, 1)]; o = obj(name, P, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat, parent=parent, smooth=False); o.location = c
    if bev: m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = 3
    return o
def text(s, c, size, mat, parent=None, rot=(math.pi / 2, 0, 0), ex=.008):
    d = bpy.data.curves.new('t', 'FONT'); d.body = s; d.size = size; d.extrude = ex; d.bevel_depth = .002; d.align_x = 'CENTER'; d.align_y = 'CENTER'; f = bpy.data.fonts.get('Rubik') or next((x for x in bpy.data.fonts if 'Fredoka' in x.name), None); d.font = f or d.font; o = link(bpy.data.objects.new('t', d)); o.data.materials.append(mat); o.location = c; o.rotation_euler = rot; o.parent = parent; return o
def bicycle(col, parent=None, seed=0, basket=False):
    """points to -Y, wheels on z = 0"""
    g = link(bpy.data.objects.new('bike', None)); g.parent = parent; rub, fr, st, le = solid('tyre', '#1d1d24', .8), solid('paint' + col, col, .28, coat=.8), solid('steel', '#c9ccd2', .25, 1), solid('saddle', '#3a2a22', .6); R = .205; F, B = V(0, -.31, R), V(0, .31, R); a = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    for w in (F, B):
        c = np.stack([0 * a, np.cos(a), np.sin(a)], 1); tube('tyre', w + c * (R - .012), .013, rub, g, 10, True); tube('rim', w + c * (R - .028), .0055, st, g, 8, True); ball('hub', w, V(.024, .014, .014), st, g, seg_=14)
        for k in range(12): q = V(0, math.cos(k * math.pi / 6 + seed), math.sin(k * math.pi / 6 + seed)); tube('spoke', [w, w + q * (R - .03) * .5, w + q * (R - .03)], .0016, st, g, 5)
    cr, se, hd, hb = V(0, .06, .19), V(0, .13, .46), V(0, -.21, .47), V(0, -.235, .56)
    for p, q, r in ((cr, se, .013), (cr, hd - V(0, 0, .05), .015), (se - V(0, .01, .03), hd, .013), (se - V(0, .01, .04), B, .009), (cr, B, .009), (hb, F, .012), (se, se + V(0, .015, .06), .009)): tube('frame', [p, (p + q) / 2, q], r, fr if r != .009 or q is B else st, g, 12)
    ball('saddle', se + V(0, .02, .07), V(.040, .085, .022), le, g, seg_=20); tube('bar', curve([(-.17, -.185, .585), (-.10, -.235, .590), (0, -.240, .565), (.10, -.235, .590), (.17, -.185, .585)], 24), .0085, st, g, 10)
    for s in (-1, 1): tube('grip', [(s * .175, -.180, .585), (s * .14, -.205, .588), (s * .125, -.217, .589)], .0135, rub, g, 12); tube('crank', [cr, cr + V(s * .03, s * .03, -.04 * s), cr + V(s * .035, s * .055, -.075 * s)], .007, st, g, 8); box(cr + V(s * .065, s * .055, -.075 * s), (.055, .045, .014), rub, g, .003)
    tube('ring', cr + V(.020, 0, 0) + np.stack([0 * a, np.cos(a), np.sin(a)], 1) * .045, .005, st, g, 8, True); ball('lamp', (0, -.275, .535), V(.022, .026, .022), solid('lamp', '#f6eac0', .2, coat=1), g, seg_=16)
    if basket: K = V(0, -.325, .53); w = pbr('wicker', 'wood', '#a9793f', '#d3a765', 1.5); [tube('b', K + np.stack([.085 * np.cos(a) * k, .062 * np.sin(a) * k, 0 * a + z], 1), .007, w, g, 8, True) for z, k in ((-.05, .80), (-.03, .85), (-.01, .9), (.01, .94), (.03, .98), (.05, 1.03))]; [ball('shop', K + V(*q), r, solid('fruit' + c, c, .5), g, seg_=16) for q, r, c in (((-.035, 0, .035), .034, '#d8362f'), ((.03, .01, .04), .036, '#f3b10e'), ((0, -.02, .05), .030, '#6fa043'))]; tube('bread', [K + V(.02, .02, 0), K + V(.035, .03, .10), K + V(.05, .04, .17)], [.018, .024, .012], solid('bread', '#c98a45', .8), g)
    return g
COLS = ['#2f6fd0', '#e2574c', '#3f9a6b', '#f3b10e', '#7a4fa0', '#f2ede2', '#e58aa0', '#2f8d8f', '#e07b2f', '#33415c', '#9fc04a', '#c03a5a']
def rack(n=12, gap=.215, parent=None):
    g = link(bpy.data.objects.new('rack', None)); g.parent = parent; st = solid('racksteel', '#aeb4bd', .32, 1); W = n * gap
    for y in (-.50, .02): tube('rail', [(-W / 2 - .05, y, .02), (0, y, .02), (W / 2 + .05, y, .02)], .020, st, g, 16)
    for s in (-1, 1): tube('side', [(s * (W / 2 + .05), -.50, .02), (s * (W / 2 + .05), -.24, .02), (s * (W / 2 + .05), .02, .02)], .020, st, g, 16)
    for i in range(n):
        x = (i - (n - 1) / 2) * gap
        for s in (-1, 1): tube('loop', curve([(x + s * .026, -.48, .02), (x + s * .026, -.44, .22), (x + s * .026, -.31, .30), (x + s * .026, -.18, .22), (x + s * .026, -.12, .02)], 26), .0085, st, g, 10)
        b = bicycle(COLS[i % 12], g, i * .4, i == 1); b.location = (x, 0, .035); b.rotation_euler = (0, (-1) ** i * .03 + .02 * math.sin(i * 3), 0)
    return g
def shop(x0, w, h, wall, trim, sign, y=2.2, aw=None, col2='#fbf3e0', kind='brick', lit='#ffd9a0'):
    g = link(bpy.data.objects.new('shop', None)); g.location = (x0 + w / 2, y, 0); box((0, .6, h / 2), (w, 1.2, h), wall, g, .01); tm = solid('trim' + trim, trim, .55); box((0, -.035, .06), (w - .06, .10, .12), solid('plinth', '#6d6258', .8), g); gl = glow('win' + lit, lit, .42); dk = solid('glass', '#6e8a96', .08, coat=1); ww = w * .56; cx = -w * .17
    box((cx, -.02, .80), (ww, .06, 1.02), tm, g); box((cx, -.048, .80), (ww - .10, .02, .90), gl, g, 0)
    for i in range(1, 3): box((cx - ww / 2 + ww * i / 3, -.055, .80), (.028, .03, .92), tm, g, .004)
    rg = np.random.default_rng(int(abs(x0) * 10)); wd = solid('shelf', '#7a5236', .6)
    for zz in (.50, .86): box((cx, -.075, zz), (ww - .10, .05, .022), wd, g, .003)
    for zz, top_ in ((.511, .28), (.871, .26)):
        xx = cx - ww / 2 + .12
        while xx < cx + ww / 2 - .12: c = str(rg.choice(['#e2574c', '#2f8d8f', '#f3b10e', '#7a4fa0', '#f2ede2', '#3f9a6b', '#33415c', '#e58aa0'])); sz = rg.uniform(.05, .11); hh = rg.uniform(.10, top_); (box((xx, -.078, zz + hh / 2), (sz, .04, hh), solid('it' + c, c, .6), g, .006) if rg.random() < .6 else ball('item', (xx, -.078, zz + sz * .6), V(sz * .55, .03, sz * .6), solid('it' + c, c, .5), g, seg_=16)); xx += sz + rg.uniform(.03, .10)
    dx = w * .33; box((dx, -.02, .72), (w * .25, .06, 1.44), tm, g); box((dx, -.05, .72), (w * .19, .03, 1.34), solid('door' + trim, trim, .4, coat=.4), g, .01); box((dx, -.068, .92), (w * .13, .01, .72), gl, g, 0); ball('knob', (dx - w * .07, -.09, .62), .022, solid('gold', '#e0a83a', .25, 1), g, seg_=16)
    box((0, -.05, 1.66), (w - .10, .12, .28), tm, g, .015); text(sign, (0, -.118, 1.655), .17, solid('signtext' + col2, col2, .5), g)
    for fl in range(1, int((h - 1.9) / 1.0) + 1):
        for i in range(max(2, int(w / .85))):
            n = max(2, int(w / .85)); xx = (i - (n - 1) / 2) * w / n; z = 1.45 + fl * 1.0; box((xx, -.015, z), (.46, .05, .66), solid('wtrim', '#f0e6d6', .6), g); box((xx, -.035, z), (.38, .03, .58), glow('up', '#ffcf90', .7) if (i * 7 + fl * 3 + int(w * 10)) % 3 == 0 else dk, g, 0); box((xx, -.05, z), (.022, .02, .58), solid('wtrim', '#f0e6d6', .6), g, .003); box((xx, -.05, z - .36), (.54, .12, .045), solid('wtrim', '#f0e6d6', .6), g)
    box((0, -.06, h - .05), (w + .04, .20, .14), solid('wtrim', '#f0e6d6', .6), g, .02)
    if aw:
        n = int(w / .16); 
        for i in range(n): xx = -w / 2 + .05 + (i + .5) * (w - .1) / n; e = (w - .1) / n; U_ = np.linspace(0, 1, 12); P = np.array([[(xx + s * e / 2, -.06 - .50 * u, 1.50 - .26 * u ** 1.4 - (.05 * math.sin(math.pi * (s + 1) / 2) if 0 else 0)) for u in U_] + [(xx + s * e / 2 * (.9 if 1 else 1), -.56, 1.17)] for s in (-1, 1)]); o = obj('awning', P.reshape(-1, 3), grid(P, 2, 13), cloth('aw' + (aw if i % 2 else '#f7efe0'), aw if i % 2 else '#f7efe0', bump=.3), parent=g); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .012
    return g
def tree(x, y, h=1.9, seed=0):
    rng = np.random.default_rng(seed); g = link(bpy.data.objects.new('tree', None)); g.location = (x, y, 0); tube('trunk', curve([(0, 0, 0), (.03, .01, h * .3), (-.02, 0, h * .55), (.02, 0, h * .8)], 20), np.linspace(.065, .035, 20), pbr('bark', 'wood', '#5a3f2c', '#8a6848', 1, 1), g); n = 5200; c = np.array([(0, 0, h), (.32, .1, h - .18), (-.30, 0, h - .12), (.05, -.28, h - .1), (.02, .25, h + .1), (-.1, -.05, h + .28)]); r = np.array([.44, .33, .33, .32, .34, .30]); k = rng.integers(0, 6, n); d = rng.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; p = c[k] + d * (r[k] * rng.uniform(.72, 1.05, n))[:, None]; u = np.cross(d, rng.normal(size=(n, 3))); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(d, u) * .6 + d * .35; s = rng.uniform(.028, .048, n)[:, None]; v = np.stack([p - u * s, p - w * s * .6, p + u * s, p + w * s * .6], 1).reshape(-1, 3); m = pbr('leaf', 'plaster', '#4d7a30', '#9db24a', 2, .1, .6); obj('leaves', v, np.arange(n * 4).reshape(-1, 4), m, parent=g)
def lamp_post(x, y):
    m = solid('iron', '#2b3a42', .4, .6); tube('post', [(x, y, 0), (x, y, 1.0), (x, y, 2.1)], [.030, .022, .018], m, n=16); ball('foot', (x, y, .05), V(.07, .07, .06), m); ball('globe', (x, y, 2.20), .10, glow('globe', '#ffe2ae', 3.)); ball('hat', (x, y, 2.30), V(.09, .09, .035), m)
