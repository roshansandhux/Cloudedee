"""Places of the two heartbeat videos: new ones here, the others come from the older films."""
import math, os, importlib.util
from sets import room, frame, lin, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
SP, GF, GI = _old('sleep-powers'), _old('grandma-future'), _old('grandma-immortal')
C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
text, spot, plant_ = GI.text, GI.spot, SP.plant
def palm(s, x, y, h=5, k=0):
    B = s.tex('wood', '#a5794f', w=.3, h=.12); q = [(x + .5 * (i / 7) ** 2 * (1 if k % 2 else -1), y, h * i / 7) for i in range(8)]; s.tube(q, .13, B); tx, _, tz = q[-1]; s.ball(tx, y, tz, .2, '#7a5230'); [s.ball(tx + .2 * math.cos(i * 2.1), y + .2 * math.sin(i * 2.1), tz - .16, .13, '#8a5a34') for i in range(3)]
    for i in range(11):
        a = i / 11 * 2 * pi + k; L = 1.9 + .3 * (i % 3); P = lambda u, w=0: (tx + math.cos(a) * L * u - math.sin(a) * w, y + math.sin(a) * L * u + math.cos(a) * w, tz + .55 * math.sin(u * 2.2) - 1.15 * u * u); M = s.tex('leaf', '#4f9a4a' if i % 2 else '#6fb35a', '#a8d06a'); s.tube([P(u / 6) for u in range(7)], .03, M)
        for u in range(2, 14):
            for sd in (-1, 1): v = u / 14; w = .5 * math.sin(pi * min(1, v * 1.05) ** .7) + .06; a0, a1 = P(v), P(min(1, v + .1), sd * w); s.tube([a0, ((a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2, (a0[2] + a1[2]) / 2 + .03), (a1[0], a1[1], a1[2] - .14)], .022, M)
def mansion(K, o):   # the dream house: white villa y 13, drive with a round flower bed left, pool right in front (x .6..5.6, y 1.2..6.2). faces -y
    s = K; night = o.get('night'); s.box(0, 25, -.4, 160, 90, .3, s.tex('soil', '#8a9a55'), 0); pool = lambda x, y: .1 < x < 6.1 and .7 < y < 6.8; drive = lambda x, y: x < -.2 and x > -5.4 and y < 10.6 or 9.2 < y < 13
    s.grass(-14, 14, -4, 13, 13000, .11, '#8fbf52', '#cfe37e', skip=lambda x, y: pool(x, y) or drive(x, y)); ST = s.tex('plaster', '#e9d9bd'); s.box(-2.8, 2.3, -.1, 5.0, 14.0, .1, s.tex('cobble', '#d9c2a0', w=.35, h=.35), 0); s.box(0, 11, -.1, 26, 3.4, .1, s.tex('cobble', '#d9c2a0', w=.35, h=.35), 0)
    # pool
    s.box(3.1, .85, -.1, 6.0, .7, .16, ST, .03); s.box(3.1, 6.55, -.1, 6.0, .7, .16, ST, .03); [s.box(x, 3.7, -.1, .6, 5.0, .16, ST, .03) for x in (.4, 5.8)]; s.box(3.1, 3.7, -.32, 5.0, 5.2, .28, s.tex('tile', '#39b6d6', '#5fd0e6', w=.25, h=.25, rough=.05), 0); [s.tube([(5.0 + a, 6.3, -.1), (5.0 + a, 6.3, .7), (5.0 + a, 6.75, .75), (5.0 + a, 6.8, .1)], .03, SP.metal(s)) for a in (-.25, .25)]
    for x, c in ((1.2, 'coral'), (2.7, 'mustard')): s.box(x, 7.7, .28, .8, 1.9, .1, '#ffffff', .04); s.box(x, 7.7, .38, .74, 1.8, .08, s.tex('fabric', c), .04, soft=True); s.box(x, 8.5, .42, .74, .7, .09, s.tex('fabric', c), .04, (.7, 0, 0), True); [s.box(x + a, 7.7 + b, 0, .06, .06, .3, '#ffffff', 0) for a in (-.33, .33) for b in (-.8, .8)]
    s.cone(1.95, 8.2, 1.3, .03, .03, 2.6, 'cream'); s.cone(1.95, 8.2, 2.7, 1.25, .04, .5, s.tex('fabric', 'coral')); s.cone(1.95, 8.2, 2.44, 1.26, 1.25, .05, 'cream')
    # house
    W = s.tex('plaster', '#fff3df'); R = s.tex('tile', '#d0653f', '#e2825a', w=.35, h=.25, rough=.5); GL = s.mat('#ffd890', .2, 3) if night else s.mat('#7fc4d6', .04, coat=1); Y = 13
    s.box(0, Y + 3, 0, 13, 6, 6.6, W, .03); [s.box(a * 8.2, Y + 3.4, 0, 4.4, 5.2, 4.2, W, .03) for a in (-1, 1)]; [s.box(0, Y + 3 + q * 1.75, 7.55, 13.8, 4.0, .2, R, .02, (q * -.5, 0, 0)) for q in (-1, 1)]; s.poly([(-6.5, 6.6), (6.5, 6.6), (6.5, 6.7), (-6.5, 6.7)], W, .1, at=Y); [s.box(a * 8.3, Y + 3.4 + q * 1.4, 4.85, 5.0, 3.2, .18, R, .02, (q * -.45, 0, 0)) for a in (-1, 1) for q in (-1, 1)]
    s.box(0, Y - 1.3, 0, 7.4, 2.8, .3, ST, .03); [s.box(0, Y - 2.9 - i * .34, 0, 4.4, .4, .3 - i * .1, ST, .02) for i in range(1, 3)]; s.box(0, Y - 1.3, 3.5, 7.6, 2.8, .3, '#ffffff', .03)
    for x in (-3.3, -1.7, 1.7, 3.3): s.cone(x, Y - 2.4, 1.9, .2, .17, 3.2, '#ffffff'); s.box(x, Y - 2.4, .3, .55, .55, .18, '#ffffff', .02); s.box(x, Y - 2.4, 3.3, .55, .55, .2, '#ffffff', .02)
    for i in range(25): x = -3.6 + i * .3; s.cone(x, Y - 2.6, 4.12, .045, .045, .64, '#ffffff')
    s.box(0, Y - 2.6, 4.42, 7.5, .14, .1, '#ffffff', .02); s.poly([(-3.9, 6.55), (3.9, 6.55), (0, 8.3)], W, .3, at=Y - .5); [s.box(a * 1.95, Y - .8, 7.38, 4.4, .7, .16, R, .02, (0, a * .42, 0)) for a in (-1, 1)]; s.cone(0, Y - .82, 7.25, .42, .42, .1, 'mustard', (pi / 2, 0, 0)); s.cone(0, Y - .88, 7.25, .32, .32, .1, GL, (pi / 2, 0, 0))
    for a in (-1, 1): s.box(a * .62, Y - .06, .3, 1.16, .12, 2.7, s.tex('wood', '#a85a34', w=1.1, h=.2), .03); s.ball(a * .14, Y - .16, 1.6, .07, s.mat('mustard', .2, metal=1))
    for x, z, w, h in [(-5, .9, 1.5, 2.0), (5, .9, 1.5, 2.0), (-5, 4.2, 1.5, 1.6), (5, 4.2, 1.5, 1.6), (-2.4, 4.0, 1.3, 2.0), (2.4, 4.0, 1.3, 2.0), (0, 4.0, 1.5, 2.2), (-2.5, .9, 1.1, 1.9), (2.5, .9, 1.1, 1.9)]:
        s.box(x, Y - .03, z, w + .24, .1, h + .24, '#ffffff', .02); s.box(x, Y - .08, z + .12, w, .06, h, GL, 0); s.box(x, Y - .13, z + .12, .06, .05, h, '#ffffff', 0); s.box(x, Y - .13, z + .12 + h * .55, w, .05, .06, '#ffffff', 0); [s.box(x + q * (w / 2 + .32), Y - .06, z + .1, .4, .08, h + .04, s.mat('teal', .5), .02) for q in (-1, 1)] if abs(x) > 4 else None
    for a in (-1, 1):
        for x in (7.3, 9.1): s.box(a * x, Y + .75, .9, 1.3, .1, 2.0, '#ffffff', .02); s.box(a * x, Y + .7, 1.0, 1.1, .06, 1.8, GL, 0); s.box(a * x, Y + .66, 1.0, .05, .05, 1.8, '#ffffff', 0)
    # garden
    [s.bush(x, Y - .8, 1.3) for x in (-6.6, -5.2, -4.3, 4.3, 5.2, 6.6)]; [s.bush(-9.3 + i * .0, 1 + i * 1.6, 1.5) for i in range(6)]; [palm(s, *p) for p in ((-6.6, 5.5, 5.4, 0), (7.4, 7.6, 5.8, 1), (-7.2, 10.4, 6.4, 3), (8.8, 2.4, 5.0, 2), (4.6, 10.4, 5.4, 5))]
    for i in range(150): x, y = (s.R.uniform(-6.6, -5.6), s.R.uniform(-3, 9)) if i % 2 else (s.R.uniform(6.4, 8), s.R.uniform(-1, 6)); h = s.R.uniform(.16, .3); s.cone(x, y, h / 2, .006, .006, h, 'olive'); s.cone(x, y, h, .055, .055, .02, ['coral', 'mustard', 'rose', '#ffffff'][i % 4])
    for x in (-5.5, -.1): [(s.cone(x, y, .25, .04, .05, .5, 'ink'), s.ball(x, y, .58, .1, s.mat('#ffe6a8', .3, 14 if night else 1))) for y in (-2, 1.6, 5.2, 8.6)]
    for i in range(12): SP_tree(s, i)
def SP_tree(s, i): s.tree(-22 + i * 4.1, 25 + (i * 7) % 5, 5 + i % 3)
def neon(s, pts, c, r=.035, e=9): s.tube(pts, r, s.mat(c, .3, e))
def hpts(x, y, z, k, n=40):   # outline of a standing heart
    return [(x + k * 16 * math.sin(t) ** 3 / 16, y, z + k * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16) for t in [i / n * 2 * pi for i in range(n + 1)]]
def pcshop(K, o):   # gaming shop: the dream computer on a stand in the middle (0, 1.9), shelves with screens behind, counter right
    s = K; s.ceiling = True; W, D, H = 8.4, 4.2, 3.3; room(s, W, D, H, s.tex('plaster', '#4a3f7d'), s.tex('tile', '#5a4a86', '#6b5a98', w=.8, h=.8, rough=.25), False, win=None); SC = ['#4fd8ff', '#ff6fb0', '#8cff9a', '#ffc24a', '#b18cff']
    for r in range(3):
        z = .75 + r * .72; s.box(-.6, D - .28, z, 6.4, .5, .06, s.tex('wood', '#c98a52', w=1.6, h=.2), .015)
        for i in range(6):
            x = -3.35 + i * 1.1; k = (i * 2 + r * 3) % 5
            if (i + r) % 3 != 2: s.box(x, D - .3, z + .16, .84, .05, .48, 'ink', .02); s.box(x, D - .335, z + .19, .78, .01, .42, s.mat(SC[k], .3, 1.7), 0); s.box(x + .1, D - .345, z + .27, .3, .008, .12, s.mat(SC[(k + 2) % 5], .3, 2.2), 0); s.cone(x, D - .3, z + .11, .03, .03, .12, 'ink'); s.box(x, D - .3, z + .06, .3, .2, .02, 'ink', .008)
            else: [s.box(x - .24 + j * .24, D - .3, z + .06, .2, .2, .34 + .06 * (j % 2), C6[(i + j + r) % 6], .02) for j in range(3)]
    neon(s, [(-3.4, D - .07, 2.98), (2.2, D - .07, 2.98)], '#ff6fb0'); neon(s, [(-3.4, D - .07, 3.08), (2.2, D - .07, 3.08)], '#4fd8ff'); text(s, 'GAMING', -.6, D - .1, 2.86, .0001, 'ink') if 0 else None
    s.box(0, 1.9, 0, 1.9, 1.0, .16, s.mat('#2b2350', .3, coat=1), .05); s.box(0, 1.9, .16, 1.7, .85, .56, s.mat('#3a2f6e', .3, coat=1), .05); neon(s, [(-.95, 1.39, .17), (.95, 1.39, .17)], '#4fd8ff', .02, 12); neon(s, [(-.85, 1.46, .7), (.85, 1.46, .7)], '#ff6fb0', .018, 12)
    s.box(.52, 1.9, .72, .38, .6, .74, s.mat('#f4f2ff', .3, coat=1), .03); s.box(.52, 1.585, .76, .32, .02, .66, s.mat('#1d1738', .15, coat=1), .01); [s.tube([(.52 + .11 * math.cos(a / 14 * 2 * pi), 1.57, .9 + j * .23 + .1 * math.sin(a / 14 * 2 * pi)) for a in range(15)], .014, s.mat(SC[j], .3, 14)) for j in range(3)]
    s.box(-.25, 2.05, .88, 1.05, .05, .6, 'ink', .02); s.box(-.25, 2.02, .91, .99, .01, .54, s.mat('#5a8cff', .3, 1.5), 0); s.poly([(-.6, .95), (-.2, .95), (-.4, 1.25)], s.mat('#ffc24a', .3, 2), .01, at=2.01); s.poly([(-.35, .95), (.1, .95), (-.1, 1.35)], s.mat('#ff6fb0', .3, 2), .01, at=2.008); s.cone(-.25, 2.06, .8, .03, .03, .16, 'ink'); s.box(-.25, 1.62, .72, .7, .2, .035, 'ink', .01); [s.box(-.55 + i * .06, 1.58 + j * .055, .755, .045, .04, .015, s.mat(SC[(i + j) % 5], .3, 2.4), 0) for i in range(11) for j in range(3)]
    s.box(3.1, 2.2, 0, .8, 2.4, 1.0, s.tex('wood', '#d0653f', w=1.2, h=.2), .04); s.box(3.1, 2.2, 1.0, .95, 2.55, .07, '#ffe9c4', .02); s.box(3.0, 1.7, 1.07, .3, .34, .26, 'teal', .03); s.box(2.92, 1.6, 1.3, .3, .03, .22, s.mat('#8cff9a', .3, 1.4), .01, (-.3, 0, 0))
    for x in (-3.3, -2.5): s.box(x, 1.0, 0, .6, .6, .5 if x < -3 else .34, 'mustard' if x < -3 else 'coral', .03); s.box(x, .69, .12, .4, .01, .2, '#ffe9c4', 0)
    [(s.box(x, 1.4, H - .05, 1.6, .16, .05, s.mat('#fff0d8', .3, 8), .01)) for x in (-2.4, 0, 2.4)]; s.light(0, .6, 2.9, 90, '#ffe2c0', .5); s.light(-2.6, 2.8, 2.2, 30, '#ff7ac0', .4); s.light(2.2, 2.9, 2.2, 30, '#5fd0ff', .4)
def bank(K, o):   # manager's room: big desk (0, 1.7), round vault door left, tall window right, columns
    s = K; s.ceiling = True; W, D, H = 8, 4, 3.5; room(s, W, D, H, s.tex('plaster', '#e0b57a'), s.tex('tile', '#f0e2c8', '#c9b08a', w=.9, h=.9, rough=.15), False, win=(2.35, 1.0, 1.4, 1.8)); WD = s.tex('wood', '#8a4f34', w=1.6, h=.2); s.box(0, D - .03, .16, W, .06, 1.0, WD, .01); s.box(0, D - .06, 1.16, W, .1, .07, s.mat('mustard', .3, metal=1), .01)
    for x in (-3.7, -.95, 1.3, 3.7): s.cone(x, D - .3, 1.75, .2, .17, 3.1, '#fff3df'); s.box(x, D - .3, 0, .56, .56, .24, '#fff3df', .03); s.box(x, D - .3, 3.2, .56, .56, .22, '#fff3df', .03); s.cone(x, D - .3, .29, .23, .23, .08, s.mat('mustard', .3, metal=1))
    M = s.mat('#b8c4d4', .22, metal=1); G = s.mat('mustard', .22, metal=1); q = (pi / 2, 0, 0); s.cone(-2.35, D - .12, 1.5, 1.05, 1.05, .16, s.mat('#7f8ca0', .3, metal=1), q); s.cone(-2.35, D - .24, 1.5, .9, .9, .16, M, q); s.cone(-2.35, D - .34, 1.5, .3, .3, .1, G, q); [s.tube([(-2.35, D - .42, 1.5), (-2.35 + .5 * math.cos(a * pi / 3), D - .42, 1.5 + .5 * math.sin(a * pi / 3))], .035, G) for a in range(6)]; [s.ball(-2.35 + .5 * math.cos(a * pi / 3), D - .42, 1.5 + .5 * math.sin(a * pi / 3), .06, G) for a in range(6)]; [s.ball(-2.35 + .78 * math.cos(a * pi / 8), D - .33, 1.5 + .78 * math.sin(a * pi / 8), .05, G) for a in range(16)]
    s.box(.1, 1.7, 0, 2.3, .9, .78, WD, .03); s.box(.1, 1.7, .78, 2.5, 1.05, .08, s.tex('wood', '#a8623c', w=2, h=.3), .03); [s.panel(.1 + a, 1.24, .16, .66, .5, WD) for a in (-.74, 0, .74)]
    s.box(-.62, 1.72, .86, .3, .22, .03, 'cream', .01); s.box(-.62, 1.74, 1.02, .78, .07, .52, '#fff3df', .03); s.cone(-.62, 1.74, .95, .04, .04, .16, 'cream'); s.cone(.98, 1.85, .88, .12, .12, .03, G); s.cone(.98, 1.85, 1.04, .015, .015, .3, G); s.cone(.98, 1.85, 1.24, .2, .12, .14, s.mat('#2f9a6a', .3, 1.2)); s.light(.98, 1.8, 1.12, 8, r=.08); s.box(.45, 1.5, .86, .4, .3, .05, 'coral', .01); s.box(.47, 1.52, .91, .36, .28, .04, 'teal', .01, (0, 0, .15))
    pot(s, 3.35, 2.9, 0) if 0 else None; SP.plant(s, 3.3, 3.1, 0, 1.4, 'teal'); SP.plant(s, -3.6, 2.6, 0, 1.2, 'brick'); SP.rug(s, 0, .2, 3.6, 1.8, '#a8433a', '#ffd98a'); frame(s, .18, D, 1.75, 1.2, .9, G, '#8fc0b0'); s.cone(.18, D - .1, 2.1, .2, .2, .02, G, q)
    s.cone(0, 1.2, 3.2, .3, .5, .2, G); [s.ball(.42 * math.cos(a), 1.2 + .42 * math.sin(a), 3.0, .09, s.mat('#ffe9b0', .3, 8)) for a in [i * pi / 3 for i in range(6)]]; s.light(0, 1.0, 2.7, 60, r=.4)
def cinema(K, o):   # the private cinema seen from the screen: red sofa row y 1.6, second row higher, projector window at the back, popcorn machine right
    s = K; s.ceiling = True; W, D, H = 7.6, 5, 3.3; room(s, W, D, H, s.tex('fabric', '#5a2f58'), s.tex('fabric', '#8a3048'), False, win=None); R = s.tex('fabric', '#d0403f'); G = s.mat('mustard', .3, metal=1)
    for i in range(9):
        if i in (4,): continue
        s.box(-3.4 + i * .85, D - .05, .2, .6, .08, 2.7, s.tex('fabric', '#743a6a'), .05, soft=True)
    s.box(0, 3.9, 0, 7.6, 2.2, .42, s.tex('fabric', '#6d2a44'), .02); [s.box(-3.6 + i * .3, 2.79, .1, .1, .03, .05, s.mat('#ffd98a', .3, 8), .01) for i in range(25)]
    for r, (y, z, n) in enumerate(((1.7, 0, 4), (3.7, .42, 5))):
        for i in range(n): x = (i - (n - 1) / 2) * 1.02; s.box(x, y, z + .1, .86, .8, .34, R, .1, soft=True); s.box(x, y + .42, z + .3, .86, .26, .95, R, .11, (-.12, 0, 0), True); [s.box(x + a * .47, y, z + .1, .16, .86, .56, s.tex('fabric', '#a82f38'), .06, soft=True) for a in (-1, 1)]; s.cone(x + .47, y - .3, z + .67, .05, .05, .02, G)
    s.box(0, D - .1, 2.1, .9, .1, .55, 'ink', .02); s.box(0, D - .16, 2.2, .6, .05, .34, s.mat('#dff2ff', .3, 14), .01); [s.cone(a * 3.55, y, 2.0, .16, .1, .34, s.mat('#ffcf8a', .5, 4)) for a in (-1, 1) for y in (1.4, 3.6)]; [s.light(a * 3.3, y, 2.1, 14, '#ffb870', .15) for a in (-1, 1) for y in (1.4, 3.6)]
    s.box(3.0, 2.2, 0, .8, .7, .9, 'coral', .04); s.box(3.0, 2.2, .9, .76, .66, .85, s.mat('#cfeef4', .05, coat=1, alpha=.35), .02); s.box(3.0, 2.2, 1.75, .84, .74, .2, 'coral', .04); [s.ball(3.0 + s.R.uniform(-.3, .3), 2.2 + s.R.uniform(-.28, .28), .95 + s.R.uniform(0, .32), s.R.uniform(.035, .055), '#fff2b8') for _ in range(170)]; s.light(3.0, 2.1, 1.6, 6, r=.1)
    s.light(0, -1.2, 1.9, 130, o.get('c', '#8fb8ff'), .9)   # light of the film on the faces
def quiz(K, o):   # Saturday show: round stage, giant heart of light behind, bulbs, two stairs. people stand at y 1..2.5
    s = K; s.ceiling = True; W, D, H = 12, 7, 6; room(s, W, D, H, s.mat('#3b1f66', .6), s.mat('#2a1a55', .08, coat=1), False, win=None); PK = s.mat('#ff4f86', .3, 10); GO = s.mat('#ffd36b', .3, 12); s.cone(0, 2.2, .14, 3.5, 3.4, .28, s.mat('#5a2f9a', .12, coat=1)); s.tube([(3.45 * math.cos(a / 40 * 2 * pi), 2.2 + 3.45 * math.sin(a / 40 * 2 * pi), .16) for a in range(41)], .04, GO); s.cone(0, 2.2, .285, 2.6, 2.6, .02, s.mat('#ff86b0', .12, coat=1))
    for k, m, r in ((1.95, PK, .075), (1.68, GO, .035)): s.tube(hpts(0, D - .5, 3.05, k), r, m)
    s.poly([(a, c) for a, b, c in hpts(0, 0, 3.05, 1.6)][:-1], s.mat('#c02a66', .4, .9), .05, at=D - .4)
    for i in range(24): a = pi * i / 23; s.ball(3.35 * math.cos(a), D - .55, 2.0 + 3.4 * math.sin(a), .09, GO if i % 2 else PK)
    for a in (-1, 1):
        for i in range(5): s.box(a * (3.2 + i * .62), D - 1.2 - i * .25, 0, .42, .2, 4.8 - i * .4, s.mat(['#6a3fc0', '#8a4fd0'][i % 2], .3, coat=1), .03); s.box(a * (3.2 + i * .62), D - 1.32 - i * .25, .3, .1, .03, 4.2 - i * .4, s.mat(['#4fd8ff', '#ff6fb0', '#ffd36b'][i % 3], .3, 7), .01)
        spot(s, (a * 4, -1, 5.6), (a * .5, 2.2, .8), 1300, 28, '#ffe2f0'); s.cone(a * 4.6, 1.0, 5.4, .22, .16, .4, 'ink', (.5, a * .4, 0))
    s.light(0, -1.5, 3.4, 200, '#ffd8e8', .8); s.light(0, 5.6, 3.0, 140, '#ff6fa8', .8)
def hall(K, o):   # school hall. normal: the stage (y 2.6..6, height .7) with the yellow curtain; opts.rev: the rows of chairs, looking at the camera; opts.full: 0 = only the front row
    s = K; s.ceiling = True; W, D, H = 10, 6, 4.6; F = s.tex('wood', '#c98f58', w=2, h=.16); room(s, W, D, H, s.tex('plaster', '#7fb0a0'), F, False, win=None); G = s.mat('mustard', .3, metal=1)
    if not o.get('rev'):
        s.box(0, 4.4, 0, 8.6, 3.4, .7, s.tex('wood', '#9a5a38', w=1.8, h=.2), .03); s.box(0, 4.4, .7, 8.7, 3.5, .05, s.tex('wood', '#d99a5c', w=2.4, h=.18), .01); [s.cone(-4.1 + i * .27, 5.75, 2.4, .17, .15, 3.4, s.tex('fabric', '#ffc53d' if i % 2 else '#f2b02c')) for i in range(31)]; [s.cone(a * (4.2 - i * .24), 3.1 + .08 * (i % 2), 2.4, .16, .13, 3.4, s.tex('fabric', '#d0403f')) for a in (-1, 1) for i in range(5)]; [s.ball(-4.1 + i * .75, 2.95, 4.1, (.5, .22, .42), s.tex('fabric', '#d0403f')) for i in range(12)]
        s.box(0, 5.4, 3.1, 4.6, .04, .74, 'cream', .02); text(s, 'SCHOOL CONCERT', 0, 5.36, 3.46, .4, 'coral'); [s.cone(-3.6 + i * .8, 2.72, .8, .07, .07, .06, s.mat('#ffe39a', .3, 9)) for i in range(10)]
        for i in range(14): x = -3.8 + i * .58; s.tube([(x, 4.4, 4.3), (x, 4.4, 4.3 - .3 - .25 * (i % 3))], .006, 'ink'); SP.star(s, x, 4.4, 3.95 - .25 * (i % 3), .13, s.mat(['#ffd36b', '#ff86b0', '#7fe0e8'][i % 3], .4, 1.4))
        spot(s, (0, -2, 4.4), (0, 4.0, 1.0), 900, 26, '#fff0c8'); s.light(0, 2.0, 3.8, 90, '#ffe2b8', .6)
    else:
        for r in range(4):
            for i in range(9 if r % 2 else 8):
                x = (i - (4 if r % 2 else 3.5)) * .84; y = .9 + r * 1.05
                if r == 0 and o.get('gap') is not None and i == o['gap']: c = '#ffd23c'
                else: c = ['coral', 'teal'][r % 2]
                s.box(x, y, .44, .5, .48, .06, s.tex('fabric', c), .02, soft=True); s.box(x, y + .25, .62, .5, .05, .42, s.tex('fabric', c), .02, (-.1, 0, 0)); [s.cone(x + a * .22, y + b * .2, .22, .018, .018, .44, 'slate') for a in (-1, 1) for b in (-1, 1)]; [s.cone(x + a * .22, y + .24, .72, .015, .015, .6, 'slate', (-.1, 0, 0)) for a in (-1, 1)]
        for a in (-1, 1): s.door(a * .6, D, 0, "brick", w=.96, h=2.3)
        [s.box(x, D - .05, 1.2, 1.4, .06, 1.5, s.mat('#8fd0e0', .2, .7), .02) for x in (-3.6, 3.6)]; s.tube([(-5 + i * .5, 5.6, 3.9 - .35 * abs(math.sin(i * .5))) for i in range(21)], .012, 'ink'); [s.poly([(-5 + i * .5 - .14, 3.86 - .35 * abs(math.sin(i * .5))), (-5 + i * .5 + .14, 3.86 - .35 * abs(math.sin(i * .5))), (-5 + i * .5, 3.55 - .35 * abs(math.sin(i * .5)))], C6[i % 6], .01, at=5.6) for i in range(21)]
        s.light(0, 1.0, 3.6, 170, '#ffe2b8', .6); s.light(0, 4, 3.6, 70, '#ffd0a0', .6)
SETS = {**{n: getattr(SP, n) for n in 'pbed kitch living2 classr lunch bath cityq lroom festival shop garage'.split()}, 'pitch': GF.pitch, 'theatre': GF.theatre, 'arcade': GF.arcade, 'hospital': GI.hospital, 'mansion': mansion, 'pcshop': pcshop, 'bank': bank, 'cinema': cinema, 'quiz': quiz, 'hall': hall}
INDOOR = {'pbed', 'kitch', 'living2', 'classr', 'lunch', 'bath', 'lroom', 'shop', 'garage', 'hospital', 'theatre', 'arcade', 'pcshop', 'bank', 'cinema', 'quiz', 'hall'}
