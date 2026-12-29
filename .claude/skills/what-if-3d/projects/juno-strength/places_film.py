"""Places that only this film needs: the street with the supermarket, and the front side of the key shop."""
from sets3d import *
def market(bikes=True):
    box((0, 1.05, -.05), (24, 2.3, .10), pbr('paving', 'tiles', '#b7a99a', '#cdbfae', 2.2, .5, .75), bev=0); box((0, -.13, -.055), (24, .10, .12), pbr('kerb', 'plaster', '#9a9188', '#b9b0a4', 2), bev=.015); box((0, -3.2, -.16), (24, 6.04, .10), pbr('road', 'asphalt', '#3e3e47', '#5b5a62', 1, .8, .7), bev=0)
    [box((x, -1.9, -.108), (.75, .07, .006), solid('paintline', '#e9e2d2', .8), bev=0) for x in np.arange(-9, 9, 1.4)]
    shop(-8.3, 2.7, 4.2, pbr('b1', 'brick', '#a9583f', '#c4704f', 1, .8), '#2f5f63', 'BAKERY', aw='#e2574c'); shop(-5.6, 2.7, 4.9, pbr('b3', 'brick', '#7f4a55', '#99606a', 1, .8), '#33415c', 'BOOKS', aw='#3f9a6b'); shop(-2.9, 5.2, 3.6, pbr('b2', 'plaster', '#dfb27a', '#efcb98', 1, .4), '#2f8d8f', 'SUPERMARKET', aw='#e2574c'); shop(2.3, 2.8, 4.6, pbr('b4', 'plaster', '#7fa79b', '#a3c2b4', 1, .4), '#8a4a2c', 'FLOWERS', aw='#e58aa0'); shop(5.1, 3.0, 4.2, pbr('b1', 'brick', '#a9583f', '#c4704f', 1, .8), '#2f5f63', 'TOYS', aw='#f3b10e')
    tree(2.75, .35, 1.9, 1); tree(-3.6, .5, 1.8, 2); lamp_post(-2.75, .22); lamp_post(3.6, .15)
    if bikes: r = rack(); r.location = (.75, .85, 0)
    for x, c in ((-2.35, '#d8362f'), (-1.95, '#f08a24')):   # fruit in front of the shop
        box((x, 1.72, .22), (.36, .34, .44), pbr('ply', 'wood', '#b58a58', '#d9b07a', 1, .3, .6), bev=.01); [ball('fr', (x - .11 + .11 * i, 1.62 + .11 * j, .47), .055, solid('fr' + c, c, .4), seg_=16) for i in range(3) for j in range(3)]
    sun((-.75, -.72, .62), 4.6, (1, .82, .62)); area((-1.2, -2.6, 1.6), (-.4, .4, .8), 1.8, 30, (1, .9, .8)); sky('#a9c4dc', .75); return (.3, -4.2, 1.15), (-.1, .7, .85), 30
def keyfront():   # the key shop, seen from behind the counter: door and big window to the street
    w = pbr('greenwall', 'plaster', '#3f7a70', '#4f8e82', 1, .25); fl = pbr('planks', 'wood', '#8a5a38', '#b57d50', .7, .5, .55); wh = solid('wf', '#f0e6d6', .5); gold = brass_ = solid('gold', '#e0a83a', .25, 1); dk = pbr('dark', 'wood', '#5a3423', '#7d4e33', 1, .4, .5)
    box((0, 0, -.05), (6.4, 3.6, .1), fl, bev=0); Y = 1.75
    for c, s in (((-2.75, Y, 1.35), (.9, .1, 2.7)), ((-.62, Y, .32), (3.36, .1, .64)), ((-.62, Y, 2.45), (3.36, .1, .50)), ((1.35, Y, 1.35), (.58, .1, 2.7)), ((2.95, Y, 1.35), (.7, .1, 2.7)), ((2.12, Y, 2.55), (.96, .1, .30))): box(c, s, w, bev=0)
    for s in (-1, 1): box((s * 3.25, 0, 1.35), (.1, 3.6, 2.7), w, bev=0)
    for x in (-2.28, -1.18, -.06, 1.04): box((x, Y - .02, 1.42), (.06, .14, 1.62), wh)
    for z in (.64, 2.20): box((-.62, Y - .02, z), (3.40, .16, .07), wh)
    [box((x, Y - .02, 1.2), (.07, .14, 2.42), wh) for x in (1.64, 2.60)]; box((2.12, Y - .02, 2.41), (1.03, .14, .07), wh)
    text('SYEK & SKCOL', (-.62, Y - .05, 1.98), .20, gold)   # the sign on the glass, seen from inside
    box((0, 4.2, -.08), (14, 4.8, .1), pbr('paving', 'tiles', '#b7a99a', '#cdbfae', 2.2, .5, .75), bev=0); shop(-6.4, 3.4, 4.4, pbr('b1', 'brick', '#a9583f', '#c4704f', 1, .8), '#2f5f63', 'BAKERY', y=5.2, aw='#e2574c'); shop(-3.0, 3.2, 4.6, pbr('b4', 'plaster', '#7fa79b', '#a3c2b4', 1, .4), '#8a4a2c', 'FLOWERS', y=5.2, aw='#e58aa0'); shop(.2, 3.4, 4.2, pbr('b3', 'brick', '#7f4a55', '#99606a', 1, .8), '#33415c', 'BOOKS', y=5.2, aw='#3f9a6b'); shop(3.6, 3.2, 4.6, pbr('b2', 'plaster', '#dfb27a', '#efcb98', 1, .4), '#7a3d62', 'TEA', y=5.2, aw='#f3b10e'); tree(-2.2, 3.6, 1.9, 1); lamp_post(1.0, 3.2)
    box((-.62, 1.58, .60), (3.2, .26, .05), dk, bev=.01); [(ball('pot', (x, 1.58, .70), V(.075, .075, .075), pbr('clay', 'plaster', '#b5603c', '#cf7c50', 3)), [ball('lf', (x + .04 * math.cos(a), 1.58 + .04 * math.sin(a), .84), V(.022, .022, .08), solid('green', '#557f35', .7), seg_=12) for a in np.linspace(0, 6.28, 7)]) for x in (-2.0, .75)]
    box((-3.0, .6, .8), (.36, 1.5, 1.6), dk, bev=.02); [ball('padlock', (-2.78, .05 + .27 * i, .42 + .42 * k), V(.03, .06, .06), gold if (i + k) % 2 else solid('steel', '#c9ccd2', .25, 1)) for i in range(5) for k in range(3)]
    tube('bellarm', [(2.12, 1.66, 2.36), (2.12, 1.50, 2.38), (2.12, 1.42, 2.30)], .010, gold); ball('dbell', (2.12, 1.42, 2.25), V(.06, .06, .055), gold); ball('mat', (2.12, 1.15, .005), V(.42, .26, .012), cloth('mat', '#7a4f36', bump=.9))
    sun((-.35, 1.0, .85), 3.4, (1, .84, .64)); area((.4, -2.4, 2.2), (0, .6, .8), 1.8, 190, (1, .88, .74)); area((-2.2, -1.6, 2.0), (.2, .6, .9), 1.2, 65, (.86, .92, 1)); point((0, .2, 2.5), 12, (1, .8, .55), .1); sky('#a9c4dc', .7); return (.1, -2.5, 1.12), (.2, .4, 1.02), 30
