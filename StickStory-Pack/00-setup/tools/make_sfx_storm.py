#!/usr/bin/env python3
"""make_sfx_storm.py <sfx_dir> – self-made SFX for fin25 ONE DAY. (pure maths, no samples):
thunder (rolling), clunk (engine breaking), coin (clink), umbrella (whoosh-pop open), domino (wood clack), cardswipe."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(25)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
# thunder: sharp crack then a long low rumble with random swells
x = t(4.5); n = rng.standard_normal(len(x)); crack = hp(n, 2) * np.exp(-x * 18)
rum = lp(lp(n, 90), 60) * 40 * np.exp(-x * 0.8) * (0.6 + 0.4 * lp(np.abs(rng.standard_normal(len(x))), 9000) * 3)
save('thunder', crack * 0.8 + rum, 0.95)
# clunk: metal bang + grinding sputter
x = t(1.6); clk = np.sin(2 * np.pi * (90 + 60 * np.exp(-x * 20)) * x) * np.exp(-x * 9) + hp(rng.standard_normal(len(x)), 3) * np.exp(-x * 25) * 0.6
for k in range(6): j = int((0.35 + k * 0.17) * SR); y = t(0.12); clk[j:j + len(y)] += (np.sign(np.sin(2 * np.pi * 70 * y)) * 0.3 + hp(rng.standard_normal(len(y)), 4) * 0.4) * np.exp(-y * 30) * (1 - k / 7)
save('clunk', lp(clk, 2))
# coin clink
x = t(0.5); cn = sum(np.sin(2 * np.pi * f * x) * np.exp(-x * d) * a for f, d, a in [(2900, 9, 1), (4200, 12, 0.6), (6100, 16, 0.35)]); cn[:200] += hp(rng.standard_normal(200), 2) * 0.5; save('coin', cn, 0.6)
# umbrella open: rising whoosh + fabric pop
x = t(0.7); um = lp(rng.standard_normal(len(x)), 12) * np.minimum(1, x / 0.45) ** 2 * np.exp(-np.maximum(0, x - 0.48) * 30) * 2
j = int(0.48 * SR); y = t(0.2); um[j:j + len(y)] += (np.sin(2 * np.pi * (180 - 80 * y) * y) * 0.9 + hp(rng.standard_normal(len(y)), 3) * 0.5) * np.exp(-y * 28); save('umbrella', um, 0.8)
# domino clack
x = t(0.25); dm = np.sin(2 * np.pi * 1100 * x) * np.exp(-x * 60) + np.sin(2 * np.pi * 420 * x) * np.exp(-x * 40) * 0.7 + hp(rng.standard_normal(len(x)), 2) * np.exp(-x * 90) * 0.5; save('domino', dm, 0.7)
# card swipe: short filtered noise sweep + beep
x = t(0.6); sw = hp(rng.standard_normal(len(x)), 4) * np.sin(np.pi * np.minimum(1, x / 0.3)) * (x < 0.3) * 0.6
y = t(0.12); j = int(0.4 * SR); sw[j:j + len(y)] += np.sin(2 * np.pi * 1600 * y) * 0.5; save('cardswipe', sw, 0.6)
