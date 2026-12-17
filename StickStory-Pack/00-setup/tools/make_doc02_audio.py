#!/usr/bin/env python3
"""Original score + sound design for doc02 "Why You'd Never Want to Meet a Giant Squid" (~21 min). numpy only, tonal only
(no noise-based sounds: no hiss, whoosh, riser or noise drums). usage: make_doc02_audio.py <timing.json> <out_dir>"""
import sys, json, wave, numpy as np

SR = 48000
TJ = json.load(open(sys.argv[1])); OUT = sys.argv[2]
DUR = TJ['frames'] / 30.0 + 0.2
N = int(DUR * SR); rng = np.random.default_rng(7)
fr = lambda frame: frame / 30.0
LINES = TJ['lines']; LID = {l['id']: l for l in LINES}
la = lambda i, off=0: LID[i]['f0'] / 30 + off / 30  # line start (s) + frame offset
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def write(path, st, peak=0.89):
    st = st / max(1e-9, np.abs(st).max()) * peak
    w = wave.open(path, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).T.copy().tobytes()); w.close()
def lpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / cut) ** 4), len(x))
def env(n, a, r):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-t / max(r, 1e-4))
def place(buf, sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(buf.shape[1], i + len(sig))
    if i < 0 or i >= buf.shape[1] or j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[0, i:j] += sig[:j - i] * gain * l * 1.41; buf[1, i:j] += sig[:j - i] * gain * r * 1.41
def reverb(st, mix=0.25, dec=1.8, block=60.0):
    """block-wise FFT convolution reverb (smooth exponential IR; a reverb tail, not an audible noise sound)."""
    n = int(dec * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 6.9 / dec); ir = lpf(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    out = np.zeros((2, st.shape[1] + n)); B = int(block * SR); F = 1 << (B + n - 1).bit_length()
    for c in range(2):
        H = np.fft.rfft(np.roll(ir, c * 113), F)
        for s in range(0, st.shape[1], B):
            seg = st[c, s:s + B]; y = np.fft.irfft(np.fft.rfft(seg, F) * H, F)[:len(seg) + n]; out[c, s:s + len(y)] += y
    return st * (1 - mix) + out[:, :st.shape[1]] * mix

# ================================================================== instruments (all tonal)
mus = np.zeros((2, N)); sfx = np.zeros((2, N))
def pad(notes, t0, t1, gain=0.12, bright=900, att=1.2, rel=1.5, buf=None):
    buf = mus if buf is None else buf
    n = int((t1 - t0 + rel) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m in notes:
        for d in (-0.07, 0.0, 0.08):
            ph = 2 * np.pi * hz(m) * (1 + d / 100) * t; sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.33
    sig = lpf(sig, bright); e = np.minimum(1, t / att) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / (rel / 3)), 1)
    place(buf, sig * e / len(notes), t0, gain)
def piano(m, t0, gain=0.22, pan=0.0, dec=2.4):
    n = int(dec * 1.6 * SR); t = np.arange(n) / SR; f0 = hz(m)
    sig = sum(np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k * k)) * (0.6 ** (k - 1)) for k in range(1, 6))
    place(mus, sig * env(n, 0.004, dec / 2.2) * (1 - np.exp(-t * 40)), t0, gain, pan)
def pluck(m, t0, gain=0.1, cut=1800, dec=0.22, pan=0.0):
    n = int(0.6 * SR); t = np.arange(n) / SR; ph = hz(m) * t
    sig = (2 * (ph % 1) - 1) + 0.5 * (2 * ((ph * 1.005) % 1) - 1)
    place(mus, lpf(sig, cut) * env(n, 0.002, dec), t0, gain, pan)
def bell(m, t0, gain=0.1, pan=0.0, buf=None):
    n = int(2.5 * SR); t = np.arange(n) / SR; f0 = hz(m)
    s = (np.sin(2 * np.pi * f0 * t) + 0.35 * np.sin(2 * np.pi * f0 * 2.76 * t) * np.exp(-t * 3) + 0.2 * np.sin(2 * np.pi * f0 * 5.4 * t) * np.exp(-t * 6)) * env(n, 0.002, 0.7)
    place(mus if buf is None else buf, s, t0, gain, pan)
def bass(m, t0, d, gain=0.16):
    n = int((d + 0.4) * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(4 * np.pi * hz(m) * t)
    e = np.minimum(1, t / 0.03) * np.where(t > d, np.exp(-(t - d) / 0.12), 1) * (0.75 + 0.25 * np.exp(-t * 2))
    place(mus, s * e, t0, gain)
def kick(t0, gain=0.3, f0=58, buf=None):  # pure sine kick (no noise click)
    n = int(0.6 * SR); t = np.arange(n) / SR; f = f0 + 90 * np.exp(-t * 32)
    place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.2), t0, gain)
def sub_boom(t0, gain=0.5, f0=52, dec=2.2, buf=None):
    n = int(dec * 2 * SR); t = np.arange(n) / SR; f = f0 + 40 * np.exp(-t * 9)
    place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, dec / 2.5), t0, gain)
def swell(t0, t1, notes, gain=0.12):  # tonal replacement for the old noise riser: a chord that grows into the hit
    n = int((t1 - t0) * SR); t = np.arange(n) / SR; p = t / max(1e-3, t1 - t0)
    sig = sum(np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(4 * np.pi * hz(m) * t) for m in notes) / len(notes)
    place(mus, sig * p ** 2.4, t0, gain)

# ---------- sfx (tonal)
def tone(f0, d, a=0.003, r=None):
    n = int(d * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f0 * t) * env(n, a, r or d / 4)
def tick(t0, gain=0.1, f0=2200, pan=0.0): place(sfx, tone(f0, 0.03, 0.0005, 0.006), t0, gain, pan)
def pop(t0, gain=0.18, f0=600, pan=0.0):
    n = int(0.15 * SR); t = np.arange(n) / SR; f = f0 * (1 + 1.5 * np.exp(-t * 40)); place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.04), t0, gain, pan)
def chime(t0, notes, gain=0.18, gap=0.09):
    for i, m in enumerate(notes):
        n = int(1.2 * SR); tt = np.arange(n) / SR; f0 = hz(m)
        s = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * f0 * 2.76 * tt) * np.exp(-tt * 8)) * env(n, 0.002, 0.35)
        place(sfx, s, t0 + i * gap, gain, pan=0.15 * i)
def thud(t0, gain=0.45):
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 60 + 120 * np.exp(-t * 25)
    place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.18), t0, gain)
def swoop(t0, gain=0.07, up=True, d=0.45):  # soft tonal glide (replaces the noise whoosh)
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = (380 + 520 * (p if up else 1 - p))
    s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)) * np.sin(np.pi * p) ** 2
    place(sfx, s, t0 - d * 0.5, gain, pan=-0.2); place(sfx, s, t0 - d * 0.5 + 0.01, gain, pan=0.2)
def beep(t0, f0=1320, gain=0.1, d=0.08, pan=0.0): place(sfx, tone(f0, d, 0.002, d / 3), t0, gain, pan)
def keyclick(t0, gain=0.05, pan=0.0):  # tonal typewriter/telex key (short damped mid tone + low knock)
    a = tone(1400 + 300 * rng.random(), 0.04, 0.0005, 0.005); place(sfx, a + tone(190, 0.04, 0.0005, 0.012)[:len(a)] * 0.8, t0, gain, pan)


# ================================================================== extra deep-sea instruments (tonal)
def drone(root, t0, t1, gain=0.08, bright=380, fifth=True):
    n = int((t1 - t0 + 2) * SR); t = np.arange(n) / SR; sig = np.zeros(n)
    for m, a in ([(root, 1.0), (root + 7, 0.6), (root + 12, 0.35)] if fifth else [(root, 1.0), (root + 12, 0.4)]):
        for d in (-0.12, 0.0, 0.1):
            ph = hz(m) * (1 + d / 100) * t; sig += (2 * (ph % 1) - 1) * a / 3
    sig = lpf(sig, bright) * (0.8 + 0.2 * np.sin(2 * np.pi * t / 9.0))
    e = np.minimum(1, t / 3.0) * np.where(t > (t1 - t0), np.exp(-(t - (t1 - t0)) / 0.8), 1)
    place(mus, sig * e, t0, gain)
def ping(t0, f0=1480, gain=0.07, pan=0.0, echoes=3, buf=None):  # sonar ping with tonal echoes
    for k in range(echoes + 1):
        n = int(1.6 * SR); t = np.arange(n) / SR
        s = np.sin(2 * np.pi * f0 * t) * env(n, 0.004, 0.45) + 0.3 * np.sin(2 * np.pi * f0 * 2.01 * t) * env(n, 0.004, 0.2)
        place(mus if buf is None else buf, lpf(s, 4000 - k * 900), t0 + k * 0.55, gain * 0.45 ** k, pan * (-1) ** k)
def heart(t0, gain=0.22, buf=None):
    for dt, g in ((0, 1.0), (0.24, 0.7)):
        n = int(0.4 * SR); t = np.arange(n) / SR; f = 45 + 30 * np.exp(-t * 18)
        place(mus if buf is None else buf, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.09), t0 + dt, gain * g)
def song(t0, f_a, f_b, d=2.6, gain=0.05, pan=0.0):  # whale-like tonal glide
    n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = f_a + (f_b - f_a) * (0.5 - 0.5 * np.cos(np.pi * p))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)
    place(mus, s * np.sin(np.pi * p) ** 1.5, t0, gain, pan)
def clicks(t0, d, rate=6.0, gain=0.06, pan=-0.3, buf=None):  # sperm-whale click train (tonal knocks)
    t = t0
    while t < t0 + d:
        n = int(0.03 * SR); tt = np.arange(n) / SR
        s = np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 380) + 0.6 * np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 200)
        place(sfx if buf is None else buf, s, t, gain, pan); t += 1 / rate
def sparkle(t0, gain=0.05, n=6, base=84):
    for i in range(n): bell(base + [0, 3, 7, 10, 12, 15][i % 6], t0 + i * 0.11, gain * (1 - i / (n + 2)), pan=-0.5 + i * 0.2, buf=sfx)
def bubbles(t0, n=6, gain=0.05):
    for i in range(n):
        m = int(0.08 * SR); tt = np.arange(m) / SR; f = (500 + 600 * rng.random()) * (1 + 2.2 * tt / 0.08)
        place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(m, 0.002, 0.03), t0 + i * 0.09 + 0.04 * rng.random(), gain, rng.uniform(-0.5, 0.5))
def tom(t0, gain=0.25, f0=90):
    n = int(0.8 * SR); t = np.arange(n) / SR; f = f0 + 50 * np.exp(-t * 14)
    place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.25), t0, gain)

CH = {c['n']: c['f0'] / 30 for c in TJ['chapters']}; END = TJ['total']
CH[0] = 0.0; CH[11] = END
def span(n): return CH[n], CH[n + 1]

# ================================================================== COLD OPEN – descent, heartbeat, the eye
t0, t1 = 0.0, CH[1]
drone(38, 0.0, la('k05'), 0.08, 260)                     # D1 darkness
for i, (m, tt) in enumerate([(62, 0.6), (65, 1.6), (69, 2.6), (74, 4.2), (72, 5.6), (69, 7.0)]): piano(m, tt, 0.12, pan=-0.2 + 0.08 * i, dec=3.0)
for k in range(10): ping(la('k01') + 1.2 + k * 3.1, 1320 - k * 70, 0.05 - k * 0.003, pan=0.4)
pad([50, 57, 60], la('k02'), la('k05'), 0.06, 500, att=3)
hb = la('k04', -10)
while hb < la('k06', 10): heart(hb, 0.16 + 0.1 * (hb - la('k04')) / max(1, la('k06') - la('k04'))); hb += 1.15 - 0.3 * min(1, (hb - la('k04')) / 12)
swell(la('k06') - 2.0, la('k06') + 0.1, [38, 45, 50, 53], 0.16); sub_boom(la('k06') + 0.1, 0.7, f0=40, dec=3.2)
pad([38, 50, 53, 57, 62], la('k06'), la('k08'), 0.1, 900, att=0.3)
for i, m in enumerate([74, 72, 69, 65]): piano(m, la('k07') + i * 0.7, 0.1, dec=3.5)
drone(38, la('k08'), t1, 0.07, 420)
for i, (ch, a, b) in enumerate([([50, 57, 62, 65], la('k08'), la('k09')), ([46, 53, 58, 62], la('k09'), la('k10')), ([48, 55, 60, 64], la('k10'), la('k11')), ([45, 52, 57, 61], la('k11'), t1)]):
    pad(ch, a, b + 0.2, 0.08 + 0.01 * i, 900 + 300 * i, att=1.0, rel=1.2)
tt = la('k08'); k = 0
while tt < t1 - 1:
    pluck([50, 57, 62, 57, 53, 57, 62, 65][k % 8], tt, 0.045, 1400, 0.25, pan=0.4 * np.sin(k / 3)); tt += 60 / 84 / 2; k += 1
sub_boom(t1 - 0.4, 0.5, f0=44, dec=2.4)

# ================================================================== generic chapter beds
def bed(n, prog, root, bpm, mode='plucks', bright=1000, gain=1.0, start=None):
    a, b = span(n); a = start if start is not None else a + 3.2; beat = 60 / bpm; bar = beat * 4
    drone(root - 12, a, b, 0.05 * gain, 300)
    i = 0; t = a
    while t < b - 0.5:
        ch = prog[i % len(prog)]; pad(ch, t, min(b, t + bar * 2), 0.06 * gain, bright, att=1.6, rel=1.4)
        if mode == 'plucks':
            for s in range(16):
                ts = t + s * bar * 2 / 16
                if ts < b - 0.3 and s % 2 == 0: pluck(ch[s // 2 % len(ch)] + 12, ts, 0.035 * gain, bright * 1.6, 0.2, pan=0.4 * np.sin(s))
        elif mode == 'bells':
            for s in range(4):
                ts = t + s * bar / 2 + 0.2
                if ts < b - 0.5: bell(ch[(s + i) % len(ch)] + 24, ts, 0.035 * gain, pan=-0.4 + 0.25 * s)
        elif mode == 'pulse':
            for s in range(8):
                ts = t + s * beat
                if ts < b - 0.3: bass(ch[0] - 12, ts, beat * 0.6, 0.07 * gain);
                if ts < b - 0.3 and s % 4 == 0: kick(ts, 0.12 * gain, 55)
        elif mode == 'piano':
            for s, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]):
                ts = t + s * beat * 2
                if ts < b - 0.5: piano(m, ts, 0.07 * gain, pan=-0.2 + 0.13 * s, dec=2.6)
        t += bar * 2; i += 1
    swell(b - 2.2, b - 0.1, [root, root + 7, root + 12], 0.07); sub_boom(b - 0.05, 0.3, f0=46, dec=1.8)

bed(1, [[50, 54, 57, 61], [52, 55, 59, 62], [47, 50, 54, 57], [49, 52, 56, 59]], 50, 76, 'bells', 1200)       # zones / wonder (D lydian-ish)
bed(2, [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]], 45, 92, 'plucks', 900)       # size
bed(3, [[49, 56, 61, 64], [45, 52, 57, 61], [47, 54, 59, 62], [44, 51, 56, 59]], 49, 70, 'bells', 1400)      # eyes
bed(4, [[50, 53, 57, 60], [46, 50, 53, 58], [48, 51, 55, 58], [45, 49, 52, 57]], 50, 104, 'pulse', 700)      # hunter
bed(5, [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 53]], 48, 96, 'plucks', 1300)     # body
bed(6, [[38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 51], [33, 40, 45, 49]], 38, 84, 'pulse', 600, 1.2)  # whale
bed(7, [[52, 55, 59, 62], [48, 52, 55, 59], [43, 47, 50, 55], [45, 48, 52, 55]], 52, 72, 'piano', 1100)      # history
bed(8, [[47, 50, 54, 57], [43, 47, 50, 54], [45, 48, 52, 57], [42, 45, 49, 54]], 47, 80, 'pulse', 650)       # encounter
bed(9, [[56, 59, 63, 66], [52, 56, 59, 63], [54, 58, 61, 64], [51, 54, 58, 61]], 56, 66, 'bells', 1800)      # colossal / ice
bed(10, [[50, 57, 62, 65], [46, 53, 58, 62], [43, 50, 55, 58], [45, 52, 57, 61]], 50, 64, 'piano', 1200)     # mysteries

# chapter-specific colour
for k in range(0, int((span(1)[1] - span(1)[0]) / 9)): song(span(1)[0] + 5 + k * 9, 180, 260 + 40 * (k % 3), 3.0, 0.025, pan=0.5 * (-1) ** k)
a, b = span(6)
for k in range(int((b - a) / 7)): song(a + 4 + k * 7, 140, 95, 3.2, 0.03, pan=-0.3)
for tt in np.arange(a + 3, b - 2, 4.0): tom(tt, 0.12, 80)
# finale: theme returns, warm D major resolution
a, b = la('j10'), END
pad([50, 57, 62, 66, 69], a, b - 1.5, 0.08, 1400, att=2.0, rel=2.5)
for i, m in enumerate([62, 66, 69, 74, 73, 69, 66, 62]): piano(m, a + 1 + i * 1.6, 0.1, dec=3.5)
for k in range(4): ping(la('j13') + k * 2.5, 1480, 0.04)
sub_boom(la('j13'), 0.35, f0=44, dec=2.5); heart(la('j12'), 0.14); heart(la('j12') + 1.2, 0.12)

write(f'{OUT}/music.wav', reverb(mus, 0.3, 2.6))

# ================================================================== SFX anchored to lines (scene-relative offsets in frames)
ev = [
  ('k05', 20, 'swirl'), ('k06', 0, 'eye'), ('k08', 0, 'pingS'), ('k09', 30, 'clicks'), ('k10', 0, 'flash'),
  ('a02', 0, 'bubbles'), ('a05', 0, 'pingS'), ('a08', 40, 'press'), ('a13', 0, 'stamp'), ('a15', 0, 'sparkle'), ('a16', 0, 'sparkle'),
  ('b02', 10, 'grow'), ('b03', 0, 'thud'), ('b04', 0, 'pops7'), ('b08', 10, 'stretch'), ('b09', 0, 'thud'), ('b12', 0, 'pops3'), ('b14', 10, 'stretch'),
  ('c01', 0, 'eye'), ('c02', 10, 'grow'), ('c04', 10, 'pop'), ('c06', 20, 'pop'), ('c12', 30, 'sparkle'), ('c13', 0, 'sparkle'), ('c14', 20, 'pingS'), ('c17', 0, 'clicks'),
  ('d03', 40, 'bubbles'), ('d04', 0, 'flash'), ('d06', 10, 'grab'), ('d07', 0, 'thud'), ('d08', 20, 'snap'), ('d12', 0, 'shoot'), ('d13', 10, 'grab'),
  ('d18', 0, 'sparkle'), ('d19', 30, 'grab'),
  ('e02', 0, 'pop'), ('e03', 10, 'shoot'), ('e06', 10, 'ting'), ('e09', 0, 'pop'), ('e11', 20, 'crunch'), ('e13', 10, 'pop'), ('e16', 0, 'heart3'), ('e17', 0, 'pop'), ('e19', 0, 'bubbles'),
  ('f01', 0, 'lowhit'), ('f06', 30, 'clicks'), ('f07', 0, 'clicks'), ('f08', 0, 'pingS'), ('f10', 0, 'pops3'), ('f11', 0, 'pops7'), ('f15', 0, 'lowhit'),
  ('f18', 0, 'clicks'), ('f18', 50, 'sparkle'), ('f19', 0, 'jet'), ('f20', 0, 'grab'), ('f21', 20, 'lowhit'),
  ('g03', 0, 'pop'), ('g04', 0, 'stamp'), ('g08', 30, 'pingS'), ('g10', 0, 'flash'), ('g11', 0, 'flash'), ('g12', 0, 'flash'), ('g13', 0, 'flash'),
  ('h03', 0, 'bubbles'), ('h04', 0, 'press'), ('h07', 0, 'pop'), ('h10', 10, 'grab'), ('h12', 0, 'pop'), ('h13', 20, 'snap'), ('h14', 30, 'stamp'), ('h20', 0, 'lowhit'),
  ('i03', 40, 'thud'), ('i07', 0, 'thud'), ('i09', 40, 'ting'), ('i10', 0, 'snap'), ('i13', 0, 'flash'), ('i14', 0, 'sparkle'),
  ('j02', 0, 'pop'), ('j03', 0, 'pop'), ('j04', 0, 'pop'), ('j05', 0, 'pop'), ('j06', 0, 'pop'), ('j13', 0, 'eye'),
]
for lid, off, kind in ev:
    if lid not in LID: continue
    t0 = la(lid, off)
    if kind == 'pop': pop(t0, 0.12, 560)
    elif kind == 'pops3':
        for i in range(3): pop(t0 + i * 0.3, 0.1, 500 + 80 * i)
    elif kind == 'pops7':
        for i in range(7): pop(t0 + i * 0.14, 0.08, 480 + 40 * i, pan=-0.5 + i * 0.16)
    elif kind == 'thud': thud(t0, 0.35)
    elif kind == 'lowhit': sub_boom(t0, 0.4, f0=42, dec=2.2, buf=sfx)
    elif kind == 'eye': sub_boom(t0, 0.3, f0=40, dec=2.6, buf=sfx); bell(86, t0 + 0.3, 0.05, buf=sfx)
    elif kind == 'pingS': ping(t0, 1660, 0.06, 0.3, 3, buf=sfx)
    elif kind == 'clicks': clicks(t0, 2.2, 7.0, 0.05)
    elif kind == 'sparkle': sparkle(t0, 0.05)
    elif kind == 'bubbles': bubbles(t0, 8, 0.05)
    elif kind == 'flash': pop(t0, 0.1, 1400); beep(t0 + 0.03, 2600, 0.05, 0.05)
    elif kind == 'press':
        for i in range(4): thud(t0 + i * 0.35, 0.18 + 0.04 * i)
    elif kind == 'stamp': thud(t0, 0.3); pop(t0, 0.1, 300)
    elif kind == 'grow': swoop(t0, 0.06, up=True, d=0.8)
    elif kind == 'stretch': swoop(t0, 0.05, up=True, d=1.0); swoop(t0 + 0.9, 0.05, up=False, d=0.6)
    elif kind == 'swirl': swoop(t0, 0.05, up=False, d=1.2)
    elif kind == 'grab': thud(t0, 0.3); pop(t0 + 0.05, 0.08, 260)
    elif kind == 'snap': pop(t0, 0.14, 1800); thud(t0 + 0.02, 0.2)
    elif kind == 'shoot': swoop(t0, 0.07, up=True, d=0.35); thud(t0 + 0.2, 0.2)
    elif kind == 'jet': swoop(t0, 0.08, up=False, d=0.6); bubbles(t0 + 0.2, 6, 0.04)
    elif kind == 'ting': bell(91, t0, 0.06, buf=sfx)
    elif kind == 'crunch':
        for i in range(3): pop(t0 + i * 0.18, 0.1, 300 + 50 * i)
    elif kind == 'heart3':
        for i in range(3): heart(t0 + i * 0.9, 0.18, buf=sfx)
write(f'{OUT}/sfx.wav', reverb(sfx, 0.18, 1.6))
print('music + sfx ->', OUT, f'{DUR:.1f}s')
