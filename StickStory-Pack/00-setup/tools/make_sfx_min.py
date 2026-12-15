#!/usr/bin/env python3
"""make_sfx_min.py <sfx_dir> – self-made SFX for fin26 MINIMUM. (pure maths, no samples):
chain (metal links rattle), button (squishy press boop), kaching (register bell + drawer), shrink (descending bwoop), stamp (rubber stamp thunk)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(26)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def clink(f): y = t(0.25); return sum(np.sin(2 * np.pi * f * k * y) * np.exp(-y * (25 + 10 * k)) * a for k, a in [(1, 1), (2.7, 0.5), (4.1, 0.3)])
x = np.zeros(int(1.0 * SR))
for k in range(9):
    j = int((0.03 + k * 0.09 + rng.random() * 0.03) * SR); c = clink(1800 + rng.random() * 1400) * (1 - k / 11); x[j:j + len(c)] += c[:len(x) - j]
save('chain', x + hp(rng.standard_normal(len(x)), 3) * 0.04, 0.7)
y = t(0.35); f = 320 + 380 * np.exp(-y * 14); save('button', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 9) * np.minimum(1, y / 0.01), 0.7)
y = t(1.2); bl = sum(np.sin(2 * np.pi * f * y) * np.exp(-y * d) * a for f, d, a in [(2400, 4, 1), (3600, 6, 0.5), (5200, 9, 0.3)])
dr = np.zeros(len(y)); j = int(0.05 * SR); z = t(0.3); dr[j:j + len(z)] = (hp(rng.standard_normal(len(z)), 3) * 0.5 + np.sin(2 * np.pi * 140 * z)) * np.exp(-z * 14); save('kaching', bl + dr * 0.8, 0.7)
y = t(0.6); f = 900 * np.exp(-y * 3.5) + 120; save('shrink', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-y * 3) * np.minimum(1, y / 0.01), 0.6)
y = t(0.4); save('stamp', (np.sin(2 * np.pi * (110 + 80 * np.exp(-y * 30)) * y) + hp(rng.standard_normal(len(y)), 2) * 0.4 * np.exp(-y * 40)) * np.exp(-y * 14), 0.85)
