"""Places of the grandma film (same kit as engine/sets.py)."""
import math, bpy, os, importlib.util
from sets import room, frame, lin, pi
q = importlib.util.spec_from_file_location('shadowsets', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'shadow-full', 'sets.py')); B = importlib.util.module_from_spec(q); q.loader.exec_module(B); text, point, spot, pot, ground = B.text, B.point, B.spot, B.pot, B.ground
C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def mailbox(s, x, y, open=0, c='teal'):   # a tall box: George can stand inside. opening z 1.12..1.78
    s.box(x, y, 0, 1.0, .8, .1, 'plum', .02); s.box(x, y - .33, .1, .9, .06, 1.0, c, .02); s.box(x, y + .33, .1, .9, .06, 1.75, c, .02); [s.box(x + a, y, .1, .06, .7, 1.75, c, .02) for a in (-.42, .42)]; s.box(x, y + .28, 1.1, .78, .02, .72, '#2a1b38', 0); s.box(x, y, 1.05, .8, .62, .03, '#3a2748', 0)
    s.cone(x, y, 1.85, .45, .45, .78, c, (pi / 2, 0, 0)); s.box(x, y - .33, 1.8, .9, .06, .1, c, .02); s.box(x, y - .4, 1.02, .98, .1, .07, 'cream', .02); s.box(x, y - .37, .45, .56, .03, .3, 'cream', .02); text(s, 'MAIL', x, y - .4, .6, .2, 'plum'); s.cone(x, y - .4, 2.02, .1, .1, .04, 'mustard', (pi / 2, 0, 0))
    s.box(x + .5, y - .05, 1.35, .04, .06, .5, 'coral', .01); s.box(x + .5, y - .18, 1.72, .04, .26, .16, 'coral', .01)
    if open: s.box(x - .74, y - .62, 1.12, .05, .66, .66, c, .02, (0, 0, .75))
    else: s.box(x, y - .35, 1.12, .8, .05, .67, c, .02); s.box(x, y - .385, 1.5, .5, .02, .07, 'ink', .005); s.ball(x + .3, y - .4, 1.28, .035, s.mat('mustard', .25, metal=1))
def carrots(s, x0, x1, y0, y1):
    s.box((x0 + x1) / 2, (y0 + y1) / 2, 0, x1 - x0, y1 - y0, .1, '#8a5a3c', .04); n = max(3, int((x1 - x0) / .38))
    for j in range(3):
        for i in range(n):
            x, y = x0 + (i + .5) * (x1 - x0) / n, y0 + (j + .5) * (y1 - y0) / 3
            if j == 1: [s.ball(x + .05 * math.cos(a), y + .05 * math.sin(a), .24, (.08, .08, .13), '#a9c97a') for a in (0, 2.1, 4.2)]
            elif j == 0: s.ball(x, y, .17, .13, 'sage'); s.ball(x, y, .2, .09, '#cfe0a0')
            else: s.cone(x, y, .35, .015, .01, .5, 'walnut'); [s.ball(x + .06 * (-1) ** k, y - .03, .2 + k * .13, .06, 'coral') for k in range(3)]
def yhouse(K, o):   # Nana's yellow house: front wall y=1.6, porch steps, garden, the mailbox at x 2.7
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#b4c787', 0); s.poly([(-.35, .5), (1.15, .5), (1.4, -4), (-.6, -4)], 'sand', plane='xy', at=.004); s.poly([(-30, -4), (30, -4), (30, -7), (-30, -7)], 'sand', plane='xy', at=.006)
    Y = '#f2c14a'; s.box(.1, 3.6, 0, 7.4, 4, 3.3, Y, .03); s.box(.1, 1.58, 0, 7.4, .06, .35, 'cream', .01); [s.box(.1, 1.59, z, 7.4, .03, .02, '#dba93a', 0) for z in (.75, 1.15, 1.55, 1.95, 2.35, 2.75)]; [s.box(a, 1.56, 0, .16, .1, 3.3, 'cream', .01) for a in (-3.55, 3.75)]
    rf = s.mat('#d9614c', .8)
    for a, b, r in ((-1.0, 3.45, .72), (6.2, 3.45, -.72)): pass
    s.poly([(-4.1, 3.25), (4.3, 3.25), (3.2, 5.0), (-3.0, 5.0)], rf, .12, at=1.35); s.poly([(-3.0, 5.0), (3.2, 5.0), (3.2, 5.06), (-3.0, 5.06)], 'cream', .2, at=1.3); [s.box(.1, 1.24, 3.32 + i * .34, 8.1 - i * .44, .03, .035, '#b94b3b', 0) for i in range(5)]; s.box(.1, 1.3, 3.18, 8.6, .22, .12, 'cream', .03)
    s.box(-2.2, 3.4, 4.6, .6, .6, 1.4, 'brick', .02); s.box(-2.2, 3.4, 6.0, .75, .75, .12, 'cream', .02); lit = '#ffd98a' if o.get('lit') else '#8fcfd0'
    for x in (-2.1, 2.7): s.window(x, 1.6, 1.15, 1.25, 1.35, glass=lit, box='brick'); [s.box(x + a, 1.55, 1.1, .34, .06, 1.45, 'teal', .02) for a in (-.86, .86)]
    s.box(.4, 1.1, .32, 2.1, 1.0, .16, 'wood', .02); s.box(.4, .75, .16, 2.1, .9, .16, 'wood', .02); s.box(.4, .45, 0, 2.1, .9, .16, 'wood', .02); s.door(.4, 1.6, .48, 'coral' if not o.get('later') else 'coral', w=1.0, h=2.05); s.cone(.4, 1.42, 2.15, .1, .1, .03, 'mustard', (pi / 2, 0, 0)); s.awning(.4, 1.6, 2.85, 1.9, 'teal', d=.8)
    if o.get('lit'): point(s, 1.25, 1.1, 2.35, 45); s.ball(1.25, 1.35, 2.35, .1, s.mat('#ffe9b0', .3, 8))
    if o.get('veg', 1): carrots(s, -4.6, -1.5, -.9, .5)
    mailbox(s, 2.75, -.5, o.get('open', 0))
    for sd in (-1, 1):
        for i in range(12): x = sd * (4.2 + i * .42); s.box(x, .9, .02, .3, .05, .95, 'cream', .02); s.cone(x, .9, 1.03, .15, .0, .16, 'cream')
        s.box(sd * 6.6, .95, .3, 5, .04, .08, 'cream', 0); s.box(sd * 6.6, .95, .72, 5, .04, .08, 'cream', 0)
    leaf = ('#e08a3c', '#d9614c', '#efb34a') if o.get('autumn') else ('sage', '#86a873', '#b7cc9b'); s.tree(5.6, 2.4, 4.6 + o.get('later', 0), leaf); s.tree(-6.2, 3.4, 4.2, leaf); s.bush(4.6, .3, 1.1, leaf[:2]); s.bush(-3.4, 1.3, 1.0, leaf[:2]); s.tree(9, 9, 5, leaf); s.tree(-10, 10, 5.5, leaf)
    for i in range(24): x = s.R.choice((-1, 1)) * s.R.uniform(1.6, 6); s.ball(x, s.R.uniform(-3.6, -1.2), .06, .055, C6[i % 5] if not o.get('autumn') else leaf[i % 3])
    if o.get('later'): s.box(-3.1, -.2, 0, 1.7, 1.5, .5, 'cream', .04); s.box(-3.1, -.2, .5, 1.4, 1.2, .16, '#cfc6b8', .03); s.box(-3.1, -.96, .12, 1.0, .04, .26, s.mat('mustard', .3, metal=1), .02); text(s, 'FINN', -3.1, -1.0, .25, .2, 'plum')
def hospital(K, o):
    s = K; s.ceiling = True; room(s, 7, 3, 3, '#a9d3cb', '#d9cfae', False, '#9ec9c1', win=(1.9, 1.05, 1.7, 1.4)); s.box(0, 2.97, .95, 7, .06, .08, 'cream', 0)
    s.box(-1.5, 1.8, .3, 1.5, 2.2, .16, 'cream', .04); s.box(-1.5, 1.8, .46, 1.4, 2.1, .2, 'cream', .09, soft=True); s.box(-1.5, 1.35, .56, 1.5, 1.3, .22, '#e9a7ae', .1, soft=True); s.box(-1.5, 2.65, .62, 1.0, .4, .3, 'cream', .12, (.35, 0, 0), True); s.box(-1.5, 2.92, .2, 1.5, .08, 1.1, 'slate', .04); [s.cone(-1.5 + a, .85, .15, .05, .05, .3, 'ink') for a in (-.65, .65)]
    s.box(-2.9, 2.6, 0, .5, .5, .8, 'cream', .03); [s.ball(-2.9 + .1 * math.cos(i * 2.1), 2.6 + .1 * math.sin(i * 2.1), 1.1 + .05 * (i % 2), .1, C6[i]) for i in range(5)]; s.cone(-2.9, 2.6, .92, .08, .1, .24, 'teal'); frame(s, -.2, 3, 1.75, .8, .6, 'mustard'); s.ball(-.2, 2.92, 2.05, (.13, .01, .13), 'coral')
    x, y = .35, 1.5; s.box(x, y, .72, 1.0, .62, .06, 'wood', .03); [s.box(x + a, y, .72, .05, .62, .3, s.mat('#e9f6f4', .2, coat=1), .02) for a in (-.5, .5)]; s.box(x, y + .3, .72, 1.0, .05, .34, 'cream', .02); s.box(x, y - .3, .72, 1.0, .05, .14, 'cream', .02); [s.box(x + a, y + b, .1, .05, .05, .64, 'teal', .01) for a in (-.42, .42) for b in (-.22, .22)]; s.box(x, y, .78, .86, .5, .08, '#8fb4ee', .04, soft=True)
def nanakit(K, o):   # Nana's kitchen: table in the middle, oven right, window left of it
    s = K; s.ceiling = True; room(s, 6.8, 3.2, 2.9, '#f4cf7d', '#c98f58', True, '#efc468', win=(-.9, 1.1, 1.7, 1.35)); s.box(-1.3, 2.85, 0, 3.9, .66, .88, 'sage', .02); s.box(-1.3, 2.82, .88, 4.0, .76, .06, 'cream', .015)
    for i in range(5): s.box(-2.9 + i * .78, 2.5, .12, .68, .03, .66, '#cfe0b8', .02); s.ball(-2.64 + i * .78, 2.46, .66, .03, s.mat('mustard', .3, metal=1))
    s.box(1.35, 2.82, 0, 1.05, .74, .94, 'cream', .04); s.box(1.35, 2.44, .2, .8, .04, .5, s.mat('#ff9a4a', .3, 2.4) if o.get('oven') else '#4b2b3c', .03); s.box(1.35, 2.4, .74, .84, .06, .05, 'slate', .02); [s.cone(1.0 + i * .23, 2.43, .84, .045, .045, .05, 'coral', (pi / 2, 0, 0)) for i in range(4)]; s.cone(1.15, 2.8, 1.0, .2, .2, .1, 'coral'); s.cone(1.6, 2.8, 1.06, .15, .17, .24, 'teal'); s.box(1.35, 2.95, 1.75, 1.2, .5, .5, 'teal', .04)
    s.box(2.75, 2.75, 0, .95, .85, 1.95, 'teal', .12, soft=True); s.box(2.75, 2.31, 1.16, .96, .02, .02, 'ink', 0); s.box(2.4, 2.28, 1.26, .05, .06, .4, 'cream', .02); [s.box(2.75 + a, 2.3, b, .2, .015, .24, c, .003) for a, b, c in ((.1, 1.45, 'cream'), (.28, 1.4, 'rose'), (.05, .8, 'mustard'))]
    s.box(-2.9, 2.95, 1.7, .9, .3, .05, 'wood', .01); [s.cone(-3.2 + i * .2, 2.95, 1.83, .07, .07, .2, c) for i, c in enumerate(C6[:4])]; frame(s, .55, 3.2, 1.55, .5, .62, 'coral', 'cream'); s.ball(.55, 3.12, 1.87, (.11, .01, .13), 'plum')
    if o.get('table', 1):
        tx, ty = 0, .55; s.cone(tx, ty, .75, 1.05, 1.05, .07, 'wood'); s.cone(tx, ty, .795, .8, .8, .012, 'cream'); s.cone(tx, ty, .37, .09, .09, .74, 'walnut'); s.cone(tx, ty, .04, .45, .35, .07, 'walnut')
        if o.get('cups'): [(s.cone(tx + a, ty + b, .86, .075, .09, .13, c), s.cone(tx + a, ty + b, .93, .075, .075, .01, '#7a4a33')) for a, b, c in ((-.62, .1, 'coral'), (-.22, -.35, 'teal'), (.28, -.35, 'mustard'), (.66, .1, 'plum'))]
        if o.get('cake'): cake(s, tx, ty, .8, 5)
    if o.get('party'): [s.poly([(-3 + i * .5, 2.62 - .22 * math.sin(i / 12 * pi)), (-2.6 + i * .5, 2.62 - .22 * math.sin((i + .8) / 12 * pi)), (-2.8 + i * .5, 2.3 - .22 * math.sin((i + .4) / 12 * pi))], C6[i % 5], .01, at=2.3) for i in range(12)]; [s.ball(a, 2.4, b, (.17, .17, .22), c) for a, b, c in ((-3, 2.0, 'coral'), (-2.65, 2.2, 'mustard'), (3.0, 2.3, 'rose'), (2.7, 2.1, 'mint'))]
def cake(s, x, y, z, n=5, k=.7): s.cone(x, y, z + .015, .44 * k, .44 * k, .03, 'cream'); s.cone(x, y, z + .03 + .11 * k, .34 * k, .34 * k, .22 * k, 'rose'); s.cone(x, y, z + .03 + .235 * k, .35 * k, .35 * k, .05 * k, 'cream'); s.cone(x, y, z + .03 + .33 * k, .22 * k, .22 * k, .18 * k, 'coral'); s.cone(x, y, z + .03 + .43 * k, .23 * k, .23 * k, .04 * k, 'cream'); [(s.cone(x + .13 * k * math.cos(i * 6.283 / n), y + .13 * k * math.sin(i * 6.283 / n), z + .03 + .52 * k, .011, .011, .16 * k, 'teal'), s.ball(x + .13 * k * math.cos(i * 6.283 / n), y + .13 * k * math.sin(i * 6.283 / n), z + .05 + .62 * k, (.015, .015, .026), s.mat('#ffd060', .3, 6))) for i in range(n)]
def hall(K, o):   # staircase that comes towards us, with safety gates
    s = K; s.ceiling = False; room(s, 5, 4.6, 5, '#e9a58c', '#b9763f', win=None); s.box(0, 1.2, .001, 1.7, 2.6, .01, 'teal', 0)
    for i in range(12): s.box(.2, 1.5 + i * .27, 0, 1.9, .27, (i + 1) * .19, 'wood', .015); s.box(.2, 1.5 + i * .27, (i + 1) * .19, 1.1, .275, .012, 'coral', 0)
    for a in (-.84, 1.24): [s.box(a, 1.5 + i * .27, (i + 1) * .19, .05, .05, .8, 'cream', .01) for i in range(12)]; s.tube([(a, 1.4, 1.05), (a, 4.5, 3.2)], .045, 'walnut')
    for g in range(o.get('gates', 0)):
        y, z = 1.3 + g * .54, g * .38; [s.box(-.7 + i * .15, y, z + .06, .035, .035, .72, C6[(g * 2 + 1) % 6] if g else 'cream', .008) for i in range(13)]; [s.box(.2, y, z + q, 1.9, .05, .06, C6[(g * 2 + 1) % 6] if g else 'cream', .01) for q in (.04, .74)]; s.box(.2, y - .05, z + .4, .2, .06, .16, 'coral', .02)
    [frame(s, x, 4.6, z, .7, .55, c) for x, z, c in ((-1.8, 1.6, 'mustard'), (-1.75, 2.5, 'plum'), (1.9, 1.9, 'teal'))]; s.box(-1.9, 4.2, 0, .8, .4, .85, 'walnut', .02); pot(s, -1.9, 4.2, .85)
def bookcase(s, x, y, w=1.9, h=2.35):
    s.box(x, y, 0, w, .4, h, 'walnut', .02); [s.box(x, y - .17, .12 + i * .56, w - .14, .1, .48, '#4b2b2c', 0) for i in range(4)]
    for i in range(4):
        a = -w / 2 + .12
        while a < w / 2 - .16: q = s.R.uniform(.06, .12); s.box(x + a + q / 2, y - .2, .12 + i * .56, q * .92, .2, s.R.uniform(.28, .44), s.R.choice(C6 + ['cream', 'olive', 'brick']), .006); a += q
def living(K, o):   # armchair left, bookcase right (o.open: it slides away, stairs go down behind it)
    s = K; s.ceiling = True; room(s, 7, 3.2, 3, '#7fb3a6' if not o.get('later') else '#e6b98a', '#b9763f', True, '#75a89b' if not o.get('later') else '#dfae7d', win=(-1.6, 1.0, 1.7, 1.5)); s.cone(-.3, .9, .008, 1.7, 1.7, .016, 'coral'); s.cone(-.3, .9, .014, 1.4, 1.4, .02, 'cream'); s.cone(-.3, .9, .02, 1.1, 1.1, .024, 'mustard')
    if o.get('open'):
        s.box(1.2, 3.1, 0, 1.3, .3, 2.25, '#1d1230', .01); [s.box(1.2, 2.98 + .02 * i, .3 - i * .11, 1.2, .04, .05, s.mat('#e8a050', .6, .35), 0) for i in range(3)]; s.box(1.2, 2.92, 2.25, 1.5, .1, .1, 'walnut', .01); [s.box(1.2 + a, 2.92, 0, .1, .1, 2.25, 'walnut', .01) for a in (-.7, .7)]; point(s, 1.2, 2.7, .25, 26); bookcase(s, 2.75, 2.75, 1.5)
    elif not o.get('later'): bookcase(s, 1.35, 2.95)
    else: bookcase(s, 2.3, 2.95, 1.6); [frame(s, x, 3.2, z, w, h, c, i) for x, z, w, h, c, i in ((.1, 1.7, .6, .7, 'mustard', 'rose'), (.85, 1.55, .5, .6, 'teal', 'cream'), (.15, 1.1, .5, .42, 'coral', 'mint'))]
    ax, ay = (-1.7, 1.75) if not o.get('later') else (-.2, 1.6); q = 'coral' if not o.get('later') else 'teal'; s.box(ax, ay, .22, 1.25, 1.0, .3, q, .1, soft=True); s.box(ax, ay + .42, .3, 1.25, .3, 1.05, q, .14, (.12, 0, 0), True); [s.box(ax + a, ay - .02, .24, .26, 1.0, .58, q, .12, soft=True) for a in (-.6, .6)]; s.box(ax, ay - .06, .5, .86, .8, .16, 'rose' if q == 'coral' else 'mint', .08, soft=True); [s.cone(ax + a, ay + b, .11, .05, .035, .22, 'walnut') for a in (-.5, .5) for b in (-.36, .36)]
    if not o.get('later'): s.cone(ax + .2, ay - .53, .3, .075, .075, .05, s.mat('#e01818', .3, .12), (pi / 2, 0, 0)); s.cone(ax + .2, ay - .5, .3, .1, .1, .04, 'cream', (pi / 2, 0, 0))
    s.cone(-2.95, 2.5, .85, .03, .03, 1.7, 'plum'); s.cone(-2.95, 2.5, 1.75, .3, .17, .36, s.mat('#ffe3a6', .6, .6)); s.box(0 if not o.get('later') else -1.75, 2.9, 0, .5, .4, .6, 'wood', .02); pot(s, 0 if not o.get('later') else -1.75, 2.85, .6, .9)
def drawers(K, o):   # the secret basement: names on drawers, Pip's is the big one
    s = K; s.ceiling = True; room(s, 9, 3.4, 3.8, '#6d4a5e', '#8a6248', False, win=None); [s.box(i * .9, j * .9 - 1, 0, .88, .88, .004, '#7c573f' if (i + j) % 2 else '#96694c', 0) for i in range(-5, 6) for j in range(0, 5)]
    W = ['wood', '#c98a4a', '#d39a5a', '#bb7c42']; op = o.get('open', 0)
    for i in range(16):
        for j in range(11):
            x, z = -4.1 + i * .547, .08 + j * .335
            if abs(x) < 1.0 and z < 1.5: continue
            s.box(x, 3.3, z, .52, .2, .31, W[(i * 3 + j * 5) % 4], .02); s.box(x, 3.18, z + .15, .26, .02, .1, 'cream', .004); s.ball(x, 3.16, z + .08, .028, s.mat('mustard', .25, metal=1))
    for sd in (-1, 1): [(s.box(sd * 4.42, 3.0 - i * .55, .08 + j * .335, .2, .52, .31, W[(i + j * 3) % 4], .02), s.box(sd * 4.3, 3.0 - i * .55, .23 + j * .335, .02, .26, .1, 'cream', .004)) for i in range(8) for j in range(11)]
    yf = 3.16 - (1.1 if op else 0); s.box(0, yf, .08, 2.0, .14, 1.42, 'coral', .04); s.box(0, yf - .08, .18, 1.8, .03, 1.2, '#f08a6c', .02); s.box(0, yf - .11, .82, .9, .03, .36, 'cream', .02); text(s, 'PIP', 0, yf - .15, 1.0, .3, 'plum'); s.box(0, yf - .14, .5, .7, .08, .1, s.mat('mustard', .25, metal=1), .03)
    for x, z, t in ((-2.19, 1.53, 'MUM'), (1.64, 1.53, 'TEACHER'), (-1.64, 1.195, 'MR. PICKETT')): s.box(x, 3.17, z + .09, .46, .03, .17, 'cream', .01); text(s, t, x, 3.14, z + .175, .1 if len(t) < 5 else .07, 'plum')
    if op:
        [s.box(a, 2.75, .08, .08, .9, 1.2, 'wood', .02) for a in (-.95, .95)]; s.box(0, 2.75, .9, 1.8, .85, .1, '#4b2b3c', 0)
        if op == 1:
            for i in range(80): c = C6[i % 6]; x, y = s.R.uniform(-.8, .8), s.R.uniform(2.3, 3.0); z = 1.15 + .5 * (1 - abs(x)) * s.R.random() + .12; s.box(x, y, z, .12, .12, .3, c, .05, (s.R.uniform(-1.3, 1.3), s.R.uniform(-1.3, 1.3), s.R.uniform(0, 3)), True); s.ball(x + .06, y - .04, z, .08, c)
        else:
            for i in range(26): s.box(s.R.uniform(-.85, .85), s.R.uniform(2.3, 3.0), 1.2 + .3 * s.R.random(), .12, .12, .3, C6[i % 6], .05, (s.R.uniform(-1.3, 1.3), s.R.uniform(-1.3, 1.3), 0), True)
            for i in range(130):
                g = i < 60; x, y, z = (s.R.uniform(-.8, .8), s.R.uniform(2.25, 3.0), 1.3 + .4 * s.R.random()) if g else (s.R.gauss(0, 1.0), s.R.uniform(.7, 1.95), .02 + .003 * i % .25); s.box(x, y, z, .34, .22, .008, 'cream' if i % 3 else '#f6dfb8', 0, (s.R.uniform(-.7, .7) if g else s.R.uniform(-.08, .08), s.R.uniform(-.5, .5) if g else 0, s.R.uniform(0, 6)))
    for x in (-2.4, 2.4) if not o.get('dark') else (): s.cone(x, 1.6, 3.4, .01, .01, .8, 'ink'); s.cone(x, 1.6, 2.98, .3, .06, .22, 'teal'); s.ball(x, 1.6, 2.86, .09, s.mat('#ffe9b0', .3, 9)); point(s, x, 1.6, 2.7, 130)
def attic(K, o):
    s = K; s.box(0, 1, -.1, 8, 7, .1, '#b9763f', 0); [s.box(-4 + i * .3, 1, 0, .012, 7, .002, 'walnut', 0) for i in range(27)]; s.box(0, 3.4, 0, 8, .15, 4.4, '#d9a878', 0); [s.box(sd * 2.55, 1, 1.75, .12, 7, 4.6, '#c98f5e', 0, (0, -sd * .72, 0)) for sd in (-1, 1)]
    for y in (.2, 1.8, 3.25): [s.box(sd * 2.42, y, 1.75, .14, .16, 4.5, 'walnut', .01, (0, -sd * .72, 0)) for sd in (-1, 1)]; s.box(0, y, 2.75, 1.9, .16, .14, 'walnut', .01)
    s.cone(0, 3.3, 1.95, .5, .5, .06, s.mat('#ffeec4', .3, 3.2), (pi / 2, 0, 0)); s.tube([(.52 * math.cos(a * pi / 12), 3.27, 1.95 + .52 * math.sin(a * pi / 12)) for a in range(25)], .05, 'cream'); s.box(0, 3.25, 1.45, .04, .04, 1.0, 'cream', 0); s.box(0, 3.25, 1.93, 1.0, .04, .04, 'cream', 0)
    for x, y, z, a, h, c in ((-2.3, 2.7, 0, .8, .55, '#c98a4a'), (-2.2, 2.75, .55, .6, .42, '#d9a05e'), (-1.4, 2.8, 0, .7, .5, 'wood'), (2.2, 2.6, 0, .9, .6, '#c98a4a'), (1.3, 2.9, 0, .6, .8, 'teal'), (2.3, 2.6, .6, .5, .4, 'coral')): s.box(x, y, z, a, .6, h, c, .03); s.box(x, y - .31, z + h * .6, a * .3, .01, h * .2, 'cream', 0)
    [s.tube([(-2.6 + .33 * math.cos(a * pi / 8), 1.35, .36 + .33 * math.sin(a * pi / 8)) for a in range(17)], .02, 'ink')]
def attic_trunk(s): pass
def tabletop(K, o):   # seen from above: papers and photos are drawn on it
    s = K; s.box(0, 0, -.1, 5, 4, .1, o.get('c', 'wood'), 0); [s.box(0, -2 + i * .42, 0, 5, .008, .002, 'walnut', 0) for i in range(10)]
    if o.get('stuff', 1): s.cone(1.15, .55, .07, .1, .13, .14, 'coral'); s.cone(1.15, .55, .13, .11, .11, .01, '#7a4a33'); s.cone(-1.15, -.45, .01, .2, .2, .02, 'cream'); [s.cone(-1.15 + a, -.45 + b, .035, .07, .07, .025, '#c98a4a') for a, b in ((-.06, .04), (.07, -.02), (-.01, -.09))]; [s.cone(-1.0 + i * .06, .6 - i * .03, .02, .012, .012, .34, c, (0, pi / 2, .5 + i * .3)) for i, c in enumerate(C6[:3])]
def pickett(K, o):   # Mr. Pickett's front garden, full of tulips
    s = K; ground(s); s.box(0, 1.2, -.29, 40, 2.6, .3, '#a9c27c', 0); s.box(0, 2.8, 0, 9, .6, 4.6, '#a3b98a', .02); s.box(0, 2.46, 0, 9, .08, .4, 'cream', .01); s.box(0, 2.6, 4.6, 9.4, 1.2, .16, 'cream', .03); s.door(0, 2.5, .02, 'plum'); [s.window(x, 2.5, 1.1, 1.3, 1.4, box='brick') for x in (-2.6, 2.6)]; s.facade(-7.6, 2.5, 6, 2, '#d9877a', 2); s.facade(7.6, 2.5, 6, 2, '#edc27a', 3)
    for i in range(24):
        for j in range(5):
            x = -4.4 + i * .38 + .1 * (j % 2); y = .25 + j * .36
            if abs(x) < .6 and j > 0: continue
            if o.get('crash') and (x - .9) ** 2 / .8 + (y - .9) ** 2 / .5 < 1: s.box(x, y, .02, .3, .03, .03, 'sage', .01, (0, 0, i)); s.ball(x + .16, y, .06, (.09, .05, .05), C6[(i // 3) % 4]); continue
            s.cone(x, y, .2, .014, .01, .4, 'sage'); c = ['coral', 'mustard', 'rose', 'plum'][(i // 3) % 4]; s.ball(x, y, .46, (.075, .075, .11), c); s.cone(x, y, .55, .07, .05, .08, c); s.ball(x + .06, y, .14, (.02, .03, .13), '#86a873', (0, .4, 0))
    [s.box(-4.6 + i * .3, -.05, 0, .2, .04, .42, 'cream', .02) for i in range(31) if abs(-4.6 + i * .3) > .7]; s.box(-2.7, -.03, .22, 3.9, .03, .05, 'cream', 0); s.box(2.7, -.03, .22, 3.9, .03, .05, 'cream', 0)
def office(K, o):   # George's office inside the mailbox: mountains of paper, a hatch to the outside
    s = K; s.ceiling = True; room(s, 8, 3.6, 3.6, '#5b6a86', '#6b5a6e', False, '#54627c', win=None); s.box(0, 3.55, 1.1, 1.9, .1, 1.9, 'cream', .04); s.box(0, 3.5, 1.2, 1.7, .06, 1.7, s.mat('#bfe6ea', .3, 1.6 if o.get('hatch') else .0), 0)
    if not o.get('hatch'): s.box(0, 3.46, 1.2, 1.7, .06, 1.7, 'teal', .03); s.box(0, 3.42, 2.0, .9, .03, .1, 'ink', .01)
    b = o.get('boss'); dx = 0 if b else 1.5; s.box(dx, 1.2, .72, 2.6 if b else 1.9, .9, .08, 'walnut' if b else 'wood', .03); s.box(dx, .82, .06, 2.5 if b else 1.8, .06, .66, 'brick' if b else 'walnut', .02); [s.box(dx + a, 1.2, 0, .1, .8, .72, 'walnut', .01) for a in (-.85, .85)]
    if b: s.box(0, .76, .26, 1.1, .05, .3, s.mat('mustard', .25, metal=1), .02); text(s, 'BOSS', 0, .72, .41, .24, 'plum'); s.box(0, 2.15, .5, 1.2, .25, 1.6, 'coral', .16, soft=True); s.cone(1.0, 1.1, .8, .22, .22, .02, 'cream'); [s.cone(1.0 + .09 * math.cos(i * 1.3), 1.1 + .09 * math.sin(i * 1.3), .83 + .025 * (i % 3), .075, .075, .03, '#c98a4a') for i in range(9)]
    for x, y, n in ((-3.3, 2.9, 60), (-2.6, 3.1, 44), (-3.2, 2.0, 30), (3.4, 3.0, 66), (2.8, 3.1, 40), (3.3, 2.1, 26), (-2.3, 2.3, 14), (2.35, 1.25, 9), (.85, 1.35, 14)) if not b else ((-3.3, 2.9, 20), (3.3, 2.9, 16)): [s.box(x + s.R.uniform(-.03, .03), y, (.8 if n in (9,) or (x, n) == (.85, 14) else 0) + i * .042, .5, .36, .036, 'cream' if i % 4 else ['rose', 'mint', 'mustard'][i % 3], .004, (0, 0, s.R.uniform(-.12, .12))) for i in range(n)]
    s.cone(0, 1.5, 3.3, .3, .1, .2, 'mustard'); s.ball(0, 1.5, 3.18, .1, s.mat('#ffe9b0', .3, 9)); point(s, 0, 1.4, 3.0, 170); [frame(s, x, 3.6, 1.7, .7, .9, c, i) for x, c, i in ((-1.7, 'mustard', 'cream'), (1.7, 'coral', 'cream'))] if b else None
def pipbed(K, o):   # Pip's own room
    s = K; s.ceiling = True; room(s, 6.6, 3.2, 2.9, '#8fb6d9', '#c98f58', True, '#86add1', win=(-1.7, 1.0, 1.5, 1.4)); s.box(1.6, 1.8, .14, 1.7, 2.5, .3, 'wood', .04); s.box(1.6, 3.05, 0, 1.9, .14, 1.3, 'wood', .06); s.box(1.6, 1.75, .4, 1.6, 2.35, .24, 'cream', .1, soft=True); s.box(1.6, 1.3, .5, 1.74, 1.55, .24, 'mustard', .11, soft=True); s.box(1.6, 2.68, .6, .95, .42, .24, 'cream', .11, (.25, 0, 0), True)
    s.cone(-.8, .8, .008, 1.25, 1.25, .016, 'coral'); s.cone(-.8, .8, .014, 1.0, 1.0, .02, 'cream'); s.cone(-.8, .8, .02, .4, .4, .024, 'teal'); frame(s, .1, 3.2, 1.45, .75, .95, 'plum', 'mustard'); s.ball(.1, 3.12, 1.95, (.2, .01, .2), 'coral'); frame(s, 1.6, 3.2, 1.7, 1.0, .65, 'coral', 'mint'); s.box(1.6, 3.1, 1.95, .6, .015, .08, 'cream', 0)
    s.box(-3.0, 2.7, 0, .5, .8, 1.5, 'wood', .02); [s.box(-3.0, 2.28, .2 + i * .42, .44, .04, .34, C6[i], .02) for i in range(3)]; s.ball(-3.0, 2.6, 1.68, .18, 'coral'); s.box(-1.7, 2.75, .7, 1.3, .6, .06, 'wood', .02); [s.box(-1.7 + a, 2.75, 0, .06, .5, .7, 'walnut', .01) for a in (-.58, .58)]
def future(K, o):   # the year 3000
    s = K; g = s.mat('#bff0ee', .15, coat=1); s.box(0, 20, -.3, 160, 90, .3, '#d9c7ea', 0); s.box(0, -1, -.02, 160, 5, .03, '#efe4fa', 0)
    for i in range(26): x = -36 + i * 2.9; y = 9 + (i * 7) % 5 * 5; h = 9 + (i * 5) % 7 * 2.6; c = ['#f7b6c8', '#9fd8e6', '#ffd58a', '#c9b1f0', '#ffffff'][i % 5]; s.cone(x, y, h / 2, 1.5, .9, h, s.mat(c, .35, coat=1)); s.ball(x, y, h, (1.5, 1.5, .7), g); s.cone(x, y, h + 1.4, .06, .02, 2, 'cream'); [s.cone(x, y, q, 1.55, 1.55, .14, s.mat('#fff3b0', .3, 1.6)) for q in range(2, int(h), 2)]
    for r, z in ((13, 6), (17, 9)): s.tube([(r * math.cos(a * pi / 16), 16 + r * .5 * math.sin(a * pi / 16), z + math.sin(a)) for a in range(33)], .3, s.mat('#ffffff', .3, coat=1))
    if o.get('school'): s.box(0, 4, 0, 7, 3, 3.2, '#ffffff', .4, soft=True); s.box(0, 2.46, 1.0, 5.6, .06, 1.2, g, .1); text(s, 'SCHOOL', 0, 2.4, 2.75, .5, 'plum')
def planet(K, o):
    s = K; s.box(0, 25, -.3, 160, 100, .3, '#d9785a', 0); g = s.mat('#c9f2f6', .1, .25, coat=1); [s.ball(s.R.uniform(-30, 30), s.R.uniform(6, 40), -.1, (s.R.uniform(.4, 1.6),) * 2 + (.35,), '#c4654a') for i in range(40)]
    for x, y, r in ((-7, 14, 4), (3, 18, 5.5), (12, 13, 3.4), (-16, 22, 5)): s.ball(x, y, 0, r, g); s.cone(x, y, .15, r * 1.04, r * 1.04, .4, 'cream'); [s.box(x + a * r * .4, y - r * .9 + abs(a) * .5, 0, .7, .5, 1.2 + (a + 1) * .5, C6[(a + 1) % 6], .05) for a in (-1, 0, 1)]
    s.ball(-22, 70, 26, 8, '#ffd58a'); s.tube([(-22 + 14 * math.cos(a * pi / 16), 70 + 4 * math.sin(a * pi / 16), 26 + 4 * math.cos(a * pi / 16)) for a in range(33)], .7, s.mat('#fff0c8', .5, .6)); [s.ball(s.R.uniform(-60, 60), 80, s.R.uniform(10, 50), s.R.uniform(.08, .2), s.mat('#ffffff', .3, 6)) for i in range(90)]
def funfair(K, o):
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#e3cfa8', 0); [s.box(0, i * 1.6 - 6, -.001, 60, .03, .004, '#cdb18d', 0) for i in range(12)]; cx, cy, cz, r = -6.5, 13, 6.4, 5.4; [s.tube([(cx + q * math.cos(a * pi / 16), cy + d, cz + q * math.sin(a * pi / 16)) for a in range(33)], .1, 'coral') for q in (r, r * .82) for d in (-.4, .4)]
    for i in range(12): a = i * pi / 6; s.tube([(cx, cy, cz), (cx + r * math.cos(a), cy, cz + r * math.sin(a))], .06, 'cream'); s.box(cx + r * math.cos(a), cy, cz + r * math.sin(a) - .95, 1.0, .9, .8, C6[i % 6], .15, soft=True); s.cone(cx + r * math.cos(a), cy, cz + r * math.sin(a) - .02, .62, .1, .3, 'cream')
    [s.tube([(cx + a, cy + d, 0), (cx, cy + d, cz)], .16, 'teal') for a in (-2.6, 2.6) for d in (-.7, .7)]
    P = [(1, 16, 1), (3, 16, 2), (5.5, 16, 8), (8, 16.5, 8.5), (10, 17, 2), (12, 17, 1.4), (14, 17, 6), (17, 17, 6.5), (20, 17, 1)]; [s.tube([(x, y + d, z) for x, y, z in P], .1, 'coral') for d in (-.5, .5)]; [(s.cone(x, y, z / 2, .09, .09, z, 'cream')) for x, y, z in ((4.4, 16, 5), (5.8, 16, 7.4), (7.4, 16.3, 8.2), (9, 16.7, 5), (13.2, 17, 3.6), (15, 17, 6), (17, 17, 6))]
    for x, y, r2, c in ((2.4, 9, 2.2, 'coral'), (-13, 9, 2.4, 'teal'), (12.5, 8.5, 2.1, 'mustard')):
        for i in range(12): a = i * pi / 6; s.poly([(0, 0), (0, 0), (0, 0)], c) if 0 else None
        s.cone(x, y, 1.1, r2, r2, 2.2, 'cream'); s.cone(x, y, 3.0, r2 * 1.15, .05, 1.8, c); [s.box(x + r2 * 1.0 * math.cos(i * pi / 5), y + r2 * math.sin(i * pi / 5), 0, .5, .5, 2.2, c, .02, (0, 0, i * pi / 5)) for i in range(10)]; s.cone(x, y, 4.2, .02, .02, .8, 'plum'); s.box(x + .3, y, 4.35, .6, .03, .3, 'mustard', 0)
    for x, c, t in ((-3.4, 'teal', 'ICE CREAM'), (4.6, 'plum', 'BALLOONS')):
        s.box(x, 3.6, 0, 2.6, 1.4, 1.0, c, .03); s.box(x, 3.5, 1.0, 2.8, 1.7, .07, 'cream', .02); [s.box(x + a, 3.0, 1.0, .08, .08, 1.5, 'cream', .01) for a in (-1.25, 1.25)]; s.box(x, 4.2, 1.0, 2.6, .1, 1.6, '#f7dcb4', .01); s.awning(x, 3.4, 2.5, 2.9, 'coral' if x < 0 else 'mustard', d=1.3); s.box(x, 2.88, .28, 2.0, .04, .44, 'cream', .02); text(s, t, x, 2.84, .5, .26, 'plum')
    [s.ball(-4.2 + i * .33, 3.2, 1.16, .13, ['rose', 'cream', 'mint', '#8a5a3c', 'mustard'][i % 5]) for i in range(5)]; [(s.ball(4.0 + .3 * i, 3.4, 3.2 + .3 * (i % 3), (.2, .2, .25), C6[i % 6]), s.cone(4.0 + .3 * i, 3.4, 2.4, .006, .006, 1.4, 'ink')) for i in range(6)]
    for i in range(30): x = -8 + i * .56; z = 4.1 - .7 * math.sin((i % 10) / 9 * pi); s.ball(x, 2.2, z, .07, s.mat('#ffe9b0', .3, 7))
    [s.cone(x, 2.2, 2.05, .05, .05, 4.1, 'plum') for x in (-8, -2.4, 3.2, 8.8)]
def coaster(K, o):   # the front car, high in the air
    s = K; [s.tube([(a, -1.5, -.1), (a, 2, 0), (a, 6, 1.4), (a, 11, 5), (a, 16, 6)], .07, 'coral') for a in (-.75, .75)]; [s.box(0, -1.4 + i * .8, -.18 + max(0, (i * .8 - 4)) ** 1.5 * .09, 1.7, .12, .08, 'cream', .01) for i in range(12)]; p = s.mat('teal', .28, coat=1); s.box(0, .1, .02, 1.9, .5, .62, p, .2, soft=True); s.box(0, .9, .02, 1.9, 1.6, .3, p, .1, soft=True); [s.box(a, .8, .1, .16, 1.6, .7, p, .08, soft=True) for a in (-.9, .9)]; s.box(0, 1.5, .1, 1.8, .2, 1.1, 'plum', .1, soft=True); s.box(0, -.17, .3, 1.5, .04, .12, 'mustard', .02); s.ball(0, -.2, .36, .1, 'cream'); s.tube([(-.8, .32, .72), (-.4, .22, .9), (.4, .22, .9), (.8, .32, .72)], .05, 'mustard')
    [s.ball(x, y, z, (3.4, 2, 1.2), s.mat('#fff6ea', 1, .35)) for x, y, z in ((-9, 26, 1), (8, 30, 4), (15, 24, -1), (-16, 34, 7), (0, 40, -2))]; s.box(0, 40, -16, 200, 100, .3, '#b4c787', 0); [s.tree(s.R.uniform(-40, 40), s.R.uniform(14, 60), 5, z=-16) for i in range(30)]
def bowling(K, o):
    s = K; s.ceiling = True; room(s, 9, 9, 3.6, '#7a4a72', '#c9905a', False, win=None); s.box(0, 8.9, 2.0, 9, .12, 1.6, 'coral', .02); text(s, 'BOWL', 0, 8.8, 2.8, .9, s.mat('#ffe08a', .3, 3)); s.box(0, 8.8, 0, 9, .1, 2.0, '#2a1b38', 0)
    for x in (-3, 0, 3):
        s.box(x, 5, .0, 1.7, 7.4, .03, s.mat('#edc083', .18, coat=1), 0); [s.box(x + a, 5, .0, .22, 7.4, .05, 'plum', .02) for a in (-1.0, 1.0)]; [s.poly([(x + q * .25 - .06, 2.7), (x + q * .25 + .06, 2.7), (x + q * .25, 2.95)], 'coral', plane='xy', at=.034) for q in (-2, -1, 0, 1, 2)]
        if x or not o.get('strike'):
            for r in range(4): [(s.cone(x + (k - r / 2) * .3, 7.6 + r * .26, .2, .09, .05, .36, 'cream'), s.ball(x + (k - r / 2) * .3, 7.6 + r * .26, .44, .07, 'cream'), s.cone(x + (k - r / 2) * .3, 7.6 + r * .26, .34, .058, .058, .03, 'coral')) for k in range(r + 1)]
    s.box(-2.6, 1.0, 0, 1.6, .5, .6, 'teal', .05); [s.ball(-3.2 + i * .3, .95, .72, .14, s.mat(C6[i % 6], .2, coat=1)) for i in range(5)]; [point(s, x, 4, 3.3, 170, '#ffd9a0', .4) for x in (-2.5, 2.5)]; point(s, 0, .3, 3.2, 120, '#ffd9a0', .4)
def karts(K, o):
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#a9c27c', 0); s.box(0, .2, -.01, 80, 5.2, .02, s.mat('slate', .9), 0); [s.box(i * 1.1, y, 0, .55, .3, .03, 'coral' if i % 2 else 'cream', .01) for i in range(-30, 31) for y in (-2.3, 2.75)]; [s.box(i * 2.2, .2, .002, 1.1, .1, .006, 'cream', 0) for i in range(-15, 16)]
    [s.cone(-14 + i * .62, 3.5, .16 + j * .24, .29, .29, .22, ['#3a2a35', 'cream', 'coral'][(i + j) % 3]) for i in range(46) for j in range(2)]; [s.box(3.2 + a, 3.0 if 1 else 0, 0, .14, .14, 3.4, 'plum', .02) for a in (-2.2, 2.2)]; s.box(3.2, 3.0, 2.7, 4.6, .12, .75, 'mustard', .03); text(s, 'FINISH', 3.2, 2.9, 3.08, .5, 'plum'); [s.box(-7 + i * .25, 5.4, .6 + j * .25, .24, .04, .24, 'ink' if (i + j) % 2 else 'cream', 0) for i in range(14) for j in range(4)]; [s.tree(x, 8 + x % 3, 4.4) for x in (-12, -8, -2, 5, 9, 14)]; [s.facade(x, 14, 6, 1, c, i) for i, (x, c) in enumerate(((-9, '#d9877a'), (-3, '#a8c9b4'), (12, '#edc27a')))]
def postroad(K, o):   # Grandpa Arthur's round: a hill road with little houses
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#a9b98a', 0); s.poly([(-20, 1.3), (20, .5), (20, -1.9), (-20, -1.1)], 'sand', plane='xy', at=.004); [s.ball(x, y, -4, (9, 5, 5.4 + q), '#9fb488') for x, y, q in ((-9, 14, .8), (4, 18, 2), (16, 14, .6))]
    for x, y, c in ((-4.6, 4.4, '#e9b08a'), (.4, 5.4, '#f3d79a'), (5.2, 4.2, '#a9c9bf')): s.box(x, y, 0, 2.6, 2, 1.9, c, .03); s.poly([(x - 1.6, 1.85), (x + 1.6, 1.85), (x, 3.3)], 'brick', 2.4, at=y + 1.2); s.box(x - .5, y - 1.02, 0, .6, .06, 1.35, 'plum', .02); s.window(x + .6, y - 1.0, .8, .7, .7, glass='#ffd98a'); s.box(x + 1.7, y - 1.3, 0, .08, .08, .8, 'walnut', .01); s.box(x + 1.7, y - 1.3, .8, .3, .4, .26, 'coral', .04)
    [s.tree(x, y, 3.6) for x, y in ((-7.6, 3), (-2, 7.5), (2.9, 7), (8.4, 3.4))]
def bedsick(K, o): pipbed(K, o)
def gate(K, o):   # looking out of Nana's garden: fence y=2, gate at x 0, road and hills behind
    s = K; s.box(0, 20, -.3, 140, 90, .3, '#b4c787', 0); s.poly([(-.6, -7), (.6, -7), (.55, 2), (-.55, 2)], 'sand', plane='xy', at=.004); s.poly([(-.55, 2), (.55, 2), (1.2, 5), (-1.0, 5)], 'sand', plane='xy', at=.005); s.poly([(-1.0, 5), (1.2, 5), (4.6, 16), (3.4, 16)], 'sand', plane='xy', at=.006); s.poly([(-40, 4.2), (40, 4.2), (40, 6.4), (-40, 6.4)], '#e2c89d', plane='xy', at=.003)
    for sd in (-1, 1):
        for i in range(20): x = sd * (.95 + i * .42); s.box(x, 2, .02, .3, .05, .95, 'cream', .02); s.cone(x, 2, 1.03, .15, .0, .16, 'cream')
        [s.box(sd * 4.8, 2.05, z, 8, .04, .08, 'cream', 0) for z in (.3, .72)]; s.box(sd * .7, 2, 0, .16, .16, 1.5, 'coral', .02); s.ball(sd * .7, 2, 1.58, .12, 'mustard'); s.lamp(sd * 3.6, 4.0, 2.9) if o.get('lit') else 0; s.box(sd * .62, 1.55, .15, .05, .85, .8, 'coral', .02)
    s.tube([(.7 * math.cos(a * pi / 10), 2, 1.55 + .75 * math.sin(a * pi / 10)) for a in range(11)], .05, 'walnut'); [s.ball(.7 * math.cos(a * pi / 16) + s.R.uniform(-.06, .06), 1.97, 1.58 + .78 * math.sin(a * pi / 16), .12, ['sage', 'rose', '#86a873', 'coral'][a % 4]) for a in range(17)]
    if o.get('lit'): [point(s, sd * 3.6, 3.7, 2.8, 60) for sd in (-1, 1)]; point(s, 0, 8, 2.2, 150, '#ffd98a', .8) if o.get('glow') else 0
    [s.tree(x, y, h) for x, y, h in ((-5.4, 8, 4.2), (5.8, 9.5, 4.6), (-9, 13, 5), (10, 14, 5), (1.0, 24, 4))]; [s.ball(x, y, -5, (12, 5, 7 + q), '#9fb488') for x, y, q in ((-12, 30, .8), (8, 34, 2), (24, 30, .6))]; [s.bush(x, 1.5, 1.0) for x in (-2.8, 3.0)]
    [s.ball(s.R.choice((-1, 1)) * s.R.uniform(1.0, 5), s.R.uniform(-3, 1.2), .06, .055, C6[i % 5]) for i in range(24)]
SETS = dict(gate=gate, yhouse=yhouse, hospital=hospital, nanakit=nanakit, hall=hall, living=living, drawers=drawers, attic=attic, tabletop=tabletop, pickett=pickett, office=office, pipbed=pipbed, future=future, planet=planet, funfair=funfair, coaster=coaster, bowling=bowling, karts=karts, postroad=postroad); INDOOR = {'hospital', 'nanakit', 'hall', 'living', 'drawers', 'attic', 'office', 'pipbed', 'bowling'}
