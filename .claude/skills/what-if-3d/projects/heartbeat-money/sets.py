"""Places of the two heartbeat videos: new ones here, the others come from the older films."""
import math, os, importlib.util
from sets import room, frame, lin, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
SP, GF, GI = _old('sleep-powers'), _old('grandma-future'), _old('grandma-immortal')
C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def palm(s, x, y, h=5, k=0):
    B = s.tex('wood', '#a5794f', w=.3, h=.12); q = [(x + .5 * (i / 7) ** 2 * (1 if k % 2 else -1), y, h * i / 7) for i in range(8)]; s.tube(q, .13, B); tx, _, tz = q[-1]; s.ball(tx, y, tz, .2, '#7a5230'); [s.ball(tx + .2 * math.cos(i * 2.1), y + .2 * math.sin(i * 2.1), tz - .16, .13, '#8a5a34') for i in range(3)]
    for i in range(11):
        a = i / 11 * 2 * pi + k; L = 1.9 + .3 * (i % 3); P = lambda u, w=0: (tx + math.cos(a) * L * u - math.sin(a) * w, y + math.sin(a) * L * u + math.cos(a) * w, tz + .55 * math.sin(u * 2.2) - 1.15 * u * u); M = s.tex('leaf', '#4f9a4a' if i % 2 else '#6fb35a', '#a8d06a'); s.tube([P(u / 6) for u in range(7)], .03, M)
        for u in range(2, 14):
            for sd in (-1, 1): v = u / 14; w = .5 * math.sin(pi * min(1, v * 1.05) ** .7) + .06; a0, a1 = P(v), P(min(1, v + .1), sd * w); s.tube([a0, ((a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2, (a0[2] + a1[2]) / 2 + .03), (a1[0], a1[1], a1[2] - .14)], .022, M)
def mansion(K, o):   # the dream house: white villa y 13, drive with a round flower bed left, pool right in front (x .6..5.6, y 1.2..6.2). faces -y
    s = K; night = o.get('night'); s.box(0, 25, -.4, 160, 90, .3, s.tex('soil', '#8a9a55'), 0); pool = lambda x, y: .1 < x < 6.1 and .7 < y < 6.8; drive = lambda x, y: x < -.2 and x > -5.4 and y < 10.6 or 9.2 < y < 13
    s.grass(-14, 14, -4, 13, 13000, .11, '#8fbf52', '#cfe37e', skip=lambda x, y: pool(x, y) or drive(x, y)); ST = s.tex('stone', '#e9d9bd', w=.9, h=.9); s.box(-2.8, 3.0, -.1, 5.0, 15.4, .1, s.tex('cobble', '#d9c2a0', w=.35, h=.35), 0); s.box(0, 11, -.1, 26, 3.4, .1, s.tex('cobble', '#d9c2a0', w=.35, h=.35), 0)
    # pool
    s.box(3.1, .85, -.1, 6.0, .7, .16, ST, .03); s.box(3.1, 6.55, -.1, 6.0, .7, .16, ST, .03); [s.box(x, 3.7, -.1, .6, 6.2, .16, ST, .03) for x in (.4, 5.8)]; s.box(3.1, 3.7, -.32, 5.0, 5.2, .28, s.tex('tile', '#39b6d6', '#5fd0e6', w=.25, h=.25, rough=.05), 0); [s.tube([(5.0 + a, 6.3, -.1), (5.0 + a, 6.3, .7), (5.0 + a, 6.75, .75), (5.0 + a, 6.8, .1)], .03, SP.metal(s)) for a in (-.25, .25)]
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
SETS = {**{n: getattr(SP, n) for n in 'pbed kitch living2 classr lunch bath cityq lroom festival shop garage'.split()}, 'pitch': GF.pitch, 'theatre': GF.theatre, 'arcade': GF.arcade, 'hospital': GI.hospital, 'mansion': mansion}
INDOOR = {'pbed', 'kitch', 'living2', 'classr', 'lunch', 'bath', 'lroom', 'shop', 'garage', 'hospital', 'theatre', 'arcade'}
