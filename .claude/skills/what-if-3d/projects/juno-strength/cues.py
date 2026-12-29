"""Sounds and music, tied to the words -> out/cues.json. python3 cues.py . ; then python3 ../../scripts/sound.py ."""
import sys, json, os; sys.path[:0] = ['.', '../../juno']; import film3d; from film3d import w as w_; import shots
BAD = []
def w(t):   # collects all wrong words, so they are shown together
    try: return w_(t)
    except AssertionError as e: BAD.append(str(e)); return 0.
F, M = [], []
def f(s):
    for q in s.split(';'):
        if q.strip(): t, fx, *r = q.split(); r = [float(x) for x in r]; t = w(t if t[0].isalpha() else float(t)); F.append(dict(t=t, fx=fx, g=r[0] if r else .35, pan=r[1] if len(r) > 1 else 0, a=r[2:]))
def mu(s):
    for q in s.split(';'):
        if q.strip(): t, m, *b = q.split(); M.append(dict(t=w(t if t[0].isalpha() else float(t)), mood=m, bpm=float(b[0]) if b else 112))
def rep(t, fx, d, n, g, pan=0): [F.append(dict(t=w(t) + i * d, fx=fx, g=g * (.85 if i % 2 else 1), pan=pan, a=[])) for i in range(n)]
CUTS = film3d.timeline(shots.CUTS)
for c in CUTS:
    if c.get('whip'): F.append(dict(t=max(0, c['t0'] - .08), fx='whoosh', g=.22, pan=-.3 * c['whip'], a=[.26, 500, 2400]))
# a: twelve bicycles
mu('0 playful 112; a01@still silence; a01@your#2 playful 112; a01@breaks silence; a03 playful 120; a04@all mystery 104; a04@two playful 108; a04@when tension 112; a05 silence; a06 playful 108; a09 playful 112; a10 mystery 100; a12 silence; a13 tension 124; a14 mystery 96; a14@and playful 108')
f('.05 birds .10 .4 2; 0.05 street .07 0 3; a01@turn latch .3; a01@key latch .4; a01@nothing bonk .22; a01@other latch .4; a01@still thud .2; a01@takes cloth .25; a01@blows whoosh .25 -.2 .5 900 2400; a01@puts latch .35; a01@breaks bonk .45; a01@breaks+.03 ding .25 0 2100; a01@breaks+.45 bell .12 .3 2600 .4; a02@congratulations pop .2; a03-.05 gasp .3 -.2; a04@metal creak .2; a04@all pop .18; a04@sandwich ding .16')
f('a04@walk bell .3 .5 1900 .7; a04@another creak .25 .3; a04@bicycle#3 bell .22 .4 2300 .5; a04@third bell .25 .2 2100 .5; a04@fourth bell .25 -.1 2300 .5; a04@slowly creak .15; a04@puts cloth .2; a04@sandwich#2 thud .3; a06-.1 pop .15; a08@attached creak .3; a09-.25 creak .2 .3; a09@red bell .25 .3 2300 .5; a10-.1 pop .15 -.3; a11@hands riser .2; a11@backpack cloth .3; a12-.1 thud .25; a13-.05 thud .5; a13@oh bonk .3; a14@weakest squeak .25; a14@planet thud .25; a14@excellent ding .25')
rep('a04@walk', 'step', .30, 9, .22, .3); rep('0', 'step', .28, 10, .16) if False else [F.append(dict(t=.1 + i * .29, fx='step', g=.15, pan=-.2, a=[])) for i in range(10)]
# ---- chapters 2 to 16
def ring(t, n=2): [f(f'{t}+{i * .55:.2f} bell .20 0 {h} .25; {t}+{i * .55 + .12:.2f} bell .18 0 {h * 1.25:.0f} .25') for i in range(n) for h in (1650,)]
def steps(a, n, g=.13, d=.30): rep(a, 'step', d, n, g)
def punch(t, soft=0): f(f'{t} {"pop" if soft else "bonk"} {.2 if soft else .42}; {t}+.12 riser .10 0 .5')   # hitting the red cushion
def heavy(t): f(f'{t} thud .5; {t}+.02 creak .2')
A = lambda s: mu(s) or None
# b shopping cart
A('b01-.3 sunny 112; b03@five tension 104; b03@so playful 104; b05 silence; b06 mystery 100')
f('b01@cart creak .15; b01@watermelon thud .35; b01@crack latch .45; b01@crack+.05 squeak .1; b01@half splash .16; b01@half+.5 giggle .16; b02-.1 pop .12; b03@drive motor .16 0 2.6; b03@rubber pop .2; b03@turned squeak .35; b03@turned+.2 boing .25; b05@squeeze squeak .22; b05@harder squeak .3; b05@harder+.25 creak .35; b05@stops latch .2; b06-.05 thud .12; b07@finger creak .2')
# c yellow gloves
A('c01-.3 playful 112; c01@then sunny 108; c02 mystery 104; c03 playful 112; c05 tension 100; c07 mystery 104; c08 sunny 110; c10 silence; c11 playful 112')
f('c01@six latch .3; c01@fourteen latch .3; c01@toilet thud .3; c01@gloves ding .3; c02@magic bell .16 0 2400 .8; c03@wow whoosh .25; c03@wow+.1 ding .25; c03@takes cloth .3; c05@grab cloth .2; c05@let thud .45; c07@thumbsup pop .22; c07@inside latch .2; c07@one boing .22; c08@one pop .2; c08@gives cloth .28; c09-.05 pop .1; c10@back thud .4; c10@seventeen cloth .3; c10@shopping creak .4; c10@shopping+.1 bonk .2; c13@unlocks latch .4; c13@cart creak .25')
# d family business
A('d01-.3 sunny 114; d02 playful 112; d03 warm 96; d07 warm 100; d11 playful 104')
f('d01@company motor .14 0 2; d01@red pop .22; d01@television pop .12; d01@sticker pop .28; d01@sticker#2 pop .28; d01@sticker#3 pop .32; d01@forehead boing .14; d03@cardboard thud .22; d03@one#2 cloth .15; d05-.05 cloth .15; d06@three whoosh .18; d07@halfway birds .10 .3 2.4; d09@truck birds .10 -.3 2.4; d11-.05 pop .1')
steps('d07', 14); steps('d09@and', 12); steps('d12', 10)
# e the backpack
A('e01-.3 playful 112; e03 mystery 100; e06 playful 112; e06@pulls tension 116; e06@nothing silence; e06@your#2 playful 112')
f('e01-.2 school .14; e01@backpack thud .35; e01@bottom latch .3; e03-.05 pop .1; e06@pulls creak .3; e06@nothing thud .2; e06@puts cloth .2; e06@pulls#2 creak .35; e06@slides slide .3; e06@slide slide .3; e06@stays thud .4; e08-.05 pop .12')
# f the arcade
A('f01-.3 playful 120; f02 mystery 104; f04 silence; f05 playful 116; f07 mystery 108; f07@go playful 120; f08 tension 124; f09@right silence')
f('f01@machine bell .14 0 1900 .5; f01@red pop .15; f04@fortysix ding .16 0 700; f06@eightyseven ding .22 0 900; f06@photo click .4; f06@eightyseven#2 pop .25; f06@eightyseven#3 pop .25; f06@eightyseven#4 pop .25; f07@closer pop .16; f07@subscribes ding .3 0 1500; f07@eightyeight ding .3 0 1500; f07@eightynine ding .32 0 1600; f07@three riser .22 0 .8; f07@three+.3 bell .3 0 2300 .7; f07@three+.6 bell .3 0 2600 .7; f08-.05 gasp .25; f09@runs whoosh .25; f09@extinguisher whoosh .3 0 1.1 700 3800')
steps('f01@takes', 8, .2, .16); punch('f01@hits'); punch('f04@tap', 1); punch('f06@harder', 1); f('f01@twentyseven ding .35 0 1400')
# g gloves test
A('g01-.3 playful 116; g02@okay playful 112; g04 mystery 104; g05@finally silence; g05@and playful 116; g07 playful 120; g13 silence; g14 mystery 96')
f('g01@gloves cloth .28; g01@pulls creak .3; g01@red gasp .16; g03@pink pop .16; g03@lift bell .24 0 2100 .6; g03@oven cloth .28; g03@again bell .24 0 2300 .6; g04-.05 pop .1; g05@plastic cloth .32; g05@off cloth .3; g05@lift riser .2 0 .5; g05@nothing ding .3; g06-.05 pop .12; g09 bell .12 0 900 .3; g13@stop thud .3')
heavy('g07@concrete'); heavy('g09'); heavy('g11@refrigerator')
# h scrapyard
A('h01-.3 playful 108; h01@two silence; h02 mystery 100; h03 playful 104; h04 mystery 92; h04@add warm 88; h05 playful 112')
f('h01@gate creak .22; h01@step thud .4; h01@two riser .18 0 1.0; h01@kilograms ding .25 0 900; h01@backpack thud .55; h01@sixtythree#2 ding .2 0 1500; h01@phone cloth .15; h04@open latch .35; h04@metal latch .3; h04@stacked thud .2; h04@note cloth .22; h05@eightyseven pop .2; h05@deletes click .35; h05@deletes+.1 whoosh .16; h05@deletes#2 click .35; h05@deletes#2+.1 deflate .10 0 .6')
# i the truth
A('i01-.3 mystery 92; i03 playful 104; i05 silence; i06 playful 108; i10 sunny 108; i13 tension 126; i14 warm 84; i15 warm 88; i16 sad 80; i17 warm 88; i18 mystery 104; i20 playful 116')
f('i01@gloves cloth .22; i01@plate thud .35; i01@plate+.03 bell .10 0 700 .5; i01@stove switch .4; i03-.05 pop .12; i04-.05 pop .1; i05-.05 gasp .22; i06@garage creak .25; i06@shelf latch .16; i10@old click .35; i10@tire latch .25; i10@holding creak .22; i12@let cloth .16; i12@two pop .25; i13-.1 creak .3; i15@butterfly birds .12 .3 2.4; i15@box thud .14; i15@gloves#1 cloth .14; i15@lands bell .09 0 2600 1.2; i15@whole birds .10 -.3 2.4; i17@away birds .10 .4 2')
# j how strong exactly
A('j01-.3 tension 116; j01@you#4 silence; j02 playful 116; j03 playful 118; j04 tension 100; j07 playful 112; j09 playful 104; j11 tension 112; j11@twentythree playful 104; j14 playful 112')
f('j01@car creak .3; j01@delivery motor .14 0 1.2; j01@bulldozer thud .5; j01@bulldozer+.1 motor .22 0 1.6; j01@sleeves cloth .25; j01@straighten riser .26 0 .9; j01@leaves creak .4; j01@leaves+.1 thud .3; j03@uploads whoosh .22; j03@three ding .3; j03@first pop .16; j03@second pop .16; j03@third pop .2; j05@doorbell bell .3 0 1320 .7; j05@doorbell+.4 bell .3 0 1050 .8; j06-.1 thud .4; j08@sofa thud .25; j08@floors creak .25; j08@door latch .3; j10-.05 gasp .15; j11@grabs cloth .22; j11@pulls creak .35; j11@jacket cloth .25; j11@belt latch .35; j13-.05 gasp .25; j14@truck thud .45; j15-.05 creak .12')
# k tug of war
A('k01-.3 tension 116; k02 playful 108; k04 tension 128; k06 silence; k07 playful 104; k12 tension 128; k13 playful 108; k14 tension 124; k14@leo playful 116; k16 silence')
f('k01@packed cheer .28 0 2.4; k01@you thud .3; k03-.05 cheer .16 0 1.2; k04@everybody creak .4; k04@everybody+.1 cheer .24 0 2; k04@step thud .4; k04@forward thud .35; k04@forward+.15 step .3; k04@forward+.25 step .3; k06@pull creak .35; k12@forward slide .25 0 .8; k12@crazy cheer .34 0 2.4; k14@pull creak .4; k14@cross thud .5; k14@cross+.1 cheer .34 0 2.4; k14@microphone pop .16; k16@mother thud .3')
ring('k06@phone', 2)
# l everybody wants you
A('l01-.3 sunny 122; l02 warm 92; l04 playful 100; l05 sad 84; l07 sad 80')
f('l01@tractor motor .2 0 1.4; l01@bridge creak .3; l01@repaints cloth .25; l01@trip ding .25; l01@apartment whoosh .28; l01@trip#2 ding .28; l01@desks whoosh .28; l01@trip#3 ding .3; l02@box thud .18; l05@pick cloth .15; l07@halfway birds .10 .3 2.4')
steps('l07', 12, .11)
# m the airplane
A('m01-.3 tension 116; m02 playful 112; m06 playful 116; m07 warm 92; m09 tension 120; m09@heavy tension 126; m10 sunny 120; m10@and warm 92; m11 playful 116; m12 warm 92; m13 playful 108; m14 mystery 88; m15 playful 104; m16 sad 80')
f('m01@airplane motor .18 0 2.8; m01@pull whoosh .2; m09@three thud .3; m09@two thud .3; m09@one thud .35; m09@lean creak .3; m09@heavy thud .5; m09@heavy+.1 creak .4; m09@shoes creak .35; m09@press thud .3; m09@behind creak .3; m09@turn creak .45; m09@turn+.3 motor .2 0 2.4; m09@ten ding .25 0 1000; m09@fifty ding .28 0 1200; m09@jumping cheer .18 0 1.4; m09@ninety ding .28 0 1300; m09@ninetyfive ding .3 0 1450; m09@ninetyfive+.3 riser .3 0 1.1; m09@one#3 ding .4 0 1700; m10-.2 cheer .4 0 2.6; m10@confetti pop .35; m10@jumps cloth .3; m10@back thud .25; m12-.1 pop .06; m15-.05 pop .1')
# n eleven minutes
A('n01-.6 mystery 88; n01@youre warm 92; n04 playful 100; n09 warm 88; n10 warm 88; n11 sad 80; n12 sad 76')
f('n01-.4 crickets .07 0 2.4; n01@sends ding .18 0 1500; n01@youre click .3; n03@around birds .10 .3 2.4; n03@call click .2; n05-.1 click .15; n08-.05 pop .06; n10@open click .25; n10@another click .25; n10@another#2 click .25; n10@every birds .09 .3 2.4; n11@did pop .14; n11@are pop .14; n12@down thud .2; n12@down+.3 crickets .07 0 2.4')
steps('n03@you', 14, .11); steps('n10@another#2', 10, .10); steps('n10@every+.3', 14, .10)
# o a longer street
A('o01-.4 warm 84; o02 warm 88; o05 warm 92; o09 warm 96; o11 playful 100; o12 silence; o13 sunny 104')
f('o01-.4 bell .24 0 1320 .7; o01+.05 bell .24 0 1050 .8; o01@blue birds .08 .3 2.4; o05-.1 cloth .2; o08@three whoosh .16; o09+.1 birds .10 -.3 2.4; o13 birds .10 .3 2.4')
steps('o08@three+.2', 6, .12); steps('o09', 60, .10, .32)
# p pink gloves
A('p01-.35 playful 120; p02 playful 112; p03 mystery 108; p04 playful 120; p06 tension 108; p07 silence; p08 playful 108; p10 mystery 100; p10@and tension 100; p12 playful 104; p14 mystery 92')
f('p01@eightyseven ding .25 0 900; p01@unplugging latch .35; p01@unplugging+.25 switch .3; p03@touch pop .3; p03@five riser .2 0 .5; p03@five+.1 ding .35 0 1400; p03@five#2 ding .35 0 1500; p03@five#3 ding .38 0 1650; p04-.1 cheer .16 0 1.2; p06@rolls cloth .25; p06@blows-.1 whoosh .4 0 .7 500 3000; p07@goes bonk .5; p07@goes+.04 thud .6; p07@through#2 thud .5; p07@across whoosh .35 .3 1.0 2600 500; p07@lands bonk .5; p07@lands+.1 creak .35; p08-.05 squeak .10; p10@walks step .25; p10@handbag latch .35; p10@pink bell .16 0 2300 .9; p12-.1 pop .1; p14@turns creak .3; p14@grandma cloth .2; p14@pockets thud .35')
assert not BAD, BAD
D = w(shots.STOP) if getattr(shots, 'STOP', None) else film3d.END; os.makedirs('out', exist_ok=True); F = [q for q in F if 0 <= q['t'] < D]; F.sort(key=lambda q: q['t']); M = sorted([m for m in M if m['t'] < D], key=lambda q: q['t'])
json.dump(dict(duration=D, fps=60, fx=F, music=M, music_level=.27), open('out/cues.json', 'w')); print(round(D, 2), 's', len(F), 'sounds', len(M), 'music marks')
