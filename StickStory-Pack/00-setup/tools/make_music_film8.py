#!/usr/bin/env python3
"""make_music_film8.py <out_dir> [seconds=72]
Self-made "office bossa" bed (fin30 MATCH.) (pure maths, no samples): breezy F-major bossa nova at 104 bpm (Fmaj7 Dm7 Gm7 C7),
FM electric-piano comping on the bossa rhythm, vibraphone melody with tremolo, walking upright bass (root–fifth), brushed snare
and rim-click clave. Every other 8 bars a sneaky muted-trumpet-ish riff for the raccoon. Writes film_office.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(30)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def ep(f, d, v=1.0):   # FM electric piano
    x = t(int(d * SR)); mod = np.sin(2 * np.pi * f * x) * 1.6 * np.exp(-x * 6)
    return np.sin(2 * np.pi * f * x + mod) * np.exp(-x * 2.2) * np.minimum(1, x / 0.004) * np.clip((d - x) / 0.05, 0, 1) * v * 0.12
def vib(f, d, v=1.0):  # vibraphone with motor tremolo
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.18 * np.sin(2 * np.pi * 4 * f * x) * np.exp(-x * 12)
    return w * np.exp(-x * 1.6) * (0.75 + 0.25 * np.sin(2 * np.pi * 5.5 * x)) * np.minimum(1, x / 0.002) * v * 0.2
def bass(f, d, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.3 * np.sin(4 * np.pi * f * x)
    return w * np.exp(-x * 3.5) * np.minimum(1, x / 0.01) * np.clip((d - x) / 0.03, 0, 1) * v * 0.35
def brush(v):
    x = t(int(0.18 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 3); return n * np.minimum(1, x / 0.03) * np.exp(-x * 18) * v
def rim(v):
    x = t(int(0.05 * SR)); return (np.sin(2 * np.pi * 1700 * x) + rng.standard_normal(len(x)) * 0.4) * np.exp(-x * 120) * v
def horn(f, d, v=1.0):   # muted trumpet-ish (odd+even harmonics, wah)
    x = t(int(d * SR)); ph = 2 * np.pi * f * x; w = sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 10)); w = lp(w, 4 + int(3 * (1 + np.sin(0))))
    return w * np.minimum(1, x / 0.03) * np.clip((d - x) / 0.05, 0, 1) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * x)) * v * 0.08
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.05, fb=0.35, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.13 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 104; bar = 4 * b
chords = [[41, 57, 60, 64, 69], [38, 53, 57, 60, 65], [43, 53, 58, 62, 65], [36, 52, 55, 58, 64]]   # Fmaj7 Dm7 Gm7 C7
fifth = [48, 45, 50, 43]
comp = [0, 1.5, 3, 4.5, 6]   # bossa comping in 8ths
clave = [0, 1.5, 3, 5, 6]
mel = [[72, None, 69, 72, 76, None, 74, None], [74, None, 72, 69, None, 65, 69, None], [70, 69, 67, None, 65, None, 67, 70], [72, None, None, 70, 69, None, 67, None]]
sly = [[60, None, 63, 64, None, 60, None, None], [None, 58, 60, None, 55, None, None, None], [55, None, 58, 59, None, 55, None, None], [None, 60, 59, 58, None, 55, None, None]]
for i in range(int(DUR / bar)):
    ch = chords[i % 4]; at = i * bar
    put(L, bass(mtof(ch[0]), b * 1.4, 1.0), at); put(L, bass(mtof(fifth[i % 4]), b * 0.9, 0.8), at + b * 1.5)
    put(L, bass(mtof(ch[0]), b * 1.4, 0.9), at + b * 2); put(L, bass(mtof(fifth[i % 4]), b * 0.9, 0.7), at + b * 3.5)
    for c in comp:
        for k, n in enumerate(ch[1:]): put(R if k % 2 else L, ep(mtof(n), b * 0.7, 0.9), at + c * b / 2 + 0.003 * k)
    for e in range(8): put(R, brush(0.05 if e % 2 else 0.09), at + e * b / 2)
    for c in clave: put(L, rim(0.12), at + c * b / 2)
    sec = (i // 8) % 2
    if i >= 2 and sec == 0:
        for q, m in enumerate(mel[i % 4]):
            if m: vv = vib(mtof(m), 1.4, 1.0); put(L, vv * 0.8, at + q * b / 2); put(R, vv, at + q * b / 2 + 0.012)
    if sec == 1:
        for q, m in enumerate(sly[i % 4]):
            if m: put(R, horn(mtof(m), b * 0.45, 1.0), at + q * b / 2 + 0.02)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_office.wav'), st.astype(np.float32), SR); print('film_office')
