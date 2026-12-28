"""Sets of the shadow film (same kit as engine/sets.py)."""
import math, bpy
from sets import room, frame, lin, pi
def ground(s, c='sand', line='#cdb18d'):
    s.box(0, -3, -.3, 70, 6, .3, c, 0); [s.box(i * 1.5, -3, -.001, .025, 6, .004, line, 0) for i in range(-22, 23)]; [s.box(0, y, -.001, 70, .025, .004, line, 0) for y in (-1.5, -3, -4.5)]
def bricks(s, L, c='brick'):
    for x, z in L:
        for i, (a, b) in enumerate(((0, 0), (.36, 0), (.18, .17))): s.box(x + a, -.005, z + b, .33, .03, .14, [c, '#c9694c', '#a94b37'][i], .015)
def pot(s, x, y, z, k=1): s.cone(x, y, z + .13 * k, .1 * k, .15 * k, .26 * k, 'brick'); [s.ball(x + .1 * k * math.cos(i * 2.1), y + .1 * k * math.sin(i * 2.1), z + (.36 + .07 * (i % 2)) * k, .085 * k, ['rose', 'coral', 'sage'][i % 3]) for i in range(6)]
def home(K, o):   # Monday: Nana Bo's house
    s = K; ground(s); s.box(0, .3, 0, 15, .6, 5.6, '#e8b04f', .02); s.box(0, .24, 5.6, 15.2, .7, .16, 'cream', .03); s.box(0, -.02, 0, 15, .08, .42, 'teal', .015); s.box(0, -.04, 2.52, 15, .1, .1, 'cream', .01)
    for x in (-3.4, .3, 4.0):
        s.window(x, 0, 2.95, 1.15, 1.35, glass='#5f8f9a' if x == .3 else '#8fcfd0'); [s.box(x + a, -.05, 2.9, .34, .06, 1.45, 'coral', .02) for a in (-.86, .86)]
        [pot(s, x + a, -.2, 2.87, .8) for a in ((-.36, .36) if x != .3 else (-.42,))]
    s.door(-4.6, 0, .02, 'plum'); bricks(s, ((3.1, 1.6), (3.4, 1.82), (-1.9, 1.9), (5.4, .9), (-6, 1.3))); s.facade(-10.6, 0, 6, 2, '#a8c9b4', 1); s.facade(10.6, 0, 6, 2, '#d9877a', 2); s.lamp(6.2, -.5, 2.9)
def school(K, o):
    s = K; ground(s, '#d8c4a4', '#bfa883'); s.box(0, .3, 0, 22, .6, 6, '#7fb7ae', .02); s.box(0, -.02, 0, 22, .08, .5, 'plum', .015); s.box(0, -.04, 3.0, 22, .1, .12, 'cream', .01)
    for i in range(-3, 4): s.window(i * 2.7, 0, 3.4, 1.7, 1.5)
    for i, (a, b) in enumerate(((0, 0), (0, 1), (-.5, 2), (.5, 2), (0, 3))): s.box(3.4 + b * .62, -2.2 + a * .62, -.001, .56, .56, .006, ['coral', 'mustard', 'cream', 'mint', 'rose'][i], .003)
    frame(s, 3.3, 0, 1.35, 1.0, .75, 'cream', 'mustard'); s.box(3.3, -.09, 1.6, .7, .012, .06, 'plum', 0); s.box(3.3, -.09, 1.78, .5, .012, .06, 'plum', 0); s.cone(-3.6, -.12, 2.45, .3, .3, .14, s.mat('coral', .3, coat=1), (pi / 2, 0, 0)); s.cone(-3.6, -.22, 2.45, .07, .07, .1, 'cream', (pi / 2, 0, 0)); s.box(-3.25, -.12, 2.25, .06, .1, .22, 'plum', .02)
def shop(K, o):
    s = K; ground(s); s.box(0, .3, 0, 15, .6, 5.6, '#cf7f8e', .02); s.box(0, -.02, 0, 15, .08, .42, 'plum', .015); s.box(0, -.05, 3.35, 15, .16, .14, 'cream', .02)
    if o.get('door'):
        g = s.mat('#9fdcd8', .1, coat=1); s.box(0, -.06, .02, 2.7, .1, 2.6, 'cream', .02); [s.box(a, -.12, .1, 1.18, .05, 2.42, g, .01) for a in (-.61, .61)]; s.box(0, -.16, .1, .07, .05, 2.42, 'cream', 0); [s.box(a, -.17, 1.0, .05, .06, .5, 'plum', .01) for a in (-.14, .14)]; s.box(0, -.14, 2.66, 1.1, .16, .2, 'ink', .04); s.ball(.35, -.23, 2.76, .04, s.mat('#ff5040', .3, 2)); s.awning(0, 0, 3.1, 4.2, 'coral')
        for x in (-3.4, 3.4): s.window(x, 0, .8, 2.2, 1.7); s.box(x, -.25, .5, 1.6, .5, .28, 'wood', .02); [s.ball(x - .6 + i * .24, -.27, .84, .12, ['coral', 'mustard', 'sage'][i % 3]) for i in range(6)]
    else: bricks(s, ((-3.2, 1.7), (-2.9, 1.92), (2.6, .9), (.9, 2.6), (-.8, .9), (4.4, 2.2))); frame(s, 3.1, 0, 1.2, .8, 1.1, 'cream', 'teal'); s.ball(3.1, -.08, 1.8, (.2, .01, .2), 'mustard'); [s.window(x, 0, 3.7, 1.2, 1.3, box='brick') for x in (-4, 0, 4)]
    s.facade(-10.6, 0, 6, 2, '#e9d5a1', 3); s.facade(10.6, 0, 6, 1, '#a8c9b4', 4)
def lampst(K, o):   # the lamp post he walks into. state: ok | broken | lit
    s = K; ground(s, '#cdb79a' if o.get('state') != 'ok' else 'sand'); s.box(0, .9, 0, 16, .6, 5.4, '#8fa06a', .02); s.box(0, .58, 0, 16, .08, .42, 'walnut', .015); [s.window(x, .6, 2.6, 1.2, 1.4, box='brick', glass='#ffd98a' if o.get('state') != 'ok' and x > 2 else '#8fcfd0') for x in (-5, -1.9, 1.9, 5)]; s.facade(-11, .6, 6, 2, '#c69bb0', 1); s.facade(11, .6, 6, 2, '#edc27a', 2)
    i = s.mat('plum', .4); st = o.get('state', 'ok'); x, y = 0, -1.5; s.cone(x, y, .14, .17, .11, .28, i); s.cone(x, y, 1.45, .06, .05, 2.9, i); s.cone(x, y, 1.0, .085, .085, .08, i); q = .35 if st == 'broken' else 0
    s.box(x + q * .3, y, 2.9 - q * .2, .46, .46, .07, i, .015, (0, q, 0)); s.box(x + q * .5, y, 2.97 - q * .25, .34, .34, .46, s.mat('#fff0b8', .3, 9 if st == 'lit' else 1.2 if st == 'ok' else 0) if st != 'broken' else s.mat('#6d7a86', .2), .04, (0, q, 0)); s.cone(x + q * .8, y, 3.55 - q * .35, .36, .04, .28, i, (0, q, 0))
    if st == 'lit': l = bpy.data.lights.new('b', 'POINT'); l.energy = 420; l.shadow_soft_size = .12; l.color = lin('#ffcf80')[:3]; q = s.link(bpy.data.objects.new('b', l)); q.location = (0, -1.95, 2.85)
def gym(K, o):
    s = K; s.ceiling = True; room(s, 13, 5, 4.6, '#e39a5c', '#d49a5a', win=None); s.box(0, 4.96, 0, 13, .06, 1.2, 'teal', .01); s.box(0, 4.94, 1.2, 13, .08, .08, 'cream', 0)
    for i in range(-2, 3): s.box(i * 2.5, 4.97, 3.0, 1.7, .04, 1.0, s.mat('#fff0cc', .3, 1.4), .01); s.box(i * 2.5, 4.93, 3.0, .05, .05, 1.0, 'cream', 0)
    s.cone(0, 1, .008, 1.9, 1.9, .012, 'cream'); s.cone(0, 1, .012, 1.78, 1.78, .014, '#c98a4a'); [s.box(x, 1, 0, .09, 9, .006, 'cream', 0) for x in (-4.6, 4.6)]; s.box(0, 1, 0, .09, 9, .007, 'coral', 0)
    s.box(0, 4.86, 2.3, 1.5, .08, 1.0, 'cream', .02); s.box(0, 4.81, 2.42, .6, .03, .45, 'coral', .01); s.tube([(.24 * math.cos(a * pi / 8), 4.5 + .24 * math.sin(a * pi / 8), 2.42) for a in range(17)], .022, 'coral'); [s.box(-5.4 + i * .0, 4.6, .1 + i * .3, 1.5, .6, .28, ['coral', 'mustard', 'sage'][i % 3], .03) for i in range(3)]
def canteen(K, o):
    s = K; s.ceiling = True; room(s, 9, 3, 3.1, '#f0b7a0', '#c9b48c', False, '#eaa58c', win=None); s.box(0, 2.97, 0, 9, .05, 1.0, 'mustard', .01); s.box(0, 2.95, 1.0, 9, .07, .07, 'cream', 0)
    [s.box(i * .8, j * .8, 0, .8, .8, .004, '#b9a076', 0) for i in range(-6, 7) for j in range(-3, 4) if (i + j) % 2]; s.box(0, .5, .74, 5.4, .8, .07, 'cream', .03); [s.box(a, .5, 0, .1, .5, .74, 'teal', .01) for a in (-2.4, 2.4)]; s.box(0, .13, .62, 5.4, .05, .12, 'teal', .01)
    frame(s, -3.2, 3, 1.5, 1, .75, 'cream', 'mint'); frame(s, 3.2, 3, 1.5, 1, .75, 'cream', 'rose'); s.ball(3.2, 2.93, 1.88, (.2, .01, .2), 'coral')
def classroom(K, o):
    s = K; s.ceiling = True; back = o.get('side') == 'pupils'; room(s, 8, 3.2, 3.1, '#a9cdb9' if back else '#efd39a', '#b9763f', win=('L', .8, .9, 2.2, 1.6))
    if back:
        s.box(0, 3.16, 1.0, 8, .05, .07, 'cream', 0); [frame(s, x, 3.2, 1.75, .8, .62, c, 'cream') for x, c in ((2.4, 'coral'), (3.3, 'mustard'))]; s.box(-3.3, 2.95, 0, 1.1, .4, 1.5, 'wood', .02); [s.box(-3.75 + i * .16, 2.85, .8, .12, .26, .4 + .06 * (i % 3), ['coral', 'teal', 'mustard', 'plum'][i % 4], .01) for i in range(6)]
        for x, y in ((0, .4), (-2.1, .4), (2.1, .4)): desk(s, x, y)
    else:
        s.box(0, 3.14, .95, 4.4, .08, 1.6, 'wood', .02); s.box(0, 3.09, 1.03, 4.2, .02, 1.44, s.mat('#2f5b52', .9), 0); s.box(0, 3.0, .9, 4.4, .2, .06, 'wood', .01); s.box(2.2, 1.9, 0, 1.5, .7, .78, 'walnut', .02); s.box(2.2, 1.9, .78, 1.6, .8, .05, 'wood', .02); s.ball(2.6, 1.9, .93, .1, 'coral'); s.ball(-3.3, 2.6, 1.45, .34, 'teal'); s.cone(-3.3, 2.6, .55, .3, .06, 1.1, 'walnut')
def desk(s, x, y): s.box(x, y, .66, 1.3, .6, .06, 'wood', .02); [s.box(x + a, y, 0, .06, .5, .66, 'plum', .01) for a in (-.56, .56)]; s.box(x, y - .27, .46, 1.1, .03, .2, 'walnut', .01)
def square(K, o):
    s = K; s.box(0, 4, -.3, 80, 40, .3, '#e3cfa8', 0); [s.box(0, i * 1.4 - 8, -.001, 80, .03, .004, '#cdb18d', 0) for i in range(14)]; W = ['#f4b183', '#a8c9b4', '#d9877a', '#e9d5a1', '#c69bb0']; x = -20
    for i in range(8): s.facade(x + 2.6, 9, 5.2, 1 + (i * 7) % 3 % 2 + 1, W[i % 5], i); x += 5.2
    s.box(0, 2.2, 0, 6.6, 2.8, .5, 'brick', .03); s.box(0, 2.2, .5, 6.8, 3, .08, 'wood', .02); s.box(0, 3.55, .58, 6, .12, 3.2, 'teal', .03); s.box(0, 3.47, .8, 5.6, .03, 2.8, '#e7c98f', .01); [s.box(a, 3.5, .58, .16, .2, 3.5, 'cream', .02) for a in (-3.05, 3.05)]
    [s.poly([(-3 + i * .5, 3.85 - .25 * math.sin((i + .0) / 12 * pi)), (-2.6 + i * .5, 3.85 - .25 * math.sin((i + .8) / 12 * pi)), (-2.8 + i * .5, 3.5 - .25 * math.sin((i + .4) / 12 * pi))], ['coral', 'mustard', 'cream', 'mint'][i % 4], .01, at=3.36) for i in range(12)]
    for a in (-5.4, 5.4): s.tree(a, 4.5, 3.6); s.lamp(a * .8, 1.2)
def parkwall(K, o):   # an old garden wall in the last sun
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#b4c787', 0); s.poly([(-20, .6), (20, .3), (20, -1.4), (-20, -1.1)], 'sand', plane='xy', at=.004); s.box(0, 2.3, 0, 13, .5, 2.7, '#d98f63', .02); s.box(0, 2.3, 2.7, 13.3, .66, .16, 'cream', .04); s.box(0, 2.03, 0, 13, .06, .3, 'brick', .02)
    for x, z in ((-4.8, 1.2), (-4.5, 1.42), (3.9, 1.8), (4.3, 1.58), (-.2, 2.2), (5.2, .7), (-2.9, .5)): [s.box(x + a, 2.04, z + b, .33, .03, .14, ['brick', '#c9694c', '#b95a41'][i], .015) for i, (a, b) in enumerate(((0, 0), (.36, 0), (.18, .17)))]
    for x in (-5.8, 5.6): s.bush(x, 1.6, 1.5); s.tree(x * 1.25, 1.2, 3.8)
    for i in range(20): a = s.R.uniform(-22, 22); s.tree(a, s.R.uniform(5, 22), s.R.uniform(3.4, 5), (('sage', '#86a873', '#b7cc9b') if i % 4 else ('rose', '#f2b1ae', '#e07f8b')))
    for i in range(40): s.ball(s.R.uniform(-8, 8), s.R.uniform(.8, 1.9), .06, .05, ['coral', 'mustard', 'cream', 'rose'][i % 4])
    if o.get('lamp'): s.lamp(-3.9, 1.5)
SETS = dict(home=home, school=school, shop=shop, lampst=lampst, gym=gym, canteen=canteen, classroom=classroom, square=square, parkwall=parkwall); INDOOR = {'gym', 'canteen', 'classroom'}
