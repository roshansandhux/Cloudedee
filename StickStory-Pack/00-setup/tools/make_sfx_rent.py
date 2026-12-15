#!/usr/bin/env python3
"""make_sfx_rent.py <sfx_dir> – self-made SFX for fin28 RENT. (pure maths, no samples):
keys (a jingling ring of keys), latch (door lock clack), suitcase (two clasps snapping shut), drip (one coin-drip for daily interest),
register (old cash-register bell + drawer), evict (big rubber stamp + paper flutter)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(28)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def put(x, y, at): i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
def ting(f, d=0.25, dec=18): y = t(d); return sum(np.sin(2 * np.pi * f * m * y) * a for m, a in [(1, 1), (2.7, 0.5), (5.1, 0.25)]) * np.exp(-y * dec) * np.minimum(1, y / 0.001)
x = np.zeros(int(0.9 * SR))
for k in range(9): put(x, ting(3000 + rng.uniform(-900, 1400), 0.3, 20 + rng.uniform(0, 15)) * rng.uniform(0.4, 1), 0.04 + k * 0.06 + rng.uniform(0, 0.03))
save('keys', x, 0.55)
x = np.zeros(int(0.4 * SR)); y = t(0.08); put(x, (lp(rng.standard_normal(len(y)), 2) + np.sin(2 * np.pi * 900 * y)) * np.exp(-y * 60), 0); put(x, (lp(rng.standard_normal(len(y)), 4) + np.sin(2 * np.pi * 400 * y)) * np.exp(-y * 50), 0.09)
save('latch', x, 0.7)
x = np.zeros(int(0.6 * SR))
for k in range(2): y = t(0.07); put(x, (rng.standard_normal(len(y)) * 0.6 + np.sin(2 * np.pi * 1500 * y)) * np.exp(-y * 80), 0.05 + k * 0.22)
save('suitcase', x, 0.7)
y = t(0.5); f = 900 + 700 * np.exp(-y * 30); save('drip', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 12) * np.minimum(1, y / 0.002) + ting(2400, 0.5, 9) * 0.3, 0.55)
x = np.zeros(int(1.6 * SR)); y = t(0.25); put(x, lp(rng.standard_normal(len(y)), 6) * np.exp(-y * 12) * 0.5, 0); put(x, lp(rng.standard_normal(int(0.06 * SR)), 2), 0.25)
put(x, ting(2093, 1.3, 3), 0.3); put(x, ting(2637, 1.2, 3.5) * 0.6, 0.31); save('register', x, 0.6)
x = np.zeros(int(0.9 * SR)); y = t(0.25); put(x, (np.sin(2 * np.pi * 70 * y) * 1.2 + lp(rng.standard_normal(len(y)), 5)) * np.exp(-y * 22), 0)
y = t(0.5); put(x, (rng.standard_normal(len(y)) - lp(rng.standard_normal(len(y)), 8)) * np.exp(-y * 9) * (0.5 + 0.5 * np.sin(2 * np.pi * 22 * y)) * 0.25, 0.15); save('evict', x, 0.85)
