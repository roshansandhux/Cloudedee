#!/usr/bin/env python3
"""Original score + sound design for doc18 "What If Apple Went Bankrupt Tomorrow?". Tune: a proud six-note "start-up" tune whose LAST note is
missing in every chapter; it is only played at the very end, on the printed photos. Instruments come from make_doc17_audio.py (tonal only, no chirpy sounds).
usage: make_doc18_audio.py <timing.json> <out_dir>"""
import os, sys
_h = os.path.dirname(os.path.abspath(__file__)); _s = open(os.path.join(_h, 'make_doc17_audio.py')).read()
exec(_s[:_s.index("\nbedto(0, 'k01")])  # instruments + helpers + nochirp rule
rng = np.random.default_rng(18)
import nochirp; nochirp.apply(globals())  # OWNER RULE: no bird-like sounds
FIRST = {}
for l in LINES: FIRST.setdefault(l['scene'], l['id'])
START = [55, 60, 62, 67, 65, 62, 60]  # last note (60) = home, held back until the ending
def startup(a, gain=0.055, step=0.62, shift=0, end=1e9, home=False, voice='piano'):
    for i, m in enumerate(START if home else START[:-1]):
        t = a + i * step * (1 if i < 6 else 1.25)
        if t > end: break
        if voice == 'piano': piano(m + 12 + shift, t, gain, pan=-0.2 + 0.07 * i, dec=3.0)
        elif voice == 'pluck': pluck(m + shift, t, gain * 0.9, 600, 0.35, pan=0.2)
        elif voice == 'bell': bell(m + shift, t, gain * 0.8)
        else: flute(m + shift, t, step * 0.85, gain * 0.6)
        if i in (0, 3, 6): piano(m + shift, t, gain * 0.6, dec=3.6)
def office(a, b, bpm=104, gain=0.04):  # neat keynote pulse: muted plucks + round bass
    beat = 60 / bpm; t = a; k = 0
    while t < b - 0.3:
        ch = C[(k // 8) % 4]
        if k % 2 == 0: bass(ch[0] - 12, t, beat * 0.7, 0.05)
        pluck(ch[[0, 2, 3, 2][k % 4]], t, gain, 520, 0.22, pan=0.3 * (-1) ** k); t += beat; k += 1
    pad(C[0], a, b, 0.03, 620)
def cast(n, spec, end=None):
    q = [tuple(x.split(':')) for x in spec.split()]
    for k, (sc, bed) in enumerate(q):
        a = (0.1 if n == 0 else s0(n)) if k == 0 else la(FIRST[sc]); b = G(FIRST[q[k + 1][0]]) if k + 1 < len(q) else (end or CH[n + 1])
        if bed == 'start': low(a, b, CM[0], 0.045, 480); startup(a + 0.5, end=b - 1)
        elif bed == 'office': office(a, b, 100 + 4 * (k % 3)); startup(a + 1.2, 0.035, 0.6, 0, b - 1, voice='pluck')
        elif bed == 'lux': luxbed(n, CM, 48, 86 + 4 * (k % 3), 0.85, 0, a=a, b=b)
        elif bed == 'tense': tense(a, b, 31 + (k % 2), 0.85, 88 + 4 * (k % 3))
        elif bed == 'warm': warm(a, b); duet(a + 0.5, b, 57, 0.04, 1.7)
        elif bed == 'home': warm(a, b, 0.05); startup(a + 0.8, 0.045, 0.8, 0, b - 1)
        elif bed == 'drum': drum(a, b, 96, 0.075); low(a, b, AM[k % 4], 0.055, 560)
        elif bed == 'plk': plk(a, b, CM if k % 2 else C, 110, 0.04); pad((CM if k % 2 else C)[k % 4], a, b, 0.04, 700)
        elif bed == 'dark': dark(n, CM, 48, 0.95, 'pulse', 520, a=a, b=b)
        elif bed == 'hush': low(a, b, [33, 45], 0.032, 300)
        elif bed == 'beat': drone(31, a, b, 0.05, 230); low(a, b, CM[k % 4], 0.05, 440); pulse(a + 0.4, b - 0.4, 70, 0.1)
        elif bed == 'clock': low(a, b, CM[k % 4], 0.045, 460); clock(a, b, 0.02, 70); cinebass(a, b, 31, 0.045, 60 / 70 * 4)
        else: raise SystemExit('bed? ' + bed)
cast(0, 'wake:hush filed:start panic:tense myth:beat plan:drum tess:home'); ends(1)
cast(1, 'court:clock word:plk freeze:beat papers:lux line:drum news:tense bag:hush'); ends(2)
cast(2, 'bell:office halt:tense breaker:beat brakes:clock lehman:dark youown:warm funds:lux spread:tense bonds:plk noon:hush'); ends(3)
cast(3, 'works:office pay:plk cords:beat macday:clock reset:tense clock3:lux berry:dark lights:office cash2:warm data:dark card:drum'); ends(4)
cast(4, 'owed:home whose:lux street:office rush:drum door:beat keys:tense subs:clock choice:warm'); ends(5)
cast(5, 'parts:plk stop:drum promise:lux cirrus:clock gt:tense imag:beat town:warm city:dark bag2:hush'); ends(6)
cast(6, 'store:home wages:office circuit:dark count:drum shares:lux nortel:clock after:beat seeds:warm'); ends(7)
cast(7, 'hole:office race:drum lg:plk google:lux micro:beat switch:warm solve:tense solve2:dark'); ends(8)
cast(8, 'safe:lux debt:office test1:clock test2:beat run:tense past:dark rescue:warm one:plk ways:drum'); ends(9)
cast(9, 'small:dark big:beat credit:clock cashflow:lux ideas:hush rescue2:drum regrow:home'); ends(10)
cast(10, 'verdict:lux never:dark lessons:plk yours:hush tessend:warm', la(FIRST['last']) - 0.2)
pad([48, 55, 60, 64], la(FIRST['last']), END - 1.2, 0.05, 520); startup(pp('j14', 0.5), 0.05, 0.75); startup(pp('j16', 0.98), 0.07, 0.72, 0, 1e9, True)
for l, p in (('k02', 0.5), ('k06', 0.6), ('a10', 1.0), ('b04', 0.7), ('b07', 0.6), ('b20', 0.7), ('d05', 0.5), ('e12', 0.9), ('e24', 0.7), ('f10', 0.9), ('g12', 0.8), ('g16', 1.0), ('h07', 0.9), ('h10', 0.7), ('h22', 0.9), ('i14', 0.7), ('j01', 0.5), ('j14', 0.7), ('j15', 0.9), ('j16', 0.8)): hole(la(l), p, 0.12, 1.0)
# ===== sound design
for l, q in (('k02', 0.66), ('k04', 0.0), ('a10', 0.8), ('b04', 0.66), ('b07', 0.18), ('e12', 0.6), ('g01', 0.62), ('g12', 0.56), ('h10', 0.02), ('i01', 0.4), ('j04', 0.78)): sub_boom(pp(l, q), 0.4, f0=42, dec=2.2, buf=sfx)
for l, q in (('k03', 0.72), ('k09', 0.05), ('a04', 0.36), ('a15', 0.82), ('b06', 0.62), ('b14', 0.5), ('c04', 0.7), ('c08', 0.72), ('c11', 0.66), ('c20', 0.2), ('d11', 0.7), ('d12', 0.42), ('e05', 0.52), ('e06', 0.86), ('e23', 0.86), ('f04', 0.88), ('f18', 0.8), ('f19', 0.55), ('g17', 0.35), ('h04', 0.06), ('h06', 0.54), ('i09', 0.5), ('i18', 0.88), ('j02', 0.3)): stamp(pp(l, q), 0.22)
for l, q in (('a01', 0.78), ('a12', 0.84), ('a13', 0.3), ('d15', 0.1), ('d15', 0.25), ('d15', 0.4), ('g10', 0.1), ('j13', 0.82)): knock(pp(l, q), 0.16, 480)
for l, q in (('h05', 0.05), ('e09', 0.02)): vault(pp(l, q), 0.16)
for l in ('b01', 'h02', 'h03', 'd07', 'c16'): coins(pp(l, 0.3), 2, 0.08)
for l, q, d in (('e05', 0.0, 2.6), ('e04', 0.0, 1.4), ('i10', 0.0, 3.2), ('e08', 0.52, 2.4)): engine(pp(l, q), d, 0.03, 74)
for l, q in (('k01', 0.05), ('e13', 0.05), ('e13', 0.4), ('f16', 0.1), ('f16', 0.45)):
    for j in range(2): low_note(pp(l, q) + j * 0.32, 55, 0.07, 0.25)  # soft low buzz of a phone
pulse(la('h23'), pp('h24', 0.42), 78, 0.13); pulse(la('b04'), pp('b04', 0.66), 84, 0.12)
write(f'{OUT}/music.wav', reverb(mus, 0.27, 2.4)); write(f'{OUT}/sfx.wav', reverb(sfx, 0.2, 1.8), 0.6)
print('ok', round(DUR, 1))
