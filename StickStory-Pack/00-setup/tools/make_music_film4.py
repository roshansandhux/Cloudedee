#!/usr/bin/env python3
"""make_music_film4.py <out_dir> [seconds=72]
Self-made "clockwork" music-box waltz (fin26 MINIMUM.) (pure maths, no samples): D-minor 3/4 at 84 bpm (Dm Bb F A),
celesta bells + plucked bass + soft pad + a ticking clock; sweet but slightly uneasy, warmer melody on the second pass. Writes film_clockwork.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(26)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def bell(f, d=1.8, v=1.0):
    x = t(int(d * SR)); w = sum(a * np.sin(2 * np.pi * f * k * x) * np.exp(-x * (3 + k * 1.4)) for k, a in [(1, 1), (2.0, 0.35), (3.01, 0.18), (4.2, 0.08)])
    return w * np.minimum(1, x / 0.002) * v * 0.45
def pluck(f, d=0.9, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.3 * np.sin(4 * np.pi * f * x)
    return w * np.exp(-x * 5) * np.minimum(1, x / 0.005) * v * 0.5
def pad(f, d):
    x = t(int(d * SR)); w = sum(np.sin(2 * np.pi * f * k * x + 0.25 * np.sin(2 * np.pi * 0.25 * x)) / k ** 1.8 for k in range(1, 5))
    return w * np.minimum(1, x / 1.0) * np.clip((d - x) / 1.0, 0, 1) * 0.1
def tick(v):
    x = t(int(0.05 * SR)); n = rng.standard_normal(len(x)); n = n - np.convolve(n, np.ones(8) / 8, 'same')
    return (n * 0.6 + np.sin(2 * np.pi * 3200 * x)) * np.exp(-x * 160) * v
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.11, fb=0.45, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.13 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 84; bar = 3 * b
chords = [(50, [62, 65, 69]), (46, [62, 65, 70]), (53, [60, 65, 69]), (45, [61, 64, 69])]  # Dm Bb F A
mel = [[74, 72, 70], [69, 70, 72], [72, 74, 77], [76, 73, 69]]
for i in range(int(DUR / bar)):
    root, notes = chords[i % 4]; at = i * bar
    p = pad(mtof(root), bar + 1); put(L, p, at); put(R, p * 0.9, at + 0.012)
    put(L, pluck(mtof(root - 12), 1.2, 0.9), at); put(R, pluck(mtof(root - 12), 1.2, 0.8), at)
    for q in (1, 2):
        for m in notes: put(L, bell(mtof(m), 1.2, 0.22), at + q * b); put(R, bell(mtof(m), 1.2, 0.22), at + q * b + 0.008)
    for q in range(3):
        put(L, tick(0.18 if q == 0 else 0.1), at + q * b); put(R, tick(0.1 if q == 0 else 0.18), at + q * b + b / 2)
    ml = mel[i % 4]
    if 4 <= i < 12 or i >= 16:
        for q, m in enumerate(ml): put(L, bell(mtof(m + 12 if i >= 16 else m), 2.0, 0.5), at + q * b); put(R, bell(mtof(m + 12 if i >= 16 else m), 2.0, 0.45), at + q * b + 0.01)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_clockwork.wav'), st.astype(np.float32), SR); print('film_clockwork')
