#!/usr/bin/env python3
"""Coffee-2190 sound: SFX, ambience, score synthesized (numpy), mixed with VO.
usage: python3 coffee_audio.py <vo_dir> <out_raw.wav>"""
import sys, os, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paycheck_audio as A
from paycheck_audio import SR, band, env, sine, pluck_note, piano, thud, pop, tick, key, beep, clink, pencil, splash, hum, murmur, office, rustle, load_wav

DUR = 120.0; N = int(SR * DUR)
A.N = N; A.L = np.zeros(N); A.R = np.zeros(N)
add, bed = A.add, A.bed
rng = np.random.default_rng(11)

def bell():
    out = np.zeros(int(1.2 * SR))
    for k, f in enumerate([2637, 3136, 2637]):
        c = clink(f)[: int(0.9 * SR)]; i = int(k * 0.09 * SR); out[i:i + len(c)] += c * (0.8 - k * 0.2)
    return out
def step(): n = int(0.09 * SR); return band(n, 80, 1500, -0.8) * env(n, 0.002, d=0.02) * 0.5
def slurp():
    n = int(0.5 * SR); t = np.arange(n) / SR; return band(n, 600, 5000, -0.3) * np.sin(np.pi * t / t[-1]) * (0.5 + 0.5 * np.sin(2 * np.pi * 18 * t)) * 0.35
def hiss(n):
    return band(n, 2500, 12000, -0.2) * 0.4 + band(n, 300, 1200) * 0.1
def street(n):
    t = np.arange(n) / SR; s = band(n, 40, 900, -1.0) * 0.6
    for k in rng.uniform(0, n / SR, int(n / SR * 0.8)):  # birds
        i = int(k * SR); m = int(0.12 * SR)
        if i + m < n: f0 = rng.uniform(2800, 4200); s[i:i + m] += np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f0 * 1.3, m)) / SR) * env(m, 0.005, d=0.04) * 0.25
    return s
def scratch():
    n = int(0.45 * SR); t = np.arange(n) / SR; f = 300 + 1400 * np.abs(np.sin(2 * np.pi * 2.2 * t))
    return (band(n, 500, 6000) * 0.5 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4) * env(n, 0.003, 0.05)
def boom(): n = int(1.4 * SR); return thud(48, 1.4, 1.0) + band(n, 30, 200, -1) * env(n, 0.005, d=0.35) * 0.6
def whoosh(d=0.5):
    n = int(d * SR); t = np.arange(n) / SR; return band(n, 400, 7000) * np.sin(np.pi * t / t[-1]) ** 2 * 0.45
def gurgle(n):
    s = band(n, 80, 600, -0.5) * 0.25
    for k in rng.uniform(0, n / SR, int(n / SR * 9)):
        i = int(k * SR); m = int(rng.uniform(0.03, 0.08) * SR); f = rng.uniform(150, 450)
        if i + m < n: s[i:i + m] += np.sin(2 * np.pi * np.cumsum(np.linspace(f, f * 1.8, m)) / SR) * env(m, 0.002, d=0.02) * 0.6
    return s
def coins():
    out = np.zeros(int(2.3 * SR))
    for k in range(18):
        c = clink(rng.uniform(3500, 5200))[: int(0.4 * SR)] * 0.5; i = int(rng.uniform(0, 1.9) * SR); out[i:i + len(c)] += c
    return out
def sparkle():
    out = np.zeros(int(0.8 * SR))
    for k, f in enumerate([1568, 2093, 2637, 3136]):
        c = sine(f, .4) * env(int(.4 * SR), .002, d=.1) * 0.3; i = int(k * 0.06 * SR); out[i:i + len(c)] += c
    return out

def score(a, b, bpm=104):
    beat = 60 / bpm; n = int((b - a) * SR); out = np.zeros(n + 2 * SR)
    prog = [(130.81, [261.63, 329.63, 392.0]), (110.0, [220.0, 261.63, 329.63]), (87.31, [174.61, 220.0, 261.63]), (98.0, [196.0, 246.94, 293.66])]
    mel = [659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 0]
    for i in range(int((b - a) / beat) + 1):
        bi = int(i * beat * SR); bar = (i // 4) % 4; root, ch = prog[bar]
        def put(sig, at=bi):
            m = min(len(sig), len(out) - at)
            if m > 0: out[at:at + m] += sig[:m]
        put(pluck_note(root, beat * 0.45, 0.55, 0.5)); put(pluck_note(root * 2, beat * 0.3, 0.25, 0.4), bi + int(beat / 2 * SR))
        m = int(.05 * SR)
        for h in range(2): put(band(m, 6000, 13000) * env(m, .001, d=.015) * (0.14 if h else 0.08), bi + int(h * beat / 2 * SR))
        if i % 2 == 1: m2 = int(.12 * SR); put(band(m2, 900, 5000) * env(m2, .001, d=.03) * 0.35)  # clap
        if i % 2 == 0: put(sum(pluck_note(f, beat * 0.4, 0.1, 0.35) for f in ch), bi + int(beat / 2 * SR))
        if i >= 8:
            f = mel[(i * 2) % 8]
            if f: put(pluck_note(f, beat * 0.7, 0.1, 0.3))
    out = out[:n]; fi = int(0.6 * SR); out[:fi] *= np.linspace(0, 1, fi); out[-int(.01 * SR):] *= np.linspace(1, 0, int(.01 * SR)); return out
def theme(a, b):  # gentle ending: slow arpeggio
    n = int((b - a) * SR); out = np.zeros(n + 3 * SR); notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 220.0, 261.63, 329.63, 440.0, 329.63, 261.63]
    for i in range(int((b - a) / 0.4)):
        sig = piano(notes[i % len(notes)], 2.0, 0.12); at = int(i * 0.4 * SR); out[at:at + len(sig)] += sig
    out = out[:n]; out[:SR] *= np.linspace(0, 1, SR); out[-SR:] *= np.linspace(1, 0, SR); return out

def main():
    vo_dir, outp = sys.argv[1], sys.argv[2]
    VO = [(0.6, "f1"), (9.6, "f3"), (15.4, "r1"), (17.8, "f2"), (40.3, "r2"), (50.0, "f4"), (62.6, "j1"), (64.6, "f5"), (67.3, "j2"), (81.0, "f6"), (98.0, "f7")]
    VOICE = {"f": "am_michael", "r": "af_heart", "j": "am_adam"}
    vo = np.zeros(N); spans = []
    for t, f in VO:
        x = load_wav(f"{vo_dir}/{f}_{VOICE[f[0]]}.wav"); nz = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, nz[0] - 800): nz[-1] + 2400]
        x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ambience
    bed(lambda n: band(n, 40, 600, -1) * 0.5, 0, 9, 0.06, 0.3, 0.4)
    for a, b in [(9, 14), (28, 30), (49.5, 55), (110, 112.6), (115.6, 118.6)]: bed(street, a, b, 0.14)
    for a, b in [(14, 28), (30, 32), (34.5, 37), (40, 46), (112.6, 115.6)]: bed(murmur, a, b, 0.11)
    for a, b in [(32, 34.5), (37, 40), (46, 49.5), (55, 80)]: bed(office, a, b, 0.08)
    bed(hum, 94, 110, 0.05, 0.3, 0.4); bed(hiss, 112.6, 115.6, 0.08); bed(hiss, 23.6, 24.4, 0.1)
    # one-shots
    add(whoosh(0.7), 4.3, 0.5); add(piano(130.81, 3.5, 0.3), 5.0); add(piano(196, 3.5, 0.18), 5.5); add(pop(), 5.5, 0.5)
    for a, b in [(9.2, 13.6), (14.0, 16.3), (28.0, 30.0), (49.6, 55.0), (110.0, 112.6)]:
        for t in np.arange(a, b, 0.35): add(step(), t, 0.4, -0.2)
    for t in (13.6, 29.6, 49.8): add(bell(), t, 0.35, 0.3)
    for t in (20.75, 30.7): add(beep(1318, .18), t, 0.4)
    for t in (20.85, 30.75, 94.6): add(pop(), t, 0.4, -0.6)
    for t in (24.6, 37.0, 43.6, 101.0): add(slurp(), t, 0.5)
    add(thud(160, .15, .5), 33.2, 0.5); add(pencil(1.2), 35.0, 0.6); add(clink(3000), 57.6, 0.15)
    for t in (25.4, 28, 30, 32, 34.5, 37, 40, 43, 46, 49.6, 55): add(tick(), t, 0.35, -0.7); add(pop(), t + 0.02, 0.2, -0.7)
    for k in range(9): add(key(), 67.4 + k * 0.1, 0.5, 0.5)
    add(clink(2093), 69.4, 0.3, 0.5)
    add(scratch(), 70.85, 0.55); add(boom(), 71.0, 0.5)
    add(whoosh(0.9), 71.7, 0.3); add(splash(), 72.65, 0.5)
    for k in range(40): add(thud(rng.uniform(150, 400), .12, .5) + 0, 76.7 + rng.uniform(0, 1.6), 0.25, rng.uniform(-.6, .6))
    add(boom(), 76.7, 0.35)
    add(whoosh(1.0), 82.0, 0.4, 0.5)
    for t in (82.2, 83.2, 84.3): add(pop(), t, 0.5); add(sparkle(), t + 0.05, 0.35)
    add(boom(), 86.6, 0.4); add(sparkle(), 86.65, 0.5)
    add(coins(), 90.4, 0.45); add(sparkle(), 90.8, 0.4)
    add(tick(), 95.2, 0.5); add(thud(90, .3, .6), 95.25, 0.3)
    bed(gurgle, 97.2, 103.0, 0.35, 0.1, 0.4)
    add(sparkle(), 104.0, 0.3); add(sparkle(), 105.3, 0.3)
    add(sparkle(), 112.8, 0.4); add(clink(2637), 113.0, 0.25)
    add(piano(261.63, 2.5, 0.25), 119.0); add(piano(392, 2.5, 0.15), 119.05)

    # music + ducking
    for a, b, fn, g in [(28.0, 71.0, lambda a, b: score(a, b), 0.32), (104.0, 118.6, theme, 0.35)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.55 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        add(sc * duck, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    w = wave.open(outp, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
    print("raw mix", outp, [(round(a, 2), round(b, 2)) for a, b in spans])

if __name__ == "__main__": main()
