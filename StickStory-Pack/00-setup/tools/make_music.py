#!/usr/bin/env python3
"""make_music.py <out_dir> [seconds=48]
Self-made, copyright-free background music (pure maths, no samples). Writes seamless-ish loops:
  dark_news, tech_pulse, lofi_chill, epic_tension, curious_explainer  (48 kHz stereo WAV)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 48.0
os.makedirs(out, exist_ok=True)
rng = np.random.default_rng(7)
def t(n): return np.arange(n) / SR
def note(f, d, kind='saw', a=0.01, r=0.2, vib=0.0):
    n = int(d * SR); x = t(n); ph = 2 * np.pi * f * x + vib * np.sin(2 * np.pi * 5 * x)
    if kind == 'sine': w = np.sin(ph)
    elif kind == 'tri': w = 2 / np.pi * np.arcsin(np.sin(ph))
    elif kind == 'square': w = np.sign(np.sin(ph)) * 0.6
    else: w = sum(np.sin(k * ph) / k for k in range(1, 9)) * 0.55
    env = np.minimum(1, x / max(a, 1e-4)) * np.clip((d - x) / max(r, 1e-4), 0, 1)
    return w * env
def lp(x, a=0.08):  # one-pole low-pass
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lp_fast(x, k=12):
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x));
    if i < len(buf): buf[i:j] += x[:j - i]
def kick(): x = t(int(0.35 * SR)); return np.sin(2 * np.pi * (50 + 90 * np.exp(-x * 30)) * x) * np.exp(-x * 9)
def snare(): x = t(int(0.25 * SR)); return (rng.standard_normal(len(x)) * 0.6 + np.sin(2 * np.pi * 190 * x) * 0.4) * np.exp(-x * 18)
def hat(): x = t(int(0.06 * SR)); return np.diff(np.concatenate([[0], rng.standard_normal(len(x))])) * np.exp(-x * 70) * 0.35
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def reverb(x, d=0.11, fb=0.45, n=4):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.13 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
def finish(L, R, name, gain=0.8):
    st = np.stack([L, R], 1); fade = int(1.5 * SR)
    st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
    st = st / (np.abs(st).max() + 1e-9) * gain
    sf.write(os.path.join(out, name + '.wav'), st.astype(np.float32), SR); print(name)
N = int(DUR * SR)

# 1 dark_news – 90 bpm, D minor drone + pulsing bass + sparse piano-ish bells (tension for crashes)
b = 60 / 90; L = np.zeros(N); R = np.zeros(N)
drone = (note(mtof(38), DUR, 'saw', 2, 2) + note(mtof(45), DUR, 'saw', 2, 2) * 0.6); drone = lp_fast(drone, 60) * 0.25
L += drone; R += drone
prog = [38, 38, 34, 36]  # D D Bb C
for i in range(int(DUR / b)):
    root = prog[(i // 8) % 4]
    p = lp_fast(note(mtof(root), b * 0.45, 'saw', 0.005, 0.15), 30) * 0.35; put(L, p, i * b); put(R, p, i * b)
    if i % 4 == 0: k = kick() * 0.5; put(L, k, i * b); put(R, k, i * b)
for i in range(int(DUR / (b * 2))):
    if rng.random() < 0.55:
        m = [62, 65, 69, 70, 74][rng.integers(5)]; bl = note(mtof(m), 1.6, 'sine', 0.005, 1.5) * 0.18
        put(L, bl * 0.8, i * b * 2); put(R, bl, i * b * 2 + 0.02)
finish(reverb(L), reverb(R), 'dark_news')

# 2 tech_pulse – 120 bpm, A minor arpeggio + four-on-the-floor (energetic tech news)
b = 0.5; L = np.zeros(N); R = np.zeros(N)
chords = [[57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67], [52, 55, 59, 64]]
for i in range(int(DUR / (b / 4))):
    c = chords[(i // 32) % 4]; m = c[i % 4] + (12 if (i // 4) % 2 else 0)
    a = lp_fast(note(mtof(m), b / 4 * 0.9, 'square', 0.002, 0.05), 8) * 0.16
    put(L if i % 2 else R, a, i * b / 4); put(R if i % 2 else L, a * 0.5, i * b / 4)
for i in range(int(DUR / b)):
    k = kick() * 0.7; put(L, k, i * b); put(R, k, i * b)
    if i % 2 == 1: s = snare() * 0.35; put(L, s, i * b); put(R, s, i * b)
    for h in (0.25, 0.75): hh = hat() * 0.6; put(L, hh, i * b + h * b); put(R, hh * 0.7, i * b + h * b)
    bass = lp_fast(note(mtof(chords[(i // 8) % 4][0] - 24), b * 0.8, 'saw', 0.005, 0.1), 25) * 0.4; put(L, bass, i * b); put(R, bass, i * b)
finish(reverb(L, 0.09, 0.3), reverb(R, 0.09, 0.3), 'tech_pulse')

# 3 lofi_chill – 80 bpm, jazzy 7th chords, soft dusty beat (calm explainer parts)
b = 0.75; L = np.zeros(N); R = np.zeros(N)
chords = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]]  # Dm7 G7 Cmaj7 Am7
for i in range(int(DUR / (b * 4))):
    c = chords[i % 4]
    for m in c:
        p = lp_fast(note(mtof(m), b * 4, 'tri', 0.08, 0.8, vib=0.15), 20) * 0.1; put(L, p, i * b * 4 + rng.random() * 0.03); put(R, p, i * b * 4 + rng.random() * 0.03)
    bass = note(mtof(c[0] - 24), b * 1.8, 'sine', 0.01, 0.3) * 0.35; put(L, bass, i * b * 4); put(R, bass, i * b * 4); put(L, bass, i * b * 4 + b * 2.5); put(R, bass, i * b * 4 + b * 2.5)
for i in range(int(DUR / b)):
    if i % 4 in (0, 2.5): pass
    if i % 2 == 0: k = lp_fast(kick(), 6) * 0.45; put(L, k, i * b); put(R, k, i * b)
    else: s = lp_fast(snare(), 10) * 0.22; put(L, s, i * b); put(R, s, i * b)
    hh = hat() * 0.35; put(L, hh, i * b + b / 2 + 0.02); put(R, hh, i * b + b / 2)
crackle = (rng.random(N) > 0.9993) * rng.standard_normal(N) * 0.15; L += crackle; R += crackle
finish(reverb(L, 0.13, 0.35), reverb(R, 0.13, 0.35), 'lofi_chill', 0.7)

# 4 epic_tension – 70 bpm, cinematic pads + low taiko hits + rising ostinato (big reveals, CEO drama)
b = 60 / 70; L = np.zeros(N); R = np.zeros(N)
pads = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]]
for i in range(int(DUR / (b * 4))):
    for m in pads[i % 4]:
        p = lp_fast(note(mtof(m), b * 4.2, 'saw', 1.2, 1.0, vib=0.3), 45) * 0.11; put(L, p, i * b * 4); put(R, p * 0.9, i * b * 4 + 0.015)
for i in range(int(DUR / (b / 2))):
    m = [69, 72, 76, 72][i % 4] + (2 if (i // 16) % 2 else 0)
    o = lp_fast(note(mtof(m), b / 2 * 0.7, 'saw', 0.005, 0.08), 12) * 0.08; put(L, o, i * b / 2); put(R, o * 0.6, i * b / 2)
for i in range(int(DUR / b)):
    if i % 4 in (0, 3):
        tk = lp_fast(kick(), 20) * 0.9; put(L, tk, i * b); put(R, tk, i * b)
finish(reverb(L, 0.15, 0.5, 5), reverb(R, 0.15, 0.5, 5), 'epic_tension')

# 5 curious_explainer – 100 bpm, marimba-like plucks + light shaker (friendly, Finn-style)
b = 0.6; L = np.zeros(N); R = np.zeros(N)
scale = [60, 62, 64, 67, 69, 72, 74, 76]
pattern = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 6, 5, 4, 3, 2]
for i in range(int(DUR / (b / 2))):
    m = scale[pattern[i % 16]] + (0 if (i // 32) % 2 == 0 else -5)
    x = t(int(0.4 * SR)); pl = (np.sin(2 * np.pi * mtof(m) * x) + 0.3 * np.sin(2 * np.pi * mtof(m) * 4 * x) * np.exp(-x * 30)) * np.exp(-x * 9) * 0.22
    put(L if i % 2 else R, pl, i * b / 2); put(R if i % 2 else L, pl * 0.5, i * b / 2)
for i in range(int(DUR / b)):
    bass = note(mtof([48, 45, 41, 43][(i // 4) % 4]), b * 0.9, 'sine', 0.01, 0.2) * 0.35; put(L, bass, i * b); put(R, bass, i * b)
    sh = hat() * 0.45; put(L, sh, i * b + b / 2); put(R, sh, i * b + b / 2 + 0.01)
    if i % 4 == 0: k = lp_fast(kick(), 8) * 0.35; put(L, k, i * b); put(R, k, i * b)
finish(reverb(L, 0.1, 0.3), reverb(R, 0.1, 0.3), 'curious_explainer')
