#!/usr/bin/env python3
"""make_sfx_fees.py <sfx_dir> – self-made SFX for fin29 FEES. (pure maths, no samples):
mosq (mosquito whine fly-by with doppler), slurp (straw sip), honey (slow gooey drop), swap (ratchet click-click-CLUNK for switching funds),
hum (soft bee-hive hum bed, 3 s), pfft (tiny deflating squeak for the shrinking mosquito)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(29)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def put(x, y, at): i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
y = t(1.4); f = 620 + 90 * np.tanh((0.7 - y) * 5) + 25 * np.sin(2 * np.pi * 9 * y); ph = 2 * np.pi * np.cumsum(f) / SR
w = np.sign(np.sin(ph)) * 0.4 + np.sin(2 * ph) * 0.4 + np.sin(3 * ph) * 0.2; env = np.exp(-((y - 0.7) / 0.38) ** 2); save('mosq', lp(w, 3) * env, 0.5)
x = np.zeros(int(0.8 * SR)); y = t(0.6); n = lp(rng.standard_normal(len(y)), 3); g = (0.5 + 0.5 * np.sin(2 * np.pi * 14 * y)) ** 2
put(x, n * g * np.minimum(1, y / 0.05) * np.exp(-y * 3) + np.sin(2 * np.pi * (300 + 500 * y) * y) * 0.25 * g * np.exp(-y * 4), 0.05); save('slurp', x, 0.6)
y = t(0.9); f = 220 + 400 * np.exp(-y * 9); save('honey', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 5) * np.minimum(1, y / 0.03) + lp(rng.standard_normal(len(y)), 20) * np.exp(-y * 8) * 0.2, 0.55)
x = np.zeros(int(0.9 * SR))
for k, at in enumerate([0.0, 0.12, 0.24, 0.42]):
    yy = t(0.08 if k < 3 else 0.2); put(x, (rng.standard_normal(len(yy)) * 0.5 + np.sin(2 * np.pi * (1800 if k < 3 else 160) * yy)) * np.exp(-yy * (90 if k < 3 else 25)) * (0.6 if k < 3 else 1.2), at)
save('swap', x, 0.7)
y = t(3.0); w = sum(np.sin(2 * np.pi * (220 * m + rng.uniform(-3, 3)) * y + rng.uniform(0, 6)) / m for m in (1, 2, 3, 4)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * y))
w *= np.minimum(1, y / 0.5) * np.minimum(1, (3 - y) / 0.5); save('hum', w, 0.35)
y = t(0.5); f = 1400 * np.exp(-y * 3) + 300; save('pfft', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 5) + lp(rng.standard_normal(len(y)), 2) * np.exp(-y * 12) * 0.3, 0.5)
