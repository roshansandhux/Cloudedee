#!/usr/bin/env python3
"""make_music_film6.py <out_dir> [seconds=72]
Self-made "landlord lounge" bed (fin28 RENT.) (pure maths, no samples): smoky C-minor jazz at 84 bpm (Cm7 Ab7 Fm7 G7),
walking upright bass, brushed snare swish + ride, soft vibraphone chords, a muted-trumpet-ish lead in the second half; sly, a little noir. Writes film_lounge.wav."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 72.0
os.makedirs(out, exist_ok=True); rng = np.random.default_rng(28)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def bass(f, d, v=1.0):
    x = t(int(d * SR)); w = np.sin(2 * np.pi * f * x) + 0.35 * np.sin(2 * np.pi * 2 * f * x) + 0.12 * np.sin(2 * np.pi * 3 * f * x)
    return w * np.exp(-x * 3.2) * np.minimum(1, x / 0.008) * np.clip((d - x) / 0.04, 0, 1) * v * 0.5
def vib(f, d=1.6, v=1.0):
    x = t(int(d * SR)); trem = 1 + 0.25 * np.sin(2 * np.pi * 5.5 * x)
    w = np.sin(2 * np.pi * f * x) + 0.2 * np.sin(2 * np.pi * 4 * f * x) * np.exp(-x * 12)
    return w * trem * np.exp(-x * 1.8) * np.minimum(1, x / 0.002) * v * 0.16
def horn(f, d, v=1.0):
    x = t(int(d * SR)); vb = 1 + 0.005 * np.sin(2 * np.pi * 5 * x) * np.minimum(1, x / 0.4)
    ph = 2 * np.pi * f * np.cumsum(vb) / SR; w = sum(np.sin(k * ph) / k ** 1.4 for k in range(1, 8))
    w = lp(w, 6)
    return w * np.minimum(1, x / 0.05) * np.clip((d - x) / 0.1, 0, 1) * v * 0.1
def swish(v, d=0.22):
    x = t(int(d * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 3); return n * np.minimum(1, x / 0.05) * np.exp(-x * 14) * v
def ride(v):
    x = t(int(0.5 * SR)); n = rng.standard_normal(len(x)); n = n - lp(n, 2)
    return (n * 0.6 + np.sin(2 * np.pi * 5200 * x) * 0.3) * np.exp(-x * 9) * v
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.07, fb=0.42, n=7):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.13 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N); b = 60 / 84; bar = 4 * b; sw = b * 0.62
chords = [(36, [63, 67, 70, 74]), (32, [60, 63, 66, 70]), (29, [60, 63, 68, 72]), (31, [59, 62, 65, 68])]  # Cm9 Ab7 Fm7 G7b9
walk = [[36, 39, 41, 43], [32, 36, 39, 37], [29, 32, 34, 35], [31, 35, 38, 37]]
mel = [[72, None, 70, 67, None, 63, 65, None], [68, None, 67, 63, None, 60, None, None], [65, 67, 68, None, 72, None, 70, None], [71, None, 68, 67, None, 65, 62, None]]
for i in range(int(DUR / bar)):
    root, notes = chords[i % 4]; at = i * bar
    for q in range(4):
        put(L, bass(mtof(walk[i % 4][q] - 12 + 12), b * 0.95, 1.0), at + q * b); put(R, bass(mtof(walk[i % 4][q]), b * 0.95, 0.7), at + q * b + 0.004)
        put(R, ride(0.07), at + q * b); put(R, ride(0.04), at + q * b + sw)
        if q % 2: put(L, swish(0.12), at + q * b)
    for k, m in enumerate(notes):
        for when in (b * 1 + sw - b, b * 2 + sw - b) if i % 2 else (0.02,):
            put(L if k % 2 else R, vib(mtof(m), 1.4, 0.55), at + when + k * 0.012)
    if (i >= 4 and (i // 4) % 2 == 1) or i >= 16:
        for q, m in enumerate(mel[i % 4]):
            if m:
                d = (sw if q % 2 == 0 else b - sw) * (2.6 if q + 1 < 8 and mel[i % 4][q + 1] is None else 0.95)
                h = horn(mtof(m), d, 1.0); tq = at + (q // 2) * b + (sw if q % 2 else 0); put(L, h * 0.9, tq); put(R, h, tq + 0.01)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_lounge.wav'), st.astype(np.float32), SR); print('film_lounge')
