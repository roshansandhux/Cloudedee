"""Places of the "grandma sees your future" film (same kit as engine/sets.py). Everything here is new; only small helpers come from the older films."""
import math, bpy, bmesh, os, importlib.util
from sets import room, frame, lin, pi
q = importlib.util.spec_from_file_location('gsets', os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', 'grandma-immortal', 'sets.py')); G = importlib.util.module_from_spec(q); q.loader.exec_module(G); text, point, spot, pot, bookcase = G.text, G.point, G.spot, G.pot, G.bookcase
C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def lball(s, x, y, z, r, c):   # light ball for far things
    if not hasattr(s, '_lb'): s._lb = s.mesh('lball', lambda b: bmesh.ops.create_icosphere(b, subdivisions=2, radius=1), True)
    return s.obj(s._lb, c, (x, y, z), (0, 0, 0), (r,) * 3 if isinstance(r, (int, float)) else r)
def ltree(s, x, y, h=3.4, k=0):
    c = (('sage', '#86a873'), ('#b7cc9b', 'sage'), ('rose', '#f2b1ae'), ('#86a873', '#b7cc9b'))[k % 4]; s.cone(x, y, h * .25, .13, .09, h * .5, 'walnut'); [lball(s, x + a * h, y + b * h, z * h, r * h, c[i % 2]) for i, (a, b, z, r) in enumerate(((0, 0, .75, .27), (.16, .05, .62, .18), (-.17, -.05, .64, .19), (.03, .0, .98, .17)))]
def gable(s, x, y, z, w, d, h, wall, roof, over=.35):   # roof with the ridge along x; triangular walls left and right
    a = math.atan2(h, d / 2); L = math.hypot(h, d / 2) + over
    for sd in (-1, 1): s.box(x, y + sd * (d / 4 + over * .35), z + h / 2 - over * .3 * math.sin(a) - .02, w + 2 * over, L, .13, roof, .02, (-sd * a, 0, 0))
    def b(bm):
        for sx in (-1, 1): bm.faces.new([bm.verts.new((x + sx * w / 2, y + p, z + r)) for p, r in ((-d / 2, 0), (d / 2, 0), (0, h))])
    s.obj(s.mesh('gab', b, False), wall, (0, 0, 0)); s.box(x, y, z + h + .02, w + 2 * over, .22, .12, 'cream', .03)
HC = (('#f4b183', '#a94b37'), ('#e9d5a1', '#5e4a78'), ('#a8c9b4', '#b85a44'), ('#d9877a', '#5a3b50'), ('#edc27a', '#4d7f86'), ('#c69bb0', '#8a4a3a'), ('#f3ead2', '#c9694c'))
def hut(s, x, y, k=0, face=-1, w=5.4, d=5, h=3.0):   # small house of the town; face -1: front towards -y
    a, r = HC[k % 7]; s.box(x, y, 0, w, d, h, a, .03); gable(s, x, y, h, w, d, 1.9, a, r); f = y + face * d / 2; s.box(x + w * .3, y + .8, h + .8, .5, .5, 1.6, 'brick', .02); g = '#8fcfd0'
    s.box(x, f + face * .04, 0, 1.0, .1, 2.0, C6[(k + 2) % 6], .02)
    for q in (-1, 1): s.box(x + q * w * .32, f + face * .03, 1.0, 1.15, .08, 1.3, 'cream', .01); s.box(x + q * w * .32, f + face * .06, 1.08, .95, .08, 1.14, g, 0)
    for q in (-1, 1): s.box(x + q * (w / 2 + .03), y, 1.1, .08, 1.1, 1.2, g, 0)
def town(s, near=1):   # streets and houses all around the garden
    s.box(0, 0, -.32, 190, 190, .3, '#a9c27c', 0); RD = s.mat('slate', .9)
    for y in (-9, 21, -35): s.box(0, y, -.02, 190, 4.4, .03, RD, 0); [s.box(0, y + q * 2.9, -.02, 190, 1.4, .08, 'sand', .01) for q in (-1, 1)]; [s.box(i * 2.6, y, .012, 1.3, .14, .006, 'cream', 0) for i in range(-34, 35)]
    for x in (-23, 27, -58, 62): s.box(x, 0, -.015, 4.2, 190, .03, RD, 0); [s.box(x, i * 2.6, .017, .14, 1.3, .006, 'cream', 0) for i in range(-34, 35)]
    k = 0
    for y, f in ((-16, 1), (-28, -1), (14, 1), (28, -1), (40, 1), (-42, 1), (1.6, -1), (52, 1), (-54, 1)):
        for i in range(-8, 9):
            x = i * 9 + (y % 3); k += 1
            if abs(x + 23) < 5.4 or abs(x - 27) < 5.4 or abs(x + 58) < 5.4 or abs(x - 62) < 5.4: continue
            if y == 1.6 and -9 < x < 17: continue
            if (y == 14 or y == 28) and -2 < x < 24 and near: continue   # the park
            hut(s, x, y + (k * 5 % 3) * .3, (k * 3 + k // 5) % 7, f); ltree(s, x + 4.5, y + (1.5 if k % 2 else -1.5), 3.2 + k % 3 * .4, k)
    for i in range(16): a = i * 2.39; ltree(s, 11 + 9 * math.cos(a) * (.4 + i / 26), 15 + 4 * math.sin(a), 3.6 + i % 3 * .5, i)
    s.cone(-40, 6, 6, 2.2, 2.2, 12, '#e9d5a1'); s.cone(-40, 6, 14, 2.7, .1, 4.2, '#5e4a78'); s.box(41, -6, 0, 13, 7, 5, '#a8c9b4', .04); gable(s, 41, -6, 5, 13, 7, 2.4, '#a8c9b4', '#b85a44')
    for i, (x, y) in enumerate(((-12, -10), (9, -8), (22, -10), (-31, -8), (-8, 20), (15, 22), (36, -10), (3, -36))): s.car(x, y, C6[i % 6], pi / 2 * (1 if i % 2 else -1), z=0)
def fence(s, x0, y0, x1, y1, skip=(), c='cream', h=.85):
    n = max(2, int(math.hypot(x1 - x0, y1 - y0) / .3)); a = math.atan2(y1 - y0, x1 - x0)
    for i in range(n + 1):
        if i in skip: continue
        x, y = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n; s.box(x, y, 0, .19, .05, h, c, .015, (0, 0, a)); s.cone(x, y, h + .06, .1, 0, .13, c)
    for z in (.25, .62): s.box((x0 + x1) / 2, (y0 + y1) / 2, z, math.hypot(x1 - x0, y1 - y0), .035, .07, c, 0, (0, 0, a))
def tulips(s, x0, x1, y0, y1, n=60, z=.12):
    s.box((x0 + x1) / 2, (y0 + y1) / 2, 0, x1 - x0, y1 - y0, .12, '#7a4a33', .04)
    for i in range(n): x, y = s.R.uniform(x0 + .12, x1 - .12), s.R.uniform(y0 + .1, y1 - .1); s.cone(x, y, z + .16, .012, .012, .32, 'olive'); s.ball(x, y, z + .37, (.06, .06, .08), ['coral', 'mustard', 'rose', '#ffffff', 'plum'][i % 5]); s.ball(x + .05, y, z + .12, (.03, .02, .1), 'sage')
def nhome(K, o):   # Nana's cottage: door at x 0, y 2. Garden in front; side fence at x 5; Mr. Pickett's tulips x 5.6..8.4, y -3..-1; road at y -9
    s = K; town(s); lit = o.get('lit'); gl = '#ffd98a' if lit else '#8fcfd0'; W = '#f0a48c'
    s.box(0, 4.3, 0, 7.6, 4.6, 3.0, W, .03); gable(s, 0, 4.3, 3.0, 7.6, 4.6, 2.2, W, '#4d6f7a'); s.box(0, 1.98, 0, 7.6, .06, .4, 'cream', .01); s.box(2.6, 5.2, 4.0, .6, .6, 1.9, 'brick', .02)
    s.box(0, 1.3, 0, 2.2, 1.5, .17, 'wood', .02); s.door(0, 2.0, .17, 'mustard', h=2.0); s.window(0, 2.0, 2.5, .01, .01); s.awning(0, 2.0, 2.65, 1.8, 'coral', d=.9)
    for x in (-2.4, 2.4): s.window(x, 2.0, 1.0, 1.3, 1.35, glass=gl, box='brick'); [s.box(x + a, 1.95, .95, .34, .06, 1.45, '#4d6f7a', .02) for a in (-.88, .88)]
    s.poly([(-.7, .6), (.7, .6), (.8, -2.0), (.8, -7), (-.8, -7), (-.8, -2.0)], 'sand', plane='xy', at=.006); s.poly([(-9, -2.1), (4.6, -2.1), (4.6, -3.3), (-9, -3.3)], 'sand', plane='xy', at=.004)
    fence(s, 5, 1.9, 5, -5.8, skip=o.get('gap', ())); tulips(s, 5.7, 8.5, -3.3, -1.1, 80)
    s.box(10, 4.3, 0, 6.6, 4.6, 3.0, '#a8c9b4', .03); gable(s, 10, 4.3, 3.0, 6.6, 4.6, 2.0, '#a8c9b4', '#8a4a3a'); s.door(10, 2.0, .02, 'plum'); [s.window(x, 2.0, 1.0, 1.2, 1.3, box='brick', glass=gl) for x in (7.9, 12.1)]; fence(s, 13.6, 1.9, 13.6, -5.8)
    s.tree(-5.6, .8, 4.2); s.bush(-3.6, 1.4, 1.5); s.bush(3.7, 1.4, 1.2); s.tree(12.4, -.6, 3.4, ('rose', '#f2b1ae', '#e07f8b')); s.box(-7.6, 1.6, 0, 1.8, 1.6, 2.0, '#8a6a9a', .02); gable(s, -7.6, 1.6, 2.0, 1.8, 1.6, .7, '#8a6a9a', 'plum', .15); s.box(-7.6, .78, 0, .8, .05, 1.6, 'cream', .01)
    s.box(-3.1, -.3, .42, 1.9, .5, .07, 'wood', .02); s.box(-3.1, -.05, .62, 1.9, .06, .42, 'wood', .02); [s.box(-3.1 + a, -.3, 0, .07, .45, .42, 'plum', .01) for a in (-.75, .75)]
    for i in range(46): s.ball(s.R.choice((-1, 1)) * s.R.uniform(1.0, 4.6), s.R.uniform(-5.8, 1.0) if i % 2 else s.R.uniform(-1.6, .8), .05, .05, C6[i % 5])
    pot(s, -1.3, 1.6, 0, 1.1); pot(s, 1.35, 1.6, 0, 1.1)
    if lit:
        P = [(-5.4 + i * .52, .5 - .4 * math.sin(i / 9 * pi), 2.5 - .5 * math.sin((i % 9) / 9 * pi)) for i in range(20)]; s.tube(P, .014, 'ink'); [s.ball(x, y, z - .07, .06, s.mat('#ffe39a', .3, 9)) for x, y, z in P]; point(s, -3.6, -.9, 2.2, 70, '#ffcf80', .5); point(s, .6, 1.2, 2.3, 40); point(s, 1.8, -.6, 2.4, 40, '#ffcf80', .5)
def sofa(s, x, y, c, w=2.0, rot=0): s.box(x, y, .16, w, .95, .32, c, .12, soft=True); s.box(x, y + .4, .3, w, .3, .75, c, .14, (.1, 0, 0), True); [s.box(x + a, y, .2, .28, .95, .5, c, .12, soft=True) for a in (-w / 2, w / 2)]; [s.box(x + a, y - .06, .44, w / 2 - .16, .72, .16, 'cream' if c == 'plum' else 'rose', .07, soft=True) for a in (-w / 4 + .03, w / 4 - .03)]
def cabinet(s, x, y, open=0):   # the little wooden cabinet for the camera
    s.box(x, y, .5, .8, .42, .8, 'walnut', .02); s.box(x, y - .19, .56, .7, .06, .68, '#3a2028', 0); [s.box(x + a, y, 0, .07, .36, .5, 'walnut', .01) for a in (-.33, .33)]; s.box(x, y, 1.3, .9, .5, .06, 'wood', .02)
    if open: s.box(x - .52, y - .42, .56, .05, .42, .68, 'wood', .01, (0, 0, -.35)); s.box(x + .52, y - .42, .56, .05, .42, .68, 'wood', .01, (0, 0, .35)); s.box(x, y - .1, .86, .7, .2, .03, 'wood', 0)
    else: [s.box(x + a * .18, y - .23, .56, .34, .04, .68, 'wood', .01) for a in (-1, 1)]; s.box(x, y - .27, .84, .13, .05, .15, s.mat('mustard', .25, metal=1), .02)
def nlive(K, o):   # Nana's living room with the kitchen window (left), sofa (right), cabinet, dining table if o.table
    s = K; s.ceiling = True; d = 3.4; room(s, 8.4, d, 3.0, '#5f8f94' if not o.get('old') else '#7a86a8', '#a8683c', True, '#57868b' if not o.get('old') else '#717d9f', win=(-2.6, 1.0, 1.7, 1.4)); s.cone(1.2, 1.2, .008, 1.7, 1.7, .016, 'mustard'); s.cone(1.2, 1.2, .014, 1.35, 1.35, .02, 'plum'); s.cone(1.2, 1.2, .02, 1.2, 1.2, .024, 'mustard')
    s.box(-2.9, 3.05, 0, 2.5, .66, .88, 'rose', .02); s.box(-2.9, 3.02, .88, 2.6, .74, .06, 'cream', .015); [s.box(-3.75 + i * .85, 2.7, .12, .74, .03, .66, '#f0b7a0', .02) for i in range(3)]; s.cone(-3.7, 2.9, 1.06, .16, .18, .24, 'teal'); s.cone(-2.2, 2.95, 1.0, .06, .09, .14, 'coral')
    sofa(s, 1.5, 2.55, 'plum', 2.1); s.cone(3.2, 2.9, .85, .03, .03, 1.7, 'ink'); s.cone(3.2, 2.9, 1.8, .34, .2, .4, s.mat('#ffe3a6', .6, 2.4 if o.get('eve') else .6)); cabinet(s, -.45, 3.15, o.get('open', 0))
    [frame(s, x, d, z, w, h, c, i) for x, z, w, h, c, i in ((1.0, 1.75, .7, .55, 'mustard', 'rose'), (1.9, 1.65, .55, .75, 'coral', 'mint'), (2.55, 1.95, .5, .4, 'teal', 'cream'), (-.45, 1.75, .55, .7, 'coral', 'cream'))]
    s.box(3.75, 1.3, 0, .55, .9, .72, 'wood', .02); s.box(3.72, 1.3, .72, .34, .3, .1, 'coral', .04); s.box(3.72, 1.3, .84, .12, .42, .08, 'coral', .04); s.cone(3.72, 1.3, .83, .09, .09, .03, 'cream')   # telephone
    if o.get('table'):
        x, y = -1.9, 1.15; s.box(x, y, .7, 2.1, 1.0, .07, 'wood', .03); [s.box(x + a, y + b, 0, .08, .08, .7, 'walnut', .01) for a in (-.92, .92) for b in (-.4, .4)]; s.box(x, y, .772, 1.7, .7, .006, 'cream', 0)
        [(s.cone(x + a, y + b, .79, .2, .16, .03, '#ffffff'), s.cone(x + a, y + b, .81, .12, .12, .012, 'coral')) for a, b in ((-.6, .1), (.1, .2), (.66, .05))]; s.cone(x, y - .18, .88, .2, .14, .18, 'teal')
    if o.get('eve'): point(s, 3.0, 2.3, 1.85, 90); point(s, -2.4, 1.6, 2.6, 60)
def nbed(K, o):   # Nana's bedroom: wardrobe on the left, bed right, window with rain
    s = K; s.ceiling = True; room(s, 6.6, 3.2, 3.0, '#b58fb0', '#9a5f3a', True, '#ab86a7', win=(.35, 1.0, 1.4, 1.45)); s.cone(-.4, .9, .008, 1.3, 1.3, .016, 'teal'); s.cone(-.4, .9, .014, 1.0, 1.0, .02, 'cream')
    x = -2.1; s.box(x, 2.75, 0, 1.9, .8, 2.35, '#8a4a3a', .03); s.box(x, 2.38, .1, 1.76, .06, 2.15, '#3a2028', 0); s.box(x, 2.6, 2.35, 2.05, .95, .1, 'walnut', .02)
    if o.get('open', 1): s.box(x - 1.1, 2.0, .1, .06, .85, 2.15, '#a35a45', .02, (0, 0, -.5)); s.box(x + 1.1, 2.0, .1, .06, .85, 2.15, '#a35a45', .02, (0, 0, .5)); s.box(x, 2.5, 1.62, 1.76, .5, .04, 'wood', 0); s.cone(x, 2.45, 1.5, .02, .02, 1.7, 'mustard', (0, pi / 2, 0)); [s.box(x - .7 + i * .2, 2.45, .7, .15, .36, .78, C6[i % 6], .05, soft=True) for i in range(8)]; [s.box(x - .55 + i * .45, 2.45, 1.66, .36, .36, .22, c, .02) for i, c in enumerate(('mint', 'coral'))]
    else: [s.box(x + a * .45, 2.34, .1, .86, .05, 2.15, '#a35a45', .02) for a in (-1, 1)]
    s.box(2.1, 1.9, .14, 1.6, 2.4, .3, 'wood', .04); s.box(2.1, 3.08, 0, 1.8, .12, 1.4, 'wood', .06); s.box(2.1, 1.85, .4, 1.5, 2.2, .24, 'cream', .1, soft=True); s.box(2.1, 1.4, .5, 1.64, 1.5, .24, 'coral', .11, soft=True); s.box(2.1, 2.7, .6, .95, .42, .24, 'cream', .11, (.25, 0, 0), True)
    s.box(1.05, 2.85, 0, .45, .45, .6, 'walnut', .02); s.cone(1.05, 2.85, .8, .16, .09, .24, s.mat('#ffe3a6', .6, 1.5 if o.get('night') else .5)); frame(s, 2.1, 3.2, 1.75, .8, .6, 'mustard', 'cream'); point(s, 1.05, 2.5, 1.05, 30) if o.get('night') else 0
def kinder(K, o):   # kindergarten yard: painted building y 3, slide right, sandpit left; o.flood: water
    s = K; s.box(0, 0, -.3, 90, 90, .3, '#a9c27c', 0); s.box(0, -1.5, -.02, 13, 7.4, .03, '#edc99a', 0); s.box(0, 5, 0, 13, 4, 3.4, '#ffd36b', .03); s.box(0, 2.98, 0, 13, .06, .5, 'coral', .01); s.box(0, 4.6, 3.4, 13.6, 5, .2, 'teal', .04)
    for i, x in enumerate((-4.6, -2.3, 2.3, 4.6)): s.window(x, 3, 1.05, 1.5, 1.4, frame='cream'); 
    s.door(0, 3, .02, 'coral', w=1.3); [s.ball(-5.4 + i * 1.2, 2.95, 2.9 + .12 * (i % 2), (.24, .03, .24), C6[i % 6]) for i in range(10)]
    x = 3.6; [s.box(x + a, .9 + b, 0, .09, .09, 1.55, 'plum', .02) for a in (-.35, .35) for b in (-.35, .35)]; s.box(x, .9, 1.45, .85, .85, .08, 'mustard', .02); s.box(x, -.35, .78, .72, 2.1, .07, s.mat('coral', .3, coat=1), .02, (.66, 0, 0)); [s.box(x + a, -.35, .84, .05, 2.1, .16, 'teal', .01, (.66, 0, 0)) for a in (-.36, .36)]; [s.box(x, 1.36, .2 + i * .27, .7, .05, .05, 'cream', 0) for i in range(5)]
    s.box(-4, -.3, 0, 2.6, 2.2, .14, 'wood', .03); s.box(-4, -.3, .05, 2.3, 1.9, .12, '#f2d38a', .02); s.cone(-4.4, -.5, .3, .13, .17, .24, 'teal'); s.ball(-3.6, -.1, .22, .17, 'coral'); s.cone(-1.1, .9, .2, .18, .18, .4, 'plum'); s.box(-1.1, .9, .42, 1.5, .22, .06, 'mint', .02, (0, .2, 0))
    for i in range(14): ltree(s, -24 + i * 3.7, 9 + (i * 7) % 5 * 2, 4.2 + i % 3 * .5, i)
    fence(s, -13, 2.6, -6.6, 2.6, c=C6[1]); fence(s, 6.6, 2.6, 13, 2.6, c=C6[2])
    if o.get('flood'): s.box(0, 0, 0, 90, 90, .34, s.mat('#5f9fc0', .06, coat=1), 0)
def sdesk(s, x, y, c='mint', f=1): s.box(x, y, .62, 1.05, .56, .06, 'wood', .02); [s.box(x + a, y, 0, .05, .46, .62, c, .01) for a in (-.45, .45)]; s.box(x, y - f * .26, .4, .9, .03, .2, c, .01)
def class2(K, o):   # class room. opts view 'front': board with the teacher; 'pupils': rows of desks, back wall with drawings
    s = K; s.ceiling = True; back = o.get('view') == 'pupils'; d = 4.4 if back else 3.4; room(s, 9.4, d, 3.2, '#8fc0b4' if not back else '#e8b48c', '#b9834f', win=('L', 1.2, .9, 2.6, 1.6))
    if back:
        [frame(s, -3.6 + i * 1.05, d, 1.5 + .3 * (i % 2), .8, .62, C6[i % 6], 'cream') for i in range(8)]; s.box(0, d - .04, .95, 9.4, .05, .07, 'cream', 0); [s.ball(-3.6 + i * 1.05, d - .1, 1.85 + .3 * (i % 2), (.16, .01, .16), C6[(i + 2) % 6]) for i in range(8)]
        for r in range(2):
            for i in range(3): sdesk(s, (i - 1) * 2.15 + (.0 if r else 0), .55 + r * 1.75, C6[(i + r) % 6])
    else:
        s.box(.2, d - .06, .95, 4.6, .08, 1.65, 'wood', .02); s.box(.2, d - .11, 1.03, 4.4, .02, 1.49, s.mat('#3b4f7a', .9), 0); s.box(.2, d - .2, .9, 4.6, .2, .06, 'wood', .01); s.box(-2.6, 2.3, 0, 1.7, .75, .78, 'coral', .02); s.box(-2.6, 2.3, .78, 1.8, .85, .05, 'wood', .02)
        if o.get('lab'): [(s.ball(-3.1 + i * .3, 2.2, .9, (.1, .08, .075), '#c99a5c')) for i in range(4)]; s.cone(-2.0, 2.3, .95, .02, .1, .24, s.mat('#9fe0d8', .1, coat=1)); s.box(-3.3, 2.45, .83, .2, .14, .2, 'mustard', .02)
        s.ball(3.6, 2.9, 1.42, .32, 'teal'); s.cone(3.6, 2.9, .55, .3, .06, 1.1, 'walnut'); s.box(4.2, 1.2, 0, .9, 2.4, 1.3, 'wood', .02); s.cone(3.1, d - .08, 2.75, .24, .24, .05, 'cream', (pi / 2, 0, 0)); s.box(3.1, d - .13, 2.75, .02, .02, .16, 'ink', 0); s.box(3.15, d - .13, 2.74, .12, .02, .02, 'ink', 0)
def corridor(K, o):   # school corridor, looks along +y. lockers left and right, notice board on the end wall (y 9)
    s = K; s.ceiling = True; w = 4.2; n = o.get('night'); s.box(0, 3, -.1, w, 14, .1, 'sand', 0); [s.box(-w / 2 + .35 + i * .7, -3.6 + j * .7, 0, .7, .7, .004, '#d3ad7c', 0) for i in range(6) for j in range(19) if (i + j) % 2]
    for sd in (-1, 1): s.box(sd * (w / 2 + .1), 3, 0, .2, 14, 3.1, '#f0c890' if sd < 0 else '#e9b98a', 0); [(s.box(sd * (w / 2 - .22), -2.6 + i * .62, .08, .44, .58, 1.9, C6[(i // 2 + (sd > 0)) % 3 + 2], .02), s.box(sd * (w / 2 - .46), -2.6 + i * .62, 1.5, .03, .34, .16, 'cream', 0), s.box(sd * (w / 2 - .47), -2.42 + i * .62, .95, .05, .05, .16, 'mustard', .01)) for i in range(15) if not 7 < i < 11]; s.door(sd * (w / 2), 2.95 + .1, .02, 'coral', side=sd)
    s.box(0, 3, 3.1, w, 14, .1, 'cream', 0); s.box(0, 9.1, 0, w, .2, 3.1, '#8fc0b4', 0); s.box(0, 8.95, .95, 2.6, .08, 1.7, 'walnut', .02); s.box(0, 8.9, 1.03, 2.44, .02, 1.54, '#d8b07a', 0); s.box(0, 8.87, 1.1, .95, .02, 1.36, 'cream', 0); [s.box(x, 8.87, z, .42, .02, .34, c, 0) for x, z, c in ((-.9, 2.0, 'rose'), (-.85, 1.3, 'mint'), (.9, 1.9, 'mustard'), (.9, 1.2, '#ffffff'))]; text(s, 'TEAM', 0, 8.84, 2.3, .2, 'coral'); [s.box(-.05, 8.85, 2.02 - i * .13, .6 - .1 * (i % 3), .01, .035, 'plum', 0) for i in range(7)]
    if n: point(s, 0, 7.6, 2.5, 60, '#ffd9a0', .3); point(s, -1.5, 1, 2.7, 18, '#8fa8ff', .4)
    else: [point(s, 0, y, 2.9, 90, '#ffe6c0', .5) for y in (-1.5, 2, 5.5, 8)]; [s.box(0, y, 3.02, 1.4, .3, .06, s.mat('#fff3d6', .3, 4), .02) for y in (-1, 2, 5, 8)]
def pitch(K, o):   # football pitch; goal at y 5, x 0; stands behind
    s = K; s.box(0, 0, -.3, 160, 160, .3, '#8fb56a', 0); [s.box(0, -18 + i * 4, -.001, 26, 2, .004, '#9fc478', 0) for i in range(7)]
    L = lambda x, y, a, b: s.box(x, y, .002, a, b, .006, '#ffffff', 0); L(0, 6, 26, .1); L(0, -18, 26, .1); L(-13, -6, .1, 24); L(13, -6, .1, 24); L(-4, 3.6, .1, 4.8); L(4, 3.6, .1, 4.8); L(0, 1.2, 8, .1); L(0, -6, 26, .1); s.tube([(2.6 * math.cos(a * pi / 16), -6 + 2.6 * math.sin(a * pi / 16), .01) for a in range(33)], .045, '#ffffff')
    c = s.mat('#ffffff', .3); [s.cone(x, 6, 1.15, .06, .06, 2.3, c) for x in (-2.4, 2.4)]; s.cone(0, 6, 2.3, .06, .06, 4.86, c, (0, pi / 2, 0)); N = s.mat('#e9eef2', .8)
    [s.box(-2.4 + i * .3, 7.0, 0, .016, .016, 2.0, N, 0) for i in range(17)]; [s.box(0, 7.0, .1 + i * .3, 4.8, .016, .016, N, 0) for i in range(7)]; [s.tube([(-2.4 + i * .6, 6, 2.3), (-2.4 + i * .6, 7.0, 2.0)], .012, N) for i in range(9)]
    for r in range(4): s.box(0, 11 + r * 1.0, 0, 24, 1.0, .5 + r * .45, ['coral', 'cream', 'teal', 'cream'][r], .02)
    s.box(0, 15.2, 0, 24, .2, 3.6, 'plum', .02); [s.cone(x, 15, 3, .1, .07, 7, 'slate') for x in (-13, 13)]; [s.box(x, 14.9, 6.4, 1.8, .3, 1.0, s.mat('#fff6d8', .3, 2.0), .03) for x in (-13, 13)]
    for i in range(30): ltree(s, -44 + i * 3.1, 22 + (i * 7) % 5 * 2.2, 4.6 + i % 3 * .6, i)
    for sd in (-1, 1): [ltree(s, sd * (19 + i % 3 * 2), -16 + i * 3.4, 4.2, i) for i in range(10)]; s.box(sd * 15.5, -3, 0, 3.4, .5, .45, 'wood', .02)
    [s.cone(x, y, .15, .16, .03, .3, 'coral') for x, y in ((-2.5, -1), (-1.2, -2), (1.2, -2.4), (2.6, -1.2))]
def proom(K, o):   # Pip's room: bed right, desk with window left, football posters, door on the right wall
    s = K; s.ceiling = True; e = o.get('eve'); room(s, 7, 3.3, 2.95, '#e9a15e', '#7f5a48', True, '#e19852', win=(-1.9, 1.0, 1.6, 1.45)); s.cone(-.3, .9, .008, 1.35, 1.35, .016, 'plum'); s.cone(-.3, .9, .014, 1.05, 1.05, .02, 'teal'); s.cone(-.3, .9, .02, .5, .5, .024, 'cream')
    s.box(1.7, 1.95, .14, 1.7, 2.4, .3, 'wood', .04); s.box(1.7, 3.15, 0, 1.9, .12, 1.25, 'teal', .06); s.box(1.7, 1.9, .4, 1.6, 2.25, .24, 'cream', .1, soft=True); s.box(1.7, 1.45, .5, 1.74, 1.5, .24, '#3b5fc9', .11, soft=True); s.box(1.7, 2.78, .6, .95, .42, .24, 'cream', .11, (.25, 0, 0), True)
    s.box(-1.9, 2.85, .72, 1.8, .75, .06, 'wood', .02); [s.box(-1.9 + a, 2.85, 0, .4, .65, .72, 'teal', .02) for a in (-.68, .68)]; [s.box(-1.9 + a, 2.51, .1 + i * .3, .34, .03, .26, 'cream', .01) for a in (-.68, .68) for i in range(2)]; [s.box(-2.62 + i * .08, 3.0, .78, .06, .24, .3 + .04 * (i % 3), C6[i], .006) for i in range(5)]; s.cone(-1.2, 3.0, .95, .02, .02, .36, 'coral'); s.cone(-1.26, 2.96, 1.14, .14, .06, .16, 'coral', (0, .4, 0))
    frame(s, -.35, 3.3, 1.5, .75, 1.0, 'teal', 'mint'); s.ball(-.35, 3.21, 2.0, (.24, .01, .24), '#ffffff'); [s.ball(-.35 + .1 * math.cos(a), 3.2, 2.0 + .1 * math.sin(a), (.05, .01, .05), 'ink') for a in (.5, 2.6, 4.7)]; frame(s, .5, 3.3, 1.6, .62, .8, 'coral', 'mustard'); s.box(.5, 3.2, 1.8, .3, .02, .35, 'plum', 0); frame(s, 1.7, 3.3, 1.75, 1.0, .6, 'plum', 'rose')
    s.box(3.42, 1.2, .02, .06, 1.05, 2.15, 'cream', .02); s.box(3.36, 1.2, .02, .06, .92, 2.05, 'plum', .02); s.ball(3.3, .84, 1.0, .05, s.mat('mustard', .25, metal=1)); s.box(-3.15, 1.6, 0, .55, .9, 1.9, 'coral', .03); s.ball(-2.7, .6, .18, .18, '#ffffff'); [s.ball(-2.7 + .13 * math.cos(a), .6 - .1, .18 + .13 * math.sin(a), .05, 'ink') for a in (.5, 2.6, 4.7)]
    if e: point(s, -1.3, 2.6, 1.25, 26); point(s, 2.7, 2.6, 1.8, 50)
def library(K, o):   # shelves along the view; opts shop: a supermarket with a till
    s = K; s.ceiling = True; sh = o.get('shop'); room(s, 10, 7, 3.4, '#d9877a' if not sh else '#cfe3df', '#a8683c' if not sh else '#e7ddc8', not sh, win=None)
    for x in (-3.6, -1.35, 1.35, 3.6) if not sh else (-3.6, 3.6, -1.2, 1.2):
        for y in (2.4, 4.2, 6.0):
            if sh:
                s.box(x, y, 0, .9, 1.6, .12, 'slate', .01); [s.box(x, y, .4 + i * .5, .9, 1.6, .05, 'cream', .01) for i in range(4)]; s.box(x, y, .1, .06, 1.6, 2.0, 'cream', 0); [s.box(x + a, y - .68 + j * .2, .45 + i * .5, .28, .17, .28 + .06 * ((i + j) % 2), C6[(i * 3 + j // 2) % 6], .02) for a in (-.28, .28) for i in range(4) for j in range(8)]
            else: s.box(x, y, 0, .7, 1.6, 2.3, 'walnut', .02); [s.box(x + a * .3, y - .7 + j * .2, .15 + i * .55, .16, .17, .34 + .08 * ((i * 5 + j) % 3) / 2, C6[(i * 3 + j * 5) % 6], .01) for a in (-1, 1) for i in range(4) for j in range(8)]; s.box(x, y - .81, .1, .5, .02, 2.1, '#8a4a3a', 0); s.box(x, y - .83, 1.7, .36, .02, .22, 'cream', 0)
    x = 1.0; s.box(x, .5, 0, 2.6, .75, .95, 'teal' if not sh else 'coral', .03); s.box(x, .5, .95, 2.7, .85, .06, 'wood' if not sh else 'slate', .02)
    if sh: s.box(x + .8, .6, 1.0, .5, .4, .34, 'plum', .03); s.box(x + .8, .5, 1.34, .4, .06, .26, 'mint', .02); [s.ball(x - .9 + i * .28, .45, 1.1, .1, C6[i]) for i in range(4)]
    else: [s.box(x + .7, .55, 1.0 + i * .09, .5 - .04 * (i % 2), .34, .09, C6[i], .01) for i in range(5)]; s.cone(x - .9, .6, 1.06, .1, .13, .1, 'mustard')
    [s.box(q, 3.5, 3.3, .5, 5, .06, s.mat('#fff3d6', .3, 3), .02) for q in (-2.4, 0, 2.4)]; [point(s, q, 1.5, 3.0, 120, '#ffe6c0', .5) for q in (-2.4, 2.4)]
def road(K, o):   # a long empty country road along x; crossing and lights at x 0
    s = K; s.box(0, 0, -.32, 400, 300, .3, '#c9c97e', 0); s.box(0, 0, -.02, 400, 5, .03, s.mat('slate', .9), 0); [s.box(i * 3, 0, .012, 1.6, .14, .006, 'cream', 0) for i in range(-60, 61) if abs(i) > 0]; [s.box(0, q * 3.1, -.02, 400, 1.2, .08, 'sand', .01) for q in (-1, 1)]
    if o.get('cross', 1):
        [s.box(-.9 + i * .0, -2.1 + i * .7, .013, 1.9, .38, .006, '#ffffff', 0) for i in range(7)]
        for x, y in ((.7, 2.9), (-2.5, -2.9)): s.cone(x, y, 1.2, .06, .05, 2.4, 'ink'); s.box(x, y - .1, 1.75, .3, .24, .7, 'ink', .05); s.ball(x, y - .22, 2.25, .1, s.mat('#ff4030', .3, 5)); s.ball(x, y - .22, 1.95, .1, '#31543a')
    for i in range(-24, 25): ltree(s, i * 8 + (i * 5 % 3), 14 + (i * 7) % 5 * 5, 4.4 + i % 3, i); ltree(s, i * 9 + 3, -15 - (i * 5) % 4 * 6, 4.2 + i % 3 * .6, i + 1)
    for i in range(-30, 31): s.box(i * 4, 5.2, 0, .12, .12, .9, 'cream', .01)
    for z in (.4, .72): s.box(0, 5.2, z, 240, .05, .08, 'cream', 0)
    s.box(-26, 24, 0, 8, 6, 4, 'brick', .03); gable(s, -26, 24, 4, 8, 6, 2.4, 'brick', 'plum'); s.cone(-19, 25, 3.5, 1.6, 1.6, 7, 'cream'); s.ball(-19, 25, 7, 1.6, 'teal'); s.box(4.6, 3.6, 0, .08, .08, 1.9, 'slate', .01); s.cone(4.6, 3.5, 2.0, .34, .34, .05, 'coral', (pi / 2, 0, 0)); s.cone(4.6, 3.46, 2.0, .26, .26, .05, '#ffffff', (pi / 2, 0, 0)); text(s, '60', 4.6, 3.41, 2.0, .28, 'ink')
def party(K, o):   # Finn's front door on the night of the costume party
    s = K; s.box(0, 0, -.3, 90, 60, .3, '#6f7f8a', 0); s.box(0, 3.6, 0, 14, 3, 4.6, '#8a5a9a', .03); s.box(0, 2.08, 0, 14, .06, .45, 'plum', .01); s.box(0, 1.4, 0, 2.6, 1.4, .17, 'sand', .02); s.box(0, 2.04, .17, 1.35, .14, 2.3, 'cream', .02); s.box(0, 1.98, .17, 1.1, .1, 2.15, s.mat('#ffc766', .4, 2.2), 0); s.box(-.95, 1.5, .17, .07, 1.05, 2.15, 'coral', .02, (0, 0, .15))
    for x in (-3.4, 3.4): s.window(x, 2.1, 1.0, 1.7, 1.5, glass='#ffd98a'); s.box(x, 1.92, 1.0, 1.5, .02, 1.35, s.mat('#ffcf7a', .4, 1.6), 0)
    [s.ball(x, 1.4, z, (.2, .2, .25), s.mat(C6[i % 6], .2, coat=1)) for i, (x, z) in enumerate(((-1.4, 2.4), (-1.7, 2.1), (-1.25, 2.0), (1.4, 2.4), (1.75, 2.1), (1.3, 1.95)))]; P = [(-6 + i * .6, 1.7, 3.3 - .35 * math.sin((i % 5) / 5 * pi)) for i in range(21)]; s.tube(P, .014, 'ink'); [s.ball(x, y, z - .08, .07, s.mat(['#ff8f7a', '#ffe08a', '#8fe0d0'][i % 3], .3, 8)) for i, (x, y, z) in enumerate(P)]
    point(s, 0, .9, 2.3, 130, '#ffc070', .4); [point(s, x, .8, 2.8, 50, '#ffb0a0', .5) for x in (-3, 3)]; s.bush(-2.6, 1.2, 1.2); s.bush(2.6, 1.2, 1.2); s.lamp(5.4, .4); s.facade(-10.5, 2.4, 6, 2, '#5f6f9a', 1); s.facade(10.5, 2.4, 6, 2, '#7a5f8a', 2)
def pond(K, o):   # park with a duck pond and one bench
    s = K; s.box(0, 0, -.3, 160, 160, .3, '#b4c787', 0); w = s.mat('#6fb3c9', .06, coat=1); s.cone(0, 6.5, -.005, 6.6, 6.6, .02, 'sand'); s.cone(0, 6.5, .0, 6.1, 6.1, .03, w); s.poly([(-40, -.4), (40, .2), (40, -1.6), (-40, -2.2)], 'sand', plane='xy', at=.004)
    for i in range(22): a = i * 2.39; r = 9 + i * .55; ltree(s, r * math.cos(a), 8 + r * abs(math.sin(a)) * 1.2, 4 + i % 3 * .6, i)
    [ltree(s, x, y, 4.4, i) for i, (x, y) in enumerate(((-7, -4), (8, -5), (-14, 1), (15, 0), (-9, -11), (10, -12), (0, -15)))]; [(s.cone(5.2 * math.cos(a), 6.5 + 5.2 * math.sin(a), .35, .015, .01, .7, 'olive'), s.cone(5.2 * math.cos(a), 6.5 + 5.2 * math.sin(a), .68, .035, .035, .2, 'walnut')) for a in (.3, .36, .42, 2.8, 2.9, 5.6, 5.7, 3.6)]
    s.box(-1.6, -.1, .42, 1.8, .44, .06, 'wood', .02); s.box(-1.6, .12, .6, 1.8, .06, .38, 'wood', .02); [s.box(-1.6 + a, -.1, 0, .07, .4, .42, 'plum', .01) for a in (-.7, .7)]; s.box(2.4, -.2, 0, .08, .08, 1.5, 'walnut', .01); s.box(2.4, -.26, 1.3, 1.3, .06, .55, 'cream', .02); text(s, 'DUCKS', 2.4, -.31, 1.58, .26, 'coral'); s.lamp(-3.6, .3)
def theatre(K, o):   # old stage, seen from the hall. o.y4: flowers and light for the proposal
    s = K; s.ceiling = True; room(s, 13, 7, 6, '#6a3050', '#8a4a34', True, win=None); s.box(0, 4.6, 0, 11, 4.8, 1.0, '#5a2a34', .02); s.box(0, 4.55, 1.0, 11, 4.9, .06, 'wood', .02); c = s.mat('#c0303a', .85)
    for sd in (-1, 1): [s.cone(sd * (5.4 - i * .28), 3.0 + .1 * (i % 2), 3.4, .2, .16, 4.9, c) for i in range(6)]
    [s.ball(-4.6 + i * .84, 2.7, 5.4, (.62, .3, .72), c) for i in range(12)]; [s.cone(-5.2 + i * .36, 6.6, 3.4, .22, .2, 4.8, '#8a2436') for i in range(30)]; s.box(0, 2.5, 5.75, 13, .3, .5, s.mat('mustard', .35, metal=1), .03); [s.cone(x, 2.3, 1.08, .1, .1, .1, s.mat('#ffe39a', .3, 7)) for x in [-4.4 + i * .8 for i in range(12)]]
    s.cone(0, 3.6, 1.5, .02, .02, 1.0, 'slate') if not o.get('fallen') else 0
    if o.get('fallen'): s.cone(.75, 3.3, 1.12, .02, .02, .9, 'slate', (0, pi / 2, .5)); s.ball(.35, 3.08, 1.13, .07, 'ink')
    else: s.ball(0, 3.57, 2.03, .075, 'ink')
    for r in range(3):
        for i in range(9): x = -4.4 + i * 1.1 + .3 * (r % 2); s.box(x, -.5 - r * 1.2, 0, .8, .2, 1.0 + 0 * r, '#a83a4a', .08, soft=True)
    spot(s, (0, -2, 5.6), (0, 3.6, 1.2), 1500, 24, '#ffeec4'); [point(s, x, 4.5, 4.4, 60, '#ffb070', .4) for x in (-3.5, 3.5)]; point(s, 0, 0, 4.5, 40, '#c08aa0', .6)
def carpark(K, o):   # the new fun centre: entrance y 4, restaurant door x 5; police cars if o.cops
    s = K; s.box(0, 0, -.3, 190, 190, .3, '#8a8fa0' if 1 else '', 0); [s.box(-14 + i * 2.6, -6, .002, .09, 4.2, .006, 'cream', 0) for i in range(12)]; s.box(0, 2.6, -.02, 40, 3, .1, 'sand', .02)
    s.box(-1.8, 8.5, 0, 15.4, 9, 5.2, '#5e4a9a', .05); s.box(-1.8, 4.0, 4.6, 15.8, .5, .5, s.mat('#ff7a6a', .3, 1.6), .06); s.box(-1, 3.92, 0, 6, .1, 3.0, 'plum', .02); [s.box(-1 + a, 3.86, .1, 1.35, .06, 2.6, s.mat('#ffd98a', .3, 1.6), .01) for a in (-2.1, -.7, .7, 2.1)]
    s.box(-1, 3.7, 3.4, 6.6, .3, 1.15, '#2a1b48', .06); text(s, 'FUN TOWN', -1, 3.5, 3.98, .95, s.mat('#ffe08a', .3, 5)); [s.ball(-4.1 + i * .62, 3.5, z, .06, s.mat(['#ff8f7a', '#8fe0d0', '#ffe08a'][i % 3], .3, 8)) for i in range(11) for z in (3.5, 4.46)]
    s.cone(-7.4, 4.0, 3.4, .5, .42, 2.0, '#ffffff'); s.ball(-7.4, 4.0, 4.55, .42, '#ffffff'); [s.cone(-7.4, 4.0, z, .5, .5, .1, 'coral') for z in (3.9, 4.1)]   # a giant bowling pin
    s.box(9.2, 7.5, 0, 6.6, 7, 3.6, '#e8a04a', .04); s.awning(9.2, 4.0, 2.85, 6.2, 'coral', d=1.2); s.door(7.4, 4.0, .05, 'teal', w=1.1); s.box(10.4, 3.95, .8, 3.0, .08, 1.6, s.mat('#ffd98a', .3, 1.3), .01); text(s, 'RESTAURANT', 9.2, 3.92, 3.25, .46, s.mat('#fff3c0', .3, 3))
    for i, (x, y, c) in enumerate(((-11.5, -6, 'coral'), (-8.9, -6, 'teal'), (10, -6, 'mustard'), (12.6, -6, 'rose'))): s.car(x, y, c, 0 if i % 2 else pi, z=0)
    if o.get('cops'):
        for x, y, r in ((-4.6, .1, .5), (4.6, -.6, -.6), (-7.2, -3.0, .9)):
            s.car(x, y, '#f4f0ea', r, z=0); s.box(x, y + .2, 1.4, .9, .3, .12, 'ink', .03, (0, 0, r)); co, si = math.cos(r), math.sin(r); [s.box(x + a * co, y + .2 + a * si, 1.42, .36, .28, .2, s.mat(c, .3, 12), .05, (0, 0, r)) for a, c in ((-.25, '#3f6bff'), (.25, '#3f6bff'))]; point(s, x, y, 2.0, 130, '#4f7bff', .3); s.box(x, y, .42, 1.66, 1.5, .26, '#2f4fae', .05, (0, 0, r))
    [ltree(s, -30 + i * 4.2, 22 + (i * 7) % 4 * 2, 5, i) for i in range(16)]; [hut(s, -38 + i * 9, 34 + i % 2, i, -1) for i in range(9)]; [hut(s, -38 + i * 9, -22 - i % 2, i + 3, 1) for i in range(9)]; [ltree(s, -34 + i * 9, -18, 4, i) for i in range(8)]; [s.lamp(x, -2.8, 3.6) for x in (-13, 13.4)]; [point(s, x, -2.8, 3.5, 60, '#ffcf80', .2) for x in (-13, 13.4)] if o.get('eve') else 0; [point(s, x, 2.0, 3.1, 90, '#ffca80', .5) for x in (-2.5, .8, 8)] if o.get('eve') else 0
def arcade(K, o):   # inside the fun centre: lanes on the left, machines on the right
    s = K; s.ceiling = True; room(s, 12, 9, 4.2, '#3f3a78', '#5a3a6a', False, win=None); [s.box(-6 + .6 + i * 1.2, -2.4 + j * 1.2, 0, .5, .5, .004, C6[(i * 3 + j) % 6], 0, (0, 0, .78)) for i in range(10) for j in range(10) if (i + j) % 2 and i > 4]
    for x in (-4.7, -2.7): s.box(x, 4.8, 0, 1.6, 8, .03, s.mat('#edc083', .18, coat=1), 0); [s.box(x + a, 4.8, 0, .2, 8, .06, 'coral', .02) for a in (-.95, .95)]; [(s.cone(x + (k - r / 2) * .3, 7.6 + r * .26, .2, .09, .05, .36, '#ffffff'), s.ball(x + (k - r / 2) * .3, 7.6 + r * .26, .44, .07, '#ffffff')) for r in range(4) for k in range(r + 1)]
    s.box(-3.7, 8.8, 1.6, 4.4, .12, 1.7, 'mustard', .03); text(s, 'STRIKE!', -3.7, 8.7, 2.5, .8, s.mat('#fff3c0', .3, 4)); s.box(-3.7, 8.9, 0, 4.4, .1, 1.6, '#1a1030', 0); s.box(-3.7, .6, 0, 1.8, .45, .6, 'teal', .05); [s.ball(-4.3 + i * .3, .55, .72, .14, s.mat(C6[i], .2, coat=1)) for i in range(5)]
    for i in range(5):
        x, y = .6 + i * 1.25, 5.4 - .1 * i; c = C6[i]; s.box(x, y, 0, .85, .8, 1.0, c, .04); s.box(x, y - .1, 1.0, .85, .6, 1.0, c, .04); s.box(x, y - .42, 1.12, .68, .04, .6, s.mat(['#8ff0ff', '#ffe08a', '#ff9ab0', '#a0ffb0', '#c0a0ff'][i], .3, 3), .02); s.box(x, y - .42, 1.8, .74, .06, .22, s.mat('#fff3c0', .3, 3), .02); s.box(x, y - .45, .95, .8, .36, .07, 'ink', .02, (.2, 0, 0)); s.ball(x - .18, y - .55, 1.1, .05, 'coral'); point(s, x, y - 1.0, 1.4, 14, ['#8ff0ff', '#ffe08a', '#ff9ab0', '#a0ffb0', '#c0a0ff'][i], .2)
    s.box(5.93, 2.6, .02, .08, 1.5, 2.4, 'cream', .02); s.box(5.88, 2.6, .02, .08, 1.3, 2.25, '#3f5fa8', .02); [point(s, x, 2.4, 3.8, 150, '#ffd0b0', .5) for x in (-3.4, 2.4)]
    s.box(2.3, 8.93, 1.9, 6.4, .06, 2.1, '#2a1b48', .02); text(s, 'ESCAPE ROOM', 2.4, 8.85, 3.5, .62, s.mat('#8ff0ff', .3, 5)); text(s, 'POLICE STATION', 2.4, 8.85, 2.75, .5, s.mat('#ff9a8a', .3, 4))
def escape(K, o):   # the fake police station: cell bars left, desk, drawers, clock, evidence wall
    s = K; s.ceiling = True; d = 3.4; room(s, 7.4, d, 3.1, '#8a96b8', '#8a7a72', False, '#808cae', win=None); [s.box(-3.5 + i * .8, -2.6 + j * .8, 0, .8, .8, .004, '#7a6a64', 0) for i in range(10) for j in range(8) if (i + j) % 2]
    [s.cone(-3.5 + i * .2, 1.9, 1.5, .028, .028, 3.0, s.mat('slate', .3, metal=.6)) for i in range(9)]; [s.box(-2.7, 1.9, z, 1.8, .06, .07, 'slate', 0) for z in (.1, 1.5, 2.9)]; s.box(-2.8, 2.9, .4, 1.4, .6, .08, 'wood', .02)
    s.box(.2, d - .04, 1.35, 1.9, .06, 1.2, '#d8b07a', .02); [s.box(-.5 + i * .36, d - .09, 1.55 + .42 * (i % 2), .28, .02, .32, ['cream', '#ffffff', 'mustard', 'rose', 'mint'][i], 0) for i in range(5)]; s.tube([(-.5, d - .12, 1.7), (-.14, d - .12, 2.12), (.22, d - .12, 1.7), (.58, d - .12, 2.12), (.94, d - .12, 1.7)], .012, 'coral')
    s.box(2.5, 3.05, 0, 1.0, .6, 1.5, 'slate', .02); [s.box(2.5, 2.74, .1 + i * .46, .9, .04, .4, 'mint', .02) for i in range(3)]; [s.box(2.5, 2.7, .28 + i * .46, .24, .04, .05, 'ink', .01) for i in range(3)]
    s.box(.3, 1.5, .72, 1.7, .75, .06, 'walnut', .02); [s.box(.3 + a, 1.5, 0, .08, .65, .72, 'walnut', .01) for a in (-.75, .75)]; s.cone(.9, 1.6, .85, .1, .1, .12, 'coral'); s.box(-.1, 1.5, .78, .5, .36, .02, 'cream', 0)
    s.box(2.5, d - .05, 2.0, 1.2, .08, .46, '#1a1030', .03); text(s, '59:12', 2.5, d - .12, 2.23, .34, s.mat('#ff5a4a', .3, 6)); s.box(3.62, 1.2, .02, .08, 1.1, 2.2, 'cream', .02); s.box(3.57, 1.2, .02, .08, .95, 2.1, '#3f5fa8', .02); s.box(-1.3, d - .05, 2.3, 1.4, .08, .46, '#3f5fa8', .03); text(s, 'POLICE', -1.3, d - .12, 2.53, .3, 'cream')
    if o.get('alarm'): s.ball(1.45, d - .15, 2.75, .13, s.mat('#ff3020', .3, 14)); point(s, 1.45, 2.6, 2.6, 220, '#ff4a30', .2)
    point(s, .3, .6, 2.9, 150, '#ffe0b0', .5); point(s, 2.4, 1.6, 2.8, 60, '#ffe0b0', .5)
def bath(K, o):   # Pip's bathroom in the morning, window to the garden
    s = K; s.ceiling = True; d = 3.0; room(s, 5.6, d, 2.9, '#a9d6d6', '#e9e2d2', False, '#a0cdcd', win=(1.35, 1.05, 1.5, 1.35)); s.box(0, d - .03, 0, 5.6, .04, 1.0, '#ffffff', 0); [s.box(-2.8 + i * .35, d - .055, 0, .015, .02, 1.0, '#c9dede', 0) for i in range(17)]; s.box(0, d - .05, 1.0, 5.6, .06, .06, 'teal', 0)
    x = -.7; s.box(x, 2.7, .62, 1.0, .55, .2, '#ffffff', .08, soft=True); s.cone(x, 2.7, .35, .1, .14, .6, '#ffffff'); s.cone(x, 2.85, .92, .03, .03, .2, s.mat('mustard', .2, metal=1)); s.box(x, d - .05, 1.25, 1.0, .06, 1.1, 'coral', .06); s.box(x, d - .09, 1.33, .84, .02, .94, s.mat('#dff2f4', .05, coat=1), .02); s.cone(x + .38, 2.72, .88, .05, .06, .13, 'mint')
    s.box(-2.3, 1.7, .05, .95, 2.2, .6, '#ffffff', .16, soft=True); s.box(-2.3, 1.7, .56, .8, 2.0, .1, '#8fd4ee', .02); [s.ball(-2.4 + .3 * math.cos(i * 2.4), 1.8 + .6 * math.sin(i * 1.7), .7, .1 + .03 * (i % 3), '#ffffff') for i in range(9)]; s.cone(.4, .9, .008, .8, .8, .016, 'coral'); s.cone(.4, .9, .014, .6, .6, .02, 'cream'); pot(s, 2.45, 2.6, 0, 1.3); s.box(.35, d - .1, 1.35, .4, .1, .7, 'mustard', .05, soft=True)
    s.box(0, 30, -.3, 160, 53, .3, '#a9c27c', 0); fence(s, -6, 6.0, 9, 6.0, h=1.05); [ltree(s, -14 + i * 4.1, 14 + (i * 5) % 4 * 2, 4.6, i) for i in range(10)]; hut(s, 6, 16, 3)
def tabletop(K, o): G.tabletop(K, o)
def inwheel(K, o):   # plain garden path close to the ground for inserts
    s = K; s.box(0, 0, -.3, 60, 60, .3, '#a9c27c', 0); s.box(0, 0, -.01, 60, 1.6, .02, 'sand', 0); fence(s, -8, 2.2, 8, 2.2); [s.bush(x, 1.7, 1.2) for x in (-4, 3.4)]; tulips(s, -1.4, 1.4, .9, 1.8, 26); [ltree(s, -20 + i * 3.4, 8 + (i * 5) % 4 * 2, 4.2, i) for i in range(13)]
SETS = dict(nhome=nhome, nlive=nlive, nbed=nbed, kinder=kinder, class2=class2, corridor=corridor, pitch=pitch, proom=proom, library=library, road=road, party=party, pond=pond, theatre=theatre, carpark=carpark, arcade=arcade, escape=escape, bath=bath, tabletop=tabletop, inwheel=inwheel); INDOOR = {'nlive', 'nbed', 'class2', 'corridor', 'proom', 'library', 'theatre', 'arcade', 'escape', 'bath'}
