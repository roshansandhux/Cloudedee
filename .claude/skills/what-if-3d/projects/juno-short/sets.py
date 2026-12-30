"""Places of the Short: supermarket front, locksmith, scrapyard, garden; kitchen and living room come from the heartbeat Short."""
import math, os, importlib.util
from sets import room, pi
def _old(n):
    q = importlib.util.spec_from_file_location(n.replace('-', '_') + '_sets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', n, 'sets.py')); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
SP, SF = _old('sleep-powers'), _old('shadow-full'); C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def locks(K, o):   # the locksmith: wall full of keys y 2.9, counter y 1.75, lamp
    s = K; s.ceiling = True; room(s, 5.6, 3.0, 2.9, s.tex('plaster', '#3f7f78'), s.tex('wood', '#a8693f', w=1.6, h=.16), True); WD = s.tex('wood', '#8a5230', w=1.4, h=.14); G, ST = s.tex('metal', '#e2b04a'), s.tex('metal', '#d2d6de')
    s.box(0, 2.95, 1.05, 4.6, .05, 1.55, s.tex('wood', '#d9a066', w=9, h=9), .02); [s.box(0, 2.93, z, 4.8, .08, .07, WD, .01) for z in (1.0, 2.6)]
    for j in range(5):
        for i in range(19):
            x, z, m = -2.1 + i * .235, 2.42 - j * .29, G if (i * 7 + j * 3) % 5 else s.mat(C6[(i + j) % 6], .3, coat=1); s.cone(x, 2.9, z, .045, .045, .02, m, (pi / 2, 0, 0)); s.box(x, 2.9, z - .2, .024, .02, .17, m, .003); s.box(x + .022, 2.9, z - .19, .03, .02, .022, m, 0); s.box(x + .022, 2.9, z - .15, .022, .02, .02, m, 0)
    s.box(0, 1.75, 0, 3.6, .62, .92, s.mat('#c9564a', .45), .02); [s.box(-1.35 + i * .9, 1.42, .14, .74, .03, .62, s.mat('#e2756a', .45), .015) for i in range(4)]; s.box(0, 1.72, .92, 3.8, .8, .07, WD, .015)
    s.box(1.35, 1.85, .99, .5, .36, .24, s.mat('teal', .3, coat=1), .04); s.box(1.35, 1.8, 1.23, .4, .1, .16, s.mat('teal', .3, coat=1), .03); [s.cone(-1.5 + a, 1.8, 1.06, .09, .09, .14, s.tex('metal', c)) for a, c in ((0, '#e2b04a'), (.22, '#d2d6de'))]; [s.tube([(-1.56 + a, 1.8, 1.12), (-1.56 + a, 1.8, 1.26), (-1.44 + a, 1.8, 1.26), (-1.44 + a, 1.8, 1.12)], .013, ST) for a in (0, .22)]
    for a in (-1, 1): s.box(a * 2.55, 2.3, 0, .42, .9, 2.0, WD, .02); [s.box(a * 2.36, 2.3, .2 + q * .45, .05, .8, .36, s.mat(C6[q + (a > 0)], .4), .02) for q in range(4)]
    for a in (-1.1, 1.1): s.cone(a, 1.4, 2.35, .24, .05, .2, s.mat('mustard', .35, coat=1)); s.cone(a, 1.4, 2.68, .01, .01, .5, 'ink'); s.ball(a, 1.4, 2.27, .07, s.mat('#fff0c4', .4, 6)); s.light(a, 1.4, 2.15, 26, '#ffd9a0', .1)
def scrap(K, o):   # scrapyard: towers of flat cars, yellow crane, tyres; free place in front, y -1..2
    s = K; R = s.R; s.box(0, 14, -.3, 90, 60, .3, s.tex('soil', '#b98d62'), 0); CC = ['#d8574a', '#4fa8c0', '#e9b13a', '#6fae7a', '#e6e0d2', '#8a5aa8', '#e8884a', '#3f7da0']
    for k, (x, y, n) in enumerate(((-3.9, 3.2, 3), (3.9, 3.4, 4), (-2.4, 6.2, 5), (2.5, 6.6, 5), (.1, 9.5, 4), (-6.6, 5.6, 5), (6.8, 6.0, 6), (-5.0, 10.4, 6), (4.8, 11.0, 6))):
        for i in range(n): s.car(x + R.uniform(-.12, .12), y + R.uniform(-.1, .1), CC[(k * 3 + i) % 8], pi / 2 + R.uniform(-.14, .14) + (k % 2) * pi, z=i * .98 - .02)
    Y = s.mat('mustard', .4, coat=1); X0, Y0 = 5.6, 13.6
    for a in (0, .9):
        for b in (0, .9): s.tube([(X0 + a, Y0 + b, 0), (X0 + a, Y0 + b, 5), (X0 + a, Y0 + b, 10)], .08, Y)
    for i in range(10): z = i * 1.0; s.tube([(X0, Y0, z), (X0 + .45, Y0, z + .5), (X0 + .9, Y0, z + 1)], .04, Y)
    s.box(X0 + .45, Y0 + .4, 9.6, 1.5, 1.4, 1.2, Y, .08); s.box(X0 + .3, Y0 - .32, 9.9, 1.0, .06, .7, s.mat('#7fc4d6', .05, coat=1), .02); s.box(X0 - 3.6, Y0 + .4, 10.8, 10, .4, .4, Y, .03); s.cone(X0 - 7, Y0 + .4, 9.1, .025, .025, 3.4, 'ink'); s.cone(X0 - 7, Y0 + .4, 7.35, .75, .75, .28, s.mat('#d8362e', .35, coat=1)); s.car(X0 - 7, Y0 + .4, '#4fa8c0', pi / 2 + .3, z=5.95)
    for i in range(26): x = -16 + i * 1.3; s.box(x, 17, 0, 1.26, .1, 2.6 + .12 * (i % 3), s.tex('metal', ['#a9b3b8', '#c98a5a', '#8fa3a8'][i % 3]), .02)
    for x, y, n in ((-2.2, 2.3, 4), (2.5, 2.2, 3), (-1.5, 4.1, 2), (3.3, 1.5, 2)):
        for i in range(n): q = (x + R.uniform(-.05, .05), y); s.cone(*q, .12 + i * .22, .36, .36, .2, '#3a2f3a'); s.cone(*q, .12 + i * .22, .2, .2, .205, '#8a8496')
    for i in range(90): x, y = R.uniform(-6, 6), R.uniform(-3, 8); s.ball(x, y, .0, R.uniform(.02, .07), ['#8a6a4c', '#d2a878', '#a9b3b8'][i % 3])
    for i in range(24): x, y = R.choice((-1, 1)) * R.uniform(2.0, 5), R.uniform(-1.5, 2.4); [s.cone(x + a, y, .12, .012, .004, .26, 'olive', (a * 4, a * 3, 0)) for a in (-.05, 0, .05)]
    s.hills(60); s.clouds()
SETS = dict(locks=locks, scrap=scrap, market=SF.SETS['shop'], yards=SP.yards, kitch=SP.kitch, living2=SP.living2, pbed=SP.pbed)
INDOOR = {'locks', 'kitch', 'living2', 'pbed'}
