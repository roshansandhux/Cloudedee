"""doc02 Shorts 2-4: original, noise-free scores + tonal SFX (48 kHz stereo).
usage: make_doc02_shorts234_audio.py <n: 2|3|4> <out_dir> <dur>  -> music.wav, sfx.wav
2 = "The Boy with the Hatchet" (1873), 3 = "First Photos" (2004), 4 = "Three Hearts" (weird body)."""
import sys, wave, numpy as np
SR = 48000; SHORT = int(sys.argv[1]); OUT = sys.argv[2]; DUR = float(sys.argv[3]); N = int(DUR * SR)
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
def bubble(t0, gain=0.07, f0=500):
    n = int(0.12 * SR); t = np.arange(n) / SR; f = f0 * (1 + 2.5 * t / 0.12); place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.04), t0, gain)
def slide(t0, m0, m1, d=0.6, gain=0.1):
    n = int(d * SR); t = np.arange(n) / SR; f = hz(m0) * (hz(m1) / hz(m0)) ** (t / d)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR); place(sfx, s * env(n, 0.02, d / 2), t0, gain)
def loop(t0, t1, b, fn):
    t = t0; i = 0
    while t < t1 - 1e-6: fn(t, i); t += b; i += 1

if SHORT == 2:   # 1873 – folk calm → tension → fight → relief → heroic
    b = 60 / 84
    loop(0.0, 13.2, b * 3, lambda t, i: ([piano(m, t + k * b, 0.07, pan=-0.2 + 0.2 * k, dec=1.4) for k, m in enumerate([[50, 57, 62], [48, 55, 60], [46, 53, 58], [45, 52, 57]][i % 4])], bass([38, 36, 34, 33][i % 4], t, b * 2.6, 0.1)))
    pad([50, 57, 62], 0.0, 13.2, 0.07, 800, att=2.0)
    for k, m in enumerate([74, 72, 69, 67, 69, 65, 62]): piano(m, 0.6 + k * 1.7, 0.08, pan=0.3, dec=2.2)
    pad([50, 53, 56], 13.3, 16.8, 0.09, 500, att=1.0); heart(13.6, 0.25); heart(14.6, 0.28)
    boom(15.8, 0.5, 42, 2.0)
    b2 = 60 / 120
    loop(16.9, 27.3, b2, lambda t, i: (bass([26, 26, 27, 25][i // 4 % 4], t, b2 * 0.5, 0.15), kick(t, 0.17 if i % 2 == 0 else 0.08, 50), pluck([62, 65, 63, 61][i // 4 % 4] + (12 if i % 4 == 3 else 0), t + b2 / 2, 0.04, cut=1000)))
    drone(26, 16.9, 27.3, 0.12, 350); pad([50, 53, 57], 16.9, 27.2, 0.07, 700)
    for tt in (17.9, 20.1, 21.3, 22.6): boom(tt, 0.3, 50, 1.0)
    pad([50, 53, 56, 59], 25.9, 27.4, 0.06, 900, att=0.2, rel=0.4)
    b3 = 60 / 140
    loop(27.4, 33.9, b3 / 2, lambda t, i: (kick(t, 0.2 if i % 4 == 0 else 0.07, 54), bass(26 + (5 if i % 8 >= 4 else 0), t, b3 * 0.4, 0.14)))
    pad([50, 57, 62, 65], 27.4, 33.8, 0.08, 1300)
    swoop(29.4, 0.08, up=True, d=0.4); thud(30.35, 0.5); boom(30.35, 0.35, 60, 0.9); [tick(30.4 + k * 0.03, 0.05, 2400) for k in range(3)]
    thud(31.8, 0.4); thud(33.2, 0.4)
    swoop(35.0, 0.07, up=False, d=1.0); boom(35.6, 0.35, 38, 2.2)
    b4 = 60 / 96
    loop(37.5, 44.7, b4, lambda t, i: (piano([50, 57, 62, 57][i % 4], t, 0.08, dec=1.0), bass([38, 43, 45, 43][i // 4 % 4], t, b4 * 0.8, 0.1)))
    chime(43.0, [74, 78, 81], 0.1)
    pad([50, 57, 62, 66, 69], 44.8, DUR - 1.2, 0.12, 1300, att=1.0)
    for k, m in enumerate([62, 66, 69, 74, 73, 69, 71, 74, 78]): piano(m, 44.9 + k * 0.95, 0.1, dec=2.4)
    chime(49.1, [74, 78, 81, 86], 0.1); boom(49.1, 0.25, 50, 1.2); sparkle(53.0, 0.04); pop(56.8, 0.1, 700)
elif SHORT == 3:  # 2004 – mystery pings → shutter beeps → fight → wonder
    drone(31, 0.0, 16.3, 0.11, 500); pad([55, 58, 62], 0.0, 16.3, 0.07, 700, att=2.0)
    for tt, f0 in ((0.7, 1250), (5.2, 1150), (8.2, 1050), (12.5, 950)): ping(tt, f0, 0.1)
    for k, m in enumerate([79, 77, 74, 70, 67]): piano(m, 2.2 + k * 2.3, 0.08, dec=2.4)
    boom(17.1, 0.5, 44, 2.0); heart(17.9, 0.3)
    for tt in np.arange(19.4, 28.4, 1.45): place(sfx, tone(2600, 0.04, 0.001, 0.01), tt, 0.08); beep(tt + 0.05, 1760, 0.05, 0.06)
    loop(18.9, 28.9, 60 / 100, lambda t, i: (bass([31, 31, 32, 29][i // 4 % 4], t, 0.3, 0.12), pluck([67, 70, 74, 70][i % 4], t + 0.3, 0.04, cut=1000)))
    pad([55, 58, 62], 18.9, 28.8, 0.07, 700); boom(22.4, 0.3, 46, 1.4)
    loop(29.1, 35.7, 60 / 128 / 2, lambda t, i: (kick(t, 0.2 if i % 4 == 0 else 0.08, 52), bass(31 + (1 if i % 16 >= 8 else 0), t, 0.18, 0.14)))
    drone(31, 29.1, 35.7, 0.12, 400); [thud(tt, 0.35) for tt in (32.5, 33.2, 34.0)]
    boom(36.9, 0.55, 40, 2.4); thud(36.9, 0.45)
    pad([67, 70, 74], 37.9, 44.6, 0.07, 1800, att=1.0); [place(sfx, tone(hz(m), 1.4, 0.003, 0.5), tt, 0.05) for tt, m in ((38.9, 86), (40.1, 82), (41.8, 79), (43.8, 74))]
    pad([55, 62, 67, 71, 74], 45.2, DUR - 1.2, 0.12, 1300, att=1.2)
    for k, m in enumerate([67, 71, 74, 79, 78, 74, 76, 79, 83, 86]): piano(m, 45.3 + k * 1.0, 0.09, dec=2.4)
    chime(51.4, [79, 83, 86], 0.1); sparkle(57.8, 0.05); pop(60.6, 0.1, 700)
else:             # weird body – playful pizzicato + marimba
    b = 60 / 112
    prog = [(43, [67, 71, 74]), (40, [67, 71, 76]), (36, [67, 72, 76]), (38, [66, 69, 74])]
    def groove(t, i):
        root, ch = prog[i // 4 % 4]; bass(root, t, b * 0.45, 0.12)
        pluck(ch[i % 3] + (12 if i % 4 == 3 else 0), t + b / 2, 0.05, cut=2200, pan=0.3 if i % 2 else -0.3)
        if i % 2 == 0: kick(t, 0.1, 60)
    loop(0.0, 46.6, b, groove)
    for k, tt in enumerate((1.1, 1.35, 1.6)): heart(tt + k * 0.05, 0.3)
    sparkle(2.8, 0.06); pop(4.9, 0.14, 520); chime(6.3, [79, 83, 86], 0.09)
    heart(8.5, 0.3); heart(11.3, 0.25); heart(11.9, 0.25)
    sparkle(16.1, 0.06); chime(18.1, [84, 88], 0.08)
    swoop(21.9, 0.07, up=True, d=0.5); [bubble(24.4 + k * 0.18, 0.06, 400 + 80 * k) for k in range(4)]
    [tick(27.8 + k * 0.07, 0.08, 1800) for k in range(2)]; [tick(29.5 + k * 0.1, 0.05, 2200) for k in range(5)]
    [tick(33.0 + k * 0.05, 0.05, 2600) for k in range(6)]; boom(34.8, 0.3, 50, 1.2)
    [bubble(42.0 + k * 0.15, 0.07, 450 + 60 * (k % 4)) for k in range(8)]
    slide(45.1, 62, 55, 0.5, 0.1); slide(45.6, 55, 48, 0.8, 0.1)
    pad([55, 62, 67, 71, 74], 46.7, DUR - 1.2, 0.12, 1300, att=0.8)
    for k, m in enumerate([67, 71, 74, 79, 74, 76, 79, 83]): piano(m, 46.8 + k * 0.8, 0.09, dec=2.2)
    for tt in (46.8, 47.1, 47.4): heart(tt, 0.22)
    chime(49.7, [79, 83, 86], 0.08); sparkle(52.6, 0.05); pop(55.7, 0.1, 700)
fade = np.ones(N); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); mus *= fade
write(f'{OUT}/music.wav', mus); write(f'{OUT}/sfx.wav', sfx, 0.7)
print('short', SHORT, 'music + sfx ->', OUT, DUR, 's')
