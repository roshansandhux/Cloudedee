#!/usr/bin/env python3
"""Original score + sound design for doc11 "Why Can't Humans Live for 200 Years?" (25:23): music-box birthday motif, warm cell pads, dark strings for cancer, whale-song sea, clocks and heartbeats. numpy only, tonal only
# no chirpy sounds: mix_short.sh high-cuts the beds. usage: make_doc11_audio.py <timing.json> <out_dir>"""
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

# ================================================================== COLD OPEN
t1 = CH[1]
drone(43, 0.2, t1, 0.04, 260)
birthday(0.7, 0.05, 0.62)
pad([43, 50, 55, 59], la('k03') - 0.5, la('k04'), 0.05, 800, att=1.5); birthday(la('k03') + 0.5, 0.035, 1.1, 12)
bpm = 96; t = la('k04')
while t < la('k06') - 0.2: bass([31, 31, 28, 28, 36, 36, 38, 38][int((t - la('k04')) / 0.625) % 8], t, 0.4, 0.07); pluck([55, 59, 62, 59][int((t - la('k04')) / 0.625) % 4] + 12, t, 0.03, 1500); t += 0.625
strings([38, 45, 50, 53], la('k06'), la('k08'), 0.05, 560, att=1.5); cinebass(la('k06'), la('k08'), 26, 0.04, 2.0)
pad([40, 47, 52, 55], la('k08'), la('k09'), 0.05, 850, att=1.0); strings([43, 50, 55, 59], la('k09'), t1, 0.055, 750, att=1.0)
birthday(la('k09') + 0.6, 0.045, 1.25, 0)
swell(t1 - 2.2, t1 - 0.1, [43, 50, 55], 0.08); sub_boom(t1 - 0.05, 0.3, f0=42, dec=2.2)

# ================================================================== chapters
G = [[43, 50, 55, 59], [40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54]]
fam(1, [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], 45, 66, 1.0, 0.1, 850)
bed(2, G, 43, 78, 'plucks', 1000, 0.95)
chapter(3, [[40, 47, 52, 55], [36, 43, 48, 52], [43, 50, 55, 59], [38, 45, 50, 54]], 40, 66, 'bells', 750, 0.95, -5)
bed(4, [[45, 52, 57, 60], [41, 48, 53, 57], [36, 43, 48, 52], [40, 47, 52, 56]], 45, 72, 'pulse', 900, 0.9); clock(la('d08'), la('d09') - 0.3, 0.03, 72)
fam(5, [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], 48, 64, 1.0, 0.2, 850)
neg(6, [[38, 45, 50, 53], [34, 41, 46, 50], [41, 48, 53, 57], [36, 43, 48, 52]], 38, 72, 600)
a7, b7 = span(7)
bed(7, [[45, 52, 57, 60], [40, 47, 52, 56], [41, 48, 53, 57], [38, 45, 50, 53]], 45, 88, 'plucks', 900, 0.75)
tense(la('g03'), la('g07') - 0.4, 38, 0.65, 80)
# ch8 the sea: low drones, whale song, slow bells
a8, b8 = span(8)
i = 0; t = a8 + 2.5
while t < b8 - 2: strings([[38, 45, 50, 57], [36, 43, 48, 55], [41, 48, 53, 60], [43, 50, 55, 59]][i % 4], t, min(b8, t + 8), 0.05, 620, att=3, rel=3); bell([69, 72, 74, 67][i % 4], t + 1.2, 0.03, 0.3); bell([62, 65, 67, 71][i % 4] + 12, t + 4.6, 0.024, -0.3); t += 8; i += 1
drone(26, a8 + 2, b8, 0.055, 240)
for lid, q in (('g09', 0.4), ('h01', 0.1), ('h02', 0.5), ('h06', 0.6), ('h07', 0.05), ('h07', 0.6), ('h08', 0.0), ('h09', 0.05), ('h12', 0.1), ('h12', 0.7)): song(pp(lid, q), 170 + 40 * (i % 3), 110, 3.4, 0.045, 0.4 * (-1) ** i); i += 1
swell(b8 - 2.4, b8 - 0.1, [38, 45, 50], 0.07); sub_boom(b8 - 0.05, 0.3, f0=42, dec=2.2)
a9, b9 = span(9)
chapter(9, [[37, 44, 49, 52], [33, 40, 45, 49], [40, 47, 52, 56], [35, 42, 47, 51]], 37, 62, 'pulse', 620, 0.95, -8)
birthday(a9 + 3.2, 0.03, 1.4, -6, 6); clock(la('i07'), la('i10') - 0.4, 0.03, 76)
bed(10, [[43, 50, 55, 59], [45, 52, 57, 61], [40, 47, 52, 55], [38, 45, 50, 54]], 43, 80, 'plucks', 1050, 0.9)
luxbed(11, [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], 48, 66, shift=5)
# ch12 ending
a12 = CH[12]
pad([43, 50, 55, 59], a12 + 2, la('m02'), 0.05, 900, att=1.5); birthday(a12 + 3.4, 0.05, 0.9)
strings([40, 47, 52, 55], la('m02'), la('m03') - 0.4, 0.055, 480, att=1.5); drone(28, la('m02'), la('m03') - 0.4, 0.05, 220)
pad([48, 55, 60, 64], la('m03'), la('m04'), 0.055, 1000, att=0.8); duet(la('m03') + 0.3, la('m04') + 2, 72, 0.055, 1.6)
strings([45, 52, 57, 60], la('m05'), la('m08'), 0.045, 700); lux(la('m05') + 0.6, la('m08') - 1, 5, 0.05, 2.1)
strings([38, 45, 50, 57], la('m08'), la('m09') - 0.3, 0.05, 620); cinebass(la('m08'), la('m09'), 26, 0.04, 2.4)
i = 0; t = la('m09')
while t < END - 6: pad([[43, 50, 55, 59], [40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54]][i % 4], t, min(END - 5, t + 6), 0.05, 850, att=2, rel=2); t += 6; i += 1
birthday(la('m09') + 1.0, 0.035, 1.5, 12); birthday(la('m10') + 0.6, 0.05, 1.5); birthday(la('m12') + 2.6, 0.055, 1.1)
piano(55, END - 4.5, 0.07, dec=4); piano(43, END - 4.5, 0.06, dec=4); piano(67, END - 4.2, 0.06, dec=4)
for lid in ('k07', 'a06', 'b10', 'c07', 'd06', 'd09', 'e10', 'f10', 'g04', 'h12', 'i05', 'i09', 'j10', 'l07', 'm04', 'm08', 'm11', 'm12'): hole(la(lid), 1.2)
write(f'{OUT}/music.wav', reverb(mus, 0.3, 2.6))

# ================================================================== SFX (tonal only)
ev = [
  ('k01', .02, 'pops6'), ('k01', .6, 'chime'), ('k02', .42, 'soft'), ('k03', .02, 'pop'), ('k03', .26, 'pop'), ('k03', .4, 'pop'), ('k03', .51, 'pop'), ('k03', .66, 'lowhit'), ('k04', .34, 'thud'), ('k04', .45, 'thud'), ('k04', .56, 'pop'), ('k04', .78, 'chime'),
  ('k05', .16, 'pop'), ('k05', .3, 'pop'), ('k05', .38, 'pop'), ('k05', .5, 'pop'), ('k05', .62, 'pop'), ('k07', .5, 'lowhit'), ('k08', 0, 'pop'), ('k08', .22, 'heart'), ('k08', .42, 'pops3'), ('k08', .7, 'lowhit'), ('k09', .02, 'thud'), ('k10', .1, 'chime'),
  ('a02', .08, 'stamp'), ('a02', .42, 'stamp'), ('a02', .64, 'stamp'), ('a03', .14, 'thud'), ('a03', .25, 'thud'), ('a03', .42, 'pop'), ('a03', .6, 'chime'), ('a03', .8, 'pops3'), ('a04', 0, 'tick'), ('a04', .74, 'toll'), ('a05', .36, 'stamp'), ('a06', .55, 'pop'), ('a06', .72, 'lowhit'), ('a07', .72, 'pop'), ('a07', .8, 'pop'), ('a07', .9, 'chime'),
  ('a08', .5, 'toll'), ('a09', .1, 'pop'), ('a10', .12, 'pops3'), ('a10', .52, 'chime'), ('a10', .72, 'thud'), ('a11', .7, 'thud'), ('a12', .42, 'heart'),
  ('b01', .5, 'pops6'), ('b02', .02, 'engine'), ('b02', .5, 'tick'), ('b02', .74, 'thud'), ('b02', .82, 'thud'), ('b02', .91, 'thud'), ('b03', .36, 'pop'), ('b03', .66, 'thud'), ('b04', .1, 'pops6'), ('b06', .4, 'pops3'), ('b06', .1, 'engine'), ('b07', .18, 'thud'), ('b07', .34, 'thud'), ('b07', .5, 'thud'), ('b07', .66, 'stamp'),
  ('b08', .52, 'pop'), ('b08', .66, 'pops3'), ('b08', .8, 'soft'), ('b09', .22, 'pops6'), ('b10', .6, 'lowhit'), ('b11', .3, 'soft'),
  ('c01', .25, 'chime'), ('c01', .62, 'pops3'), ('c03', .1, 'tick'), ('c03', .42, 'pop'), ('c03', .6, 'chime'), ('c03', .86, 'thud'), ('c04', .16, 'pops3'), ('c04', .6, 'lowhit'), ('c05', .05, 'chime'), ('c05', .58, 'stamp'), ('c06', .56, 'pops3'), ('c06', .86, 'stamp'), ('c07', .02, 'pop'), ('c07', .26, 'pop'), ('c07', .42, 'lowhit'), ('c08', .3, 'pops3'), ('c08', .78, 'knock'), ('c09', .1, 'engine'), ('c10', .28, 'chime'), ('c11', .42, 'soft'), ('c12', .5, 'soft'),
  ('d01', .24, 'pop'), ('d01', .84, 'chime'), ('d02', .5, 'steps'), ('d03', .4, 'pops6'), ('d03', .9, 'thud'), ('d04', .32, 'stamp'), ('d04', .72, 'stamp'), ('d05', .55, 'steps'), ('d05', .86, 'chime'), ('d06', .32, 'lowhit'), ('d06', .45, 'pops6'), ('d07', .9, 'thud'), ('d08', .42, 'stamp'), ('d09', .72, 'thud'),
  ('e01', .4, 'pop'), ('e01', .5, 'pop'), ('e01', .59, 'pop'), ('e01', .68, 'pop'), ('e02', .02, 'stamp'), ('e03', .32, 'pops6'), ('e03', .7, 'engine'), ('e04', .15, 'down'), ('e04', .55, 'down'), ('e05', .27, 'pops3'), ('e05', .78, 'down'), ('e06', .52, 'thud'), ('e07', .42, 'heart'), ('e07', .7, 'pops3'), ('e08', .3, 'thud'), ('e09', .4, 'lowhit'), ('e09', .68, 'stamp'), ('e10', .34, 'thud'), ('e10', .5, 'thud'), ('e10', .62, 'thud'), ('e10', .74, 'thud'), ('e10', .88, 'lowhit'), ('e11', .4, 'lowhit'),
  ('f01', .02, 'engine'), ('f01', .42, 'down'), ('f01', .7, 'stamp'), ('f02', .42, 'soft'), ('f03', .32, 'down'), ('f03', .8, 'lowhit'), ('f04', .05, 'pop'), ('f04', .66, 'pop'), ('f05', .05, 'pops6'), ('f06', .1, 'chime'), ('f07', .44, 'pop'), ('f07', .7, 'steps'), ('f07', .88, 'chime'), ('f08', .02, 'thud'), ('f08', .24, 'thud'), ('f08', .46, 'thud'), ('f08', .7, 'stamp'), ('f09', .72, 'chime'), ('f10', .1, 'heart'), ('f10', .7, 'lowhit'),
  ('g01', .05, 'engine'), ('g02', .02, 'steps'), ('g02', .5, 'pop'), ('g02', .82, 'lowhit'), ('g03', .4, 'pop'), ('g03', .58, 'pop'), ('g03', .86, 'pop'), ('g04', .74, 'pops6'), ('g05', .5, 'thud'), ('g06', .62, 'lowhit'), ('g07', .54, 'pops3'), ('g07', .76, 'thud'), ('g08', .14, 'chime'), ('g08', .6, 'pops6'), ('g08', .93, 'pop'),
  ('h01', .76, 'lowhit'), ('h02', .1, 'pop'), ('h02', .36, 'pop'), ('h02', .76, 'chime'), ('h03', .3, 'soft'), ('h03', .86, 'tick'), ('h04', .55, 'chime'), ('h04', .72, 'stamp'), ('h05', .7, 'pop'), ('h06', .36, 'pop'), ('h06', .45, 'pop'), ('h06', .54, 'pop'), ('h07', .2, 'heart'), ('h07', .72, 'lowhit'), ('h08', .3, 'thud'), ('h08', .56, 'stamp'), ('h08', .8, 'tick'), ('h09', .62, 'thud'), ('h09', .84, 'chime'), ('h10', .02, 'engine'), ('h10', .34, 'engine'), ('h11', .16, 'pops6'), ('h11', .46, 'chime'), ('h11', .58, 'thud'), ('h12', .82, 'lowhit'),
  ('i01', .05, 'tick'), ('i01', .68, 'stamp'), ('i02', .1, 'pops3'), ('i02', .4, 'heart'), ('i03', .02, 'down'), ('i03', .2, 'down'), ('i03', .3, 'down'), ('i03', .43, 'down'), ('i03', .54, 'down'), ('i03', .72, 'down'), ('i04', .6, 'chime'), ('i04', .9, 'thud'), ('i05', .4, 'thud'), ('i05', .58, 'thud'), ('i05', .68, 'thud'), ('i06', .05, 'heart'), ('i06', .68, 'lowhit'), ('i07', .86, 'chime'), ('i08', .44, 'thud'), ('i08', .66, 'thud'), ('i08', .84, 'thud'), ('i09', .25, 'pops6'), ('i09', .68, 'lowhit'), ('i10', .72, 'chime'),
  ('j01', .42, 'chime'), ('j02', .24, 'pop'), ('j02', .78, 'pop'), ('j02', .9, 'pop'), ('j03', .62, 'stamp'), ('j04', .05, 'thud'), ('j04', .4, 'pops6'), ('j05', .66, 'down'), ('j06', .2, 'steps'), ('j06', .44, 'lowhit'), ('j06', .76, 'chime'), ('j07', .28, 'pops3'), ('j07', .72, 'stamp'), ('j07', .88, 'chime'), ('j08', .26, 'pop'), ('j08', .64, 'lowhit'), ('j09', .24, 'pop'), ('j09', .62, 'pop'), ('j10', .4, 'pops6'),
  ('l01', .2, 'chime'), ('l01', .5, 'thud'), ('l02', .02, 'pop'), ('l02', .24, 'pop'), ('l02', .5, 'pop'), ('l02', .76, 'pop'), ('l03', .3, 'pops6'), ('l04', .16, 'tick'), ('l05', .24, 'pop'), ('l05', .5, 'coins'), ('l05', .74, 'stamp'), ('l06', .05, 'pops3'), ('l06', .72, 'chime'), ('l07', .12, 'soft'), ('l07', .44, 'register'), ('l07', .88, 'lowhit'), ('l08', .56, 'thud'), ('l08', .78, 'heart'),
  ('m01', .78, 'thud'), ('m02', .02, 'soft'), ('m03', .02, 'chime'), ('m03', .46, 'pop'), ('m03', .55, 'pop'), ('m03', .62, 'pop'), ('m03', .7, 'pop'), ('m03', .8, 'pop'), ('m04', 0, 'lowhit'), ('m05', .36, 'pop'), ('m05', .68, 'heart'), ('m06', .24, 'thud'), ('m06', .72, 'thud'), ('m07', .6, 'chime'), ('m08', .38, 'knock'), ('m08', .5, 'knock'), ('m08', .8, 'knock'), ('m09', .62, 'soft'), ('m10', .84, 'chime'), ('m12', .05, 'lowhit'),
]
for lid, q, kind in ev:
    t0 = pp(lid, q)
    if kind == 'lowhit': sub_boom(t0, 0.28, f0=42, dec=2.2, buf=sfx)
    elif kind == 'pop': pop(t0, 0.08, 480)
    elif kind == 'pops3':
        for i in range(3): pop(t0 + i * 0.3, 0.07, 460 + 60 * i)
    elif kind == 'pops6':
        for i in range(6): pop(t0 + i * 0.3, 0.05, 420 + 40 * i, pan=-0.5 + i * 0.2)
    elif kind == 'steps':
        for i in range(8): pop(t0 + i * 0.45, 0.045, 380 + 20 * i, pan=-0.4 + i * 0.1)
    elif kind == 'down':
        for i in range(3): beep(t0 + i * 0.13, 392 - 60 * i, 0.05, 0.2)
    elif kind == 'soft': swoop(t0, 0.05, True, 0.8)
    elif kind == 'tick': clock(t0, t0 + 3.0, 0.03, 120)
    elif kind == 'knock': knock(t0, 0.1, 700); thud(t0, 0.12)
    elif kind == 'thud': thud(t0, 0.2)
    elif kind == 'stamp': stamp(t0, 0.28)
    elif kind == 'chime': chime(t0, [67, 71, 74], 0.08, 0.12)
    elif kind == 'coins': coins(t0, 8, 0.03)
    elif kind == 'register': register(t0, 0.08)
    elif kind == 'heart': [heart(t0 + i, 0.12 - 0.02 * i, buf=sfx) for i in range(3)]
    elif kind == 'engine': engine(t0, 3.0, 0.035)
    elif kind == 'toll': toll(t0, 0.07)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.6))
print('music + sfx ->', OUT, f'{DUR:.1f}s')
