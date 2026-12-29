"""Sounds and music, tied to the words -> out/cues.json. python3 cues.py . ; then python3 ../../scripts/sound.py ."""
import sys, json, os; sys.path[:0] = ['.', '../../juno']; import film3d; from film3d import w; import shots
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
D = w(shots.STOP) if getattr(shots, 'STOP', None) else film3d.END; os.makedirs('out', exist_ok=True); F = [q for q in F if 0 <= q['t'] < D]; F.sort(key=lambda q: q['t']); M = sorted([m for m in M if m['t'] < D], key=lambda q: q['t'])
json.dump(dict(duration=D, fps=60, fx=F, music=M, music_level=.27), open('out/cues.json', 'w')); print(round(D, 2), 's', len(F), 'sounds', len(M), 'music marks')
