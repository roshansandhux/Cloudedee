#!/usr/bin/env python3
"""Original score + sound design for the Finnomics documentary sample (doc01, "How Money Travels Around the World").
Everything is synthesised here with numpy (no downloaded audio), so it is ours to use on monetised YouTube.
usage: make_doc01_audio.py <out_dir> [duration_s=63.01]  -> music.wav, sfx.wav (48 kHz stereo)"""
import sys, wave, numpy as np

SR = 48000
OUT = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 63.01
N = int(DUR * SR); rng = np.random.default_rng(7)
fr = lambda frame: frame / 30.0  # video frame -> seconds

def write(path, st):
    st = st / max(1e-9, np.abs(st).max()) * 0.89
    w = wave.open(path, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).T.copy().tobytes()); w.close()

def lp(x, cut):  # one-pole low-pass (cut may be array)
    a = np.exp(-2 * np.pi * np.asarray(cut) / SR) * np.ones_like(x); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y
def lpf(x, cut):  # fast fixed-cutoff low-pass via FFT
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / cut) ** 4), len(x))
def hpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * (f / cut) ** 2 / np.sqrt(1 + (f / cut) ** 4), len(x))
def env(n, a, r):  # attack/release in seconds
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-t / max(r, 1e-4))
def place(buf, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(len(buf[0]), i + len(sig));
    if i >= len(buf[0]) or j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[0, i:j] += sig[:j - i] * gain * l * 1.41; buf[1, i:j] += sig[:j - i] * gain * r * 1.41
def reverb(st, mix=0.25, dec=1.8):
    n = int(dec * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / dec); ir /= np.sqrt((ir ** 2).sum())
    out = np.zeros_like(st)
    for c in range(2):
        L = len(st[c]) + n; F = 1 << (L - 1).bit_length()
        out[c] = np.fft.irfft(np.fft.rfft(st[c], F) * np.fft.rfft(np.roll(ir, c * 113), F), F)[:len(st[c])]
    return st * (1 - mix) + out * mix
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
t_all = np.arange(N) / SR

# ------------------------------------------------------------------ MUSIC
mus = np.zeros((2, N))
def pad(notes, t0, t1, gain=0.12, bright=900, att=1.2, rel=1.5):
    n = int((t1 - t0 + rel) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        for d in (-0.07, 0.0, 0.08):
            ph = 2 * np.pi * hz(m) * (1 + d / 100) * t; sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.33
    sig = lpf(sig, bright); e = np.minimum(1, t / att) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / (rel / 3)), 1)
    place(mus, sig * e / len(notes), t0, gain, pan=0.0)
def piano(m, t0, gain=0.22, pan=0.0, dec=2.4):
    n = int(dec * 1.6 * SR); t = np.arange(n) / SR; f0 = hz(m)
    sig = sum(np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k * k)) * (0.6 ** (k - 1)) for k in range(1, 6))
    place(mus, sig * env(n, 0.004, dec / 2.2) * (1 - np.exp(-t * 40)), t0, gain, pan)
def pluck(m, t0, gain=0.1, cut=1800, dec=0.22, pan=0.0):
    n = int(0.6 * SR); t = np.arange(n) / SR; ph = hz(m) * t
    sig = (2 * (ph % 1) - 1) + 0.5 * (2 * ((ph * 1.005) % 1) - 1)
    place(mus, lpf(sig, cut) * env(n, 0.002, dec), t0, gain, pan)
def sub_boom(t0, gain=0.5, f0=52, dec=2.2):
    n = int(dec * 2 * SR); t = np.arange(n) / SR; f = f0 + 40 * np.exp(-t * 9)
    place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, dec / 2.5), t0, gain)
def riser(t0, t1, gain=0.18):
    n = int((t1 - t0) * SR); t = np.arange(n) / SR; p = t / (t1 - t0)
    noise = hpf(rng.standard_normal(n), 400) * p ** 2.2
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * p ** 2) / SR) * p ** 3 * 0.3
    place(mus, lpf(noise, 6000) * 0.6 + tone, t0, gain)
def drum(t0, gain=0.35, f0=70):
    n = int(0.9 * SR); t = np.arange(n) / SR; f = f0 + 90 * np.exp(-t * 30)
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.28) + lpf(rng.standard_normal(n), 900) * env(n, 0.001, 0.05) * 0.4
    place(mus, sig, t0, gain)

# 1) café (0 – 7.3 s): warm felt piano in F major
for i, (m, t) in enumerate([(65, 0.4), (69, 0.9), (72, 1.4), (76, 1.9), (64, 2.9), (67, 3.4), (72, 3.9), (74, 4.4), (65, 5.3), (69, 5.8), (72, 6.3)]):
    piano(m, t, 0.16, pan=-0.3 + 0.12 * (i % 5))
pad([53, 60, 64], 0.0, 7.0, gain=0.07, bright=700, att=2.0)
# 2) transition into the network (7.3 s): reverse swell + sub boom
riser(fr(186), fr(226), 0.14); sub_boom(fr(226), 0.45)
# 3) tension (7.5 – 31.4 s): D-minor pulse at 96 bpm with a slowly opening filter
bpm = 96; step = 60 / bpm / 4; t = fr(230); k = 0
seq = [50, 50, 57, 50, 53, 50, 57, 62]
while t < fr(938):
    prog = (t - fr(230)) / (fr(938) - fr(230)); bar = int((t - fr(230)) / (step * 16))
    root = [0, 0, -2, -4, 0, 0, -2, -5][bar % 8]
    pluck(seq[k % 8] + root, t, gain=0.05 + 0.04 * prog, cut=700 + 2300 * prog, pan=0.35 * np.sin(k / 3))
    t += step; k += 1
for i, (ch, a, b) in enumerate([([50, 57, 62, 65], 7.6, 14.0), ([48, 55, 60, 64], 14.0, 20.0), ([46, 53, 58, 62], 20.0, 26.0), ([45, 52, 57, 61], 26.0, 31.4)]):
    pad(ch, a, b, gain=0.09, bright=1000 + i * 250, att=1.5, rel=1.2)
for t0 in (fr(540), fr(786)): sub_boom(t0, 0.25, f0=48, dec=1.4)
# 4) scale (31.4 – 44.4 s): wider, with low drums
riser(fr(900), fr(940), 0.16); sub_boom(fr(944), 0.55)
for ch, a, b in [([50, 57, 62, 65, 69], 31.4, 37.6), ([46, 53, 58, 62, 65], 37.6, 41.0), ([48, 55, 60, 64, 67], 41.0, 44.6)]:
    pad(ch, a, b, gain=0.12, bright=2200, att=0.8, rel=1.0)
t = fr(944); k = 0
while t < fr(1330):
    pluck([62, 69, 65, 69, 62, 69, 67, 69][k % 8], t, gain=0.06, cut=3200, dec=0.16, pan=0.5 * np.sin(k / 2)); t += step; k += 1
for b in range(0, 18):
    tb = fr(944) + b * 60 / bpm
    if tb < fr(1328): drum(tb, 0.28 if b % 2 == 0 else 0.18, 64 if b % 4 == 0 else 80)
sub_boom(fr(1136), 0.35); sub_boom(fr(1212), 0.4)
# 5) cash (44.4 – 54.3 s): sparse, clock-like
pad([50, 57, 60, 65], 44.4, 54.4, gain=0.08, bright=800, att=1.0, rel=1.2)
for i in range(int((fr(1620) - fr(1336)) / (60 / bpm / 2))):
    tt = fr(1336) + i * 60 / bpm / 2; n = int(0.08 * SR)
    place(mus, hpf(rng.standard_normal(n), 3000) * env(n, 0.001, 0.012), tt, 0.05, pan=0.4 if i % 2 else -0.4)
for m, tt in [(74, fr(1390)), (77, fr(1488)), (81, fr(1566))]: piano(m, tt, 0.12, dec=2.0)
# 6) mystery (54.3 – 60.4 s) → title boom → sustained chord
pad([38, 50, 57], 54.2, 60.6, gain=0.11, bright=500, att=2.0, rel=0.6)
pad([74, 77, 81], 55.0, 60.4, gain=0.05, bright=3000, att=2.5, rel=0.6)
riser(fr(1740), fr(1812), 0.22); sub_boom(fr(1812), 0.7, f0=44, dec=3.0)
pad([38, 50, 57, 62, 65, 69], fr(1812), DUR - 0.3, gain=0.14, bright=1600, att=0.05, rel=1.6)
piano(62, fr(1812), 0.18, dec=3.0); piano(69, fr(1812) + 0.02, 0.12, dec=3.0)
mus = reverb(mus, 0.3, 2.4)
fade = np.ones(N); fade[:int(0.8 * SR)] = np.linspace(0, 1, int(0.8 * SR)); fade[-int(0.6 * SR):] = np.linspace(1, 0, int(0.6 * SR))
write(f'{OUT}/music.wav', mus * fade)

# ------------------------------------------------------------------ SFX
sfx = np.zeros((2, N))
def tone(f0, d, a=0.003, r=None, kind='sine'):
    n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f0 * t) if kind == 'sine' else np.sign(np.sin(2 * np.pi * f0 * t)) * 0.4
    return s * env(n, a, r or d / 4)
def whoosh(t0, d=0.6, gain=0.35, up=True):
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; e = np.sin(np.pi * p) ** 2
    cut = (500 + 5000 * (p if up else 1 - p)); x = rng.standard_normal(n)
    place(sfx, lp(x, cut) * e, t0 - d * 0.6, gain, pan=-0.3); place(sfx, lp(rng.standard_normal(n), cut) * e, t0 - d * 0.6, gain, pan=0.3)
def tick(t0, gain=0.12, f0=2400, pan=0.0):
    place(sfx, tone(f0, 0.03, 0.0005, 0.006), t0, gain, pan)
def pop(t0, gain=0.2, f0=600):
    n = int(0.15 * SR); t = np.arange(n) / SR; f = f0 * (1 + 1.5 * np.exp(-t * 40)); place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.04), t0, gain)
def chime(t0, notes, gain=0.2, gap=0.09):
    for i, m in enumerate(notes):
        n = int(1.2 * SR); tt = np.arange(n) / SR; f0 = hz(m)
        s = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt * 8)) * env(n, 0.002, 0.35)
        place(sfx, s, t0 + i * gap, gain, pan=0.15 * i)
def thud(t0, gain=0.5):
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 60 + 120 * np.exp(-t * 25)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.18) + lpf(rng.standard_normal(n), 1500) * env(n, 0.001, 0.03) * 0.5
    place(sfx, s, t0, gain)
def impact(t0, gain=0.45):
    thud(t0, gain); n = int(1.6 * SR); place(sfx, lpf(rng.standard_normal(n), 2500) * env(n, 0.002, 0.35), t0, gain * 0.25)

# café room tone + clinks + espresso hiss
n = int(7.8 * SR); room = lpf(hpf(rng.standard_normal(n), 250), 1800) * 0.25
murmur = lpf(rng.standard_normal(n), 400) * (0.6 + 0.4 * np.sin(np.arange(n) / SR * 2.1)); amb = (room + murmur * 0.5)
amb *= np.minimum(1, np.arange(n) / SR / 0.8) * np.minimum(1, (7.8 - np.arange(n) / SR) / 0.6)
place(sfx, amb, 0.0, 0.18, -0.4); place(sfx, np.roll(amb, 5000), 0.0, 0.18, 0.4)
for tt, f0 in [(1.25, 3150), (3.45, 2870), (6.0, 3320)]: place(sfx, tone(f0, 0.4, 0.001, 0.08) + tone(f0 * 2.4, 0.4, 0.001, 0.04) * 0.4, tt, 0.06, pan=0.5)
n = int(1.6 * SR); place(sfx, hpf(rng.standard_normal(n), 2500) * env(n, 0.3, 0.6), 2.0, 0.035, 0.6)
# macro: card swoosh, NFC beep, processing ticks, approval chime
whoosh(fr(126), 0.45, 0.2); place(sfx, tone(1760, 0.09, 0.002, 0.03), fr(146), 0.16)
for i in range(6): tick(fr(150) + i * 4 / 30, 0.06, 3000)
chime(fr(175), [81, 88], 0.2, 0.08)
whoosh(fr(226), 0.9, 0.4)
# network: node pops, packet blips, return confirm, "$0.00" thud
for at in (296, 322, 352): pop(fr(at), 0.14, 520)
for at in (300, 336, 372): place(sfx, tone(1320, 0.07, 0.002, 0.02), fr(at), 0.1, pan=-0.6 + (at - 300) / 60)
place(sfx, tone(990, 0.08, 0.002, 0.03), fr(380), 0.08); place(sfx, tone(1480, 0.1, 0.002, 0.04), fr(402), 0.1)
whoosh(fr(440), 0.7, 0.22, up=False); thud(fr(516), 0.35)
# authorization
whoosh(fr(560), 0.5, 0.25)
for at in (590, 596, 602): tick(fr(at), 0.08, 1900)
for at in (686, 696, 706): tick(fr(at), 0.1, 2600)
chime(fr(712), [76, 83], 0.16, 0.06); impact(fr(740), 0.5)
# settlement
whoosh(fr(788), 0.6, 0.25)
for i in range(70): tick(fr(830) + i * (fr(885) - fr(830)) / 70, 0.025 + 0.02 * rng.random(), 2000 + 1500 * rng.random(), pan=rng.uniform(-0.7, 0.7))
whoosh(fr(892), 0.5, 0.2); chime(fr(906), [74, 81], 0.14, 0.07)
# multiply + globe + counter
whoosh(fr(938), 0.8, 0.3)
for i, at in enumerate((962, 976, 990)): pop(fr(at), 0.14 + 0.04 * i, 500 + 180 * i)
whoosh(fr(1004), 1.0, 0.3)
for i in range(40): tick(fr(1050) + i * (fr(1134) - fr(1050)) / 40, 0.035, 2800, pan=0.3)
impact(fr(1136), 0.35)
# fx map
whoosh(fr(1180), 0.8, 0.28); impact(fr(1212), 0.4)
for i in range(10): place(sfx, lpf(rng.standard_normal(int(0.3 * SR)), 3000) * env(int(0.3 * SR), 0.08, 0.08), fr(1196 + i * 13), 0.04, pan=rng.uniform(-0.8, 0.8))
# cash
whoosh(fr(1332), 0.7, 0.25)
for i in range(9): pop(fr(1340 + i * 2), 0.06, 900)
for i in range(8): tick(fr(1390 + i * 3), 0.07, 1500)
whoosh(fr(1428), 0.6, 0.18); whoosh(fr(1452), 0.5, 0.14); chime(fr(1488), [79], 0.14)
# database dive + digital shimmer
whoosh(fr(1550), 1.1, 0.35)
n = int(2.0 * SR); tt = np.arange(n) / SR
shim = sum(np.sin(2 * np.pi * f0 * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + i) * tt)) for i, f0 in enumerate([2093, 2637, 3136, 3951])) * env(n, 0.3, 0.8)
place(sfx, shim, fr(1552), 0.025)
# mystery
whoosh(fr(1620), 0.9, 0.25); pop(fr(1640), 0.1, 700); pop(fr(1788), 0.14, 420)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.12, 1.2))
print('music + sfx ->', OUT)
