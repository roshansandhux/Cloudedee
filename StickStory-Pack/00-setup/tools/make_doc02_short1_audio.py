"""doc02 Short 1 "It Sees You": original, noise-free deep-sea score + tonal SFX (48 kHz stereo).
usage: make_doc02_short1_audio.py <out_dir> [dur=70]  -> music.wav, sfx.wav
Descent drone + depth pings → eye heartbeat → squid reveal → whale pulse + clicks → silence/disappear → warm resolution."""
import sys, wave, numpy as np
SR = 48000; OUT = sys.argv[1]; DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 70.0; N = int(DUR * SR)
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
def drone(m, t0, t1, gain=0.1, cut=400):
    n = int((t1 - t0 + 2) * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * hz(m) * k * t * (1 + 0.002 * np.sin(t * 0.3 + k))) / k for k in (1, 2, 3))
    e = np.minimum(1, t / 1.5) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / 0.6), 1)
    place(mus, lpf(s, cut) * e, t0, gain)
def ping(t0, f0=1180, gain=0.12, echoes=3):
    for k in range(echoes + 1): place(sfx, tone(f0, 1.2, 0.002, 0.35), t0 + k * 0.42, gain * 0.45 ** k, pan=0.3 * (-1) ** k)
def heart(t0, gain=0.3):
    for dt, g in ((0, 1), (0.26, 0.7)):
        n = int(0.4 * SR); t = np.arange(n) / SR; f = 48 + 30 * np.exp(-t * 20)
        place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.09), t0 + dt, gain * g)
def click(t0, gain=0.09, pan=0.0):
    n = int(0.02 * SR); t = np.arange(n) / SR; place(sfx, np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 400), t0, gain, pan)
def sparkle(t0, gain=0.05):
    for k, m in enumerate([86, 90, 93, 98]): place(sfx, tone(hz(m), 0.6, 0.002, 0.18), t0 + k * 0.06, gain, pan=0.4 * (k % 2 * 2 - 1))
# descent: D drone, piano notes falling with each depth
drone(38, 0.0, 14.0, 0.12, 500); pad([50, 57, 62], 0.0, 13.8, 0.07, 700, att=2.0)
for tt, m in ((0.2, 74), (3.1, 69), (6.2, 65), (10.0, 62), (11.7, 57)): piano(m, tt, 0.13, dec=3.0)
for tt, f0 in ((3.1, 1250), (6.2, 1120), (10.0, 980)): ping(tt, f0, 0.1)
# eye: heartbeat + dark pad, swell into "eye"
drone(26, 13.9, 28.4, 0.14, 300); pad([50, 53, 57, 60], 13.9, 28.3, 0.09, 600, att=3.0)
t = 14.2
while t < 28.0: heart(t, 0.26 + 0.1 * (t - 14) / 14); t += 1.0 - 0.25 * (t - 14) / 14
boom(20.2, 0.45, 44, 2.2); sparkle(20.6, 0.04)
for k, m in enumerate([74, 72, 69, 65]): piano(m, 22.9 + k * 0.6, 0.07, dec=2.0)
# squid reveal: hit + low ostinato
boom(28.55, 0.55, 40, 2.5); thud(28.6, 0.35)
bpm = 92; b2 = 60 / bpm; t = 28.6; i = 0
while t < 35.6:
    bass([26, 26, 29, 24][i // 4 % 4], t, b2 * 0.7, 0.14); pluck([62, 65, 69, 65][i % 4], t + b2 / 2, 0.05, cut=1200, pan=0.3); t += b2; i += 1
pad([50, 53, 57], 28.6, 35.7, 0.08, 800)
for tt in (32.0, 32.4): thud(tt, 0.2)
# afraid: thin, soft
pad([62, 65, 69], 35.8, 37.8, 0.07, 1400, att=0.6, rel=1.0); piano(81, 36.9, 0.08, dec=2.5)
# whale: tension pulse, rising
t = 37.8; i = 0; b3 = 60 / 100
while t < 54.6:
    root = [26, 26, 27, 24][i // 8 % 4]; bass(root, t, b3 * 0.4, 0.15); kick(t, 0.16 if i % 2 == 0 else 0.07, 48)
    if i % 2: pluck([50, 53, 57, 58][i // 2 % 4] + 12, t, 0.04, cut=900, pan=-0.3)
    t += b3 / 2 * 2 if i % 2 else b3 / 2 * 0 + b3; i += 1
drone(26, 37.8, 54.6, 0.12, 350); pad([50, 53, 58], 37.8, 54.5, 0.07, 700, att=2.0)
boom(41.1, 0.35, 50, 1.6)
for k in range(30): click(44.6 + k * 0.085 * (1 + 0.15 * np.sin(k)), 0.08, pan=-0.5 + k / 30)
for k in range(10): click(47.0 + k * 0.12, 0.05, pan=0.5)
for k, tt in enumerate(np.arange(50.8, 54.2, 0.22)): place(sfx, tone(hz(86 + (k % 3) * 3), 0.5, 0.002, 0.12), tt, 0.035, pan=0.5 * np.sin(k))
# one chance … disappear
pad([74, 77], 55.0, 57.6, 0.05, 2500, att=0.4, rel=0.6); heart(55.2, 0.3); heart(56.1, 0.3)
swoop(57.9, 0.08, up=False, d=0.7); boom(57.8, 0.3, 38, 1.4)
# resolution: D major, warm
pad([50, 57, 62, 66, 69], 59.2, DUR - 1.2, 0.12, 1200, att=1.2, rel=1.5); drone(38, 59.2, DUR - 1.5, 0.08, 500)
for k, m in enumerate([74, 78, 81, 78, 74, 76, 78, 81, 86]): piano(m, 59.3 + k * 0.62, 0.09, dec=2.6)
chime(62.6, [74, 78, 81], 0.08); sparkle(65.9, 0.05); pop(66.4, 0.1, 700)
fade = np.ones(N); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); mus *= fade
write(f'{OUT}/music.wav', mus); write(f'{OUT}/sfx.wav', sfx, 0.7)
print('music + sfx ->', OUT, DUR, 's')
