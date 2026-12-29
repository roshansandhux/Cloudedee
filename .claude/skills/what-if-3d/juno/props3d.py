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
