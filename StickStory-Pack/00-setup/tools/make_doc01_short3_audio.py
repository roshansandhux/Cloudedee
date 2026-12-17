"""doc01 Short 3 "Money by Telegraph": original, noise-free score + tonal SFX (48 kHz stereo).
usage: make_doc01_short1_audio.py <out_dir> [dur=66]  -> music.wav, sfx.wav
Warm A-minor piano pulse (Ana/mom) → hop rhythm → dark tease → driving reveal (stats) → bright C-major tip → warm outro."""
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
BPM = 104; b = 60 / BPM; bar = 4 * b
def morse(t0, pattern, gain=0.07, f0=760):
    t = t0
    for ch in pattern:
        if ch == ' ': t += 0.14; continue
        d = 0.06 if ch == '.' else 0.18; place(sfx, tone(f0, d, 0.003, d), t, gain); t += d + 0.06
# hook: modern pulse under split screen
t = 0.0
while t < 8.9:
    pad([57, 60, 64], t, t + bar, 0.09, 900)
    for k in range(4): kick(t + k * b, 0.18 if k % 2 == 0 else 0.08); bass(33, t + k * b, b * 0.6, 0.11)
    t += bar
pad([45, 52, 57, 60], 8.9, 13.7, 0.11, 600)
# 1871: old-time piano (C major, stride feel)
pC = [(36, [60, 64, 67]), (41, [60, 65, 69]), (43, [59, 62, 67]), (36, [60, 64, 67])]
t = 13.75; i = 0
while t < 35.1:
    root, ch = pC[i % 4]
    for k in range(4):
        piano(root + (0 if k % 2 == 0 else 7), t + k * b, 0.10, pan=-0.2, dec=0.8)
        if k % 2: [piano(m, t + k * b, 0.05, pan=0.2, dec=0.6) for m in ch]
    for k, m in enumerate([ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24]): piano(m, t + k * b + b / 2, 0.06, pan=0.3, dec=0.5)
    t += bar; i += 1
# today: modern drive, A minor
pB = [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (40, [56, 59, 64])]
t = 35.15; i = 0
while t < 58.8:
    root, ch = pB[i % 4]; pad(ch, t, t + bar, 0.10, 1000)
    for k in range(8): bass(root - 12 + (12 if k % 4 == 3 else 0), t + k * b / 2, b / 2 * 0.7, 0.12)
    for k in range(4): kick(t + k * b, 0.2 if k % 2 == 0 else 0.1)
    for k, m in enumerate([ch[2] + 12, ch[1] + 12, ch[0] + 12, ch[1] + 12] * 2): pluck(m, t + k * b / 2, 0.045, pan=0.3 if k % 2 else -0.3)
    t += bar; i += 1
pad([48, 55, 60, 64, 67], 58.8, DUR - 1.5, 0.12, 1100, att=0.6, rel=1.5)
for k, m in enumerate([72, 76, 79, 76, 72, 74, 76, 79]): piano(m, 59.0 + k * b * 1.5, 0.10)
fade = np.ones(N); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl); mus *= fade

# ---------------- sfx (anchored to words3.json)
morse(0.4, '-.. --- .-.. .-.. .- .-.', 0.06)   # under "1871 telegraph"
pop(4.79, 0.12, 600); [tick(6.1 + k * 0.25, 0.04, 1500) for k in range(8)]; thud(7.79, 0.3)
for tt in (10.82, 12.09): pop(tt + 0.25, 0.12, 420)
morse(15.4, '.-- ..-', 0.06); morse(17.1, '-- --- -. . -.--', 0.05)
pop(19.6, 0.1, 500); morse(21.44, '.--. .- -.-- ...', 0.08); chime(23.4, [76, 79], 0.08)
[pop(24.9 + k * 0.08, 0.08, 800 + 80 * k) for k in range(3)]
boom(27.42, 0.3, 46, 1.4)
chime(31.58, [72, 76], 0.1); [tick(33.9 + k * 0.12, 0.05, 1200) for k in range(4)]
[beep(37.88 + k * 0.23, 1500, 0.05) for k in range(6)]
boom(42.07, 0.35, 55, 1.2); chime(42.2, [76, 83, 88], 0.08)
[tick(45.1 + k * 0.06, 0.04, 2000) for k in range(16)]; [tick(49.7 + k * 0.1, 0.04, 900) for k in range(8)]; thud(50.67, 0.3)
thud(53.88, 0.4); [thud(tt, 0.28) for tt in (54.74, 55.35, 56.28, 57.39)]
chime(61.63, [72, 76, 79, 84], 0.11); thud(63.32, 0.3)
swoop(64.3, 0.06); pop(66.4, 0.12, 760)
write(f'{OUT}/music.wav', mus); write(f'{OUT}/sfx.wav', sfx, 0.7)
print('music + sfx ->', OUT, DUR, 's')
