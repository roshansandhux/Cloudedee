"""doc01 Short 1 "One Typo": original, noise-free score + tonal SFX (48 kHz stereo).
usage: make_doc01_short1_audio.py <out_dir> [dur=66]  -> music.wav, sfx.wav
Tense D-minor pulse (hook → heist) → suspense (re-hook/tease) → warm D-major lift at the payoff/twist → soft outro."""
import sys, wave, numpy as np
SR = 48000; OUT = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 66.0; N = int(DUR * SR)
rng = np.random.default_rng(7)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
def write(path, st, peak=0.89):
    st = st / max(1e-9, np.abs(st).max()) * peak
    w = wave.open(path, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).T.copy().tobytes()); w.close()
def lpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / cut) ** 4), len(x))
def env(n, a, r):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-t / max(r, 1e-4))
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def place(buf, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(buf.shape[1], i + len(sig))
    if i < 0 or i >= buf.shape[1] or j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[0, i:j] += sig[:j - i] * gain * l * 1.41; buf[1, i:j] += sig[:j - i] * gain * r * 1.41
def pad(notes, t0, t1, gain=0.12, bright=900, att=1.0, rel=1.5):
    n = int((t1 - t0 + rel) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        for d in (-0.07, 0.0, 0.08):
            ph = 2 * np.pi * hz(m) * (1 + d / 100) * t; sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.33
    sig = lpf(sig, bright); e = np.minimum(1, t / att) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / (rel / 3)), 1)
    place(mus, sig * e / len(notes), t0, gain)
def piano(m, t0, gain=0.2, pan=0.0, dec=2.2):
    n = int(dec * 1.6 * SR); t = np.arange(n) / SR; f0 = hz(m)
    sig = sum(np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k * k)) * (0.6 ** (k - 1)) for k in range(1, 6))
    place(mus, sig * env(n, 0.004, dec / 2.2) * (1 - np.exp(-t * 40)), t0, gain, pan)
def pluck(m, t0, gain=0.08, cut=1600, dec=0.2, pan=0.0):
    n = int(0.6 * SR); t = np.arange(n) / SR; ph = hz(m) * t
    sig = (2 * (ph % 1) - 1) + 0.5 * (2 * ((ph * 1.005) % 1) - 1)
    place(mus, lpf(sig, cut) * env(n, 0.002, dec), t0, gain, pan)
def bass(m, t0, d, gain=0.16):
    n = int((d + 0.4) * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(4 * np.pi * hz(m) * t)
    e = np.minimum(1, t / 0.02) * np.where(t > d, np.exp(-(t - d) / 0.1), 1)
    place(mus, s * e, t0, gain)
def kick(t0, gain=0.28, f0=56):
    n = int(0.6 * SR); t = np.arange(n) / SR; f = f0 + 90 * np.exp(-t * 32)
    place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.2), t0, gain)
def tone(f0, d, a=0.003, r=None):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t) * env(n, a, r or d / 4)
def boom(t0, gain=0.55, f0=50, dec=2.0):
    n = int(dec * 2 * SR); t = np.arange(n) / SR; f = f0 + 40 * np.exp(-t * 9)
    place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, dec / 2.5), t0, gain)
def thud(t0, gain=0.42):
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 60 + 120 * np.exp(-t * 25)
    place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.18), t0, gain)
def pop(t0, gain=0.14, f0=620, pan=0.0):
    n = int(0.15 * SR); t = np.arange(n) / SR; f = f0 * (1 + 1.5 * np.exp(-t * 40)); place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.04), t0, gain, pan)
def tick(t0, gain=0.07, f0=2200, pan=0.0): place(sfx, tone(f0, 0.03, 0.0005, 0.006), t0, gain, pan)
def beep(t0, f0=1320, gain=0.09, d=0.08, pan=0.0): place(sfx, tone(f0, d, 0.002, d / 3), t0, gain, pan)
def chime(t0, notes, gain=0.15, gap=0.09):
    for i, m in enumerate(notes):
        n = int(1.2 * SR); tt = np.arange(n) / SR; f0 = hz(m)
        s = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt * 8)) * env(n, 0.002, 0.35)
        place(sfx, s, t0 + i * gap, gain, pan=0.15 * i)
def swoop(t0, gain=0.06, up=True, d=0.4):
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = (380 + 520 * (p if up else 1 - p))
    s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)) * np.sin(np.pi * p) ** 2
    place(sfx, s, t0 - d * 0.5, gain)

# ---------------- score
BPM = 112; b = 60 / BPM
# A: tense pulse 0–29 s (Dm – Bb – Gm – A)
prog = [(50, [62, 65, 69]), (46, [62, 65, 70]), (43, [62, 67, 70]), (45, [61, 64, 69])]
t = 0.0; bar = 4 * b; i = 0
while t < 29.0:
    root, ch = prog[i % 4]; pad(ch, t, t + bar, 0.10, 800)
    for k in range(8): bass(root - 12 + (12 if k % 4 == 3 else 0), t + k * b / 2, b / 2 * 0.7, 0.13)
    for k in range(4): kick(t + k * b, 0.22 if k % 2 == 0 else 0.12)
    for k, m in enumerate([ch[2] + 12, ch[1] + 12, ch[0] + 12, ch[1] + 12] * 2): pluck(m, t + k * b / 2, 0.05, pan=0.3 if k % 2 else -0.3)
    t += bar; i += 1
# B: suspense 29–43.6 s (sparser, pedal D, piano motif)
t = 29.0
while t < 43.6:
    pad([50, 57, 62, 65], t, t + bar, 0.09, 650)
    for k in range(4): bass(38, t + k * b, b * 0.5, 0.1)
    for k, m in enumerate([74, 72, 69, 70]): piano(m, t + k * b, 0.11, pan=0.2)
    t += bar
# C: payoff lift 43.6–58 s (D major warm, gentle drive)
prog2 = [(50, [62, 66, 69]), (47, [62, 66, 71]), (43, [62, 67, 71]), (45, [61, 64, 69])]
t = 43.6; i = 0
while t < 58.2:
    root, ch = prog2[i % 4]; pad(ch, t, t + bar, 0.11, 1300)
    for k in range(4): bass(root - 12, t + k * b, b * 0.8, 0.12); kick(t + k * b, 0.16 if k % 2 == 0 else 0.08)
    for k, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12] * 2): pluck(m, t + k * b / 2, 0.05, 2400, pan=0.3 if k % 2 else -0.3)
    t += bar; i += 1
# D: outro 58.2–end (warm pad + piano)
pad([50, 57, 62, 66, 69], 58.2, DUR - 1.5, 0.12, 1100, att=0.6, rel=1.5)
for k, m in enumerate([74, 78, 81, 78, 74, 76]): piano(m, 58.4 + k * b * 1.5, 0.12)
fade = np.ones(N); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); mus *= fade

# ---------------- sfx (frames anchored to the word timings in words.json)
boom(0.0, 0.6)                       # hook hit
for k in range(14): tick(0.3 + k * 0.17, 0.05)   # counter rolling up
thud(4.72, 0.35)                     # "and a typo"
for tt in (6.99, 8.25): pop(tt, 0.13, 420)       # X cards
chime(9.53, [74, 78, 81], 0.12)      # "a spelling mistake" ✓
swoop(11.2)                          # Feb 2016 calendar
for k in range(5): beep(16.4 + k * 0.45, 1500, 0.05)  # Swift packets
for k in range(35): tick(19.98 + k * 0.07, 0.05, 1900 + (k % 5) * 90)  # 35 slips
thud(21.51, 0.35)
pop(24.54, 0.12); beep(26.22, 880, 0.08, 0.25)  # weekend, printer
boom(29.2, 0.35, 44, 1.6)            # re-hook
for k in range(3): thud(33.97 + k * 0.12, 0.22)  # HELD stamps
for k in range(5): pop(34.81 + k * 0.1, 0.12, 700 + 60 * k)  # five slip through
chime(36.39, [62, 69], 0.1)
swoop(39.36, 0.07); for_ = [beep(40.6 + k * 0.3, 1200, 0.04) for k in range(5)]
for k, tt in enumerate((45.84, 46.35, 47.06)): beep(tt, 990 + 150 * k, 0.12, 0.1)
thud(51.27, 0.5)                     # STOPPED
chime(53.42, [69, 74], 0.1); boom(55.27, 0.3, 55, 1.4); chime(56.81, [74, 78, 81, 86], 0.13)
swoop(58.19, 0.06); pop(60.8, 0.12, 760)
write(f'{OUT}/music.wav', mus); write(f'{OUT}/sfx.wav', sfx, 0.7)
print('music + sfx ->', OUT, DUR, 's')
