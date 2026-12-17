#!/usr/bin/env python3
"""Original score + sound design for the full Finnomics documentary doc01 ("How Money Travels Around the World", ~21 min).
Everything is synthesised with numpy (no downloaded audio). Owner rule (2026-12-17): NO noise-based sounds
("shh" whooshes, risers, hiss, room tone, noise in drums/hats) – only tonal instruments, sine kicks/subs, tonal ticks, pops and chimes.
usage: make_doc01_full_audio.py <timing.json> <out_dir>  -> music.wav, sfx.wav (48 kHz stereo)"""
import sys, json, wave, numpy as np

SR = 48000
TJ = json.load(open(sys.argv[1])); OUT = sys.argv[2]
DUR = TJ['frames'] / 30.0 + 0.2
N = int(DUR * SR); rng = np.random.default_rng(7)
fr = lambda frame: frame / 30.0
LINES = TJ['lines']; LID = {l['id']: l for l in LINES}
la = lambda i, off=0: LID[i]['f0'] / 30 + off / 30  # line start (s) + frame offset
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def write(path, st, peak=0.89):
    st = st / max(1e-9, np.abs(st).max()) * peak
    w = wave.open(path, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).T.copy().tobytes()); w.close()
def lpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / cut) ** 4), len(x))
def env(n, a, r):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-t / max(r, 1e-4))
def place(buf, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(buf.shape[1], i + len(sig))
    if i < 0 or i >= buf.shape[1] or j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[0, i:j] += sig[:j - i] * gain * l * 1.41; buf[1, i:j] += sig[:j - i] * gain * r * 1.41
def reverb(st, mix=0.25, dec=1.8, block=60.0):
    """block-wise FFT convolution reverb (smooth exponential IR; a reverb tail, not an audible noise sound)."""
    n = int(dec * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / dec); ir = lpf(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    out = np.zeros((2, st.shape[1] + n)); B = int(block * SR); F = 1 << (B + n - 1).bit_length()
    for c in range(2):
        H = np.fft.rfft(np.roll(ir, c * 113), F)
        for s in range(0, st.shape[1], B):
            seg = st[c, s:s + B]; y = np.fft.irfft(np.fft.rfft(seg, F) * H, F)[:len(seg) + n]; out[c, s:s + len(y)] += y
    return st * (1 - mix) + out[:, :st.shape[1]] * mix

# ================================================================== instruments (all tonal)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def pad(notes, t0, t1, gain=0.12, bright=900, att=1.2, rel=1.5, buf=None):
    buf = mus if buf is None else buf
    n = int((t1 - t0 + rel) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        for d in (-0.07, 0.0, 0.08):
            ph = 2 * np.pi * hz(m) * (1 + d / 100) * t; sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.33
    sig = lpf(sig, bright); e = np.minimum(1, t / att) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / (rel / 3)), 1)
    place(buf, sig * e / len(notes), t0, gain)
def piano(m, t0, gain=0.22, pan=0.0, dec=2.4):
    n = int(dec * 1.6 * SR); t = np.arange(n) / SR; f0 = hz(m)
    sig = sum(np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k * k)) * (0.6 ** (k - 1)) for k in range(1, 6))
    place(mus, sig * env(n, 0.004, dec / 2.2) * (1 - np.exp(-t * 40)), t0, gain, pan)
def pluck(m, t0, gain=0.1, cut=1800, dec=0.22, pan=0.0):
    n = int(0.6 * SR); t = np.arange(n) / SR; ph = hz(m) * t
    sig = (2 * (ph % 1) - 1) + 0.5 * (2 * ((ph * 1.005) % 1) - 1)
    place(mus, lpf(sig, cut) * env(n, 0.002, dec), t0, gain, pan)
def bell(m, t0, gain=0.1, pan=0.0, buf=None):
    n = int(2.5 * SR); t = np.arange(n) / SR; f0 = hz(m)
    s = (np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.76 * t) * np.exp(-t * 3) + 0.2 * np.sin(2 * np.pi * f0 * 5.4 * t) * np.exp(-t * 6)) * env(n, 0.002, 0.7)
    place(mus if buf is None else buf, s, t0, gain, pan)
def bass(m, t0, d, gain=0.16):
    n = int((d + 0.4) * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(4 * np.pi * hz(m) * t)
    e = np.minimum(1, t / 0.03) * np.where(t > d, np.exp(-(t - d) / 0.12), 1) * (0.75 + 0.25 * np.exp(-t * 2))
    place(mus, s * e, t0, gain)
def kick(t0, gain=0.3, f0=58, buf=None):  # pure sine kick (no noise click)
    n = int(0.6 * SR); t = np.arange(n) / SR; f = f0 + 90 * np.exp(-t * 32)
    place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.2), t0, gain)
def sub_boom(t0, gain=0.5, f0=52, dec=2.2, buf=None):
    n = int(dec * 2 * SR); t = np.arange(n) / SR; f = f0 + 40 * np.exp(-t * 9)
    place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, dec / 2.5), t0, gain)
def swell(t0, t1, notes, gain=0.12):  # tonal replacement for the old noise riser: a chord that grows into the hit
    n = int((t1 - t0) * SR); t = np.arange(n) / SR; p = t / max(1e-3, t1 - t0)
    sig = sum(np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(4 * np.pi * hz(m) * t) for m in notes) / len(notes)
    place(mus, sig * p ** 2.4, t0, gain)

# ---------- sfx (tonal)
def tone(f0, d, a=0.003, r=None):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t) * env(n, a, r or d / 4)
def tick(t0, gain=0.1, f0=2200, pan=0.0): place(sfx, tone(f0, 0.03, 0.0005, 0.006), t0, gain, pan)
def pop(t0, gain=0.18, f0=600, pan=0.0):
    n = int(0.15 * SR); t = np.arange(n) / SR; f = f0 * (1 + 1.5 * np.exp(-t * 40)); place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.04), t0, gain, pan)
def chime(t0, notes, gain=0.18, gap=0.09):
    for i, m in enumerate(notes):
        n = int(1.2 * SR); tt = np.arange(n) / SR; f0 = hz(m)
        s = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt * 8)) * env(n, 0.002, 0.35)
        place(sfx, s, t0 + i * gap, gain, pan=0.15 * i)
def thud(t0, gain=0.45):
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 60 + 120 * np.exp(-t * 25)
    place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.18), t0, gain)
def swoop(t0, gain=0.07, up=True, d=0.45):  # soft tonal glide (replaces the noise whoosh)
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = (380 + 520 * (p if up else 1 - p))
    s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)) * np.sin(np.pi * p) ** 2
    place(sfx, s, t0 - d * 0.5, gain, pan=-0.2); place(sfx, s, t0 - d * 0.5 + 0.01, gain, pan=0.2)
def beep(t0, f0=1320, gain=0.1, d=0.08, pan=0.0): place(sfx, tone(f0, d, 0.002, d / 3), t0, gain, pan)
def keyclick(t0, gain=0.05, pan=0.0):  # tonal typewriter/telex key (short damped mid tone + low knock)
    a = tone(1400 + 300 * rng.random(), 0.04, 0.0005, 0.005); place(sfx, a + tone(190, 0.04, 0.0005, 0.012)[:len(a)] * 0.8, t0, gain, pan)

# ================================================================== 1) COLD OPEN (0 – 63 s): the approved sample score, noise removed
for i, (m, t) in enumerate([(65, 0.4), (69, 0.9), (72, 1.4), (76, 1.9), (64, 2.9), (67, 3.4), (72, 3.9), (74, 4.4), (65, 5.3), (69, 5.8), (72, 6.3)]):
    piano(m, t, 0.16, pan=-0.3 + 0.12 * (i % 5))
pad([53, 60, 64], 0.0, 7.0, gain=0.07, bright=700, att=2.0)
swell(fr(186), fr(226), [62, 69, 74], 0.12); sub_boom(fr(226), 0.45)
bpm = 96; step = 60 / bpm / 4; t = fr(230); k = 0
seq = [50, 50, 57, 50, 53, 50, 57, 62]
while t < fr(938):
    prog = (t - fr(230)) / (fr(938) - fr(230)); bar = int((t - fr(230)) / (step * 16))
    root = [0, 0, -2, -4, 0, 0, -2, -5][bar % 8]
    pluck(seq[k % 8] + root, t, gain=0.05 + 0.04 * prog, cut=700 + 2300 * prog, pan=0.35 * np.sin(k / 3)); t += step; k += 1
for i, (ch, a, b) in enumerate([([50, 57, 62, 65], 7.6, 14.0), ([48, 55, 60, 64], 14.0, 20.0), ([46, 53, 58, 62], 20.0, 26.0), ([45, 52, 57, 61], 26.0, 31.4)]):
    pad(ch, a, b, gain=0.09, bright=1000 + i * 250, att=1.5, rel=1.2)
for t0 in (fr(540), fr(786)): sub_boom(t0, 0.25, f0=48, dec=1.4)
swell(fr(900), fr(940), [62, 69, 74, 77], 0.13); sub_boom(fr(944), 0.55)
for ch, a, b in [([50, 57, 62, 65, 69], 31.4, 37.6), ([46, 53, 58, 62, 65], 37.6, 41.0), ([48, 55, 60, 64, 67], 41.0, 44.6)]:
    pad(ch, a, b, gain=0.12, bright=2200, att=0.8, rel=1.0)
t = fr(944); k = 0
while t < fr(1330):
    pluck([62, 69, 65, 69, 62, 69, 67, 69][k % 8], t, gain=0.06, cut=3200, dec=0.16, pan=0.5 * np.sin(k / 2)); t += step; k += 1
for b in range(0, 18):
    tb = fr(944) + b * 60 / bpm
    if tb < fr(1328): kick(tb, 0.28 if b % 2 == 0 else 0.18, 58 if b % 4 == 0 else 70)
sub_boom(fr(1136), 0.35); sub_boom(fr(1212), 0.4)
pad([50, 57, 60, 65], 44.4, 54.4, gain=0.08, bright=800, att=1.0, rel=1.2)
for i in range(int((fr(1620) - fr(1336)) / (60 / bpm / 2))):  # clock: tonal ticks instead of noise hats
    tt = fr(1336) + i * 60 / bpm / 2; place(mus, tone(2400 if i % 2 else 1800, 0.03, 0.0005, 0.007), tt, 0.035, pan=0.4 if i % 2 else -0.4)
for m, tt in [(74, fr(1390)), (77, fr(1488)), (81, fr(1566))]: piano(m, tt, 0.12, dec=2.0)
pad([38, 50, 57], 54.2, 60.6, gain=0.11, bright=500, att=2.0, rel=0.6)
pad([74, 77, 81], 55.0, 60.4, gain=0.05, bright=3000, att=2.5, rel=0.6)
swell(fr(1740), fr(1812), [50, 57, 62, 69], 0.16); sub_boom(fr(1812), 0.7, f0=44, dec=3.0)
pad([38, 50, 57, 62, 65, 69], fr(1812), fr(1890) + 0.6, gain=0.14, bright=1600, att=0.05, rel=1.6)
piano(62, fr(1812), 0.18, dec=3.0); piano(69, fr(1812) + 0.02, 0.12, dec=3.0)
# cold-open sfx (no room tone, no espresso hiss, no whooshes)
for tt, f0 in [(1.25, 3150), (3.45, 2870), (6.0, 3320)]: place(sfx, tone(f0, 0.4, 0.001, 0.08) + tone(f0 * 2.4, 0.4, 0.001, 0.04) * 0.4, tt, 0.06, pan=0.5)
swoop(fr(126), 0.06); beep(fr(146), 1760, 0.16, 0.09)
for i in range(6): tick(fr(150) + i * 4 / 30, 0.06, 3000)
chime(fr(175), [81, 88], 0.2, 0.08); swoop(fr(226), 0.08)
for at in (296, 322, 352): pop(fr(at), 0.14, 520)
for at in (300, 336, 372): beep(fr(at), 1320, 0.1, 0.07, pan=-0.6 + (at - 300) / 60)
beep(fr(380), 990, 0.08); beep(fr(402), 1480, 0.1, 0.1); swoop(fr(440), 0.06, up=False); thud(fr(516), 0.35)
swoop(fr(560), 0.06)
for at in (590, 596, 602): tick(fr(at), 0.08, 1900)
for at in (686, 696, 706): tick(fr(at), 0.1, 2600)
chime(fr(712), [76, 83], 0.16, 0.06); thud(fr(740), 0.5)
swoop(fr(788), 0.06)
for i in range(70): tick(fr(830) + i * (fr(885) - fr(830)) / 70, 0.025 + 0.02 * rng.random(), 2000 + 1500 * rng.random(), pan=rng.uniform(-0.7, 0.7))
chime(fr(906), [74, 81], 0.14, 0.07); swoop(fr(938), 0.07)
for i, at in enumerate((962, 976, 990)): pop(fr(at), 0.14 + 0.04 * i, 500 + 180 * i)
swoop(fr(1004), 0.07)
for i in range(40): tick(fr(1050) + i * (fr(1134) - fr(1050)) / 40, 0.035, 2800, pan=0.3)
thud(fr(1136), 0.35); swoop(fr(1180), 0.06); thud(fr(1212), 0.4)
for i in range(10): beep(fr(1196 + i * 13), 900 + 120 * (i % 5), 0.03, 0.12, pan=rng.uniform(-0.8, 0.8))
swoop(fr(1332), 0.06)
for i in range(9): pop(fr(1340 + i * 2), 0.06, 900)
for i in range(8): tick(fr(1390 + i * 3), 0.07, 1500)
chime(fr(1488), [79], 0.14)
n = int(2.0 * SR); tt = np.arange(n) / SR
shim = sum(np.sin(2 * np.pi * f0 * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + i) * tt)) for i, f0 in enumerate([2093, 2637, 3136, 3951])) * env(n, 0.3, 0.8)
place(sfx, shim, fr(1552), 0.025)
pop(fr(1640), 0.1, 700); pop(fr(1788), 0.14, 420)

# ================================================================== 2) CHAPTER SCORE (63 s → end)
# chords: (root midi, quality) ; each chord = 2 bars
M, m_ = 'M', 'm'
def voicing(root, q):
    third = 4 if q == M else 3; base = root
    while base < 53: base += 12
    while base > 64: base -= 12
    return [base, base + third, base + 7, base + 12], root
STY = {
    'players':   dict(ch=[(48, M), (45, m_), (41, M), (43, M)], bpm=96, arp=8, arpg=0.05, pad=0.08, piano=0.5, kick=False, bright=1400),
    'fresno':    dict(ch=[(41, M), (38, m_), (46, M), (48, M)], bpm=84, waltz=True, pad=0.06, piano=0.0, kick=False, bright=900),
    'fees':      dict(ch=[(45, m_), (41, M), (48, M), (43, M)], bpm=96, arp=16, arpg=0.04, pad=0.08, piano=0.3, kick=False, bright=1500),
    'ledger':    dict(ch=[(40, m_), (48, M), (43, M), (50, M)], bpm=90, arp=16, arpg=0.04, pad=0.08, piano=0.3, kick=False, bright=1200),
    'central':   dict(ch=[(40, m_), (48, M), (43, M), (50, M)], bpm=90, arp=8, arpg=0.045, pad=0.09, piano=0.4, kick=True, bright=1500),
    'fedwire':   dict(ch=[(43, M), (40, m_), (48, M), (50, M)], bpm=80, waltz=True, pad=0.06, piano=0.0, kick=False, bright=900),
    'fedwirenum': dict(ch=[(40, m_), (48, M), (43, M), (50, M)], bpm=100, arp=16, arpg=0.05, pad=0.1, piano=0.3, kick=True, bright=2200),
    'netting':   dict(ch=[(40, m_), (36, M), (43, M), (38, M)], bpm=100, arp=8, arpg=0.05, pad=0.09, piano=0.4, kick=True, bright=2000),
    'ana':       dict(ch=[(46, M), (43, m_), (39, M), (41, M)], bpm=72, arp=0, pad=0.08, piano=0.9, kick=False, bright=1000),
    'nostro':    dict(ch=[(46, M), (43, m_), (39, M), (41, M)], bpm=88, arp=8, arpg=0.04, pad=0.08, piano=0.5, kick=False, bright=1400),
    'chain':     dict(ch=[(43, m_), (39, M), (46, M), (41, M)], bpm=96, arp=16, arpg=0.045, pad=0.09, piano=0.3, kick=True, bright=1700),
    'telex':     dict(ch=[(43, m_), (39, M), (46, M), (41, M)], bpm=100, arp=8, arpg=0.05, pad=0.06, piano=0.0, kick=False, bright=1100, cut=900),
    'swift':     dict(ch=[(46, M), (41, M), (43, m_), (39, M)], bpm=100, arp=16, arpg=0.045, pad=0.1, piano=0.4, kick=True, bright=2000),
    'swifttoday': dict(ch=[(43, m_), (39, M), (46, M), (41, M)], bpm=104, arp=16, arpg=0.05, pad=0.1, piano=0.3, kick=True, bright=2400),
    'speed':     dict(ch=[(43, m_), (39, M), (46, M), (41, M)], bpm=104, arp=8, arpg=0.045, pad=0.09, piano=0.3, kick=False, bright=1800),
    'fx':        dict(ch=[(38, m_), (46, M), (41, M), (48, M)], bpm=104, arp=16, arpg=0.05, pad=0.1, piano=0.3, kick=True, bright=2200),
    'herstatt':  dict(ch=[(38, m_), (46, M), (43, m_), (45, M)], bpm=70, arp=0, pad=0.11, piano=0.35, kick=False, bright=600, low=True),
    'cls':       dict(ch=[(41, M), (36, M), (38, m_), (46, M)], bpm=92, arp=8, arpg=0.045, pad=0.09, piano=0.5, kick=False, bright=1600),
    'remit':     dict(ch=[(39, M), (36, m_), (44, M), (46, M)], bpm=76, arp=0, pad=0.08, piano=0.9, kick=False, bright=1100),
    'cost':      dict(ch=[(36, m_), (44, M), (39, M), (46, M)], bpm=84, arp=8, arpg=0.04, pad=0.09, piano=0.4, kick=False, bright=1200),
    'telegraph': dict(ch=[(41, M), (36, M), (38, m_), (46, M)], bpm=88, waltz=True, pad=0.06, piano=0.0, kick=False, bright=900),
    'hawala':    dict(ch=[(38, m_), (39, M), (38, m_), (36, M)], bpm=92, arp=8, arpg=0.05, pad=0.08, piano=0.2, kick=False, bright=1200, cut=1300),
    'pattern':   dict(ch=[(39, M), (36, m_), (44, M), (46, M)], bpm=88, arp=8, arpg=0.045, pad=0.1, piano=0.5, kick=False, bright=1600),
    'heist':     dict(ch=[(36, m_), (44, M), (41, m_), (43, M)], bpm=110, arp=16, arpg=0.045, pad=0.1, piano=0.0, kick=True, bright=1100, low=True),
    'typo':      dict(ch=[(36, m_), (44, M), (41, m_), (43, M)], bpm=110, arp=16, arpg=0.04, pad=0.09, piano=0.2, kick=True, bright=1300, low=True),
    'derisk':    dict(ch=[(45, m_), (41, M), (36, M), (40, m_)], bpm=80, arp=8, arpg=0.035, pad=0.09, piano=0.4, kick=False, bright=1000),
    'russia':    dict(ch=[(36, m_), (44, M), (39, M), (43, M)], bpm=76, arp=0, pad=0.11, piano=0.3, kick=False, bright=700, low=True),
    'mpesa':     dict(ch=[(45, M), (42, m_), (38, M), (40, M)], bpm=108, arp=16, arpg=0.045, pad=0.09, piano=0.4, kick=True, bright=2400),
    'upi':       dict(ch=[(45, M), (40, M), (42, m_), (38, M)], bpm=108, arp=8, arpg=0.05, pad=0.09, piano=0.4, kick=True, bright=2400),
    'pix':       dict(ch=[(45, M), (42, m_), (38, M), (40, M)], bpm=108, arp=16, arpg=0.045, pad=0.1, piano=0.4, kick=True, bright=2600),
    'stable':    dict(ch=[(42, m_), (38, M), (45, M), (40, M)], bpm=100, arp=16, arpg=0.045, pad=0.1, piano=0.3, kick=True, bright=2000),
    'targets':   dict(ch=[(38, M), (45, M), (35, m_), (43, M)], bpm=76, arp=0, pad=0.09, piano=0.8, kick=False, bright=1100),
    'finale':    dict(ch=[(41, M), (38, m_), (46, M), (48, M)], bpm=84, arp=8, arpg=0.035, pad=0.08, piano=0.9, kick=False, bright=1200),
    'finale2':   dict(ch=[(41, M), (38, m_), (46, M), (48, M)], bpm=84, arp=0, pad=0.11, piano=0.6, kick=False, bright=1600),
    'finale3':   dict(ch=[(46, M), (48, M), (38, m_), (41, M)], bpm=84, arp=8, arpg=0.045, pad=0.13, piano=0.7, kick=True, bright=2400),
    'outro':     dict(ch=[(41, M), (46, M), (48, M), (41, M)], bpm=96, arp=8, arpg=0.05, pad=0.11, piano=0.6, kick=False, bright=2200),
}
# scene spans from timing (start at first line − 0.6 s, end at the next scene's start)
order = []
for L in LINES:
    if L['scene'] == 'cold': continue
    if not order or order[-1][0] != L['scene']: order.append([L['scene'], L['f0'] / 30, L['f1'] / 30])
    else: order[-1][2] = L['f1'] / 30
cards = [(c['f0'] / 30, c['f1'] / 30) for c in TJ['chapters']]
segs = []
for i, (sc, a, b) in enumerate(order):
    a0 = a - 0.6
    for c0, c1 in cards:
        if abs(c1 - a) < 1.0: a0 = c1 - 0.3  # chapter start: right after the card
    b1 = (order[i + 1][1] - 0.6) if i + 1 < len(order) else DUR - 0.3
    for c0, c1 in cards:
        if a < c0 < b1 + 1.2: b1 = min(b1, c0)  # next chapter card: stop before it
    segs.append((sc, a0, b1))

def bed(sc, t0, t1, seed):
    S = STY[sc]; r = np.random.default_rng(seed); beat = 60 / S['bpm']; bar = beat * (3 if S.get('waltz') else 4)
    t = t0; ci = 0; fade_in = 1.6; fade_out = 1.2
    while t < t1 - 0.05:
        root, q = S['ch'][ci % len(S['ch'])]; notes, rt = voicing(root, q); cd = min(2 * bar, t1 - t)
        lvl = min(1, (t - t0 + 0.01) / fade_in + 0.25) * min(1, (t1 - t) / fade_out + 0.2)
        pad(notes, t, t + cd, gain=S['pad'] * lvl, bright=S['bright'], att=0.8 if ci else 1.6, rel=1.4)
        if S.get('low'): pad([rt - 12 + 12 * (rt < 36), rt + (12 if rt < 36 else 0)], t, t + cd, gain=0.06 * lvl, bright=400, att=1.0, rel=1.2)
        b = rt; b = b + 12 if b < 36 else b
        bass(b, t, min(cd, bar * 2) - 0.05, 0.11 * lvl)
        nsteps = int(cd / beat * (S.get('arp', 0) / 4)) if S.get('arp') else 0
        pat = [0, 1, 2, 3, 2, 1, 2, 3] if S.get('arp') == 16 else [0, 2, 1, 3, 2, 1, 3, 2]
        for k in range(nsteps):
            tk = t + k * beat * 4 / S['arp']
            if tk >= t1: break
            pluck(notes[pat[k % 8]] + (12 if S['bright'] > 1900 and k % 8 == 3 else 0), tk, gain=S['arpg'] * lvl * (1.0 if k % 4 == 0 else 0.75),
                  cut=S.get('cut', min(3200, S['bright'] + 600)), dec=0.18, pan=0.4 * np.sin(k / 2.5))
        if S.get('waltz'):
            for bb in range(int(cd / bar + 0.01)):
                tb = t + bb * bar
                if tb >= t1: break
                piano(rt + 12 + (12 if rt < 40 else 0), tb, 0.1 * lvl, pan=-0.2, dec=1.4)
                for k in (1, 2): piano(notes[1] + 12, tb + k * beat, 0.06 * lvl, pan=0.25, dec=0.9); piano(notes[2] + 12, tb + k * beat, 0.05 * lvl, pan=0.3, dec=0.9)
        if S.get('kick'):
            for bb in range(int(cd / beat + 0.01)):
                tb = t + bb * beat
                if tb >= t1 - 0.1: break
                if bb % 2 == 0: kick(tb, 0.16 * lvl, 56 if bb % 4 == 0 else 66)
        # sparse piano melody from chord tones (2 octaves up), seeded
        for bb in range(int(cd / bar + 0.01)):
            if r.random() < S.get('piano', 0):
                for k in range(r.integers(1, 4)):
                    tn = t + bb * bar + k * beat * (1 + r.integers(0, 2))
                    if tn < t1 - 0.5: piano(int(r.choice(notes[:3])) + 12, tn, 0.09 * lvl, pan=r.uniform(-0.4, 0.4), dec=2.0)
        t += 2 * bar; ci += 1

for i, (sc, a, b) in enumerate(segs):
    if b - a > 0.8: bed(sc, a, b, 100 + i)

# chapter cards: tonal swell → sub boom + bell chord in the next chapter's key
for i, (c0, c1) in enumerate(cards):
    nxt = next((s for s in segs if s[1] >= c1 - 1.0), None); root, q = STY[nxt[0]]['ch'][0] if nxt else (41, M); notes, rt = voicing(root, q)
    swell(c0 - 1.1, c0 + 0.05, [n + 12 for n in notes[:3]], 0.10)
    sub_boom(c0 + 0.05, 0.45, f0=48, dec=2.0)
    for k, nn in enumerate(notes): bell(nn + 12, c0 + 0.08 + k * 0.07, 0.06, pan=-0.3 + 0.2 * k)
    pad(notes, c0, c1 + 0.6, gain=0.08, bright=1400, att=0.2, rel=1.0)
# finale hits
fz = la('z11', -6); swell(fz - 1.6, fz, [65, 69, 72, 77], 0.12); sub_boom(fz, 0.6, f0=44, dec=3.0)
pad([41, 53, 60, 65, 69, 72], fz, la('z12', -10), gain=0.12, bright=2000, att=0.05, rel=1.5)
piano(77, fz, 0.16, dec=3.0); piano(72, fz + 0.03, 0.12, dec=3.0)

fade = np.ones(N); fade[-int(2.5 * SR):] = np.linspace(1, 0, int(2.5 * SR))
mus = reverb(mus, 0.28, 2.4) * fade
write(f'{OUT}/music.wav', mus)

# ================================================================== 3) CHAPTER SFX (tonal only)
for sc, a, b in segs[1:]:  # soft tonal glide on scene changes (not on chapter starts – the card has its own hit)
    if all(abs(a - c1) > 1.5 for _, c1 in cards): swoop(a + 0.5, 0.05)
for c0, c1 in cards: chime(c1 - 0.2, [86], 0.06)
ev = [
    # ch1
    ('a02', 30, 'pops5'), ('a08', 0, 'chime'), ('a11', 40, 'thud'), ('a13', 0, 'chime2'),
    # ch2
    ('b03', 20, 'cash'), ('b07', 0, 'thud'), ('b11', 0, 'morse'), ('b16', 0, 'pop'), ('b23', 0, 'thud'),
    # ch3
    ('c01', 100, 'beep'), ('c04', 40, 'thud'), ('c11', 0, 'cash'), ('c12', 0, 'chime'), ('c15', 30, 'hops'), ('c19', 50, 'pop'),
    # ch4
    ('d01', 30, 'typing'), ('d03', 100, 'thud'), ('d04', 0, 'pops5'), ('d06', 0, 'chime2'), ('d07', 20, 'fields'), ('d11', 0, 'thud'), ('d12', 0, 'beep'),
    ('d15', 30, 'bar'), ('d16', 20, 'bar'),
    # ch5
    ('e03', 0, 'chime2'), ('e07', 70, 'drop'), ('e10', 30, 'thud'), ('e11', 30, 'cash'), ('e13', 20, 'thud'), ('e14', 0, 'lowhit'), ('e16', 80, 'lock'),
    # ch6
    ('f03', 0, 'chime2'), ('f08', 0, 'pop'), ('f10', 80, 'thud'), ('f12', 40, 'morse'), ('f16', 20, 'pops4'),
    # ch7
    ('g03', 0, 'lowhit'), ('g04', 0, 'thud'), ('g06', 40, 'thud'), ('g07', 70, 'pops5'), ('g09', 0, 'beep'), ('g09', 80, 'chime'), ('g10', 70, 'down'),
    ('g14', 120, 'thud'), ('g17', 10, 'thud'), ('g18', 90, 'seven'),
    # ch8
    ('h03', 20, 'beep2'), ('h04', 10, 'chime2'), ('h06', 60, 'chime'), ('h07', 10, 'chime2'), ('h10', 30, 'chime2'), ('h11c', 0, 'thud'),
    ('h13', 10, 'chime2'), ('h18', 40, 'thud'),
    # ch9
    ('z02', 10, 'beep2'), ('z05', 70, 'thud'), ('z05', 120, 'thud'), ('z08', 0, 'lowhit'), ('z09', 20, 'beep'), ('z10', 0, 'chain'),
    ('z12', 90, 'click'), ('z12', 100, 'chime2'),
]
for lid, off, kind in ev:
    if lid not in LID: continue
    t0 = la(lid, off)
    if kind == 'pop': pop(t0, 0.14, 560)
    elif kind == 'pops5':
        for i in range(5): pop(t0 + i * 0.12, 0.1, 500 + 90 * i, pan=-0.4 + 0.2 * i)
    elif kind == 'pops4':
        for i in range(4): pop(t0 + i * 0.8, 0.09, 520 + 60 * i)
    elif kind == 'chime': chime(t0, [79, 86], 0.14, 0.08)
    elif kind == 'chime2': chime(t0, [74, 81], 0.12, 0.07)
    elif kind == 'thud': thud(t0, 0.4)
    elif kind == 'lowhit': sub_boom(t0, 0.35, f0=46, dec=2.0, buf=sfx)
    elif kind == 'cash':
        for i in range(3): beep(t0 + i * 0.09, 1320 + 220 * i, 0.08, 0.07)
    elif kind == 'beep': beep(t0, 1320, 0.1, 0.09)
    elif kind == 'beep2': beep(t0, 1760, 0.1, 0.07); beep(t0 + 0.12, 2093, 0.09, 0.09)
    elif kind == 'morse':
        for i, dd in enumerate([0.06, 0.18, 0.06, 0.06, 0.18, 0.18, 0.06]): beep(t0 + i * 0.26, 880, 0.06, dd)
    elif kind == 'typing':
        for i in range(70): keyclick(t0 + i * 0.09 + 0.02 * rng.random(), 0.05, pan=rng.uniform(-0.3, 0.3))
    elif kind == 'fields':
        for i in range(5): tick(t0 + i * 0.4, 0.08, 1800)
    elif kind == 'hops':
        for i in range(3): beep(t0 + i * 55 / 30 + 40 / 30, 990, 0.08, 0.08); pop(t0 + i * 55 / 30 + 42 / 30, 0.08, 420)
    elif kind == 'bar':
        for i in range(10): tick(t0 + i * 0.09, 0.05, 1600 + 90 * i)
    elif kind == 'drop': beep(t0, 1975, 0.1, 0.25); chime(t0 + 0.05, [91], 0.08)
    elif kind == 'lock': thud(t0, 0.3); beep(t0 + 0.05, 1200, 0.08, 0.06)
    elif kind == 'down':
        for i in range(6): beep(t0 + i * 0.2, 1200 - 140 * i, 0.06, 0.12)
    elif kind == 'seven':
        for i in range(7): pop(t0 + i * 10 / 30, 0.1, 380)
    elif kind == 'chain':
        for i in range(9): tick(t0 + i * 140 / 30 / 9, 0.07, 1500 + 100 * i)
    elif kind == 'click': pop(t0, 0.12, 900)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.12, 1.2))
print('music + sfx ->', OUT, f'{DUR:.1f}s', len(segs), 'segments')
