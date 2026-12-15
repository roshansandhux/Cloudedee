#!/usr/bin/env python3
"""make_sfx_subs.py <sfx_dir> – self-made SFX for fin31 SUBSCRIBED. (pure maths, no samples):
notify (phone notification two-tone), bubble (little blub), squelch (tentacle grab/suction), unsub (descending 'cancelled' blip),
pageturn (library book page), renew (cheerful 'auto-renew' arpeggio)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(31)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def put(x, y, at): i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
def tone(f, d, dec=8): y = t(d); return (np.sin(2 * np.pi * f * y) + 0.3 * np.sin(4 * np.pi * f * y)) * np.exp(-y * dec) * np.minimum(1, y / 0.003)
x = np.zeros(int(0.6 * SR)); put(x, tone(1319, 0.3), 0); put(x, tone(1760, 0.35), 0.11); save('notify', x, 0.5)
y = t(0.14); f = 300 * (1 + 2.5 * y / 0.14); save('bubble', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * y / 0.14), 0.45)
y = t(0.45); w = lp(rng.standard_normal(len(y)), 12) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * y)); f = 180 - 120 * y / 0.45
w += np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6; w *= np.minimum(1, y / 0.02) * np.exp(-y * 4); x = np.zeros(int(0.6 * SR)); put(x, w, 0)
yy = t(0.05); put(x, np.sin(2 * np.pi * 500 * yy) * np.exp(-yy * 70), 0.42); save('squelch', x, 0.6)
x = np.zeros(int(0.7 * SR))
for k, m in enumerate([880, 660, 494]): put(x, tone(m, 0.25, 10), k * 0.12)
save('unsub', x, 0.5)
y = t(0.5); g = np.sin(np.pi * y / 0.5) ** 2; save('pageturn', hp(rng.standard_normal(len(y)), 5) * g * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * y)), 0.4)
x = np.zeros(int(0.8 * SR))
for k, m in enumerate([1047, 1319, 1568, 2093]): put(x, tone(m, 0.3, 9), k * 0.07)
save('renew', x, 0.45)
