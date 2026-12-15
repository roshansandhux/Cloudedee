#!/usr/bin/env python3
"""make_music_film5.py <out_dir> [seconds=64]
Self-made "pizzicato shopping" bed (fin27 FREE.) (pure maths, no samples): sly F-major 4/4 at 104 bpm (F Dm Bb C),
plucked pizzicato strings, glockenspiel sparkles, a soft reedy lead on the second half, brushed hi-hat; cheerful but a bit too sweet. Writes film_pizzicato.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 64.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(27)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def pizz(f, d=0.5, v=1.0):
    x = t(int(d * SR)); w = sum(a * np.sin(2 * np.pi * f * k * x) for k, a in [(1, 1), (2, 0.45), (3, 0.22), (4, 0.1)])
    return w * np.exp(-x * 9) * np.minimum(1, x / 0.003) * v * 0.4
def glock(f, d=1.2, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.25 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x * 8)
    return w * np.exp(-x * 3.5) * np.minimum(1, x / 0.001) * v * 0.3
def reed(f, d, v=1.0):
    x = t(int(d * SR)); vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * x) * np.minimum(1, x / 0.3)
    ph = 2 * np.pi * f * np.cumsum(vib) / SR; w = sum(np.sin(k * ph) / k for k in (1, 3, 5, 7))
    return w * np.minimum(1, x / 0.06) * np.clip((d - x) / 0.08, 0, 1) * v * 0.12
def hat(v):
    x = t(int(0.06 * SR)); n = rng.standard_normal(len(x)); n = n - np.convolve(n, np.ones(4) / 4, 'same'); return n * np.exp(-x * 70) * v
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.09, fb=0.38, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.11 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 104; bar = 4 * b
chords = [(41, [65, 69, 72]), (38, [62, 65, 69]), (46, [62, 65, 70]), (48, [64, 67, 72])]  # F Dm Bb C
mel = [[72, 74, 72, 69, 67, 69, 65, None], [69, 70, 72, 74, 72, 69, 67, None], [70, 69, 67, 65, 67, 69, 70, 72], [72, 74, 76, 74, 72, None, 67, None]]
for i in range(int(DUR / bar)):
    root, notes = chords[i % 4]; at = i * bar
    for q in range(4):
        put(L, pizz(mtof(root - 12 + (7 if q % 2 else 0)), 0.5, 0.9), at + q * b); put(R, pizz(mtof(root - 12 + (7 if q % 2 else 0)), 0.5, 0.8), at + q * b + 0.006)
        for m in notes: put(L if q % 2 else R, pizz(mtof(m), 0.35, 0.28), at + q * b + b / 2)
        put(L, hat(0.06), at + q * b + b / 2); put(R, hat(0.08), at + q * b)
    if i % 2 == 1:
        for q, m in enumerate([notes[2] + 12, notes[1] + 12, notes[2] + 12]): put(R, glock(mtof(m), 1.0, 0.5), at + 2 * b + q * b / 2); put(L, glock(mtof(m), 1.0, 0.35), at + 2 * b + q * b / 2 + 0.01)
    if i >= 4 and (i // 4) % 2 == 1 or i >= 12:
        for q, m in enumerate(mel[i % 4]):
            if m: r = reed(mtof(m), b / 2 * 0.95, 1.0); put(L, r, at + q * b / 2); put(R, r * 0.9, at + q * b / 2 + 0.012)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_pizzicato.wav'), st.astype(np.float32), SR); print('film_pizzicato')
