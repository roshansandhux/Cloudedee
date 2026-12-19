#!/usr/bin/env python3
"""Original score + sound design for doc05 "How the Funeral Industry Makes Money From Death" (~30 min): slow mysterious piano + deep tonal strings. numpy only, tonal only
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
CH[0] = 0.0; CH[14] = END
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

# ================================================================== COLD OPEN
t1 = CH[1]
drone(33, 0.0, t1, 0.06, 260)
toll(0.6, 0.08); toll(la('k03'), 0.06)
strings([45, 52, 57, 60], 0.4, la('k04'), 0.06, 600, att=4)
for i, m in enumerate([69, 72, 71, 67, 69]): piano(m, 1.2 + i * 2.4, 0.07, pan=-0.2 + 0.1 * i, dec=3.4)
hb = la('k04')
while hb < la('k05'): heart(hb, 0.09); hb += 1.2
strings([41, 48, 53, 57], la('k05'), la('k07'), 0.07, 700, att=1.8)
for i, m in enumerate([65, 64, 62, 60]): piano(m, la('k05') + i * 1.8, 0.07, dec=3)
strings([38, 45, 50, 53, 57], la('k07'), la('k08') - 1.2, 0.08, 800, att=1.5)
for s in range(int((la('k08') - 1.2 - la('k07')) / 0.8)): bass(38 if s % 4 < 2 else 36, la('k07') + s * 0.8, 0.5, 0.06)
# hush before the title reveal, then the theme
a = la('k08'); strings([45, 52, 57, 60, 64], a, t1, 0.08, 900, att=1.0)
for i, m in enumerate([69, 72, 76, 74, 72, 71, 69]): piano(m, a + 0.2 + i * 1.5, 0.08, pan=-0.2 + 0.07 * i, dec=3.2)
sub_boom(a, 0.35, f0=42, dec=2.4)
swell(t1 - 2.2, t1 - 0.1, [33, 40, 45], 0.1); sub_boom(t1 - 0.05, 0.35, f0=42, dec=2.4)

# ================================================================== chapter beds (13 chapters, slow piano + strings, varied keys/colours)
chapter(1, [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]], 45, 60, 'pulse', 700)
chapter(2, [[38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 51], [33, 40, 45, 49]], 38, 54, 'none', 600, 1.0, -7)
chapter(3, [[43, 50, 55, 58], [39, 46, 51, 55], [41, 48, 53, 56], [38, 45, 50, 54]], 43, 58, 'bells', 750, 1.0, -2)
chapter(4, [[40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 53], [35, 42, 47, 51]], 40, 64, 'pulse', 650, 1.0, -5)
chapter(5, [[47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 60], [42, 49, 54, 58]], 47, 60, 'bells', 800, 1.0, 2)
chapter(6, [[45, 52, 57, 60], [48, 55, 60, 64], [41, 48, 53, 57], [43, 50, 55, 59]], 45, 52, 'none', 700)
chapter(7, [[41, 48, 53, 57], [38, 45, 50, 53], [43, 50, 55, 58], [40, 47, 52, 55]], 41, 56, 'bells', 750, 1.0, -4)
chapter(8, [[38, 45, 50, 53], [36, 43, 48, 51], [34, 41, 46, 50], [33, 40, 45, 49]], 38, 62, 'pulse', 550, 0.95, -7)
chapter(9, [[40, 47, 52, 55], [43, 50, 55, 59], [36, 43, 48, 52], [38, 45, 50, 54]], 40, 66, 'pulse', 650, 1.0, -5)
chapter(10, [[45, 52, 57, 60], [41, 48, 53, 57], [38, 45, 50, 53], [40, 47, 52, 56]], 45, 58, 'bells', 700)
chapter(11, [[50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 63], [45, 52, 57, 61]], 50, 56, 'bells', 850, 1.0, 5)
chapter(12, [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], 48, 62, 'none', 900, 1.0, 3)
# chapter 13: the service – warm, then the final bars thin out to piano alone for the last line
a, b = span(13); a += 3.0; e = la('o14')
strings([45, 52, 57, 60, 64], a, e - 1.5, 0.06, 800, att=3)
drone(33, a, e, 0.04, 260)
motif(a + 1.0, e - 1.5, 0, 0.065, 2.8, seed=13)
toll(la('o01', 20), 0.06)
for i, m in enumerate([69, 72, 71, 67, 69]): piano(m, e + 0.3 + i * 2.6, 0.075, pan=-0.1 + 0.05 * i, dec=3.6)
strings([45, 52, 57, 64], la('o15'), END - 0.5, 0.05, 700, att=3, rel=3)
piano(57, END - 6.0, 0.06, dec=4); piano(45, END - 6.0, 0.05, dec=4)

# silences before reveals: duck the score to near zero just before key lines (DOC_UPGRADE_PLAN)
def hole(t_line, pre=1.6, depth=0.12, rec=1.2):
    t = np.arange(N) / SR; g = np.ones(N); a, b = t_line - pre, t_line
    m = (t >= a - 0.6) & (t < a); g[m] = 1 - (1 - depth) * (t[m] - (a - 0.6)) / 0.6
    m = (t >= a) & (t < b); g[m] = depth
    m = (t >= b) & (t < b + rec); g[m] = depth + (1 - depth) * (t[m] - b) / rec
    mus[:] *= g
for lid in ('b02', 'd11', 'g16', 'i14', 'j09', 'o03', 'o14'):
    if lid in LID: hole(la(lid))

write(f'{OUT}/music.wav', reverb(mus, 0.32, 2.8))

# ================================================================== SFX anchored to lines (offsets in frames) – tonal only
ev = [
  ('k05', 0, 'thud'), ('k06', 0, 'thud'), ('k07', 0, 'stamp'),
  ('a01', 0, 'pops3'), ('a02', 0, 'tick'), ('a04', 0, 'pops6'), ('a08', 0, 'lowhit'), ('a09', 0, 'register'), ('a11', 0, 'ting'),
  ('b01', 0, 'phone'), ('b02', 0, 'lowhit'), ('b06', 0, 'coin'), ('b07', 0, 'stamp'), ('b10', 0, 'ting'), ('b14', 0, 'swoop'),
  ('c03', 0, 'sparkle'), ('c08', 0, 'lowhit'), ('c13', 0, 'toll'), ('c18', 0, 'stamp'), ('c20', 0, 'stamp'),
  ('d04', 0, 'register'), ('d05', 0, 'tick'), ('d06', 0, 'tick'), ('d07', 0, 'tick'), ('d08', 0, 'tick'), ('d09', 0, 'tick'), ('d10', 0, 'register'),
  ('d11', 0, 'coins'), ('d12', 0, 'thud'), ('d14', 0, 'swoop'), ('d17', 0, 'coin'), ('d19', 0, 'clock'),
  ('e01', 0, 'sparkle'), ('e05', 0, 'clank'), ('e07', 0, 'coins'), ('e11', 0, 'pops3'), ('e13', 30, 'stamp'), ('e17', 0, 'lowhit'), ('e20', 0, 'ting'),
  ('f02', 0, 'toll'), ('f04', 0, 'clank'), ('f08', 0, 'pops6'), ('f08', 200, 'stamp'), ('f10', 0, 'coins'), ('f12', 0, 'register'), ('f14', 0, 'coin'), ('f17', 0, 'lowhit'),
  ('g01', 0, 'swoop'), ('g03', 0, 'pops3'), ('g04', 0, 'sparkle'), ('g10', 0, 'stamp'), ('g11', 0, 'pops6'), ('g16', 0, 'lowhit'),
  ('h03', 0, 'thud'), ('h04', 0, 'heart'), ('h11', 0, 'ting'), ('h13', 0, 'register'), ('h17', 0, 'stamp'), ('h21', 0, 'pops6'),
  ('i03', 0, 'pops6'), ('i05', 0, 'coins'), ('i08', 0, 'sparkle'), ('i13', 0, 'register'), ('i15', 0, 'lowhit'),
  ('j01', 0, 'tick'), ('j04', 0, 'coin'), ('j08', 0, 'thud'), ('j11', 0, 'coins'), ('j12', 0, 'clank'), ('j16', 0, 'coin'), ('j17', 0, 'sparkle'),
  ('m01', 0, 'swoop'), ('m02', 0, 'pops3'), ('m04', 0, 'pops3'), ('m09', 0, 'heart'),
  ('n03', 0, 'sparkle'), ('n06', 0, 'beeps'), ('n09', 0, 'ting'), ('n12', 0, 'thud'),
  ('o01', 0, 'toll'), ('o03', 0, 'register'), ('o07', 0, 'lowhit'), ('o12', 0, 'pops3'),
]
for lid, off, kind in ev:
    if lid not in LID: continue
    t0 = la(lid, off)
    if kind == 'lowhit': sub_boom(t0, 0.3, f0=42, dec=2.2, buf=sfx)
    elif kind == 'pops3':
        for i in range(3): pop(t0 + i * 0.3, 0.08, 500 + 80 * i)
    elif kind == 'pops6':
        for i in range(6): pop(t0 + i * 0.4, 0.06, 480 + 50 * i, pan=-0.5 + i * 0.2)
    elif kind == 'thud': thud(t0, 0.28)
    elif kind == 'stamp': stamp(t0)
    elif kind == 'tick': tick(t0, 0.07); tick(t0 + 0.12, 0.04, 1700)
    elif kind == 'ting': bell(91, t0, 0.045, buf=sfx)
    elif kind == 'sparkle': sparkle(t0, 0.035)
    elif kind == 'coin': bell(96, t0, 0.05, buf=sfx); bell(100, t0 + 0.06, 0.035, buf=sfx)
    elif kind == 'coins': coins(t0)
    elif kind == 'register': register(t0)
    elif kind == 'heart': heart(t0, 0.13, buf=sfx); heart(t0 + 1.0, 0.1, buf=sfx)
    elif kind == 'swoop': swoop(t0, 0.05)
    elif kind == 'toll': toll(t0, 0.07)
    elif kind == 'clock': clock(t0, t0 + 5, 0.03, 60)
    elif kind == 'clank': knock(t0, 0.09, 900); knock(t0 + 0.18, 0.07, 1200)
    elif kind == 'phone':
        for r in range(2):
            for k in range(10): beep(t0 + r * 1.6 + k * 0.05, 1100 if k % 2 else 1320, 0.05, 0.05)
    elif kind == 'beeps':
        for i in range(4): beep(t0 + i * 0.25, 1320 + 110 * i, 0.05)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.6))
print('music + sfx ->', OUT, f'{DUR:.1f}s')
