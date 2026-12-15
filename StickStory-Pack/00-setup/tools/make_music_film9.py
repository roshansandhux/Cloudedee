#!/usr/bin/env python3
"""make_music_film9.py <out_dir> [seconds=72]
Self-made "bubble pop" bed (fin31 SUBSCRIBED.) (pure maths, no samples): playful D-minor/F-major synth-pop at 98 bpm
(Dm Bb F C), rolling square-wave arpeggio (16ths, filtered), round sine sub bass, soft kick + clap + shaker, "bubble" sine
blips that glide up (the octopus), and a glassy bell melody in the second half (the library). Writes film_bubble.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(31)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def arp(f, d, v=1.0):   # soft filtered square pluck
    x = t(int(d * SR)); w = np.sign(np.sin(2 * np.pi * f * x)) * 0.6 + np.sin(2 * np.pi * f * x) * 0.4; w = lp(w, 6)
    return w * np.exp(-x * 9) * np.minimum(1, x / 0.003) * v * 0.06
def sub(f, d, v=1.0):
    x = t(int(d * SR)); return np.sin(2 * np.pi * f * x) * np.minimum(1, x / 0.01) * np.clip((d - x) / 0.04, 0, 1) * np.exp(-x * 1.5) * v * 0.4
def kick(v):
    x = t(int(0.25 * SR)); f = 50 + 90 * np.exp(-x * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 14) * v
def clap(v):
    x = t(int(0.15 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 4); return n * np.exp(-x * 30) * v
def shaker(v):
    x = t(int(0.07 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 2); return n * np.sin(np.pi * x / 0.07) * v
def bubble(f, v=1.0):   # sine that glides up = bubble
    x = t(int(0.12 * SR)); ff = f * (1 + 1.2 * x / 0.12); return np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.sin(np.pi * x / 0.12) * v * 0.12
def bell(f, d, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * 2.76 * f * x) * np.exp(-x * 6)
    return w * np.exp(-x * 2.2) * np.minimum(1, x / 0.002) * v * 0.13
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.045, fb=0.38, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.11 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 98; bar = 4 * b
chords = [[38, 62, 65, 69], [34, 62, 65, 70], [41, 60, 65, 69], [36, 60, 64, 67]]   # Dm Bb F C
pat = [0, 1, 2, 1, 3, 1, 2, 1, 0, 2, 3, 2, 1, 2, 3, 2]
mel = [[74, None, 77, None, 76, 74, None, 72], [74, None, None, 70, 69, None, 70, None], [72, None, 69, None, 72, 77, None, 76], [76, None, 74, None, 72, None, None, None]]
for i in range(int(DUR / bar)):
    ch = chords[i % 4]; at = i * bar; sec = (i // 8) % 2
    put(L, sub(mtof(ch[0]), b * 1.8), at); put(R, sub(mtof(ch[0]), b * 1.8, 0.8), at + b * 2); put(L, sub(mtof(ch[0] + 12), b * 0.4, 0.5), at + b * 3.5)
    for s16, p in enumerate(pat):
        if i == 0 and s16 < 8: continue
        put(R if s16 % 2 else L, arp(mtof(ch[1 + p % 3] + (12 if p == 3 else 0)), b * 0.35, 0.9 if s16 % 4 == 0 else 0.6), at + s16 * b / 4)
    if i >= 1:
        for q in range(4): put(L, kick(0.5), at + q * b); put(R, kick(0.5), at + q * b)
        put(L, clap(0.12), at + b); put(R, clap(0.12), at + 3 * b)
        for e in range(8): put(R, shaker(0.05 if e % 2 else 0.03), at + e * b / 2)
    if sec == 0 and i % 2 == 1:
        for k in range(3): put(L if k % 2 else R, bubble(mtof(72 + 5 * k)), at + 3 * b + k * b / 4)
    if sec == 1:
        for q, m in enumerate(mel[i % 4]):
            if m: v = bell(mtof(m), 1.3); put(L, v * 0.85, at + q * b / 2); put(R, v, at + q * b / 2 + 0.01)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_bubble.wav'), st.astype(np.float32), SR); print('film_bubble')
