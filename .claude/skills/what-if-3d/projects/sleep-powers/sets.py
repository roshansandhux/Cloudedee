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
    bed(s, 1.45, 1.95); dino(s, .98, 1.02, .66, .9); s.box(2.32, .55, 0, .46, .42, .56, s.tex('wood', '#a8683c', w=1, h=.2), .02); [s.box(2.32, .33, .06 + i * .25, .4, .03, .21, s.tex('wood', '#c98f58', w=1, h=.21), .012) for i in range(2)]; [s.ball(2.32, .305, .16 + i * .25, .02, s.tex('metal', '#e2b04a')) for i in range(2)]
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
SETS = dict(pbed=pbed, garden=garden, kitch=kitch, festival=festival); INDOOR = {'pbed', 'kitch'}
