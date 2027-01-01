#!/usr/bin/env python3
"""sound.py PROJECT : voice + effects + music -> out/final.mp4 (-14 LUFS, peak below -1 dB). Every sound is made here from maths, nothing is downloaded.
Reads out/cues.json (written by film.js from story.js): fx [{t, fx, g, pan, a:[...]}], music [{t, mood, bpm}], hits. The voice is never moved."""
import sys, json, os, re, subprocess, numpy as np, soundfile as sf
from scipy import signal as sg
P = sys.argv[1].rstrip('/'); O = P + '/out/'; Q = json.load(open(O + 'cues.json')); SR = 48000; D = Q['duration']; N = int(round(D * SR)); R = np.random.default_rng(5)
vo, r = sf.read(P + '/vo.wav'); vo = vo if vo.ndim == 1 else vo.mean(1); vo = vo if r == SR else sg.resample_poly(vo, SR, r); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
T = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: R.standard_normal(int(d * SR)); flt = lambda x, k, f: sg.sosfilt(sg.butter(2, np.array(f) / (SR / 2), k, output='sos'), x); sweep = lambda d, a, b: np.sin(2 * np.pi * np.cumsum(a * (b / a) ** (T(d) / d)) / SR)
def ex(d, k, a=.003): t = T(d); return np.minimum(1, t / a) * np.exp(-t * k)
def fade(x, a=.004, b=.02): n = min(int(a * SR), len(x) // 2); m = min(int(b * SR), len(x) // 2); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def air(d, f0, f1, pk=.5): # moving air: noise through a filter that slides
    x = nz(d); o = np.zeros(len(x)); n = 1024; w = np.hanning(2 * n)
    for i in range(0, len(x) - 2 * n, n): f = f0 * (f1 / f0) ** (i / len(x)); o[i:i + 2 * n] += flt(x[i:i + 2 * n], 'band', [f * .65, min(f * 1.45, 20000)]) * w
    u = T(d) / d; return o * np.where(u < pk, (u / pk) ** 2, ((1 - u) / (1 - pk)) ** 1.5)
def join(d, *parts):
    o = np.zeros(int(d * SR))
    for t, x in parts: i = int(t * SR); x = x[:max(0, len(o) - i)]; o[i:i + len(x)] += x
    return o
bell = lambda f=1500, d=1.2, b=1: sum(a * np.sin(2 * np.pi * f * m * T(d)) * np.exp(-T(d) * k) for m, a, k in ((1, 1, 4), (2.76, .4 * b, 7), (5.4, .18 * b, 12))) * np.minimum(1, T(d) / .002)
step = lambda: join(.16, (0, flt(nz(.12), 'low', 1300) * ex(.12, 45) * .9), (0, sweep(.1, 170, 62) * ex(.1, 34) * .7), (.012, flt(nz(.05), 'band', [2400, 6000]) * ex(.05, 90) * .15))
whoosh = lambda d=.36, a=380, b=2600, pk=.55: air(d, a, b, pk)
pop = lambda p=1.: sweep(.1, 340 * p, 1050 * p) * ex(.1, 30)
slide = lambda d=.24, a=1150, b=300: fade((sweep(d, a, b) + .22 * sweep(d, 2 * a, 2 * b)) * np.minimum(1, T(d) / .012) * (1 - T(d) / d) ** .4)
thud = lambda: join(.4, (0, sweep(.4, 118, 42) * ex(.4, 13)), (0, flt(nz(.14), 'low', 700) * ex(.14, 32) * .8))
def boing(d=.5): t = T(d); f = 190 * (1 + .55 * np.exp(-t * 5)) * (1 + .11 * np.sin(2 * np.pi * 15 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return fade((np.sin(ph) + .4 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.exp(-t * 6))
ding = lambda f=1175: join(1.2, (0, bell(f, 1.0) * .8), (.07, bell(f * 1.5, 1.0) * .6))
latch = lambda: join(.3, *[(q, flt(nz(.05), 'band', [1700, 6200]) * ex(.05, 85) + bell(2350 + 500 * i, .12, .6)[:int(.05 * SR)] * .3) for i, q in enumerate((0, .085))], (.0, sweep(.12, 190, 80) * ex(.12, 28) * .8))
cloth = lambda d=.26: flt(nz(d), 'band', [900, 4300]) * np.sin(np.pi * T(d) / d) ** 2 * (.7 + .3 * np.sin(T(d) * 150))
def birds(d=1.6):
    o = np.zeros(int(d * SR))
    for k in range(int(d * 4)): f = 2900 + 1500 * R.random(); x = sweep(.07, f, f * (1.25 if k % 2 else .8)) * np.sin(np.pi * T(.07) / .07); i = int((k * .22 + .05 * R.random()) * SR); x = x[:max(0, len(o) - i)]; o[i:i + len(x)] += x
    return o
def street(d=2.): t = T(d); return fade(flt(nz(d), 'low', 420) * (.7 + .3 * np.sin(2 * np.pi * .4 * t)) + .25 * flt(nz(d), 'band', [500, 1500]), .25, .3)
def snore(d=.75): t = T(d); return flt(nz(d), 'band', [150, 950]) * (.45 + .55 * (np.sin(2 * np.pi * 26 * t) > 0)) * np.sin(np.pi * t / d) ** .8
def gasp(d=.34): u = T(d) / d; return (flt(nz(d), 'band', [800, 1700]) + .7 * flt(nz(d), 'band', [2300, 3800])) * u ** 1.4 * np.minimum(1, (1 - u) / .1)
riser = lambda d=.8: (air(d, 250, 5200, .96) + .22 * sweep(d, 130, 520) * (T(d) / d) ** 2)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def mar(m, d=.55): t = T(d); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 8) + .32 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 26) + .1 * np.sin(2 * np.pi * f * 9.6 * t) * np.exp(-t * 50)) * np.minimum(1, t / .002)
def bass(m, d=.42): t = T(d); f = hz(m); return fade(np.tanh(1.5 * (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 9))) * np.exp(-t * 3.6))
def strings(ms, d): t = T(d); o = sum(np.sin(2 * np.pi * hz(m + e) * k * t + k + e) / k ** 1.7 for m in ms for e in (-.05, .06) for k in range(1, 6)); return flt(o, 'low', 1700) * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .3) * .16
def sting(low=0): return join(1.6, (0, strings([57 - low, 60 - low, 63 - low, 66 - low], 1.5)[::1] * 2.4 * np.exp(-T(1.5) * 1.5)), (0, sweep(1.1, 92, 36) * ex(1.1, 4) * 1.1), (0, sum(mar(m, 1.2) for m in (69 - low, 72 - low, 75 - low, 78 - low)) * .5))
bonk = lambda: join(.6, (0, thud() * .8), (0, sum(a * np.sin(2 * np.pi * f * T(.5)) * np.exp(-T(.5) * k) for f, a, k in ((430, 1, 13), (1010, .5, 18), (1730, .3, 26)))), (.03, boing(.45) * .22))   # head against something hollow
def splash(k=1.): return join(.9, (0, air(.5, 900, 2600, .12) * 1.2), (0, sweep(.16, 240, 90) * ex(.16, 20) * .7), *[(.12 + .055 * i, sweep(.07, 500 + 130 * (i * 5 % 7), 1150 + 90 * (i * 3 % 5)) * ex(.07, 50) * .2 * k) for i in range(9)])
def rain(d=2.): return fade(flt(nz(d), 'band', [1700, 9000]) * (.8 + .2 * np.sin(2 * np.pi * .7 * T(d))) + .5 * flt(nz(d), 'low', 500), .15, .4)
click = lambda: join(.22, (0, flt(nz(.03), 'band', [2200, 7500]) * ex(.03, 110)), (.07, flt(nz(.05), 'band', [1500, 5200]) * ex(.05, 80) * .8))   # camera
def motor(d=1.6): t = T(d); f = 52 + 16 * np.sin(np.pi * t / d); ph = 2 * np.pi * np.cumsum(f) / SR; return fade(flt(np.sign(np.sin(ph)) * .5 + np.sin(2 * ph) * .5 + .25 * nz(d), 'low', 520), .3, .5)
def cheer(d=1.8):   # a small crowd: many short voices with moving vowels
    t = T(d); o = np.zeros(len(t))
    for i in range(26): f = R.uniform(210, 620); v = f * (1 + .18 * np.sin(np.pi * np.clip(t / d * R.uniform(.8, 1.5), 0, 1))) * (1 + .012 * np.sin(2 * np.pi * R.uniform(4, 7) * t + i)); ph = 2 * np.pi * np.cumsum(v) / SR; o += (np.sin(ph) + .5 * np.sin(2 * ph) + .3 * np.sin(3 * ph)) * np.exp(-((t / d - R.uniform(.25, .6)) / R.uniform(.18, .4)) ** 2)
    return fade(flt(o, 'band', [350, 3200]) + 2.2 * flt(nz(d), 'band', [900, 4200]) * np.sin(np.pi * t / d), .08, .35)
def deflate(d=2.2): t = T(d); f = 205 * np.exp(-t * .5) * (1 + .1 * np.sin(2 * np.pi * 9 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return fade((np.tanh(3 * np.sin(ph)) * (.55 + .45 * (np.sin(2 * np.pi * (24 - 5 * t) * t) > -.2)) * .5 + flt(nz(d), 'band', [1200, 5200]) * .5) * (1 - t / d) ** .6, .02, .2)
squeak = lambda: fade((sweep(.16, 1500, 2350) + .3 * sweep(.16, 3000, 4700)) * np.sin(np.pi * T(.16) / .16))
def meow(d=.75): t = T(d); u = t / d; f = 520 + 330 * np.sin(np.pi * u ** .7); ph = 2 * np.pi * np.cumsum(f) / SR; return flt(sum(np.sin(k * ph) / k for k in range(1, 7)), 'band', [500, 700 + 1700]) * np.sin(np.pi * u) ** .8
def growl(d=1.1): t = T(d); f = 74 + 12 * np.sin(np.pi * t / d); ph = 2 * np.pi * np.cumsum(f) / SR; return fade(flt(np.tanh(2 * np.sin(ph) + nz(d) * .5) * (.6 + .4 * np.sin(2 * np.pi * 27 * t)), 'band', [70, 900]), .12, .35)
def school(d=1.3): t = T(d); return fade(sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1420, 1), (2130, .6), (3390, .4), (4610, .2))) * (.35 + .65 * (np.sin(2 * np.pi * 21 * t) > 0)), .005, .12)
buzz = lambda d=.5: fade(flt(np.sign(np.sin(2 * np.pi * 100 * T(d))) + .4 * nz(d), 'band', [200, 2600]) * (R.random(int(d * SR) // 1200 + 1).repeat(1200)[:int(d * SR)] > .35), .003, .05)
switch = lambda: join(.7, (0, flt(nz(.04), 'band', [1200, 5200]) * ex(.04, 90)), (.0, sweep(.12, 160, 70) * ex(.12, 26)), (.02, fade(np.sin(2 * np.pi * 100 * T(.6)) * .16 + np.sin(2 * np.pi * 200 * T(.6)) * .1, .05, .4)))
crickets = lambda d=2.4: fade(sum(np.sin(2 * np.pi * f * T(d)) * (np.sin(2 * np.pi * 34 * T(d)) > 0) * (np.sin(2 * np.pi * r * T(d) + f) > .35) for f, r in ((4300, 1.7), (4750, 1.3))) * .5, .2, .4)
creak = lambda d=.6: fade(flt(np.sign(np.sin(2 * np.pi * np.cumsum(38 + 46 * np.sin(np.pi * T(d) / d)) / SR)), 'band', [500, 2400]), .02, .15)
def bark(d=.2): t = T(d); f = 430 * (1 + .5 * np.sin(np.pi * np.clip(t / d, 0, 1))) * np.exp(-t * 2.4); ph = 2 * np.pi * np.cumsum(f) / SR; return fade(flt(sum(np.sin(k * ph) / k for k in range(1, 7)) + .5 * nz(d), 'band', [350, 2600]) * np.exp(-t * 13), .004, .04)
def giggle(d=1.5):   # a baby: short bright notes that hop up and down
    o = np.zeros(int(d * SR)); n = int(d / .17)
    for i in range(n): q = .12; t = T(q); f = (560 + 90 * (i * 3 % 4)) * (1 + .22 * np.sin(np.pi * t / q)); ph = 2 * np.pi * np.cumsum(f) / SR; x = flt(sum(np.sin(k * ph) / k ** .8 for k in range(1, 6)) + .25 * nz(q), 'band', [500, 3600]) * np.sin(np.pi * t / q) ** 1.2 * (1 - .5 * i / n); a = int(i * .17 * SR); x = x[:len(o) - a]; o[a:a + len(x)] += x
    return o
heart = lambda: join(.5, (0, sweep(.16, 92, 44) * ex(.16, 17)), (0, flt(nz(.05), 'low', 420) * ex(.05, 60) * .5), (.17, sweep(.16, 78, 40) * ex(.16, 20) * .7))   # one heartbeat
coin = lambda k=0: join(.7, (0, bell(1318 * 2 ** (k / 12), .5, .5) * .6), (.07, bell(1760 * 2 ** (k / 12), .6, .5)))   # one dollar more
def pfft(d=.55): t = T(d); f = 118 * np.exp(-t * .9) * (1 + .16 * np.sin(2 * np.pi * 13 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return fade((flt(np.sign(np.sin(ph)) * (.5 + .5 * (np.sin(ph * .5) > -.3)), 'band', [90, 1500]) + .3 * flt(nz(d), 'band', [500, 2600]) * (np.sin(ph) > 0)) * (1 - t / d) ** .35, .012, .08)   # the armpit
def yodel(f=392, d=.24): t = T(d); v = f * (1 + .012 * np.sin(2 * np.pi * 6 * t) + .06 * np.exp(-t * 60)); ph = 2 * np.pi * np.cumsum(v) / SR; return fade(flt(sum(np.sin(k * ph) / k ** 1.1 for k in range(1, 9)), 'band', [350, 2600]) + .7 * flt(sum(np.sin(k * ph) / k for k in range(1, 9)), 'band', [650, 1150]), .02, .06)
snare = lambda: join(.3, (0, flt(nz(.22), 'band', [1100, 7000]) * ex(.22, 20)), (0, sweep(.12, 230, 160) * ex(.12, 26) * .7))
cymbal = lambda d=1.2: fade(flt(nz(d), 'high', 5200) * np.exp(-T(d) * 4), .002, .2)
def pencil(d=1., r=7.5): t = T(d); q = np.abs(np.sin(np.pi * r * t + .5 * np.sin(2 * np.pi * 1.3 * t))); return fade((flt(nz(d), 'band', [1800, 5200]) + .5 * flt(nz(d), 'band', [500, 1100])) * (.12 + q ** 1.6) * (.75 + .25 * np.sin(2 * np.pi * 47 * t)), .02, .06)   # a pencil on paper, r strokes a second
def rubout(d=.8, r=6.): t = T(d); q = np.abs(np.sin(np.pi * r * t)); return fade(flt(nz(d), 'band', [260, 1500]) * (.15 + q ** 1.3) + .1 * np.sin(2 * np.pi * np.cumsum(480 + 160 * q) / SR) * q, .02, .08)   # an eraser on paper
def fire(d=1.4): t = T(d); return fade(flt(nz(d), 'low', 700) * (.7 + .3 * np.sin(2 * np.pi * 9 * t)) + 1.1 * flt(nz(d), 'band', [1500, 6000]) * (np.random.default_rng(3).random(len(t)) > .9988).astype(float).cumsum().__mod__(2) * .35, .08, .3)
def purr(d=1.3): t = T(d); return fade(flt(nz(d) + np.sin(2 * np.pi * 62 * t), 'band', [45, 520]) * (.4 + .6 * (np.sin(2 * np.pi * 24 * t) > -.1)) * (.75 + .25 * np.sin(2 * np.pi * 1.4 * t)), .15, .25)
def siren(d=1.8): t = T(d); ph = 2 * np.pi * np.cumsum(690 + 210 * np.sign(np.sin(2 * np.pi * 1.6 * t))) / SR; return fade(flt(np.sign(np.sin(ph)) * .6 + np.sin(ph), 'low', 2600), .01, .15)
def pluck(f=440, d=.7): t = T(d); return fade(sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (3.5 + 2.2 * k)) / k for k in range(1, 7)), .002, .06)   # one guitar string
FX = dict(pencil=pencil, rubout=rubout, fire=fire, purr=purr, siren=siren, pfft=pfft, yodel=yodel, snare=snare, cymbal=cymbal, pluck=pluck, bark=bark, heart=heart, coin=coin, giggle=giggle, bonk=bonk, splash=splash, rain=rain, click=click, motor=motor, cheer=cheer, deflate=deflate, squeak=squeak, meow=meow, growl=growl, school=school, buzz=buzz, switch=switch, crickets=crickets, creak=creak, step=step, whoosh=whoosh, pop=pop, slide=slide, thud=thud, boing=boing, ding=ding, latch=latch, cloth=cloth, birds=birds, street=street, snore=snore, gasp=gasp, riser=riser, sting=sting, bell=bell)
def put(bus, t, x, g=1, pan=0):
    i = int(round(t * SR)); 
    if i < 0: x = x[-i:]; i = 0
    e = min(len(bus), i + len(x)); a = (pan + 1) * np.pi / 4
    if e > i: bus[i:e, 0] += x[:e - i] * g * np.cos(a) * 1.414; bus[i:e, 1] += x[:e - i] * g * np.sin(a) * 1.414
fx = np.zeros((N, 2), np.float32)
for c in Q['fx']: 
    if c['fx'] not in FX: sys.exit('no effect called ' + c['fx'] + '; there are: ' + ', '.join(FX))
    x = FX[c['fx']](*c.get('a', [])); put(fx, c['t'], x / np.abs(x).max(), c.get('g', .5), c.get('pan', 0))
# music: chords per mood (bass note, chord), plucked pattern in eighths, gentle shaker
MOOD = dict(playful=([(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])], [0, 2, 1, 2, 0, 2, 1, 2], 1), mystery=([(45, [57, 60, 63]), (44, [56, 60, 63]), (45, [57, 60, 63]), (40, [56, 59, 64])], [0, None, 1, None, 2, None, 1, None], .5), tension=([(45, [57, 60, 63]), (46, [58, 61, 64])], [0, 0, 1, 0, 2, 0, 1, 0], .8), warm=([(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])], [0, 1, 2, 1, 0, 1, 2, 1], .6), silence=([(45, [57])], [None] * 8, 0))
MOOD.update(sunny=([(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])], [0, 1, 2, 1, 2, 1, 0, 2], 1), sad=([(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])], [0, None, None, 1, None, None, 2, None], 0))
mu = np.zeros((N, 2), np.float32); S = Q.get('music', [])
def flow():   # one tune from the first to the last second: one clock, the tempo glides, a new mood starts on the next bar, 'silence' only takes the drums away
    from functools import lru_cache
    M = lru_cache(None)(lambda m: mar(m, 1.1)); B = lru_cache(None)(lambda m: bass(m, .6)); pads, dry = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)
    first = next((s for s in S if s['mood'] != 'silence'), dict(mood='playful', bpm=110)); real = [s for s in S if s['mood'] != 'silence' and s['t'] > 0]
    def at(t):   # mood now; parts shorter than 2 bars are skipped, so the tune is never cut into pieces
        m = first
        for i, s in enumerate(real):
            if s['t'] <= t and (real[i + 1]['t'] if i + 1 < len(real) else D) - s['t'] > 4: m = s
        return m
    quiet = lambda t: ([s for s in S if s['t'] <= t] or [first])[-1]['mood'] == 'silence'
    pull = lambda s: 104 + (s.get('bpm', 112) - 104) * .45; bpm = pull(at(0)); t = 0.; bar = 0; last = None; shg = 0.
    while t < D:
        m = at(t + .25); bpm += np.clip(pull(m) - bpm, -3, 3); e8 = 30 / bpm; ch, pat, sh = MOOD[m['mood']]; c = ch[bar % len(ch)]; L = 8 * e8; pl = m['mood'] == 'playful'
        d = L + .9; x = strings(c[1], d) * np.minimum(1, T(d) / .7) * np.minimum(1, (d - T(d)) / .9); g = .26 if pl else .5; put(pads, t - .1, x, g, -.25); put(pads, t - .088, x, g * .8, .3)   # the chords overlap: no hole between bars
        for k in range(8):
            u = t + k * e8 + (e8 * .12 if k % 2 else 0); q = pat[k]; shg += ((0 if quiet(u) else sh) - shg) * .3; h = 1 + .06 * np.sin(bar * 1.7 + k * 2.1)
            if q is None and k == 4: q = 1
            if q is not None: put(dry, u, M(c[1][q] + 12), (.34 if k % 4 else .46) * h, -.25 + .25 * q)
            if bar % 4 == 3 and k in (5, 7): put(dry, u, M(c[1][(k // 2) % 3] + 24), .13, .35)   # a small answer at the end of every fourth bar
            if k in (0, 3, 4, 6) and (sh > .5 or k in (0, 4)): put(dry, u, B(c[0] - 12 + (7 if k == 6 else 0)), .55 * (1 if sh or k == 0 else .7))
            if shg > .04: put(dry, u, flt(nz(.05), 'high', 6500) * ex(.05, 80), .05 * shg * (1.5 if k % 2 else 1), .3)
            if shg > .5 and k % 4 == 2: put(dry, u, flt(nz(.12), 'band', [1200, 4200]) * ex(.12, 38), .12 * shg, .1)
        t += L; bar += 1
    n = int(1.6 * SR); dry += pads; del pads
    for c in (0, 1): ir = flt(nz(1.6), 'band', [250, 5200]) * np.exp(-T(1.6) * 4.2); ir /= np.sqrt((ir ** 2).sum()); dry[:, c] += .2 * sg.oaconvolve(dry[:, c], ir)[:N].astype(np.float32)   # a small warm room
    return dry
FLOW = Q.get('music_flow', True)
if FLOW and S: mu = flow()
for i, s in enumerate([] if FLOW else S):
    a, b = s['t'], S[i + 1]['t'] if i + 1 < len(S) else D; ch, pat, sh = MOOD[s['mood']]; e8 = 30 / s.get('bpm', 116); n = int(np.ceil((b - a) / e8 - .02)); i0 = int(a * SR); ln = max(1, min(N, int(np.ceil(b * SR))) - i0); tmp = np.zeros((ln, 2), np.float32)   # only this part of the film: long films would not fit in memory
    if s['mood'] == 'silence': continue
    for k in range(n):
        t = a - i0 / SR + k * e8 + (e8 * .12 if k % 2 else 0); c = ch[(k // 8) % len(ch)]; q = pat[k % 8]
        if q is not None: put(tmp, t, mar(c[1][q] + 12), .34 if k % 4 else .46, -.25 + .25 * q)
        if k % 8 in (0, 3, 4, 6) and (sh > .5 or k % 8 in (0, 4)): put(tmp, t, bass(c[0] - 12 + (7 if k % 8 == 6 else 0)), .55)
        if k % 8 == 0: put(tmp, t, strings(c[1], e8 * 8.3), .5 if s['mood'] != 'playful' else .2)
        if sh: put(tmp, t, flt(nz(.05), 'high', 6500) * ex(.05, 80), .05 * sh * (1.5 if k % 2 else 1), .3)
        if sh > .7 and k % 4 == 2: put(tmp, t, flt(nz(.12), 'band', [1200, 4200]) * ex(.12, 38), .12, .1)
    g = np.clip((b - (i0 + np.arange(ln)) / SR) / .06, 0, 1).astype(np.float32); mu[i0:i0 + ln] += tmp * g[:, None]
rms = lambda x: np.sqrt((x ** 2).mean() + 1e-12); talk = np.abs(vo) > .02; vr = rms(vo[talk]) if talk.any() else .1; vo = vo * (.12 / vr) if talk.any() else vo
if np.abs(mu).max() > 0:
    mu *= .12 * Q.get('music_level', .34) / rms(mu[np.abs(mu).max(1) > 1e-4]); e = sg.lfilter([1 - np.exp(-1 / (.12 * SR))], [1, -np.exp(-1 / (.12 * SR))], np.abs(vo)); e = np.clip(e / .05, 0, 1); e = sg.sosfiltfilt(sg.butter(1, (.45 if FLOW else 3) / (SR / 2), output='sos'), e); mu *= (1 - .42 * np.clip(e, 0, 1))[:, None].astype(np.float32); del e
    fi, fo = Q.get('fade_in', .15), Q.get('fade_out', .5); t = np.arange(N) / SR; mu *= (np.clip(t / fi, 0, 1) * np.clip((D - t) / fo, 0, 1))[:, None].astype(np.float32); del t
if os.environ.get('MUSIC'): sf.write(os.environ['MUSIC'], mu, SR, subtype='PCM_16')
fx *= Q.get('fx_level', .3); fx += mu; del mu; fx += vo[:, None].astype(np.float32); mix = fx; end = np.ones(N); m = int(.04 * SR); end[-m:] = np.linspace(1, 0, m); mix *= end[:, None].astype(np.float32); del end
pk = lambda x: np.abs(sg.resample_poly(x, 4, 1, axis=0)).max()
def lufs(f): q = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; q = q[q.rindex('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)', q)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', q)[1])
def limit(x, c=.72): # look-ahead limiter: only touches the loudest moments
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    g = np.minimum(1, c / np.maximum(np.abs(x).max(1), 1e-9)); g = uniform_filter1d(minimum_filter1d(g, int(.006 * SR)), int(.006 * SR)); return x * g[:, None]
g = 1.
for _ in range(4): y = limit(mix * g); sf.write(O + 'mix.wav', y, SR, subtype='PCM_24'); L, K = lufs(O + 'mix.wav'); g *= 10 ** ((-14 - L) / 20)
if os.path.exists(O + 'picture.mp4'): subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-i', O + 'picture.mp4', '-i', O + 'mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', O + 'final.mp4'], check=True)
    # check: the voice must still start where it was recorded
f = O + ('final.mp4' if os.path.exists(O + 'final.mp4') else 'mix.wav'); L, K = lufs(f); z = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); n = min(len(z), N, 240 * SR); c = sg.correlate(z[:n], vo[:n], 'full', method='fft'); off = (int(np.argmax(np.abs(c))) - (n - 1)) / SR * 1000 if talk.any() else 0
if f.endswith('mp4'): i = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-show_entries', 'stream=codec_name,width,height,nb_read_frames,r_frame_rate', '-of', 'json', f], capture_output=True, text=True).stdout)['streams'][0]; print(i['width'], 'x', i['height'], i['r_frame_rate'], i['nb_read_frames'], 'frames, expected', round(D * Q.get('fps', 30)))
print(f'{f}: {L:.1f} LUFS, peak {K:.1f} dB, voice offset {off:.1f} ms, {len(Q["fx"])} effects'); ok = abs(L + 14) < 1 and K < -1 and abs(off) < 12; print('ready' if ok else 'CHECK THIS'); sys.exit(0 if ok else 1)
