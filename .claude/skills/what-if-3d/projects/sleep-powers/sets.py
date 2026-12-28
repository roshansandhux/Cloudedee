"""Places of the "new superpower every sleep" film, in the detailed look (engine/look.py)."""
import math, bpy, bmesh
from sets import room, frame, lin, pi
C6 = ['coral', 'mustard', 'teal', 'rose', 'mint', 'plum']
def star(s, x, y, z, r, c, em=0):
    P = [(x + (r if i % 2 == 0 else r * .45) * math.sin(i * pi / 5), z + (r if i % 2 == 0 else r * .45) * math.cos(i * pi / 5)) for i in range(10)]; s.poly(P, s.mat(c, .5, em) if em else c, .02, at=y)
def rug(s, x, y, w, d, c, c2):
    s.box(x, y, 0, w, d, .018, s.tex('fabric', c), .008); s.box(x, y, .004, w - .22, d - .22, .018, s.tex('fabric', c2), .006); s.box(x, y, .008, w - .3, d - .3, .017, s.tex('fabric', c), .006)
    for i in range(int(w / .045)):
        for q in (-1, 1): s.box(x - w / 2 + i * .045 + .02, y + q * (d / 2 + .04), 0, .012, .08, .008, 'cream', 0, (0, 0, s.R.uniform(-.3, .3)))
def bed(s, x, y, w=1.3, d=2.2, c='#3f7f9a', pc='cream', wood='#a8683c'):   # head at y + d/2
    W = s.tex('wood', wood, w=2, h=.2); s.box(x, y, .2, w + .1, d, .16, W, .03); s.box(x, y + d / 2, .0, w + .16, .08, 1.12, W, .03); s.panel(x, y + d / 2 - .05, .52, w - .1, .5, W); s.box(x, y - d / 2, .0, w + .16, .08, .55, W, .03)
    for a in (-1, 1):
        for b in (-1, 1): s.cone(x + a * (w / 2 + .03), y + b * d / 2, .6 if b > 0 else .29, .05, .045, 1.2 if b > 0 else .58, W); s.ball(x + a * (w / 2 + .03), y + b * d / 2, 1.24 if b > 0 else .62, .065, W)
    s.box(x, y, .36, w, d - .1, .2, s.tex('fabric', 'cream'), .07, soft=True); s.pillow(x, y + d / 2 - .36, .68, w * .72, .46, .22, s.tex('fabric', pc), (.22, 0, .05)); s.cloth(x, y - .3, .6, w + .04, d - .85, s.tex('fabric', c), .05, 70, .3, 3); s.cloth(x, y + .34, .635, w + .05, .26, s.tex('fabric', '#ffe9c4'), .02, 40, .3, 5)
def dino(s, x, y, z, k=1, c='#6fa35a'):   # a plush dinosaur
    M = s.tex('fabric', c); s.ball(x, y, z + .15 * k, (.13 * k, .11 * k, .15 * k), M); s.ball(x - .04 * k, y - .05 * k, z + .36 * k, (.1 * k, .12 * k, .09 * k), M); s.ball(x + .16 * k, y + .05 * k, z + .07 * k, (.13 * k, .05 * k, .05 * k), M); [s.ball(x + a * k, y - .08 * k, z + .035 * k, .05 * k, M) for a in (-.08, .08)]; [s.ball(x - .04 * k + a * k, y - .15 * k, z + .4 * k, .016 * k, 'ink') for a in (-.045, .045)]; [s.cone(x + (.02 + i * .045) * k, y + .05 * k, z + (.44 - i * .09) * k, .035 * k, 0, .07 * k, 'mustard', (0, .5, 0)) for i in range(4)]
def pbed(K, o):   # Pip's bedroom at six. bed right, window left wall, desk back left, star lamp on the ceiling. x -2.6..2.6, back wall y 3.2, ceiling 2.9
    s = K; night = o.get('night'); s.ceiling = False; W, D, H = 5.2, 3.2, 2.9; room(s, W, D, H, s.tex('plaster', '#6fa5b8'), s.tex('wood', '#b5713f', w=1.7, h=.15, turn=1), False, win=('L', 1.1, .8, 1.5, 1.5)); s.box(0, .1, H, W + .4, 6.6, .1, s.tex('plaster', '#f6e6c6'), 0)
    s.box(0, D - .02, .16, W, .05, .76, s.mat('#f3dfb8', .5), .01); s.box(W / 2 - .02, .1, .16, .05, 6.2, .76, s.mat('#f3dfb8', .5), .01)   # half-high wall boards
    for i in range(17): s.box(-W / 2 + .16 + i * .31, D - .055, .16, .012, .03, .7, '#d8bd8e', .004)
    for i in range(20): s.box(W / 2 - .055, -2.9 + i * .31, .16, .03, .012, .7, '#d8bd8e', .004)
    s.box(0, D - .05, .9, W, .09, .06, 'cream', .015); s.box(W / 2 - .05, .1, .9, .09, 6.2, .06, 'cream', .015); s.box(0, D - .04, H - .12, W, .1, .12, 'cream', .03); [s.box(a * (W / 2 - .04), .1, H - .12, .1, 6.2, .12, 'cream', .03) for a in (-1, 1)]
    bed(s, 1.45, 1.95); dino(s, 1.88, 1.25, .66, .85); s.box(2.32, .55, 0, .46, .42, .56, s.tex('wood', '#a8683c', w=1, h=.2), .02); [s.box(2.32, .33, .06 + i * .25, .4, .03, .21, s.tex('wood', '#c98f58', w=1, h=.21), .012) for i in range(2)]; [s.ball(2.32, .305, .16 + i * .25, .02, s.tex('metal', '#e2b04a')) for i in range(2)]
    s.cone(2.32, .55, .6, .09, .07, .07, 'cream'); s.cone(2.32, .55, .7, .015, .015, .2, s.tex('metal', '#e2b04a')); s.cone(2.32, .55, .86, .17, .1, .2, s.mat('#ffe3a6', .7, 3 if night else .7)); s.light(2.32, .55, .84, 18 if night else 3, r=.08)
    T = s.tex('wood', '#c98f58', w=1.8, h=.14); s.box(-1.15, 2.78, .72, 1.5, .62, .05, T, .015); [s.box(-1.15 + a, 2.78, 0, .06, .56, .72, T, .01) for a in (-.7, .7)]; s.box(-.72, 2.55, .46, .55, .06, .24, T, .01); s.ball(-.72, 2.5, .58, .022, s.tex('metal', '#e2b04a')); s.books(-1.8, 2.95, .77, .42)
    s.cone(-.95, 2.86, .8, .08, .1, .03, 'coral'); s.tube([(-.95, 2.86, .8), (-1.0, 2.86, 1.05), (-.88, 2.8, 1.18), (-.74, 2.74, 1.16)], .012, s.tex('metal', '#d8d8e0')); s.cone(-.7, 2.72, 1.12, .1, .04, .12, 'coral', (.35, -.45, 0)); s.cone(-1.28, 2.62, .8, .04, .034, .1, 'mint'); [s.cone(-1.28 + .015 * i, 2.62, .88, .006, .006, .14, c, (.1 * i, .12 * i, 0)) for i, c in ((-1, 'coral'), (0, 'mustard'), (1, 'teal'))]; s.box(-1.0, 2.6, .772, .3, .21, .004, '#ffffff', 0, (0, 0, .2)); s.tumbler(-.52, 2.62, .77)
    s.cone(-1.2, 2.0, .44, .2, .18, .05, 'mustard'); [s.cone(-1.2 + .13 * math.cos(a), 2.0 + .13 * math.sin(a), .21, .018, .022, .43, T) for a in (.8, 2.3, 3.9, 5.5)]
    for z, x0, w in ((1.62, -1.15, 1.35), (2.02, -1.0, 1.0)): s.box(x0, 3.06, z, w, .24, .035, T, .008); [s.box(x0 + a * w * .4, 3.1, z - .1, .03, .16, .1, s.tex('metal', '#c0c0cc'), .004) for a in (-1, 1)]
    s.books(-1.78, 3.06, 1.655, .62); dino(s, -.85, 3.02, 1.655, .55, '#e0785a'); s.ball(-.62, 3.04, 1.74, .085, s.mat('#4f8fb0', .3, coat=1)); s.books(-1.02, 3.06, 2.055, .4, h=.2); s.cone(-1.32, 3.04, 2.11, .05, .065, .11, 'rose'); s.scatter(s.leafm(), s.tex('leaf', '#5f8f4a', '#a8c96a'), s.crown(-1.32, 3.04, 2.22, .08, 0, 0, 26, .13, 3), 'pl')
    frame(s, .62, D, 1.38, .74, .92, s.tex('wood', '#c98f58', w=1, h=.1), '#ffe2a6'); s.ball(.62, D - .08, 1.72, (.2, .01, .17), '#6fa35a'); s.ball(.5, D - .09, 1.95, (.11, .01, .09), '#6fa35a'); [s.cone(.62 + .09 * i, D - .085, 1.9 - .04 * abs(i), .035, 0, .08, 'coral') for i in range(3)]
    frame(s, 1.75, D, 1.55, .5, .5, 'coral', '#33356b'); star(s, 1.75, D - .09, 1.8, .12, 'mustard'); [star(s, .3 + i * .36, D - .06, 2.52 - .1 * math.sin(i / 6 * pi), .07, C6[i % 5]) for i in range(7)]; s.tube([(.2 + i * .37, D - .05, 2.56 - .1 * math.sin(i / 6 * pi)) for i in range(7)], .005, 'cream')
    [s.curtain(-2.46, 1.1 + a * .86, .55, .42, 1.95, s.tex('fabric', '#f2b04a'), 1, 6) for a in (-1, 1)]; s.tube([(-2.46, -.1, 2.52), (-2.46, 2.3, 2.52)], .016, s.tex('metal', '#e2b04a')); rug(s, -.3, .9, 2.1, 1.35, '#c9574a', '#f2d3a0')
    s.box(-2.2, -.35, 0, .55, .75, .4, s.tex('wood', '#d08a4a', w=.8, h=.13), .03); s.ball(-2.25, -.2, .48, .13, s.mat('coral', .35)); s.box(-2.12, -.5, .4, .16, .16, .16, 'teal', .015, (0, 0, .4)); s.box(-1.72, -.1, 0, .13, .13, .13, 'mustard', .012, (0, 0, .3)); s.box(-1.58, .05, 0, .13, .13, .13, 'mint', .012, (0, 0, -.2)); s.box(-1.66, -.02, .13, .13, .13, .13, 'rose', .012, (0, 0, .7)); s.ball(-.9, .1, .1, .1, s.mat('mustard', .4))
    s.cone(-.1, 1.2, H - .03, .1, .13, .06, 'cream'); s.ball(-.1, 1.2, H - .2, .16, s.mat('#fff1cc', .5, 2.5 if night else .8)); [s.cone(-.1 + .3 * math.cos(i * 1.256), 1.2 + .3 * math.sin(i * 1.256), H - .2, .03, .03, .02, 'mustard') for i in range(0)]
def garden(K, o):   # behind the house: fence y 3.2 with the squirrel, old stone wall left, pond right, tree. grass from thousands of clumps
    s = K; s.box(0, 16, -.3, 90, 46, .3, s.tex('soil', '#8a9a55'), 0); path_ = lambda x, y: abs(x + .4 - .35 * math.sin(y * .9)) < .55; pond = lambda x, y: ((x - 3.0) / 1.45) ** 2 + ((y - 1.4) / .95) ** 2 < 1.12
    s.grass(-6.5, 6.5, -2.6, 3.4, o.get('n', 11000), .12, '#a5c25a', '#dfe58c', skip=lambda x, y: path_(x, y) or pond(x, y)); s.grass(-12, 12, 3.4, 12, 7000, .2, '#a5c25a', '#dfe58c')
    for i in range(26): y = -2.4 + i * .23; s.box(-.4 + .35 * math.sin(y * .9) + s.R.uniform(-.24, .24), y, -.02, s.R.uniform(.38, .55), s.R.uniform(.2, .3), .06, s.tex('stone', '#c9b79a'), .03, (0, 0, s.R.uniform(-.4, .4)), True)
    W = s.tex('wood', '#c08a5a', w=.9, h=.17, turn=1); n = 44
    for i in range(n): x = -6.6 + i * .3; h = 1.12 + .05 * math.sin(i * 1.7); s.box(x, 3.3, 0, .265, .035, h, s.tex('wood', ['#c98f58', '#b57c48', '#d19c66'][i % 3], w=3, h=.31, turn=1), .008, (0, .012 * math.sin(i * 2.9), 0)); s.cone(x, 3.3, h + .045, .15, .0, .1, ['#c98f58', '#b57c48', '#d19c66'][i % 3], (0, 0, pi / 4)) if 0 else None
    [s.box(0, 3.35, z, 13.4, .06, .09, s.tex('wood', '#a8743f', w=2, h=.1), .01) for z in (.3, .86)]
    for r in range(6):   # stone wall on the left with moss
        for i in range(9): s.box(-4.1 + s.R.uniform(-.03, .03), -1.6 + i * .5 + (r % 2) * .25, r * .17, .42, s.R.uniform(.4, .5), .175, s.tex('stone', ['#a59a8e', '#8f8b86', '#b8a78f'][(i * 3 + r) % 3]), .045, (0, 0, s.R.uniform(-.04, .04)), True)
    P = []
    for i in range(o.get('moss', 5200)):
        y = s.R.uniform(-1.85, 2.9); t = s.R.random(); z = 1.03 if t < .55 else s.R.random() ** 1.7 * 1.0; x = s.R.uniform(-4.3, -3.88) if t < .55 else -3.885
        if math.sin(y * 3.1 + z * 4) + math.sin(y * 1.3 - z * 7) > (.0 if t < .55 else .75): P.append((x, y, z, s.R.uniform(.03, .065), s.R.uniform(0, 6.28), (0, 0, 1) if t < .55 else (1, 0, .3)))
    s.scatter(s.tuft(6, .9, .16, 1.3), s.tex('leaf', '#5c7a2c', '#a9b94a'), P, 'moss')
    s.poly([(3 + 1.5 * math.cos(a / 40 * 2 * pi), 1.4 + 1.0 * math.sin(a / 40 * 2 * pi)) for a in range(40)], s.tex('soil', '#6a7a5a'), plane='xy', at=.004); s.poly([(3 + 1.4 * math.cos(a / 40 * 2 * pi), 1.4 + .9 * math.sin(a / 40 * 2 * pi)) for a in range(40)], s.tex('asphalt', '#2f5f6a', wet=1) if 0 else s.mat('#2c6a72', .03, coat=1), plane='xy', at=.01)
    for i in range(30): a = i / 30 * 2 * pi; s.ball(3 + 1.5 * math.cos(a), 1.4 + 1.0 * math.sin(a), .03, (s.R.uniform(.1, .19), s.R.uniform(.1, .16), s.R.uniform(.06, .11)), s.tex('stone', ['#b8a78f', '#a59a8e'][i % 2]), (0, 0, a))
    for x, y, r in ((2.6, 1.6, .16), (2.85, 1.25, .12), (3.6, 1.75, .14)): s.cone(x, y, .02, r, r, .008, '#5f9a4a'); 
    s.ball(2.62, 1.6, .07, (.06, .06, .05), 'rose'); [s.tube([(4.2 + .05 * i, 1.9, 0), (4.22 + .06 * i, 1.9, .5), (4.2 + .1 * i, 1.88, .85)], .008, 'olive') for i in range(-2, 4)]; [s.cone(4.21 + .09 * i, 1.88, .8, .025, .025, .16, 'walnut') for i in range(-2, 4)]
    s.tree(-2.3, 4.9, 4.4); s.tree(4.6, 5.4, 3.8, ('rose', '#e8908f', '#ffc9c2')); s.bush(1.6, 3.95, 2.0); s.bush(-5.2, 3.0, 1.2)
    for i in range(150):
        x, y = s.R.uniform(-3.6, 5.2), s.R.uniform(-2.2, 3.1)
        if path_(x, y) or pond(x, y): continue
        h = s.R.uniform(.12, .22); s.cone(x, y, h / 2, .005, .005, h, 'olive'); s.cone(x, y, h, .035, .035, .012, ['#ffffff', 'mustard', 'rose', '#ffffff'][i % 4]); s.ball(x, y, h + .006, .013, 'mustard' if i % 4 != 1 else 'brick')
    s.box(.9, 2.6, 0, .5, .5, .46, s.tex('wood', '#a8743f', w=.5, h=.12), .02) if o.get('box') else None
def pan(s, x, y, z, c='coral'): s.cone(x, y, z + .08, .17, .18, .16, s.mat(c, .25, coat=1)); s.cone(x, y, z + .158, .165, .165, .006, '#7a2f2a'); [s.box(x + a * .21, y, z + .11, .09, .05, .02, s.tex('metal', '#c8c8d4'), .008) for a in (-1, 1)]
def kitch(K, o):   # the family kitchen: tiled wall, window, stove right, round breakfast table in front. back wall y 3.2
    s = K; s.ceiling = True; W, D = 5.8, 3.2; room(s, W, D, 2.8, s.tex('plaster', '#f0c98a'), s.tex('tile', '#d98b62', '#e8b083', w=.42, h=.42), False, win=(-.7, 1.12, 1.5, 1.2)); T = s.tex('tile', '#e9efe2', '#bfe0d8', w=.15, h=.15, rough=.06)
    s.box(-2.17, D - .012, .92, 1.43, .02, .85, T, 0); s.box(1.47, D - .012, .92, 2.86, .02, .85, T, 0); s.box(-.7, D - .012, .92, 1.52, .02, .16, T, 0)
    CB = s.mat('#4f8f8a', .42); s.box(-.75, 2.88, .08, 4.3, .6, .8, CB, .012); s.box(-.75, 2.9, 0, 4.3, .5, .1, 'ink', 0); s.box(-.75, 2.86, .88, 4.36, .7, .045, s.tex('wood', '#c98f58', w=2, h=.09), .012)
    for i in range(6): x = -2.56 + i * .72; s.box(x, 2.565, .14, .66, .03, .5, '#5fa39c', .01); s.panel(x, 2.55, .19, .54, .4, '#4f8f8a', t=.012); s.box(x, 2.565, .67, .66, .03, .17, '#5fa39c', .01); s.tube([(x - .08, 2.55, .755), (x - .08, 2.515, .755), (x + .08, 2.515, .755), (x + .08, 2.55, .755)], .008, s.tex('metal', '#e2b04a')); s.ball(x + .26, 2.53, .56, .018, s.tex('metal', '#e2b04a'))
    M = s.tex('metal', '#d2d6de'); s.box(-.7, 2.82, .885, .74, .46, .05, M, .02); s.box(-.7, 2.82, .895, .64, .36, .045, '#7f8894', .02); s.tube([(-.7, 3.08, .92), (-.7, 3.08, 1.24), (-.7, 3.0, 1.32), (-.7, 2.88, 1.27), (-.7, 2.87, 1.2)], .017, M); [s.ball(-.7 + a, 3.08, .97, .03, M) for a in (-.13, .13)]
    s.box(1.85, 2.86, 0, .8, .66, .93, s.mat('#f1ead8', .3, coat=1), .025); s.box(1.85, 2.52, .14, .66, .03, .5, s.mat('#3a3346', .08, coat=1), .02); s.tube([(1.56, 2.5, .7), (1.56, 2.46, .7), (2.14, 2.46, .7), (2.14, 2.5, .7)], .012, M); [s.cone(1.58 + i * .18, 2.5, .83, .032, .032, .03, 'coral', (pi / 2, 0, 0)) for i in range(4)]; [s.cone(1.85 + a, 2.86 + b, .94, .1, .1, .014, 'ink') for a in (-.2, .2) for b in (-.15, .15)]; pan(s, 1.65, 2.98, .945); s.cone(2.05, 2.74, .99, .13, .1, .07, s.tex('metal', '#8a8a9a')); s.tube([(2.05, 2.62, 1.0), (2.05, 2.36, 1.04)], .014, 'ink')
    s.box(1.85, 2.92, 1.98, .84, .5, .16, CB, .02); s.box(1.85, 3.0, 2.12, .34, .3, .7, CB, .02)
    s.box(-2.2, 3.0, 1.85, 1.1, .34, .74, CB, .012); [s.box(-2.2 + a * .27, 2.82, 1.89, .5, .025, .66, '#5fa39c', .01) for a in (-1, 1)]; [s.panel(-2.2 + a * .27, 2.805, 1.94, .4, .56, '#4f8f8a', t=.012) for a in (-1, 1)]; [s.ball(-2.2 + a * .06, 2.79, 1.98, .016, s.tex('metal', '#e2b04a')) for a in (-1, 1)]
    WD = s.tex('wood', '#b87a45', w=1.4, h=.12); s.box(.75, 3.06, 1.72, .95, .22, .035, WD, .008); [s.cone(.42 + i * .22, 3.06, 1.82, .075, .075, .17, c) for i, c in enumerate(('mustard', 'coral', '#8fb58a', 'cream'))]; [s.cone(.42 + i * .22, 3.06, 1.915, .078, .078, .025, WD) for i in range(4)]
    s.cone(-1.75, 2.86, 1.02, .1, .085, .2, s.mat('#5f8fb8', .3, coat=1)); s.scatter(s.leafm(), s.tex('leaf', '#4f8a45', '#9ccb62'), s.crown(-1.75, 2.86, 1.24, .15, 0, 0, 80, .16, 2), 'pl'); s.books(-2.55, 2.95, .925, .3); s.cone(.1, 2.9, 1.0, .055, .05, .16, 'coral'); [s.cone(.1 + .02 * i, 2.9, 1.12, .009, .006, .22, WD, (.12 * i, .16 * i, 0)) for i in (-1, 0, 1)]
    [s.curtain(-.7 + a * .72, 3.1, 1.42, .3, .96, s.tex('fabric', '#fff2d8'), 0, 5, .03) for a in (-1, 1)]; s.curtain(-.7, 3.07, 2.14, 1.75, .26, s.tex('fabric', 'coral'), 0, 16, .03); s.tube([(-1.62, 3.08, 2.4), (.22, 3.08, 2.4)], .014, M)
    x, y = -.35, .95; s.cone(x, y, .73, .86, .86, .045, s.tex('wood', '#c07f48', w=1.9, h=.13)); s.cone(x, y, .37, .06, .07, .7, 'walnut'); s.cone(x, y, .03, .4, .26, .06, 'walnut'); s.cone(x, y, .757, .6, .6, .006, s.tex('fabric', '#f6ead2'))
    for a in (.5, 2.4, 4.3): px, py = x + .52 * math.cos(a), y + .5 * math.sin(a); s.cone(px, py, .766, .15, .1, .02, s.mat('#ffffff', .15, coat=1)); s.cone(px, py, .776, .1, .1, .008, s.mat('#ffffff', .15, coat=1)); s.box(px + .02, py, .775, .1, .1, .018, '#d59a55', .008, (0, 0, a))
    if o.get('milk', 1): s.tumbler(x + .22, y - .32, .755, .042, .12, .72, '#fffaf0')
    s.tumbler(x - .3, y - .34, .755, .042, .12, .66, '#ffa63a'); s.cone(x - .02, y + .1, .83, .075, .06, .15, s.mat('teal', .25, coat=1)); s.cone(x + .5, y - .12, .8, .045, .04, .09, s.mat('coral', .3, coat=1)); s.cone(x + .5, y - .12, .842, .04, .04, .004, '#4a2a1c'); s.tube([(x + .54, y - .12, .825), (x + .58, y - .12, .82), (x + .575, y - .12, .785), (x + .54, y - .12, .78)], .007, s.mat('coral', .3, coat=1))
    s.cone(x, .95, 2.18, .28, .06, .2, s.mat('coral', .35, coat=1)); s.cone(x, .95, 2.5, .008, .008, .6, 'ink'); s.ball(x, .95, 2.1, .07, s.mat('#fff0c4', .4, 5)); s.light(x, .95, 2.02, 14, '#ffd9a0', .1)
def bulb(s, x, y, z, c, r=.05, em=14): s.obj(s._b if hasattr(s, '_b') else (s.ball(0, 0, -50, .01, 'ink') and s._b), s.mat(c, .3, em * .32), (x, y, z), (0, 0, 0), (r,) * 3)
def wheel3(s, x, y, zc, r, tilt=0, rot=0, n=12, lit=1, gone=(), cols=C6):   # the Ferris wheel. rim in the x-z plane; tilt leans the whole wheel to one side
    old = set(s.sc.collection.objects); M = s.mat('#f4efe6', .35); B = ['#ffcf5a', '#ff7a5a', '#5fe0d0', '#ff8fc0']
    for q in (-.55, .55):
        for rr, t in ((r, .07), (r * .86, .045), (r * .22, .07)): s.tube([(rr * math.cos(i / 64 * 2 * pi), q, rr * math.sin(i / 64 * 2 * pi)) for i in range(65)], t, M)
        for i in range(n): a = rot + i / n * 2 * pi; s.tube([(0, q * .7, 0), (r * math.cos(a), q, r * math.sin(a))], .035, M); b = a + pi / n; s.tube([(r * math.cos(a), q, r * math.sin(a)), (r * .86 * math.cos(b), q, r * .86 * math.sin(b)), (r * math.cos(a + 2 * pi / n), q, r * math.sin(a + 2 * pi / n))], .025, M)
        if lit:
            for i in range(n * 6): a = i / (n * 6) * 2 * pi; bulb(s, (r + .09) * math.cos(a), q * 1.06, (r + .09) * math.sin(a), B[i // 3 % 4], .075, 12)
            for i in range(n):
                for k in range(2, 9): a = rot + i / n * 2 * pi; bulb(s, r * k / 9.5 * math.cos(a), q * 1.05, r * k / 9.5 * math.sin(a), B[(i + k // 3) % 4], .05, 9)
    s.cone(0, 0, 0, .5, .5, 1.5, s.mat('coral', .3, coat=1), (pi / 2, 0, 0)); star(s, 0, -.8, 0, .55, '#ffd35a', 5)
    for i in range(n):
        if i in gone: continue
        a = rot + i / n * 2 * pi; cx, cz = r * math.cos(a), r * math.sin(a) - .15; c = cols[i % 6]; s.tube([(cx, -.6, cz + .15), (cx, .6, cz + .15)], .05, M); s.box(cx, 0, cz - 1.15, 1.1, .95, .5, s.mat(c, .3, coat=1), .12, soft=True); s.cone(cx, 0, cz - .02, .72, .1, .3, s.mat(c, .3, coat=1)); [s.box(cx + u * .5, v * .42, cz - .7, .05, .05, .6, 'cream', 0) for u in (-1, 1) for v in (-1, 1)]; bulb(s, cx, 0, cz - .28, '#ffe6b0', .09, 30)
    R = [o for o in s.sc.collection.objects if o not in old]; e = bpy.data.objects.new('wheel', None); s.link(e)
    for o in R: o.parent = e
    e.location = (x, y, zc); e.rotation_euler = (0, tilt, 0); L = s.mat('#e9e2d4', .4)
    for q in (-1, 1): [s.tube([(x + a * r * .52, y + q * 1.3, 0), (x, y + q * .85, zc)], .16, L) for a in (-1, 1)]; s.tube([(x - r * .3, y + q * 1.12, zc * .43), (x + r * .3, y + q * 1.12, zc * .43)], .09, L)
def stall(s, x, y, c, k=0, face=0, w=2.3):   # food stall with striped roof, warm light inside
    old = set(s.sc.collection.objects); W = s.tex('wood', '#b87a45', w=1.2, h=.16); s.box(0, 0, 0, w, 1.4, .95, W, .02); s.box(0, -.72, .95, w + .1, .4, .05, s.tex('wood', '#d9a066', w=1.4, h=.1), .01); s.box(0, .66, .9, w, .06, 1.4, s.tex('wood', '#e0a25c', w=1.4, h=.2), 0); [s.box(a * (w / 2 - .04), b, .95, .07, .07, 1.35, 'cream', .01) for a in (-1, 1) for b in (-.64, .64)]
    n = 9
    for i in range(n): q = (i + .5) / n * (w + .4) - (w + .4) / 2; m = s.tex('fabric', c if i % 2 else 'cream'); s.box(q, -.42, 2.42, (w + .4) / n, 1.35, .035, m, .005, (.34, 0, 0)); s.box(q, .5, 2.5, (w + .4) / n, .7, .035, m, .005, (-.4, 0, 0)); s.cone(q, -1.05, 2.12, .5 * (w + .4) / n, .5 * (w + .4) / n, .03, m, (pi / 2, 0, 0))
    for i in range(6): bulb(s, -w / 2 + .1 + i * (w - .2) / 5, -.98, 2.06, '#ffd98a', .045, 16)
    for i in range(5): (s.cone(-w / 2 + .35 + i * .4, -.68, 1.1, .07, .1, .2, C6[(i + k) % 6]), [s.ball(-w / 2 + .35 + i * .4 + .04 * math.cos(j * 2.1), -.68 + .04 * math.sin(j * 2.1), 1.22 + .02 * (j % 2), .045, '#fff2c8') for j in range(4)])
    for o in [o for o in s.sc.collection.objects if o not in old]:
        o.matrix_world = __import__('mathutils').Matrix.Translation((x, y, 0)) @ __import__('mathutils').Matrix.Rotation(face, 4, 'Z') @ o.matrix_basis
    s.light(x - math.sin(-face) * -.3, y - .1, 1.85, 30, '#ffb45e', .25)
def festival(K, o):   # summer festival at night after a shower: wheel at y 15, stalls on both sides, wet ground. looks along +y
    s = K; s.box(0, 14, -.3, 90, 70, .3, s.tex('cobble', '#8a7f8c', '#a89aa2', wet=1, w=.3, h=.22) if o.get('cobble') else s.tex('asphalt', '#6a6478', wet=1), 0)
    wheel3(s, 0, 16, 8.4, 7.2, o.get('tilt', 0), o.get('rot', .13)); s.box(0, 16, 0, 6, 4.4, .5, s.tex('wood', '#a8683c', w=1.6, h=.2), .04); s.box(2.8, 13.6, .5, 1.2, 1.0, 1.9, s.mat('coral', .4), .05); s.box(2.8, 13.08, 1.3, .8, .05, .7, s.mat('#ffe2a0', .4, 3), 0)
    for i in range(5): stall(s, -4.4, 1.6 + i * 3.0, C6[i % 6], i, pi / 2 * .92); stall(s, 4.6, .6 + i * 3.1, C6[(i + 2) % 6], i + 2, -pi / 2 * .92)
    for r, y in enumerate((-.2, 2.6, 5.4, 8.2)):
        P = [(-4.2 + i * .6, y + .1 * math.sin(i), 4.0 - 1.0 * math.sin(i / 14 * pi)) for i in range(15)]; s.tube(P, .012, 'ink'); [bulb(s, a, b, c - .07, ['#ffd27a', '#ff9a7a', '#8fe8d8', '#ffd27a'][(i + r) % 4], .06, 16) for i, (a, b, c) in enumerate(P)]; s.light(-1.4, y, 2.9, 22, '#ffcf80', .4); s.light(1.4, y, 2.9, 22, '#ffcf80', .4); [s.cone(q, y, 2.05, .05, .04, 4.1, 'ink') for q in (-4.25, 4.25)]
    for i in range(16): x = -30 + i * 4; s.box(x, 32 + (i % 3) * 3, 0, 3.4, 3, 5 + (i * 7) % 5, '#3f3a68', .05); [s.box(x + a, 30.45 + (i % 3) * 3, 1.5 + b * 1.4, .5, .05, .7, s.mat('#ffd98a', .4, 3 if (i * 3 + b + int(a * 2)) % 3 else .1), 0) for a in (-.9, 0, .9) for b in range(3)]
    for x, y in ((-9, 11), (9, 12), (-11, 19), (11, 20)): s.tree(x, y, 5)
    s.light(3, 9, 6, 700, '#ffb08a', 1.2); s.light(-5, 10, 11, 600, '#8fd0e8', 1.2)
def metal(s, c='#d2d6de'): return s.tex('metal', c)
def table(s, x, y, w, d, h=.74, c='#b87a45'):
    W = s.tex('wood', c, w=1.8, h=.14); s.box(x, y, h - .05, w, d, .05, W, .015); s.box(x, y, h - .13, w - .16, d - .16, .08, W, .01); [s.box(x + a * (w / 2 - .07), y + b * (d / 2 - .07), 0, .06, .06, h - .05, W, .01) for a in (-1, 1) for b in (-1, 1)]
def plant(s, x, y, z=0, k=1, pot='coral'): s.cone(x, y, z + .16 * k, .13 * k, .18 * k, .32 * k, s.mat(pot, .4)); s.cone(x, y, z + .31 * k, .16 * k, .16 * k, .02 * k, s.tex('soil', '#5a3f30')); s.scatter(s.leafm(), s.tex('leaf', '#4f8a45', '#9ccb62'), s.crown(x, y, z + .62 * k, .26 * k, 0, 0, 130, .2 * k, int(x * 10) % 7), 'pl')
def spuds(s, x, y, z, w, d, n=70, c='#c99a5c'):   # a crate filled with potatoes (or other round things)
    W = s.tex('wood', '#c98f58', w=1, h=.1); [s.box(x, y + a * d / 2, z, w, .025, .2, W, .006) for a in (-1, 1)]; [s.box(x + a * w / 2, y, z, .025, d, .2, W, .006) for a in (-1, 1)]; s.box(x, y, z + .02, w - .04, d - .04, .1, W, 0)
    for i in range(n): a, b = s.R.uniform(-.44, .44), s.R.uniform(-.42, .42); s.ball(x + a * w, y + b * d, z + .19 + .07 * (1 - 2 * max(abs(a), abs(b))) + s.R.uniform(-.02, .03), (s.R.uniform(.045, .06), s.R.uniform(.038, .05), .04), s.tex('stone', c, rough=.8), (s.R.uniform(0, 3), 0, s.R.uniform(0, 3)))
def shelf(s, x, y, w, side=0, seed=0, h=2.0):   # supermarket shelf full of boxes, cans and bottles
    R = s.R; M = metal(s, '#c9ccd6'); C = ['coral', 'mustard', 'teal', 'rose', '#5f8fb8', '#8fb58a', 'cream', 'plum', '#e8703a']; P = (lambda a, b: (x - side * b, y + a)) if side else (lambda a, b: (x + a, y - b)); D = (lambda a, b: (b, a)) if side else (lambda a, b: (a, b))
    s.box(*P(0, -.22), 0, *D(w, .04), h, '#e8e2d4', .01); s.box(*P(0, 0), 0, *D(w, .5), .14, '#5c5566', .01)
    for f in range(4):
        z = .14 + f * .46; s.box(*P(0, 0), z, *D(w, .46), .03, M, .006); s.box(*P(0, .24), z - .03, *D(w, .012), .07, s.mat('#ffd35a' if f % 2 else '#fff6e0', .4), .003); a = -w / 2 + .1
        while a < w / 2 - .1:
            c = C[R.randrange(9)]; kd = R.randrange(3); bw = R.uniform(.11, .19); n = R.randrange(2, 4)
            for i in range(n):
                if a > w / 2 - .1: break
                if kd == 0: s.box(*P(a, .08), z + .03, *D(bw * .94, .18), R.uniform(.26, .3), s.mat(c, .35), .008, (0, 0, R.uniform(-.05, .05))); s.box(*P(a, .175), z + .1, *D(bw * .6, .008), .09, 'cream', 0)
                elif kd == 1: [s.cone(*P(a, .1), z + .1 + j * .135, .06, .06, .13, s.mat(c, .25, coat=1)) for j in range(2)]; s.cone(*P(a, .1), z + .1, .061, .061, .05, 'cream'); bw = .13
                else: s.cone(*P(a, .1), z + .13, .05, .05, .2, s.mat(c, .15, coat=1)); s.cone(*P(a, .1), z + .27, .045, .02, .08, s.mat(c, .15, coat=1)); s.cone(*P(a, .1), z + .33, .022, .022, .03, 'cream'); bw = .115
                a += bw
            a += .02
def shop(K, o):   # grocery store: vegetable stand in front, shelves right and left, shiny tiles. x -4..4, back wall y 7
    s = K; s.box(0, 2, -.1, 8.4, 11, .1, s.tex('tile', '#e8dcc6', '#d3e3da', w=.5, h=.5, rough=.05), 0); W = s.tex('plaster', '#8fc0b8'); s.box(0, 7.1, 0, 8.4, .2, 3.4, W, 0); [s.box(a * 4.25, 2, 0, .2, 11, 3.4, W, 0) for a in (-1, 1)]; s.box(0, 2, 3.4, 8.6, 11, .1, '#f3ead6', 0)
    for y in (-1, 1.6, 4.2): [(s.box(a, y, 3.32, .3, 1.7, .06, s.mat('#fff3d6', .3, 5), .01), s.light(a, y, 3.1, 55, '#ffe8c4', .5)) for a in (-2, 2)]
    [shelf(s, a * 3.75, y, 2.3, a) for a in (-1, 1) for y in (.2, 2.7, 5.2)]; [shelf(s, a * 1.05, 6.7, 2.0) for a in (-1, 1)]; [shelf(s, a, 4.6, 1.9) for a in (-1.2, 1.2)]
    s.box(0, 6.95, 2.3, 4.6, .06, .55, s.mat('coral', .4), .03); [s.box(-1.9 + i * .76, 6.9, 2.42, .5, .04, .3, C6[(i + 1) % 6], .04) for i in range(6)]
    G = s.tex('wood', '#a8743f', w=1.4, h=.16); s.box(0, 1.75, 0, 3.7, 1.0, .55, G, .02); s.box(0, 2.05, .55, 3.7, .5, .3, G, .02)
    for i in range(3): x = -1.2 + i * 1.2; spuds(s, x, 1.5, .56, 1.1, .46, 60, ['#c99a5c', '#b8804e', '#d6b070'][i]); spuds(s, x, 2.05, .86, 1.1, .44, 44, ['#e0513a', '#ff9a3c', '#7fae4a'][i]); s.box(x, 1.24, .62, .34, .02, .17, '#fff6e0', .01, (-.1, 0, 0))
    s.awning(0, 2.55, 2.5, 3.9, 'teal'); [s.box(a * 1.85, 2.5, 0, .07, .07, 2.6, 'cream', .01) for a in (-1, 1)]
    for i in range(4): s.box(-2.55, -.2 + i * .0, .0, .01, .01, .01, 'ink', 0) if 0 else None
def sofa(s, x, y, w, c):   # faces the camera (-y)
    F = s.tex('fabric', c); s.box(x, y, .12, w, .9, .3, F, .08, soft=True); s.box(x, y + .4, .2, w, .28, .8, F, .12, (-.1, 0, 0), True); [s.box(x + a * (w / 2 - .02), y, .12, .26, .92, .56, F, .11, soft=True) for a in (-1, 1)]; [s.box(x + (i - .5) * (w - .34) / 2 * 1, y - .06, .4, (w - .34) / 2 - .02, .74, .17, F, .07, soft=True) for i in (0, 1)]; [s.cone(x + a * (w / 2 - .1), y + b * .36, .06, .025, .035, .12, 'walnut') for a in (-1, 1) for b in (-1, 1)]
def living2(K, o):   # family living room at the time of the clones: sofa facing the TV (behind the camera), stairs left, window right
    s = K; s.ceiling = True; W, D = 6.4, 3.4; room(s, W, D, 2.9, s.tex('plaster', '#7fae9f'), s.tex('wood', '#a8683c', w=1.6, h=.14), False, win=(1.65, 1.0, 1.7, 1.4)); s.box(0, D - .03, .85, W, .08, .06, 'cream', .012)
    for i in range(21): s.box(-W / 2 + .16 + i * .31, D - .02, .16, .27, .03, .66, '#6b9a8c', .01) if abs(-W / 2 + .16 + i * .31 - 9) > 1 else None
    rug(s, 0, .7, 3.4, 2.2, '#c9574a', '#f2c98a'); sofa(s, -.1, 1.7, 2.5, '#e0a03a'); s.pillow(-.95, 1.6, .75, .42, .36, .16, s.tex('fabric', 'coral'), (1.1, 0, .2)); s.pillow(.8, 1.62, .75, .42, .36, .16, s.tex('fabric', 'teal'), (1.1, 0, -.25))
    table(s, 0, .15, 1.15, .55, .4); s.cone(-.3, .15, .43, .15, .1, .06, s.mat('teal', .3, coat=1)); [s.ball(-.3 + .06 * math.cos(i * 1.3), .15 + .06 * math.sin(i * 1.3), .47, .03, '#fff2c8') for i in range(6)]; s.books(.12, .2, .4, .3, side=0) if 0 else s.box(.28, .16, .4, .3, .2, .03, 'coral', .005, (0, 0, .3)); s.box(.28, .16, .43, .26, .19, .03, 'mustard', .005, (0, 0, .1))
    for i in range(8): s.box(-2.62, 1.0 + i * .28, 0, 1.0, .3, .18 * (i + 1), s.tex('wood', '#c98f58', w=1.2, h=.18), .01); s.box(-2.62, .99 + i * .28, .18 * (i + 1), .7, .3, .012, s.tex('fabric', 'coral'), .004); s.cone(-2.1, 1.0 + i * .28, .18 * (i + 1) + .4, .018, .018, .8, 'cream')
    s.tube([(-2.1, .9, .98), (-2.1, 3.1, 2.42)], .035, s.tex('wood', '#8a5230')); frame(s, -1.1, D, 1.5, .6, .75, s.tex('wood', '#8a5230', w=1, h=.1), '#f2c98a'); frame(s, -.35, D, 1.62, .5, .5, 'cream', '#7fb0c8'); frame(s, .3, D, 1.42, .42, .6, 'mustard', '#e8908f')
    [s.curtain(1.65 + a * .98, 3.28, .5, .42, 2.05, s.tex('fabric', '#e8703a'), 0, 6) for a in (-1, 1)]; plant(s, 2.75, 2.7, 0, 1.25, 'mustard'); s.cone(1.55, 2.0, .7, .02, .02, 1.4, metal(s, '#e2b04a')); s.cone(1.55, 2.0, .02, .16, .14, .04, metal(s, '#e2b04a')); s.cone(1.55, 2.0, 1.52, .24, .15, .3, s.mat('#ffe3a6', .7, 2)); s.light(1.55, 2.0, 1.45, 14, r=.1)
    s.cone(2.5, .2, .3, .3, .36, .6, s.tex('fabric', '#d8b07a')); [s.ball(2.5 + s.R.uniform(-.2, .2), .2 + s.R.uniform(-.2, .2), .62 + s.R.uniform(-.04, .1), (.15, .13, .08), s.tex('fabric', c)) for c in ('coral', 'cream', 'teal', 'mustard', 'rose', 'cream')]
def classr(K, o):   # classroom: chalk board, teacher's desk, windows left, desks in front
    s = K; s.ceiling = True; W, D = 7.4, 3.6; room(s, W, D, 3.1, s.tex('plaster', '#f0d2a0'), s.tex('wood', '#b5713f', w=1.2, h=.12), False, win=('L', .6, 1.0, 3.0, 1.6)); s.box(0, D - .02, .16, W, .03, .85, s.mat('#5f9a94', .4), 0); s.box(0, D - .03, 1.0, W, .05, .05, 'cream', .01)
    WD = s.tex('wood', '#c98f58', w=1.5, h=.1); s.box(.2, D - .04, 1.12, 3.5, .06, 1.4, WD, .02); s.box(.2, D - .08, 1.2, 3.34, .04, 1.24, s.tex('plaster', '#2f6a58'), 0); s.box(.2, D - .14, 1.1, 3.3, .14, .04, WD, .01); [s.cone(-.6 + i * .22, D - .15, 1.155, .012, .012, .09, c, (0, pi / 2, .3 * i)) for i, c in enumerate(('#ffffff', 'mustard', 'rose'))]
    ch = s.mat('#fff8ea', .9, .25)
    for cx, k in ((-.75, 3), (.25, 4), (1.2, 2)):
        s.tube([(cx + .34 * math.cos(i / 24 * 2 * pi), D - .11, 1.86 + .34 * math.sin(i / 24 * 2 * pi)) for i in range(25)], .012, ch); [s.tube([(cx, D - .11, 1.86), (cx + .34 * math.cos(pi / 2 + i / k * 2 * pi), D - .11, 1.86 + .34 * math.sin(pi / 2 + i / k * 2 * pi))], .01, ch) for i in range(k)]
    [s.tube([(a - .05, D - .11, 1.4), (a + .1, D - .11, 1.4)], .01, ch) for a in (-.78, .22, 1.17)]
    table(s, 1.55, 2.6, 1.5, .65, .78, '#a8683c'); s.box(1.55, 2.3, .2, 1.36, .03, .5, s.tex('wood', '#a8683c', w=1.8, h=.14), .01); s.books(1.95, 2.7, .78, .34); s.ball(1.1, 2.55, .85, .07, s.mat('#d8362e', .2, coat=1)); s.cone(1.1, 2.55, .94, .006, .006, .06, 'walnut'); s.ball(2.9, 2.9, 1.42, .24, s.mat('#4f9ab8', .25, coat=1)); s.cone(2.9, 2.9, 1.1, .16, .03, .1, 'walnut'); s.box(2.9, 2.95, 0, .9, .5, 1.05, s.tex('wood', '#c98f58', w=1, h=.2), .02)
    for r, y in enumerate((.9, -.35)):
        for i in range(4):
            x = -2.5 + i * 1.45
            if o.get('free') and abs(x) < 1 and r: continue
            table(s, x, y, 1.0, .5, .64, '#d9a066'); s.box(x + .2, y, .64, .26, .2, .02, '#fffdf6', 0, (0, 0, .2)); s.cone(x - .2, y, .655, .012, .012, .16, C6[(i + r) % 6], (pi / 2, 0, .7)); s.box(x, y - .55, .36, .4, .38, .03, s.mat(C6[(i * 2 + r) % 6], .4), .02); s.box(x, y - .74, .5, .4, .03, .3, s.mat(C6[(i * 2 + r) % 6], .4), .02); [s.cone(x + a * .17, y - .55 + b * .16, .18, .012, .012, .36, metal(s)) for a in (-1, 1) for b in (-1, 1)]
    for i in range(5): frame(s, -3.3 + (i % 2) * .62 if i < 4 else 2.9, D, 1.2 + (i // 2) * .62 if i < 4 else 1.95, .5, .48, 'cream', ['#ffd06a', '#7fc0b0', '#f09a8a', '#8fa8e0', '#ffe2a6'][i])
    if o.get('rev'): s.box(0, -3.0, 0, W, .15, 3.1, s.tex('plaster', '#8fc0b0'), 0); s.box(0, -2.9, .16, W, .03, .85, s.mat('#e8a45a', .4), 0); s.box(0, -2.88, 1.0, W, .05, .05, 'cream', .01); s.box(0, -2.88, 1.75, 5.6, .06, .12, WD, .01); [(s.ball(-2.6 + i * .4, -2.8, 1.76, .035, C6[i % 6]), s.box(-2.6 + i * .4, -2.74, 1.18, .3, .14, .52, s.tex('fabric', C6[(i * 5 + 1) % 6]), .06, soft=True)) for i in range(14) if i % 3 != 1]; [frame(s, -2.4 + i * .8, -2.86, 2.1, .56, .6, 'cream', ['#ffd06a', '#7fc0b0', '#f09a8a', '#8fa8e0'][i % 4]) for i in range(7)]
    s.cone(-2.0, D - .06, 2.62, .24, .24, .06, 'cream', (pi / 2, 0, 0)); s.cone(-2.0, D - .1, 2.62, .2, .2, .02, '#fffdf6', (pi / 2, 0, 0)); s.tube([(-2.0, D - .12, 2.62), (-2.0, D - .12, 2.76)], .008, 'ink'); s.tube([(-2.0, D - .12, 2.62), (-1.9, D - .12, 2.58)], .008, 'ink')
def lunch(K, o):   # school canteen: long table in front, windows at the back
    s = K; s.ceiling = True; W, D = 9, 5.4; room(s, W, D, 3.3, s.tex('plaster', '#e8b07a'), s.tex('tile', '#d8e3d2', '#b9d0cc', w=.45, h=.45, rough=.08), False, win=(0, 1.1, 5.0, 1.6)); s.box(0, D - .02, .16, W, .03, .8, s.tex('tile', '#5f9a94', w=.2, h=.2), 0); s.box(0, 9, 0, 40, .2, .01, 'ink', 0) if 0 else None
    for y, n in ((1.1, 1), (3.4, 2)):
        for x in ((0,) if n == 1 else (-2.2, 2.2)):
            table(s, x, y, 2.6 if n == 1 else 3.4, .8, .72, '#d9a066'); [s.box(x, y + a * .72, .4, 2.5 if n == 1 else 3.3, .3, .05, s.mat('coral', .4), .02) for a in ((1,) if n == 1 else (-1, 1))]
            for i in range(2 if n == 1 else 3): q = x - .6 + i * 1.2 - (0 if n == 1 else .6); s.box(q, y - .1, .725, .5, .36, .025, s.mat(C6[(i + n) % 6], .3, coat=1), .02); s.cone(q - .1, y - .1, .765, .12, .09, .025, s.mat('#ffffff', .15, coat=1)); [s.box(q - .1 + .05 * math.cos(j * 2), y - .1 + .05 * math.sin(j * 2), .775, .06, .045, .035, s.tex('soil', '#d89a45'), .012, (0, 0, j)) for j in range(5)]; s.tumbler(q + .16, y - .05, .75, .035, .1, .7, '#ff9a3c')
    s.box(3.5, 3.6, 0, 1.4, 2.4, 1.0, s.mat('teal', .4), .03); s.box(3.5, 3.6, 1.0, 1.5, 2.5, .05, metal(s), .01); [s.light(a, 2, 2.9, 30, '#ffe0b0', .3) for a in (-2.4, 0, 2.4)]; [(s.cone(a, 1.8, 2.75, .3, .08, .22, s.mat('coral', .35, coat=1)), s.cone(a, 1.8, 3.05, .008, .008, .5, 'ink'), s.ball(a, 1.8, 2.66, .08, s.mat('#fff0c4', .4, 5))) for a in (-2.4, 0, 2.4)]; plant(s, -4, 4.9, 0, 1.4); [s.poly([(-4.4 + i * .5, 3.15), (-4.0 + i * .5, 3.15), (-4.2 + i * .5, 2.86)], C6[i % 6], .01, at=D - .1) for i in range(18)]
def bath(K, o):   # the bathroom with the tired toilet
    s = K; s.ceiling = True; W, D = 3.4, 2.4; room(s, W, D, 2.7, s.tex('plaster', '#f0b8a0'), s.tex('tile', '#f2ead8', '#5f8f94', w=.2, h=.2, rough=.05), False, win=(.75, 1.35, .7, .8)); T = s.tex('tile', '#8fcabf', '#6fb0a8', w=.16, h=.16, rough=.05); s.box(0, D - .015, .16, W, .03, 1.05, T, 0); [s.box(a * (W / 2 - .015), .4, .16, .03, 4, 1.05, T, 0) for a in (-1, 1)]; s.box(0, D - .03, 1.2, W, .05, .04, 'cream', .01)
    P = s.mat('#fffaf2', .08, coat=1); x, y = -.35, 1.75; s.cone(x, y, .2, .17, .22, .4, P); s.ball(x, y - .06, .42, (.27, .34, .16), P); s.cone(x, y - .06, .53, .26, .26, .05, s.mat('#e9dcc6', .3, coat=1)); s.box(x, y + .2, .56, .48, .06, .5, s.mat('#e9dcc6', .3, coat=1), .1, (-.12, 0, 0), True); s.box(x, y + .46, .5, .56, .22, .5, P, .05, soft=True); s.box(x, y + .46, 1.0, .6, .26, .05, P, .02); s.cone(x + .12, y + .46, 1.06, .03, .03, .02, metal(s))
    s.cone(x + .55, D - .1, .78, .06, .06, .13, '#fffdf6', (0, pi / 2, 0)); s.box(1.1, 1.9, .0, .7, .5, .74, s.mat('#4f8f8a', .4), .02); s.box(1.1, 1.88, .74, .8, .56, .06, P, .02); s.ball(1.1, 1.85, .8, (.27, .19, .07), P); s.tube([(1.1, 2.1, .8), (1.1, 2.1, 1.0), (1.1, 1.95, 1.02)], .018, metal(s)); s.box(-1.2, 1.2, .0, .8, .55, .012, s.tex('fabric', 'coral'), .005); [s.ball(1.3 + i * .09, 2.0, .84, .035, C6[i]) for i in range(2)]; s.light(0, .8, 2.4, 26, '#ffe0b4', .25)
def fencew(s, x0, x1, y, c='#fff8ea'):
    W = s.tex('wood', c, w=2, h=.3, turn=1); [(s.box(x0 + i * .16, y, .06, .1, .03, .72, W, .008), s.cone(x0 + i * .16, y, .81, .07, 0, .07, W, (0, 0, pi / 4))) for i in range(int((x1 - x0) / .16) + 1)]; [s.box((x0 + x1) / 2, y + .03, z, x1 - x0, .03, .07, W, .006) for z in (.22, .58)]
def yards(K, o):   # Mr. Pickett's garden next door: house at the back, apple tree (hole in it) in the middle, white fence in front; seen from Pip's window or from the lawn
    s = K; s.box(0, 14, -.3, 90, 60, .3, s.tex('soil', '#8a9a55'), 0); s.grass(-9, 9, -2, 8, 11000, .11, '#a5c25a', '#dfe58c', skip=lambda x, y: abs(x - 3.4) < .6); B = s.tex('brick', '#c9785a'); s.box(3.0, 11, 0, 7, 5, 4.4, B, .02); s.box(3.0, 11, 4.4, 7.4, 5.4, .2, 'cream', .03)
    for q in (-1, 1): s.box(3.0, 11 + q * 1.42, 5.35, 7.6, 3.4, .16, s.tex('tile', '#8a4a40', '#a85a4a', w=.3, h=.2, rough=.5), .02, (q * -.72, 0, 0))
    s.poly([(-.5, 4.6), (6.5, 4.6), (3, 6.4)], B, .1, at=8.7) if 0 else None
    for x in (.8, 5.2): s.window(x, 8.48, 1.1, 1.1, 1.4, box='teal'); s.window(x, 8.48, 2.95, .9, 1.0)
    s.door(3.2, 8.48, .02, 'teal'); [s.box(3.4, -1.8 + i * .72, -.02, .9, .62, .06, s.tex('stone', '#c9b79a'), .04, (0, 0, s.R.uniform(-.08, .08)), True) for i in range(14)]; fencew(s, -8, 8, -2.2) if not o.get('open') else None; fencew(s, -8, -8, 0); s.box(-7.5, 3, 0, .06, 10, .9, '#fff8ea', 0)
    s.tree(-1.6, 4.4, 4.2, ('#6f9a45', '#8fb85a', '#b9d070')); [s.ball(-1.6 + 1.15 * math.cos(i * 2.4) * s.R.uniform(.7, 1.1), 4.4 - abs(math.sin(i * 2.4)) * 1.1, 2.7 + s.R.uniform(-.6, 1.1), .085, s.mat('#e0342a', .2, coat=1)) for i in range(26)]; [s.ball(-1.6 + s.R.uniform(-1.6, 1.6), 3.6 + s.R.uniform(-1, 1), .1, .08, s.mat('#e0342a', .2, coat=1)) for i in range(9)]
    s.tree(-6.6, 9, 5); s.tree(8.6, 7, 4.4, ('rose', '#e8908f', '#ffc9c2')); s.bush(.2, 7.9, 2.2); s.bush(5.6, 7.9, 1.6)
    for i in range(90): x, y = s.R.uniform(-6, 7), 7.0 + s.R.uniform(-.5, .6); h = s.R.uniform(.18, .34); s.cone(x, y, h / 2, .006, .006, h, 'olive'); s.cone(x, y, h, .05, .05, .02, ['coral', 'mustard', 'rose', '#ffffff'][i % 4])
    s.box(5.9, 4.6, .4, 1.3, .4, .05, s.tex('wood', '#b87a45', w=1, h=.1), .01); [s.box(5.9 + a * .55, 4.6, 0, .06, .36, .4, 'walnut', .01) for a in (-1, 1)]; s.box(5.9, 4.8, .55, 1.3, .05, .35, s.tex('wood', '#b87a45', w=1, h=.1), .01)
def attic2(K, o):   # Nana's attic: slanted roof, round window, wooden box full of notebooks at (0, 1.5)
    s = K; W, D = 5.4, 3.8; WD = s.tex('wood', '#9a6238', w=2.2, h=.18, turn=1); s.box(0, .5, -.1, W, 7, .1, s.tex('wood', '#b5713f', w=2, h=.18), 0); BM = s.tex('wood', '#6f4228', w=2, h=.2)
    for q in (-1, 1): s.box(q * 1.95, .5, 1.9, 2.75, 7, .08, s.tex('wood', '#a86c40', w=2.2, h=.2, turn=0), 0, (0, q * .85, 0)); s.box(q * (W / 2 + .05), .5, 0, .1, 7, 1.0, WD, 0); [s.box(q * 1.9, -2.4 + i * 1.05, 1.82, 2.75, .12, .14, BM, .02, (0, q * .85, 0)) for i in range(7)]
    n = 40; R0, cz = .52, 2.0; P = [(R0 * math.cos(i / n * 2 * pi), cz + R0 * math.sin(i / n * 2 * pi)) for i in range(n)]; O = lambda a: (lambda t: (math.cos(a) * t, cz + math.sin(a) * t))(min(3.0 / max(1e-3, abs(math.cos(a))), 2.4 / max(1e-3, abs(math.sin(a)))))
    for i in range(n): a, b = i / n * 2 * pi, (i + 1) / n * 2 * pi; s.poly([P[i], P[(i + 1) % n], O(b), O(a)], WD, .08, at=D)
    s.tube([(x, D - .05, z) for x, z in P + P[:1]], .05, 'cream'); s.box(0, D - .03, cz - R0, .05, .05, 2 * R0, 'cream', .005); s.box(0, D - .03, cz - .025, 2 * R0, .05, .05, 'cream', .005)
    s.box(0, 1.55, 0, 1.15, .72, .52, s.tex('wood', '#c08448', w=1.2, h=.17), .02); [s.box(a * .5, 1.18, .02, .09, .03, .5, metal(s, '#c79a4a'), .006) for a in (-1, 1)]; s.box(0, 1.17, .34, .16, .04, .14, metal(s, '#e2b04a'), .01); s.box(0, 2.0, .62, 1.15, .06, .62, s.tex('wood', '#c08448', w=1.2, h=.17), .02, (-.25, 0, 0)) if not o.get('shut') else s.box(0, 1.55, .52, 1.2, .77, .1, s.tex('wood', '#c08448', w=1.2, h=.17), .03)
    C = ['#3f7de0', 'coral', '#6fa35a', 'mustard', '#8a5ac0', 'teal', 'rose', 'brick']; [s.box(-.44 + i * .063, 1.55 + s.R.uniform(-.05, .05), .36 + s.R.uniform(0, .06), .05, .44, .3, C[i % 8], .006, (0, s.R.uniform(-.08, .08), 0)) for i in range(15)] if not o.get('shut') else None
    for i, (x, y) in enumerate(((-.95, 1.2), (.98, 1.35), (-1.15, 1.75), (1.3, 1.9))): [s.box(x, y, k * .045, .34, .42, .042, C[(i * 3 + k) % 8], .006, (0, 0, s.R.uniform(-.5, .5))) for k in range(5 + i * 2)]
    for x, y, w, h in ((-2.0, 2.9, .8, .6), (-1.35, 3.2, .6, .45), (-2.05, 2.8, .5, .4), (1.9, 3.0, .75, .7), (2.1, 1.7, .6, .5), (-2.2, .9, .6, .5)): s.box(x, y, .6 if (x, w) == (-2.05, .5) else 0, w, .55, h, s.tex('wood', '#d0a36c', w=9, h=9), .015, (0, 0, s.R.uniform(-.2, .2))); s.box(x, y, (.6 if (x, w) == (-2.05, .5) else 0) + h, w * .2, .57, .004, 'cream', 0)
    s.cone(1.15, 3.1, .6, .2, .26, .5, s.mat('mustard', .4)) if 0 else None; s.ball(1.95, 2.95, .92, .2, s.mat('#4f9ab8', .3, coat=1)); s.box(1.2, 3.3, 0, .5, .4, .9, s.tex('wood', '#8a5230', w=.6, h=.2), .02); s.cone(1.2, 3.25, 1.0, .12, .14, .03, 'coral'); dino(s, -1.35, 3.1, .46, 1, '#6fa35a'); rug(s, 0, .7, 2.3, 1.5, '#8a3f5a', '#e8b07a')
    s.tube([(0, 1.0, 3.2), (.02, 1.0, 2.75)], .008, 'ink'); s.ball(.02, 1.0, 2.68, .075, s.mat('#ffe2a0', .3, 9)); s.light(.02, 1.0, 2.58, 60, '#ffc980', .08); s.light(-1.2, -.8, 1.9, 18, '#ffb870', .5)
def garage(K, o):   # Dad's garage, evening light through the open door on the left; car in the middle (no car with opts.nocar), workbench at the back
    s = K; s.ceiling = True; W, D = 7, 4.4; room(s, W, D, 3.0, s.tex('brick', '#c98a68'), s.tex('asphalt', '#9a93a0'), False, win=('L', 1.6, .02, 3.0, 2.4)); B = s.tex('wood', '#a8683c', w=1.6, h=.14); s.box(1.0, 4.0, .86, 3.8, .7, .08, B, .015); [s.box(1.0 + a * 1.75, 4.0, 0, .12, .6, .86, B, .01) for a in (-1, 0, 1)]; s.box(1.0, 4.05, .3, 3.6, .5, .04, B, .01)
    s.box(1.0, 4.36, 1.2, 3.6, .04, 1.3, s.tex('wood', '#d9a066', w=9, h=9), .01); M = metal(s)
    for i in range(9): x = -.6 + i * .4; t = i % 4; (s.box(x, 4.3, 1.75, .05, .03, .4, s.mat('coral', .4), .01), s.box(x, 4.28, 2.1, .22, .06, .09, M, .01)) if t == 0 else (s.cone(x, 4.3, 1.9, .015, .015, .36, M), s.cone(x, 4.3, 2.14, .035, .035, .2, s.mat('mustard', .4))) if t == 1 else (s.box(x, 4.3, 1.7, .06, .02, .42, M, .01), s.cone(x, 4.3, 2.14, .07, .07, .03, M, (pi / 2, 0, 0))) if t == 2 else s.poly([(x - .05, 1.75), (x + .06, 1.75), (x + .14, 2.2), (x - .13, 2.2)], M, .01, at=4.3)
    for i in range(7): s.cone(-.5 + i * .32, 4.05, 1.02, .07, .07, .16, C6[i % 6]); s.cone(-.5 + i * .32, 4.05, 1.11, .072, .072, .03, M)
    s.box(2.3, 3.95, .94, .5, .28, .22, s.mat('#d8362e', .3, coat=1), .03); s.tube([(2.15, 3.95, 1.16), (2.15, 3.95, 1.26), (2.45, 3.95, 1.26), (2.45, 3.95, 1.16)], .015, M)
    if not o.get('nocar'): s.car(o.get('cx', .3), 2.0, '#4fa8c0', pi / 2, z=o.get('cz', 0))
    for i in range(4): s.cone(-2.9, 3.7, .13 + i * .22, .34, .34, .21, '#3a2f3a'); s.cone(-2.9, 3.7, .13 + i * .22, .2, .2, .215, '#8a8496')
    [s.box(3.1, 1.6 + i * .7, 0, .6, .6, .5 + .1 * i, s.tex('wood', '#d0a36c', w=9, h=9), .015) for i in range(3)]; s.tube([(3.35, -.2, 0), (3.35, .4, 2.3)], .03, B); s.tube([(3.35, .15, 0), (3.35, .75, 2.3)], .03, B); [s.tube([(3.35, -.15 + i * .1, .25 + i * .36), (3.35, .2 + i * .1, .25 + i * .36)], .02, B) for i in range(6)]
    for a in (-1.4, 1.4): s.box(a, 1.8, 2.9, .9, .14, .06, s.mat('#fff0c8', .3, 7), .02); s.light(a, 1.8, 2.75, 40, '#ffdba0', .3)
def lights_far(s, y0=26, n=26, z=0, day=0):   # rows of houses with lit windows
    for i in range(n):
        x = (i - n / 2) * 4.4 + s.R.uniform(-.6, .6); y = y0 + (i * 7 % 5) * 5; h = 4 + (i * 5) % 7 * 1.3; s.box(x, y, z, 3.8, 3.6, h, s.tex('plaster', ['#5a4a7a', '#4a4478', '#6a4f78'][i % 3] if not day else ['#e8b07a', '#d98a6a', '#f0d2a0', '#8fb5a8'][i % 4]), .05)
        for a in (-1.2, 0, 1.2):
            for b in range(int(h / 1.4)): s.box(x + a, y - 1.82, z + .5 + b * 1.35, .6, .05, .8, s.mat('#ffd38a', .4, 3.4) if s.R.random() < .62 and not day else s.mat('#7fb0c0' if day else '#3a3560', .2, coat=1), 0)
def cityq(K, o):   # a whole town from above: streets every 12 m, houses with real roofs, trees, lamps. opts.night
    s = K; N = o.get('night'); R = s.R; s.box(0, 60, -.3, 300, 300, .3, s.tex('asphalt', '#4a4668' if N else '#8a8290', wet=1 if N else 0), 0); n = o.get('n', 6)
    WL = [s.tex('plaster', c) for c in ('#f0c98a', '#e8957a', '#8fc0b0', '#f2ead2', '#d9a0a8', '#a8b8d8')]; RF = [s.tex('tile', c, d, w=.5, h=.35, rough=.5) for c, d in (('#b8543c', '#d0705a'), ('#6a4a68', '#86608a'), ('#3f7a80', '#5a9aa0'))]; G = s.tex('soil', '#6f8a4a'); lit = s.mat('#ffd38a', .4, 5); dk = s.mat('#5fa0b0' if not N else '#3a3560', .15, coat=1); lm = s.mat('#ffdf9a', .3, 26 if N else .6)
    for i in range(-n, n + 1):
        for j in range(-2, 2 * n - 2):
            bx, by = i * 14, j * 14 + 6; s.box(bx, by, 0, 10.6, 10.6, .14, s.tex('cobble', '#c9b9a8', w=.6, h=.6), .05)
            if (i * 5 + j * 3) % 7 == 3: s.box(bx, by, .14, 9.6, 9.6, .06, G, .02); [s.tree(bx + R.uniform(-3.6, 3.6), by + R.uniform(-3.6, 3.6), R.uniform(3, 4.6)) for _ in range(4)]; continue
            for a in (-1, 1):
                for b in (-1, 1):
                    x, y = bx + a * 2.6, by + b * 2.6; w = 4.4; h = R.uniform(3.6, 5.4) + (R.uniform(3, 9) if R.random() < .22 else 0); k = R.randrange(6); s.box(x, y, .14, w, w, h, WL[k], .04); s.box(x, y, h + .1, w + .3, w + .3, .16, 'cream', .02)
                    if h < 6: ax = R.random() < .5; [s.box(x + (q * 1.18 if ax else 0), y + (0 if ax else q * 1.18), h + .9, 2.9 if ax else w + .4, w + .4 if ax else 2.9, .14, RF[k % 3], .02, (0, q * .68, 0) if ax else (-q * .68, 0, 0)) for q in (-1, 1)]
                    else: s.box(x + .8, y, h + .2, 1.4, 1.4, .9, 'slate', .04)
                    for f in range(int((h - .6) / 1.7)):
                        for q in (-1.2, 1.2):
                            for sx, sy in ((q, -w / 2 - .02), (-w / 2 - .02, q), (w / 2 + .02, q)): v = abs(sy) > abs(sx); s.box(x + sx, y + sy, .9 + f * 1.7, .9 if v else .06, .06 if v else .9, 1.0, lit if N and R.random() < .55 else dk, 0)
            if o.get('lamps', 1): [(s.cone(bx + a * 5.1, by + b * 5.1, 1.5, .05, .04, 3, 'ink'), s.ball(bx + a * 5.1, by + b * 5.1, 3.1, .17, lm)) for a in (-1, 1) for b in (-1, 1)]
    for i in range(int(n * 5)): x = R.randrange(-n, n) * 14 + 7; s.car(x + R.choice((-1, 1)) * .95, R.uniform(-20, 14 * n * 1.5), C6[i % 6], pi if i % 2 else 0, z=0)
    if N: [s.light(i * 14 + 7, j * 14 + 13, 5, 420, '#ffb870', 1) for i in range(-3, 3) for j in range(-1, 5)]
def cabin(K, o):   # inside the blue Ferris wheel cabin, high over the town at night. Bench along the back (y .75), open sides. opts.glow = golden light inside
    s = K; g = o.get('glow'); B = s.tex('metal', '#4a8ad8', rough=.35); C = s.mat('#3f7fd0', .3, coat=1); W, D = 2.5, .95; s.box(0, 0, -.1, W, 2.2, .1, s.tex('wood', '#a8683c', w=1.2, h=.12), .02)
    for a in (-1, 1): s.box(a * W / 2, 0, 0, .08, 2.2, .86, C, .03); s.box(a * W / 2, 0, .84, .13, 2.24, .08, 'cream', .03); [s.box(a * W / 2, b, .86, .07, .07, 1.5, 'cream', .015) for b in (-1.05, D)]; [s.ball(a * (W / 2 - .05), -.8 + i * .36, .7, .025, metal(s, '#e2b04a')) for i in range(6)]
    s.box(0, D + .02, 0, W, .08, .86, C, .03); s.box(0, D + .02, .84, W + .1, .13, .08, 'cream', .03); s.box(0, D - .3, .36, W - .16, .5, .09, s.tex('fabric', 'coral'), .04, soft=True); s.box(0, D - .3, 0, W - .16, .46, .36, C, .02); s.box(0, D - .1, .46, W - .16, .1, .36, s.tex('fabric', 'coral'), .04, (-.1, 0, 0), True); s.box(0, 0, 2.34, W + .2, 2.4, .1, C, .04)
    for i in range(9): q = -1.2 + i * .3; (bulb(s, q, D + .06, 2.28, '#ffcf70', .035, 16)); bulb(s, -W / 2, -1 + i * .24, 2.28, '#ff9a7a', .03, 14); bulb(s, W / 2, -1 + i * .24, 2.28, '#8fe8d8', .03, 14)
    s.light(0, -.1, 2.15, 60 if g else 13, '#ffd070' if g else '#ffc98a', .25); M = s.mat('#f4efe6', .35); s.tube([(0, 0, 2.4), (0, 0, 3.4)], .07, M)
    if not o.get('nowheel'): s.tube([(-9, 4.6, 5.2), (0, 4.3, 3.0), (9, 4.6, 4.2)], .1, M); [bulb(s, -8.4 + i * .7, 4.4, 5.05 - 2.1 * (1 - abs(-8.4 + i * .7) / 9) + (0 if i < 12 else -.8 * (i - 12) / 12), ['#ffcf5a', '#ff7a5a', '#5fe0d0'][i % 3], .06, 12) for i in range(25)]
    for i in range(300):   # the town far below, taller towards the horizon
        a, r = s.R.uniform(-1.0, 1.0), 14 + 76 * s.R.random() ** .8; x, y = r * math.sin(a), r * math.cos(a); h = s.R.uniform(2, 5) + r * s.R.uniform(.02, .16); s.box(x, y, -9, 3, 3, h, ['#4a4478', '#5a4a80', '#3f3a68'][i % 3], 0)
        for k in range(5): bulb(s, x + s.R.uniform(-1.3, 1.3), y - 1.54, -9 + s.R.uniform(.5, h - .2), ['#ffd38a', '#ffb060', '#ffe9b0', '#8fd0e8'][(i + k) % 4], .13 + r * .0022, 9)
    s.box(0, 50, -9.3, 260, 140, .2, s.tex('asphalt', '#2f2c54'), 0); [s.tube([(-90, y, -8.9), (90, y + 5, -8.9)], .12, s.mat('#ffb45a', .4, 5)) for y in (18, 27, 40, 60)]
def porch(K, o):   # Nana's front porch at night: two rocking chairs / steps, warm lamp, garden with fireflies in front. We look at the house from the garden
    s = K; s.box(0, 8, -.3, 60, 40, .3, s.tex('soil', '#6a7a4a'), 0); s.grass(-6, 6, -3.4, .4, 9000, .11, '#8aa84a', '#c2cf78', skip=lambda x, y: abs(x) < .62); W = s.tex('wood', '#6f9fae', w=4, h=.17); s.box(0, 5.2, .42, 8.4, 3.6, 4, W, .01); FL = s.tex('wood', '#b8793f', w=2.4, h=.14); s.box(0, 2.35, .3, 7.4, 2.2, .12, FL, .01); s.box(0, 1.3, 0, 7.3, .06, .36, 'cream', .01); [s.box(0, 1.02 - i * .3, 0, 1.7, .34, .3 - i * .1, FL, .01) for i in range(3)]
    [s.box(0, -.4 - i * .56, -.02, .95, .48, .06, s.tex('stone', '#b8a78f'), .04, (0, 0, s.R.uniform(-.1, .1)), True) for i in range(6)]
    for x in (-3.5, -1.15, 1.15, 3.5): s.box(x, 1.4, .42, .14, .14, 2.3, 'cream', .02); s.box(x, 1.4, 2.66, .24, .24, .08, 'cream', .02)
    for q in (-1, 1): s.box(q * 2.32, 1.4, 1.02, 2.25, .07, .07, 'cream', .015); [s.box(q * 2.32 - 1.0 + i * .2, 1.4, .42, .04, .04, .62, 'cream', .006) for i in range(11)]
    s.box(0, 2.3, 2.74, 7.8, 2.6, .14, 'cream', .02); s.box(0, 2.1, 3.1, 8, 3.0, .12, s.tex('tile', '#7a4a5a', '#96606e', w=.35, h=.22, rough=.5), .02, (.24, 0, 0)); s.door(0, 3.38, .42, 'coral'); s.window(-2.2, 3.38, 1.15, 1.2, 1.3, glass='#ffcf80'); s.window(2.2, 3.38, 1.15, 1.2, 1.3, glass='#ffcf80')
    for x in (-2.2, 2.2): s.box(x, 3.24, 1.15, 1.2, .02, 1.3, s.mat('#ffd38a', .4, 2.6), 0); s.light(x, 2.8, 1.8, 26, '#ffb860', .5)
    s.cone(0, 2.2, 2.62, .008, .008, .24, 'ink'); s.box(0, 2.2, 2.28, .2, .2, .26, s.mat('#ffe2a0', .3, 9), .03); s.cone(0, 2.2, 2.6, .19, .04, .12, 'ink'); s.light(0, 2.2, 2.2, 75, '#ffbf70', .14); plant(s, -.95, 2.9, .42, .9); plant(s, .95, 2.9, .42, .9, 'mustard'); plant(s, -3.1, 1.75, .42, .8, 'teal')
    s.bush(-3.4, .7, 2.2); s.bush(3.4, .7, 2.2); s.tree(-6.2, 3.5, 5); s.tree(6.4, 4.4, 4.6); s.box(2.3, 2.5, .42, .1, .1, .01, 'ink', 0) if 0 else None
    for a in (-1, 1): s.box(2.1 + a * .3, 2.5, .42, .05, .62, .06, FL, .02); s.box(2.1 + a * .3, 2.72, .48, .05, .05, .95, FL, .01)
    s.box(2.1, 2.45, .8, .66, .56, .05, FL, .01); [s.box(1.88 + i * .11, 2.74, .85, .06, .03, .62, FL, .01) for i in range(5)]; s.box(2.1, 2.74, 1.45, .7, .05, .1, FL, .02)
def lroom(K, o):   # Lily's bedroom: pink, bed right, moon window left, drawings everywhere. opts.night
    s = K; N = o.get('night'); W, D, H = 4.8, 3.2, 2.9; room(s, W, D, H, s.tex('plaster', '#d98aa8'), s.tex('wood', '#c08a5a', w=1.7, h=.15, turn=1), False, win=('L', 1.3, .8, 1.4, 1.5)); s.box(0, .1, H, W + .4, 6.6, .1, s.tex('plaster', '#f6e6d6'), 0); s.box(0, D - .02, .16, W, .05, .76, s.mat('#f9ecd9', .5), .01); s.box(0, D - .05, .9, W, .09, .06, 'cream', .015); [s.box(-W / 2 + .16 + i * .31, D - .055, .16, .012, .03, .7, '#e6cdb8', .004) for i in range(16)]; s.box(W / 2 - .02, .1, .16, .05, 6.2, .76, s.mat('#f9ecd9', .5), .01)
    bed(s, 1.2, 1.95, 1.25, 2.2, '#8a5ac0', '#ffe2ec', '#f2e6d2'); s.ball(1.62, 1.35, .74, .001, 'ink'); s.box(.32, 2.65, 0, .46, .42, .56, s.mat('#f2e6d2', .5), .02); s.cone(.32, 2.65, .62, .09, .07, .07, 'cream'); s.ball(.32, 2.65, .8, .13, s.mat('#ffe3a6', .6, 5 if N else .7)); s.light(.32, 2.5, .95, 15 if N else 2, r=.1)
    for i in range(11): c = ['#ffd06a', '#8fd0c8', '#ffffff', '#ffb0b8', '#b8d8ff'][i % 5]; x, z = -1.9 + (i % 6) * .5, 1.15 + (i // 6) * .52 + .05 * math.sin(i * 2); s.box(x, D - .04, z, .34, .012, .4, '#fffdf6', .002, (0, .1 * math.sin(i * 3), 0)); s.ball(x - .03, D - .05, z + .18, (.09, .006, .08), c if c != '#ffffff' else 'coral'); s.box(x + .06, D - .05, z + .06, .12, .006, .03, C6[i % 6], 0); s.ball(x + .05, D - .05, z + .29, (.03, .006, .03), 'mustard')
    [star(s, -1.9 + i * .42, D - .06, 2.55 - .1 * math.sin(i / 9 * pi), .08, s.mat('#ffd98a', .5, 3 if N else .3)) for i in range(10)]; [s.curtain(-2.26, 1.3 + a * .82, .55, .42, 1.95, s.tex('fabric', '#ffd06a'), 1, 6) for a in (-1, 1)]; rug(s, -.4, 1.0, 1.9, 1.3, '#5f9fc0', '#ffe6c0'); s.box(-1.7, 2.75, 0, .9, .5, .5, s.tex('wood', '#f2e6d2', w=1, h=.2), .03); dino(s, -1.5, 2.7, .5, .8, '#e0785a'); s.ball(-1.95, 2.7, .62, .12, s.mat('#5fb0d0', .3)); s.box(-1.9, .1, 0, .42, .42, .4, 'teal', .03); s.ball(-1.0, .2, .1, .1, s.mat('coral', .35)); s.cone(-.55, 1.0, .03, .012, .012, .14, 'coral', (pi / 2, 0, .8)); s.cone(-.3, .8, .03, .012, .012, .14, 'mustard', (pi / 2, 0, 2.1))
def italy(K, o):   # the wedding: piazza with an old church, long table, cake at (0, 1.6)
    s = K; s.box(0, 10, -.3, 60, 50, .3, s.tex('cobble', '#d8b890', '#e8cfa8', w=.4, h=.28), 0); P = s.tex('plaster', '#f2c98a'); s.box(0, 12, 0, 7, 4, 6.4, s.tex('stone', '#ead0a8'), .03); s.poly([(-3.7, 6.4), (3.7, 6.4), (0, 8.2)], s.tex('stone', '#ead0a8'), .5, at=10.2); s.cone(0, 9.98, 5.0, .75, .75, .1, s.mat('#5f8fb8', .1, coat=1), (pi / 2, 0, 0)); s.door(0, 10.0, .02, 'brick', w=1.7, h=3); s.box(5.4, 12, 0, 2.2, 2.2, 10, s.tex('stone', '#e2c49a'), .03); s.cone(5.4, 12, 11, 1.6, 0, 2, s.tex('tile', '#b8543c', '#d0705a', w=.3, h=.2), (0, 0, pi / 4))
    for i, (x, c) in enumerate(((-6.6, '#e8957a'), (-11, '#f0c070'), (10, '#d98a6a'), (14.6, '#f2d8a0'))): s.box(x, 9 + i % 2, 0, 4.3, 4, 6 + i % 2, s.tex('plaster', c), .03); [s.window(x + a, 6.98 + i % 2, 1 + f * 2.2, .8, 1.3, box='brick' if f else None) for a in (-1, 1) for f in range(2)]
    F = s.tex('fabric', '#fffaf0'); s.box(0, 1.7, 0, 3.6, .95, .78, F, .03); C = s.mat('#fff6ea', .4, coat=1)
    for i, (r, z) in enumerate(((.36, .78), (.27, 1.0), (.18, 1.2))): s.cone(0, 1.65, z + .11, r, r, .22, C); [s.ball(r * math.cos(a / 14 * 2 * pi), 1.65 + r * math.sin(a / 14 * 2 * pi), z + .02, .032, 'rose') for a in range(14)]
    s.ball(0, 1.65, 1.46, .055, 'coral'); [s.cone(x, 1.5, .87, .035, .03, .17, s.mat('#ffe0a0', .1, coat=1)) for x in (-1.4, -1.1, .9, 1.2, 1.5)]; [plant(s, a * 2.6, 2.4, 0, 1.3, 'brick') for a in (-1, 1)]
    for r in range(3): q = [(-5 + i * .7, 3 + r * 2.2, 4.4 - .9 * math.sin(i / 14 * pi)) for i in range(15)]; s.tube(q, .012, 'ink'); [bulb(s, a, b, c - .07, '#ffe0a0', .06, 7) if (i % 2) else s.poly([(a - .16, c), (a + .16, c), (a, c - .3)], C6[i % 6], .01, at=b) for i, (a, b, c) in enumerate(q)]
SETS = dict(pbed=pbed, garden=garden, kitch=kitch, festival=festival, shop=shop, living2=living2, classr=classr, lunch=lunch, bath=bath, yards=yards, attic2=attic2, garage=garage, cityq=cityq, cabin=cabin, porch=porch, lroom=lroom, italy=italy); INDOOR = {'pbed', 'kitch', 'shop', 'living2', 'classr', 'lunch', 'bath', 'attic2', 'garage', 'lroom'}
