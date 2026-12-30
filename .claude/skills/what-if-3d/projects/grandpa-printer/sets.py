"""Places of the two money printer films. New: the bedroom full of money, bakery, empty supermarket, shopping street, sneaker shop, warehouse, restaurant. All others come from older films."""
import math, os, random, importlib.util
from sets import room, frame, lin, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
SP, SF, GI, HB = _old('sleep-powers'), _old('shadow-full'), _old('grandma-immortal'), _old('heartbeat-money'); C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']; text = GI.text
def billm(s, k=1, up=0):   # one bank note, 1 long, a little bent. k: size of the light middle part
    def b(bm):
        n = 5; V = [[bm.verts.new(((i / n - .5) * k, j * .23 * (k if k == 1 else k * .82), up + .07 * math.sin(i / n * pi))) for j in (-1, 1)] for i in range(n + 1)]
        [bm.faces.new((V[i][0], V[i + 1][0], V[i + 1][1], V[i][1])) for i in range(n)]
    return s.mesh('bill%s' % k, b, True)
def notes(s, P):   # thousands of notes: green, with a light middle and a dark face
    s.scatter(billm(s), s.mat('#4fa565', .7), P, 'notes'); s.scatter(billm(s, .82, .012), s.mat('#a9e0a6', .7), P, 'notes2'); s.scatter(billm(s, .3, .024), s.mat('#2f8a4a', .7), P, 'notes3')
def heap(s, x, y, r, h, n, z=0, size=.24):   # a mountain of money: ellipse r = (rx, ry), height h
    from mathutils import Vector as V
    R = s.R; rx, ry = r if isinstance(r, tuple) else (r, r); s.ball(x, y, z, (rx * .93, ry * .93, h * .93), '#3f8f55'); P = []
    for i in range(n):
        a, u = R.uniform(0, 2 * pi), R.uniform(0, 1); q = math.sqrt(1 - u * u); d = V((q * math.cos(a), q * math.sin(a), u)); nn = V((d.x / rx, d.y / ry, d.z / h)).normalized() + V((R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, .5))); k = R.uniform(.93, 1.06)
        P.append((x + d.x * rx * k, y + d.y * ry * k, z + d.z * h * k + .01, size * R.uniform(.9, 1.15), R.uniform(0, 6.28), nn.normalized()))
    notes(s, P)
def spread(s, x0, x1, y0, y1, n, z=0, size=.24):   # loose notes on the floor
    from mathutils import Vector as V
    R = s.R; notes(s, [(R.uniform(x0, x1), R.uniform(y0, y1), z + R.uniform(.012, .05), size, R.uniform(0, 6.28), V((R.uniform(-.16, .16), R.uniform(-.16, .16), 1)).normalized()) for _ in range(n)])
def bricks(s, x, y, z, nx, ny, nz, k=1, gap=.012):   # neat stack of bundles with a paper band
    W, D, H = .3 * k, .15 * k, .075 * k; G, L = s.mat('#6cbf7c', .7), s.mat('#fff6df', .7)
    for i in range(nx):
        for j in range(ny):
            for q in range(nz): a, b, c = x + (i - (nx - 1) / 2) * (W + gap), y + (j - (ny - 1) / 2) * (D + gap), z + q * (H + .002); r = s.R.uniform(-.03, .03); s.box(a, b, c, W, D, H, G, .006, (0, 0, r)); s.box(a, b, c - .001, W * .24, D + .006, H + .003, L, .003, (0, 0, r))
def mbed(K, o):   # Juno's bedroom (pbed) full of money. lvl 1: on the bed and the floor, 2: no carpet left, 3: up to the shelves
    s = K; l = o.get('lvl', 1); SP.pbed(K, o)
    if l == 1: heap(s, 1.4, 1.75, (.6, .8), .22, 700, .62); spread(s, -2.4, .8, -.8, 2.5, 520); heap(s, .35, 2.5, (.5, .5), .4, 420); heap(s, -.55, .55, (.42, .36), .2, 260); bricks(s, 1.0, 1.0, .68, 2, 2, 2)
    else:
        q = 1 if l == 2 else 1.4; heap(s, 1.7, 1.9, (1.25, 1.5), 1.0 * q, 2600); heap(s, .45, 2.75, (.95, .8), 1.15 * q, 1500); heap(s, -2.15, 1.0, (.62, .95), .8 * q, 1100); heap(s, 2.2, -.2, (.8, 1.1), .75 * q, 1100); heap(s, -.95, 3.0, (.8, .5), 1.02, 900); spread(s, -2.5, 2.4, -1.8, 2.6, 1700); heap(s, -.2, 1.35, (.9, .5), .16, 700); heap(s, -2.2, -.9, (.6, .8), .4, 600)
        bricks(s, -.1, 2.35, .0, 2, 2, 5)
def donut(s, x, y, z, k=1, c='#6b3a22'):   # a glazed ring with sprinkles
    n = 10; [s.ball(x + .06 * k * math.cos(i * 2 * pi / n), y + .06 * k * math.sin(i * 2 * pi / n), z + .035 * k, .036 * k, '#e0a55c') for i in range(n)]; [s.ball(x + .06 * k * math.cos(i * 2 * pi / n + .3), y + .06 * k * math.sin(i * 2 * pi / n + .3), z + .048 * k, (.034 * k, .034 * k, .028 * k), s.mat(c, .25, coat=1)) for i in range(n)]
    [s.box(x + .06 * k * math.cos(i * 1.1), y + .06 * k * math.sin(i * 1.1), z + .07 * k, .016 * k, .006 * k, .006 * k, C6[i % 5], 0, (0, 0, i * 2.3)) for i in range(7)]
def loaf(s, x, y, z, k=1, c='#d08a45'): s.box(x, y, z, .3 * k, .17 * k, .15 * k, s.tex('soil', c), .06, soft=True); [s.box(x + a * .08 * k, y, z + .143 * k, .02, .12 * k, .012, '#f3d9a4', .003, (0, 0, .4)) for a in (-1, 0, 1)]
def bakery(K, o):   # the neighbourhood bakery: glass counter y 1.7, bread shelves behind it, menu board. baker stands at y 2.45, customers y -.2...8. o.empty: sold out
    s = K; s.ceiling = True; W, D, H = 6.4, 3.4, 3.1; room(s, W, D, H, s.tex('plaster', '#ffb9a8'), s.tex('tile', '#fff0dc', '#ef8f86', w=.5, h=.5, rough=.12), False, win=('L', 1.0, .9, 1.7, 1.5)); WD = s.tex('wood', '#b9773f', w=1.6, h=.16); E = o.get('empty'); T = s.tex('tile', '#ffffff', '#f4e6d8', w=.2, h=.1, rough=.1); s.box(0, D - .015, 0, W, .03, 1.1, T, 0)
    for i, z in enumerate((1.18, 1.64, 2.1)):
        s.box(-.35, D - .2, z, 4.4, .36, .045, WD, .01); [s.box(-.35 + a * 2.0, D - .1, z - .16, .05, .2, .16, 'walnut', .01) for a in (-1, 0, 1)]
        if not E:
            for j in range(10):
                x = -2.35 + j * .44; c = ['#d08a45', '#b86f35', '#e2a860'][(i + j) % 3]
                if (i + j) % 4 == 3: s.cone(x, D - .22, z + .12, .1, .13, .16, s.tex('wood', '#c99a5c', w=.1, h=.04)); [s.tube([(x + a * .04, D - .22, z + .1), (x + a * .06, D - .22 - .02, z + .34), (x + a * .09, D - .24, z + .52)], .035, s.tex('soil', '#d9984e')) for a in (-1, 0, 1)]
                elif (i + j) % 4 == 1: [s.ball(x + a * .1, D - .24, z + .1, (.1, .1, .075), s.tex('soil', c)) for a in (-1, 1)]
                else: loaf(s, x, D - .22, z + .046, 1.05, c)
    s.box(2.4, D - .05, 1.35, 1.15, .06, 1.2, '#2f4f48', .02); s.box(2.4, D - .035, 1.3, 1.27, .05, 1.3, WD, .02); text(s, 'MENU', 2.4, D - .09, 2.36, .17, 'mustard'); [s.box(2.28, D - .085, 2.12 - i * .16, .6 - .1 * (i % 2), .006, .035, 'cream', 0) for i in range(5)]; [s.box(2.82, D - .085, 2.12 - i * .16, .16, .006, .035, 'mustard', 0) for i in range(5)]
    CB = s.mat('#e2574c', .4); s.box(-.35, 1.7, 0, 4.0, .75, .5, CB, .03); [s.box(-1.85 + i * 1.0, 1.31, .08, .84, .03, .34, '#ff8a7a', .012) for i in range(4)]; s.box(-.35, 1.7, 1.02, 4.08, .8, .05, WD, .015); s.box(-.35, 2.05, .5, 4.0, .04, .52, WD, 0); GL = s.tex('glass', '#ffffff'); s.box(-.35, 1.335, .5, 3.96, .012, .52, GL, 0); [s.box(-.35 + a * 1.98, 1.7, .5, .04, .74, .52, 'cream', .01) for a in (-1, 1)]; s.box(-.35, 1.7, .5, 3.9, .7, .02, '#fff6e6', 0); s.box(-.35, 1.75, .76, 3.9, .5, .015, GL, 0)
    if not E:
        for i in range(11): donut(s, -2.1 + i * .35, 1.52, .53, 1.35, ['#6b3a22', '#ff8fb4', '#fff1d6', '#6b3a22', '#ffc94a'][i % 5]); donut(s, -2.1 + i * .35, 1.82, .53, 1.35, ['#ff8fb4', '#6b3a22', '#8fd8c8'][i % 3])
        for i in range(8): s.cone(-2.0 + i * .47, 1.75, .81, .06, .075, .07, C6[i % 6]); s.ball(-2.0 + i * .47, 1.75, .865, (.08, .08, .06), ['#fff3e2', '#ff9fc0', '#6b3a22'][i % 3]); s.ball(-2.0 + i * .47, 1.75, .93, .022, 'coral')
    s.box(1.15, 1.72, 1.07, .42, .36, .2, s.mat('teal', .3, coat=1), .04); s.box(1.15, 1.8, 1.27, .36, .05, .2, s.mat('teal', .3, coat=1), .02, (-.3, 0, 0)); s.box(1.15, 1.768, 1.3, .28, .01, .12, s.mat('#a8f0a0', .3, 1.2), 0, (-.3, 0, 0))
    SP.plant(s, 2.75, 1.0, 0, 1.25, 'teal'); s.box(-2.75, 2.5, 0, .6, .6, .9, WD, .02) if 0 else None
    for a in (-1.6, 0, 1.6): s.cone(a, 1.3, 2.62, .24, .05, .2, s.mat('teal', .35, coat=1)); s.cone(a, 1.3, 2.9, .01, .01, .44, 'ink'); s.ball(a, 1.3, 2.54, .07, s.mat('#fff0c4', .4, 6)); s.light(a, 1.3, 2.42, 24, '#ffd9a0', .1)
def bare(s, x, y, w, side=0, h=2.0):   # a supermarket shelf with nothing on it
    M = s.tex('metal', '#c9ccd6'); P = (lambda a, b: (x - side * b, y + a)) if side else (lambda a, b: (x + a, y - b)); D = (lambda a, b: (b, a)) if side else (lambda a, b: (a, b))
    s.box(*P(0, -.22), 0, *D(w, .04), h, '#efe9da', .01); s.box(*P(0, 0), 0, *D(w, .5), .14, '#5c5566', .01); [s.box(*P(a * w / 2, 0), 0, *D(.04, .5), h, '#d8d2c4', .01) for a in (-1, 1)]
    for f in range(4): z = .14 + f * .46; s.box(*P(0, 0), z, *D(w, .46), .03, M, .006); s.box(*P(0, .24), z - .03, *D(w, .012), .07, s.mat('#ffd35a' if f % 2 else '#fff6e0', .4), .003)
def eshop(K, o):   # the supermarket when everybody is rich: bare shelves; a white stand for the last doughnut at (0, 1.9), height .9
    s = K; s.box(0, 2, -.1, 8.4, 11, .1, s.tex('tile', '#e8dcc6', '#d3e3da', w=.5, h=.5, rough=.05), 0); W = s.tex('plaster', '#8fc0b8'); s.box(0, 7.1, 0, 8.4, .2, 3.4, W, 0); [s.box(a * 4.25, 2, 0, .2, 11, 3.4, W, 0) for a in (-1, 1)]; s.box(0, 2, 3.4, 8.6, 11, .1, '#f3ead6', 0)
    for y in (-1, 1.6, 4.2): [(s.box(a, y, 3.32, .3, 1.7, .06, s.mat('#fff3d6', .3, 5), .01), s.light(a, y, 3.1, 50, '#ffe8c4', .5)) for a in (-2, 2)]
    [bare(s, a * 3.75, y, 2.3, a) for a in (-1, 1) for y in (.2, 2.7, 5.2)]; [bare(s, a * 1.05, 6.7, 2.0) for a in (-1, 1)]; [bare(s, a * 2.0, 4.8, 1.5) for a in (-1, 1)]
    s.box(0, 6.95, 2.3, 4.6, .06, .55, s.mat('coral', .4), .03); text(s, 'SOLD OUT', 0, 6.88, 2.57, .34, '#fff6e0')
    s.box(0, 1.9, 0, .62, .62, .12, s.mat('#ffffff', .2, coat=1), .03); s.cone(0, 1.9, .48, .22, .19, .74, s.mat('#ffffff', .2, coat=1)); s.cone(0, 1.9, .87, .36, .36, .06, s.mat('mustard', .25, coat=1))
    s.cone(-2.5, .7, .02, .06, .06, .03, 'coral', (pi / 2, 0, .4)); s.box(2.2, .9, 0, .4, .3, .02, '#c99a5c', .01, (0, 0, .5)); s.box(-1.7, 2.9, 0, .34, .34, .02, '#fffdf4', 0, (0, 0, .7))
def town(K, o):   # the shopping street, fronts at y 3 facing -y, x -10..10: bakery -6, restaurant -1.6, bank 2.8, florist 7. o.closed: shutters and signs. wide pavement y -1..3
    s = K; C = o.get('closed'); s.box(0, 10, -.3, 80, 60, .16, s.tex('asphalt', '#7a7486'), 0); s.box(0, 2.0, -.14, 60, 6.4, .14, s.tex('tile', '#d9c5ac', '#cdb69c', w=.7, h=.7, rough=.6), .01); s.box(0, -1.25, -.16, 60, .2, .18, s.tex('stone', '#b8a893'), .02); s.box(0, -4.6, -.139, 60, 6.4, .004, s.tex('asphalt', '#6f6a7c'), 0); [s.box(-20 + i * 2.6, -4.2, -.134, 1.4, .14, .006, '#fff3dc', 0) for i in range(16)]
    F = [(-10.4, '#8fc0b0', 'BOOKS', 'teal'), (-6.0, '#ffb0a0', 'BAKERY', 'coral'), (-1.6, '#f2c46a', 'RESTAURANT', 'brick'), (2.8, '#8fb4d8', 'BARBER', 'plum'), (7.2, '#e6a2c0', 'FLOWERS', 'rose'), (11.6, '#c9d58a', 'TOYS', 'mustard'), (-14.8, '#d8b0e0', 'SHOES', 'plum'), (16, '#f0c98a', 'CAFE', 'coral')]
    for k, (x, c, n, a) in enumerate(F):
        w = 4.3; h = 5.6 + .8 * (k % 3); s.box(x, 5.0, 0, w, 4, h, s.tex('plaster', c) if k % 2 else s.tex('brick', c), .02); s.box(x, 3.0, h - .1, w + .1, .5, .22, 'cream', .04); s.box(x, 2.98, 2.95, w - .1, .1, .1, 'cream', .02); [s.window(x + q * 1.15, 3.0, 3.75, 1.05, 1.35, box=C6[(k + 1) % 6]) for q in (-1, 1)]
        s.box(x, 2.95, 2.42, w - .3, .12, .5, s.mat(a, .4), .03); text(s, n, x, 2.86, 2.67, .34, '#fff6e0')
        s.box(x - .72, 2.96, .5, 2.3, .1, 1.7, 'cream', .02); s.box(x - .72, 2.93, .58, 2.14, .08, 1.54, s.mat('#6fb4c4', .06, coat=1), 0); s.box(x - .72, 2.9, .12, 2.3, .16, .36, s.mat(a, .5), .02); s.door(x + 1.3, 2.96, 0, a, w=.9, h=2.1)
        if C:
            [s.box(x - .72, 2.86, .58 + i * .128, 2.14, .05, .115, s.tex('metal', '#aab2be'), .02) for i in range(12)]; r = .07 * (-1) ** k; s.box(x + 1.3, 2.74, 1.1, .84, .03, .46, '#fffdf4', .02, (0, r, 0)); s.box(x + 1.3, 2.755, 1.07, .9, .02, .52, 'coral', .02, (0, r, 0)); text(s, 'CLOSED', x + 1.3, 2.715, 1.33, .19, 'coral').rotation_euler = (pi / 2, r, 0)
        else:
            s.awning(x - .72, 2.9, 2.3, 2.5, a, d=.8)
            if n == 'BAKERY': [loaf(s, x - 1.5 + i * .4, 2.86, .62, .9) for i in range(5)]; [donut(s, x - 1.5 + i * .32, 2.84, 1.2, 1.3) for i in range(6)]; s.box(x - .72, 2.88, 1.16, 2.0, .12, .03, 'wood', 0)
            else: [s.box(x - 1.5 + i * .4, 2.88, .6, .26, .04, .3 + .1 * (i % 3), C6[(i + k) % 6], .02) for i in range(5)]
    for x in (-12.6, -3.8, .6, 5.0, 14): s.lamp(x, .9, 3.3)
    for x in (-8.2, 9.4): s.tree(x, .5, 4.0); s.box(x, .5, -.02, .9, .9, .06, s.tex('soil', '#6a4a35'), .02)
    for x, c in ((-4.0, 'coral'), (1.0, 'teal'), (5.2, 'mustard')): s.box(x, 2.45, 0, .5, .4, .42, s.mat(c, .4), .03); s.bush(x, 2.45, .5)
    if not C: s.car(1.4, -2.9, 'teal', pi / 2); s.car(5.5, -2.6, 'mustard', pi / 2)
    for i in range(9): h = 5 + 1.2 * (i % 4); s.box(-24 + i * 6, 14, 0, 5.4, 4, h, s.tex('plaster', ['#e8957a', '#8fc0b0', '#f2ead2', '#a8b8d8'][i % 4]), .02)
def shoe(s, x, y, z, c, k=1, side=0):
    s.box(x, y, z, .26 * k, .1 * k, .035 * k, '#ffffff', .015, soft=True); s.box(x - .03 * k, y, z + .03 * k, .2 * k, .09 * k, .06 * k, c, .025, soft=True); s.box(x - .07 * k, y, z + .06 * k, .11 * k, .085 * k, .07 * k, c, .025, soft=True); s.box(x + .01 * k, y - .048 * k, z + .05 * k, .1 * k, .004, .02 * k, 'cream', 0, (0, -.4, 0)); s.box(x + .03 * k, y, z + .085 * k, .05 * k, .05 * k, .012 * k, 'cream', .004, (0, .5, 0))
def sneak(K, o):   # sneaker shop: the wall of a hundred shoes y 3.3, bench in front (0, 1.0)
    s = K; s.ceiling = True; W, D, H = 7, 3.4, 3.2; room(s, W, D, H, s.tex('plaster', '#3f4f8f'), s.tex('wood', '#d9a066', w=1.8, h=.16), False, win=None); CC = ['#ff4f5a', '#ffc91f', '#38b6e0', '#46c07a', '#ff8a3a', '#ff6fb0', '#8a5ae0', '#ffffff']
    for r in range(6):
        z = .55 + r * .42; s.box(0, D - .13, z - .035, 6.4, .24, .035, s.mat('#fff3dc', .4), .008); s.box(0, D - .25, z - .03, 6.4, .01, .02, s.mat('#8fe0ff', .3, 5), 0); [shoe(s, -2.98 + i * .42, D - .14, z, CC[(i * 3 + r * 5) % 8], 1.15) for i in range(15)]
    s.box(0, 1.35, .32, 1.9, .5, .12, s.tex('fabric', 'coral'), .05, soft=True); s.box(0, 1.35, 0, 1.7, .4, .34, 'walnut', .02); [s.box(-2.3 + (i % 2) * .05, 1.2, i * .17, .5, .34, .165, CC[i], .012, (0, 0, .06 * (-1) ** i)) for i in range(5)]; [s.box(2.4 + (i % 2) * .05, 1.4, i * .17, .5, .34, .165, CC[(i + 3) % 8], .012, (0, 0, .07 * (-1) ** i)) for i in range(7)]
    SP.rug(s, 0, .3, 3.2, 1.3, '#ffc91f', '#ff8a5a'); [(s.box(a, 1.5, H - .06, 1.5, .14, .05, s.mat('#fff3d6', .3, 8), .01), s.light(a, 1.5, H - .3, 46, '#ffe8c4', .3)) for a in (-2.1, 0, 2.1)]; text(s, 'KICKS', 0, D - .1, 3.02, .2, '#ffc91f') if 0 else None
def ware(K, o):   # warehouse full of money: blocks of bundles left and right of an aisle (x -1.3..1.3), y 0..16, lamps
    s = K; R = s.R; s.box(0, 8, -.1, 14, 24, .1, s.tex('stone', '#a89a90', rough=.4), 0); M = s.tex('metal', '#7f95a8'); s.box(0, 19, 0, 14, .2, 6.4, M, 0); [s.box(a * 6.6, 8, 0, .2, 24, 6.4, M, 0) for a in (-1, 1)]; [s.box(a * 6.45, y, 0, .2, .3, 6.4, 'coral', .02) for a in (-1, 1) for y in (0, 4, 8, 12, 16)]; [s.box(0, y, 6.1, 13, .3, .3, 'coral', .02) for y in (0, 4, 8, 12, 16)]; s.box(0, 8, 6.4, 14, 24, .1, '#5f6f80', 0)
    G, L, P = s.mat('#62b574', .7), s.mat('#fff6df', .7), s.tex('wood', '#c98f58', w=.9, h=.12)
    for a in (-1, 1):
        for j in range(9):
            y = .9 + j * 1.85; h = 1.5 + .5 * ((j * 3 + (a > 0)) % 4)
            for c, x in enumerate((a * 2.25, a * 4.1)):
                hh = h + .7 * c; s.box(x, y, 0, 1.6, 1.5, .14, P, .02); n = int(hh / .16)
                if c == 0: [[(s.box(x + (i - 1.5) * .375, y + (q - 1.5) * .34, .15 + e * .16, .36, .325, .15, G, .008, (0, 0, R.uniform(-.03, .03))), s.box(x + (i - 1.5) * .375, y + (q - 1.5) * .34, .149 + e * .16, .09, .331, .153, L, 0)) for i in range(4) for q in range(4) if e == n - 1 or i in (0, 3) or q == 0] for e in range(n)]
                else: s.box(x, y, .15, 1.5, 1.36, hh, G, .02); [s.box(x, y, .2 + e * .32, 1.51, 1.37, .03, L, 0) for e in range(int(hh / .32))]
        heap(s, a * 1.75, .1, (.8, .7), .5, 700)
    spread(s, -1.3, 1.3, -1.5, 14, 500); text(s, 'JUNO & LEO', 0, 18.85, 4.7, .7, 'mustard')
    for y in (1.5, 5.5, 9.5, 13.5): s.cone(0, y, 5.3, .5, .12, .35, s.mat('teal', .4, coat=1)); s.ball(0, y, 5.14, .16, s.mat('#fff0c4', .4, 9)); s.light(0, y, 4.9, 260, '#ffdca0', .3)
def diner(K, o):   # a fine restaurant 50 years ago: table for two at (0, 1.2), chairs at x -1.0 and 1.0, candle, evening window
    s = K; s.ceiling = True; room(s, 6.4, 3.6, 3.1, s.tex('plaster', '#7a3f4a'), s.tex('wood', '#8a5230', w=1.6, h=.15), False, win=(0, 1.0, 2.2, 1.6)); WD = s.tex('wood', '#6a3a28', w=1.4, h=.14); s.box(-2.3, 3.57, .16, 1.8, .05, .9, WD, .01); s.box(2.3, 3.57, .16, 1.8, .05, .9, WD, .01); [s.curtain(a * 1.45, 3.45, .5, .6, 2.3, s.tex('fabric', '#c9433f'), 0, 6) for a in (-1, 1)]
    s.cone(0, 1.2, .74, .62, .62, .04, WD); s.cloth(0, 1.2, .78, 1.0, 1.0, s.tex('fabric', '#fff4e2'), .012, 50, .22); s.cone(0, 1.2, .37, .06, .08, .7, WD)
    for a in (-1, 1): x = a * .98; s.box(x, 1.25, .42, .48, .48, .07, s.tex('fabric', '#c9433f'), .03, soft=True); s.box(x + a * .22, 1.25, .45, .06, .46, .72, WD, .02); [s.box(x + p * .2, 1.25 + q * .2, 0, .045, .045, .44, WD, .01) for p in (-1, 1) for q in (-1, 1)]; s.cone(a * .3, 1.12, .8, .15, .1, .02, s.mat('#ffffff', .15, coat=1)); s.tumbler(a * .3 + .02, 1.42, .79, .04, .15, .6, '#c9303f')
    s.cone(0, 1.2, .82, .06, .07, .05, s.tex('metal', '#e2b04a')); s.cone(0, 1.2, .95, .018, .02, .24, 'cream'); s.ball(0, 1.2, 1.1, (.014, .014, .035), s.mat('#ffd98a', .4, 26)); s.light(0, 1.15, 1.2, 12, '#ffb860', .05); SP.plant(s, 2.6, 2.9, 0, 1.5, 'mustard'); SP.plant(s, -2.6, 2.9, 0, 1.4, 'mustard'); [(s.cone(a, 1.5, 2.6, .16, .1, .2, s.mat('#ffe2a6', .5, 3)), s.cone(a, 1.5, 2.9, .008, .008, .4, 'ink'), s.light(a, 1.4, 2.35, 16, '#ffc070', .15)) for a in (-1.9, 1.9)]
SETS = {**{n: getattr(SP, n) for n in 'pbed kitch living2 classr lunch bath cityq shop garage garden yards porch'.split()}, 'pitch': HB.SETS['pitch'], 'mansion': HB.mansion, 'pcshop': HB.pcshop, 'bank': HB.bank, 'quiz': HB.quiz, 'gate': GI.gate, 'mbed': mbed, 'bakery': bakery, 'eshop': eshop, 'town': town, 'sneak': sneak, 'ware': ware, 'diner': diner}
INDOOR = {'pbed', 'kitch', 'living2', 'classr', 'lunch', 'bath', 'shop', 'garage', 'pcshop', 'bank', 'quiz', 'mbed', 'bakery', 'eshop', 'sneak', 'ware', 'diner'}
