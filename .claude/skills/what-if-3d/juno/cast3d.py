"""The other people of Juno's world, built from the same parts. person(name, pose, face, turn, loc)"""
from juno import *
from juno import _M
def strands(col, scale=1):
    n = 'hair' + col
    if n in _M: return _M[n]
    m, t, b, N = nodes(n); L = t.links.new; at = N('Attribute', attribute_name='rest'); w = N('TexNoise', Scale=1, Detail=4, Roughness=.6); mp = N('Mapping'); mp.inputs['Scale'].default_value = (70 * scale, 70 * scale, 9 * scale); L(at.outputs['Vector'], mp.inputs['Vector']); L(mp.outputs[0], w.inputs['Vector']); r = N('ValToRGB'); c = lin(col); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[0].color = tuple(x * .55 for x in c[:3]) + (1,); r.color_ramp.elements[1].position = .72; r.color_ramp.elements[1].color = tuple(min(1, x * 1.35 + .01) for x in c[:3]) + (1,); L(w.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs['Base Color']); bp = N('Bump', Strength=.55, Distance=.006); L(w.outputs[0], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal']); b.inputs['Roughness'].default_value = .5; b.inputs['Sheen Weight'].default_value = .2; _M[n] = m; return m
def ears_nose(g, lk, nose=.020):
    s_ = skin(lk['skin'])
    for s in (-1, 1): ball('ear', (s * .184, .010, -.030), V(.018, .030, .036), s_, g, (0, 0, s * -.35), 24); ball('earin', (s * .196, -.004, -.030), V(.008, .017, .022), solid('earin' + lk['skin'], lk['blush'], .7), g, (0, 0, s * -.35), 16)
    ball('nose', onhead(0, -.066, .008), V(nose, nose * .9, nose * .85), s_, g, seg_=28)
    for s in (-1, 1): patch('cheek', circ((s * .118, -.092), (.020, .013), 40), .0003, solid('cheek' + lk['skin'], lk['blush'], .9), g, .0004)
def shell(g, name, mat, front, thick=.026, extra=None, lo=(-.26, -.24, -.24), hi=(.26, .30, .30), wave=(.004, 26)):
    """hair as a thick shell round the head. front(x, z, y) > 0 where there is hair"""
    def fn(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2]; R = np.linalg.norm(p, axis=-1); th = np.arctan2(x, -y); d = np.abs(R - HR - thick * .4) - thick * .62; d = d + wave[0] * np.sin(th * wave[1] + 3 * z / HR); d = -smin(-d, front(x, z, y), .016)
        return extra(p, d) if extra else d
    v, f = mesh_of(fn, lo, hi, .005); return obj(name, relax(v, f), f, mat, parent=g)
def hair_leo(g, lk):   # a big cloud of ginger curls
    ears_nose(g, lk, .019); m = strands(lk['haircol'], 1.2); rng = np.random.default_rng(3); P = []
    for i in range(150):
        k = (i + .5) / 150; z = 1 - k * 1.42; a = i * 2.39996; r = math.sqrt(max(0, 1 - z * z)); q = V(r * math.cos(a), r * math.sin(a), z)
        if q[1] < -.25 and q[2] < .52 + .10 * math.sin(q[0] * 9): continue
        if q[2] < -.05 and q[1] < .10: continue
        P.append((q * (HR + .016), rng.uniform(.030, .040)))
    def fn(p):
        d = np.linalg.norm(p, axis=-1) - HR - .012; d = np.maximum(d, -(p[..., 2] - np.where(p[..., 1] < -.03, .105, -.02)))
        for c, r in P: d = smin(d, np.linalg.norm(p - c, axis=-1) - r, .007)
        return d
    v, f = mesh_of(fn, (-.27, -.27, -.09), (.27, .27, .28), .0055); obj('curls', relax(v, f, 1), f, m, parent=g)
    for s in (-1, 1): [patch('freckle', circ((s * (.118 + dx), -.082 + dz), .0032, 12), .0008, solid('freckle', '#c0764a', .9), g, .0003) for dx, dz in ((-.012, .004), (.004, .010), (.012, -.003))]
def hair_mum(g, lk):   # smooth parting and a high ponytail
    ears_nose(g, lk, .017); m = strands(lk['haircol']); part = lambda x: np.where(x < .055, .128 - 3.4 * (.055 - x) ** 2, .128 - 9.0 * (x - .055) ** 2); line = lambda x, z, y: np.where(y < -.035, z - np.where(np.abs(x) > .150, -.12, part(x)), z + .13)
    def tail(p, d):
        c = curve([(.06, .16, .160), (.150, .215, .205), (.245, .225, .130), (.275, .205, .000), (.235, .180, -.140)], 9)
        for i in range(8): d = smin(d, bone(p, c[i], c[i + 1], (.030, .050, .060, .064, .062, .054, .042, .026)[i], (.050, .060, .064, .062, .054, .042, .026, .010)[i]) + .0025 * np.sin(np.arctan2(p[..., 0], p[..., 1] - .20) * 9), .012)
        return d
    shell(g, 'hair', m, line, .028, tail, (-.24, -.24, -.24), (.38, .34, .31), (.0022, 34)); a = np.linspace(0, 2 * np.pi, 30, endpoint=False); tube('scrunchie', np.stack([.088 + .026 * np.sin(a), .178 + .042 * np.cos(a), .178 - .036 * np.sin(a)], 1), .016, cloth('scr', '#e2574c', bump=.4), g, 12, True)
    for s in (-1, 1): ball('earring', (s * .200, -.006, -.072), .010, solid('gold', '#e0a83a', .25, 1), g, seg_=16)
def moustache(g, m, w=.085, h=.030, z0=-.098, droop=.018):
    def fn(p):
        d = 9.
        for s in (-1, 1): c = [V(*onhead(x * s, z, .010)) for x, z in ((.004, z0), (w * .5, z0 - .002), (w, z0 - droop))]; d = smin(d, smin(bone(p, c[0], c[1], h * .62, h * .55), bone(p, c[1], c[2], h * .55, h * .16), .01), .006)
        return d + .0014 * np.sin(p[..., 0] * 320)
    v, f = mesh_of(fn, (-.13, -.24, -.18), (.13, -.09, -.04), .0036); obj('moustache', relax(v, f), f, m, parent=g)
def hair_dad(g, lk):   # short sides, a soft wave on top, moustache
    ears_nose(g, lk, .025); m = strands(lk['haircol']); line = lambda x, z, y: np.where(y < -.02, z - (.112 - 5.5 * np.maximum(0, np.abs(x) - .085) ** 1.5 * .55), z + .035 + np.clip(y, 0, .2) * .5)
    def quiff(p, d):
        for i, x in enumerate((-.10, -.055, -.005, .045, .09)): d = smin(d, ell(p, V(x + .012, -.118 + 3 * x * x, .162 + .22 * x - 2.6 * x * x), V(.040, .062, .046)), .012)
        return d
    shell(g, 'hair', m, line, .018, quiff, wave=(.0016, 40)); moustache(g, m)
def glasses(g, r=.066, col='#5a2a3a', chain=False):
    m = solid('frame' + col, col, .3, coat=.6); a = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    for s in (-1, 1): P = np.array([onhead(s * .081 + r * math.cos(x), -E0 + .002 + r * .92 * math.sin(x), .014) for x in a]); tube('rim', P, .0052, m, g, 10, True); tube('temple', [onhead(s * (.081 + r), -E0 + .006, .014), V(s * .186, -.05, -E0 + .012), V(s * .196, .02, -E0 + .010)], .0042, m, g, 8)
    tube('bridge', [onhead(x, -E0 + .010 + .006 * (1 - (x / .016) ** 2), .018) for x in np.linspace(-.016, .016, 7)], .0045, m, g, 8)
def hair_gran(g, lk):   # silver waves and a bun
    ears_nose(g, lk, .021); m = strands(lk['haircol']); line = lambda x, z, y: np.where(y < .0, z - (.062 + .040 * np.clip(1 - np.abs(x) / .17, 0, 1)), z + .085)
    def bun(p, d): q = p - V(0, .055, .235); a = np.arctan2(q[..., 0], q[..., 1]); d = smin(d, np.linalg.norm(q / V(.080, .080, .066), axis=-1) * .070 - .070 + .004 * np.sin(a * 3 + 60 * q[..., 2]), .010); return d
    shell(g, 'hair', m, line, .034, bun, hi=(.26, .30, .33), wave=(.0065, 17)); glasses(g)
    for s in (-1, 1): ball('pearl', (s * .202, -.006, -.070), .011, solid('pearl', '#f5efe6', .2, coat=1), g, seg_=16)
def beard(g, m, thick=.030, zt=-.075):
    def fn(p): x, y, z = p[..., 0], p[..., 1], p[..., 2]; R = np.linalg.norm(p * V(1, 1, .93), axis=-1); d = np.abs(R - HR - thick * .25) - thick * (.55 + .5 * np.clip(-z / HR, 0, 1)); top_ = zt + .085 * np.clip((y + .075) / .07, 0, 1); d = d + .0030 * np.sin(np.arctan2(x, -z) * 30); mouth = ell(p, V(*onhead(.012, -.126)), V(.054, .06, .024)); d = -smin(-d, -(z - top_), .012); d = -smin(-d, .055 - y, .010); return -smin(-d, mouth, .008)
    v, f = mesh_of(fn, (-.25, -.26, -.26), (.25, .10, .06), .005); obj('beard', relax(v, f), f, m, parent=g)
def hair_champ(g, lk): ears_nose(g, lk, .028); m = strands(lk['haircol']); beard(g, m); moustache(g, m, .080, .030, -.094, .012); a = np.linspace(-1.9, 1.9, 60); tube('sweatband', np.stack([(HR + .003) * .93 * np.sin(np.linspace(0, 2 * np.pi, 90, endpoint=False)), -(HR + .003) * .93 * np.cos(np.linspace(0, 2 * np.pi, 90, endpoint=False)), .078 + 0 * np.linspace(0, 1, 90)], 1), .017, cloth('band', '#d8362f', bump=.5), g, 14, True)
def hair_smith(g, lk): ears_nose(g, lk, .026); m = strands(lk['haircol']); line = lambda x, z, y: np.minimum(.055 - z, np.where(y < -.02, -1, z + .09) + 0); shell(g, 'hair', m, line, .017, wave=(.004, 22)); moustache(g, m, .100, .038, -.098, .030); glasses(g, .062, '#33302e')
def uniform(root, lk, U, wx, wy, at):   # badge and pocket of "Bennett Moving"
    c = [at(x, z, .009) for x, z in ((-.090, .565), (-.030, .568), (-.030, .520), (-.090, .517))]; m = solid('badge', '#fbf3e0', .6); tube('badgeline', np.array(c), .0030, cloth('bl', '#e2574c', kind='plain'), root, 8, True); obj('badge', np.array(c), [(3, 2, 1, 0)], m, parent=root)
    for i, w in ((0, .044), (1, .030)): tube('text', [at(-.082 + x * w, .549 - i * .014, .0115) for x in (0, .5, 1)], .0026, solid('badgetext', '#2b6f73', .7), root, 6)
def belt(root, lk, U, wx, wy, at):
    P = np.array([[(.166 * wx + .006 * e) * math.cos(a), (.141 * wy + .006 * e) * math.sin(a), 0] for e in (1,) for a in np.linspace(0, 2 * np.pi, 120, endpoint=False)]); Z = np.linspace(.375, .440, 9); Q = np.stack([P + V(0, 0, z + U) for z in Z], 1); o = obj('belt', Q.reshape(-1, 3), grid(Q, 120, 9, True), cloth('leather', '#6b3a22', kind='plain', bump=.5, sheen=0, rough=.55), parent=root); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .014; m.offset = 1
    y = -.141 * wy - .022; tube('buckle', [(-.034, y, .385 + U), (.034, y, .385 + U), (.034, y, .430 + U), (-.034, y, .430 + U)], .0055, solid('gold', '#e0a83a', .25, 1), root, 10, True)
def apron(root, lk, U, wx, wy, at):
    X = np.linspace(-1, 1, 30); Z = np.linspace(.20, .600, 34); P = np.empty((30, 34, 3))
    for j, z in enumerate(Z):
        w = .115 * wx if z < .46 else np.interp(z, [.46, .50, .600], [.115 * wx, .072, .060])
        for i, x in enumerate(X): q = at(x * w, max(z, .36), .020); P[i, j] = (q[0], q[1] - .010 * (z < .36) * (1 - (z - .2) / .16), z + U)
    o = obj('apron', P.reshape(-1, 3), grid(P, 30, 34), cloth('apron', '#5a4632', kind='twill', bump=.6), parent=root); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .008; m.offset = 0
    for s in (-1, 1): tube('strap', curve([P[0 if s < 0 else -1, -1], V(s * .075, -.085, .655 + U), V(s * .070, .03, .675 + U)], 20), .0085, cloth('apron', '#5a4632'), root, 10)
def cardigan(root, lk, U, wx, wy, at):
    def fn(p): z = p[..., 2]; k = np.clip((.40 + U - z) / (.40 + U - .13), 0, 1); a, b = .160 * wx + .040 * k, .132 * wy + .045 * k; th = np.arctan2(p[..., 1], p[..., 0]); d = (np.sqrt((p[..., 0] / a) ** 2 + (p[..., 1] / b) ** 2) - 1) * np.minimum(a, b) + .006 * k * np.sin(th * 16); return np.maximum(np.maximum(d, z - .40 - U), .125 - z)
    v, f = mesh_of(fn, (-.26, -.24, .10), (.26, .24, .42 + U), .005); obj('skirt', relax(v, f), f, cloth('skirt', '#7a3d62', bump=.6), parent=root); m = solid('button', '#f5efe6', .3, coat=.6)
    for i in range(4): c = at(0, .600 - .062 * i, .004); ball('knopf', c, V(.011, .006, .011), m, root, seg_=18)
    P = [at(math.cos(a) * .060, .628 + .022 * math.sin(a) - .010, .010) for a in np.linspace(math.pi, 2 * math.pi, 15)]; [ball('bead', q, .0085, solid('pearl', '#f5efe6', .2, coat=1), root, seg_=14) for q in P]
def cap_hair(g, lk, col, badge=False):   # flat cap (old man) or peaked cap (guard)
    ears_nose(g, lk, .024); m = strands(lk['haircol']); shell(g, 'hair', m, lambda x, z, y: np.minimum(.075 - z, np.where(y < -.03, -1, z + .10)), .015, wave=(.003, 24)); f = cloth('cap' + col, col, kind='twill', bump=.6)
    def fn(p): q = p - V(0, .0, .118); d = ell(q, V(0, .006, .02), V(.235, .235, .085 if not badge else .10)); d = np.maximum(d, -(q[..., 2] + .012)); return smin(d, ell(p, V(0, -.215, .108), V(.135, .085, .013)), .012)
    v, k = mesh_of(fn, (-.27, -.33, .06), (.27, .27, .27), .005); obj('cap', relax(v, k), k, f, parent=g)
    if badge: ball('badge', (0, -.232, .172), V(.030, .010, .034), solid('gold', '#e0a83a', .25, 1), g, seg_=24)
def hair_old(g, lk): cap_hair(g, lk, '#7a6a52'); m = strands(lk['haircol']); moustache(g, m, .080, .034, -.098, .020)
def hair_guard(g, lk): cap_hair(g, lk, '#2b3350', True)
def hair_bob(g, lk):   # round bob with a fringe
    ears_nose(g, lk, .017); m = strands(lk['haircol']); shell(g, 'hair', m, lambda x, z, y: np.where(y < -.045, z - np.where(np.abs(x) > .155, -.17, .096 + .010 * np.cos(x * 30)), z + .17), .034, hi=(.26, .30, .27), wave=(.0022, 30))
def hair_host(g, lk):   # very big, very neat television hair
    ears_nose(g, lk, .022); m = strands(lk['haircol'])
    def big(p, d): return smin(d, ell(p, V(.03, -.070, .205), V(.155, .120, .070)), .03)
    shell(g, 'hair', m, lambda x, z, y: np.where(y < -.02, z - (.112 + .3 * x), z + .05), .026, big, hi=(.27, .30, .33), wave=(.0022, 36))
def tie(root, lk, U, wx, wy, at): m = cloth('tie', '#d8362f', kind='plain', bump=.3); P = np.array([[at(x * w, z, .012) for x in np.linspace(-1, 1, 7)] for z, w in ((.628, .012), (.612, .017), (.600, .012), (.52, .022), (.45, .026), (.425, .003))]); o = obj('tie', P.reshape(-1, 3), grid(P, 6, 7), m, parent=root); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .010; q.offset = 0
PEOPLE = {
 'juno':  {},
 'kid':   dict(size=.66, leg=-.02),
 'baby':  dict(size=.46, leg=-.06),
 'leo':   dict(skin='#f0bd95', blush='#e08f74', haircol='#c2531f', brow='#8f3a14', hair=hair_leo, col='#3f9a6b', rib='#f2e6c8', legs='#8a6a48', legrib='#6f5439', string='#f2e6c8', shoes=('#f2ede2', '#2f6f50', '#e2574c'), wx=.92, wy=.94, arm=.92, leg=.12),
 'mum':   dict(skin='#eab48c', blush='#dc8468', haircol='#5b3220', brow='#4a2617', lash=1, hair=hair_mum, top='polo', col='#2f8d8f', rib='#1f6e72', legs='#33415c', legrib='#28344b', shoes=('#f2ede2', '#e2574c', '#2f8d8f'), wx=.86, wy=.88, arm=.80, leg=.17, extra=uniform),
 'dad':   dict(skin='#e3a57c', blush='#d07a5c', haircol='#3a2519', brow='#2d1c13', hair=hair_dad, top='polo', col='#2f8d8f', rib='#1f6e72', legs='#6d5a45', legrib='#574736', shoes=('#d9c7a8', '#5a4030', '#8a6142'), wx=1.12, wy=1.12, arm=1.02, leg=.20, extra=uniform),
 'grandma': dict(skin='#efc3a0', blush='#e08f74', haircol='#c9c6cf', brow='#9a97a2', lash=1, hair=hair_gran, top='polo', col='#e58aa0', rib='#c96f88', legs='#8d6f7c', legrib='#77596a', shoes=('#f3e6da', '#7a3d62', '#c96f88'), wx=1.02, wy=1.05, arm=.88, leg=.03, extra=cardigan),
 'champ': dict(skin='#c98a5e', blush='#b5674a', haircol='#2a1a14', brow='#20130e', hair=hair_champ, top='tank', col='#d8362f', rib='#a8261f', legs='#26262e', legrib='#1b1b22', shoes=('#e9e6e0', '#26262e', '#d8362f'), wx=1.75, wy=1.40, arm=1.75, leg=.30, extra=belt, size=1.12),
 'oldman': dict(skin='#efc4a2', blush='#dc8c70', haircol='#d5d2d0', brow='#a9a5a3', hair=hair_old, top='polo', col='#9a7b4f', rib='#7d623c', legs='#5a5f52', legrib='#484c42', shoes=('#8a6142', '#4a3223', '#6b4a30'), wx=.95, wy=1.0, arm=.86, leg=.06),
 'cashier': dict(skin='#b97a52', blush='#a35a42', haircol='#241a1c', brow='#1c1416', lash=1, hair=hair_bob, top='tee', col='#e2574c', rib='#b8413a', legs='#33415c', legrib='#28344b', shoes=('#f2ede2', '#33415c', '#e2574c'), wx=.92, wy=.92, arm=.84, leg=.12, extra=apron),
 'guard': dict(skin='#d9a077', blush='#c07458', haircol='#4a3a30', brow='#35281f', hair=hair_guard, top='polo', col='#4a5f8f', rib='#2b3350', legs='#2b3350', legrib='#20273f', shoes=('#3a3a44', '#1f1f28', '#2b2b35'), wx=1.25, wy=1.35, arm=1.0, leg=.18, extra=belt),
 'lady': dict(skin='#f2c9aa', blush='#e08f74', haircol='#d9a94e', brow='#9a7430', lash=1, hair=hair_bob, top='polo', col='#8e6bb0', rib='#6f4f90', legs='#f2ede2', legrib='#d8d0c0', shoes=('#f2ede2', '#6f4f90', '#8e6bb0'), wx=.88, wy=.9, arm=.80, leg=.12),
 'granny96': dict(skin='#ecc2a4', blush='#dc8c70', haircol='#f1eff2', brow='#b9b6bd', lash=1, hair=hair_gran, top='polo', col='#5f8f7a', rib='#47705e', legs='#8d6f7c', legrib='#77596a', shoes=('#f3e6da', '#47705e', '#5f8f7a'), wx=.92, wy=.96, arm=.82, leg=-.04, size=.88, extra=cardigan),
 'host': dict(skin='#e8ae84', blush='#d07a5c', haircol='#4a2a1c', brow='#331c12', hair=hair_host, top='polo', col='#5b2f7a', rib='#43205c', legs='#43205c', legrib='#351849', shoes=('#26262e', '#1b1b22', '#26262e'), wx=1.05, wy=1.0, arm=.94, leg=.22, extra=tie),
 'smith': dict(skin='#eebd98', blush='#dc8c70', haircol='#8f8a86', brow='#6f6a66', hair=hair_smith, top='tee', col='#d9b25c', rib='#b8913f', legs='#4b5567', legrib='#3b4454', shoes=('#8a6142', '#4a3223', '#6b4a30'), wx=1.22, wy=1.30, arm=1.0, leg=.12, extra=apron)}
def person(name, pose='hands', expr='happy', turn=0, loc=(0, 0, 0), headrot=(0, 0, 0), **kw):
    q = dict(PEOPLE[name]); leg = q.pop('leg', .085); return build(pose, expr, leg, turn, loc, headrot, look=q, **kw)
