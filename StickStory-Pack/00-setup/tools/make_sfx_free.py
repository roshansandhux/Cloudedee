#!/usr/bin/env python3
"""make_sfx_free.py <sfx_dir> – self-made SFX for fin27 FREE. (pure maths, no samples):
split (four quick rising blips = a price splitting into four), poof (soft puff + sparkle), bounce (rubber bounce-back boing for a failed payment),
knock (four quick door knocks), bell (shop-door bell)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(27)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def put(x, y, at): i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
x = np.zeros(int(0.6 * SR))
for k in range(4): y = t(0.12); put(x, np.sin(2 * np.pi * (700 + 220 * k) * y) * np.exp(-y * 30) * np.minimum(1, y / 0.003), k * 0.07)
save('split', x, 0.6)
y = t(0.7); n = lp(rng.standard_normal(len(y)), 12) * np.exp(-y * 7) * np.minimum(1, y / 0.02)
sp = sum(np.sin(2 * np.pi * f * y) * np.exp(-y * 10) for f in (2600, 3900, 5200)) * 0.08; save('poof', n + sp, 0.6)
y = t(0.7); f = 180 + 260 * np.exp(-y * 8) * (1 + 0.4 * np.sin(2 * np.pi * 14 * y)); save('bounce', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 4.5) * np.minimum(1, y / 0.005), 0.7)
x = np.zeros(int(0.9 * SR))
for k in range(4): y = t(0.12); put(x, (np.sin(2 * np.pi * 170 * y) + lp(rng.standard_normal(len(y)), 3) * 0.6) * np.exp(-y * 45), k * 0.16)
save('knock', x, 0.8)
y = t(1.5); save('bell', sum(np.sin(2 * np.pi * f * y) * np.exp(-y * d) * a for f, d, a in [(1568, 2.5, 1), (2350, 3.5, 0.5), (3136, 5, 0.3), (1580, 2.6, 0.6)]), 0.6)
