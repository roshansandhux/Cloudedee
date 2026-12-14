#!/usr/bin/env python3
"""make_music_film2.py <out_dir> [seconds=69]
Self-made dreamy music-box bed (fin24 COMPARE.) (pure maths, no samples): slow A-minor piano arpeggios
(Am F C G, 70 bpm) over a soft string pad, with a gentle heartbeat pulse. Writes film_piano.wav (48 kHz stereo)."""
import sys, os, numpy as np, soundfile as sf
SR = 48000
out = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 69.0
os.makedirs(out, exist_ok=True)
rng = np.random.default_rng(24)
def t(n): return np.arange(n) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def piano(f, d=2.6, v=1.0):
    x = t(int(d * SR)); w = np.zeros_like(x)
    for k, amp in [(1, 1), (2.76, 0.32), (5.4, 0.12), (2, 0.25)]:
        w += amp * np.sin(2 * np.pi * f * k * x) * np.exp(-x * (2.2 + k * 0.8))
    att = np.minimum(1, x / 0.004)
    return w * att * v * 0.5
def pad(f, d):
    x = t(int(d * SR)); w = sum(np.sin(2 * np.pi * f * k * x + 0.3 * np.sin(2 * np.pi * 0.2 * x)) / k ** 1.6 for k in range(1, 6))
    env = np.minimum(1, x / 1.2) * np.clip((d - x) / 1.2, 0, 1)
    return w * env * 0.12
def put(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[:j - i]
def reverb(x, d=0.13, fb=0.5, n=6):
    y = x.copy()
    for k in range(1, n + 1):
        sh = int(d * k * SR * (1 + 0.11 * k)); y[sh:] += x[:-sh] * (fb ** k)
    return y
N = int(DUR * SR); L = np.zeros(N); R = np.zeros(N)
b = 60 / 76
chords = [(50, [62, 65, 69, 74]), (46, [58, 62, 65, 70]), (53, [60, 65, 69, 72]), (48, [60, 64, 67, 72])]  # Dm Bb F C (an octave up: music box)
bar = b * 4
mel = [81, 79, 77, 76, 77, 74, 72, 74]
for i in range(int(DUR / bar)):
    root, notes = chords[i % 4]
    p = pad(mtof(root - 12), bar + 1.2); put(L, p, i * bar); put(R, p * 0.9, i * bar + 0.015)
    put(L, piano(mtof(root - 12), 3.5, 0.7), i * bar); put(R, piano(mtof(root - 12), 3.5, 0.6), i * bar)
    arp = notes + notes[1:3][::-1] + [notes[0] + 12]
    for j, m in enumerate(arp[:8]):
        v = 0.42 + 0.08 * rng.random()
        put(L, piano(mtof(m), 2.4, v * (0.8 if j % 2 else 1)), i * bar + j * b / 2)
        put(R, piano(mtof(m), 2.4, v * (1 if j % 2 else 0.8)), i * bar + j * b / 2 + 0.01)
    if i >= 4:  # melody enters on the second pass
        m = mel[(i * 2) % 8]; put(L, piano(mtof(m), 3.0, 0.55), i * bar + b * 0.0); put(R, piano(mtof(m), 3.0, 0.55), i * bar)
        m = mel[(i * 2 + 1) % 8]; put(L, piano(mtof(m), 3.0, 0.45), i * bar + b * 2); put(R, piano(mtof(m), 3.0, 0.45), i * bar + b * 2)
    if i >= 8:  # soft heartbeat
        for q in (0, 2):
            x = t(int(0.3 * SR)); hb = np.sin(2 * np.pi * (48 + 30 * np.exp(-x * 25)) * x) * np.exp(-x * 12) * 0.25
            put(L, hb, i * bar + q * b); put(R, hb, i * bar + q * b)
cr = (rng.random(N) > 0.9993) * rng.normal(0, 0.25, N); L += cr; R += np.roll(cr, 37)
L, R = reverb(L), reverb(R)
st = np.stack([L, R], 1); fade = int(1.5 * SR)
st[:fade] *= np.linspace(0, 1, fade)[:, None]; st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / (np.abs(st).max() + 1e-9) * 0.8
sf.write(os.path.join(out, 'film_musicbox.wav'), st.astype(np.float32), SR); print('film_musicbox')
