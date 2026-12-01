#!/usr/bin/env python3
"""make_music_xmas.py <out_dir> [seconds=48] – self-made, copyright-free festive loop 'festive_bells' (original melody, pure maths):
112 bpm, C major, celesta-like bell plucks, sleigh-bell shaker, warm pizzicato bass, soft pad. 48 kHz stereo WAV."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 48.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(12); N = int(DUR * SR)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def put(b, x, at):
    i = int(at * SR); j = min(len(b), i + len(x))
    if i < len(b): b[i:j] += x[:j - i]
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def bell(m, d=1.2, g=0.2):
    x = t(int(d * SR)); f = mtof(m)
    return (np.sin(2*np.pi*f*x) + 0.5*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*6) + 0.25*np.sin(2*np.pi*f*5.4*x)*np.exp(-x*12)) * np.exp(-x*3.2) * g
def pluck(m, d=0.5, g=0.35):
    x = t(int(d * SR)); f = mtof(m); return (np.sin(2*np.pi*f*x) + 0.4*np.sin(4*np.pi*f*x)) * np.exp(-x*7) * g
def sleigh(g=0.12):
    x = t(int(0.12 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 6)
    jing = sum(np.sin(2*np.pi*f*x) for f in (5200, 6800, 8100)) * 0.3
    return (n * 0.7 + jing * rng.random()) * np.exp(-x * 35) * g
def pad(ms, d, g=0.05):
    x = t(int(d * SR)); env = np.minimum(1, x / 0.6) * np.clip((d - x) / 0.8, 0, 1)
    return sum(np.sin(2*np.pi*mtof(m)*x + 0.2*np.sin(2*np.pi*5*x)) for m in ms) * env * g
b = 60 / 112; L = np.zeros(N); R = np.zeros(N)
chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]  # C Am F G
mel = [76, 74, 72, 74, 76, 79, 76, None, 77, 76, 74, 72, 74, None, 71, 72,
       72, 74, 76, 72, 81, 79, 76, None, 77, 79, 77, 76, 74, 76, 72, None]  # original tune, 8th notes
bars = int(DUR / (b * 4))
for bar in range(bars):
    c = chords[bar % 4]; t0 = bar * b * 4
    p = pad([m - 12 for m in c] + [c[0]], b * 4.2); put(L, p, t0); put(R, p, t0 + 0.01)
    for q in range(4):
        bs = pluck(c[0] - 24 + (7 if q % 2 else 0), b * 0.9, 0.42); put(L, bs, t0 + q * b); put(R, bs, t0 + q * b)
    for e in range(8):
        sl = sleigh(0.14 if e % 2 else 0.08); put(L, sl, t0 + e * b / 2 + 0.005); put(R, sl * 0.8, t0 + e * b / 2)
    if bar % 8 >= 2:
        for e in range(8):
            m = mel[(bar % 4) * 8 + e]
            if m is not None: x = bell(m, 1.0, 0.16); put(L, x * 0.8, t0 + e * b / 2); put(R, x, t0 + e * b / 2 + 0.012)
    else:
        for e, m in enumerate([c[0] + 12, c[1] + 12, c[2] + 12, c[1] + 12]):
            x = bell(m, 1.0, 0.1); put(L, x, t0 + e * b); put(R, x * 0.8, t0 + e * b + 0.01)
def rev(x):
    y = x.copy()
    for k in range(1, 5): sh = int(0.09 * k * SR * (1 + 0.13 * k)); y[sh:] += x[:-sh] * 0.35 ** k
    return y
st = np.stack([rev(L), rev(R)], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'festive_bells.wav'), st.astype(np.float32), SR); print('festive_bells')
