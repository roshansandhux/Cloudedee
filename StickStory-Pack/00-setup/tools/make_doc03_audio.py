#!/usr/bin/env python3
"""Original score + sound design for doc03 "What Did Ancient Humans Actually Do All Day?" (~27 min). numpy only, tonal only
(no noise-based sounds: no hiss, whoosh, riser or noise drums). usage: make_doc02_audio.py <timing.json> <out_dir>"""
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


# ================================================================== extra deep-sea instruments (tonal)
def drone(root, t0, t1, gain=0.08, bright=380, fifth=True):
    n = int((t1 - t0 + 2) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m, a in ([(root, 1.0), (root + 7, 0.6), (root + 12, 0.35)] if fifth else [(root, 1.0), (root + 12, 0.4)]):
        for d in (-0.12, 0.0, 0.1):
            ph = hz(m) * (1 + d / 100) * t; sig += (2 * (ph % 1) - 1) * a / 3
    sig = lpf(sig, bright) * (0.8 + 0.2 * np.sin(2 * np.pi * t / 9.0))
    e = np.minimum(1, t / 3.0) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / 0.8), 1)
    place(mus, sig * e, t0, gain)
def ping(t0, f0=1480, gain=0.07, pan=0.0, echoes=3, buf=None):  # sonar ping with tonal echoes
    for k in range(echoes + 1):
        n = int(1.6 * SR); t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f0 * t) * env(n, 0.004, 0.45) + 0.3 * np.sin(2 * np.pi * f0 * 2.01 * t) * env(n, 0.004, 0.2)
        place(mus if buf is None else buf, lpf(s, 4000 - k * 900), t0 + k * 0.55, gain * 0.45 ** k, pan * (-1) ** k)
def heart(t0, gain=0.22, buf=None):
    for dt, g in ((0, 1.0), (0.24, 0.7)):
        n = int(0.4 * SR); t = np.arange(n) / SR; f = 45 + 30 * np.exp(-t * 18)
        place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.09), t0 + dt, gain * g)
def song(t0, f_a, f_b, d=2.6, gain=0.05, pan=0.0):  # whale-like tonal glide
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = f_a + (f_b - f_a) * (0.5 - 0.5 * np.cos(np.pi * p))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)
    place(mus, s * np.sin(np.pi * p) ** 1.5, t0, gain, pan)
def clicks(t0, d, rate=6.0, gain=0.06, pan=-0.3, buf=None):  # sperm-whale click train (tonal knocks)
    t = t0
    while t < t0 + d:
        n = int(0.03 * SR); tt = np.arange(n) / SR
        s = np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 380) + 0.6 * np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 200)
        place(sfx if buf is None else buf, s, t, gain, pan); t += 1 / rate
def sparkle(t0, gain=0.05, n=6, base=84):
    for i in range(n): bell(base + [0, 3, 7, 10, 12, 15][i % 6], t0 + i * 0.11, gain * (1 - i / (n + 2)), pan=-0.5 + i * 0.2, buf=sfx)
def bubbles(t0, n=6, gain=0.05):
    for i in range(n):
        m = int(0.08 * SR); tt = np.arange(m) / SR; f = (500 + 600 * rng.random()) * (1 + 2.2 * tt / 0.08)
        place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, 0.002, 0.03), t0 + i * 0.09 + 0.04 * rng.random(), gain, rng.uniform(-0.5, 0.5))
def tom(t0, gain=0.25, f0=90):
    n = int(0.8 * SR); t = np.arange(n) / SR; f = f0 + 50 * np.exp(-t * 14)
    place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.25), t0, gain)

def bed(n, prog, root, bpm, mode='plucks', bright=1000, gain=1.0, start=None):
    a, b = span(n); a = start if start is not None else a + 3.2; beat = 60 / bpm; bar = beat * 4
    drone(root - 12, a, b, 0.05 * gain, 300)
    i = 0; t = a
    while t < b - 0.5:
        ch = prog[i % len(prog)]; pad(ch, t, min(b, t + bar * 2), 0.06 * gain, bright, att=1.6, rel=1.4)
        if mode == 'plucks':
            for s in range(16):
                ts = t + s * bar * 2 / 16
                if ts < b - 0.3 and s % 2 == 0: pluck(ch[s // 2 % len(ch)] + 12, ts, 0.035 * gain, bright * 1.6, 0.2, pan=0.4 * np.sin(s))
        elif mode == 'bells':
            for s in range(4):
                ts = t + s * bar / 2 + 0.2
                if ts < b - 0.5: bell(ch[(s + i) % len(ch)] + 24, ts, 0.035 * gain, pan=-0.4 + 0.25 * s)
        elif mode == 'pulse':
            for s in range(8):
                ts = t + s * beat
                if ts < b - 0.3: bass(ch[0] - 12, ts, beat * 0.6, 0.07 * gain);
                if ts < b - 0.3 and s % 4 == 0: kick(ts, 0.12 * gain, 55)
        elif mode == 'piano':
            for s, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]):
                ts = t + s * beat * 2
                if ts < b - 0.5: piano(m, ts, 0.07 * gain, pan=-0.2 + 0.13 * s, dec=2.6)
        t += bar * 2; i += 1
    swell(b - 2.2, b - 0.1, [root, root + 7, root + 12], 0.07); sub_boom(b - 0.05, 0.3, f0=46, dec=1.8)


# ================================================================== Ice Age instruments (tonal)
def flute(m, t0, d, gain=0.06, pan=0.0, vib=5.2):  # bone flute: sine + soft harmonics, vibrato
    n = int((d + 0.6) * SR); t = np.arange(n) / SR; f = hz(m) * (1 + 0.006 * np.sin(2 * np.pi * vib * t) * np.minimum(1, t / 0.6))
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    e = np.minimum(1, t / 0.09) * np.where(t > d, np.exp(-(t - d) / 0.18), 1)
    place(mus, s * e, t0, gain, pan)
def hand(t0, gain=0.14, f0=120, pan=0.0, buf=None):  # hide frame drum (pitched membrane)
    n = int(0.7 * SR); t = np.arange(n) / SR; f = f0 + 40 * np.exp(-t * 30)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(2 * np.pi * np.cumsum(f * 1.59) / SR) * np.exp(-t * 18)
    place(mus if buf is None else buf, s * env(n, 0.002, 0.16), t0, gain, pan)
def knock(t0, gain=0.12, f0=1900, pan=0.0):  # flint click (tonal)
    n = int(0.06 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f0 * t) * np.exp(-t * 260) + 0.7 * np.sin(2 * np.pi * f0 * 1.73 * t) * np.exp(-t * 330) + 0.5 * np.sin(2 * np.pi * 320 * t) * np.exp(-t * 90)
    place(sfx, s, t0, gain, pan)
def crackle(t0, d, rate=5.0, gain=0.03):  # fire crackle from tiny tonal pops (no noise)
    t = t0
    while t < t0 + d:
        pop(t, gain * (0.5 + rng.random()), 900 + 1500 * rng.random(), pan=rng.uniform(-0.6, 0.6)); t += rng.exponential(1 / rate)
def bird(t0, gain=0.04, pan=0.3):
    for i in range(3):
        n = int(0.12 * SR); tt = np.arange(n) / SR; f = 2600 + 900 * np.sin(np.pi * tt / 0.12) + 300 * i
        place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.12) ** 2, t0 + i * 0.16, gain, pan)
def howl(t0, gain=0.035, pan=-0.5):
    n = int(3.2 * SR); t = np.arange(n) / SR; p = t / 3.2; f = 420 + 260 * np.sin(np.pi * np.minimum(1, p * 1.4)) - 120 * p
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.2 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    place(sfx, lpf(s, 2000) * np.sin(np.pi * p) ** 1.2, t0, gain, pan)
def growl(t0, gain=0.12, d=1.6):  # low tonal rumble
    n = int(d * SR); t = np.arange(n) / SR; f = 62 + 8 * np.sin(2 * np.pi * 7 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)
    place(sfx, s * np.sin(np.pi * t / d) ** 1.5 * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t)), t0, gain)

PENTA = [0, 2, 4, 7, 9]
def melody(root, a, b, gain=0.05, step=1.6, seed=1, pan=0.2):
    r = np.random.default_rng(seed); t = a; idx = 2
    while t < b - 2:
        idx = int(np.clip(idx + r.choice([-2, -1, -1, 0, 1, 1, 2]), 0, 9)); m = root + 12 + PENTA[idx % 5] + 12 * (idx // 5)
        d = step * r.choice([1, 1, 1.5, 2]); flute(m, t, d * 0.85, gain, pan * np.sin(t)); t += d + (step if r.random() < 0.25 else 0)

CH = {c['n']: c['f0'] / 30 for c in TJ['chapters']}; END = TJ['total']
CH[0] = 0.0; CH[12] = END
def span(n): return CH[n], CH[n + 1]
def drums(a, b, bpm, gain=0.1, root_f=110):
    beat = 60 / bpm; t = a; k = 0
    while t < b - 0.6:
        pat = [1, 0, 0.5, 0, 0.8, 0.4, 0.5, 0][k % 8]
        if pat: hand(t, gain * pat, root_f * (1.0 if k % 4 == 0 else 1.35), pan=0.2 * np.sin(k))
        t += beat / 2; k += 1

# ================================================================== COLD OPEN – dawn on the steppe
t1 = CH[1]
drone(38, 0.0, t1, 0.07, 320)
pad([50, 57, 62, 66], 0.5, la('k04'), 0.07, 700, att=3)
for i, m in enumerate([74, 76, 79, 81, 79, 76, 74]): flute(m, 1.0 + i * 1.5, 1.3, 0.05, pan=-0.2)
pad([47, 54, 59, 62], la('k04'), la('k06'), 0.08, 500, att=1.5)
hb = la('k04')
while hb < la('k05'): heart(hb, 0.12); hb += 1.1
pad([50, 57, 62, 66, 69], la('k06'), t1, 0.08, 1100, att=1.5)
melody(50, la('k06'), t1, 0.05, 1.3, seed=3)
drums(la('k07'), t1, 84, 0.09)
swell(t1 - 2.2, t1 - 0.1, [38, 45, 50], 0.12); sub_boom(t1 - 0.05, 0.4, f0=44, dec=2.4)

# ================================================================== chapter beds (warm, earthy pentatonic world)
bed(1, [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]], 50, 72, 'bells', 1100)
bed(2, [[45, 52, 57, 61], [42, 49, 54, 57], [38, 45, 50, 54], [40, 47, 52, 56]], 45, 64, 'piano', 900)
bed(3, [[43, 50, 55, 59], [40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54]], 43, 80, 'plucks', 1200)
bed(4, [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]], 45, 96, 'pulse', 700)
bed(5, [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 55]], 48, 84, 'plucks', 1300)
bed(6, [[50, 54, 57, 62], [47, 50, 54, 59], [43, 47, 50, 55], [45, 49, 52, 57]], 50, 88, 'plucks', 1100)
bed(7, [[52, 56, 59, 64], [49, 52, 56, 61], [45, 49, 52, 57], [47, 51, 54, 59]], 52, 66, 'piano', 1100)
bed(8, [[50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [43, 50, 55, 59]], 50, 92, 'bells', 1500)
bed(9, [[45, 52, 57, 60], [41, 48, 53, 57], [38, 45, 50, 53], [40, 47, 52, 55]], 45, 60, 'piano', 800)
bed(10, [[38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 51], [33, 40, 45, 49]], 38, 58, 'pulse', 500, 0.8)
bed(11, [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]], 50, 62, 'piano', 1200)

for n, root, step, g, seed in [(1, 50, 1.8, 0.035, 1), (3, 43, 1.4, 0.03, 2), (6, 50, 1.5, 0.03, 4), (8, 50, 1.1, 0.045, 5), (9, 45, 2.2, 0.03, 6), (11, 50, 2.0, 0.035, 7)]:
    a, b = span(n); melody(root, a + 6, b - 2, g, step, seed)
a, b = span(4); drums(a + 4, b - 2, 96, 0.08, 100)
drums(la('h10'), la('h13'), 92, 0.1, 120)
a, b = span(10)
for k in range(int((b - a) / 5)): heart(a + 4 + k * 5, 0.08)
a = la('m13'); pad([50, 57, 62, 66, 69], a, END - 1.5, 0.08, 1400, att=2.5, rel=2.5)
for i, m in enumerate([74, 76, 78, 81, 78, 76, 74, 69, 74]): flute(m, a + 2 + i * 1.7, 1.5, 0.05, pan=-0.1 + 0.03 * i)
drone(38, a, END, 0.05, 400)

write(f'{OUT}/music.wav', reverb(mus, 0.3, 2.6))

# ================================================================== SFX anchored to lines (offsets in frames)
ev = [
  ('k01', 0, 'birds'), ('k04', 0, 'lowhit'), ('k07', 0, 'fire'),
  ('a03', 0, 'herd'), ('a03', 120, 'howl'), ('a09', 30, 'pops3'),
  ('b04', 0, 'thud'), ('b05', 40, 'thud'), ('b11', 0, 'fire'), ('b16', 0, 'birds'), ('b19', 30, 'fire'),
  ('c01', 0, 'fire'), ('c02', 30, 'fire'), ('c05', 60, 'crack'), ('c11', 0, 'pops7'), ('c13', 20, 'birds'),
  ('d01', 0, 'steps'), ('d03', 30, 'steps'), ('d06', 0, 'lowhit'), ('d18', 0, 'steps'),
  ('e03', 30, 'tick'), ('e13', 0, 'tick'), ('e17', 0, 'lowhit'),
  ('f02', 0, 'knap'), ('f03', 20, 'knap'), ('f05', 0, 'ting'), ('f08', 0, 'ting'), ('f11', 0, 'lowhit'), ('f17', 30, 'fire'),
  ('g09', 0, 'steps'), ('g15', 0, 'ting'),
  ('h07', 0, 'pops3'), ('h09', 40, 'flute'), ('h11', 30, 'drum'), ('h13', 0, 'fire'), ('h19', 0, 'lowhit'), ('h20', 0, 'sparkle'),
  ('i05', 0, 'fire'), ('i09', 0, 'lowhit'), ('i11', 0, 'fire'), ('i13', 0, 'fire'), ('i19', 0, 'sparkle'),
  ('j02', 0, 'howl'), ('j04', 0, 'growl'), ('j04', 90, 'howl'), ('j06', 0, 'fire'), ('j17', 0, 'flare'), ('j18', 30, 'fire'),
  ('m09', 0, 'sparkle'), ('m15', 0, 'fire'),
]
for lid, off, kind in ev:
    if lid not in LID: continue
    t0 = la(lid, off)
    if kind == 'birds': bird(t0, 0.04, 0.4); bird(t0 + 1.3, 0.03, -0.3)
    elif kind == 'lowhit': sub_boom(t0, 0.35, f0=42, dec=2.2, buf=sfx)
    elif kind == 'fire': crackle(t0, 4.0, 5.0, 0.03)
    elif kind == 'herd':
        for i in range(10): hand(t0 + i * 0.27 + 0.05 * rng.random(), 0.1, 70 + 10 * rng.random(), pan=-0.6 + 0.12 * i, buf=sfx)
    elif kind == 'howl': howl(t0, 0.035)
    elif kind == 'growl': growl(t0, 0.13)
    elif kind == 'pops3':
        for i in range(3): pop(t0 + i * 0.3, 0.09, 500 + 80 * i)
    elif kind == 'pops7':
        for i in range(7): pop(t0 + i * 0.32, 0.07, 480 + 40 * i, pan=-0.5 + i * 0.16)
    elif kind == 'thud': thud(t0, 0.3)
    elif kind == 'crack': knock(t0, 0.14, 900); thud(t0 + 0.02, 0.2)
    elif kind == 'steps':
        for i in range(6): hand(t0 + i * 0.55, 0.05, 85, pan=-0.2 + 0.08 * i, buf=sfx)
    elif kind == 'tick': tick(t0, 0.08); tick(t0 + 0.5, 0.06)
    elif kind == 'knap':
        for i in range(3): knock(t0 + i * 0.62, 0.16, 1700 + 200 * i)
    elif kind == 'ting': bell(91, t0, 0.05, buf=sfx)
    elif kind == 'flute':
        for i, m in enumerate([74, 76, 79, 76, 81]): flute(m, t0 + i * 0.6, 0.5, 0.05)
    elif kind == 'drum':
        for i in range(8): hand(t0 + i * 0.32, 0.12 * (1 if i % 2 == 0 else 0.6), 120, buf=sfx)
    elif kind == 'sparkle': sparkle(t0, 0.04)
    elif kind == 'flare': crackle(t0, 2.0, 14.0, 0.05); swoop(t0, 0.05, up=True, d=0.7)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.6))
print('music + sfx ->', OUT, f'{DUR:.1f}s')
