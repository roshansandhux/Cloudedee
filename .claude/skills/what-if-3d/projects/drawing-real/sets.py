"""New places of the drawing film: Juno's house with driveway and garage, the long street of the eraser chase, the school front, the shopping mall. All others come from older films."""
import math, os, importlib.util
from sets import room, frame, lin, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
HS = _old('handshake'); SP = HS.SP; text = HS.text; C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def roof(s, x, y, z, w, d, h, c='#c9604a', c2='#e0805f'):   # gable roof, ridge along x
    a = math.atan2(h, d / 2); L = math.hypot(h, d / 2); T = s.tex('tile', c, c2, w=.34, h=.22, rough=.5)
    for q in (-1, 1): s.box(x, y + q * d / 4, z + h / 2 - .06, w, L + .3, .14, T, .02, (q * -a, 0, 0))
def drive(K, o):   # Juno's house: garage (-2.9, 6) with a concrete drive in front, front door (2.1, 6), lawn right, street in front y < -3. o.hole: the door is broken from inside
    s = K; s.box(0, 14, -.3, 90, 50, .3, s.tex('soil', '#8a9a55'), 0); s.box(0, -5.9, -.1, 90, 5, .09, s.tex('asphalt', '#7a7486'), 0); s.box(0, -3.1, -.06, 90, 1.1, .08, s.tex('tile', '#d9c5ac', '#cdb69c', w=.8, h=.8, rough=.6), .01); DR = s.tex('tile', '#d8cdbd', '#cbbfae', w=1.5, h=1.5, rough=.6)
    s.box(-2.9, 1.6, -.02, 3.7, 9.0, .05, DR, .01); s.grass(-9, 9, -2.5, 5.6, 15000, .1, '#8fb04f', '#c9d884', skip=lambda x, y: abs(x + 2.9) < 1.95 or abs(x - 2.1) < .62); [s.box(2.1, -2.2 + i * .78, -.01, 1.0, .66, .05, s.tex('stone', '#d9c7a8'), .03, (0, 0, s.R.uniform(-.06, .08)), True) for i in range(10)]
    W1, W2 = s.tex('plaster', '#f6c26a'), s.tex('wood', '#fff3dc', w=4, h=.2); CR = 'cream'
    if o.get('hole'): [s.box(x, 8.0, 0, w, 4, 3.1, W2, .02) for x, w in ((-4.75, .5), (-1.1, .4))]; s.box(-2.9, 8, 2.55, 4.1, 4, .55, W2, .02); s.box(-2.9, 9.9, 0, 4, .1, 3, '#3a2c44', 0); s.box(-2.9, 8, .0, 3.6, 4, .04, '#5a4a5f', 0); s.light(-2.9, 7.6, 2.2, 60, '#ffd9a0', .3)
    else: s.box(-2.95, 8.0, 0, 4.2, 4, 3.1, W2, .02)
    s.box(-2.95, 7.9, 3.1, 4.6, 4.5, .16, CR, .03); s.box(2.6, 8.4, 0, 6.9, 4.6, 5.4, W1, .02); s.box(2.6, 6.08, 2.72, 7.0, .1, .14, CR, .02); roof(s, 2.6, 8.4, 5.4, 7.6, 5.4, 1.7)
    roof(s, -2.95, 7.9, 3.2, 4.8, 4.6, 1.1)
    G = s.mat('#4fa8a0', .35, coat=.6)
    if o.get('hole'):   # broken boards around the opening
        for x, z, w, h, r in ((-4.3, .1, .5, 1.1, .2), (-4.35, 1.6, .5, .9, -.25), (-1.55, .05, .55, .8, -.18), (-1.5, 1.35, .5, 1.1, .24), (-3.4, 2.1, 1.0, .42, .12), (-2.2, 2.05, .9, .5, -.15)): s.box(x, 5.95, z, w, .07, h, G, .02, (0, r, 0))
        for i in range(16): s.box(-2.9 + s.R.uniform(-2, 2), 4.6 - i * .32, .03, s.R.uniform(.2, .7), s.R.uniform(.1, .3), .06, G, .01, (s.R.uniform(-.1, .2), 0, s.R.uniform(0, 3)))
    else:
        for j in range(4): s.box(-2.9, 5.95, .04 + j * .62, 3.3, .08, .6, G, .02); [s.box(-2.9 + (i - 1.5) * .8, 5.9, .12 + j * .62, .66, .03, .42, s.mat('#66bdb4', .35, coat=.6), .015) for i in range(4)]
    [s.box(-2.9 + a * 1.74, 5.94, 0, .16, .14, 2.62, CR, .02) for a in (-1, 1)]; s.box(-2.9, 5.94, 2.52, 3.64, .14, .18, CR, .02); s.box(-2.9, 5.86, 2.78, .34, .1, .2, s.mat('#fff0c4', .4, 6), .03)
    s.box(2.1, 5.6, 0, 1.9, 1.0, .18, s.tex('stone', '#efdcbc'), .03); s.door(2.1, 6.06, .18, 'coral'); s.box(2.1, 5.7, 2.5, 2.0, .9, .12, CR, .02); [s.cone(2.1 + a * .88, 5.35, 1.33, .06, .06, 2.35, CR) for a in (-1, 1)]; s.ball(2.1, 5.8, 2.42, .1, s.mat('#fff0c4', .4, 6))
    s.window(4.6, 6.06, 1.0, 1.5, 1.3, box='coral'); [s.window(x, 6.06, 3.4, 1.15, 1.25, box='teal') for x in (.4, 2.6, 4.8)]; SP.plant(s, .95, 5.5, 0, 1.1, 'teal'); SP.plant(s, 3.2, 5.5, 0, 1.0, 'mustard')
    s.bush(4.3, 5.4, 1.8); s.bush(5.9, 5.2, 1.6); s.bush(-.55, 5.5, 1.1); s.tree(7.4, 3.2, 4.2); s.tree(-7.2, 7.5, 5); s.tree(9.6, 12, 5.4); s.tree(-11, 10, 5)
    for i in range(60): x, y = s.R.uniform(3.2, 6.6), 4.55 + s.R.uniform(-.35, .3); h = s.R.uniform(.2, .36); s.cone(x, y, h / 2, .007, .007, h, 'olive'); s.cone(x, y, h, .055, .055, .025, C6[i % 5])
    s.cone(-.55, -2.2, .5, .05, .05, 1.0, 'walnut'); s.box(-.55, -2.2, 1.0, .3, .5, .28, s.mat('#e0473f', .3, coat=1), .08); SP.fencew(s, 5.6, 14, -2.4); SP.fencew(s, -14, -5.3, -2.4); s.hills(); s.clouds()
def house(s, x, y, f, c, r, k):   # a little house beside the road; f = 1: front looks to +x, -1: to -x
    B = s.tex('plaster', c) if k % 2 else s.tex('brick', c); s.box(x, y, 0, 5, 5.4, 4.6, B, .02); q = x + f * 2.52; a = math.atan2(1.7, 2.7); L = math.hypot(1.7, 2.9); T = s.tex('tile', r, '#e39a78', w=.34, h=.22, rough=.5)
    for g in (-1, 1): s.box(x + g * 1.35, y, 5.3, L + .1, 6.0, .14, T, .02, (0, g * a, 0))
    sd = f; s.box(q, y, .0, .1, .95, 2.15, C6[k % 6], .03); s.box(q - f * .02, y, .0, .1, 1.15, 2.3, 'cream', .02)
    for z in (1.0, 3.0):
        for d in (-1.7, 1.7): s.box(q, y + d, z, .08, 1.2, 1.2, 'cream', .02); s.box(q + f * .03, y + d, z + .08, .05, 1.04, 1.04, s.mat('#8fd0dc', .08, coat=1), 0); s.box(q + f * .06, y + d, z + .08, .03, .05, 1.04, 'cream', 0); s.box(q + f * .1, y + d, z - .1, .2, 1.2, .16, C6[(k + 2) % 6], .02)
def lane(K, o):   # the long street along y: road x -3..3, pavements to 5, houses at 9.5, from y -12 to 150. o.end: the school at the end
    s = K; s.box(0, 60, -.3, 130, 200, .16, s.tex('soil', '#8a9a55'), 0); s.box(0, 60, -.14, 6.4, 190, .1, s.tex('asphalt', '#77718a'), 0); [s.box(0, -8 + i * 4, -.038, .16, 2.0, .006, '#fff3dc', 0) for i in range(36)]
    for a in (-1, 1): s.box(a * 4.3, 60, -.1, 2.1, 190, .12, s.tex('tile', '#dcc9b0', '#cfb9a0', w=.8, h=.8, rough=.6), .01); s.box(a * 3.25, 60, -.1, .16, 190, .14, s.tex('stone', '#bfae98'), .02)
    H = ['#f6c26a', '#e08a72', '#8fc4b4', '#f0a8b8', '#a8c8e0', '#e8b07a', '#c8d48a', '#d8b0e0']; RR = ['#c9604a', '#8a5a7a', '#4f8f8a', '#b8704a']
    for i in range(15):
        for a in (-1, 1): k = i * 2 + (a > 0); house(s, a * 9.2, -4 + i * 8.6, -a, H[(k * 3) % 8], RR[k % 4], k); (s.tree(a * 5.9, .6 + i * 8.6, 3.6 + .5 * (k % 3)) if i < 9 else s.tree(a * 5.9, .6 + i * 8.6, 3.6)); s.bush(a * 6.2, -6 + i * 8.6, 1.3); (s.lamp(a * 3.75, 4.6 + i * 8.6, 3.3) if i < 9 and (i + (a > 0)) % 2 else 0)
    s.grass(-6.6, -5.4, -6, 50, 4000, .1, '#8fb04f', '#c9d884'); s.grass(5.4, 6.6, -6, 50, 4000, .1, '#8fb04f', '#c9d884'); s.hills(y=170); s.clouds(y=180, z=34)
def schoolf(K, o):   # the school: entrance (0, 8) with steps, clock tower, flag, yard with painted games in front
    s = K; s.box(0, 14, -.3, 90, 60, .28, s.tex('soil', '#8a9a55'), 0); s.box(0, 1.2, -.04, 13, 13, .05, s.tex('tile', '#e2cfb4', '#d6c0a2', w=.9, h=.9, rough=.6), .01); s.grass(-14, 14, -5, 8, 15000, .1, '#8fb04f', '#c9d884', skip=lambda x, y: abs(x) < 6.5); BR = s.tex('brick', '#e08a62'); ST = s.tex('stone', '#f3e0c0')
    s.box(0, 11, 0, 17, 5, 5.6, BR, .03); s.box(0, 11, 5.6, 17.4, 5.4, .26, 'cream', .04); s.box(0, 9.6, 0, 5.2, 4, 7.0, s.tex('plaster', '#ffd98a'), .03); s.box(0, 9.6, 7.0, 5.6, 4.4, .24, 'cream', .04); a = math.atan2(1.3, 2.8); [s.box(q * 1.32, 9.6, 7.62, 3.1, 4.5, .16, s.tex('tile', '#3f8f94', '#58aab0', w=.34, h=.22, rough=.5), .02, (0, q * a, 0)) for q in (-1, 1)]; s.poly([(-2.6, 7.2), (2.6, 7.2), (0, 8.4)], s.tex('plaster', '#ffd98a'), 3.8, at=9.5)
    [s.box(0, 7.2 - i * .34, 0, 4.0 + i * .4, .36, .42 - i * .14, ST, .02) for i in range(3)]; s.box(0, 7.55, 0, 4.0, .5, .42, ST, .02)
    for q in (-1, 1): s.box(q * .62, 7.56, .42, 1.18, .1, 2.35, s.mat('#3f8f94', .3, coat=1), .03); s.box(q * .62, 7.5, 1.35, .8, .04, 1.1, s.mat('#a8e0e6', .08, coat=1), .02); s.cone(q * .16, 7.44, 1.5, .03, .03, .5, s.tex('metal', '#e2b04a')); s.cone(q * 1.65, 7.3, 1.75, .2, .17, 2.7, 'cream')
    s.box(0, 7.3, 3.1, 4.4, .8, .3, 'cream', .03); s.box(0, 7.5, 3.75, 3.5, .1, .86, s.mat('#3f5fa8', .4), .05); text(s, 'SCHOOL', 0, 7.42, 4.18, .62, '#fff6e0'); s.cone(0, 7.52, 5.9, .62, .62, .1, 'cream', (pi / 2, 0, 0)); s.cone(0, 7.46, 5.9, .54, .54, .06, '#fffdf4', (pi / 2, 0, 0)); s.box(0, 7.41, 5.9, .05, .02, .42, 'ink', 0); s.box(.13, 7.41, 5.88, .28, .02, .05, 'ink', 0)
    for q in (-1, 1):
        for x in (3.9, 5.6, 7.3): [s.window(q * x, 8.48, z, 1.2, 1.5, box=None if z > 2 else C6[int(x) % 6]) for z in (.95, 3.35)]
        s.bush(q * 3.6, 7.9, 1.4); s.bush(q * 5.6, 7.9, 1.8); s.tree(q * 8.4, 4.6, 4.6); s.tree(q * 11.5, 7.5, 5.2); s.lamp(q * 5.7, 2.2, 3.2)
    s.cone(-4.4, 4.4, 3, .06, .05, 6, 'cream'); s.ball(-4.4, 4.4, 6.05, .11, 'mustard'); s.box(-3.72, 4.4, 5.05, 1.3, .04, .8, s.tex('fabric', '#e0473f'), .01); s.ball(-3.72, 4.36, 5.45, (.22, .01, .22), 'mustard')
    Y = ['#fff6e0', '#ffc94a', '#ff8a6a', '#7ac8c0']; [s.box(3.4 + x, -1.2 + y * .74, .012, .7, .7, .004, Y[i % 4], 0) for i, (x, y) in enumerate(((0, 0), (0, 1), (-.37, 2), (.37, 2), (0, 3), (-.37, 4), (.37, 4), (0, 5)))]
    s.tube([(-2.6 + 1.1 * math.cos(t), 1.6 + 1.1 * math.sin(t), .015) for t in [i * pi / 18 for i in range(37)]], .03, '#fff6e0'); SP.fencew(s, -14, -6.6, 5.6); SP.fencew(s, 6.6, 14, 5.6); s.hills(); s.clouds()
def mall(K, o):   # the shopping mall, front y 14, big sign, glass doors, car park in front. free sky behind for the volcano
    s = K; s.box(0, 20, -.3, 130, 90, .2, s.tex('soil', '#8a9a55'), 0); s.box(0, 3, -.1, 60, 18, .09, s.tex('asphalt', '#7c768c'), 0); s.box(0, 12.6, -.06, 40, 3.2, .12, s.tex('tile', '#e2cfb4', '#d6c0a2', w=.9, h=.9, rough=.6), .01); W = s.tex('plaster', '#f7b58f'); G = s.mat('#8fd4e0', .06, coat=1)
    s.box(0, 18, 0, 24, 8, 4.6, W, .05); s.box(0, 17.8, 4.6, 24.5, 8.4, .3, 'cream', .05); s.box(0, 16.4, 0, 8.4, 6, 6.6, s.tex('plaster', '#7a5ab8'), .06); s.box(0, 16.3, 6.6, 8.9, 6.4, .34, 'mustard', .06); s.box(0, 13.3, 0, 5.6, .2, 3.3, G, .03); [s.box(x, 13.16, 0, .1, .16, 3.4, 'cream', .02) for x in (-2.8, -1.4, 0, 1.4, 2.8)]; s.box(0, 13.16, 3.3, 5.9, .2, .2, 'cream', .03); text(s, 'MALL', 0, 13.24, 5.1, 1.5, s.mat('#ffe27a', .4, 2.5))
    for q in (-1, 1):
        for j, x in enumerate((6.0, 9.8)): s.box(q * x, 13.96, .3, 3.1, .12, 2.1, 'cream', .03); s.box(q * x, 13.88, .42, 2.9, .06, 1.86, G, .01); s.awning(q * x, 13.9, 2.9, 3.4, C6[(j * 2 + (q > 0)) % 6], d=1.0); [s.box(q * x - 1.0 + i * .5, 13.8, .44, .34, .05, .4 + .2 * (i % 3), C6[(i + j) % 6], .02) for i in range(5)]
        s.tree(q * 13.6, 11.5, 4.6); s.tree(q * 17, 14, 5.4); s.bush(q * 3.9, 12.7, 1.5); s.lamp(q * 5.0, 9.6, 3.6); s.lamp(q * 11.5, 9.6, 3.6)
        for i in range(5): s.box(q * (3.2 + i * 2.5), 6.6, -.008, .1, 3.6, .004, '#fff3dc', 0)
    for x, c, y in ((-9.5, '#e0473f', 6.8), (-4.4, '#4fa8c0', 6.9), (4.4, '#f2b13a', 6.8), (9.4, '#5fae7a', 6.9)): s.car(x, y, c, pi / 2, z=0)
    s.hills(); s.clouds()
SETS = {**HS.SETS, 'drive': drive, 'lane': lane, 'schoolf': schoolf, 'mall': mall, 'attic2': SP.attic2}
INDOOR = HS.INDOOR
