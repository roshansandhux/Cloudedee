#!/usr/bin/env python3
"""make_music_film7.py <out_dir> [seconds=72]
Self-made "summer meadow" bed (fin29 FEES.) (pure maths, no samples): lazy G-major garden tune at 90 bpm (G Em C D),
Karplus-Strong plucked guitar arpeggios, soft marimba melody, light shaker, and a sly low bassoon-ish line every other phrase
(the sneaky little thief in the garden). Writes film_meadow.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(29)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def pluck(f, d=1.4, v=1.0):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); y = np.zeros(n)
    for i in range(n):
        y[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return y * v * 0.35
_cache = {}
def pl(m, d=1.4, v=1.0):
    k = (m, d)
    if k not in _cache: _cache[k] = pluck(mtof(m), d)
    return _cache[k] * v
def marimba(f, d=0.8, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.25 * np.sin(2 * np.pi * 4 * f * x) * np.exp(-x * 30)
    return w * np.exp(-x * 5) * np.minimum(1, x / 0.002) * v * 0.22
def bassoon(f, d, v=1.0):
    x = t(int(d * SR)); ph = 2 * np.pi * f * x; w = sum(np.sin(k * ph) * (0.8 if k % 2 else 0.5) / k for k in range(1, 9)); w = lp(w, 10)
    return w * np.minimum(1, x / 0.04) * np.clip((d - x) / 0.06, 0, 1) * v * 0.12
def shaker(v):
    x = t(int(0.09 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 2); return n * np.minimum(1, x / 0.02) * np.exp(-x * 40) * v
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.06, fb=0.38, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.11 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 90; bar = 4 * b
chords = [[43, 55, 59, 62, 67], [40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [38, 54, 57, 62, 66]]   # G Em C D
mel = [[71, None, 74, 71, 69, None, 67, None], [67, None, 71, None, 64, 66, 67, None], [72, None, 71, 69, 67, None, 64, None], [66, 67, 69, None, 74, None, 72, 71]]
sly = [[43, 42, 41, 40], [40, 39, 38, 40], [36, 37, 38, 39], [38, None, 37, 38]]   # chromatic tiptoe
for i in range(int(DUR / bar)):
    ch = chords[i % 4]; at = i * bar
    put(L, pl(ch[0] - 12 + 12, 2.0, 0.9), at); put(R, pl(ch[0], 2.0, 0.6), at + b * 2)
    for e in range(8):
        n = ch[1 + [0, 1, 2, 3, 2, 1, 2, 3][e]]; put(L if e % 2 else R, pl(n, 1.2, 0.55), at + e * b / 2 + 0.004 * e)
        put(R, shaker(0.05 if e % 2 else 0.08), at + e * b / 2)
    if i >= 2 and (i // 4) % 2 == 0:
        for q, m in enumerate(mel[i % 4]):
            if m: mm = marimba(mtof(m), 0.9, 1.0); put(L, mm * 0.9, at + q * b / 2); put(R, mm, at + q * b / 2 + 0.01)
    if (i // 4) % 2 == 1:
        for q, m in enumerate(sly[i % 4]):
            if m: put(L, bassoon(mtof(m + 12), b * 0.55, 1.0), at + q * b + (b * 0.5 if q % 2 else 0))
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_meadow.wav'), st.astype(np.float32), SR); print('film_meadow')
