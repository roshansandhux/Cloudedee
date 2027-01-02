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
def quads(s, name, L, m):   # many flat rectangles in one mesh. L: (centre, half side a, half side b) as vectors
    import bpy
    vs, fs = [], []
    for c, a, b in L: i = len(vs); vs += [[c[k] + u * a[k] + v * b[k] for k in range(3)] for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; fs.append((i, i + 1, i + 2, i + 3))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.materials.append(s.m(m)); return s.link(bpy.data.objects.new(name, me))
def tower(s, x, y, w, d, h, k, W, z=0):   # a skyscraper; its windows are collected in W
    c = ['#f2c48a', '#8fc4b4', '#e59a86', '#a9b8e0', '#f0dcc0', '#d8a8c8', '#7fb6cc', '#f0b45a'][k % 8]; M = s.tex('plaster', c); R = s.R; t = k % 4; P = []
    if t == 0: P = [(w, d, z, h)]
    elif t == 1: P = [(w, d, z, h * .62), (w * .74, d * .74, z + h * .62, h * .38)]
    elif t == 2: P = [(w, d, z, h * .45), (w * .82, d * .82, z + h * .45, h * .32), (w * .6, d * .6, z + h * .77, h * .23)]
    else: P = [(w * .9, d * .9, z, h)]; [s.box(x + a * w * .45, y + b * d * .45, z, w * .1, d * .1, h + 1.5, 'cream', .05) for a in (-1, 1) for b in (-1, 1)]
    for a, b, z0, hh in P:
        s.box(x, y, z0, a, b, hh, M, .12); s.box(x, y, z0 + hh, a + .5, b + .5, .5, 'cream', .08); nx, ny, nz = max(2, int(a / 2.1)), max(2, int(b / 2.1)), max(1, int(hh / 3))
        for f in range(nz):
            q = z0 + (f + .55) * hh / nz
            for i in range(nx): u = x + (i + .5 - nx / 2) * a / nx; W[R.random() < .34].append(((u, y - b / 2 - .05, q), (.66, 0, 0), (0, 0, .82)))
            for i in range(ny): u = y + (i + .5 - ny / 2) * b / ny; [W[R.random() < .34].append(((x + g * (a / 2 + .05), u, q), (0, .66, 0), (0, 0, .82))) for g in (-1, 1)]
    a, b, z0, hh = P[-1]; T = z0 + hh + .5
    if k % 3 == 0: s.cone(x, y, T + 3, .14, .04, 6, 'plum'); s.ball(x, y, T + 6.1, .35, s.mat('#ff5a4a', .3, 9))
    elif k % 3 == 1: s.cone(x + a * .2, y, T + 1.5, 1.3, 1.3, 2.4, s.tex('wood', '#a8683c')); s.cone(x + a * .2, y, T + 3.2, 1.5, .1, 1.1, 'coral')
    else: s.box(x, y, T, a * .8, b * .8, .25, '#7fa04a', .05); [s.ball(x + R.uniform(-.3, .3) * a, y + R.uniform(-.3, .3) * b, T + .9, R.uniform(.8, 1.3), 'sage') for _ in range(5)]
def metro(s, x, y, z, n, c='#e0473f'):   # train along x, n carriages, nose to -x
    M = s.mat(c, .25, coat=1); G = s.mat('#ffeebb', .2, 2.4)
    for i in range(n):
        u = x + i * 9.4; s.box(u, y, z + .35, 9, 2.5, 2.6, M, .5, soft=True); s.box(u, y, z + 1.0, 9.06, 2.56, .18, 'mustard', 0); [s.box(u - 3.4 + j * 1.7, y, z + 1.55, 1.2, 2.58, .9, G, 0) for j in range(5)]; s.box(u, y, z, 8, 1.8, .4, '#3a2a45', .05)
def haven(K, o):   # the city under the house. Views look along +y: park and dock y -40..-8, river -8..6, shops y 19, railway y 28 (height 8), square with the statue's base (0, 60), city hall y 84. opts: sky (colour), night, lift (height of the glass lift at y -46), balc (balcony, floor 14 m), dock, statue0
    import bpy
    from mathutils import Vector as V, noise as N
    s = K; R = s.R; n = o.get('night', 0); W = {False: [], True: []}; PV = s.tex('tile', '#dcc8ae', '#cfb89c', w=1.2, h=1.2, rough=.5); ST = s.tex('stone', '#cbb9a4'); RD = s.tex('asphalt', '#6f6a80'); GR = s.tex('soil', '#86a050'); CR = 'cream'
    # ---- ground, river ----
    s.box(0, -44, -3, 400, 72, 2.9, GR, 0); s.box(0, 106, -3, 400, 200, 2.9, PV, 0); s.box(0, -1, -3.2, 400, 15, .3, '#3f8fa0', 0); WA = s.tex('tile', '#3aa6b4', '#47b4bc', w=2.6, h=.35, rough=.05); s.box(0, -1, -1.35, 400, 14.4, .1, WA, 0)
    for y in (-7.9, 6.1): s.box(0, y, -2.6, 400, .8, 2.75, ST, .05); [s.cone(x, y, .6, .05, .05, 1.0, 'plum') for x in range(-90, 92, 3) if abs(x) > 5]; [s.tube([(a, y, 1.08), (b, y, 1.08)], .05, 'plum') for a, b in ((-90, -5), (5, 90))]
    for x0 in (0, -60, 60):   # bridges
        s.box(x0, -1, -.25, 9, 16, .35, RD if x0 == 0 else ST, .05); [s.box(x0 + a * 4.6, -1, 0, .35, 16, 1.0, CR, .06) for a in (-1, 1)]; s.box(x0, -1, -1.5, 8.6, 1.4, 1.3, ST, .1)
        for a in (-1, 1): [s.tube([(x0 + a * 4.6, -9, .6), (x0 + a * 4.6, -5, 4.6), (x0 + a * 4.6, 3, 4.6), (x0 + a * 4.6, 7, .6)], .22, 'coral')]; [s.cone(x0 + a * 4.6, -5 + i * 1.6, 2.2, .05, .05, 2.9, 'coral') for i in range(6)]
    # ---- streets ----
    for x in (0, -38, 38, -74, 74): s.box(x, 24 if x == 0 else 60, -.09, 8, 36 if x == 0 else 108, .1, RD, 0); [s.box(x, 8 + i * 3, .012, .2, 1.5, .01, '#fff3dc', 0) for i in range(11 if x == 0 else 30)]
    s.box(0, 12.5, -.09, 260, 7, .11, RD, 0); [s.box(-100 + i * 3, 12.5, .022, 1.5, .18, .01, '#fff3dc', 0) for i in range(67)]; s.box(0, 41, -.085, 260, 6, .1, RD, 0); [s.box(a * 5.2 + i * .0, 12.5, .03, .5, 6.4, .01, '#fff3dc', 0) for a in (-1, 1) for i in range(1)]
    CC = ['#e0473f', '#3f8fc0', '#f2b13a', '#5fae7a', '#efe6f2', '#8a5ac0']
    for i in range(22): x = -92 + i * 8.7 + R.uniform(-1, 1); s.car(x, 10.9 if i % 2 else 14.1, CC[i % 6], pi / 2 if i % 2 else -pi / 2, z=0) if abs(x) > 4.5 else None
    for i in range(5): s.car(-2 if i % 2 else 2, 20 + i * 4.4, CC[(i * 2 + 1) % 6], pi if i % 2 == 0 else 0, z=0) if o.get('cars', 1) else None
    for x in range(-86, 87, 12):
        if abs(x) > 6: lamp2(s, x, 8.2, n, 4.2); s.tree(x + 5, 8.3, 4.2 + .5 * (x % 3), leaves=.7 if abs(x) < 40 else .35)
    for a in (-1, 1): [(s.tree(a * 6.2, 19 + i * 7, 4.0, leaves=.8), lamp2(s, a * 5.4, 22.5 + i * 7, n, 3.8)) for i in range(3)]
    # ---- shops along the river road, front y 19 ----
    for i, x in enumerate((-90, -79, -67.5, -56.5, -45.5, -31, -21, -11.5, 11.5, 21, 31, 45.5, 56.5, 67.5, 79, 90)): s.facade(x, 19, 8.6, 2 + (i * 7) % 3, WALLS[(i * 3) % 8], i); s.box(x, 21.6, 0, 8.6, 5, 3.3 * (2 + (i * 7) % 3), s.tex('plaster', WALLS[(i * 3) % 8]), .03)
    # ---- railway on arches ----
    s.box(0, 29, 7.4, 300, 4.6, .7, ST, .05); [s.box(0, 29 + a * 2.2, 8.1, 300, .25, .7, CR, .03) for a in (-1, 1)]; [s.box(x, 29, 0, 1.4, 3.6, 7.5, ST, .1) for x in range(-144, 145, 12) if abs(x) > 5 and abs(abs(x) - 38) > 4]; [s.box(0, 29 + a * .7, 8.1, 300, .1, .14, s.tex('metal', '#8a8fa0'), 0) for a in (-1, 1)]
    metro(s, o.get('train', 9), 29, 8.2, 5); metro(s, -88, 29, 8.2, 4, '#3f8fc0')
    # ---- square, base of the statue, city hall ----
    s.box(0, 62, -.08, 62, 36, .1, s.tex('tile', '#f0dcc0', '#e2b98f', w=1.6, h=1.6, rough=.35), 0); s.cone(0, 60, .2, 6.4, 6.2, .4, ST); s.cone(0, 60, .6, 5.4, 5.2, .5, ST); s.box(0, 60, .8, 6.4, 6.4, 4.2, s.tex('stone', '#e8d8c0'), .15); s.box(0, 60, 5.0, 7.2, 7.2, .5, CR, .1); s.box(0, 56.75, 2.0, 4.6, .12, 1.8, s.mat('#f2b93a', .25, metal=1), .04)
    for a in (-1, 1):
        s.cone(a * 15, 57, .35, 4.6, 4.6, .8, ST); s.cone(a * 15, 57, .78, 4.1, 4.1, .06, s.mat('#58c4d0', .05, coat=1)); s.cone(a * 15, 57, 1.3, .5, .3, 1.6, ST); s.ball(a * 15, 57, 2.4, .6, s.mat('#aee8ee', .1, .6)); [bench(s, a * 15 + b * 5.6, 50) for b in (-1, 1)]; [s.tree(a * (23 + 3 * (i % 2)), 49 + i * 5.5, 5, leaves=.6) for i in range(5)]; [lamp2(s, a * 9, 50 + i * 9, n, 4.4) for i in range(3)]
    CH = s.tex('plaster', '#fff0d6'); s.box(0, 92, 0, 44, 16, 15, CH, .1); s.box(0, 91, 15, 46, 18.6, .9, 'mustard', .1); [s.box(0, 82.6 - i * .55, 0, 20 + i * 1.1, .6, 1.5 - i * .25, ST, .02) for i in range(6)]; [s.cone(-9 + i * 3.6, 82.9, 8, .7, .6, 13, CR) for i in range(6)]; s.box(0, 83, 14.4, 21, 2.6, 1.2, CR, .05)
    s.poly([(-11, 15.6), (11, 15.6), (0, 20)], 'mustard', 2.4, at=82.2); s.cone(0, 92, 19, 7, 7, 7, CH); s.ball(0, 92, 22.4, (7.3, 7.3, 6.4), s.tex('metal', '#4fa89c', rough=.35)); s.cone(0, 92, 30.5, .5, .1, 5, 'mustard'); s.box(0, 83.95, 1.5, 3.4, .2, 5.4, s.tex('wood', '#8a5230'), .03)
    for f in range(3): [W[R.random() < .5].append(((x, 83.9, 4 + f * 4.2), (.8, 0, 0), (0, 0, 1.3))) for x in (-20, -17, -14, 14, 17, 20)]
    # ---- towers and houses ----
    k = 0
    for y, hs in ((48, 20), (62, 30), (77, 40), (96, 52), (116, 58), (138, 46)):
        for x in (-122, -108, -94, -84, -64, -52, -46, -28, 28, 46, 52, 64, 84, 94, 108, 122) if y < 90 else (-130, -112, -96, -84, -64, -48, -32, 32, 48, 64, 84, 96, 112, 130) if y < 110 else range(-126, 127, 18):
            if 46 < x < 112 and y in (62, 77) or -112 < x < -52 and y == 62 or abs(x) in (52, 94) and y < 90 or y == 48 and abs(x) in (28,): continue
            k += 1; tower(s, x + R.uniform(-1, 1), y + R.uniform(-1, 1), R.uniform(8.5, 11.5), R.uniform(8.5, 11), hs * R.uniform(.55, 1.15), k, W)
    for i in range(44): x = -125 + (i % 22) * 11.9; y = -52 - 9 * (i // 22); s.box(x, y, 0, 7, 6, 4.5 + i % 3, WALLS[(i * 3) % 8], .03); roof(s, x, y, 4.5 + i % 3, 7.6, 6.8, 2.2, *ROOFS[i % 4]); [W[(i + a) % 2 == 0].append(((x + a * 2, y + 3.05, 2.4), (.55, 0, 0), (0, 0, .7))) for a in (-1, 1)]
    # ---- stadium right, funfair left ----
    X, Y = 78, 68; s.cone(X, Y, .1, 19, 19, .2, '#5fa84a'); [s.box(X - 15 + i * 5, Y, .2, 2.5, 22, .03, '#73bb57', 0) for i in range(7)]; s.poly([(X + math.cos(a / 24 * pi) * 9, Y + math.sin(a / 24 * pi) * 9) for a in range(48)], '#fff6e6', .02, 'xy', .26)
    for i in range(48):
        a = i / 48 * 2 * pi; c = C6[i % 6]
        for j in range(5): s.box(X + math.cos(a) * (20 + j * 1.5), Y + math.sin(a) * (20 + j * 1.5), 0, 1.5, 3.9, 1.6 + j * 1.5, c if j else CR, .05, (0, 0, a))
    for a in (.8, 2.3, 3.9, 5.5): u, v = X + math.cos(a) * 29, Y + math.sin(a) * 29; s.cone(u, v, 11, .4, .25, 22, CR); s.box(u, v, 21, 4, .6, 2.4, s.mat('#fff6d0', .3, 7), .05, (0, 0, a + pi / 2))
    X, Y = -82, 62; s.tube([(X + math.cos(i / 16 * 2 * pi) * 13, Y, 16 + math.sin(i / 16 * 2 * pi) * 13) for i in range(17)], .35, 'coral'); [s.tube([(X, Y, 16), (X + math.cos(i / 8 * pi) * 13, Y, 16 + math.sin(i / 8 * pi) * 13)], .12, CR) for i in range(16)]; [s.tube([(X + a * 7, Y, 0), (X, Y, 16)], .4, 'plum') for a in (-1, 1)]
    [s.ball(X + math.cos(i / 8 * pi) * 13, Y - .8, 15 + math.sin(i / 8 * pi) * 13, 1.1, C6[i % 6]) for i in range(16)]; [(s.cone(X - 20 + i * 8, 52, 2, 3, 3, 4, C6[i % 6]), s.cone(X - 20 + i * 8, 52, 5.4, 3.6, .1, 3, CR)) for i in range(6)]
    # ---- roller coaster between the towers ----
    TR = [(-74, 40, 10), (-60, 41, 30), (-38, 44, 36), (-20, 46, 20), (-6, 45, 30), (8, 44, 42), (24, 46, 34), (34, 45, 18), (48, 43, 26), (62, 44, 38), (80, 46, 24), (100, 50, 12)]
    for a in (-.55, .55): s.tube([(x, y + a, z) for x, y, z in TR], .16, s.mat('#ffd23f', .35, .5))
    s.tube([(x, y, z - .6) for x, y, z in TR], .26, s.mat('#e0473f', .35)); [s.cone(x, 46.5, (z - 2) / 2, .35, .28, z - 2, CR) for x, z in ((-60, 29), (-38, 35), (24, 33), (62, 37), (48, 25), (8, 41)) if x != 8]
    # ---- near bank: park, dock ----
    s.grass(-46, 46, -24, -8.6, 26000, .22, '#8fb04f', '#c9d884', skip=lambda a, b: abs(a) < 5 or abs(b + 12.5) < 1.1); s.box(0, -12.5, -.08, 200, 2.0, .1, PV, .01); s.box(0, -27, -.09, 9, 38, .1, RD, 0)
    for i in range(20): x = -76 + i * 8; s.tree(x, -17 - 3 * (i % 3), 4.6 + .7 * (i % 3), leaves=.8 if abs(x) < 34 else .35) if abs(x) > 7 else None
    for i in range(18): x = -100 + i * 11.7; s.tree(x, -34 - 4 * (i % 2), 6, leaves=.3) if abs(x) > 7 and not o.get('balc') else None
    [(bench(s, x, -10.6), lamp2(s, x + 2.5, -10.4, n, 3.6), s.bush(x - 3, -10.2, 1.5)) for x in (-30, -18, 18, 30)]
    if o.get('dock'):
        WD = s.tex('wood', '#b5713f', w=3, h=.2, turn=1); s.box(-10, -5.2, -.15, 2.9, 7.2, .14, WD, .02); [s.cone(-10 + a * 1.35, y, -.6, .11, .11, 1.9, 'walnut') for a in (-1, 1) for y in (-7.6, -5, -2)]
    elif 1: s.box(-10, -10.2, -.02, 5, 2.4, .05, GR, .01)
    # ---- the cave: rock walls and the ceiling of screens ----
    def ring(bm):
        m, q = 300, 70; g = []
        for j in range(q + 1):
            z = -4 + j / q * 106; L = []
            for i in range(m): a = i / m * 2 * pi; c = V((math.cos(a), math.sin(a), 0)); r = 1 - .16 * max(0, (z - 55) / 47) ** 2 + .09 * N.noise(V((c.x * 7, c.y * 7, z * .05))) + .09 * abs(N.noise(V((c.x * 20, c.y * 20, z * .09)))) + .016 * N.noise(V((c.x * 52, c.y * 52, z * .34))); L.append(bm.verts.new((c.x * 172 * r, 50 + c.y * 132 * r, z)))
            g.append(L)
        [bm.faces.new((g[j][i], g[j][(i + 1) % m], g[j + 1][(i + 1) % m], g[j + 1][i])) for j in range(q) for i in range(m)]
    q = s.obj(s.mesh('cave', ring, False), s.tex('stone', '#8a6a86' if not n else '#4a3f6a'), (0, 0, 0)); q.visible_shadow = False
    sk = o.get('sky', '#7cc4ee'); C = [s.cone(0, 50, 97, 150, 150, .5, s.mat(sk, .6, o.get('glow', .9)))]; P = []
    for i in range(-14, 15): P += [((i * 11, 50, 96.6), (.12, 0, 0), (0, 150, 0)), ((0, 50 + i * 11, 96.6), (150, 0, 0), (0, .12, 0))]
    C.append(quads(s, 'grid', P, s.mat('#4f8fc4', .6, .5))); cl = s.mat(o.get('cloud', '#fff6ea'), .6, .9 if not n else .15)
    for i in range(15):
        x, y = -95 + (i * 67) % 190, 30 + (i * 41) % 110
        C += [s.ball(x + R.uniform(-9, 9), y + R.uniform(-4, 4), 95.5, (R.uniform(4, 9), R.uniform(2.5, 5), .5), cl) for _ in range(6)]
    for c in C: c.visible_shadow = False
    for c in s.sc.collection.objects:
        if c.name.startswith('cave'): c.visible_shadow = False
    quads(s, 'dark', W[False], s.mat('#4f8ca4' if not n else '#26305a', .08, coat=1)); quads(s, 'lit', W[True], s.mat('#ffd884', .3, 2.2 if not n else 5))
    # ---- lift and balcony ----
    if o.get('lift'):
        z = o['lift']; M = s.tex('metal', '#b9c4d8'); [s.cone(a * 1.35, -44.6, z + 1.3, .05, .05, 2.7, M) for a in (-1, 1)]; s.box(0, -47.2, z - .12, 3, .9, .12, s.tex('metal', '#6a7490'), .02); s.box(0, -44.55, z + .98, 2.8, .07, .07, M, .02); s.box(0, -46, z + 2.62, 3, 3, .1, M, .02); s.box(0, -44.55, z, 2.8, .06, .1, M, .01); [s.tube([(a * 1.9, -44.4, 0), (a * 1.9, -44.4, 100)], .09, M) for a in (-1, 1)]
    if o.get('balc'):
        z = 14; WD = s.tex('wood', '#c98f58', w=2.4, h=.16); s.box(0, -32, z - .3, 9, 4.4, .3, WD, .02); M = 'plum'; [s.cone(-4.3 + i * .36, -29.95, z + .5, .018, .018, 1.0, M) for i in range(25)]; s.box(0, -29.95, z + 1.0, 8.9, .1, .07, s.tex('wood', '#8a5230', w=2, h=.2), .02); W1 = s.tex('plaster', '#ffcf9a')
        s.box(4.6, -32, z, .3, 4.4, 4, W1, .02); s.box(-4.6, -32, z, .3, 4.4, 4, W1, .02); SP.plant(s, -3.8, -30.6, z, 1.1, 'coral') if 0 else None; s.cone(-3.9, -30.5, z + .22, .2, .28, .44, 'coral'); [s.ball(-3.9 + a * .2, -30.5 + b * .15, z + .68 + .2 * abs(a - b), .24, 'sage') for a in (-1, 0, 1) for b in (-1, 1)]
        for x in (-.95, .95): s.box(x, -31.3, z + .42, .62, .58, .07, WD, .02); s.box(x, -31.56, z + .49, .62, .06, .62, WD, .02); [s.box(x + a * .27, -31.3 + b * .25, z, .06, .06, .42, WD, .01) for a in (-1, 1) for b in (-1, 1)]
        s.cone(0, -31.2, z + .5, .34, .34, .04, CR); s.cone(0, -31.2, z + .25, .03, .03, .5, M)
def screen(s, x, y, z, w, h, c, k=0):   # a monitor on a wall that faces -y, with a simple picture
    s.box(x, y, z, w + .08, .06, h + .08, s.mat('#1c1a2c', .3, coat=1), .015); s.box(x, y - .035, z + .04, w, .01, h, s.mat(c, .3, 1.5), 0); g = lambda a, b, u, v, q: s.box(x + a * w, y - .045, z + .04 + b * h, u * w, .008, v * h, s.mat(q, .3, 1.6), 0)
    t = k % 5
    if t == 0: g(0, .12, .5, .45, '#ffcf7a'); g(0, .57, .6, .12, '#e0654a'); g(0, 0, 1, .12, '#7fb04a')
    elif t == 1: [g(-.36 + i * .18, 0, .13, .3 + .13 * (i * 3 % 4), ['#f2c48a', '#e59a86', '#a9b8e0'][i % 3]) for i in range(5)]
    elif t == 2: g(0, 0, 1, .3, '#6f6a80'); g(-.1, .22, .3, .16, '#e0473f'); g(-.1, .36, .18, .12, '#e0473f')
    elif t == 3: [g(-.4 + i * .1, .1, .05, .15 + .6 * abs(math.sin(i * 1.7 + k)), '#8ff0c8') for i in range(9)]
    else: g(-.2, 0, .1, .4, '#8a5a3c'); g(-.2, .35, .4, .4, '#6fa84a'); g(.25, 0, .3, .35, '#f6e2b0')
def liftin(K, o):   # inside the lift: steel walls, sixty buttons on the back wall right. o.metal0: the walls are glass
    s = K; ST = s.tex('metal', '#aeb9cc', rough=.3); FL = s.tex('tile', '#5d6684', '#525a78', w=.5, h=.5); G = s.mat('#6fe0ff', .3, 7); s.box(0, .9, -.1, 2.6, 2.8, .1, FL, 0); s.box(0, .9, 2.5, 2.7, 2.9, .1, ST, 0); s.box(0, 1.0, 2.47, 1.3, 1.1, .03, s.mat('#eaf6ff', .3, 7), .02)
    s.box(0, 2.2, 0, 2.6, .1, 2.5, ST, 0); [s.box(a * 1.3, .7, 0, .1, 3, 2.5, ST, 0) for a in (-1, 1)]; [s.box(-.95 + i * .32, 2.14, .2, .02, .02, 2.1, '#7f8aa6', 0) for i in range(3)]; s.tube([(-1.2, 2.08, .95), (-.35, 2.08, .95)], .025, s.tex('metal', '#e2b04a')); [s.tube([(a * 1.2, -.4, .95), (a * 1.2, 2.0, .95)], .025, s.tex('metal', '#e2b04a')) for a in (-1, 1)]
    for z in (.14, 2.36): s.box(0, 2.14, z, 2.5, .03, .03, G, 0); [s.box(a * 1.24, .8, z, .03, 2.7, .03, G, 0) for a in (-1, 1)]
    s.box(.52, 2.13, .55, 1.02, .05, 1.62, s.mat('#2f3a5a', .3, coat=1), .03); s.box(.52, 2.1, 1.98, .8, .02, .13, s.mat('#101428', .2), .01)
    for i in range(60): x, z = .13 + (i % 6) * .156, 1.84 - (i // 6) * .103; s.cone(x, 2.095, z, .036, .036, .03, s.mat('#fff3d0', .3, 1.1 if i != 59 else 4), (pi / 2, 0, 0)); s.cone(x, 2.1, z, .046, .046, .02, '#8f9ab8', (pi / 2, 0, 0))
    s.cone(.52, 2.09, .7, .085, .085, .05, s.mat('#e0352a', .25, .5, coat=1), (pi / 2, 0, 0)); s.cone(.52, 2.1, .7, .12, .12, .03, 'mustard', (pi / 2, 0, 0)); s.light(0, .7, 2.3, 42, '#e6f4ff', .5)
def dadoff(K, o):   # Dad's office: desk (0, 2.0), window wall with the city behind y 5, map screens left. o.open: the (the car room is its own place: cars)
    s = K; R = s.R; WD = s.tex('wood', '#8a4f30', w=2, h=.2); FL = s.tex('wood', '#b9773f', w=1.8, h=.18); G = s.tex('metal', '#e2b04a'); WL = s.tex('plaster', '#3f6f78'); s.box(0, 1.5, -.1, 9, 8, .1, FL, 0); s.box(0, 1.5, 3.4, 9, 8, .1, 'cream', 0); s.box(0, 1.8, .0, 4.6, 3.2, .02, s.tex('fabric', '#b8453f'), .005); s.box(0, 1.8, .01, 4.2, 2.8, .015, s.tex('fabric', '#d8644f'), .005)
    s.box(-4.5, 1.5, 0, .14, 8, 3.4, WL, 0); s.box(-4.4, 1.5, 0, .05, 8, 1.0, WD, 0)
    for x in (-4.1, -1.4, 1.4, 4.1): s.box(x, 5.0, 0, .22, .25, 3.4, WD, .02)
    s.box(0, 5, 0, 9, .2, .5, WD, .02); s.box(0, 5, 3.0, 9, .2, .4, WD, .02); s.box(0, 5, 1.75, 8.6, .07, .06, G, 0)
    # city behind the window
    W = {False: [], True: []}; s.box(0, 60, -30, 160, 80, .5, '#86a050', 0); [tower(s, -52 + (i % 9) * 13, 46 + 15 * (i // 9) + R.uniform(-3, 3), 9, 9, 28 + R.uniform(0, 20) + 9 * (i // 9), i, W, z=-32) for i in range(27)]; quads(s, 'dark', W[False], s.mat('#4f8ca4', .1, coat=1)); quads(s, 'lit', W[True], s.mat('#ffd884', .3, 2.2)); q = s.box(0, 95, -40, 260, 1, 130, s.mat('#8fcdf0', .6, 1.0), 0); q.visible_shadow = False
    # desk, lamp, chair, plants, shelf
    s.box(0, 2.0, .72, 2.5, 1.0, .07, WD, .02); [s.box(a * .95, 2.0, 0, .5, .85, .72, WD, .02) for a in (-1, 1)]; s.box(0, 1.56, .12, 1.5, .05, .6, WD, .01); s.box(0, 1.53, .3, .5, .02, .22, G, .01); s.cone(-.95, 2.15, .83, .12, .12, .03, G); s.cone(-.95, 2.15, 1.02, .015, .015, .36, G); s.box(-.95, 2.12, 1.18, .36, .16, .1, '#3a9a70', .04); s.box(.75, 2.1, .79, .42, .3, .05, 'coral', .01); s.box(.77, 2.1, .84, .38, .28, .05, 'teal', .01); s.light(-.95, 2.0, 1.1, 8, '#ffcf8c', .05)
    s.box(.62, 2.05, .89, .2, .14, .1, 'mustard', .03); s.ball(.62, 2.05, 1.02, (.1, .1, .06), 'mustard')
    SP.plant(s, -3.7, 4.2, 0, 1.5, 'mustard'); SP.plant(s, 3.5, 4.3, 0, 1.3, 'coral')
    for i, (y, z, w, h) in enumerate(((.3, 1.4, 1.6, 1.0), (2.2, 1.4, 1.6, 1.0), (3.9, 1.5, 1.0, .8))): s.box(-4.36, y, z, .05, w, h, s.mat('#1c1a2c', .3, coat=1), .02); s.box(-4.33, y, z + .05, .02, w - .1, h - .1, s.mat('#1f5a78', .3, 1.2), 0); [s.box(-4.31, y + (j % 5 - 2) * w * .17, z + .15 + (j // 5) * .26, .012, w * .12, .05 + .03 * (j % 3), s.mat(['#8ff0c8', '#ffd884', '#ff8a6a'][j % 3], .3, 2), 0) for j in range(15 if i < 2 else 10)]
    if 1: s.box(4.5, 1.5, 0, .14, 8, 3.4, WL, 0); s.box(4.4, 1.5, 0, .05, 8, 1.0, WD, 0); [(s.box(4.36, .2 + i * 1.7, 1.4, .05, 1.1, .85, G, .02), s.box(4.33, .2 + i * 1.7, 1.47, .03, .96, .71, ['#f6d79a', '#a9d3c4', '#f0a8b8'][i], 0), s.box(4.31, .2 + i * 1.7, 1.47, .02, .5, .4, C6[i], 0)) for i in range(3)]
    s.light(0, 1.2, 3.1, 160, '#ffe2b0', .6); s.cone(0, 1.8, 3.1, .45, .35, .12, G); s.cone(0, 1.8, 3.02, .4, .4, .06, s.mat('#fff2d0', .3, 7))
def cars(K, o):   # the secret car room behind Dad's office: twelve sports cars in two rows, noses to us
    s = K; W2 = '#39425f'; s.box(0, 5, -.1, 20, 16, .1, s.tex('tile', '#e9ecf4', '#d3d9e8', w=1, h=1, rough=.07), 0); s.box(0, 11.5, 0, 20, .2, 4.2, W2, 0); [s.box(a * 9, 5, 0, .2, 16, 4.2, W2, 0) for a in (-1, 1)]; s.box(0, 5, 4.2, 20, 16, .1, '#2c3350', 0); s.box(0, 11.36, 1.2, 15, .05, .08, s.mat('#ffcf5a', .3, 8), 0); s.box(0, 11.36, 3.0, 15, .05, .08, s.mat('#ffcf5a', .3, 8), 0)
    for i in range(12): x, y = -6.5 + (i % 6) * 2.6, 3.4 + 5.0 * (i // 6); s.box(x, y, 0, 2.2, 4.3, .12 + .35 * (i // 6), s.tex('metal', '#8a93b0'), .05); sport(s, x, y, ['#f2c12e', '#e0352a', '#4fbf4a', '#f07a2a', '#3f8fe0', '#f4f4fa', '#8a5ac0', '#2fb8a8', '#f0629a', '#3a3f5c', '#ffd23f', '#d8362e'][i], .12 + .35 * (i // 6)); s.box(x, y, 4.1, 1.6, .2, .04, s.mat('#ffffff', .3, 12), 0)
    for x in (-6, -2, 2, 6): [s.light(x, y, 3.9, 130, '#fff6ea', .5) for y in (1.4, 6.4)]
def sport(s, x, y, c, z=0):   # a flat sports car, nose to -y
    p = s.mat(c, .16, coat=1); g = s.mat('#232038', .06, coat=1); s.box(x, y, z + .2, 1.8, 3.9, .38, p, .16, soft=True); s.box(x, y - 1.2, z + .42, 1.5, 1.3, .16, p, .07, (-.1, 0, 0), True); s.box(x, y + .35, z + .5, 1.45, 1.9, .46, g, .2, soft=True); s.box(x, y + .45, z + .88, 1.15, 1.0, .1, p, .04, soft=True); s.box(x, y + 1.85, z + .78, 1.75, .3, .05, p, .02); [s.box(x + a * .7, y + 1.85, z + .55, .05, .2, .25, p, .01) for a in (-1, 1)]
    for a in (-.86, .86):
        for b in (-1.2, 1.2): s.cone(x + a, y + b, z + .32, .33, .33, .24, '#2a2433', (0, pi / 2, 0)); s.cone(x + a * 1.06, y + b, z + .32, .2, .2, .2, '#d8dce8', (0, pi / 2, 0))
    [s.box(x + a * .6, y - 1.95, z + .42, .36, .08, .09, s.mat('#fff6d8', .2, 5), .02, (0, a * .25, 0)) for a in (-1, 1)]; s.box(x, y - 1.97, z + .24, 1.0, .06, .12, g, .02)
def zoo(K, o):   # zoo: glass wall y 3 in front of a jungle with room for the dinosaur (y 4..9), path in front, mammoth sign
    s = K; PV = s.tex('tile', '#e6cfa8', '#d8bb8e', w=.7, h=.7, rough=.5); RK = s.tex('stone', '#a98a7a'); M = 'plum'; s.box(0, 0, -.1, 30, 6.4, .1, PV, 0); s.box(0, 10, -.1, 30, 14, .1, s.tex('soil', '#a98a4a'), 0); s.box(0, 3.1, 0, 30, .35, .45, RK, .05); s.box(0, 3.1, 3.5, 30, .25, .2, M, .03); [s.box(x, 3.1, .4, .14, .16, 3.2, M, .02) for x in (-7.5, -2.5, 2.5, 7.5)]
    for x, y, h in ((-6.5, 7, 5), (-3.6, 9.5, 6), (5.2, 8.6, 6.4), (7.5, 6, 4.6), (-8.5, 9.5, 7), (2.2, 11, 6.6), (10, 9, 6)):   # palms
        s.tube([(x, y, 0), (x + .25, y, h * .5), (x + .1, y, h)], .16, s.tex('bark', '#a8743f'))
        for i in range(9): a = i / 9 * 2 * pi; s.tube([(x + .1, y, h), (x + .1 + math.cos(a) * .9, y + math.sin(a) * .9, h + .45), (x + .1 + math.cos(a) * 2, y + math.sin(a) * 2, h - .5)], .1, ['#5f9a47', '#79b45a'][i % 2])
    [s.bush(x, 4.2 + (i % 3) * .7, 1.6) for i, x in enumerate((-8, -6, -4.6, 4.4, 5.8, 7.4, 9))]; s.grass(-10, 10, 3.6, 12, 9000, .3, '#7fa04a', '#b9cc70', skip=lambda a, b: abs(a) < 2.2 and b < 8); [s.ball(x, y, .2, (r, r * .8, r * .7), RK) for x, y, r in ((-3.4, 5.4, .8), (3.6, 6.2, 1.1), (-9, 6, 1.4), (4.2, 9, 1.6))]
    [s.tree(-15 + i * 2.7, 13.5 + 1.5 * (i % 3), 6.5 + 1.3 * (i * 3 % 4), leaves=.8) for i in range(12)]; [s.box(-16 + i * 3.1, 18.5, -1, 3.6, 3, 5.5 + 2.4 * (i * 5 % 4), s.tex('stone', ['#c08a6a', '#b07a62', '#cc9a76'][i % 3]), .5, (0, 0, .2 * (i % 3 - 1))) for i in range(11)]
    s.box(0, 24, -2, 90, .3, 40, s.mat('#a9dcf2', .6, 1.0), 0).visible_shadow = False
    for x, c in ((-4.9, 'teal'), (4.9, 'coral')): s.box(x, 2.3, 0, .1, .1, 1.1, 'walnut', .01); s.box(x, 2.25, 1.0, 1.1, .08, .7, c, .03, (-.3, 0, 0))
    [s.cone(x, 1.9, .5, .04, .04, 1.0, M) for x in range(-12, 13)] and s.tube([(-12, 1.9, 1.0), (12, 1.9, 1.0)], .05, M); lamp2(s, -6.4, 1.6, 0, 3.4); lamp2(s, 6.4, 1.6, 0, 3.4)
def floor40(K, o):   # the dark corridor of floor -40, looks along +y: big metal doors left and right, red lamps
    s = K; C = s.tex('plaster', '#5b6480'); FL = s.tex('tile', '#4b5270', '#434a66', w=1, h=1, rough=.16); ST = s.tex('metal', '#8b96b2', rough=.4); Y = s.mat('#f2b93a', .5); s.box(0, 12, -.1, 4.4, 30, .1, FL, 0); s.box(0, 12, 3.1, 4.4, 30, .1, C, 0); [s.box(a * 2.2, 12, 0, .16, 30, 3.1, C, 0) for a in (-1, 1)]; s.box(0, 24, 0, 4.4, .2, 3.1, C, 0); s.box(0, 23.85, 0, 1.9, .1, 2.4, ST, .03); s.box(0, 23.8, 1.45, 1.1, .03, .4, s.mat('#6fe0ff', .3, 3), .01)
    for i in range(6):
        y = 2.2 + i * 3.6
        for a in (-1, 1):
            s.box(a * 2.1, y, 0, .12, 2.3, 2.6, ST, .05); s.box(a * 2.04, y, .15, .1, 2.0, 2.3, s.tex('metal', ['#c9784a', '#4a8fb0', '#6a9a6a'][(i + (a > 0)) % 3], rough=.5), .04); [s.box(a * 1.98, y, z, .05, 1.9, .1, ST, .02) for z in (.6, 1.95)]; s.cone(a * 1.95, y, 1.3, .24, .24, .08, Y, (0, pi / 2, 0)); s.cone(a * 1.92, y, 1.3, .14, .14, .1, ST, (0, pi / 2, 0)); s.ball(a * 2.06, y, 2.82, .08, s.mat('#ff4a3a', .3, 12)); s.light(a * 1.8, y, 2.7, 3.5, '#ff6a4a', .06)
        s.box(0, y + 1.8, 2.94, 4.3, .3, .16, ST, .02); [s.tube([(a * 1.6, y - 1.8, 2.9), (a * 1.6, y + 1.8, 2.9)], .07, s.tex('metal', '#c98a5a')) for a in (-1, 1)]
    [s.box(a * 1.5, 12, .002, .1, 30, .004, Y, 0) for a in (-1, 1)]; s.light(0, 22.8, 2.5, 30, '#8fdcff', .2); s.light(0, -1.0, 2.6, 10, '#9fb4ff', .4)
def control(K, o):   # control room: wall of screens y 5, giant countdown in the middle (drawn in the shot on the black field (0, 4.9), 3.6 x 1.1 at z 1.75), desks in front. o.map: one big map screen
    s = K; C = s.tex('plaster', '#38456a'); ST = s.tex('metal', '#7c88a8', rough=.35); s.box(0, 1, -.1, 11, 9, .1, s.tex('tile', '#3b4466', '#343c5c', w=1, h=1, rough=.12), 0); s.box(0, 1, 3.9, 11, 9, .1, '#262f4c', 0); s.box(0, 5.2, 0, 11, .2, 3.9, C, 0); [s.box(a * 5.5, 1, 0, .2, 9, 3.9, C, 0) for a in (-1, 1)]; k = 0; P = ['#8fcdf0', '#f6c98a', '#a9d3c4', '#1f4a68', '#bfe4f4', '#f0a8b8']
    for j in range(5):
        for i in range(10):
            x, z = -4.55 + i * 1.011, .62 + j * .64
            if abs(x) < 2.1 and 1.2 < z < 2.8: continue
            k += 1; screen(s, x, 5.06, z, .9, .54, P[(k * 7) % 6] if k % 5 != 3 else '#12314a', k)
    s.box(0, 5.02, 1.28, 4.0, .1, 1.86, s.mat('#0e0c1c', .9), .03); [s.box(0, 4.96, z, 4.06, .04, .05, s.mat('#ff5a3a', .3, 5), .01) for z in (1.24, 3.12)]
    for x in (-3.1, 0, 3.1) if not o.get('free') else (-3.6, 3.6):
        s.box(x, 3.3, .72, 2.4, .7, .06, ST, .02); s.box(x, 3.5, 0, 2.2, .1, .72, '#2f3a5a', .02); s.box(x, 3.12, .78, 1.5, .24, .03, '#1c1a2c', .01); [s.box(x - .66 + i * .12, 3.12, .81, .08, .16, .015, s.mat(['#ff8a6a', '#8ff0c8', '#ffd884', '#8fdcff'][(i * 3) % 4], .3, 2.4), .004) for i in range(12)]
        s.cone(x + .5, 2.5, .25, .04, .04, .4, ST); s.box(x + .5, 2.5, .45, .5, .5, .08, '#4f7fa8', .03); s.box(x + .5, 2.26, .5, .5, .07, .6, '#4f7fa8', .03)
    s.light(0, 3.4, 2.4, 40, '#ff8a5a', .5); s.light(0, 1.0, 3.6, 70, '#8fb4ff', .8); [s.light(a * 4, 3.6, 2.2, 26, '#9fe0ff', .4) for a in (-1, 1)]; s.light(0, -2.4, 2.6, 30, '#ffcf9a', .6)
def tunnel(K, o):   # the railway tunnel, looks along +y; round walls, rails. o.old: dusty, broken wall at y 7 (o.old 2: open), o.plat: platform with a waiting train left, o.dark
    s = K; R = s.R; old = o.get('old', 0); BR = s.tex('brick', '#8f6a62' if old else '#9fa8bc', w=.5, h=.18) ; r = 3.4; N = 22; L = 46; dk = o.get('dark', 0)
    for i in range(N):
        a = -.28 + i / (N - 1) * (pi + .56); s.box(math.cos(a) * r, L / 2 - 4, 1.35 + math.sin(a) * r - .32, .2, L, .64, BR, 0, (0, -a, 0))
    s.box(0, L / 2 - 4, -.25, 8, L, .24, s.tex('soil', '#8a7468' if old else '#77748a'), 0); [s.box(0, -3 + i * .75, -.02, 2.3, .26, .1, s.tex('wood', '#6f4a34', w=2, h=.3), .01) for i in range(58)]; [s.box(a * .72, L / 2 - 4, .08, .07, L, .11, s.tex('metal', '#b07a5a' if old else '#c9ced8', rough=.35), 0) for a in (-1, 1)]
    for i in range(9):
        y = 1 + i * 5
        for g in (-1, 1): s.box(g * 2.75, y, 2.75, .12, .5, .2, s.mat('#ffd28a' if not dk else '#5a4438', .3, 12 if not dk and (not old or i % 3 == 0) else 0), .03)
        if not dk and (not old or i % 3 == 0): s.light(0, y, 3.2, 60 if not old else 46, '#ffc98a', .5)
        [s.box(math.cos(a) * (r - .12), y + 2.4, 1.35 + math.sin(a) * (r - .12) - .3, .12, .4, .68, s.tex('metal', '#6a6480'), 0, (0, -a, 0)) for a in [j / 11 * pi for j in range(12)]]
    [s.tube([(g * 3.0, -4, 1.7 + j * .16), (g * 3.0, L - 4, 1.7 + j * .16)], .045, C6[j]) for g in (-1, 1) for j in range(3)]
    s.box(0, L - 4.2, -1, 9, .2, 8, s.mat('#1a1626', .9), 0)
    if old:
        s.light(0, 1.5, 3.3, 60, '#ffd09a', .8); s.light(.8, 4.6, 2.2, 34, '#ffe0b0', .5)
        for i in range(70): q = R.uniform(.08, .34); g = R.choice((-1, 1)); s.box(g * R.uniform(1.3, 2.9), R.uniform(0, 20), -.03, q, q * R.uniform(.7, 1.2), q * .8, s.tex('stone', '#9a8478'), .03, (R.uniform(-.3, .3), R.uniform(-.3, .3), R.uniform(0, 3)))
        for y, k in ((7.2, 1 if old == 1 else .34),):
            for i in range(int(210 * k)):
                a = R.uniform(-3, 3); z = R.uniform(0, 1) ** 1.3 * (4.2 if old == 1 else 1.0); q = R.uniform(.3, .62)
                if old == 2 and abs(a) < 1.3: continue
                s.box(a * (1 - z * .08), y + R.uniform(-.5, .9) - z * -.25, z, q, q * .8, q * .7, s.tex('stone', ['#9a8478', '#a8897a', '#87756e'][i % 3]), .05, (R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(0, 3)))
def station(K, o):   # the main station of the city: platform y -2..3.4, track y 4.6 with a train (o.train 0: none), round roof, signs
    s = K; PV = s.tex('tile', '#eadcc8', '#dcc8ac', w=.8, h=.8, rough=.16); M = s.tex('metal', '#d8dfe8'); s.box(0, 0, -.1, 40, 7, .1, PV, 0); s.box(0, 3.3, 0, 40, .34, .02, s.mat('#f2b93a', .5), 0); s.box(0, 5, -1.1, 40, 3.2, .1, '#5a5670', 0); s.box(0, 3.55, -1.1, 40, .1, 1.1, '#8a86a0', 0)
    s.box(0, 7.0, -1, 40, .3, 7.2, s.tex('tile', '#4fa89c', '#63bcb0', w=.5, h=.25, rough=.1), 0); s.box(0, 6.8, 3.05, 40, .1, .34, 'mustard', .01); [(s.box(x, 6.78, 1.6, 2.6, .1, 1.2, WALLS[i % 8], .02), s.box(x, 6.72, 1.72, 2.3, .04, .96, C6[i % 6], .01), s.ball(x - .5, 6.7, 2.2, (.3, .03, .3), 'cream')) for i, x in enumerate((-12, -6, 0, 6, 12))]
    for i in range(9): x = -16 + i * 4; s.tube([(x, 7, 4.2), (x, 5.4, 5.3), (x, 1, 5.9), (x, -3, 5.4)], .12, 'coral'); s.cone(x, -.0, 5.7, .5, .1, .4, 'plum') if i % 2 else None; (s.ball(x, 0, 5.4, .2, s.mat('#fff0c4', .3, 14)), s.light(x, .4, 5.1, 150, '#ffe2b0', .5)) if i % 2 else None
    s.box(0, 2, 6.0, 40, 11, .1, s.tex('plaster', '#bfe0e6'), 0); [(s.cone(x, 1.9, 2.8, .16, .13, 5.6, 'coral'), s.box(x, 1.9, 0, .5, .5, .5, 'plum', .03)) for x in (-9, 9)]; [bench(s, x, 2.3) for x in (-5.6, 5.6)]
    s.box(0, 2.6, 3.9, 3.4, .16, .8, s.mat('#234a78', .3, coat=1), .04); [s.cone(a * 1.5, 2.6, 5.2, .02, .02, 1.2, 'plum') for a in (-1, 1)]; s.cone(-5.6, 2.9, 0, .1, .1, .1, 'plum')
    if o.get('train', 1): metro(s, -13, 5.0, -.95, 4)
def wagon(K, o):   # inside the emergency train, looks along +y: seats left and right, door to the driver y 6. o.dark: only red light
    s = K; dk = o.get('dark', 0); WL = s.mat('#f6ead4', .4, coat=.4); s.box(0, 2, -.1, 2.9, 10, .1, s.tex('tile', '#6a7090', '#5f6584', w=.5, h=.5, rough=.3), 0); s.box(0, 2, 2.4, 2.9, 10, .1, WL, 0); s.box(0, 6.3, 0, 2.9, .12, 2.4, WL, 0); s.box(0, 6.22, 0, .95, .06, 2.05, s.mat('#e0473f', .3, coat=1), .03); s.box(0, 6.18, 1.25, .5, .03, .5, s.mat('#26305a', .1, coat=1), .03)
    for g in (-1, 1):
        s.box(g * 1.42, 2, 0, .1, 10, .95, s.mat('#e0473f', .35, coat=1), 0); s.box(g * 1.42, 2, 1.85, .1, 10, .6, WL, 0); s.box(g * 1.47, 2, .9, .04, 10, 1, s.mat('#1c2038', .1, coat=1), 0)
        for i in range(6):
            y = -2.0 + i * 1.5; s.box(g * 1.41, y - .75, .9, .12, .16, 1.0, WL, .02); s.box(g * 1.08, y, .36, .6, 1.2, .12, s.tex('fabric', '#3f8fa8'), .05); s.box(g * 1.33, y, .42, .12, 1.2, .62, s.tex('fabric', '#3f8fa8'), .05); s.box(g * 1.08, y, 0, .5, 1.0, .36, '#4a5070', .02)
        s.tube([(g * .72, -3, 2.05), (g * .72, 6.2, 2.05)], .022, s.tex('metal', '#e2b04a')); [(s.box(g * .72, -2 + i * .6, 1.82, .02, .03, .2, 'plum', 0), s.cone(g * .72, -2 + i * .6, 1.78, .07, .07, .03, 'mustard', (0, pi / 2, 0))) for i in range(13)]; [s.cone(g * .74, y, 1.2, .022, .022, 2.4, s.tex('metal', '#e2b04a')) for y in (.25, 3.25)]
        s.box(g * .45, 2, 2.37, .16, 9, .04, s.mat('#fff2d0' if not dk else '#ff4a3a', .3, 9 if not dk else 2), 0)
    [s.light(0, y, 2.2, 26 if not dk else 9, '#fff0d0' if not dk else '#ff5a48', .4) for y in (-1.5, 1.5, 4.5)]
def genroom(K, o):   # emergency generator: big wheel (0, 2.2) on the machine (the wheel is drawn), batteries right, red lamps
    s = K; ST = s.tex('metal', '#7c88a0', rough=.4); G = s.mat('#4fae7a', .35, coat=1); s.box(0, 1, -.1, 8, 8, .1, s.tex('metal', '#59607c', rough=.5), 0); s.box(0, 3.6, 0, 8, .2, 3.3, s.tex('brick', '#8a6a78', w=.5, h=.2), 0); [s.box(a * 3.8, 1, 0, .2, 8, 3.3, s.tex('plaster', '#6a6484'), 0) for a in (-1, 1)]; s.box(0, 1, 3.3, 8, 8, .1, '#3f3a58', 0)
    s.box(0, 3.1, 0, 2.5, .8, 1.5, G, .08); s.cone(0, 2.62, 1.15, .5, .5, .2, ST, (pi / 2, 0, 0)); s.cone(0, 2.5, 1.15, .1, .1, .5, ST, (pi / 2, 0, 0)); [s.cone(-.9 + i * .6, 3.2, 1.75, .14, .14, .5, ST) for i in range(4)]; s.tube([(-.9, 3.2, 2.0), (-.9, 3.3, 2.9), (-3.6, 3.3, 2.9)], .07, 'coral'); s.tube([(.9, 3.2, 2.0), (.9, 3.3, 2.7), (2.6, 3.3, 2.7), (2.6, 3.3, 1.9)], .07, 'mustard')
    s.box(2.5, 3.2, 0, 1.3, .6, 1.95, '#3a4468', .05); [s.box(2.5, 2.87, .2 + i * .17, 1.0, .03, .12, s.mat('#8ff0a0' if i < o.get('lvl', 2) else '#26304e', .3, 4 if i < o.get('lvl', 2) else 0), .01) for i in range(10)]; s.box(0, 3.46, 2.45, 2.4, .06, .46, s.mat('#e0352a', .9), .02); [s.ball(a * 1.7, 3.3, 2.8, .13, s.mat('#ff4a3a', .3, 14)) for a in (-1, 1)]
    s.box(-2.6, 3.2, 0, 1.0, .6, 1.2, s.tex('wood', '#a8683c'), .03); s.light(0, 1.6, 2.9, 55, '#ffb37a', .5); [s.light(a * 1.7, 3.0, 2.7, 16, '#ff5a48', .1) for a in (-1, 1)]; s.light(2.5, 2.4, 1.4, 8, '#a0ffb0', .2)
def quake(K, o):   # the street of Juno's house in the evening with a big hole in the road in front
    from mathutils import Vector as V
    s = K; home(s, {**o, 'night': 1}); X, Y = 2.2, -7.5
    for q in list(s.sc.collection.objects):   # take the road and the earth away where the hole is
        b = [q.matrix_basis @ V(c) for c in q.bound_box] if q.type == 'MESH' else []
        if b and q.dimensions.x > 90 and min(v.y for v in b) < Y < max(v.y for v in b): hole_cut(s, q, X, Y)
        elif b and q.dimensions.x < 1.6 and q.dimensions.z < .02 and abs(q.location.x - X) < 2.9 and abs(q.location.y - Y) < .3: s.sc.collection.objects.unlink(q)
    R = s.R; [s.box(X + math.cos(a) * 3.0, Y + math.sin(a) * 2.25, -3.6, 1.3, 1.1, 3.45 + R.uniform(-.1, .1), s.tex('stone', ['#a8765a', '#96654e', '#b98768'][i % 3]), .08, (R.uniform(-.08, .08), R.uniform(-.08, .08), a)) for i, a in enumerate([j / 16 * 2 * pi for j in range(16)])]; s.box(X, Y, -4, 7, 5.4, .3, '#4a2f3a', 0)
    for i in range(20): a = R.uniform(0, 6.28); r = R.uniform(.96, 1.25); q = R.uniform(.25, .8); s.box(X + math.cos(a) * 3.1 * r, Y + math.sin(a) * 2.3 * r, -.06, q, q * .8, .14, s.tex('asphalt', '#7a7486'), .01, (R.uniform(-.5, .5), R.uniform(-.5, .5), a))
    for i in range(7): a = i * .9 + .3; P = [(X + math.cos(a + .12 * ((j % 2) * 2 - 1)) * (3 + j * .9), Y + math.sin(a + .12 * ((j % 2) * 2 - 1)) * (2.2 + j * .6)) for j in range(5)]; [s.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, .005, math.hypot(q[0] - p[0], q[1] - p[1]) + .05, .12 - .02 * j, .012, '#2a1f33', 0, (0, 0, math.atan2(q[1] - p[1], q[0] - p[0]))) for j, (p, q) in enumerate(zip(P, P[1:]))]
    s.car(X + .9, Y + .2, '#f2b13a', .5, z=-2.3); q = [c for c in s.sc.collection.objects][-28:]
def hole_cut(s, q, X, Y):
    c = s.cone(X, Y, -1, 3.0, 3.0, 8, 'ink'); c.scale = (1, .75, 1); m = q.modifiers.new('hole', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = c; c.hide_render = True; c['nodepth'] = 1; c.display_type = 'WIRE'
SETS = {**DR.SETS, 'home': home, 'homex': home, 'cellar': cellar, 'haven': haven, 'liftin': liftin, 'dadoff': dadoff, 'zoo': zoo, 'cars': cars, 'floor40': floor40, 'control': control, 'tunnel': tunnel, 'station': station, 'wagon': wagon, 'genroom': genroom, 'quake': quake}
INDOOR = set(DR.INDOOR) | {'cellar', 'cars', 'liftin', 'floor40', 'control', 'tunnel', 'station', 'wagon', 'genroom'}
