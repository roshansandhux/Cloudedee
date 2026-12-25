#!/usr/bin/env python3
"""Original score + sound design for doc15 "The Year Humans Almost Went Extinct": a slow five-note "last ones" tune (soft piano, low register) that returns with one note missing, low strings, hide drum and heartbeat. numpy only, no chirpy sounds. usage: make_doc15_audio.py <timing.json> <out_dir>"""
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
# "last ones" tune: five slow notes; the 4th is missing until the ending
LM = [57, 60, 64, 62, 57]
def last(a, full=False, gain=0.06, step=1.05, shift=0, end=1e9):
    for i, m in enumerate(LM):
        t = a + i * step
        if (i == 3 and not full) or t > end: continue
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
# ===== cold open
low(0.1, G('k02'), AM[0], 0.05); last(0.6, gain=0.055, step=0.9); low(la('k02'), G('k03'), AM[1], 0.055); sub_boom(la('k02') + 0.1, 0.4, f0=44); drum(pp('k02', 0.23), G('k03'), 92, 0.06)
tense(la('k03'), G('k04'), 33, 0.8, 96); sub_boom(la('k03') + 0.1, 0.45, f0=42); plk(la('k04'), G('k05'), C, 104); pad(C[0], la('k04'), G('k05'), 0.05, 760)
drum(la('k05'), G('k06'), 104, 0.08); low(la('k05'), G('k06'), CM[0]); low(la('k06'), CH[1], AM[2], 0.05); last(la('k06') + 0.5, gain=0.05, step=1.1); ends(1)
# ===== ch1 volcano
tense(s0(1), G('a03'), 33, 0.95, 92); drum(la('a03'), G('a05'), 88, 0.09); low(la('a03'), G('a05'), AM[1]); luxbed(1, CM, 48, 88, 0.9, 0, a=la('a05'), b=G('a06')); dark(1, AM, 45, 1.05, 'pulse', 540, a=la('a06'), b=G('a08')); low(la('a08'), CH[2], AM[0], 0.05, 460); clock(pp('a08', 0.3), G('b01', 2.2), 0.035, 80); ends(2, (36, 43, 48))
# ===== ch2 people above the ash (warm)
pad(C[0], s0(2), G('b02'), 0.06, 850); plk(s0(2), G('b04'), C, 112, 0.05); luxbed(2, C, 48, 84, 0.9, 0, a=la('b02'), b=G('b04')); drum(la('b04'), G('b06'), 100, 0.07); pad(C[1], la('b04'), G('b05'), 0.055, 700); plk(la('b05'), G('b07'), [C[2], C[3], C[0], C[1]], 108); pad(C[2], la('b05'), G('b07'), 0.05, 780); low(la('b07'), CH[3], AM[1]); last(pp('b08', 0.3), gain=0.05); ends(3)
# ===== ch3 the copied book
luxbed(3, C, 48, 92, 0.95, 0, a=s0(3), b=G('c03')); plk(la('c02'), G('c04'), CM, 96, 0.04); pad(CM[0], la('c03'), G('c04'), 0.05, 700); drum(la('c04'), G('c06'), 108, 0.06); plk(la('c04'), G('c06'), C, 108); pad(C[3], la('c04'), G('c06'), 0.045, 700); luxbed(3, CM, 48, 84, 0.9, 0, a=la('c06'), b=G('c07'))
low(la('c07'), G('c08'), AM[0], 0.055, 480); motif(la('c07') + 0.3, G('c08'), 0, 0.05, 1.8); low(la('c08'), CH[4], CM[1]); last(la('c08') + 0.4, gain=0.05); ends(4)
# ===== ch4 the long walk
drum(s0(4), G('d03'), 84, 0.1); low(s0(4), G('d02'), C[1], 0.055, 620); luxbed(4, C, 48, 84, 0.9, 0, a=la('d02'), b=G('d04')); plk(la('d04'), G('d05'), C, 104); pad(C[0], la('d04'), G('d06'), 0.05, 760); drum(la('d05'), G('d06'), 88, 0.07); luxbed(4, CM, 48, 80, 0.85, 0, a=la('d06'), b=G('d07')); low(la('d07'), CH[5], AM[1]); ends(5)
# ===== ch5 the crash
plk(s0(5), G('e03'), CM, 112, 0.045); luxbed(5, CM, 48, 88, 0.85, 0, a=s0(5), b=G('e03')); tense(la('e03'), G('e05'), 33, 0.95, 100); low(la('e05'), G('e06'), AM[0], 0.05, 420); pad(C[2], la('e06'), G('e07'), 0.055, 760); duet(la('e06') + 0.3, G('e07', 0.4), 60, 0.045, 1.6)
clock(la('e07'), G('e08', 0.5), 0.05, 90); low(la('e07'), G('e08', 0.6), AM[1], 0.05, 440); low(la('e08'), G('e10'), AM[0], 0.065, 460); sub_boom(la('e08') + 0.05, 0.55, f0=40, dec=3.0); drum(la('e09'), G('e10'), 72, 0.08); low(la('e10'), CH[6], AM[2]); last(la('e10') + 0.3, gain=0.05); ends(6)
# ===== ch6 Zia
pad(C[1], s0(6), G('f03'), 0.05, 680); last(s0(6) + 0.3, gain=0.055, shift=0); duet(la('f02') + 0.2, G('f03', 0.5), 57, 0.045, 1.8); low(la('f03'), G('f04'), AM[0], 0.055, 440); pulse(la('f03'), G('f04', 0.8), 74, 0.13)
tense(la('f04'), G('f05'), 33, 0.9, 88); dark(6, CM, 48, 0.95, 'pulse', 520, a=la('f05'), b=G('f06')); clock(la('f06'), G('f07'), 0.05, 100); luxbed(6, AM, 45, 96, 0.9, 0, a=la('f06'), b=G('f08')); drum(la('f08'), G('f09'), 76, 0.09); low(la('f08'), G('f09'), C[2], 0.06, 620)
pad(C[2], la('f09'), G('f10'), 0.06, 760); last(la('f09') + 0.3, True, 0.06, 1.1); pad(C[0], la('f10'), CH[7], 0.055, 820); last(la('f10') + 0.2, True, 0.045, 0.8, 3); ends(7)
# ===== ch7 evidence
wind(s0(7), G('g04'), 0.03, 110); dark(7, CM, 48, 1.0, 'pulse', 520, a=s0(7), b=G('g04')); low(la('g04'), G('g06'), AM[0], 0.055, 480); motif(la('g04') + 0.3, G('g06'), 0, 0.05, 1.9); luxbed(7, C, 48, 92, 0.9, 0, a=la('g06'), b=G('g08')); pad(C[2], la('g08'), G('g09'), 0.06, 800); drum(la('g08'), G('g09'), 96, 0.07); tense(la('g09'), CH[8], 33, 0.8, 104); ends(8, (36, 43, 48))
# ===== ch8 false alarm
plk(s0(8), G('h03', 0.7), CM, 116, 0.045); pad(CM[2], s0(8), G('h03', 0.7), 0.045, 660); low(la('h03'), G('h04'), AM[0], 0.06, 440); luxbed(8, CM, 48, 84, 0.9, 0, a=la('h04'), b=G('h05')); dark(8, AM, 45, 0.95, 'pulse', 540, a=la('h05'), b=G('h07')); clock(la('h07'), G('h08'), 0.04, 96); low(la('h07'), G('h08'), CM[1]); low(la('h08'), CH[9], AM[2]); last(la('h08') + 0.2, gain=0.055); ends(9)
# ===== ch9 rematch
low(s0(9), pp('i01', 0.38), AM[1], 0.045, 420); drum(pp('i01', 0.4), G('i05'), 108, 0.1); luxbed(9, CM, 48, 108, 0.95, 0, a=pp('i01', 0.4), b=G('i05')); dark(9, C, 48, 1.0, '', 600, a=la('i05'), b=G('i07')); plk(la('i06'), G('i07'), C, 88, 0.04); low(la('i07'), G('i08'), AM[1]); low(la('i08'), CH[10], AM[2], 0.05); last(la('i08') + 0.3, gain=0.055); ends(10)
# ===== ch10 footprints
wind(s0(10), G('j02'), 0.04, 98); tense(s0(10), G('j02'), 33, 0.7, 84); low(la('j02'), G('j03'), AM[0], 0.05, 460); last(la('j02') + 0.4, gain=0.05); tense(la('j03'), pp('j03', 0.8), 33, 1.0, 116); clock(la('j03'), pp('j03', 0.8), 0.06, 116); low(pp('j03', 0.82), G('j04'), AM[1], 0.04, 400)
pad(C[0], la('j04'), G('j05'), 0.055, 780); drum(la('j04'), G('j05'), 84, 0.06); pad(C[2], la('j05'), G('j06'), 0.06, 820); last(la('j05') + 0.2, True, 0.05, 0.7); luxbed(10, CM, 48, 88, 0.9, 0, a=la('j06'), b=G('j08')); low(la('j08'), G('j09'), C[1], 0.055, 640); motif(la('j08') + 0.3, G('j09'), 0, 0.05, 1.8); pad(C[2], la('j09'), G('j10'), 0.055, 740); duet(la('j09') + 0.3, G('j10', 0.4), 57, 0.05, 1.9); pad(C[0], la('j10'), CH[11], 0.06, 820); last(la('j10') + 0.4, True, 0.06, 1.2); ends(11, (36, 43, 48))
# ===== ch11
drum(s0(11), G('l03'), 100, 0.08); luxbed(11, CM, 48, 100, 0.9, 0, a=s0(11), b=G('l03')); pad(C[0], la('l03'), G('l04'), 0.055, 780); plk(la('l03'), G('l04'), C, 100, 0.04); luxbed(11, C, 48, 84, 0.9, 0, a=la('l04'), b=G('l05')); pad(C[1], la('l05'), G('l07', 0.5), 0.045, 640); last(la('l05') + 0.6, gain=0.055, step=1.2); last(la('l06') + 0.4, gain=0.05, step=1.2)
low(la('l07'), pp('l07', 0.9), AM[0], 0.04, 380); pad(C[2], la('l08') + 0.1, END - 1, 0.06, 800, rel=1.0); last(la('l08') + 0.9, True, 0.065, 1.15); last(la('l09') + 1.6, True, 0.05, 1.1, 0, END - 1.5)
for l, p in (('k02', 0.6), ('b01', 0.6), ('e05', 0.5), ('e08', 1.0), ('h03', 1.0), ('j02', 0.5), ('l07', 0.9), ('l08', 0.7)): hole(la(l), p, 0.15, 1.0)
# ===== sound design
for l, q in (('k03', 0.02), ('a01', 0.8), ('a03', 0.5), ('e04', 0.74), ('g09', 0.76)): sub_boom(pp(l, q), 0.5, f0=40, dec=2.6, buf=sfx); thud(pp(l, q), 0.3)
engine(pp('a01', 0.78), 3.4, 0.07, 48); engine(la('k03'), 3.0, 0.06, 48)
for l, q in (('b07', 0.6), ('d06', 0.07), ('e10', 0.28), ('h07', 0.5), ('h07', 0.53), ('l02', 0.24), ('l02', 0.46), ('l02', 0.84)): stamp(pp(l, q) + 0.15, 0.3)
for l, qs in (('k05', (0.3, 0.45, 0.58)), ('e07', (0.72, 0.86)), ('g09', (0.02, 0.09, 0.18)), ('j07', (0.6, 0.74, 0.88)), ('a05', (0.36, 0.56)), ('b05', (0.24,)), ('g05', (0.42,)), ('i07', (0.12,)), ('j06', (0.18, 0.42))):
    for q in qs: pop(pp(l, q) + 0.08, 0.12, 300)
for l, q in (('k04', 0.0), ('b03', 0.24), ('c06', 0.5), ('d04', 0.0), ('f06', 0.74), ('h05', 0.36), ('j08', 0.26), ('l03', 0.28)): swoop(pp(l, q), 0.05)
for i in range(6): knock(pp('g08', 0.5) + i * 0.13, 0.05, 420)
for t in (pp('h04', 0.0) + 0.2, pp('h04', 0.0) + 0.7, pp('i04', 0.1)): beep(t, 0, 0.1, 0.3)
for i in range(3): tick(pp('j03', 0.3) + i * 0.75, 0.1, 1500)
pulse(pp('j09', 0.72), pp('j09', 1.0), 60, 0.16)
thud(pp('l07', 0.5), 0.25)
write(f'{OUT}/music.wav', reverb(mus, 0.28, 2.6)); write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.4), 0.6)
print('ok', round(DUR, 1))
