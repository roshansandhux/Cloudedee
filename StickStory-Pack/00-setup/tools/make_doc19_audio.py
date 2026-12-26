#!/usr/bin/env python3
"""Original score + sound design for doc19 "I Woke Up in 1920 With $20". One round "coin" tune that ends on the note it starts on (a loop, like the coin).
It is dressed in each era: soft stride piano (1926), swing bass (1929), low strings (1932), waltz (the boring plan), warm groove (1970), night pulse, home.
usage: make_doc19_audio.py <timing.json> <out_dir>"""
import os, sys
_h = os.path.dirname(os.path.abspath(__file__)); _s = open(os.path.join(_h, 'make_doc17_audio.py')).read()
exec(_s[:_s.index("\nbedto(0, 'k01")])
rng = np.random.default_rng(19)
import nochirp; nochirp.apply(globals())  # OWNER RULE: no bird-like sounds
c4 = [(48, 52, 55, 60), (45, 52, 55, 60), (50, 53, 57, 60), (43, 50, 53, 59)]            # C Am Dm G
mn = [(45, 48, 52, 57), (41, 48, 53, 57), (38, 50, 53, 57), (40, 47, 52, 56)]            # Am F Dm E
sun = [(41, 48, 53, 57), (43, 50, 55, 59), (48, 52, 55, 60), (45, 52, 57, 60)]           # F G C Am
TUNE = [60, 64, 67, 69, 67, 64, 62, 60]
def tune(a, end, step=0.5, gain=0.05, sh=0, voice='piano'):
    for i, m in enumerate(TUNE):
        t = a + i * step
        if t > end - 0.4: return
        (piano if voice == 'piano' else lambda m, t, g: flute(m, t, step * 0.9, g * 0.6) if voice == 'flute' else pluck(m, t, g, 600, 0.35))(m + sh, t, gain)
def stride(a, b, bpm=126, ch=c4, gain=0.05, swing=0.0, vm=1.0):  # oom-pah: bass note, chord
    q = 60 / bpm; t = a; k = 0
    while t < b - 0.25:
        c = ch[(k // 4) % 4]
        if k % 2 == 0: bass(c[0] - 12 if k % 4 == 0 else c[0] - 5, t, q * 0.8, 0.075)
        else:
            for j, m in enumerate(c[1:]): piano(m + 12, t + swing * q * 0.1, gain * 0.55, pan=-0.2 + 0.2 * j, dec=0.5)
        t += q; k += 1
    n = 0; t = a + 4 * q
    while t + 8 * q < b and vm: tune(t, b, q, gain * 0.95 * vm, 0 if n % 2 == 0 else 0); t += 16 * q; n += 1
def swingb(a, b, bpm=132, ch=c4): 
    q = 60 / bpm; t = a; k = 0
    while t < b - 0.25:
        c = ch[(k // 4) % 4]; bass([c[0] - 12, c[1] - 12, c[2] - 12, c[1] - 12][k % 4], t, q * 0.8, 0.075)
        if k % 2: hand(t, 0.045, 150, 0.2); pluck(c[1 + k % 3] + 12, t + q * 0.6, 0.04, 700, 0.3, pan=0.3)
        t += q; k += 1
    tune(a + 4 * q, b, q, 0.045)
def blue(a, b, k=0): strings([m - 12 for m in mn[k % 4][:3]] + [mn[k % 4][3]], a, b, 0.055, 520, att=1.2, rel=1.6); tune(a + 1.2, b, 1.05, 0.04, -3)
def waltz(a, b, bpm=138, ch=sun):
    q = 60 / bpm; t = a; k = 0
    while t < b - 0.25:
        c = ch[(k // 6) % 4]
        if k % 3 == 0: bass(c[0] - 12, t, q * 1.4, 0.065)
        else: [pluck(m + 12, t, 0.028, 650, 0.35, pan=0.25) for m in c[1:3]]
        t += q; k += 1
    tune(a + 3 * q, b, q * 1.5, 0.042, 5)
def groove(a, b, bpm=104, ch=c4):
    q = 60 / bpm / 2; pat = [1, 0, 0, 1, 0, 1, 1, 0]; t = a; k = 0
    while t < b - 0.25:
        c = ch[(k // 16) % 4]
        if pat[k % 8]: bass(c[0] - 12 + (7 if k % 8 == 6 else 0), t, q * 1.1, 0.08)
        if k % 8 == 0: kick(t, 0.1)
        if k % 8 == 4: hand(t, 0.06, 170)
        if k % 4 == 2: [piano(m + 12, t, 0.02, dec=0.5) for m in c[1:]]
        t += q; k += 1
    tune(a + 8 * q, b, q * 2, 0.04)
def night(a, b): strings([33, 45, 52], a, b, 0.045, 380, att=0.9, rel=1.2); pulse(a + 0.3, b - 0.3, 66, 0.09); tune(a + 1, b, 1.2, 0.028, -3)
def home(a, b): warm(a, b, 0.045); tune(a + 0.6, b, 0.8, 0.05, 0); tune(a + 8.5, b, 0.8, 0.045, 5)
def hush(a, b): strings([36, 43, 52], a, b, 0.03, 340, att=0.8, rel=1.0)
BD = dict(st=stride, sw=swingb, bl=blue, wz=waltz, gr=groove, nt=night, hm=home, hu=hush, s2=lambda a, b: stride(a, b, 138, sun, 0.048), s3=lambda a, b: stride(a, b, 112, mn, 0.045), te=lambda a, b: tense(a, b, 33, 0.8, 92))
SEQ = 'a01:st a02:s2 a04:st a05:hu a07:s3 a08:s2 | b01:s2 b02:hu b03:st b05:hu b06:sw b08:s2 b09:sw b11:wz | c01:s2 c02:s3 c03:st c04:bl c05:wz c07:hu c08:s2 c09:sw c11:st | d01:st d02:bl d03:wz d04:s3 d05:nt d06:s3 d07:hu d08:s2 d09:sw d12:te d14:hu | e01:sw e02:hu e03:te e05:bl e07:bl e08:wz e09:st e11:sw e12:hu e13:wz e14:te | f01:bl f02:hu f03:wz f04:hu f05:wz f06:s3 f07:s2 f10:st f11:wz | g01:s2 g03:hu g04:hm g05:s3 g06:s2 g07:gr g08:hu g09:gr g11:sw g12:gr | h01:hm h02:gr h03:hm h05:hu h06:nt h07:hu h08:bl h10:hm h11:st h12:wz h13:sw h14:hu h16:hu h17:st'
Q = [x.split(':') for x in SEQ.replace('|', ' ').split()]; cards = {c['f0'] / 30: c['f1'] / 30 for c in TJ['chapters'] if c['n'] > 1}
for i, (l, b) in enumerate(Q):
    a = 0.05 if i == 0 else la(l) - 0.12; e = la(Q[i + 1][0]) - 0.12 if i + 1 < len(Q) else DUR - 1.0
    for s0_ in cards:
        if a < s0_ < e: e = s0_
    BD[b](a, e + 0.15)
for s0_, e in cards.items():  # chapter card: coin lands, short stride fill
    tom(s0_ + 0.05, 0.2, 80); coins(s0_ + 0.85, 2, 0.12)
    for i, m in enumerate((55, 60, 64, 67)): piano(m, s0_ + 0.2 + i * 0.2, 0.06)
    [piano(m, s0_ + 1.25, 0.05, dec=1.6) for m in (48, 55, 64, 72)]
for l, p in (('a03', .4), ('a06', .4), ('b05', .5), ('b11', .3), ('d07', .8), ('d15', .4), ('e02', .5), ('e10', .6), ('f04', .5), ('h04', .4), ('h05', .6), ('h07', 1.0), ('h12', .3), ('h16', .8)): hole(la(l), p, 0.1, 0.9)
# ===== sound design
for l, q in (('b08', .77), ('b08', .9), ('c03', .3), ('c11', .72), ('d11', .62), ('e09', .84), ('f10', .8), ('g07', .82), ('g12', .66), ('h07', .35)): coins(pp(l, q), 2, 0.1); sub_boom(pp(l, q), 0.2, f0=50, dec=1.4, buf=sfx)
for l, q in (('a05', .3), ('a08', .68), ('d08', .46), ('d10', .5), ('d10', .78), ('d13', .33), ('g10', .4), ('h13', 0), ('h14', .48)): coins(pp(l, q), 2, 0.09)
for l, q in (('c08', .84), ('d12', .34), ('e02', .5), ('e03', .76), ('e06', .26), ('f01', .32), ('g07', .3), ('h11', .5), ('h13', .45)): stamp(pp(l, q), 0.2)
for l, q in (('a02', .52), ('b04', .72), ('e05', .24), ('e14', .12), ('f02', .8), ('h05', .74), ('h12', .7), ('h17', 1.0)): sub_boom(pp(l, q), 0.42, f0=42, dec=2.2, buf=sfx)
for l, q in (('a01', .16), ('a04', .3), ('a07', .25), ('a07', .35), ('a07', .46), ('a07', .66), ('b01', .34), ('b03', .74), ('b06', .1), ('b07', .12), ('b07', .24), ('b07', .34), ('b07', .5), ('b08', .42), ('b08', .56), ('b08', .66), ('c01', .56), ('c02', .6), ('c02', .7), ('c02', .8), ('c05', .7), ('c06', .7), ('c12', .02), ('c12', .24), ('d03', .1), ('d08', .1), ('d13', .13), ('d13', .49), ('e13', .02), ('e13', .3), ('f05', .3), ('f05', .76), ('f07', .3), ('f07', .86), ('f09', .3), ('f09', .86), ('g01', .78), ('g04', .38), ('g04', .42), ('g04', .62), ('g04', .82), ('g06', .36), ('g06', .44), ('g06', .54), ('g09', .66), ('g09', .72), ('h09', .04), ('h09', .27), ('h09', .6), ('h11', .62), ('h11', .76), ('h12', .02), ('h12', .24)): tom(pp(l, q), 0.12, 110)
for i in range(7): thud(pp('b04', .74) + 0.12 + i * 0.13, 0.12); thud(pp('h17', 1.0) + 0.12 + i * 0.13, 0.12)  # pickles rolling
thud(pp('g02', .82), 0.4); thud(pp('e07', .84), 0.15); thud(pp('e10', .4), 0.3); vault(pp('g09', .42), 0.12)
for l, q, d in (('a01', 0, 2.4), ('a08', .62, 2), ('e03', .54, 3.2), ('e11', 0, 2.4), ('g02', .74, 1)): engine(pp(l, q), d, 0.022, 72)
for i in range(3): sub_boom(pp('h01', .1) + i * 0.7, 0.16, f0=60, dec=1.0, buf=sfx)  # soft far-away fireworks
clock(pp('b11', .2), pp('b11', .8), 0.05, 120); clock(pp('e02', .62), pp('e02', 1), 0.05, 90); clock(pp('f06', .72), pp('f06', 1), 0.05, 90); clock(pp('h12', .74), pp('h12', 1), 0.05, 120)
write(f'{OUT}/music.wav', reverb(mus, 0.22, 1.8)); write(f'{OUT}/sfx.wav', reverb(sfx, 0.16, 1.4), 0.6)
print('ok', round(DUR, 1))
