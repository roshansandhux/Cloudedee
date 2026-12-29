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
    n = int(round(k * 21)); rg = np.random.default_rng(3); bl, gd, wh = solid('blk', '#22222a', .5), brass(), solid('china', '#f7f3ea', .2, coat=.6)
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
