#!/usr/bin/env python3
"""Original score + sound design for doc16 "Why the Deep Ocean Is So Terrifying": a five-note falling "descent" tune that starts one step lower on every floor and only turns around (rises) at the lake, low strings, sub drones, hull knocks and heartbeat. numpy only, no chirpy sounds. usage: make_doc16_audio.py <timing.json> <out_dir>"""
import sys, json, wave, numpy as np

SR = 48000
TJ = json.load(open(sys.argv[1])); OUT = sys.argv[2]
DUR = TJ['frames'] / 30.0 + 0.2
N = int(DUR * SR); rng = np.random.default_rng(16)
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

# ================================================================== doc05 additions: deep tonal strings
def strings(notes, t0, t1, gain=0.07, bright=700, att=2.5, rel=2.5, vib=4.8):
    """bowed-string section: detuned saws with delayed vibrato, slow bow attack (tonal only)."""
    n = int((t1 - t0 + rel) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    v = 1 + 0.0035 * np.sin(2 * np.pi * vib * t) * np.minimum(1, t / 1.5)
    for m in notes:
        for d in (-0.11, -0.03, 0.05, 0.12):
            ph = np.cumsum(hz(m) * (1 + d / 100) * v) / SR; sig += (2 * (ph % 1) - 1) * 0.25
    sig = lpf(sig, bright) * (0.85 + 0.15 * np.sin(2 * np.pi * t / 7.0))
    e = np.minimum(1, t / att) ** 1.5 * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / (rel / 3)), 1)
    place(mus, sig * e / len(notes), t0, gain)

CH = {c['n']: c['f0'] / 30 for c in TJ['chapters']}; END = TJ['total']
CH[0] = 0.0; CH[max(CH) + 1] = END
def span(n): return CH[n], CH[n + 1]
def clock(a, b, gain=0.035, bpm=60):
    t = a; k = 0
    while t < b: tick(t, gain, 2100 if k % 2 == 0 else 1600, pan=0.25 if k % 2 == 0 else -0.25); t += 60 / bpm; k += 1
def register(t0, gain=0.12): tick(t0, 0.1, 1800); chime(t0 + 0.08, [88, 93], gain, 0.07)
def stamp(t0, gain=0.35): thud(t0, gain); knock(t0 + 0.01, 0.08, 700)
def coins(t0, n=8, gain=0.05):
    for i in range(n): bell(96 + int(rng.integers(0, 5)), t0 + i * 0.07 + 0.03 * rng.random(), gain * (1 - i / (n + 3)), pan=rng.uniform(-0.6, 0.6), buf=sfx)
def toll(t0, gain=0.09, m=45):  # distant church bell (tonal partials)
    n = int(6 * SR); t = np.arange(n) / SR; f0 = hz(m)
    s = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * dk) for r, a, dk in ((1, 1, 0.5), (2.0, 0.5, 0.8), (2.4, 0.35, 1.0), (3.0, 0.25, 1.4), (4.2, 0.15, 2.0)))
    place(sfx, s * np.minimum(1, t / 0.004), t0, gain, 0.2)

# piano motif: slow, mysterious (A minor / modal), one note at a time with long sustain
MOTIF = [69, 72, 71, 67, 69, 64]
def motif(a, b, root_shift=0, gain=0.07, step=2.4, seed=3):
    r = np.random.default_rng(seed); t = a; i = 0
    while t < b - 3:
        m = MOTIF[i % len(MOTIF)] + root_shift + (12 if (i // len(MOTIF)) % 3 == 2 else 0)
        piano(m, t, gain, pan=0.3 * np.sin(i * 1.3), dec=3.2)
        if r.random() < 0.35: piano(m - 12, t, gain * 0.5, pan=-0.2, dec=3.2)
        t += step * r.choice([1, 1, 1.5, 2]); i += 1

def chapter(n, prog, root, bpm, mode, bright=700, gain=1.0, motif_shift=0):
    a, b = span(n); a += 3.0; bar = 60 / bpm * 4
    drone(root - 12, a, b, 0.045 * gain, 260)
    i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; strings(ch, t, min(b, t + bar * 2), 0.055 * gain, bright, att=2.2, rel=2.2)
        if mode == 'pulse':
            for s in range(8):
                ts = t + s * 60 / bpm
                if ts < b - 0.5: bass(ch[0] - 12, ts, 0.35, 0.05 * gain)
        elif mode == 'bells':
            for s in range(2):
                ts = t + s * bar + 0.4
                if ts < b - 0.8: bell(ch[(s + i) % len(ch)] + 24, ts, 0.028 * gain, pan=-0.3 + 0.6 * s)
        t += bar * 2; i += 1
    motif(a + 1.5, b, motif_shift, 0.065 * gain, 60 / bpm * 3, seed=n)
    swell(b - 2.4, b - 0.1, [root, root + 7, root + 12], 0.06); sub_boom(b - 0.05, 0.28, f0=44, dec=2.0)


# ================================================================== doc06: new motif (two voices that drift apart: rising line answered by a falling one)
MOTIF = [64, 67, 72, 71, 67, 69, 65, 64, 62, 64]
def duet(a, b, root=60, gain=0.06, step=2.2, seed=1, part=0.0):
    """family theme: two piano voices, the second answers the first; 'part' (0..1) widens their pan + delay = drifting apart."""
    t = a; i = 0
    while t < b - 3:
        m = MOTIF[i % len(MOTIF)] - 60 + root
        piano(m, t, gain, pan=-0.15 - 0.45 * part, dec=3.0)
        if i % 2 == 1: piano(m - 5, t + step * (0.5 + 0.3 * part), gain * 0.7, pan=0.15 + 0.45 * part, dec=3.0)
        t += step * (1.5 if i % 5 == 4 else 1); i += 1

def neg(n, prog, root, bpm, bright=520, gain=1.0, pulse=True):
    """negotiation bed: dark low strings + slow bass pulse + an occasional muted bell; no piano melody."""
    a, b = span(n); a += 3.0; bar = 60 / bpm * 4
    drone(root - 12, a, b, 0.05 * gain, 240)
    i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; strings(ch, t, min(b, t + bar * 2), 0.06 * gain, bright, att=2.6, rel=2.4)
        if pulse:
            for s in range(8):
                ts = t + s * 60 / bpm
                if ts < b - 0.5 and s % 2 == 0: bass(ch[0] - 12, ts, 0.4, 0.05 * gain)
        if i % 2 == 1 and t + bar < b - 1: bell(ch[-1] + 12, t + bar, 0.02 * gain, pan=0.3)
        t += bar * 2; i += 1
    swell(b - 2.4, b - 0.1, [root, root + 7, root + 12], 0.06); sub_boom(b - 0.05, 0.28, f0=44, dec=2.0)

def fam(n, prog, root, bpm, gain=1.0, part=0.0, bright=800):
    """family bed: soft pads + the duet theme."""
    a, b = span(n); a += 3.0; bar = 60 / bpm * 4
    i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; pad(ch, t, min(b, t + bar * 2), 0.05 * gain, bright, att=2.0, rel=2.0)
        t += bar * 2; i += 1
    duet(a + 1.0, b, root + 12, 0.06 * gain, 60 / bpm * 2.5, seed=n, part=part)
    swell(b - 2.2, b - 0.1, [root, root + 7, root + 12], 0.05); sub_boom(b - 0.05, 0.22, f0=46, dec=1.8)

# ================================================================== doc07: Ice Age bed (bone flute + hide drum + low drone)
def ice(n, prog, root, bpm, gain=1.0, drum=True, seed=None, a=None, b=None, flute_gain=0.05):
    A, Bn = span(n); a = A + 3.0 if a is None else a; b = Bn if b is None else b; beat = 60 / bpm; bar = beat * 4
    drone(root - 12, a, b, 0.05 * gain, 280)
    i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; pad(ch, t, min(b, t + bar * 2), 0.04 * gain, 650, att=2.4, rel=2.0)
        if drum:
            for s in range(8):
                ts = t + s * beat
                if ts < b - 0.6 and s in (0, 3, 4, 6): hand(ts, (0.09 if s == 0 else 0.05) * gain, 110 if s % 4 == 0 else 150, pan=-0.2 if s % 2 else 0.2)
        t += bar * 2; i += 1
    melody(root, a + 2.0, b - 1, flute_gain * gain, 60 / bpm * 1.5, seed=seed or n)
    swell(b - 2.2, b - 0.1, [root, root + 7, root + 12], 0.05); sub_boom(b - 0.05, 0.24, f0=46, dec=1.8)

# ================================================================== doc08: luxury/investigative cues
LUX = [67, 71, 74, 72, 71, 67, 69, 66]  # elegant G-major-ish motif with a sharp 4th (wealth with a shadow)
def lux(a, b, root=0, gain=0.06, step=2.0):
    t = a; i = 0
    while t < b - 3:
        m = LUX[i % len(LUX)] + root; piano(m, t, gain, pan=0.25 * np.sin(i * 1.1), dec=3.0)
        if i % 4 == 0: piano(m - 12, t, gain * 0.5, pan=-0.2, dec=3.4)
        if i % 4 == 2: piano(m + 4, t + step * 0.5, gain * 0.45, pan=0.3, dec=2.4)
        t += step * (1.5 if i % 8 == 7 else 1); i += 1
def luxbed(n, prog, root, bpm, gain=1.0, shift=0, a=None, b=None, bright=850):
    A, Bn = span(n); a = A + 3.0 if a is None else a; b = Bn if b is None else b; bar = 60 / bpm * 4
    drone(root - 12, a, b, 0.04 * gain, 260); i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; strings(ch, t, min(b, t + bar * 2), 0.05 * gain, bright, att=2.2, rel=2.2)
        if i % 2 == 0 and t + 0.4 < b - 1: bell(ch[-1] + 24, t + 0.4, 0.02 * gain, pan=0.35)
        t += bar * 2; i += 1
    lux(a + 1.2, b, shift, 0.06 * gain, 60 / bpm * 2)
    if b == Bn: swell(b - 2.4, b - 0.1, [root, root + 7, root + 12], 0.06); sub_boom(b - 0.05, 0.28, f0=44, dec=2.0)
def tense(a, b, root=38, gain=1.0, bpm=84):
    """disaster cue: low string cluster + fast bass ostinato + heartbeat every bar (tonal only)."""
    beat = 60 / bpm; drone(root - 12, a, b, 0.06 * gain, 220)
    strings([root, root + 1, root + 7, root + 12], a, b, 0.06 * gain, 520, att=3.0, rel=2.0, vib=6.0)
    t = a; k = 0
    while t < b - 0.3:
        bass(root - 12 + (0, 0, 1, 0)[k % 4], t, beat * 0.45, 0.06 * gain)
        if k % 4 == 0: heart(t, 0.07 * gain)
        t += beat / 2 * 2 if False else beat; k += 1

# ================================================================== doc09 extras
def hole(t_line, pre=1.6, depth=0.12, rec=1.2):
    t = np.arange(N) / SR; g = np.ones(N); a, b = t_line - pre, t_line
    m = (t >= a - 0.6) & (t < a); g[m] = 1 - (1 - depth) * (t[m] - (a - 0.6)) / 0.6
    m = (t >= a) & (t < b); g[m] = depth
    m = (t >= b) & (t < b + rec); g[m] = depth + (1 - depth) * (t[m] - b) / rec
    mus[:] *= g
def vault(t0, gain=0.2):
    thud(t0, gain)
    for i in range(3): knock(t0 + 0.25 + i * 0.12, 0.06, 900 + 120 * i)
def engine(t0, d=3.0, gain=0.04, f0=95):
    n = int(d * SR); t = np.arange(n) / SR; p = t / d
    s = np.sin(2 * np.pi * f0 * t) + 0.5 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.25 * np.sin(2 * np.pi * f0 * 3.02 * t)
    place(sfx, s * np.sin(np.pi * p) ** 1.2, t0, gain)
def confirm(t0, gain=0.07):  # payment approved: two soft rising tones + ting
    beep(t0, 1175, gain, 0.09); beep(t0 + 0.12, 1568, gain, 0.14); bell(96, t0 + 0.28, gain * 0.5, buf=sfx)
def cinebass(a, b, root=31, gain=0.05, every=2.4):  # slow cinematic sub pulses
    t = a
    while t < b - 1: bass(root, t, 1.4, gain); sub_boom(t, 0.06, f0=hz(root), dec=1.4); t += every

def pp(i, q): return (LID[i]['f0'] + (LID[i]['f1'] - LID[i]['f0']) * q) / 30
# birthday motif: original waltz-like line on soft bells, returns broken (ch9) and whole (ending)
BD = [67, 67, 71, 74, 72, 69, 66, 67]
def birthday(a, gain=0.05, step=0.85, shift=0, n=8, end=1e9):
    for i in range(n):
        t = a + i * step * 1.0
        if t < end: bell(BD[i % 8] + shift, t, gain, pan=-0.3 + 0.08 * i); piano(BD[i % 8] + shift - 12, t, gain * 0.8, pan=0.2, dec=3.0)

# original sun motif: rising fifth then falling line (hopeful); returns thin in the dark and full at sunrise
SUNM = [60, 67, 69, 72, 71, 67, 64, 65]
def sunm(a, gain=0.05, step=1.0, shift=0, n=8, end=1e9, harm=True):
    for i in range(n):
        t = a + i * step
        if t < end:
            piano(SUNM[i % 8] + shift, t, gain, pan=-0.25 + 0.07 * i, dec=3.2)
            if harm and i % 2 == 0: piano(SUNM[i % 8] + shift - 12, t, gain * 0.6, pan=0.2, dec=3.4)
def wind(t0, t1, gain=0.03, base=196):  # cold howl made from slow gliding sines (tonal, no noise)
    n = int((t1 - t0) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k, (r, p) in enumerate(((1, 0.0), (1.503, 1.7), (2.01, 3.1))):
        f = base * r * (1 + 0.09 * np.sin(2 * np.pi * t / (7.3 + k) + p)); s += np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * t / (5.1 + 1.7 * k) + p)) / (k + 1)
    place(mus, s * np.minimum(1, t / 3) * np.minimum(1, (t1 - t0 - t) / 3), t0, gain)
def dark(n, prog, root, gain=1.0, mode='', bright=560, a=None, b=None):  # cold night bed: low strings + sparse bells + thin motif
    A, Bn = span(n); a = A + 3.0 if a is None else a; b = Bn if b is None else b
    drone(root - 12, a, b, 0.05 * gain, 250); i = 0; t = a
    while t < b - 1:
        ch = prog[i % len(prog)]; strings(ch, t, min(b, t + 7.5), 0.055 * gain, bright, att=2.8, rel=2.6)
        if t + 2 < b - 1: bell(ch[-1] + 12, t + 1.6, 0.022 * gain, 0.35)
        if mode == 'pulse':
            for s in range(6):
                if t + s * 1.25 < b - 0.5: bass(ch[0] - 12, t + s * 1.25, 0.4, 0.05 * gain)
        t += 7.5; i += 1
    if b == Bn: swell(b - 2.4, b - 0.1, [root, root + 7, root + 12], 0.06); sub_boom(b - 0.05, 0.28, f0=43, dec=2.0)

C = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]]; CM = [[36, 43, 48, 51], [32, 39, 44, 48], [39, 46, 51, 55], [34, 41, 46, 50]]; AM = [[33, 40, 45, 52], [29, 36, 41, 48], [36, 43, 48, 52], [31, 38, 43, 50]]

import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import nochirp; nochirp.apply(globals())  # OWNER RULE: no bird-like sounds
# "descent" tune: five falling notes; every chapter starts it lower. up=True turns it around (only in the last chapter)
DM = [69, 65, 64, 60, 57]
def last(a, full=False, gain=0.06, step=1.05, shift=0, end=1e9, up=False):
    q = DM[::-1] if up else DM
    for i, m in enumerate(q):
        t = a + i * step
        if t > end: continue
        piano(m + shift, t, gain, pan=-0.2 + 0.1 * i, dec=3.6)
        if i in (0, 2, 4): piano(m + shift - 12, t, gain * 0.6, dec=3.8)
def low(a, b, notes, gain=0.055, bright=560): strings(notes, a, b, gain, bright, att=1.6, rel=2.0)
def drum(a, b, bpm=96, gain=0.07):
    t = a; k = 0
    while t < b: hand(t, gain * (1 if k % 4 == 0 else 0.5), 90 if k % 4 == 0 else 130, pan=0.2 if k % 2 else -0.2); t += 60 / bpm; k += 1
def plk(a, b, prog, bpm=100, gain=0.045):
    st = 60 / bpm / 2; t = a; k = 0
    while t < b - 0.2: ch = prog[(k // 16) % len(prog)]; pluck(ch[[0, 2, 1, 3, 2, 1, 3, 2][k % 8]] + 12, t, gain * (1.2 if k % 8 == 0 else 0.8), 1000, 0.3, pan=0.35 * (-1) ** k); t += st; k += 1
def pulse(a, b, bpm=76, gain=0.1):
    t = a
    while t < b: heart(t, gain); t += 60 / bpm
def ends(n, notes=(33, 40, 45)): b = CH[n] if n < len(CH) else END; swell(b - 1.8, b - 0.1, list(notes), 0.07); sub_boom(b - 0.05, 0.3, f0=43, dec=2.0)
G = lambda i, off=0.25: la(i) - off
s0 = lambda n: CH[n] + 2.1
def creak(t0, gain=0.09, f0=74):  # hull under pressure: slow low groan
    n = int(1.5 * SR); t = np.arange(n) / SR; f = f0 * (1 - 0.16 * t / 1.5) * (1 + 0.02 * np.sin(2 * np.pi * 11 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.sin(ph) + 0.5 * np.sin(2.02 * ph) + 0.25 * np.sin(3.01 * ph)
    place(sfx, s * np.sin(np.pi * t / 1.5) ** 1.3, t0, gain, rng.uniform(-0.4, 0.4))
def button(t0, gain=0.12): thud(t0, gain); low_note(t0 + 0.05, 57, 0.07, 0.35)
def deep(a, b, k=0, gain=1.0, beat=0):  # abyss bed: sub drone + slow low strings, k = how far down
    r = 33 - k; drone(r, a, b, 0.055 * gain, 230); t = a; i = 0
    while t < b - 1: low(t, min(b, t + 8), [n - k for n in AM[i % 4]], 0.05 * gain, 470 - 20 * k); t += 8; i += 1
    if beat: pulse(a + 0.5, b - 0.5, beat, 0.09 * gain)
def warm(a, b, gain=0.055):
    t = a; i = 0
    while t < b - 0.8: pad(C[i % 4], t, min(b, t + 6), gain, 760); t += 6; i += 1
# ===== cold open
deep(0.1, G('k03'), 0, 0.9); last(la('k02'), gain=0.055, step=0.95); deep(la('k03'), G('k06'), 2, 1.05, 66); tense(la('k06'), G('k08'), 31, 0.85, 80); sub_boom(la('k06') + 0.1, 0.45, f0=40)
luxbed(1, CM, 48, 92, 0.85, 0, a=la('k08'), b=G('k10')); drum(la('k10'), G('k11'), 92, 0.08); low(la('k10'), G('k11'), AM[0]); warm(la('k11'), pp('k11', 0.62), 0.05); low(pp('k11', 0.62), G('k12'), CM[1], 0.055, 440); low(la('k12'), G('k13'), AM[1]); deep(la('k13'), CH[1], 3, 1.0); last(pp('k13', 0.8), gain=0.045, shift=-5); ends(1)
# ===== ch1 last light
warm(s0(1), G('a03')); plk(s0(1), G('a03'), C, 104, 0.045); last(la('a01') + 0.4, gain=0.045, step=0.8); luxbed(1, CM, 48, 84, 0.85, 0, a=la('a03'), b=G('a06')); deep(la('a06'), G('a08'), 0, 0.95, 72); tense(la('a08'), G('a10'), 33, 0.9, 96); luxbed(1, C, 48, 84, 0.85, 0, a=la('a10'), b=G('a12')); deep(la('a12'), CH[2], 1, 0.95); last(la('a12') + 0.4, gain=0.05, shift=-1); ends(2, (32, 39, 44))
# ===== ch2 twilight
def middle(n, ids, beds):  # hand a list of beds to consecutive line groups
    for q, (i0, bed) in enumerate(zip(ids, beds)):
        a = s0(n) if q == 0 else la(i0); b = G(ids[q + 1]) if q + 1 < len(ids) else CH[n + 1]
        if bed == 'lux': luxbed(n, CM, 48, 84 + 4 * (q % 3), 0.85, 0, a=a, b=b)
        elif bed == 'luxC': luxbed(n, C, 48, 88, 0.85, 0, a=a, b=b)
        elif bed == 'warm': warm(a, b); duet(a + 0.5, b, 57, 0.04, 1.9)
        elif bed == 'tense': tense(a, b, 33 - min(n, 7) // 2, 0.9, 88 + 4 * (q % 4))
        elif bed == 'drum': drum(a, b, 92, 0.08); low(a, b, AM[q % 4], 0.055, 560)
        elif bed == 'plk': plk(a, b, CM if q % 2 else C, 104, 0.042); pad((CM if q % 2 else C)[q % 4], a, b, 0.045, 700)
        elif bed == 'tune': deep(a, b, min(n, 7), 0.85); last(a + 0.4, gain=0.055, shift=-min(n, 7))
        elif bed == 'beat': deep(a, b, min(n, 7), 1.0, 70)
        elif bed == 'dark': dark(n, CM, 48, 0.95, 'pulse', 520, a=a, b=b)
        elif bed == 'wind': wind(a, b, 0.032, 98); low(a, b, CM[q % 4], 0.05, 460)
        elif bed == 'hush': low(a, b, [28, 40], 0.035, 300)
        else: deep(a, b, min(n, 7), 0.95)
    ends(n + 1, (33 - min(n, 7), 40 - min(n, 7), 45 - min(n, 7)))
B = lambda s: [tuple(x.split(':')) for x in s.split()]
def go(n, spec): q = B(spec); middle(n, [x[0] for x in q], [x[1] for x in q])
go(2, 'b01:tune b03:lux b05:tense b07:drum b10:beat b12:luxC b14a:plk b15:warm b16:tune')
go(3, 'c01:tune c03:hush c05:tense c07:plk c08:warm c10:dark c12:tense c12a:drum c12b:dark c12c:tune c13:lux c15:wind c16:luxC c18:beat')
go(4, 'd00a:warm d00b:tune d01:plk d03:lux d04:drum d05:plk d07:dark d08:beat d09:luxC d10:wind d11:hush d13:tense d14:tune')
go(5, 'e01:tune e03:lux e05:dark e06:luxC e06a:plk e06c:tune e06d:plk e07:lux e08:drum e10:warm e12:plk e13:tense e14:luxC e14a:dark e14c:tune e15:warm e16:beat')
go(6, 'f01:tense f03:drum f04a:tune f05:beat f06:warm f07:luxC f08:lux f10:drum f11:beat f12:hush f13:dark f14:luxC f14a:plk f15:tense f16:hush f17:tune')
go(7, 'g01:tense g03:hush g04:beat g05:tune g06:lux g07:wind g08:dark g10:beat g10a:luxC g11:drum g12:plk g13:tense g14:tune g14a:warm g15:beat')
go(8, 'h00a:wind h00c:tune h01:drum h03:beat h04:deep h05:tense h06:hush h07:lux h08:tune h09:luxC h10:dark h11:warm h12:hush h13:lux h15:beat h16:tune h17:drum h18:luxC h19:warm h20:lux h21:tune')
go(9, 'i01:warm i02:lux i03:hush i04:plk i04a:dark i05:luxC i07:beat i08:tense i09:tune i10:drum i11:lux i12:luxC i13:beat')
# ===== ch10: down one last time, then the tune turns around
q10 = B('j01:beat j02:luxC j04:lux j05:tune j06:dark j08:lux j09:warm j10:wind j11:hush j12:tense j13:tune')
for q, (i0, bed) in enumerate(q10):
    a = s0(10) if q == 0 else la(i0); b = G(q10[q + 1][0]) if q + 1 < len(q10) else G('l01')
    if bed == 'beat': deep(a, b, 5, 0.95, 66)
    elif bed == 'luxC': luxbed(10, C, 48, 84, 0.85, 0, a=a, b=b)
    elif bed == 'lux': luxbed(10, CM, 48, 88, 0.85, 0, a=a, b=b)
    elif bed == 'tune': deep(a, b, 6, 0.85); last(a + 0.4, gain=0.055, shift=-6)
    elif bed == 'dark': dark(10, CM, 48, 0.95, 'pulse', 520, a=a, b=b)
    elif bed == 'warm': warm(a, b); drum(a, b, 88, 0.05)
    elif bed == 'wind': wind(a, b, 0.032, 98); low(a, b, CM[1], 0.05, 460)
    elif bed == 'hush': low(a, b, [28, 40], 0.035, 300)
    else: tense(a, b, 30, 0.95, 92)
warm(la('l01'), G('l02'), 0.05); last(pp('l01', 0.6), gain=0.05, up=True, step=0.8); deep(la('l02'), pp('l02', 0.36), 4, 0.9); luxbed(10, CM, 48, 80, 0.85, 0, a=pp('l02', 0.38), b=G('l03')); warm(la('l03'), G('l04'), 0.055); plk(la('l03'), G('l04'), C, 96, 0.035)
warm(la('l04'), G('l05', 0.6), 0.06); duet(la('l04') + 0.5, G('l05', 1.0), 60, 0.05, 1.8); low(la('l05'), G('l06'), CM[1], 0.055, 420); heart(la('l05') + 1.0, 0.2); heart(la('l05') + 1.9, 0.2); low(la('l06'), pp('l06', 1.0), AM[1], 0.04, 420); pulse(la('l06'), pp('l06', 1.0), 58, 0.14)
warm(la('l07'), G('l08'), 0.065); last(la('l07') + 0.3, gain=0.065, up=True, step=1.1); warm(la('l08'), END - 1.2, 0.06); last(la('l08') + 0.6, gain=0.055, up=True, step=1.0, shift=3); last(la('l08') + 7.0, gain=0.045, up=True, step=1.1, end=END - 1.6)
for l, p in (('k13', 0.6), ('a08', 0.5), ('b05', 0.5), ('c05', 0.9), ('c14', 0.6), ('e07', 0.5), ('e11', 0.4), ('f06', 0.6), ('f16', 0.8), ('g03', 1.0), ('h08', 1.2), ('i09', 0.9), ('i13', 0.6), ('j13', 0.7), ('l05', 1.0), ('l07', 1.1)): hole(la(l), p, 0.12, 1.0)
# ===== sound design
for l, q in (('k13', 0.56), ('h04', 0.86), ('g15', 0.25)): sub_boom(pp(l, q), 0.6, f0=38, dec=3.0, buf=sfx); thud(pp(l, q), 0.5); knock(pp(l, q) + 0.02, 0.14, 420); creak(pp(l, q) + 0.5, 0.1)
for l, q in (('c05', 0.0), ('e06', 0.0), ('d02', 0.66), ('d04', 0.14), ('c03', 0.0), ('b07', 0.0), ('i07', 0.42), ('i09', 0.32), ('e08', 0.0), ('f04a', 0.4), ('i03', 0.05)): sub_boom(pp(l, q), 0.4, f0=42, dec=2.2, buf=sfx)
for l in ('k12', 'a08', 'b16', 'e16', 'f05', 'f11', 'f15', 'j01'): button(pp(l, 0.62 if l in ('k12', 'b16') else 0.12))
for l, q in (('c18', 0.5), ('d13', 0.5), ('f12', 0.2), ('f12', 0.5), ('d10', 0.2), ('h03', 0.7), ('h05', 0.05), ('h15', 0.62), ('b14', 0.4)): creak(pp(l, q), 0.09)
for l, q in (('d02', 0.05), ('d02', 0.2), ('d02', 0.34), ('g01', 0.74), ('g01', 0.8), ('j08', 0.36), ('d12', 0.3), ('e06b', 0.86), ('d11', 0.02)): stamp(pp(l, q) + 0.1, 0.26)
for l, qs in (('e03', (0.16, 0.28, 0.38, 0.5)), ('e06b', (0.44, 0.52, 0.59)), ('j02', (0.56, 0.62, 0.69, 0.75)), ('g02', (0.04, 0.3, 0.55)), ('i04a', (0.34, 0.42, 0.47)), ('h05', (0.36, 0.43, 0.5, 0.57)), ('l03', (0.26, 0.42, 0.64, 0.86)), ('i12', (0.02, 0.24, 0.45))):
    for q in qs: pop(pp(l, q) + 0.06, 0.13, 300)
for l in ('h17', 'c16', 'f13', 'h00b'): engine(la(l), 3.2, 0.035, 70)
song(pp('c15', 0.26), 92, 70, 3.4, 0.06); song(pp('i08', 0.06), 70, 128, 3.2, 0.07)
clock(la('c14'), pp('c14', 0.1), 0.03, 80); clock(la('f13'), G('f14'), 0.035, 60); clock(la('h12'), pp('h12', 0.5), 0.035, 96); clock(la('g10'), pp('g10', 0.6), 0.03, 72)
pulse(la('f17'), pp('f17', 0.95), 78, 0.14); pulse(pp('g08', 0.62), G('g09'), 72, 0.1)
write(f'{OUT}/music.wav', reverb(mus, 0.28, 2.6)); write(f'{OUT}/sfx.wav', reverb(sfx, 0.2, 1.8), 0.6)
print('ok', round(DUR, 1))
