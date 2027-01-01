"""New places of the sneeze film: the neighbour's garden with a bald tree and without a roof, the lake (full and empty), the land where the town was, the moon."""
import math, os, importlib.util
pi = math.pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
SP = _old('sleep-powers'); DR = _old('drawing-real'); C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def bald(s, x, y, h):   # a tree without one leaf
    B = s.tex('wood', '#8a5a3c', w=.5, h=.3); s.tube([(x, y, 0), (x + .04, y, h * .25), (x, y, h * .5)], .17, B)
    def br(p, a, t, l, r, n):
        q = (p[0] + l * math.sin(a) * math.cos(t), p[1] + l * math.sin(a) * math.sin(t) * .6, p[2] + l * math.cos(a)); m = ((p[0] + q[0]) / 2 + .05, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 + .04); s.tube([p, m, q], r, B)
        if n: [br(q, a + d, t + .6 * d, l * .68, r * .62, n - 1) for d in (-.55, .12, .6)]
    for a, t in ((-.75, .2), (.7, -.2), (.08, .9), (-.35, 2.4), (.4, 2.0)): br((x, y, h * .46 + .1 * abs(a)), a, t, h * .24, .09, 2)
def yardn(K, o):   # the garden of the superpower film. o.bare: leaves and apples are gone; o.roof0: the roof is gone too
    s = K; T, B, X = s.tree, s.ball, s.box; n = [0]
    if o.get('bare'):
        def tree(x, y, h=3.2, *a, **k): bald(s, x, y, h * 1.05)
        s.tree = tree; s.ball = lambda *a, **k: None
    if o.get('roof0'): s.box = lambda x, y, z, *a, **k: None if z in (4.4, 5.35) else X(x, y, z, *a, **k)
    SP.SETS['yards'](s, o); s.tree, s.ball, s.box = T, B, X
    if o.get('roof0'):
        BR = s.tex('brick', '#c9785a')
        for i in range(24):   # broken edge of the walls
            x = -.35 + i * .29; h = .12 + .3 * abs(math.sin(i * 2.3)); s.box(x, 8.62, 4.38, .28, .24, h, BR, .02); i % 2 and s.box(x, 13.3, 4.38, .5, .24, h, BR, .02)
        [s.box(q, 9.0 + j * .5, 4.38, .24, .5, .15 + .25 * abs(math.sin(j * 1.7 + q)), BR, .02) for q in (-.38, 6.38) for j in range(9)]
        s.box(3, 11, 4.38, 6.6, 4.5, .05, s.tex('tile', '#9fd8d8', '#eafafa', w=.4, h=.4, rough=.3), 0); s.tube([(5.0, 9.6, 4.4), (5.0, 9.6, 6.3), (4.6, 9.6, 6.45), (4.35, 9.6, 6.25)], .05, s.mat('#dfe6ee', .2, metal=1))
        for i in range(12): s.box(-4 + s.R.uniform(0, 9), 2.0 + s.R.uniform(0, 5), .02, .3, .22, .06, s.tex('tile', '#8a4a40', '#a85a4a', w=.3, h=.2, rough=.5), .01, (s.R.uniform(-.3, .3), 0, s.R.uniform(0, 3)))
def lake(K, o):   # a lake between hills with a jetty; water y 4..30. o.dry: only mud and two boats lying on their side
    s = K; s.box(0, -3, -.3, 90, 13, .3, s.tex('soil', '#8a9a55'), 0); s.grass(-11, 11, -4, 3.2, 16000, .1, '#8fb04f', '#c9d884', skip=lambda x, y: abs(x - .2) < .8); s.box(0, 42, -.5, 120, 20, .5, '#9fbf6a', 0)
    SD = s.tex('soil', '#d9bd86'); s.box(0, 3.9, -.2, 90, 1.4, .18, SD, .05)
    if o.get('dry'):
        M = s.tex('soil', '#8a6a4a'); s.box(0, 19, -1.5, 90, 32, .3, M, 0); s.box(0, 4.9, -1.3, 90, .9, 1.2, SD, .3); [s.ball(s.R.uniform(-13, 13), s.R.uniform(7, 24), -1.25, (s.R.uniform(.4, 1.6), s.R.uniform(.4, 1.2), s.R.uniform(.12, .4)), M) for _ in range(40)]
        W = s.mat('#6fb8d8', .06, coat=1); [s.cone(x, y, -1.17, r, r, .02, W) for x, y, r in ((-3, 9, .9), (4, 12, 1.4), (-6, 16, 1.2), (1, 19, .8), (8, 9, .6))]
        s.tube([(6.3, 10.4, -.95), (6.9, 10.6, -.7), (7.4, 10.3, -1.0)], .12, '#3a2a35'); z0 = -1.1; rot = .5
    else: s.box(0, 19, -.3, 90, 32, .16, s.mat('#1f86b8', .3, coat=.35), 0); z0 = -.2; rot = 0; [s.ball(x, y, -.13, (.35, .35, .02), '#6fae5a') for x, y in ((-5, 6), (-5.6, 6.5), (5.4, 5.9), (6.1, 6.6), (4.8, 6.8))]
    for x, y, c in ((-4.4, 9.5, '#e0473f'), (5.0, 13, '#ffc53d')): s.ball(x, y, z0 + .15, (1.5, .62, .42), c, (rot, 0, .2)); s.ball(x, y - (.12 if rot else 0), z0 + .36, (1.25, .46, .24), '#5a3426', (rot, 0, .2))
    WD = s.tex('wood', '#b87a45', w=1, h=.16)
    for i in range(20): s.box(.2, 1.6 + i * .3, .12, 1.5, .26, .07, WD, .015, (0, 0, s.R.uniform(-.03, .03)), True)
    for y in (2.2, 4.4, 6.9): [s.cone(.2 + q * .82, y, -.35, .09, .09, 2.1, 'walnut') for q in (-1, 1)]
    for i in range(70): x = s.R.uniform(-11, 11); y = 3.8 + s.R.uniform(-.4, .5); h = s.R.uniform(.5, 1.1); abs(x) > 2 and (s.cone(x, y, h / 2, .014, .008, h, 'olive'), i % 2 and s.cone(x, y, h, .035, .035, .2, 'walnut'))
    for i in range(14): s.tree(-26 + i * 4.1, 33 + (i * 7) % 4, 5 + i % 3)
    s.tree(-7.5, 1.5, 4.6); s.tree(8.2, 2.0, 5); s.bush(-5.2, 1.8, 1.6); s.bush(5.9, 1.9, 1.5)
def plain(K, o):   # where the town was: a road, empty floors, one door, one lamp
    s = K; s.box(0, 40, -.3, 200, 160, .28, s.tex('soil', '#a8a468'), 0); s.box(0, 30, -.06, 5.4, 110, .08, s.tex('asphalt', '#7c768c'), 0); [s.box(0, -6 + i * 4, .022, .16, 2, .006, '#fff3dc', 0) for i in range(22)]; s.grass(-14, 14, -3, 12, 14000, .07, '#b8b060', '#e0d890', skip=lambda x, y: abs(x) < 3)
    FL = ['#e8c9a0', '#c9b0a0', '#a8c8c0', '#e0b0a8']
    for i in range(6):
        for q in (-1, 1): x, y = q * 7.6, 3 + i * 9; s.box(x, y, -.02, 5.6, 5.4, .14, s.tex('tile', FL[(i + (q > 0)) % 4], '#f3e6d0', w=.8, h=.8, rough=.5), .02); [s.box(x + a * 2.7, y + b * 2.5, .1, .5, .2, .25 + .3 * ((i + k) % 3) / 2, s.tex('brick', '#c9785a'), .02) for k, (a, b) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1)))]
    for a in (-.55, .55): s.box(5.1 + a, 3.0, .1, .12, .16, 2.3, 'cream', .02)
    s.box(5.1, 3.0, 2.38, 1.24, .16, .14, 'cream', .02); s.box(5.1, 3.0, .1, .96, .1, 2.25, 'coral', .03); s.ball(5.45, 2.9, 1.2, .06, s.mat('mustard', .3, metal=1)); s.lamp(-3.4, 5.2, 3.2)
    for i in range(40): s.box(s.R.uniform(-9, 9), s.R.uniform(-1, 20), .03, s.R.uniform(.1, .5), s.R.uniform(.06, .2), .05, [s.tex('wood', '#b87a45'), 'coral', 'cream'][i % 3], .01, (0, 0, s.R.uniform(0, 3)))
def moon(K, o):   # the moon: soft grey dust, craters, rocks, stars. The Earth is drawn in the shots
    s = K; D = s.tex('soil', '#c9c2d8'); s.box(0, 30, -.4, 160, 90, .4, D, 0); R = s.R
    def crater(x, y, r): n = 30; s.tube([(x + r * math.cos(i * 2 * pi / n), y + r * math.sin(i * 2 * pi / n), .02) for i in range(n + 1)], .07 + r * .1, D); s.cone(x, y, .02, r * .96, r * .96, .03, s.mat('#a49cbc', .95))
    for x, y, r in ((-2.6, 2.6, .8), (3.1, 4.0, 1.2), (-5.6, 6.5, 1.7), (6.8, 1.6, .7), (.6, 8.5, 1.5), (8.5, 10, 2.2), (-9.5, 13, 2.4), (-1.4, -2.0, .45), (2.2, -.9, .3)): crater(x, y, r)
    [s.ball(x, y, -1.2, (w, w * .5, h), D) for x, y, w, h in ((-22, 34, 15, 6.5), (3, 42, 18, 5), (25, 36, 14, 7.5), (-8, 48, 12, 7))]; ROCK = s.tex('stone', '#b4acc8')
    for i in range(46): x, y = R.uniform(-12, 12), R.uniform(-1.5, 18); r = R.uniform(.05, .22) * (1 + y * .05); (abs(x) > .9 or y > 2.5) and s.ball(x, y, r * .35, (r, r * .8, r * .7), ROCK, (0, 0, R.uniform(0, 3)))
    for i in range(330): a, e = R.uniform(-1.1, 1.1), R.uniform(.0, .9); d = 190; r = R.choice((.16, .2, .25, .42)); s.ball(d * math.sin(a) * math.cos(e), d * math.cos(a) * math.cos(e), d * math.sin(e), r, s.mat('#fff6dc', .5, 9))
SETS = {**SP.SETS, 'lane': DR.SETS['lane'], 'yardn': yardn, 'lake': lake, 'plain': plain, 'moon': moon}; INDOOR = set(getattr(SP, 'INDOOR', set()))
