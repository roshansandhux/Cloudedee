#!/usr/bin/env python3
"""make_music.py <seconds> <out.wav> [bpm] [seed] : ORIGINAL code-synthesised documentary bed (no samples, no copyright).
Minor-key pad + electric-piano arpeggio + sub bass + soft kick/shaker. Stereo 48 kHz, loop-free, fades in/out."""
import sys, wave, numpy as np
dur = float(sys.argv[1]); out = sys.argv[2]; bpm = float(sys.argv[3]) if len(sys.argv) > 3 else 84; seed = int(sys.argv[4]) if len(sys.argv) > 4 else 7
SR = 48000; N = int(dur * SR); t = np.arange(N) / SR; rng = np.random.default_rng(seed); beat = 60 / bpm; bar = beat * 4
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# chords (midi): Dm9, Bbmaj7, Fadd9, C6/E -- two bars each
CH = [[50, 57, 60, 64, 65], [46, 53, 57, 60, 62], [41, 53, 57, 60, 67], [40, 52, 55, 60, 64]]
def lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(0, len(x), 4096):  # block-wise IIR via cumulative trick is overkill; simple loop in chunks with numpy
        seg = x[i:i + 4096]; o = np.empty_like(seg)
        for j, v in enumerate(seg): s = (1 - a) * v + a * s; o[j] = s
        y[i:i + 4096] = o
    return y
def add(sig, start, pan=0.0):
    a = int(start * SR)
    if a < 0: sig = sig[-a:]; a = 0
    n = min(len(sig), N - a)
    if n <= 0: return
    L[a:a + n] += sig[:n] * (1 - max(0, pan)); R[a:a + n] += sig[:n] * (1 + min(0, pan))
nb = int(np.ceil(dur / bar)) + 1
pad = np.zeros(N, np.float32)
for b in range(nb):
    ch = CH[(b // 2) % 4]; st = b * bar; n = int(bar * SR * 1.15); tt = np.arange(n) / SR
    env = np.minimum(1, tt / 0.9) * np.minimum(1, np.maximum(0, (bar * 1.15 - tt) / 0.6))
    for k, m in enumerate(ch[1:]):
        f = hz(m); x = sum(np.sin(2 * np.pi * f * (1 + d) * tt + rng.random() * 6) for d in (-0.003, 0, 0.0035)) / 3
        x += 0.25 * np.sin(4 * np.pi * f * tt); a = int(st * SR); e = min(N, a + n)
        if a < N: pad[a:e] += (x * env * 0.05)[:e - a]
    # sub bass: root, soft attack, two notes per bar
    for h in range(2):
        n2 = int(beat * 2 * SR); tt2 = np.arange(n2) / SR; f = hz(ch[0] - 12)
        x = np.sin(2 * np.pi * f * tt2) * np.minimum(1, tt2 / 0.03) * np.exp(-tt2 * 0.9) * 0.16
        add(x.astype(np.float32), st + h * beat * 2)
    # e-piano arpeggio, 8th notes, pattern up/down
    pat = [1, 2, 3, 4, 3, 2, 4, 2]
    for i, p in enumerate(pat):
        if rng.random() < 0.12: continue
        m = ch[p] + 12; f = hz(m); n3 = int(1.6 * SR); tt3 = np.arange(n3) / SR
        x = (np.sin(2 * np.pi * f * tt3 + 1.2 * np.sin(2 * np.pi * f * 2 * tt3) * np.exp(-tt3 * 6)) * np.exp(-tt3 * 2.6)) * np.minimum(1, tt3 / 0.004)
        vel = 0.055 * (1.0 if i % 2 == 0 else 0.75) * (0.9 + 0.2 * rng.random())
        add((x * vel).astype(np.float32), st + i * beat / 2 + rng.normal(0, 0.006), pan=0.35 * np.sin(i))
    # drums: soft kick on 1 & 3, shaker on 8ths (start after 2 bars)
    if b >= 2:
        for k in (0, 2):
            n4 = int(0.35 * SR); tt4 = np.arange(n4) / SR; f = 50 + 60 * np.exp(-tt4 * 30)
            x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt4 * 9) * 0.22
            add(x.astype(np.float32), st + k * beat)
        for i in range(8):
            n5 = int(0.07 * SR); x = rng.standard_normal(n5) * np.exp(-np.arange(n5) / SR * 60)
            x = np.diff(x, prepend=0) * (0.018 if i % 2 else 0.01)
            add(x.astype(np.float32), st + i * beat / 2 + beat / 4 * (i % 2 == 0) * 0, pan=0.4)
pad = lp(pad, 1400)
L += pad * 0.92; R += pad * 1.0
# simple stereo slap reverb
for d, g in ((0.031, 0.25), (0.047, 0.2), (0.089, 0.14), (0.137, 0.09)):
    k = int(d * SR); L[k:] += R[:-k] * g; R[k:] += L[:-k] * g * 0.9
fi, fo = int(2.0 * SR), int(3.0 * SR); env = np.ones(N); env[:fi] = np.linspace(0, 1, fi) ** 2; env[-fo:] = np.linspace(1, 0, fo) ** 2
st = np.stack([L * env, R * env], 1); st = st / np.abs(st).max() * 0.7
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close(); print('music', out, dur, 's')
