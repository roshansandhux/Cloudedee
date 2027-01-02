"""Places of the secret city film: Juno's house in a full neighbourhood (one real building: street, garden, hall, kitchen, basement stairs) and the basement with the old washing machine."""
import math, os, inspect, importlib.util
from sets import room, frame, lin, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
DR = _old('drawing-real'); HS = DR.HS; SP = HS.SP; text = HS.text; roof = DR.roof; C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
src = inspect.getsource(SP.kitch)
for a, b in (('#f0c98a', '#a9d3c4'), ('#4f8f8a', '#d9704e'), ('#5fa39c', '#e98a66'), ("'#d98b62', '#e8b083'", "'#efe3cc', '#d9a27a'"), ("'#e9efe2', '#bfe0d8'", "'#fff3da', '#f6d79a'"), ("tex('fabric', 'coral')", "tex('fabric', 'mustard')")): src = src.replace(a, b)
ns = dict(SP.__dict__); exec('\n'.join(q for q in src.replace('def kitch(', 'def mykitch(').split('\n') if not q.strip().startswith('s.tumbler(x - .3, y - .34') and 'for a in (.5, 2.4, 4.3): px' not in q), ns); mykitch = ns['mykitch']
def moved(s, f, dx, dy, dz=0):   # builds something and moves all of it
    old = set(s.sc.collection.objects); f()
    L = [o for o in s.sc.collection.objects if o not in old]
    for o in L:
        if not o.parent: o.location.x += dx; o.location.y += dy; o.location.z += dz
    return L
def win(s, x, y, z, w, h, lit=0, k=0, box=1, shut=1):   # house window on a wall that faces -y; lit: glowing
    fr = 'cream'; g = s.mat('#ffd488', .3, 2.6) if lit else s.mat('#8fd0dc', .06, coat=1); s.box(x, y - .02, z - .08, w + .18, .1, h + .16, fr, .02); s.box(x, y - .07, z, w, .05, h, g, 0); s.box(x, y - .1, z, .05, .03, h, fr, 0); s.box(x, y - .1, z + h * .5, w, .03, .05, fr, 0); s.box(x, y - .14, z - .13, w + .3, .26, .08, fr, .02)
    if lit and k % 3 == 1: s.box(x - w * .3, y - .1, z, w * .3, .02, h, s.mat('#f09a5a', .6, 1.6), 0); s.box(x + w * .3, y - .1, z, w * .3, .02, h, s.mat('#f09a5a', .6, 1.6), 0)
    if shut: [s.box(x + a * (w / 2 + .24), y - .05, z - .04, .3, .07, h + .08, C6[k % 6], .02) for a in (-1, 1)]
    if box:
        s.box(x, y - .24, z - .14, w * .95, .24, .2, 'brick', .03)
        for i in range(int(w / .15)): s.ball(x - w / 2 + .1 + i * .15, y - .26, z + .13, .085, C6[(i + k) % 5])
WALLS = ['#f6c26a', '#e08a72', '#8fc4b4', '#f0a8b8', '#a8c8e0', '#e8b07a', '#c8d48a', '#d8b0e0']; ROOFS = [('#c9604a', '#e0805f'), ('#5a5f8a', '#7a80ac'), ('#4f8f8a', '#6fb0a8'), ('#9a5a3c', '#bb7850')]
def home2(s, x, y, k, o, far=0):   # a neighbour's house, front at y, 8 m wide; four kinds. far: fewer details
    n = o.get('night', 0); R = s.R; t = k % 4; W = WALLS[(k * 3) % 8]; c, c2 = ROOFS[(k * 5 + 1) % 4]; M = s.tex('plaster', W) if k % 3 else s.tex('brick', W); lit = lambda i: n and (i * 7 + k * 3) % 5 < 3
    if t == 0: s.box(x, y + 3, 0, 7.4, 6, 5.3, M, .03); roof(s, x, y + 3, 5.3, 8.2, 6.9, 2.0, c, c2); W2 = [(-2.3, 3.3), (0, 3.3), (2.3, 3.3), (-2.3, .95), (2.3, .95)]; d = 0
    elif t == 1: s.box(x - 1.6, y + 3, 0, 4.6, 6, 5.5, M, .03); s.box(x + 2.3, y + 3.6, 0, 3.4, 4.8, 2.9, s.tex('wood', '#fff3dc', w=4, h=.2), .03); roof(s, x - 1.6, y + 3, 5.5, 5.4, 6.8, 2.2, c, c2); roof(s, x + 2.3, y + 3.6, 2.9, 4.0, 5.6, 1.3, c, c2); W2 = [(-2.6, 3.4), (-.6, 3.4), (-2.7, .95)]; d = -.5; win(s, x + 2.3, y + 1.2, .95, 1.5, 1.2, lit(9), k)
    elif t == 2:
        s.box(x, y + 3, 0, 6.6, 6, 7.6, M, .03); s.box(x, y + 3, 7.6, 7.0, 6.4, .3, 'cream', .04); s.box(x, y + .1, 2.72, 6.7, .2, .16, 'cream', .02); s.box(x, y + .1, 5.2, 6.7, .2, .16, 'cream', .02); W2 = [(a, z) for z in (5.6, 3.1) for a in (-2.1, 0, 2.1)] + [(-2.1, .95), (2.1, .95)]; d = 0; s.box(x - 1.9, y + 3.5, 7.9, .7, .7, .9, 'brick', .03)
    else:
        s.box(x, y + 3, 0, 7.6, 6, 3.0, M, .03); a = math.atan2(3.0, 4.2); L = math.hypot(3.0, 4.2); T = s.tex('tile', c, c2, w=.34, h=.22, rough=.5); s.poly([(x - 3.8, 3.0), (x + 3.8, 3.0), (x, 5.75)], M, 5.9, at=y + 6.0)
        for g in (-1, 1): s.box(x + g * 2.0, y + 3, 4.35, L + .1, 6.8, .14, T, .02, (0, g * a, 0))
        W2 = [(0, 3.4), (-2.4, .95), (2.4, .95)]; d = 0
    for i, (a, z) in enumerate(W2): win(s, x + a, y, z, 1.15, 1.25, lit(i), k + (0 if far else i % 2), box=not far and (i + k) % 2 == 0, shut=t != 2)
    if t != 2: q = {0: (-2.4, 4.2, 6.3), 1: (-2.9, 4.2, 6.6), 3: (2.2, 4.4, 4.2)}[t]; s.box(x + q[0], y + q[1], q[2], .6, .6, 1.5, 'brick', .03); s.box(x + q[0], y + q[1], q[2] + 1.5, .72, .72, .12, 'cream', .02)
    s.box(x + d, y - .5, 0, 1.7, 1.0, .16, s.tex('stone', '#efdcbc'), .03); s.door(x + d, y, .16, C6[(k * 2 + 1) % 6]); s.box(x + d, y - .45, 2.5, 1.9, .9, .12, 'cream', .02); [s.cone(x + d + q * .82, y - .8, 1.33, .055, .055, 2.35, 'cream') for q in (-1, 1)]; s.ball(x + d, y - .4, 2.42, .1, s.mat('#fff0c4', .4, 14 if n else 3))
    if n and not far: s.light(x + d, y - .7, 2.2, 34, '#ffc37a', .15)
def hedge(s, x0, x1, y, h=.75, seed=1):   # clipped hedge along x
    n = max(1, int((x1 - x0) / .5)); P = []; s._lf = getattr(s, '_lf', None) or s.leafm(); s.box((x0 + x1) / 2, y, 0, x1 - x0, .42, h - .05, '#5c8446', .1)
    for i in range(int((x1 - x0) * 190)): x = s.R.uniform(x0, x1); f = s.R.random(); P.append((x, y - .22, s.R.uniform(.03, h), .13, s.R.uniform(0, 6), __import__('mathutils').Vector((0, -1, .3))) if f < .55 else (x, y + s.R.uniform(-.22, .22), h - .02, .13, s.R.uniform(0, 6), __import__('mathutils').Vector((0, -.2, 1))))
    s.scatter(s._lf, s.tex('leaf', '#5f9147', '#a8cc6a'), P, 'hedge')
def bench(s, x, y): W = s.tex('wood', '#b5713f', w=2, h=.1); [s.box(x, y + i * .14, .44, 1.5, .11, .05, W, .01) for i in range(3)]; [s.box(x, y + .34, .58 + i * .16, 1.5, .05, .12, W, .01) for i in range(2)]; [s.box(x + a * .62, y + .15, 0, .06, .4, .44, 'plum', .01) for a in (-1, 1)]
def mailb(s, x, y, c): s.cone(x, y, .5, .05, .05, 1.0, 'walnut'); M = s.mat(c, .3, coat=1); s.box(x, y, .98, .28, .5, .16, M, .012); s.cone(x, y, 1.14, .14, .14, .5, M, (pi / 2, 0, 0)); s.cone(x, y - .252, 1.14, .12, .12, .012, 'cream', (pi / 2, 0, 0)); s.ball(x, y - .27, 1.16, .018, 'ink'); s.box(x + .17, y - .1, 1.12, .03, .05, .22, 'mustard', .01)
def lamp2(s, x, y, n, h=3.7):
    i = s.mat('plum', .4); s.cone(x, y, .12, .13, .09, .24, i); s.cone(x, y, h / 2, .05, .04, h, i); s.box(x, y, h, .32, .32, .06, i); s.box(x, y, h + .06, .24, .24, .34, s.mat('#ffe2a0', .3, 16 if n else 1.0), .03); s.cone(x, y, h + .49, .24, .03, .2, i)
    if n: s.light(x, y - .1, h - .15, 120, '#ffc070', .2)
def home(K, o):   # o: night, wet, door (front door open), cellar (basement door open), lights (lamps in the house), morning, near (plants near the camera)
    s = K; n, wet = o.get('night', 0), o.get('wet', 0); soil = s.tex('soil', '#7f9450')
    for x0, x1, y0, y1 in ((-95, 95, -60, 8.05), (-95, -4.15, 8.05, 120), (-1.35, 95, 8.05, 120), (-4.15, -1.35, 12.2, 120)): s.box((x0 + x1) / 2, (y0 + y1) / 2, -.5, x1 - x0, y1 - y0, .48, soil, 0)
    # ---- street ----
    s.box(0, -7.5, -.14, 190, 5.4, .13, s.tex('asphalt', '#5f5b74' if wet else '#7a7486', wet=wet), 0); [s.box(-48 + i * 2.4, -7.5, -.008, 1.2, .14, .006, '#fff3dc', 0) for i in range(41)]; PV = s.tex('tile', '#d9c5ac', '#cdb69c', w=.8, h=.8, rough=.22 if wet else .6)
    for y in (-4.0, -11.0): s.box(0, y, -.1, 190, 1.55, .12, PV, .01); s.box(0, y + (-.84 if y > -6 else .84), -.1, 190, .16, .13, s.tex('stone', '#cbbca6'), .02)
    for i, x in enumerate((-39, -30, -21, -12.6, -6.4, 4.9, 13.8, 22, 31, 40)): lamp2(s, x, -3.5, n and abs(x) < 24); s.tree(x + 3.2, -3.45, 3.7 + .5 * (i % 3), leaves=1 if abs(x) < 16 else .45) if i != 4 else None
    CC = ['#e0473f', '#3f8fc0', '#f2b13a', '#5fae7a', '#e8e0ee', '#8a5ac0']
    for i, x in enumerate((-35, -26, -16.5, -9.4, 8.6, 17.8, 27, 36)): s.car(x, -5.55, CC[i % 6], pi / 2, z=0)
    # ---- the row of houses, gardens with different fences ----
    xs = [(-43, 5), (-33, 2), (-23, 7), (-13, 1), (12.6, 3), (22.6, 4), (32.6, 6), (42.8, 9)]
    for x, k in xs:
        home2(s, x, 1.4 + .6 * (k % 2), k, o, far=abs(x) > 30); s.box(x, -1.2, -.01, 1.1, 4.6, .04, PV, .01); ab = abs(x) < 26
        if k % 3 == 0: SP.fencew(s, x - 4.7, x - .7, -3.0); SP.fencew(s, x + .7, x + 4.7, -3.0)
        elif k % 3 == 1: hedge(s, x - 4.7, x - .7, -3.0); hedge(s, x + .7, x + 4.7, -3.0)
        else: [s.box(x + a * 2.7, -3.0, 0, 4.0, .28, .62, s.tex('brick', '#d98a68'), .02) for a in (-1, 1)]; [s.box(x + a * 2.7, -3.0, .62, 4.1, .36, .08, 'cream', .02) for a in (-1, 1)]
        mailb(s, x + 1.0, -2.7, C6[(k + 2) % 6]); s.tree(x - 3.2, -.7, 2.9 + .4 * (k % 3), leaves=.8 if ab else .4); s.tree(x + 5.0, 3.4, 5.0 + .5 * (k % 3), leaves=.8 if ab else .4); s.tree(x - 5.0, 7.6, 5.6, leaves=.5); [s.bush(x + a, 1.0, 1.3) for a in (-2.9, 2.6)]; s.bush(x + 3.4, -2.2, 1.2)
        if ab: bench(s, x + 2.3, -.4) if k % 2 else s.ball(x + 2.4, -1, .28, .28, C6[k % 6]); s.grass(x - 4.8, x + 4.8, -2.8, 1.2, 4200, .1, '#8fb04f', '#c9d884', skip=lambda a, b: abs(a - x) < .62)
    # ---- behind: more roofs, trees, town ----
    for i in range(10): home2(s, -46 + i * 10.3 + (i % 2), 19 + 1.5 * (i % 3), i + 3, o, far=1)
    for i in range(12): x = -52 + i * 9.6; s.box(x, 42 + 3 * (i % 2), 0, 7, 6, 5 + 2 * (i % 3), WALLS[(i * 5) % 8], .03); roof(s, x, 42 + 3 * (i % 2), 5 + 2 * (i % 3), 7.6, 6.8, 2, *ROOFS[i % 4]); [s.box(x - 2 + a * 2, 38.95 + 3 * (i % 2), 1.2 + z * 2.2, 1, .1, 1.1, s.mat('#ffd488', .3, 2.4) if n and (i + a + z) % 2 else '#7fb6c6', 0) for a in range(3) for z in range(2 + i % 3)]
    for i in range(26): s.tree(-60 + i * 4.8, 13.5 + 2.2 * (i % 3), 4.6 + .7 * (i % 4), leaves=.35)
    for i in range(22): s.tree(-64 + i * 6, 31 + 2 * (i % 3), 6 + (i % 4), leaves=.3)
    for i in range(6): x = -34 + i * 14; s.box(x, 64, 0, 6, 6, 12 + 4 * (i * 7 % 4), ['#b9b0cf', '#c9b8c8', '#a9b8d0'][i % 3], .05); [s.box(x - 2 + a * 1.3, 60.9, 2 + z * 1.9, .7, .1, 1, s.mat('#ffd488', .3, 2.4) if n and (i * 3 + a * 5 + z) % 3 else '#8fb6cc', 0) for a in range(4) for z in range(5 + 2 * (i * 7 % 4))]
    # ---- Juno's house: outside ----
    W1, TR = s.tex('plaster', '#ffcf7a'), 'cream'; FY = 1.5; X0, X1 = -4.2, 4.75; lt = s.mat('#ffd488', .3, 2.4)
    def wall(x0, x1, z0, z1, y=FY + .08, t=.16, m=W1): s.box((x0 + x1) / 2, y, z0, x1 - x0, t, z1 - z0, m, 0)
    wall(X0, -3.27, 0, 2.9); wall(-3.27, -2.23, 2.2, 2.9); wall(-2.23, .5, 0, 2.9); wall(.5, 2.9, 0, .95); wall(.5, 2.9, 2.35, 2.9); wall(2.9, X1, 0, 2.9)
    IW = s.tex('plaster', '#f3dcae'); wall(X0, -3.27, 0, 2.8, FY + .18, .05, IW); wall(-3.27, -2.23, 2.2, 2.8, FY + .18, .05, IW); wall(-2.23, -1.45, 0, 2.8, FY + .18, .05, IW)
    for x in (X0 + .08, X1 - .08): s.box(x, 4.85, 0, .16, 6.9, 2.9, W1, 0)
    s.box(.275, 8.28, 0, 8.95, .16, 2.9, W1, 0) if 0 else None
    for a in (-1, 1): s.box(1.7 + a * 1.2, FY - .03, .95, .1, .16, 1.4, TR, .01)
    s.box(1.7, FY - .03, 2.35, 2.51, .174, .1, TR, .01); s.box(1.7, FY - .08, .86, 2.7, .3, .1, TR, .02); s.box(1.7, FY + .02, .95, .05, .05, 1.4, TR, 0); s.box(1.7, FY + .02, 1.75, 2.4, .05, .05, TR, 0); s.box(1.7, FY - .2, .8, 2.3, .26, .22, 'coral', .03); [s.ball(.68 + i * .17, FY - .22, 1.1, .1, C6[i % 5]) for i in range(13)]
    s.box(.275, 4.9, 2.9, 9.15, 7.2, .2, TR, .03); s.box(.275, 4.9, 3.1, 8.95, 6.8, 2.5, W1, .02); roof(s, .275, 4.9, 5.6, 9.9, 7.8, 2.2, '#4a74a8', '#6b95c4')
    for i, x in enumerate((-2.75, .25, 3.2)): win(s, x, 1.5, 3.65, 1.25, 1.35, lit=n and i != 1, k=2 + i)
    s.box(-1.2, 1.9, 6.2, 2.1, 2.2, 1.5, W1, .02); win(s, -1.2, .8, 6.35, 1.0, 1.0, lit=n, k=0, box=0, shut=0); roof(s, -1.2, 1.8, 7.7, 2.6, 2.6, .8, '#4a74a8', '#6b95c4'); s.box(3.0, 6.2, 6.9, .8, .8, 1.9, 'brick', .03); s.box(3.0, 6.2, 8.8, .95, .95, .14, TR, .02)
    s.box(-2.75, 1.0, -.04, 2.1, 1.1, .08, s.tex('stone', '#efdcbc'), .03); [s.box(-2.75 + a * .6, FY - .05, 0, .16, .2, 2.28, TR, .02) for a in (-1, 1)]; s.box(-2.75, FY - .05, 2.2, 1.37, .214, .16, TR, .02); roof(s, -2.75, .75, 2.5, 2.3, 1.7, .55, '#4a74a8', '#6b95c4'); [s.cone(-2.75 + a * .95, .15, 1.25, .06, .06, 2.5, TR) for a in (-1, 1)]; s.ball(-2.75, .9, 2.38, .1, s.mat('#fff0c4', .4, 16 if n else 3))
    if n: s.light(-2.75, .6, 2.15, 60, '#ffc37a', .15)
    DC = s.mat('#d8433a', .32, coat=.7)
    if o.get('door'): s.box(-3.24, 2.15, .02, .07, .95, 2.15, DC, .02); s.ball(-3.17, 2.5, 1.0, .05, s.tex('metal', '#e2b04a'))
    else: s.box(-2.75, FY + .02, .02, 1.03, .08, 2.18, DC, .02); s.box(-2.75, FY - .03, 1.2, .5, .03, .65, s.mat('#ffd488' if n else '#8fd0dc', .1, 2 if n else 0), .02); s.ball(-2.38, FY - .07, 1.0, .05, s.tex('metal', '#e2b04a'))
    # garden
    [s.box(-2.75, -2.75 + i * .62, -.02, 1.25, .54, .05, s.tex('stone', '#dcc9ab'), .03, (0, 0, s.R.uniform(-.05, .06)), True) for i in range(6)]; s.grass(-7.2, 6.6, -2.7, 1.3, 17000, .1, '#8fb04f', '#c9d884', skip=lambda a, b: abs(a + 2.75) < .74 or (a < -5.0 and b > 9)); SP.fencew(s, -7.6, -3.55, -3.0); SP.fencew(s, -1.95, 6.0, -3.0); [s.box(-2.75 + a * .8, -3.0, 0, .16, .16, 1.15, TR, .03) for a in (-1, 1)]; o.get('nomail') or mailb(s, -1.7, -3.3, '#e0473f')
    s.tree(4.6, -1.1, 3.7); s.tree(-6.3, -.4, 3.2); s.tree(-7.0, 5.0, 5.4); [s.bush(x, 1.05, w) for x, w in ((-.8, 1.5), (3.9, 1.5), (-4.6, 1.0))]; bench(s, 1.7, .55); SP.plant(s, -3.85, .9, 0, 1.0, 'teal'); SP.plant(s, -1.6, .95, 0, .95, 'mustard'); s.box(7.9, -.6, -.02, 2.6, 4.6, .05, PV, .01); s.car(7.9, -.6, '#4fa8c0', 0, z=.02)
    for i in range(70): x = s.R.uniform(-1.6, 4.0); y = -2.45 + s.R.uniform(-.25, .3); h = s.R.uniform(.2, .36); s.cone(x, y, h / 2, .007, .007, h, 'olive'); s.cone(x, y, h, .055, .055, .025, C6[i % 5])
    if o.get('park'):   # the little park on the other side of the street
        hedge(s, -45, 12, -12.9, .7); [s.tree(-44 + i * 5.2, -15.2 - 1.6 * (i % 2), 4.2 + .6 * (i % 3), leaves=.7) for i in range(11)]; [s.tree(-46 + i * 6, -20, 6, leaves=.4) for i in range(9)]; [bench(s, x, -11.5) for x in (-20, -6)]
    if o.get('near'): [s.bush(x, -12.6, 1.8) for x in (-9, -6.4, 4.6, 7.4)]; hedge(s, -12, -5.0, -12.3, .6); s.tree(7.6, -12.6, 3.4); mailb(s, 3.3, -11.6, '#3f8fc0')
    # ---- inside: kitchen (x -1.3..4.5, y 1.8..8) ----
    L = moved(s, lambda: mykitch(s, {'milk': 0}), 1.6, 4.8)
    for q in L:   # wall to the hall: made again with a wide opening
        if q.name.startswith('box') and abs(q.location.x + 1.375) < .03 and q.dimensions.y > 4 or (q.name.startswith('box') and abs(q.location.x + 1.28) < .01 and q.dimensions.y > 4): s.sc.collection.objects.unlink(q)
    KW = s.tex('plaster', '#a9d3c4')
    for y0, y1, z0, z1 in ((1.6, 3.7, 0, 2.8), (5.5, 8.1, 0, 2.8), (3.7, 5.5, 2.25, 2.8)): s.box(-1.34, (y0 + y1) / 2, z0, .08, y1 - y0, z1 - z0, KW, 0); s.box(-1.42, (y0 + y1) / 2, z0, .08, y1 - y0, z1 - z0, IW, 0)
    [s.box(-1.38, y, 0, .22, .1, 2.3, TR, .01) for y in (3.7, 5.5)]; s.box(-1.38, 4.6, 2.22, .234, 1.91, .1, TR, .01); s.box(1.6, 1.72, 0, 5.8, .04, .95, KW, 0)
    s.box(-1.38, 4.9, -.1, .3, 6.6, .102, WD0 := s.tex('wood', '#8a5230', w=3, h=.3), 0)
    MT = s.tex('metal', '#d2d6de'); s.box(-1.2, 6.65, 1.3, .1, 1.25, .76, s.mat('#2a2438', .3, coat=1), .03); s.box(-1.14, 6.65, 1.35, .02, 1.15, .66, s.mat('#15131f', .08, coat=1), .01); s.box(-1.24, 6.65, 1.5, .12, .3, .3, MT, .01)
    FR = s.mat('#f4efe2', .3, coat=1); s.box(4.12, 6.35, .03, .72, .82, 1.85, FR, .07); s.box(3.755, 6.35, 1.22, .02, .8, .012, 'ink', 0); [s.cone(3.72, 6.02, z, .018, .018, h, MT) for z, h in ((.85, .5), (1.5, .36))]; [s.box(3.75, 6.3 + a, z, .015, w, h, c, .004, (q, 0, 0)) for a, z, w, h, c, q in ((-.1, 1.45, .2, .26, 'mustard', .1), (.2, 1.4, .18, .18, 'coral', -.1), (.1, .8, .26, .2, '#8fc4e0', .06), (-.15, .7, .07, .07, 'teal', 0))]; s.cone(4.12, 6.35, 1.98, .2, .15, .16, '#c98a5a'); SP.plant(s, 4.1, 4.9, 0, 1.25, 'mustard')
    s.cone(4.46, 5.3, 1.95, .24, .24, .05, 'coral', (0, pi / 2, 0)); s.cone(4.43, 5.3, 1.95, .2, .2, .05, '#fffdf4', (0, pi / 2, 0)); s.box(4.39, 5.3, 1.94, .01, .02, .15, 'ink', 0); s.box(4.39, 5.24, 1.94, .01, .12, .02, 'ink', 0)
    for y, z, w, h, c in ((4.2, 1.35, .6, .75, '#f2c98a'), (3.3, 1.5, .75, .55, '#7fb0c8')): s.box(4.46, y, z, .05, w, h, WD0, .01); s.box(4.43, y, z + .05, .03, w - .1, h - .1, c, 0); s.ball(4.42, y, z + h * .5, (.015, w * .18, h * .2), 'cream')
    s.box(-1.26, 3.0, 1.3, .03, .5, .66, '#fffdf4', .005); s.box(-1.245, 3.0, 1.78, .02, .5, .18, '#e0473f', .005); [s.box(-1.24, 2.84 + (i % 4) * .11, 1.36 + (i // 4) * .1, .01, .07, .06, '#c9c3d6', 0) for i in range(16)]
    for x in (.8, 2.05):   # chairs behind the table
        s.box(x, 6.75, .42, .5, .48, .05, WD0, .015); [s.box(x + a * .21, 6.75 + b * .2, 0, .045, .045, .42, WD0, .01) for a in (-1, 1) for b in (-1, 1)]; [s.box(x + a * .21, 6.96, .47, .045, .045, .5, WD0, .01) for a in (-1, 1)]; s.box(x, 6.96, .8, .5, .04, .18, WD0, .015)
    # ---- hall (x -4.05..-1.45, y 1.7..8) ----
    s.box(-2.75, 4.9, -.1, 2.7, 6.6, .1, s.tex('wood', '#b5713f', w=1.6, h=.14, turn=1), 0); s.box(-2.75, 4.9, 2.8, 2.9, 6.8, .1, TR, 0); s.box(-4.02, 4.9, 0, .05, 6.6, 2.8, IW, 0); s.box(-3.98, 4.9, 0, .04, 6.6, .95, s.tex('wood', '#fff3dc', w=9, h=.13, turn=1), 0); s.box(-3.96, 4.9, .95, .07, 6.6, .06, TR, .01); WD = s.tex('wood', '#8a5230', w=1, h=.1)
    for x0, x1, z0 in ((-4.1, -3.25, 0), (-2.25, -1.4, 0), (-3.25, -2.25, 2.12)): s.box((x0 + x1) / 2, 8.06, z0, x1 - x0, .14, 2.8 - z0, IW, 0)
    [s.box(-2.75 + a * .55, 7.97, 0, .12, .08, 2.2, TR, .01) for a in (-1, 1)]; s.box(-2.75, 7.97, 2.12, 1.23, .094, .12, TR, .01); DB = s.mat('#4f7fa8', .4, coat=.4)
    if o.get('cellar'): s.box(-3.24, 7.5, .02, .06, .95, 2.08, DB, .01); s.panel(-3.205, 7.5, 1.1, .6, .8, '#6f9cc0', side=1); s.ball(-3.17, 7.12, 1.0, .04, s.tex('metal', '#e2b04a'))
    else: s.box(-2.75, 8.02, .02, .98, .07, 2.1, DB, .01); s.panel(-2.75, 7.97, 1.15, .62, .75, '#6f9cc0'); s.panel(-2.75, 7.97, .25, .62, .7, '#6f9cc0'); s.ball(-2.38, 7.95, 1.0, .045, s.tex('metal', '#e2b04a'))
    SB2 = s.tex('wood', '#c98f58', w=6, h=.5); BR = s.tex('brick', '#b8735a')   # stairs down behind the door
    [s.box(-2.75, 8.3 + i * .27, -.22 * (i + 1) - .9, 1.2, .29, .92, SB2, .01) for i in range(12)]; [s.box(-2.75 + a * .72, 10.2, -3.2, .14, 4.1, 6.0, BR, 0) for a in (-1, 1)]; s.box(-2.75, 12.2, -3.2, 1.6, .14, 6, BR, 0); s.box(-2.75, 10.2, 2.5, 1.6, 4.2, .1, WD, 0); s.box(-2.75, 10.2, -3.1, 1.6, 4.2, .1, 'slate', 0)
    s.box(-2.75, 4.7, .0, 1.15, 4.6, .016, s.tex('fabric', '#c9574a'), .005); [s.box(-2.75 + a * .5, 4.7, .012, .06, 4.5, .008, s.tex('fabric', '#f2c98a'), 0) for a in (-1, 1)]
    for y, z, w, h, c in ((3.0, 1.35, .55, .7, '#f2c98a'), (3.85, 1.5, .5, .5, '#7fb0c8'), (4.6, 1.3, .6, .75, '#e8908f')): s.box(-3.95, y, z, .05, w, h, WD, .01); s.box(-3.92, y, z + .05, .03, w - .1, h - .1, c, 0); s.ball(-3.91, y, z + h * .5, (.015, w * .18, h * .2), 'cream')
    s.box(-3.72, 6.2, 0, .5, 1.1, .46, SB2, .02); [s.box(-3.55, 5.9 + i * .22, .02, .28, .1, .09, C6[i % 5], .03) for i in range(4)]; s.box(-3.95, 6.2, 1.62, .05, 1.2, .1, WD, .01); [(s.ball(-3.88, 5.8 + i * .27, 1.66, .03, s.tex('metal', '#e2b04a')), s.box(-3.84, 5.8 + i * .27, .95, .16, .24, .68, s.tex('fabric', c), .07, soft=True)) for i, c in enumerate(('#3f6fb0', 'mustard', '#5f9b6a'))]
    SP.plant(s, -1.75, 7.45, 0, 1.0, 'coral'); s.box(-1.62, 6.3, 0, .3, .9, .8, SB2, .02); s.box(-1.62, 6.15, .8, .2, .3, .1, s.mat('#3aa08a', .3, coat=1), .03); s.cone(-1.62, 6.55, .95, .03, .05, .3, 'cream'); s.cone(-1.62, 6.55, 1.2, .17, .1, .24, s.mat('#ffe2a0', .5, 8 if n else 1))
    for y in (3.4, 6.1): s.cone(-2.75, y, 2.66, .008, .008, .3, 'ink'); s.cone(-2.75, y, 2.44, .22, .06, .2, 'mustard'); s.ball(-2.75, y, 2.36, .075, s.mat('#fff0c4', .4, 22 if o.get('lights', n) else 2))
    if o.get('lights', n): [s.light(-2.75, y, 2.2, 42, '#ffcf8c', .14) for y in (3.4, 6.1)]; s.light(1.25, 5.4, 2.3, 120, '#ffd59a', .25); s.light(-2.75, 9.4, 1.6, 20, '#bfe0ff' if o.get('blue') else '#ffcf8c', .1); s.cone(1.25, 5.4, 2.45, .26, .07, .22, 'teal'); s.ball(1.25, 5.4, 2.36, .08, s.mat('#fff0c4', .4, 22)); s.light(-2.75, 10.8, -1.6, 50, '#8fd0ff', .2)
    else: s.light(-2.75, 5, 2.3, 34, '#ffe6c0', .4); s.light(1.3, 4.2, 2.45, 70, '#fff0d8', .6)
    if not o.get('noceil', 1): pass
def cellar(K, o):   # the basement: brick walls, old washing machine at (-1.25, 3.05), stairs down on the left, the secret lift behind the wall at x .15..2.15 (o.open)
    s = K; W, D, H = 6.0, 3.6, 2.6; BR, FL = s.tex('brick', '#b9785e'), s.tex('tile', '#9a92a6', '#877f98', w=.9, h=.9, rough=.5); M = s.tex('metal', '#c9ced8'); WD = s.tex('wood', '#a8683c', w=1.6, h=.14); op = o.get('open', 0)
    s.box(0, .3, -.1, W, 6.8, .1, FL, 0); s.box(0, .3, H, W + .3, 6.9, .1, WD, 0); [s.box(x, .3, H - .18, .14, 6.8, .2, s.tex('wood', '#6f4228', w=2, h=.2), .02) for x in (-2.2, -.8, .6, 2.0)]
    for x in (-W / 2, W / 2): s.box(x, .3, 0, .14, 6.8, H, BR, 0)
    for x0, x1, z0, z1 in ((-3, .15, 0, H), (2.15, 3, 0, H), (.15, 2.15, 2.2, H)): s.box((x0 + x1) / 2, D + .1, z0, x1 - x0, .2, z1 - z0, BR, 0)
    if op:
        d = 1.0 * op; [s.box(1.15 + a * (.5 + d), D + .02, 0, 1.0, .1, 2.2, BR, 0) for a in (-1, 1)]; ST = s.tex('metal', '#aeb9cc'); s.box(1.15, 5.2, 0, 2.0, .1, 2.3, ST, 0); [s.box(1.15 + a * 1.0, 4.5, 0, .08, 1.5, 2.3, ST, 0) for a in (-1, 1)]; s.box(1.15, 4.5, 2.2, 2.0, 1.5, .08, s.mat('#dff2ff', .3, 7), 0); s.box(1.15, 4.5, -.03, 2.0, 1.5, .05, s.tex('metal', '#8d96aa'), 0)
        [s.box(1.15 + a * .96, 4.5, z, .03, 1.4, .04, s.mat('#6fe0ff', .3, 9), 0) for a in (-1, 1) for z in (.35, 1.9)]; s.box(1.15, 5.13, .9, .62, .05, 1.1, s.mat('#33405f', .3, coat=1), .02); [s.ball(.93 + (i % 6) * .088, 5.09, 1.0 + (i // 6) * .088, .03, s.mat('#ffe27a', .3, 3)) for i in range(60)]; s.ball(1.15, 5.08, .95, .05, s.mat('#ff3a3a', .3, 6)); [s.box(1.15 + a * 1.03, D - .06, 0, .07, .1, 2.24, s.mat('#6fe0ff', .3, 5), 0) for a in (-1, 1)]; s.light(1.15, 4.3, 1.8, 170, '#9fdcff', .3); s.light(1.15, 3.1, 1.3, 60, '#8fd4ff', .4)
    else: s.box(1.15, D + .03, 0, 2.0, .1, 2.2, BR, 0)
    WM = s.mat('#f4efe2', .35, coat=.8); x, y = -1.25, 3.08; s.box(x, y, .05, .86, .78, 1.02, WM, .05); s.box(x, y, 1.07, .9, .8, .05, '#d9d2c0', .02); s.box(x, y + .28, 1.1, .86, .2, .24, WM, .04); s.cone(x, y - .395, .5, .29, .29, .05, M, (pi / 2, 0, 0)); s.cone(x, y - .42, .5, .24, .24, .04, s.mat('#3a5a78', .06, coat=1), (pi / 2, 0, 0)); s.cone(x + .24, y - .41, .9, .085, .085, .07, s.mat('#e0473f', .3, coat=1), (pi / 2, 0, 0)); s.box(x + .24, y - .46, .9, .018, .03, .07, 'cream', 0); [s.cone(x - .28 + i * .13, y - .4, .9, .035, .035, .04, c, (pi / 2, 0, 0)) for i, c in enumerate(('mustard', 'teal'))]; [s.box(x + a * .34, y - .3, 0, .1, .1, .07, 'ink', .01) for a in (-1, 1)]; s.box(x + .1, y - .392, .18, .2, .012, .12, '#c98a5a', .01, (0, .3, 0)); s.tube([(x - .3, 3.5, .9), (x - .3, 3.55, 1.5), (x - .3, 3.5, 2.4)], .04, M)
    s.tube([(-2.9, 3.4, 2.2), (.1, 3.4, 2.2), (2.9, 3.4, 2.32)], .05, s.tex('metal', '#c98a5a')); s.tube([(-2.9, 3.45, 2.05), (2.9, 3.45, 2.12)], .03, M); [s.cone(q, 3.4, 2.22, .075, .075, .06, M, (0, pi / 2, 0)) for q in (-2, -.3, 2.5)]
    s.box(-2.45, 3.3, 1.35, .9, .42, .04, WD, .01); [s.box(-2.75 + i * .22, 3.3, 1.39, .15, .15, .22 + .05 * (i % 2), C6[(i + 1) % 6], .03) for i in range(4)]; s.box(2.6, 2.2, 0, .5, 1.5, .8, WD, .02); s.box(2.6, 2.5, .8, .32, .5, .26, s.mat('#d8362e', .3, coat=1), .03); [s.box(2.62, 1.75 + i * .16, .8, .22, .05, .26 - .03 * i, C6[i % 6], .01) for i in range(3)]
    for i in range(3): s.box(2.45 - .1 * i, .9 - .05 * i, .38 * i, .6 - .08 * i, .55, .38, s.tex('wood', '#c9935a', w=3, h=3), .02)
    s.cone(-.35, 3.25, .2, .2, .24, .4, s.mat('#f0e2c0', .7)); [s.ball(-.35 + .1 * math.cos(i * 1.6), 3.25 + .1 * math.sin(i * 1.6), .44 + .03 * (i % 2), .11, C6[i % 6]) for i in range(6)]; s.tube([(-.05, 3.45, .0), (.0, 3.48, 1.4)], .018, WD); s.scatter(s.tuft(), '#d9d2c0', [(-.05, 3.44, .16, .2, i, __import__('mathutils').Vector((0, 0, -1))) for i in range(6)], 'mop')
    [s.box(-2.5, .1 + i * .28, 0, .95, .3, max(.1, 2.5 - .24 * (i + 1)), s.tex('wood', '#b5713f', w=1.2, h=.18), .01) for i in range(9)]; s.tube([(-2.0, -.1, 3.1), (-2.0, 2.6, .95)], .035, s.tex('wood', '#8a5230')); [s.cone(-2.0, .1 + i * .56, 1.55 + .45 - .24 * i * 2 + .2, .02, .02, .95, 'cream') for i in range(5)]
    s.tube([(.0, 1.6, 2.5), (.02, 1.6, 2.1)], .008, 'ink'); s.ball(.02, 1.6, 2.02, .07, s.mat('#ffe6a0', .3, 18)); s.light(.02, 1.5, 1.9, 75 if not op else 45, '#ffc37a', .1)
SETS = {**DR.SETS, 'home': home, 'homex': home, 'cellar': cellar}
INDOOR = set(DR.INDOOR) | {'cellar'}
