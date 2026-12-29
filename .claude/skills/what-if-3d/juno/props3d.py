"""Small things of the Juno film, each a function (parent, k) with k = 0..1 for things that move. Units as Juno (1.17 tall)."""
from places import *
from juno import _M
steel = lambda: solid('steel', '#c9ccd2', .25, 1)
brass = lambda: solid('gold', '#e0a83a', .25, 1)
def sandwich(g, k=0):
    br = solid('toast', '#d79a55', .8); [box((0, -.01, z), (.13, .11, h), m, g, .010) for z, h, m in ((.030, .024, br), (.048, .014, solid('salad', '#7fb04a', .6)), (.060, .012, solid('cheese', '#f3c14b', .4)), (.072, .014, solid('ham', '#e58a8a', .5)), (.092, .026, br))]
def key_shape(g, m, bow=1, shaft=(0, .16)):   # points up from its ring at the origin
    a = np.linspace(0, 2 * np.pi, 30, endpoint=False)
    if bow: tube('kring', np.stack([.032 * np.cos(a), 0 * a, -.032 + .032 * np.sin(a)], 1), .010, m, g, 12, True)
    s0, s1 = shaft; tube('kshaft', [(0, 0, s0), (0, 0, (s0 + s1) / 2), (0, 0, s1)], .0095, m, g, 14)
    for z, l in ((.105, .026), (.125, .018), (.145, .028)):
        if s0 < z < s1: box((.012 + l / 2 - .004, 0, z), (l, .010, .012), m, g, .002)
def key(g, k=0): key_shape(g, brass())
def key_broken(g, k=0):   # only the ring and a short jagged piece are left
    key_shape(g, brass(), 1, (0, .062)); ball('jag', (.003, 0, .064), V(.010, .008, .007), steel(), g, seg_=6)
def lock_scene(g, k=0):   # big lock on the frame with a key that turns left, right and breaks: k 0-.35 left, .35-.7 right, then it breaks
    m = solid('lockbody', '#33415c', .35, coat=.6); box((0, 0, 0), (.30, .13, .24), m, g, .035); box((0, -.066, .0), (.22, .012, .16), brass(), g, .02); a = np.linspace(np.pi, 0, 24); tube('shackle', [V(-.095, 0, .10)] + [V(.095 * math.cos(t), 0, .17 + .10 * math.sin(t)) for t in a] + [V(.095, 0, .10)], .024, steel(), g, 18)
    ball('hole', (0, -.072, -.0), V(.030, .006, .030), solid('dark', '#0c1020', .9), g, seg_=24); a = -38 * min(1, k / .30) if k < .35 else -38 + 76 * min(1, (k - .35) / .30); br = max(0, (k - .75) / .25); h = link(bpy.data.objects.new('kk', None)); h.parent = g; h.rotation_euler = (math.radians(90), math.radians(a), 0); h.location = (0, -.225, 0)
    if br <= 0: f = link(bpy.data.objects.new('kf', None)); f.parent = h; f.rotation_euler = (math.pi, 0, 0); key_shape(f, brass())
    else:
        s = link(bpy.data.objects.new('ks', None)); s.parent = g; tube('stub', [(0, -.07, 0), (0, -.09, 0), (0, -.115, .002)], .0095, brass(), s, 12); f = link(bpy.data.objects.new('kf', None)); f.parent = g; f.location = (.10 * br, -.24 - .10 * br, .12 * br - .34 * br * br); f.rotation_euler = (math.radians(90) + 2.2 * br, br * 2.6, .8 * br); key_shape(f, brass(), 1, (0, .085))
        for i in range(6): t = i * 1.05 + .3; ball('bit', (.12 * br * math.cos(t), -.12 - .10 * br, .12 * br * math.sin(t) - .10 * br * br), .0055, brass(), g, seg_=8)
def glove(g, side=1, col='#f3c21a'):   # a small knitted garden glove, fingers up
    m = cloth('glove' + col, col, kind='twill', scale=1.2, bump=.6); s = side; F = [(-.030, .100, .0125), (-.010, .112, .013), (.011, .108, .013), (.030, .094, .012)]
    def fn(p):
        d = ell(p, V(0, 0, .035), V(.040, .020, .042))
        for x, z, r in F: d = smin(d, bone(p, V(x * .9, 0, .05), V(x * 1.15, -.004, z), r + .002, r), .010)
        return smin(d, bone(p, V(-s * .030, 0, .020), V(-s * .062, -.006, .062), .0145, .0125), .010)
    v, f = mesh_of(fn, [-.09, -.04, -.02], [.09, .04, .14], .0035); obj('glove', relax(v, f), f, m, parent=g); rib('gcuff', V(0, 0, -.035), V(0, 0, .010), (.030, .019), (.034, .021), cloth('gcuff', '#e07b2f', kind='plain', bump=.3), g, 26, .004, .0018)
def gloves(g, k=0):
    for s in (-1, 1): h = link(bpy.data.objects.new('gl', None)); h.parent = g; h.location = (s * .052, 0, 0); h.rotation_euler = (0, s * .16, 0); glove(h, s)
def backpack(g, k=0, col='#25326b'):   # school backpack, front to -Y, stands on z = 0
    m = cloth('pack' + col, col, kind='twill', scale=.8, bump=.5); m2 = cloth('packd', '#1c2550', kind='twill', scale=.8, bump=.5); z_ = solid('zip', '#c9a44a', .35, .8)
    def body(p): d = np.maximum(np.maximum(np.abs(p[..., 0]) - .115, np.abs(p[..., 1]) - .052), np.abs(p[..., 2] - .185) - .125); q = np.stack([np.maximum(np.abs(p[..., 0]) - .115, 0), np.maximum(np.abs(p[..., 1]) - .052, 0), np.maximum(np.abs(p[..., 2] - .185) - .125, 0)], -1); return np.where((q ** 2).sum(-1) > 0, np.sqrt((q ** 2).sum(-1)), d) - .050
    v, f = mesh_of(body, [-.2, -.14, -.02], [.2, .14, .40], .006); obj('pack', relax(v, f), f, m, parent=g); box((0, -.115, .115), (.21, .055, .15), m2, g, .028); box((0, -.108, .275), (.20, .030, .085), m2, g, .020)
    a = np.linspace(-1, 1, 30); tube('zip1', [(x * .092, -.146, .165 + .006 * (1 - x * x)) for x in a], .0045, z_, g, 8); tube('zip2', curve([(-.155, -.02, .20), (-.13, -.03, .335), (0, -.035, .368), (.13, -.03, .335), (.155, -.02, .20)], 40), .0050, z_, g, 8); tube('pull', [(.094, -.150, .165), (.097, -.156, .150), (.098, -.156, .132)], .006, solid('pullc', '#e2574c', .5), g, 8); tube('loop', curve([(-.035, .03, .355), (-.02, .03, .395), (.02, .03, .395), (.035, .03, .355)], 16), .010, m2, g, 10)
    for s in (-1, 1): box((s * .172, -.01, .11), (.045, .09, .13), m2, g, .020)
def pack_gloves(g, k=0): backpack(g); h = link(bpy.data.objects.new('hg', None)); h.parent = g; h.location = (0, -.125, .165); h.rotation_euler = (.10, 0, 0); gloves(h)
def pack_back(g, k=0):   # the backpack on his back: only the straps show from the front
    h = link(bpy.data.objects.new('pb', None)); h.parent = g; h.location = (0, .19, .335); h.rotation_euler = (0, 0, math.pi); backpack(h); m = cloth('packd', '#1c2550', kind='twill', scale=.8, bump=.5)
    for s in (-1, 1): tube('strap', curve([(s * .070, .10, .665), (s * .088, -.02, .680), (s * .100, -.110, .610), (s * .108, -.150, .52), (s * .125, -.135, .43), (s * .150, .02, .385)], 40), .0165, m, g, 12)
def rack_up(g, k=0): r = rack(); r.parent = g; r.location = (0, 0, 1.012); r.rotation_euler = (math.radians(-3), math.radians(4), 0)
def shopping(g, k=0):   # paper bag
    m = cloth('paper', '#c99a62', kind='plain', bump=.4); box((0, 0, .09), (.15, .10, .20), m, g, .012); tube('bread', [(.02, 0, .18), (.03, 0, .27), (.045, 0, .34)], [.022, .027, .014], solid('bread', '#c98a45', .8), g); ball('ap', (-.035, 0, .20), .034, solid('frr', '#d8362f', .4), g, seg_=18); [ball('lf', (x, .02, .22), V(.012, .012, .05), solid('green', '#557f35', .7), g, seg_=10) for x in (-.06, -.01)]
def biscuits(g, k=0): box((0, 0, .035), (.13, .055, .075), solid('bisc', '#e2574c', .35, coat=.6), g, .012); box((0, -.029, .035), (.09, .004, .04), solid('biscl', '#f7efe0', .5), g, .002); ball('bis', (0, -.032, .035), V(.017, .003, .017), solid('toast', '#d79a55', .8), g, seg_=18)
def rack_line(g, k=0): r = rack(); r.parent = g; r.location = (.80, 0, 0); r.rotation_euler = (math.radians(-2), 0, 0)   # carried along its length: the bicycles come in one after the other
def front_shelf(g, k=0):   # a dark shelf close to the camera, things come from behind it
    d = pbr('dark', 'wood', '#5a3423', '#7d4e33', 1, .4, .5); box((0, 0, 1.2), (.09, .5, 2.6), d, g, .01); [box((.55, 0, z), (1.1, .46, .05), d, g, .008) for z in (.35, .85, 1.35, 1.85)]; box((.55, .24, 1.2), (1.1, .03, 2.6), d, g, 0); [ball('padlock', (.16 + .17 * i, -.05, z), V(.055, .04, .06), brass() if i % 2 else steel(), g, seg_=20) for i in range(5) for z in (.45, .95, 1.45)]
def cart(g, k=0):   # shopping cart, front to -Y
    st = steel()
    for z, k_ in ((.34, .80), (.44, .87), (.54, .94), (.66, 1.0)): tube('w', [(-.24 * k_, -.36 * k_, z), (.24 * k_, -.36 * k_, z), (.24 * k_, .36, z), (-.24 * k_, .36, z)], .008 if z < .6 else .013, st, g, 8, True)
    for a_ in np.linspace(-1, 1, 7): [tube('w', [(a_ * .19, y0 * .80, .34), (a_ * .21, y0 * .9, .5), (a_ * .24, y0, .66)], .005, st, g, 6) for y0 in (-.36, .36)]; [tube('w', [(s * .192, a_ * .28, .34), (s * .216, a_ * .32, .5), (s * .24, a_ * .35, .66)], .005, st, g, 6) for s in (-1, 1)]; tube('w', [(a_ * .19, -.28, .34), (a_ * .19, 0, .34), (a_ * .19, .34, .34)], .005, st, g, 6)
    for s in (-1, 1): tube('fr', [(s * .20, .36, .10), (s * .21, .40, .5), (s * .23, .46, .84)], .013, st, g, 10); tube('fb', [(s * .20, -.30, .10), (s * .20, 0, .13), (s * .20, .36, .12)], .012, st, g, 10); [ball('cw', (s * .20, y0, .05), V(.018, .05, .05), solid('tyre', '#1d1d24', .8), g, seg_=16) for y0 in (-.30, .36)]
    tube('ch', [(-.24, .46, .84), (0, .46, .84), (.24, .46, .84)], .021, solid('redk', '#e2574c', .4), g, 12)
def melon(g, k=0): ball('melon', (0, 0, .15), V(.20, .165, .155), pbr('rind', 'plaster', '#2f6b34', '#5c9c4a', 5, .1, .4), g, seg_=48); tube('mstem', [(-.195, 0, .16), (-.215, 0, .175), (-.23, .005, .20)], .010, pbr('bark', 'wood', '#5a3f2c', '#8a6848', 1, 1), g, 8)
def melon_half(g, k=0):   # cut side to -Y
    h = link(bpy.data.objects.new('mh', None)); h.parent = g; h.rotation_euler = (math.radians(80), 0, 0); q = np.linspace(0, 2 * np.pi, 48, endpoint=False); P = np.array([[(.17 * math.cos(b) * math.cos(a), .17 * math.cos(b) * math.sin(a), -.15 * math.sin(b)) for b in np.linspace(0, np.pi / 2, 14)] for a in q]); obj('rind', P.reshape(-1, 3), grid(P, 48, 14, True), pbr('rind', 'plaster', '#2f6b34', '#5c9c4a', 5, .1, .4), parent=h); ball('white', (0, 0, 0), V(.170, .170, .006), solid('rindw', '#e8efc8', .5), h); ball('red', (0, 0, .004), V(.152, .152, .007), solid('flesh', '#e2413c', .35, coat=.4), h); [ball('seed', (.10 * math.cos(a), .10 * math.sin(a), .012), V(.007, .012, .003), solid('ink', INK, .5), h, seg_=10) for a in np.arange(0, 6.2, .6)]
def rubber(g, k=0): ball('rub', (0, 0, 0), .075, solid('rubred', '#e2413c', .35, coat=.3), g, seg_=48); a = np.linspace(0, 2 * np.pi, 60); tube('rubs', np.stack([.0755 * np.cos(a), .0755 * np.sin(a) * .3, .0755 * np.sin(a) * .954], 1)[:-1], .005, solid('rubw', '#f7efe0', .4), g, 8, True)
def rubber_out(g, k=0):   # the same ball, turned inside out
    q = np.linspace(0, 2 * np.pi, 60, endpoint=False); Z = np.linspace(-1.35, 1.0, 26); P = np.array([[((.078 + .012 * math.sin(3 * a + 5 * b) + .006 * math.sin(7 * a)) * math.cos(b) * math.cos(a), (.078 + .012 * math.sin(3 * a + 5 * b)) * math.cos(b) * math.sin(a), .066 * math.sin(b)) for b in Z] for a in q]); o = obj('rout', P.reshape(-1, 3), grid(P, 60, 26, True), solid('rubin', '#f0a6a0', .7), parent=g); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .012; e = P[:, -1]; tube('rrim', e, .010, solid('rubred', '#e2413c', .35, coat=.3), g, 10, True); tube('rval', [(0, 0, .02), (0, -.005, .07), (.01, -.01, .10)], .010, solid('rubw', '#f7efe0', .4), g, 10)
def carton(g, k=0, s=(.34, .30, .26)):   # closed cardboard box, stands on z = 0
    m = pbr('card', 'plaster', '#b98a5a', '#cfa070', 2, .15, .9); x, y, z = s; box((0, 0, z / 2), s, m, g, .010); tp = solid('tape', '#e6cf9a', .3, coat=.4); box((0, 0, z + .0015), (.055, y + .004, .004), tp, g, 0); [box((0, q * (y / 2 + .0015), z - .035), (.055, .004, .07), tp, g, 0) for q in (-1, 1)]; [box((q * .075, -y / 2 - .002, .06), (.045, .003, .045), solid('ink', INK, .5), g, 0) for q in (1,)]
def carton_open(g, k=0):
    m = pbr('card', 'plaster', '#b98a5a', '#cfa070', 2, .15, .9); x, y, z = .36, .32, .26; box((0, 0, .008), (x, y, .016), m, g, .002); [box((s * x / 2, 0, z / 2), (.012, y, z), m, g, .002) for s in (-1, 1)]; [box((0, s * y / 2, z / 2), (x, .012, z), m, g, .002) for s in (-1, 1)]
    for s in (-1, 1): o = box((s * (x / 2 + .055), 0, z + .035), (.13, y, .010), m, g, .002); o.rotation_euler = (0, s * -.55, 0); o = box((0, s * (y / 2 + .055), z + .035), (x, .13, .010), m, g, .002); o.rotation_euler = (s * .55, 0, 0)
    o = box((0, 0, .17), (.28, .24, .12), cloth('cushp', '#e2574c', bump=.6), g, .055)
def pile(g, k=0):   # everything he has broken: parts drop in one after the other
    ball('tray', (-.05, 0, .004), V(.52, .26, .010), cloth('tray', '#f0d9a8', bump=.6), g, seg_=48); n = int(round(k * 21)); rg = np.random.default_rng(3); bl, gd, wh = solid('blk', '#22222a', .5), brass(), solid('china', '#f7f3ea', .2, coat=.6)
    for i in range(min(6, n)):
        h = link(bpy.data.objects.new('rm', None)); h.parent = g; h.location = (-.42 + .085 * i, -.02 + .05 * (i % 2), .02 + .012 * (i % 3)); h.rotation_euler = (.05 * i, .1 * (i % 3 - 1), rg.uniform(-.7, .7)); box((0, .045, 0), (.052, .075, .022), bl, h, .008); o = box((.012, -.045, .004), (.052, .070, .022), bl, h, .008); o.rotation_euler = (.1, 0, .35); [ball('bt', (-.012 + .012 * a, .03 + .018 * b, .013), .0045, solid('btc' + c, c, .4), h, seg_=8) for a in range(3) for b, c in enumerate(('#e2574c', '#f7efe0', '#54d0e0'))]
    for i in range(max(0, min(14, n - 6))): h = link(bpy.data.objects.new('hd', None)); h.parent = g; h.location = (.16 + .055 * (i % 5) + rg.uniform(-.01, .01), -.06 + .055 * (i // 5), .02 + .016 * (i // 5)); h.rotation_euler = (0, 0, rg.uniform(-1.4, 1.4)); tube('hnd', curve([(-.034, 0, 0), (-.026, -.004, .022), (.026, -.004, .022), (.034, 0, 0)], 14), .0065, gd, h, 10)
    if n > 20: h = link(bpy.data.objects.new('ts', None)); h.parent = g; h.location = (0, .16, .20); h.rotation_euler = (1.25, 0, .1); a = np.linspace(.25, 2 * np.pi - .55, 50); tube('seat', np.stack([.155 * np.sin(a), .185 * np.cos(a), 0 * a], 1), .032, wh, h, 14)
def cart_load(g, k=0):   # seventeen bags, three water containers and the cart, all carried at once
    c = link(bpy.data.objects.new('cc', None)); c.parent = g; c.scale = (1.25,) * 3; c.location = (0, 0, .02); cart(c); rg = np.random.default_rng(6); wt = solid('water', '#7fc4e8', .1, coat=1)
    for i in range(3): b = link(bpy.data.objects.new('wb', None)); b.parent = g; b.location = (-.18 + .18 * i, .06, 1.10); ball('can', (0, 0, 0), V(.085, .085, .13), wt, b); tube('cap', [(0, 0, .12), (0, 0, .15), (0, 0, .17)], .028, solid('capb', '#2f6fd0', .4), b)
    for i in range(17): b = link(bpy.data.objects.new('bg', None)); b.parent = g; b.location = (rg.uniform(-.24, .24) if i < 9 else (-1) ** i * rg.uniform(.30, .40), rg.uniform(-.28, .25), (.50 + .16 * (i // 3)) if i < 9 else rg.uniform(.45, .85)); b.rotation_euler = (rg.uniform(-.2, .2), rg.uniform(-.25, .25), rg.uniform(-1, 1)); b.scale = (.85,) * 3; shopping(b)
def kitchen_door(g, k=0): m = solid('doorw', '#f0e6d6', .45, coat=.3); box((0, 0, 1.1), (.80, .06, 2.2), m, g, .012); [box((0, -.035, z), (.56, .02, .80), solid('doorw2', '#e2d6c2', .5), g, .012) for z in (.55, 1.55)]; ball('knob', (.31, -.07, 1.02), .035, brass(), g, seg_=20)
def stickers(g, k=0):   # a roll of red stickers
    m = solid('paper', '#f7efe0', .6); a = np.linspace(0, 2 * np.pi, 40, endpoint=False); tube('roll', np.stack([.045 * np.cos(a), 0 * a, .045 * np.sin(a)], 1), .018, m, g, 10, True); [ball('st', (.045 * math.cos(b), -.020, .045 * math.sin(b)), V(.013, .004, .013), solid('stick', '#e2342c', .4, coat=.5), g, seg_=16) for b in np.arange(0, 6.2, .9)]
def sticker(g, k=0): ball('st', (0, 0, 0), V(.050, .008, .050), solid('stick', '#e2342c', .4, coat=.5), g, seg_=32); text('!', (0, -.010, 0), .07, solid('signtext#fbf3e0', '#fbf3e0', .5), g)
def telly(g, k=0): box((0, 0, .42), (.95, .10, .62), solid('tvb', '#22222a', .35), g, .03); box((0, -.055, .43), (.86, .01, .52), solid('tvs', '#4a6a7a', .08, coat=1), g, 0); box((0, 0, .06), (.40, .26, .05), solid('tvb', '#22222a', .35), g, .01)
def mirror(g, k=0): box((0, 0, .45), (.66, .07, .90), brass(), g, .03); box((0, -.036, .45), (.54, .01, .78), solid('mirr', '#dfeaf0', .03, 1), g, 0)
def dash(g, k=0):   # dashboard and steering wheel, close to the camera
    dk = solid('cardark', '#3a3440', .6); box((.46, -.22, .34), (2.0, .26, .40), dk, g, .08); a = np.linspace(0, 2 * np.pi, 48, endpoint=False); c, t = V(0, .06, .60), math.radians(24); f = lambda x, y: c + V(x, y * math.sin(t), y * math.cos(t))
    tube('sw', np.array([f(.175 * math.cos(b), .175 * math.sin(b)) for b in a]), .019, solid('blk', '#22222a', .5), g, 12, True); [tube('sp', np.array([f(0, 0), f(.09 * math.cos(b), .09 * math.sin(b)), f(.17 * math.cos(b), .17 * math.sin(b))]), .013, solid('blk', '#22222a', .5), g, 10) for b in (0, math.pi, -math.pi / 2)]; ball('hub', c, V(.045, .03, .045), solid('stick', '#e2342c', .4, coat=.5), g, seg_=24)
import juno as _j
from sets3d import seven
def bench(g, k=0):   # school desk with chair, front panel to -Y
    wd, st = pbr('ply', 'wood', '#b58a58', '#d9b07a', 1, .3, .6), solid('schoolb', '#2f8d8f', .4, coat=.3); box((0, -.16, .50), (.80, .40, .04), wd, g, .012); box((0, -.32, .30), (.74, .02, .34), st, g, .01); [tube('dl', [(s * .36, -.16, 0), (s * .36, -.16, .25), (s * .36, -.16, .48)], .018, steel(), g, 10) for s in (-1, 1)]; box((-.18, -.20, .535), (.22, .16, .02), solid('bookr', '#e2574c', .6), g, .004); tube('pen', [(.06, -.22, .53), (.14, -.20, .53), (.22, -.18, .53)], .009, solid('penc', '#f3b10e', .5), g, 8)
def pack8(g, k=0): backpack(g, 0, '#25326b')
SCORES = ['', '327', '46', '87', '88', '89', '328']
def score(g, k=0): seven(SCORES[int(round(k * 6))] or '-' if 0 else (SCORES[int(round(k * 6))] or '0'), (0, 0, 0), .28, glow('num', '#ff5a3c', 5), g)
PH = 7
def phone(g, k=0):   # big phone, screen to -Y: photo 87 | empty | trash | photo again (deleted) | car | video | comments
    n = int(round(k * (PH - 1))); box((0, 0, 0), (.40, .035, .76), solid('phb', '#22222a', .3, coat=.6), g, .05); y = -.020; scr = lambda c: box((0, y, 0), (.36, .006, .70), glow('scr' + c, c, .9), g, .03); T = lambda s, z, h=.05, c='#22222a', x=0: text(s, (x, y - .006, z), h, solid('pt' + c, c, .6), g)
    if n in (0, 3):
        scr('#3a2f68'); box((.0, y - .004, .10), (.30, .004, .36), glow('phot', '#6a5fc0', .8), g, .01); h = link(bpy.data.objects.new('ph', None)); h.parent = g; h.location = (-.06, y - .018, .02); h.scale = (.40, .10, .40); _j.head(h, 'worry', dict(_j.LOOK)); seven('87', (.055, y - .012, .19), .085, glow('num', '#ff5a3c', 5), g); T('LEO', -.16, .045, '#fbf3e0'); [T(s, z, .036, '#fbf3e0') for s, z in ((('87. HA HA HA', -.24),) if n == 0 else (('DELETED PHOTOS', -.24),))]; n == 3 and box((0, y - .006, -.30), (.24, .006, .055), solid('delb', '#e2342c', .5), g, .01)
    elif n in (1, 2): scr('#f2ede2'); T(('NO PHOTOS', 'DELETED')[n - 1], .05, .055); box((0, y - .006, -.10), (.09, .006, .11), solid('trash', '#8a8a96', .5), g, .012); box((0, y - .006, -.03), (.12, .006, .018), solid('trash', '#8a8a96', .5), g, .004)
    elif n == 4: scr('#f2ede2'); T('SMALL CAR', .24, .050); T('WEIGHT', -.14, .040); T('2,400 KG', -.23, .068, '#e2342c'); box((0, y - .006, .05), (.24, .006, .07), solid('ccar', '#e2574c', .4), g, .02); box((-.01, y - .006, .10), (.14, .006, .06), solid('ccar', '#e2574c', .4), g, .02); [ball('cw', (s * .07, y - .010, .01), V(.026, .006, .026), solid('blk', '#22222a', .5), g, seg_=20) for s in (-1, 1)]
    elif n == 5: scr('#22222a'); box((0, y - .005, .16), (.33, .004, .22), glow('vid', '#d9a866', .8), g, .01); ball('bull', (0, y - .010, .16), V(.07, .006, .045), solid('bcol', '#f3b10e', .5), g, seg_=20); T('3,000,000 VIEWS', -.03, .040, '#fbf3e0'); [T(s, z, .026, '#fbf3e0') for s, z in (('MY FRIEND SCORED', .015), )]; [T(s, z, .027, '#fbf3e0') for s, z in (('IS THE BULLDOZER PLASTIC?', -.11), ('WHERE IS THE HOODIE FROM?', -.17))]
    else: scr('#22222a'); T('STRONGEST MAN', .10, .040, '#ffd35c'); T('IN THE WORLD:', .045, .036, '#ffd35c'); [T(s, z, .034, '#fbf3e0') for s, z in (('I WILL COME', -.04), ('AND LIFT WHATEVER', -.09), ('HE IS LIFTING.', -.14))]
def mitts(g, k=0): ball('mitt', (0, -.01, .03), V(.058, .042, .078), cloth('mitt', '#e2574c', bump=.8), g, seg_=32); ball('mth', (.055, -.01, .015), V(.020, .022, .034), cloth('mitt', '#e2574c', bump=.8), g, seg_=20); box((0, -.01, -.040), (.090, .075, .022), solid('mcuff', '#f7efe0', .7), g, .008)
def baggy(g, k=0): m = solid('bagg', '#dff1f7', .12, coat=1); box((0, -.01, .035), (.13, .030, .15), m, g, .014); box((0, -.01, -.040), (.105, .050, .010), solid('zipb', '#3f8fd0', .3), g, .003)
def flowerpot(g, k=0): st = pbr('concp', 'plaster', '#9a948c', '#b9b2a8', 3, .5, .9); q = np.linspace(0, 2 * np.pi, 8, endpoint=False); box((0, 0, .17), (.62, .40, .34), st, g, .03); box((0, 0, .35), (.68, .46, .05), st, g, .015); rg = np.random.default_rng(1); [(ball('lf', (rg.uniform(-.26, .26), rg.uniform(-.15, .15), rg.uniform(.42, .52)), .075, solid('green', '#557f35', .7), g, seg_=12), ball('fl', (rg.uniform(-.27, .27), rg.uniform(-.18, .05), rg.uniform(.50, .60)), .042, solid('fl' + str(i % 3), ('#e2574c', '#f3b10e', '#e58aa0')[i % 3], .6), g, seg_=12)) for i in range(14)]
def motorbike(g, k=0):   # seen from its side
    rb, st, rd = solid('tyre', '#1d1d24', .8), steel(), solid('mred', '#d8362f', .25, coat=.9); a = np.linspace(0, 2 * np.pi, 32, endpoint=False)
    for x in (-.42, .42): tube('mw', np.stack([x + .17 * np.cos(a), 0 * a, .21 + .17 * np.sin(a)], 1), .042, rb, g, 12, True); ball('mh', (x, 0, .21), V(.07, .035, .07), st, g, seg_=20)
    ball('tank', (.06, 0, .56), V(.21, .10, .105), rd, g, seg_=32); box((-.24, 0, .52), (.36, .17, .07), solid('mseat', '#2b2430', .6), g, .03); box((.0, 0, .30), (.28, .16, .22), st, g, .04); tube('fork', [(.42, 0, .21), (.35, 0, .46), (.28, 0, .72)], .022, st, g); tube('bar', [(.24, -.20, .76), (.28, 0, .73), (.24, .20, .76)], .016, solid('blk', '#22222a', .5), g); ball('mlamp', (.38, 0, .62), V(.05, .07, .07), solid('lamp', '#f6eac0', .2, coat=1), g, seg_=20); tube('exh', [(.05, -.10, .20), (-.25, -.11, .19), (-.60, -.11, .24)], .030, st, g); ball('mud', (-.44, 0, .43), V(.17, .07, .05), rd, g, seg_=24)
def bigfridge(g, k=0): st = pbr('ssteel', 'plaster', '#b8bdc6', '#cfd4dc', 1, .05, .3); box((0, 0, .60), (1.15, .60, 1.20), st, g, .03); [box((s * .285, -.305, .60), (.54, .02, 1.10), solid('fdr', '#d6dae2', .22, .8), g, .012) for s in (-1, 1)]; [tube('fhd', [(s * .06, -.345, .40), (s * .06, -.350, .60), (s * .06, -.345, .80)], .016, solid('blk', '#22222a', .5), g) for s in (-1, 1)]; text('FRESH FOOD', (0, -.322, 1.06), .10, solid('ptx', '#2f8d8f', .5), g)
def bin_(g, k=0): pass
W_ = ['0', '2463', '63']
def scale_sign(g, k=0): box((0, .03, .70), (.90, .10, .42), solid('blk', '#22222a', .5), g, .03); seven(W_[int(round(k * 2))], (-.06, -.03, .73), .19, glow('num', '#ff5a3c', 5), g); text('KG', (.345, -.03, .58), .075, solid('signtext#fbf3e0', '#fbf3e0', .5), g); [tube('pl', [(s * .3, .03, 0), (s * .3, .03, .25), (s * .3, .03, .5)], .025, steel(), g) for s in (-1, 1)]
def pack_on(g, k=0, x=-.22): h = link(bpy.data.objects.new('po', None)); h.parent = g; h.location = (0, .24, .30); h.rotation_euler = (0, 0, math.pi); h.scale = (.95,) * 3; backpack(h)   # the whole backpack on his back
def pack_plates(g, k=0):   # the little compartment is open: metal plates with stickers
    backpack(g); ir = solid('ironb', '#3a3d4a', .32, .85); [(box((0, -.17 - .012 * i, .075 + .036 * i), (.25, .030, .032), ir, g, .004), text(str(8 + i), (-.085, -.190 - .012 * i, .075 + .036 * i), .026, solid('stk', '#f7e27a', .6), g)) for i in range(int(round(1 + k * 7)))]
def note(g, k=0): box((0, 0, 0), (.84, .008, .48), solid('notep', '#f7e9a8', .8), g, .004); [text(s, (0, -.008, z), .062, solid('inkb', '#2b3a8a', .7), g) for s, z in (('ADD ANOTHER PLATE', .08), ('AFTER THE HOLIDAYS', -.02))]; text('MUM  X', (.17, -.008, -.13), .055, solid('inkb', '#2b3a8a', .7), g)
def plate(g, k=0): box((0, 0, 0), (.36, .05, .24), solid('ironb', '#3a3d4a', .32, .85), g, .012); text('15 YEARS', (0, -.030, 0), .05, solid('stk', '#f7e27a', .6), g)
def extinguisher(g, k=0): r = solid('extr', '#d8362f', .25, coat=.9); tube('ex', [(0, 0, -.12), (0, 0, .0), (0, 0, .12)], .055, r, g, 24); ball('ext', (0, 0, .12), V(.055, .055, .045), r, g, seg_=24); tube('exn', [(0, 0, .15), (0, -.02, .19), (0, -.09, .19)], .014, solid('blk', '#22222a', .5), g, 10); box((0, -.056, 0), (.06, .004, .07), solid('exl', '#fbf3e0', .6), g, 0)
def table_gloves(g, k=0): h = link(bpy.data.objects.new('tg', None)); h.parent = g; h.location = (-.14, -.02, .03); h.rotation_euler = (-1.45, 0, .2); h.scale = (1.3,) * 3; gloves(h); q = link(bpy.data.objects.new('tp', None)); q.parent = g; q.location = (.20, 0, .03); q.rotation_euler = (-1.40, 0, -.15); q.scale = (.85,) * 3; (plate(q) if k > .5 else None)
def pot(g, k=0): st = steel(); box((0, 0, -.05), (1.1, .5, .06), solid('stv', '#33333c', .4), g, .01); a = np.linspace(0, 2 * np.pi, 40, endpoint=False); tube('pot', [(0, 0, 0), (0, 0, .09), (0, 0, .18)], .15, solid('potr', '#e2574c', .3, coat=.6), g, 32); ball('soup', (0, 0, .18), V(.135, .135, .012), solid('soup', '#f0a03a', .3, coat=.5), g, seg_=32); tube('spn', [(.02, 0, .18), (.09, -.03, .32), (.16, -.06, .46)], .012, pbr('ply', 'wood', '#b58a58', '#d9b07a', 1, .3, .6), g, 8)
def tinypack(g, k=0):   # green backpack with a dinosaur
    backpack(g, 0, '#6fa043'); d = solid('dino', '#f3b10e', .5); ball('dino', (0, -.185, .20), V(.065, .018, .045), d, g, seg_=20); ball('dh', (.055, -.190, .245), V(.034, .018, .028), d, g, seg_=16); ball('de', (.066, -.208, .252), .006, solid('blk', '#22222a', .5), g, seg_=8); [box((-.03 + .04 * i, -.190, .155), (.018, .012, .035), d, g, .004) for i in range(2)]
def carprop(g, k=0, col='#d8362f'):
    from sets3d import car
    h = car(col, g); h.rotation_euler = (0, 0, math.pi / 2)
def van_up(g, k=0):
    from places_film import truck
    t = truck('FAST PARCELS', col='#8e6bb0'); t.parent = g; t.scale = (.62,) * 3; t.rotation_euler = (0, 0, .0)
def dozer(g, k=0):   # yellow bulldozer from its side
    y, dk, st = solid('dozy', '#f0b01e', .4, coat=.4), solid('dozd', '#33333c', .7), steel()
    for s in (-1, 1): box((0, s * .48, .22), (1.75, .28, .40), dk, g, .18); [ball('dw', (-.62 + .31 * i, s * .63, .22), V(.12, .03, .12), y, g, seg_=20) for i in range(5)]
    box((.25, 0, .62), (1.05, .72, .46), y, g, .06); box((-.42, 0, .92), (.62, .74, .95), y, g, .05); box((-.42, -.375, 1.08), (.46, .02, .46), solid('glass', '#6e8a96', .08, coat=1), g, .01); box((-.42, 0, 1.43), (.72, .84, .07), dk, g, .02); tube('dex', [(.45, .15, .84), (.45, .15, 1.05), (.45, .15, 1.25)], .035, dk, g)
    box((1.18, 0, .36), (.10, 1.45, .66), st, g, .03); [tube('da', [(.2, s * .52, .30), (.7, s * .52, .34), (1.14, s * .52, .34)], .045, y, g) for s in (-1, 1)]; text('28 T', (.28, -.372, .64), .20, solid('blk', '#22222a', .5), g)
def sofa_p(g, k=0): sf = cloth('sofap', '#e2574c', bump=.6); box((0, 0, .22), (1.70, .58, .26), sf, g, .08); box((0, .22, .52), (1.70, .20, .56), sf, g, .09); [box((s * .86, 0, .36), (.20, .62, .44), sf, g, .08) for s in (-1, 1)]; [ball('sfst', (-.5 + i * .5, -.30, .22), V(.05, .008, .05), solid('stick', '#e2342c', .4, coat=.5), g, seg_=20) for i in ()]
def rope(g, k=0): x = np.linspace(-3.2, 3.2, 60); tube('rope', np.stack([x, 0 * x, .012 * np.sin(x * 2)], 1), .026, cloth('rope', '#d9b98a', kind='twill', scale=.6, bump=1), g, 12); ball('knot', (0, 0, 0), V(.05, .045, .05), solid('stick', '#e2342c', .4, coat=.5), g, seg_=20)
def mic(g, k=0): tube('micb', [(0, 0, -.06), (0, 0, .0), (0, -.01, .07)], .016, solid('blk', '#22222a', .5), g); ball('mich', (0, -.012, .10), .034, solid('micg', '#8a8a96', .4, .6), g, seg_=20); box((0, -.012, .055), (.055, .055, .035), solid('stick', '#e2342c', .4, coat=.5), g, .006)
def butterfly(g, k=0):   # k 0..1: wings up and down
    a = .25 + 1.0 * abs(math.sin(k * math.pi)); og = solid('bfo', '#f08a24', .5); b = solid('blk', '#22222a', .5); tube('bb', [(0, -.02, .0), (0, 0, .004), (0, .02, .008)], .005, b, g, 8)
    for s in (-1, 1):
        h = link(bpy.data.objects.new('bw', None)); h.parent = g; h.rotation_euler = (0, -s * a, 0); ball('w1', (s * .040, .010, 0), V(.036, .026, .002), og, h, seg_=20); ball('w2', (s * .030, -.020, 0), V(.025, .020, .002), solid('bfy', '#f3c22e', .5), h, seg_=20); ball('w3', (s * .062, .014, .001), V(.010, .008, .002), solid('mat', '#fbf3e0', .7), h, seg_=10)
def tyre(g, k=0): a = np.linspace(0, 2 * np.pi, 32, endpoint=False); tube('wh', np.stack([.13 * np.cos(a), .13 * np.sin(a), 0 * a + .058], 1), .058, solid('tyre', '#1d1d24', .8), g, 12, True)
def flower(g, k=0): tube('stm', [(0, 0, -.10), (0, 0, 0), (.01, 0, .10)], .006, solid('green', '#557f35', .7), g, 8); [ball('pt', (.01 + .026 * math.cos(b), -.004, .11 + .026 * math.sin(b)), V(.017, .008, .017), solid('fl2', '#e58aa0', .6), g, seg_=12) for b in np.arange(0, 6.2, 1.05)]; ball('pc', (.01, -.010, .11), .014, solid('fl1', '#f3b10e', .6), g, seg_=12)
def handbag(g, k=0): box((0, 0, 0), (.20, .09, .15), solid('hbag', '#7a3d62', .45, coat=.3), g, .03); a = np.linspace(0, np.pi, 20); tube('hbh', np.stack([.06 * np.cos(a), 0 * a, .075 + .07 * np.sin(a)], 1), .008, solid('hbag', '#7a3d62', .45, coat=.3), g, 8); ball('hbc', (0, -.048, .03), .012, brass(), g, seg_=12)
def pinkgloves(g, k=0): [glove(link_(g, (s * .055, 0, 0), .55), s, '#f07aa8') for s in (-1, 1)]
def link_(g, loc, sc): h = link(bpy.data.objects.new('lk', None)); h.parent = g; h.location = loc; h.scale = (sc,) * 3; return h
def carton_s(g, k=0): carton(g)
def phone_s(g, k=0): box((0, -.01, .0), (.055, .018, .115), solid('phb', '#22222a', .3, coat=.6), g, .008)
def tower(g, k=0):   # a whole apartment in one trip
    wd = pbr('ply', 'wood', '#b58a58', '#d9b07a', 1, .3, .6); box((0, 0, .03), (1.7, .7, .05), wd, g, .01); h = link_(g, (0, 0, .05), .9); sofa_p(h); q = link_(g, (-.48, .0, .72), .75); bigfridge(q); t = link_(g, (.40, -.05, .74), .9); telly(t); c = link_(g, (.35, 0, 1.36), 1.1); carton(c); c = link_(g, (.05, .02, .74), .8); carton(c); l = link_(g, (.62, .05, 1.36), 1); tube('lmp', [(0, 0, 0), (0, 0, .25), (0, 0, .5)], .015, steel(), l); ball('lsh', (0, 0, .55), V(.14, .14, .11), solid('lshp', '#f3b10e', .6), l)
def desks(g, k=0):
    for i in range(16): bench(link_(g, (-.62 + .42 * (i % 4), .02, .02 + .50 * (i // 4)), .62))
def tractor(g, k=0):
    gn, rb, ye = solid('trg', '#3f9a4b', .35, coat=.6), solid('tyre', '#1d1d24', .8), solid('try', '#f3c22e', .4); a = np.linspace(0, 2 * np.pi, 36, endpoint=False)
    for x, r in ((-.45, .34), (.55, .20)):
        for s in (-1, 1): tube('tw', np.stack([x + (r - .07) * np.cos(a), 0 * a + s * .33, r + (r - .07) * np.sin(a)], 1), .09, rb, g, 12, True); ball('th', (x, s * .36, r), V(r * .42, .05, r * .42), ye, g, seg_=20)
    box((.30, 0, .52), (.95, .40, .34), gn, g, .06); box((-.42, 0, .80), (.56, .50, .10), gn, g, .04); [tube('tp', [(-.66 + .5 * i, s * .22, .82), (-.66 + .5 * i, s * .22, 1.1), (-.66 + .5 * i, s * .22, 1.36)], .018, gn, g) for i in range(2) for s in (-1, 1)]; box((-.42, 0, 1.38), (.66, .56, .06), ye, g, .02); tube('tex', [(.48, .10, .68), (.48, .10, .85), (.48, .10, 1.05)], .025, solid('blk', '#22222a', .5), g)
def planep(g, k=0):
    from sets3d import plane
    p = plane(); p.parent = g
def bigwheel(g, k=0):   # wheel of the airplane, turns with k
    a = np.linspace(0, 2 * np.pi, 48, endpoint=False); h = link_(g, (0, 0, .42), 1); h.rotation_euler = (0, k * math.pi * 2 / 5, 0); st = steel(); [(tube('bwt', np.stack([.30 * np.cos(a), 0 * a + y, .30 * np.sin(a)], 1), .12, solid('tyre', '#1d1d24', .8), h, 14, True), ball('bwh', (0, y - .06, 0), V(.20, .05, .20), st, h, seg_=32), [ball('bwb', (.12 * math.cos(b), y - .115, .12 * math.sin(b)), .022, solid('blk', '#22222a', .5), h, seg_=12) for b in np.arange(0, 6.2, 1.2567)]) for y in (0, .34)]; tube('strut', [(0, .17, .42), (.02, .17, 1.0), (.04, .17, 2.0)], .065, st, g, 20)
METERS = ['1', '10', '50', '90', '95', '100']
def meters(g, k=0): box((0, .03, .62), (1.05, .10, .52), solid('blk', '#22222a', .5), g, .03); seven(METERS[int(round(k * 5))], (-.10, -.03, .64), .28, glow('num', '#ff5a3c', 5), g); text('M', (.38, -.03, .60), .20, solid('signtext#fbf3e0', '#fbf3e0', .5), g); [tube('pl', [(s * .35, .03, 0), (s * .35, .03, .2), (s * .35, .03, .4)], .025, steel(), g) for s in (-1, 1)]
def confetti(g, k=0):   # falls from k 0 to 1
    rg = np.random.default_rng(9); C = ['#e2574c', '#f3b10e', '#2f8d8f', '#fbf3e0', '#7a4fa0', '#e58aa0']
    for i in range(130): z = (rg.uniform(0, 2.6) - k * 1.5) % 2.6; o = box((rg.uniform(-1.9, 1.9) + .05 * math.sin(z * 5 + i), rg.uniform(-.5, .9), z), (.045, .004, .030), solid('cf' + str(i % 6), C[i % 6], .5), g, 0); o.rotation_euler = (rg.uniform(0, 6) + k * 9, rg.uniform(0, 6) + k * 6, rg.uniform(0, 6))
S2 = ['87', '500', '501', '502']
def score2(g, k=0): seven(S2[int(round(k * 3))], (0, 0, 0), .28, glow('num', '#ff5a3c', 5), g)
def cushion(g, k=0): ball('cushion', (0, 0, 0), V(.17, .13, .22), cloth('cush', '#e23a30', kind='plain', bump=.3, rough=.5), g, seg_=48); a = np.linspace(0, 2 * np.pi, 40); tube('cushband', np.stack([.172 * np.cos(a), .132 * np.sin(a), 0 * a], 1)[:-1], .010, solid('machw', '#f5ecd8', .4), g, 10, True)
def hole(g, k=0):   # a hole straight through machine and wall, daylight behind
    a = np.linspace(0, 2 * np.pi, 22, endpoint=False); rg = np.random.default_rng(2); r = 1 + rg.uniform(-.16, .16, 22); P = np.stack([.26 * r * np.cos(a), 0 * a, .30 * r * np.sin(a)], 1); obj('holeo', np.concatenate([P, [[0, 0, 0]]]), [(i, (i + 1) % 22, 22) for i in range(22)], solid('blk', '#22222a', .5), smooth=False, parent=g); Q = P * .80 + V(0, -.004, 0); obj('holed', np.concatenate([Q, [[0, -.004, 0]]]), [(i, (i + 1) % 22, 22) for i in range(22)], glow('dayh', '#bfe2ff', 1.4), smooth=False, parent=g); [tube('crk', [tuple(P[i]), tuple(P[i] * 1.25 + V(.01, 0, .02)), tuple(P[i] * 1.5)], .006, solid('blk', '#22222a', .5), g, 6) for i in range(0, 22, 4)]
def cane(g, k=0): tube('cane', [(0, 0, .02), (0, 0, -.18), (0, 0, -.44)], .014, pbr('dark', 'wood', '#5a3423', '#7d4e33', 1, .4, .5), g, 10); tube('caneh', curve([(0, 0, .02), (0, -.01, .07), (0, -.06, .07), (0, -.07, .03)], 14), .014, pbr('dark', 'wood', '#5a3423', '#7d4e33', 1, .4, .5), g, 10)
def paper_w(g, k=0): pass
def smithcar(g, k=0): carprop(g, 0, '#2f8d8f')
def tape(g, k=0): box((.0, -.02, .02), (.055, .010, .075), solid('tape', '#e6cf9a', .3, coat=.4), g, .003)
def bigphone(g, k=0):   # messages to Mum
    box((0, 0, 0), (.40, .035, .76), solid('phb', '#22222a', .3, coat=.6), g, .05); y = -.020; box((0, y, 0), (.36, .006, .70), glow('scrm', '#f2ede2', .9), g, .03); text('MUM', (0, y - .006, .29), .045, solid('ptm', '#22222a', .6), g); n = int(round(k * 3))
    L = [(('CAN YOU PICK UP', 'THE REFRIGERATOR?'), 'DONE.'), (('DID YOU DELIVER', 'THE SOFA?'), 'YEAH.'), (('ARE YOU COMING', 'HOME FOR DINNER?'), 'BUSY.')]
    for i in range(3):
        if i > n: break
        z = .20 - .215 * i; box((-.012, y - .005, z), (.320, .006, .100), solid('bubm', '#2f7d6a', .7), g, .015); [text(s, (-.012, y - .011, z + .021 - .042 * j), .029, solid('signtext#fbf3e0', '#fbf3e0', .5), g) for j, s in enumerate(L[i][0])]
        if i < n or n == 3 or True: box((.100, y - .005, z - .095), (.130, .006, .060), solid('bubj', '#5b8fd8', .7), g, .015); text(L[i][1], (.100, y - .011, z - .097), .032, solid('signtext#fbf3e0', '#fbf3e0', .5), g)
def cartonw(g, k=0): h = link(bpy.data.objects.new('cw', None)); h.parent = g; h.location = (.04, 0, -.03); h.scale = (1.38, 1.12, 1.12); carton(h)   # wide enough for two people
