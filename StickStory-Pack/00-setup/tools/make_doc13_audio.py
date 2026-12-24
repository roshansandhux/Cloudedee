#!/usr/bin/env python3
"""Original score + sound design for doc13 "Why Are We the Only Human Species Left?" (18:51): bone flute + hide drum "fire" motif that loses a voice each time a fire goes out, dark strings, cave drips. numpy only, tonal only.
# no chirpy sounds: mix_short.sh high-cuts the beds. usage: make_doc13_audio.py <timing.json> <out_dir>"""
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

# fire motif: six notes = six fires; `v` voices are still burning (1..6)
FM = [57, 60, 64, 62, 67, 69]
def fires(a, v=6, gain=0.05, step=0.8, shift=0, fl=True):
    for i in range(6):
        if i >= v: continue
        t = a + i * step; piano(FM[i] + shift, t, gain, pan=-0.3 + 0.12 * i, dec=3.4)
        if fl and i % 2 == 0: flute(FM[i] + shift + 12, t, step * 1.6, gain * 0.55, 0.25)
def out(t, gain=0.4):  # a fire goes out: falling glide + low hit
    n = int(1.6 * SR); x = np.arange(n) / SR; f = 420 * np.exp(-x * 1.3) + 60
    place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.02, 0.5), t, 0.07); sub_boom(t + 0.5, gain, f0=42, dec=2.6)
def drip(t, gain=0.05): pop(t, gain, 520, pan=rng.uniform(-0.5, 0.5)); pop(t + 0.32, gain * 0.35, 520, pan=0.4)
def walkd(a, b, bpm=96, gain=0.07):
    t = a; k = 0
    while t < b: hand(t, gain * (1 if k % 4 == 0 else 0.55), 105 if k % 4 == 0 else 150, pan=0.2 if k % 2 else -0.2); t += 60 / bpm; k += 1

def low(a, b, notes, gain=0.055, bright=560): strings(notes, a, b, gain, bright, att=1.6, rel=2.0)
t1 = CH[1]
# ===== cold open
pad(AM[0], 0.1, la('k02'), 0.06, 700, att=0.5); sub_boom(pp('k01', 0.42), 0.4, f0=44, dec=2.4); walkd(la('k02'), pp('k02', 0.68), 104, 0.09); pad(AM[2], la('k02'), pp('k02', 0.68), 0.05, 900)
sub_boom(pp('k02', 0.7), 0.35, f0=46); low(la('k03'), la('k04'), AM[1]); fires(la('k04') + 0.6, 6, 0.06, 0.9); low(la('k04'), la('k05'), AM[0]); low(la('k05'), la('k06') - 1.0, AM[3])
for i in range(5): out(pp('k05', 0.62) + 0.5 + i * 0.5, 0.2 + 0.05 * i)
flute(69, la('k06') + 0.4, 2.2, 0.06); crackle(la('k06'), 3, 4, 0.025); tense(la('k07'), la('k08') - 0.2, 33, 0.8, 92); low(la('k08'), t1, AM[1], 0.06, 640); fires(la('k08') + 1.0, 6, 0.045, 1.0, fl=False)
swell(t1 - 2.2, t1 - 0.1, [33, 40, 45], 0.08); sub_boom(t1 - 0.05, 0.32, f0=42, dec=2.2)
# ===== chapters
ice(1, AM, 45, 66, 0.95, True, a=CH[1] + 3, b=la('a03') - 0.3); dark(1, AM, 45, 0.9, '', 560, a=la('a03'), b=la('a04')); swell(la('a04') - 1.4, la('a04'), [45, 52, 57], 0.05)
ice(1, C, 48, 84, 0.95, True, seed=11, a=la('a04'), b=la('a08') - 0.2); low(la('a08'), CH[2], AM[0]); fires(la('a08') + 0.4, 6, 0.05, 0.7); out(pp('a08', 0.6)); sub_boom(CH[2] - 0.05, 0.28, f0=44)
ice(2, C, 48, 92, 1.0, True, a=CH[2] + 3, b=la('b04') - 0.3)
luxbed(2, C, 48, 72, 0.8, -7, a=la('b04'), b=la('b06') - 0.3, bright=750); pad(C[2], la('b06'), la('b08') - 0.4, 0.055, 700); duet(la('b06') + 0.5, la('b08') - 0.5, 60, 0.045, 1.6)
dark(2, AM, 45, 1.0, 'pulse', 560, a=la('b08'), b=la('b12') - 0.5); fires(la('b12') + 0.3, 5, 0.045, 0.6); out(la('b12') + 1.0, 0.42)
dark(3, AM, 45, 0.9, '', 520, a=CH[3] + 3, b=la('c03') - 0.2); [drip(t) for t in np.arange(pp('c02', 0.3), la('c06') - 1, 2.7)]; ice(3, CM, 48, 58, 0.9, False, a=la('c03'), b=la('c06') - 0.3, flute_gain=0.055)
crackle(pp('c03', 0.84), la('c06') - pp('c03', 0.84), 4, 0.02); luxbed(3, C, 48, 70, 0.75, -7, a=la('c06'), b=la('c08') - 0.3); pad(C[1], la('c08'), la('c10') - 0.4, 0.055, 700); duet(la('c08') + 0.4, la('c10') - 0.6, 60, 0.05, 1.7, part=0.2)
ice(3, C, 48, 100, 0.9, True, a=la('c10'), b=pp('c11', 0.55)); strings([33, 40, 45, 47], pp('c11', 0.56), CH[4], 0.065, 620); sub_boom(pp('c11', 0.56), 0.4, f0=43)
dark(4, CM, 48, 1.0, '', 520, a=CH[4] + 3, b=la('d05') - 0.3); sub_boom(pp('d03', 0.6), 0.35); sub_boom(pp('d04', 0.76), 0.42, f0=44)
strings(AM[0], la('d05'), pp('d05', 0.74), 0.055, 560); motif(la('d05'), la('d07') - 0.6, 0, 0.05, 1.7); strings(AM[1], pp('d05', 0.74), la('d07') - 0.3, 0.055, 520); clock(la('d06'), pp('d06', 0.62), 0.035, 150)
luxbed(4, CM, 48, 66, 0.9, -4, a=la('d07'), b=la('d09') - 0.3); ice(4, AM, 45, 64, 0.95, True, a=la('d09'), b=pp('d10', 0.62)); fires(pp('d10', 0.62), 4, 0.045, 0.5); out(pp('d10', 0.8), 0.42)
ice(5, C, 48, 104, 1.0, True, a=CH[5] + 3, b=la('e07') - 0.3, flute_gain=0.06); dark(5, AM, 45, 1.0, 'pulse', 540, a=la('e07'), b=la('e10') - 0.3); wind(la('e08'), la('e10'), 0.02); tense(la('e10'), la('e11') - 1.0, 33, 0.8, 80); sub_boom(la('e11'), 0.55, f0=40, dec=3.2); out(la('e11') + 0.4, 0.2)
ice(6, C, 48, 96, 0.9, True, a=CH[6] + 3, b=pp('f01', 0.48)); sub_boom(pp('f01', 0.52), 0.4); dark(6, AM, 45, 0.95, '', 560, a=pp('f01', 0.54), b=la('f05') - 0.3); wind(la('f05'), la('f07'), 0.022); low(la('f05'), la('f07') - 0.4, CM[0]); flute(63, la('f05') + 1, 3, 0.05); flute(60, la('f06') + 0.6, 4, 0.05)
ice(6, AM, 45, 70, 0.9, True, a=la('f07'), b=la('f08') - 0.2, seed=61); low(la('f08'), CH[7], AM[0]); fires(la('f08') + 0.4, 3, 0.05, 0.8)
pad(C[0], CH[7] + 3, la('g03') - 0.4, 0.055, 750); melody(48, CH[7] + 4, la('g02'), 0.055, 1.3, seed=71); heart(pp('g02', 0.6), 0.16); heart(pp('g02', 0.8), 0.16); heart(pp('g02', 0.98), 0.16)
low(la('g03'), la('g04') - 0.3, AM[3]); hand(pp('g03', 0.27), 0.2); hand(pp('g03', 0.36), 0.2); hand(pp('g03', 0.45), 0.2); pad(C[2], la('g04') + 0.1, la('g06') - 0.3, 0.06, 850); duet(la('g04') + 0.5, la('g06') - 0.5, 60, 0.055, 1.7)
pad(C[1], la('g06'), la('g08') - 0.3, 0.055, 750); melody(45, la('g06') + 0.6, la('g08'), 0.045, 1.4, seed=73); low(la('g08'), CH[8], AM[1]); fires(la('g08') + 0.5, 3, 0.045, 1.0, fl=False)
low(CH[8] + 3, pp('h01', 0.42), AM[0]); out(la('h01') + 1.6, 0.4)
for a, b, m in ((pp('h01', 0.44), la('h04') - 0.3, 45), (la('h04'), la('h05') - 0.3, 43), (la('h05'), la('h07') - 0.3, 41), (la('h07'), la('h10') - 0.5, 45)):
    drone(m - 12, a, b, 0.05, 240); strings([m, m + 7, m + 12, m + 15], a, b, 0.05, 540); t = a; k = 0
    while t < b - 0.4: pluck(m + [0, 7, 12, 10][k % 4], t, 0.05, 900, 0.22, pan=0.3 * (-1) ** k); t += 0.62; k += 1
for i, l in enumerate(('h02', 'h04', 'h05', 'h07')): sub_boom(la(l), 0.34, f0=45)
low(la('h10'), CH[9], [33, 40, 45, 48], 0.06, 500); fires(la('h10') + 0.6, 2, 0.05, 1.0)
dark(9, AM, 45, 0.9, '', 520, a=CH[9] + 3, b=la('i02') - 0.2); [drip(t, 0.07) for t in np.arange(pp('i01', 0.64), la('i02'), 1.333)]; clock(la('i02'), la('i04') - 0.4, 0.028, 60); dark(9, CM, 48, 1.0, 'pulse', 540, a=la('i02'), b=la('i05') - 0.3); sub_boom(pp('i04', 0.42), 0.4, f0=41)
strings(CM[1], la('i05'), la('i07') - 0.4, 0.055, 520); [thud(pp('i06', q), 0.18) for q in (0.42, 0.58, 0.72)]; pad(C[2], la('i07'), CH[10], 0.055, 750); duet(la('i07') + 0.6, CH[10], 57, 0.05, 1.8, part=0.1); swell(CH[10] - 2, CH[10] - .1, [41, 48, 53], 0.05)
wind(CH[10] + 3, la('j02'), 0.022); low(CH[10] + 3, la('j03') - 0.3, AM[0]); ice(10, C, 48, 88, 1.0, True, a=la('j03'), b=la('j07') - 0.3, flute_gain=0.06); low(la('j07'), pp('j07', 0.56), AM[1]); sub_boom(pp('j07', 0.6), 0.42, f0=44); low(pp('j07', 0.62), la('j08') - 0.2, AM[0]); luxbed(10, C, 48, 72, 0.9, -7, a=la('j08'), b=la('j09') - 0.3)
ice(10, C, 48, 102, 1.0, True, a=la('j09'), b=la('j11') - 0.3, seed=101); luxbed(10, AM, 45, 64, 0.8, -7, a=la('j11'), b=CH[11] - 0.5)
pad(C[1], CH[11] + 3, la('l03') - 0.3, 0.055, 750); sunm(la('l02') + 0.3, 0.045, 1.1, -3); ice(11, C, 48, 90, 0.9, True, a=la('l03'), b=la('l04') - 0.3); luxbed(11, CM, 48, 68, 0.8, -4, a=la('l04'), b=la('l05') - 0.3)
pad(C[2], la('l05'), la('l07') - 0.3, 0.06, 850); melody(48, la('l05') + 0.5, la('l07') - 0.5, 0.055, 1.2, seed=113); pad(C[0], la('l07'), CH[12], 0.06, 800); fires(la('l07') + 0.5, 5, 0.055, 0.8, 3); crackle(la('l07'), 5, 4, 0.02)
low(CH[12] + 3, la('m03') - 0.3, AM[0]); motif(CH[12] + 3.4, la('m03') - 0.5, 0, 0.05, 1.8); strings(AM[1], la('m03'), pp('m03', 0.62), 0.055, 560); [out(pp('m03', q), 0.2) for q in (0.06, 0.24)]; pad(C[2], pp('m03', 0.6), la('m04') - 0.4, 0.06, 800)
low(la('m04'), la('m05') - 0.4, AM[0], 0.05, 480); flute(69, la('m04') + 1.2, 2.4, 0.05); flute(64, la('m04') + 4.4, 2.4, 0.05); flute(57, la('m04') + 8.2, 3.2, 0.055)
pad(C[3], la('m05'), la('m06') - 0.3, 0.055, 750); ice(12, C, 48, 76, 0.9, True, a=la('m06'), b=la('m07') - 0.5); crackle(la('m06'), 7, 4, 0.02)
pad(C[0], la('m07'), la('m08') - 0.5, 0.06, 850); duet(la('m07') + 0.3, la('m08') - 0.6, 60, 0.055, 1.6); hole(pp('m08', 0.5), 0.7, 0.2, 1.0); sub_boom(pp('m08', 0.6), 0.45, f0=44, dec=3.0); pad(C[2], pp('m08', 0.6), la('m09'), 0.06, 850); fires(la('m09'), 6, 0.06, 0.75, 3); pad(C[0], la('m09'), END, 0.06, 850, rel=2.0); sunm(la('m09') + 5.0, 0.045, 0.9, 0, 6)
for l in ('k06', 'e11'): hole(la(l), 1.0, 0.2, 1.0)
# ===== sound design
for l, q in (('k03', 0.1), ('k04', 0.36), ('a01', 0.6), ('a05', 0.3), ('a07', 0.62), ('b02', 0.4), ('b03', 0.3), ('b08', 0.32), ('b11', 0.0), ('c06', 0.35), ('c10', 0.42), ('d02', 0.45), ('d07', 0.7), ('e06', 0.28), ('f02', 0.0), ('g05', 0.58), ('h06', 0.2), ('i05', 0.0), ('j04', 0.36), ('j09', 0.5), ('l03', 0.24), ('l06', 0.0), ('m05', 0.0)): swoop(pp(l, q), 0.05)
for i in range(6): pop(pp('k04', 0.36) + 0.73 + i * 0.43, 0.1, 330)
for l, qs in (('a06', (0.0, 0.29, 0.47, 0.66)), ('b04', (0.66,)), ('b05', (0.6,)), ('c03', (0.03, 0.5)), ('c04', (0.03,)), ('c05', (0.52, 0.69, 0.86)), ('c08', (0.44, 0.62, 0.82)), ('c11', (0.02, 0.14, 0.26)), ('d08', (0.05, 0.34, 0.62)), ('e02', (0.0, 0.36, 0.6)), ('l02', (0.22, 0.52)), ('l03', (0.48,)), ('l06', (0.56,)), ('m02', (0.08, 0.36, 0.74)), ('m06', (0.36, 0.58, 0.78))):
    for q in qs: pop(pp(l, q) + 0.1, 0.11, 360)
for l, q in (('a07', 0.28), ('c10', 0.32), ('d03', 0.24), ('d03', 0.42), ('h06', 0.03)): stamp(pp(l, q) + 0.2, 0.28)
for t in np.arange(pp('c07', 0.02), pp('c07', 0.7), 34 / 30): knock(t, 0.09, 1500)
for t in np.arange(la('e05'), pp('e05', 0.42), 20 / 30): knock(t, 0.06, 1400)
growl(pp('e05', 0.5), 0.12); howl(la('c09') + 0.4, 0.02); thud(pp('h02', 0.74) + 0.3, 0.3); thud(pp('j07', 0.58) + 0.3, 0.3); thud(pp('j12', 0.05), 0.2); thud(pp('j12', 0.12), 0.14); sub_boom(la('i01') + 0.1, 0.4); confirm(pp('d07', 0.42), 0.05)
for t in (la('k06'), la('a03'), pp('b06', 0.0), pp('c07', 0.75), pp('m03', 0.7)): crackle(t, 3, 4, 0.02)
write(f'{OUT}/music.wav', reverb(mus, 0.28, 2.6)); write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.4), 0.6)
print('ok', round(DUR, 1))
