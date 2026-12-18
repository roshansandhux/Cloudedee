#!/usr/bin/env python3
"""doc03 Shorts: original, tonal-only scores + SFX (flute, hide drum, fire pops; no noise sounds).
usage: make_doc03_shorts_audio.py <n: 1|2> <words.json> <out_dir> <dur>  -> music.wav, sfx.wav
1 = "Ice Age Breakfast", 2 = "Waking up 30,000 years ago"."""
import sys, json, wave, numpy as np
SR = 48000; SHORT = int(sys.argv[1]); WJ = json.load(open(sys.argv[2])); OUT = sys.argv[3]; DUR = float(sys.argv[4]); N = int(DUR * SR)
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def W(word, k=0):
    """start time of the k-th occurrence of word"""
    hits = [w['start'] for w in WJ if w['word'].strip('.,?!').lower() == word.lower()]; return hits[k]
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

def drums(a, b, bpm, gain=0.1, root_f=110):
    beat = 60 / bpm; t = a; k = 0
    while t < b - 0.6:
        pat = [1, 0, 0.5, 0, 0.8, 0.4, 0.5, 0][k % 8]
        if pat: hand(t, gain * pat, root_f * (1.0 if k % 4 == 0 else 1.35), pan=0.2 * np.sin(k))
        t += beat / 2; k += 1

def groove(a, b, bpm, prog, root, gain=1.0, flute_seed=3):
    beat = 60 / bpm; bar = beat * 4; t = a; i = 0
    drone(root - 12, a, b, 0.045 * gain, 320)
    while t < b - 0.3:
        ch = prog[i % len(prog)]; pad(ch, t, min(b, t + bar), 0.055 * gain, 1000, att=0.8, rel=1.0)
        for s in range(8):
            ts = t + s * beat / 2
            if ts < b - 0.2 and s % 2 == 0: pluck(ch[(s // 2) % 3] + 12, ts, 0.03 * gain, 1800, 0.18, pan=0.35 * np.sin(s + i))
        t += bar; i += 1
    drums(a, b, bpm, 0.09 * gain, 110)
    melody(root, a, b, 0.04 * gain, step=60 / bpm * 2, seed=flute_seed)

if SHORT == 1:
    # hook: light, a little cheeky
    pad([60, 64, 67], 0.0, W('Thirty'), 0.06, 1400, att=0.3); pop(W('cereal'), 0.12, 700); chime(W('milk'), [79, 84], 0.09)
    sub_boom(W('Thirty'), 0.35, 44, 1.8); swell(W('Thirty') - 1.2, W('Thirty'), [48, 55, 60], 0.06)
    for k, wd in enumerate(['meat', 'roasted', 'marrow']): hand(W(wd), 0.16, 120 + 20 * k)
    # cold morning: sparse flute over a drone
    a = W("Let's"); b = W('first') - 0.3
    drone(45, a, b, 0.06, 300); pad([57, 60, 64], a, b, 0.05, 700, att=2.0)
    for k, m in enumerate([76, 74, 72, 69, 67, 69]): flute(m, a + 0.4 + k * 1.6, 1.2, 0.05, pan=0.2)
    crackle(W('fire'), 5.0, 4.0, 0.03)
    # food montage: warm groove
    groove(W('first') - 0.3, W('surprise'), 96, [[57, 60, 64], [55, 60, 64], [53, 57, 60], [55, 59, 62]], 45)
    knock(W('stone'), 0.12, 1500); crackle(W('warmed'), 2.2, 5.0, 0.03)
    knock(W('cracks'), 0.2, 1300); thud(W('cracks') + 0.05, 0.4); sub_boom(W('cracks') + 0.05, 0.18, 60, 0.8)
    sparkle(W('marrow', 1), 0.05); chime(W('gold'), [76, 81, 84, 88], 0.1)
    # surprise: hold → boom → grinding knocks
    swell(W('surprise') - 0.5, W('Thirty', 1), [45, 52, 57, 64], 0.08); sub_boom(W('Thirty', 1), 0.4, 42, 2.0)
    for k in range(6): knock(W('grinding') + k * 0.32, 0.09, 900 + 120 * (k % 2), pan=0.3 * (-1) ** k)
    groove(W('Thirty', 1) + 0.1, W('That'), 96, [[57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64]], 45, 0.9, 5)
    for k in range(3): tick(W('No', k) + 0.15, 0.08, 1800 - k * 200)
    # outro / CTA
    a = W('That'); pad([57, 64, 69, 72], a, DUR - 1.0, 0.1, 1200, att=1.0)
    for k, m in enumerate([69, 72, 76, 81, 79, 76, 74, 76]): flute(m, a + 0.2 + k * 0.85, 0.7, 0.055, pan=0.15)
    chime(W('full'), [81, 84, 88], 0.08); pop(W('Tap'), 0.1, 720)
else:
    # hook: dark-to-dawn, three "No" ticks, open question
    a = 0.0; b = W('You', 1)
    drone(45, a, b, 0.06, 300); pad([57, 60, 64], a, b, 0.05, 600, att=1.5)
    flute(76, 0.2, 1.8, 0.05); flute(72, 2.0, 1.4, 0.05)
    for k in range(3): tick(W('No', k) + 0.1, 0.09, 1900 - 150 * k); hand(W('No', k) + 0.1, 0.12, 100 + 15 * k)
    swell(W('What') - 0.3, W('You', 1), [45, 52, 57, 64], 0.07); sub_boom(W('You', 1), 0.3, 44, 1.6)
    # dawn
    a = W('You', 1); b = W('Then')
    pad([57, 64, 69], a, b, 0.07, 1300, att=1.5); bird(W('light') + 0.2, 0.04, 0.4); bird(W('fur') + 0.6, 0.035, -0.3)
    for k, m in enumerate([69, 72, 76, 74, 72, 76, 79]): flute(m, a + 0.3 + k * 1.45, 1.1, 0.05, pan=0.2)
    crackle(W('fire'), 3.0, 4.0, 0.03)
    # work: driving drums
    a = W('Then'); b = W('But')
    groove(a, b, 112, [[57, 60, 64], [55, 59, 62], [53, 57, 60], [55, 59, 62]], 45, 1.0, 7)
    drums(W('Some'), b, 112, 0.08, 150)
    # twist
    swell(W('But') - 0.2, W('Studies'), [45, 52, 57, 64], 0.08); sub_boom(W('Studies'), 0.35, 44, 1.8)
    a = W('Studies'); b = W('So')
    drone(45, a, b, 0.05, 320); pad([57, 60, 64], a, b, 0.05, 900, att=1.0)
    for k, m in enumerate([72, 74, 76, 79]): piano(m, a + 0.4 + k * 1.2, 0.06, dec=2.0)
    beep(W('nine') , 1320, 0.07); beep(W('five'), 1760, 0.07)
    # rest of the day: bright montage, one sound per activity
    groove(W('So'), W('when'), 104, [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], 48, 1.0, 9)
    knock(W('Making'), 0.14, 1700); knock(W('Making') + 0.25, 0.1, 1500)
    pop(W('Sewing'), 0.1, 900); pop(W('Sewing') + 0.3, 0.08, 1000)
    chime(W('Teaching'), [72, 76], 0.06); knock(W('Fixing'), 0.12, 1100)
    for k, m in enumerate([81, 79, 76, 79, 84]): flute(m, W('Playing') + k * 0.35, 0.3, 0.07, pan=0.3)
    # sunset → fire stories
    a = W('when'); b = W('while')
    pad([53, 57, 60, 64], a, b, 0.08, 1000, att=1.0); sub_boom(W('Everyone'), 0.22, 50, 1.4)
    crackle(W('Everyone'), b - W('Everyone') + 1.5, 6.0, 0.035)
    for k, m in enumerate([69, 72, 74, 72, 69, 67]): flute(m, W('Everyone') + 0.2 + k * 1.1, 0.9, 0.05)
    drums(W('Everyone'), b, 80, 0.06, 95)
    # night watch
    a = W('while'); drone(43, a, W('full') - 0.5, 0.06, 280); howl(W('dark') - 1.4, 0.03, -0.5)
    # CTA
    a = W('full'); pad([57, 64, 69, 72], a - 0.6, DUR - 1.0, 0.1, 1200, att=0.8)
    for k, m in enumerate([69, 72, 76, 81, 79]): flute(m, a - 0.4 + k * 0.8, 0.7, 0.055)
    chime(W('full'), [81, 84, 88], 0.08); pop(W('Tap'), 0.1, 720)

fade = np.ones(N); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); mus *= fade
mus = reverb(mus, 0.22, 1.6)
write(f'{OUT}/music.wav', mus); write(f'{OUT}/sfx.wav', sfx, 0.7)
print('short', SHORT, 'music + sfx ->', OUT, DUR, 's')
