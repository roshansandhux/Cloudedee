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
    s.box(.3, -.1, 2.96, 1.06, .03, 1.28, '#4f3350', 0); pot(s, .62, -.2, 2.87, .8)
    s.door(-4.6, 0, .02, 'plum'); bricks(s, ((3.1, 1.6), (-1.9, 1.9), (5.4, .9), (-6, 1.3))); s.facade(-10.6, 0, 6, 2, '#a8c9b4', 1); s.facade(10.6, 0, 6, 2, '#d9877a', 2); s.lamp(6.2, -.5, 2.9)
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
import os
def text(s, t, x, y, z, size, c, face=0):   # 3D letters on a wall that faces the camera
    u = bpy.data.curves.new('txt', 'FONT'); u.body = t; u.size = size; u.extrude = .012; u.align_x = 'CENTER'; u.align_y = 'CENTER'; u.offset = size * .018; u.materials.append(s.m(c)); o = s.link(bpy.data.objects.new('txt', u)); o.location = (x, y, z); o.rotation_euler = (pi / 2, 0, face); return o
def point(s, x, y, z, e, c='#ffcf80', r=.12): l = bpy.data.lights.new('b', 'POINT'); l.energy = e; l.shadow_soft_size = r; l.color = lin(c)[:3]; q = s.link(bpy.data.objects.new('b', l)); q.location = (x, y, z); return q
def spot(s, pos, to, e, ang=40, c='#fff0d0', soft=.3):
    from mathutils import Vector as V
    l = bpy.data.lights.new('sp', 'SPOT'); l.energy = e; l.spot_size = math.radians(ang); l.spot_blend = soft; l.color = lin(c)[:3]; l.shadow_soft_size = .06; q = s.link(bpy.data.objects.new('sp', l)); q.location = pos; q.rotation_euler = (V(to) - V(pos)).to_track_quat('-Z', 'Y').to_euler()
def court(K, o):   # school yard wall with a painted rainbow
    s = K; ground(s, '#d99a72', '#c4835d'); s.box(0, .3, 0, 26, .6, 3.6, '#f0e2c4', .02); s.box(0, .3, 3.6, 26.3, .8, .16, 'teal', .03); s.box(0, -.01, 0, 26, .05, .3, 'teal', .01)
    for r, c in ((2.3, 'coral'), (1.95, 'mustard'), (1.6, 'mint'), (1.25, 'rose')):
        if o.get('plain'): break
        s.poly([(5.2 + r * math.cos(a * pi / 30), .3 + r * math.sin(a * pi / 30)) for a in range(31)], c, .004, at=-.004 - .006 * (2.4 - r))
    s.poly([(5.2 + .9 * math.cos(a * pi / 30), .3 + .9 * math.sin(a * pi / 30)) for a in range(31)], '#f0e2c4', .004, at=-.02)
    for x in (-8, -4.6, 9): s.tree(x, 3.2, 5)
    s.facade(-3, 9, 7, 2, '#a8c9b4', 1); s.facade(4, 9, 7, 2, '#edc27a', 2); s.facade(-10, 9, 7, 2, '#d9877a', 3)
def busstop(K, o):   # behind the people: road, bus, houses on the other side
    s = K; s.box(0, -4, -.3, 80, 8.6, .3, 'sand', 0); [s.box(i * 1.5, -4, -.001, .025, 8.6, .004, '#cdb18d', 0) for i in range(-20, 21)]; [s.box(0, -y * 1.5, -.001, 80, .025, .004, '#cdb18d', 0) for y in range(5)]; s.box(0, .35, -.3, 80, .16, .31, 'cream', .02); s.box(0, 5, -.44, 80, 9.2, .3, s.mat('slate', .9), 0); s.box(0, 11.5, -.3, 80, 4, .3, 'sand', 0)
    W = ['#f4b183', '#e9d5a1', '#a8c9b4', '#d9877a']; [s.facade(-20 + i * 5.6, 12, 5.6, 1 + i % 2, W[i % 4], i) for i in range(8)]; [s.box(i * 2.6, 6.4, -.14, 1.3, .15, .006, 'cream', 0) for i in range(-8, 9)]
    s.cone(-2.7, -.1, 1.3, .045, .045, 2.6, 'plum'); s.box(-2.7, -.14, 2.2, .62, .08, .62, 'mustard', .05); text(s, 'BUS', -2.7, -.2, 2.52, .24, 'plum')
    if o.get('bus'):
        x0, y0 = 1.6, 2.0; r = s.mat('coral', .25, coat=1); g = s.mat('#7fc4c8', .1, coat=1); s.box(x0, y0, .22, 7.4, 2.2, 2.5, r, .22, soft=True); s.box(x0, y0 - .02, 1.35, 7.44, 2.22, .1, 'cream', .01); s.box(x0, y0 - .02, .5, 7.44, 2.22, .06, 'mustard', .01)
        for i in range(4): s.box(x0 - .7 + i * 1.25, y0 - 1.09, 1.52, 1.1, .06, .78, g, .06)
        s.box(x0 - 2.2, y0 - 1.08, .3, 1.1, .08, 2.1, '#4b2b3c', .03); s.box(x0 - 2.2, y0 - .9, .16, 1.0, .5, .12, 'cream', .02); [s.box(x0 - 2.2 + a, y0 - 1.13, .3, .06, .06, 2.1, 'cream', .01) for a in (-.58, .58)]; s.box(x0 - 3.3, y0 - 1.09, 1.52, .62, .06, .78, g, .06); s.box(x0 + .4, y0 - 1.1, 2.4, 1.9, .05, .26, 'ink', .03); text(s, '7 TOWN', x0 + .4, y0 - 1.14, 2.53, .22, s.mat('#ffd25a', .3, 2))
        for a in (-1.35 - .0, 2.4): s.cone(x0 + a, y0 - .95, .3, .44, .44, .4, '#3a2a35', (pi / 2, 0, 0)); s.cone(x0 + a, y0 - 1.13, .3, .22, .22, .08, 'cream', (pi / 2, 0, 0))
def chess(K, o):
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#b4c787', 0); s.poly([(-9, 1.5), (9, 1.5), (9, -3), (-9, -3)], 'sand', plane='xy', at=.004); [s.box(i * .42, 1.75, .08, .36, .06, 1.9 + (.08 if i % 2 else 0), 'cream', .03) for i in range(-22, 23)]; [s.box(0, 1.82, z, 18, .05, .12, '#e4cfa8', .01) for z in (.5, 1.5)]
    for x in (-7, 5.2, 8): s.tree(x, 4 + (x % 3), 4.2)
    for i in range(12): s.tree(s.R.uniform(-18, 18), s.R.uniform(8, 20), s.R.uniform(3.4, 5))
    s.box(0, .1, .66, 1.3, .8, .07, 'cream', .03); s.cone(0, .1, .33, .22, .13, .66, 'brick'); q = .092
    for i in range(8):
        for j in range(8): s.box((i - 3.5) * q, .1 + (j - 3.5) * q, .73, q, q, .02, 'plum' if (i + j) % 2 else 'mustard', 0)
    for x, y, c, h in ((-3, -3, 'ink', .2), (-2, 0, 'ink', .13), (-1, 2, 'ink', .13), (-3, 2, 'ink', .24), (2, -2, 'coral', .13), (1, 1, 'coral', .2), (3, 0, 'coral', .26), (3, 3, 'coral', .13), (0, -1, 'coral', .22)): px, py = x * q + q / 2, .1 + y * q + q / 2; s.cone(px, py, .75 + h * .4, .034, .014, h * .8, c); s.ball(px, py, .75 + h * .85, .03, c)
def studio(K, o):
    s = K; s.ceiling = True; room(s, 9.5, 4, 4.4, '#7a4a72', '#6d4a5e', False, win=None); p = s.mat('#ffd9b0' if not o.get('lit') else '#ffe6c4', .9); s.box(0, 3.5, .02, 5.2, .06, 3.9, p, 0); s.box(0, 1.1, .005, 5.2, 4.9, .02, p, 0); s.cone(0, 3.45, 3.9, .1, .1, 5.5, 'teal', (0, pi / 2, 0)); [s.cone(a, 3.6, 2, .05, .05, 4, 'ink') for a in (-2.75, 2.75)]
    def lampstand(x, y, z, on, aimz=1):
        d = -1 if x > 0 else 1; s.cone(x, y, z / 2, .04, .04, z, 'ink'); [s.tube([(x, y, .35), (x + .4 * math.cos(a), y + .4 * math.sin(a), .02)], .022, 'ink') for a in (.4, 2.5, 4.6)]; h = s.mat('#fff3cf', .3, 11) if on else 'cream'; s.cone(x + d * .12, y, z, .34, .16, .42, 'teal', (0, -d * pi / 2, 0)); s.cone(x + d * .33, y, z, .3, .3, .03, h, (0, pi / 2, 0))
    lampstand(-3.3, 1.6, 2.3, o.get('lit')); lampstand(3.3, 1.6, 2.3, o.get('lit')); s.cone(0, 2.6, 4.0, .5, .24, .4, 'coral'); s.cone(0, 2.6, 3.8, .44, .44, .03, s.mat('#fff3cf', .3, 11) if o.get('lit') else 'cream')
    if o.get('lit'): spot(s, (-3, 1.4, 2.4), (0, 2, .9), 320, 70); spot(s, (3, 1.4, 2.4), (0, 2, .9), 320, 70); spot(s, (0, 1.9, 3.7), (0, 1.9, 0), 420, 75)
def police(K, o):
    s = K; s.ceiling = True; room(s, 7, 3, 3, '#9fc0c4', '#a88a6a', False, '#93b5ba', win=('L', .6, 1.0, 1.5, 1.5)); s.box(0, 2.97, 0, 7, .05, .95, 'plum', .01); s.box(0, 2.95, .95, 7, .07, .07, 'cream', 0)
    s.box(0, 2.94, 2.36, 2.5, .06, .42, 'plum', .03); text(s, 'POLICE', 0, 2.89, 2.57, .3, 'cream'); frame(s, -2.2, 3, 1.35, 1.2, .85, 'wood', '#d8b07a'); [s.box(-2.2 + x, 2.91, 1.5 + z, .24, .02, .28, c, .005) for x, z, c in ((-.36, .1, 'cream'), (0, .22, 'mustard'), (.34, .06, 'rose'))]; s.cone(2.5, 2.93, 2.1, .3, .3, .06, 'cream', (pi / 2, 0, 0)); s.box(2.5, 2.88, 2.1, .03, .02, .2, 'ink', 0); s.box(2.57, 2.88, 2.09, .14, .02, .03, 'ink', 0)
    s.box(0, .75, 0, 4.4, .6, 1.0, 'walnut', .03); s.box(0, .72, 1.0, 4.6, .74, .08, 'wood', .03); [s.box(-1.7 + i * 1.13, .44, .16, .95, .03, .68, 'wood', .03) for i in range(4)]; s.ball(1.5, .7, 1.12, (.12, .12, .08), s.mat('mustard', .2, metal=1)); s.box(-1.5, .75, 1.08, .4, .3, .1, 'cream', .01); s.box(-1.5, .75, 1.18, .38, .3, .07, 'rose', .01)
def umbrella3(s, x, y, z, c, up=0, rot=0):
    if up: s.cone(x, y, z + .5, .62, .02, .34, c, (rot, 0, 0)); s.cone(x, y, z, .02, .02, 1.0, 'walnut', (rot, 0, 0))
    else: s.cone(x, y, z + .42, .09, .02, .72, c, (pi + rot, 0, 0)); s.cone(x, y, z + .9, .017, .017, .3, 'walnut', (rot, 0, 0)); s.ball(x, y, z + 1.05, .045, 'walnut')
def lost(K, o):
    s = K; s.ceiling = True; C = ['coral', 'mustard', 'teal', 'plum', 'rose', 'mint', 'olive', 'brick']; room(s, 7.6, 3, 3.3, '#d9a878' if not o.get('fit') else '#efc79a', '#9a6a48', win=('L', .5, 1.2, 1.6, 1.6))
    if o.get('fit'): frame(s, 2.6, 3, .5, 1.0, 1.9, 'mustard', '#bfe0dc'); s.box(-3.1, 2.6, 0, .9, .6, 1.2, 'wood', .02); [umbrella3(s, -3.4 + i * .16, 2.5, .95, C[i]) for i in range(5)]; s.cone(-.4, 1.4, .006, 1.3, 1.3, .012, 'rose'); s.cone(-.4, 1.4, .012, 1.1, 1.1, .014, 'cream')
    else:
        for z in (.55, 1.5, 2.45): s.box(0, 2.75, z, 7.4, .5, .06, 'wood', .01)
        for i in range(40): umbrella3(s, -3.55 + (i % 20) * .37, 2.62 + .1 * (i % 2), (.62, 1.56)[i // 20] - .06, C[(i * 3 + i // 20) % 8], rot=s.R.uniform(-.08, .08))
        for i in range(9): umbrella3(s, -3.3 + i * .82, 2.5, 2.62, C[(i * 5) % 8], 1, -.35)
        for i in range(7): x = [-3.2, -2.7, -2.2, 2.0, 2.5, 3.0, 3.4][i]; s.cone(x, 1.9 + .2 * (i % 2), .3, .2, .16, .6, 'brick'); [umbrella3(s, x + a, 1.9 + .2 * (i % 2) + b, .3, C[(i + k * 3) % 8]) for k, (a, b) in enumerate(((-.07, 0), (.07, .05), (0, -.07)))]
        bx, by = 0, 1.7; s.box(bx, by, 0, 1.7, 1.0, .95, 'wood', .03); [s.box(bx + a, by - .52, 0, .12, .04, .95, 'walnut', .01) for a in (-.78, .78)]; s.box(bx, by - .52, .2, 1.3, .04, .56, 'cream', .02); text(s, 'LOST', bx, by - .56, .61, .22, 'plum'); text(s, 'SHADOWS', bx, by - .56, .37, .2, 'plum'); s.box(bx, by, .95, 1.76, 1.06, .1, 'walnut', .03)
def lamps(K, o):   # a street at night, lamp after lamp
    s = K; ground(s, '#a99cb0', '#8f839a'); s.box(0, .9, 0, 60, .6, 5.4, '#7d7aa6', .02); s.box(0, .58, 0, 60, .08, .42, 'plum', .015)
    for i in range(-7, 8): s.window(i * 2.7 + .9, .6, 2.5, 1.15, 1.35, glass='#ffd98a' if i % 4 == 1 else '#56659a', box='brick' if i % 3 == 0 else None)
    for x in (-8.4, -2.8, 2.8, 8.4):
        s.cone(x, .1, .12, .13, .09, .24, 'plum'); s.cone(x, .1, 1.5, .045, .035, 3, 'plum'); s.box(x, .1, 3.0, .3, .3, .06, 'plum'); s.box(x, .1, 3.06, .24, .24, .32, s.mat('#ffe9b0', .3, 9), .03); s.cone(x, .1, 3.48, .24, .03, .2, 'plum'); point(s, x, -.35, 2.9, 190)
def party(K, o):
    square(K, o); s = K; C = ['coral', 'mustard', 'cream', 'mint', 'rose']
    for sg in (-1, 1):
        for i in range(16): x = sg * (.6 + i * .5); z = 4.3 - 1.0 * math.sin(i / 15 * pi) + .02 * i; s.poly([(x - .17, z), (x + .17, z), (x, z - .36)], C[i % 5], .01, at=.6)
    for x, c in ((-4.1, 'coral'), (4.1, 'teal')):
        s.box(x, -.6, .72, 2.0, .8, .06, 'cream', .03); s.box(x, -.98, .3, 2.0, .03, .44, c, .01); [s.box(x + a, -.6, 0, .08, .6, .72, 'walnut', .01) for a in (-.8, .8)]
        for i, (r, z) in enumerate(((.34, .78), (.25, 1.0), (.16, 1.2))): s.cone(x, -.6, z + .1, r, r, .2, ['rose', 'cream', 'coral'][i])
        s.ball(x, -.6, 1.44, .06, 'coral'); [s.ball(x + a, -.6 + b, 2.3 + q, (.2, .2, .25), k) for a, b, q, k in ((-.9, .1, .1, 'mustard'), (.9, 0, .2, 'coral'), (.75, .2, -.2, 'mint'))]
def bednight(K, o):   # bedroom at night, a warm lamp throws a big circle on the wall
    from sets import bedroom
    bedroom(K, o); spot(K, (.35, .2, .9), (-1.15, 3, 1.35), 150, 58, '#ffc070', .12)
SETS = dict(home=home, school=school, shop=shop, lampst=lampst, gym=gym, canteen=canteen, classroom=classroom, square=square, parkwall=parkwall, court=court, busstop=busstop, chess=chess, studio=studio, police=police, lost=lost, lamps=lamps, party=party, bednight=bednight); INDOOR = {'gym', 'canteen', 'classroom', 'studio', 'police', 'lost', 'bednight'}
