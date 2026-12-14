#!/usr/bin/env python3
"""make_sfx_film.py <sfx_dir> – extra self-made SFX for the dark short-film style (pure maths, no samples):
heartbeat, alarm, buzz (phone vibrate), step, rain (loop), drone (loop), crack (glass), slap, subhit, typekey, breath, shadowin."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(11)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def thump(f0=55, d=0.25, dec=14): x = t(d); return np.sin(2 * np.pi * (f0 + 40 * np.exp(-x * 30)) * x) * np.exp(-x * dec)
hb = np.zeros(int(1.0 * SR)); a = thump(); b = thump(50) * 0.7; hb[:len(a)] += a; i = int(0.24 * SR); hb[i:i + len(b)] += b; save('heartbeat', lp(hb, 6))
al = np.zeros(int(1.6 * SR))
for k in range(4):
    x = t(0.12); s = np.sign(np.sin(2 * np.pi * 2400 * x)) * 0.5 * np.minimum(1, x / 0.004) * np.clip((0.12 - x) / 0.01, 0, 1); j = int(k * 0.38 * SR); al[j:j + len(s)] += s
save('alarm', lp(al, 3), 0.7)
x = t(0.45); bz = np.sin(2 * np.pi * 170 * x) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 34 * x))) * np.exp(-x * 1.5) * np.minimum(1, x / 0.01); save('buzz', bz, 0.7)
x = t(0.18); st = lp(rng.standard_normal(len(x)), 18) * np.exp(-x * 40) + thump(80, 0.18, 30) * 0.5; save('step', st, 0.6)
x = t(10.0); rn = hp(rng.standard_normal(len(x)), 6) * 0.25
for _ in range(900): j = rng.integers(0, len(x) - 800); rn[j:j + 800] += hp(rng.standard_normal(800), 3) * np.exp(-np.arange(800) / 120) * rng.random() * 0.8
fade = int(0.3 * SR); rn[:fade] *= np.linspace(0, 1, fade); rn[-fade:] *= np.linspace(1, 0, fade); save('rain', lp(rn, 3), 0.5)
x = t(20.0); dr = sum(np.sin(2 * np.pi * f * x + 0.5 * np.sin(2 * np.pi * 0.07 * (k + 1) * x)) / (k + 1) for k, f in enumerate([41.2, 55.0, 61.7, 82.4])) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.05 * x))
dr += lp(rng.standard_normal(len(x)), 400) * 3; dr[:fade] *= np.linspace(0, 1, fade); dr[-fade:] *= np.linspace(1, 0, fade); save('drone', dr, 0.6)
x = t(1.2); cr = hp(rng.standard_normal(len(x)), 2) * np.exp(-x * 9)
for _ in range(40): f = rng.uniform(3000, 9000); s0 = rng.uniform(0.02, 0.9); y = t(0.3); tk = np.sin(2 * np.pi * f * y) * np.exp(-y * 30) * 0.3; j = int(s0 * SR); cr[j:j + len(tk)] += tk[:len(cr) - j]
cr[:len(thump(70, 0.3))] += thump(70, 0.3) * 0.8; save('crack', cr)
x = t(0.3); sl = hp(rng.standard_normal(len(x)), 3) * np.exp(-x * 35) + thump(120, 0.3, 25) * 0.6; save('slap', sl)
x = t(2.0); sh = np.sin(2 * np.pi * (30 + 50 * np.exp(-x * 4)) * x) * np.exp(-x * 2.2) + lp(rng.standard_normal(len(x)), 60) * np.exp(-x * 3) * 2; save('subhit', sh)
x = t(0.05); tk = hp(rng.standard_normal(len(x)), 2) * np.exp(-x * 120) + np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 160) * 0.3; save('typekey', tk, 0.5)
x = t(1.6); br = lp(hp(rng.standard_normal(len(x)), 4), 4) * np.sin(np.pi * x / 1.6) ** 2; save('breath', br, 0.5)
x = t(2.5); si = lp(rng.standard_normal(len(x)), 30) * np.minimum(1, x / 1.8) ** 2 * np.exp(-np.maximum(0, x - 1.9) * 8) + np.sin(2 * np.pi * (60 + 20 * x) * x) * np.minimum(1, x / 2) * 0.4; save('shadowin', si, 0.8)
