#!/usr/bin/env python3
"""make_sfx_match.py <sfx_dir> – self-made SFX for fin30 MATCH. (pure maths, no samples):
envelope (paper slide + flap), rustle (raccoon rummaging a sack), chitter (raccoon chatter), munch (sneaky nibbles),
scribble (pen signing a form), jingle (coins shaken in a sack), copier (office copier whirr, 2 s)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(30)
t = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k): c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([y, np.zeros(k - 1)])
def hp(x, k): return x - lp(x, k)
def save(n, x, g=0.9): x = x / (np.abs(x).max() + 1e-9) * g; sf.write(os.path.join(out, n + '.wav'), x.astype(np.float32), SR); print(n)
def put(x, y, at): i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
# envelope: paper slide + soft flap
x = np.zeros(int(0.7 * SR)); y = t(0.35); put(x, hp(rng.standard_normal(len(y)), 6) * np.sin(np.pi * y / 0.35) * 0.6, 0)
yy = t(0.08); put(x, (lp(rng.standard_normal(len(yy)), 8) + np.sin(2 * np.pi * 140 * yy)) * np.exp(-yy * 50), 0.38); save('envelope', x, 0.6)
# rustle: crinkly bursts
x = np.zeros(int(1.0 * SR))
for k in range(14):
    yy = t(rng.uniform(0.02, 0.06)); put(x, hp(rng.standard_normal(len(yy)), 3) * np.exp(-yy * 60) * rng.uniform(0.4, 1), rng.uniform(0, 0.9))
save('rustle', x, 0.6)
# chitter: fast pitched chirps
x = np.zeros(int(0.6 * SR))
for k in range(7):
    yy = t(0.05); f = 1800 + 600 * np.sin(np.pi * yy / 0.05) + rng.uniform(-200, 200); put(x, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * yy / 0.05), k * 0.075)
save('chitter', x, 0.45)
# munch: 3 crunchy nibbles
x = np.zeros(int(0.6 * SR))
for k in range(3):
    yy = t(0.09); put(x, (hp(rng.standard_normal(len(yy)), 4) * 0.7 + np.sin(2 * np.pi * 220 * yy) * 0.4) * np.exp(-yy * 35), k * 0.17)
save('munch', x, 0.55)
# scribble: pen on paper (noise with fast loops)
y = t(0.9); g = (0.5 + 0.5 * np.sin(2 * np.pi * 11 * y)) ** 2 * np.minimum(1, y / 0.04) * np.clip((0.9 - y) / 0.08, 0, 1)
save('scribble', hp(rng.standard_normal(len(y)), 2) * g * 0.5, 0.45)
# jingle: many coin pings
x = np.zeros(int(0.9 * SR))
for k in range(12):
    yy = t(0.3); f = rng.uniform(3200, 5200); put(x, (np.sin(2 * np.pi * f * yy) + 0.5 * np.sin(2 * np.pi * f * 1.48 * yy)) * np.exp(-yy * 18) * rng.uniform(0.3, 1), rng.uniform(0, 0.6))
save('jingle', x, 0.5)
# copier: whirr + slide
y = t(2.0); w = (np.sin(2 * np.pi * 95 * y) * 0.5 + lp(rng.standard_normal(len(y)), 30) * 0.6) * (0.7 + 0.3 * np.sin(2 * np.pi * 2 * y))
w *= np.minimum(1, y / 0.2) * np.minimum(1, (2 - y) / 0.2); save('copier', w, 0.35)
