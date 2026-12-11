#!/usr/bin/env python3
"""house-build REMAKE sound (realistic / exploded version): construction SFX + light curious score (numpy only), mixed under the aligned VO.
usage (from 02-videos/house-build-canada): python3 ../../00-setup/tools/housebuild_audio.py <out_raw.wav>  then 2-pass loudnorm -16 LUFS"""
import sys, os, json, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA
import paycheck_audio as A
from paycheck_audio import SR, band, env, piano, thud, pop, tick, beep, clink, paper, rustle, load_wav
from coffee_audio import bell, step, boom, whoosh, sparkle, score, theme, hiss

DUR = 161.0; N = int(SR * DUR)
A.N = N; A.L = np.zeros(N); A.R = np.zeros(N)
add, bed = A.add, A.bed
T = json.load(open("timing.json"))

def engine(n, f=42, grit=0.25):
    t = np.arange(n) / SR; ph = 2 * np.pi * np.cumsum(f * (1 + 0.04 * np.sin(2 * np.pi * 0.7 * t))) / SR
    return (np.sign(np.sin(ph)) * 0.15 + np.sin(2 * ph) * 0.2 + band(n, 60, 700, -0.8) * grit) * 0.8
def dig(): n = int(0.6 * SR); return band(n, 80, 1800, -0.6) * env(n, 0.01, d=0.15) * 0.8 + thud(60, 0.4, 0.5)[:n] if len(thud(60, 0.4, 0.5)) >= n else band(n, 80, 1800, -0.6) * env(n, 0.01, d=0.15) * 0.8
def dump(): n = int(1.0 * SR); t = np.arange(n) / SR; return band(n, 100, 3000, -0.5) * np.exp(-t * 3) * (1 - np.exp(-t * 30)) * 0.7
def slosh(n): t = np.arange(n) / SR; return band(n, 60, 900, -0.8) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.9 * t)) * 0.7
def nailgun(): n = int(0.12 * SR); return band(n, 800, 7000) * env(n, 0.001, d=0.02) * 0.8 + np.pad(thud(180, 0.08, 0.6), (0, max(0, n - int(0.08 * SR))))[:n]
def hammer(): return thud(160, 0.18, 0.9)[: int(0.18 * SR)] + np.pad(clink(2200)[: int(0.1 * SR)] * 0.3, (0, int(0.08 * SR)))[: int(0.18 * SR)]
def woodthud(): return thud(95, 0.45, 1.0)
def crane_beep(): out = np.zeros(int(1.2 * SR)); [out.__setitem__(slice(int(k * 0.4 * SR), int(k * 0.4 * SR) + int(0.2 * SR)), beep(980, 0.2)[: int(0.2 * SR)]) for k in range(3)]; return out * 0.5
def staple(): n = int(0.07 * SR); return band(n, 2000, 9000) * env(n, 0.001, d=0.012)
def zip_(d=0.6): n = int(d * SR); t = np.arange(n) / SR; return band(n, 1500, 7000) * env(n, 0.02, d=d * 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 40 * t)) * 0.4
def plastic(d=1.2): n = int(d * SR); t = np.arange(n) / SR; return band(n, 1000, 9000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * t))) * env(n, 0.05, d=d * 0.7) * 0.4
def drip(): n = int(0.15 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(900 + 1400 * np.exp(-t * 40)) / SR) * env(n, 0.001, d=0.03) * 0.5
def switch(): n = int(0.06 * SR); return band(n, 1500, 8000) * env(n, 0.0005, d=0.006) + np.pad(thud(300, 0.05, 0.6), (0, max(0, n - int(0.05 * SR))))[:n]
def stamp(): return thud(90, 0.3, 0.9) + np.pad(band(int(0.08 * SR), 300, 4000) * env(int(0.08 * SR), 0.001, d=0.02) * 0.5, (0, int(0.22 * SR)))
def birds(n):
    out = np.zeros(n); rng = np.random.default_rng(3)
    for k in range(int(n / SR * 1.2)):
        i = int(rng.uniform(0, n / SR - 0.4) * SR); m = int(0.12 * SR); t = np.arange(m) / SR; f = rng.uniform(2800, 4200)
        out[i:i + m] += np.sin(2 * np.pi * np.cumsum(f + 900 * np.sin(2 * np.pi * 18 * t)) / SR) * env(m, 0.005, d=0.04) * 0.25
    return out
def wind(n): t = np.arange(n) / SR; return band(n, 150, 1500, -0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.15 * t) ** 2)

def main():
    outp = sys.argv[1]; vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))
    # ambience
    bed(birds, 0, 94.2, 0.35, fi=1.0, fo=0.4); bed(lambda n: band(n, 200, 2500, -1) * 0.2, 0, 94.2, 0.12, fi=1.0)
    bed(lambda n: band(n, 40, 400, -1) * 0.3, 94.2, 138.3, 0.18)  # room tone
    bed(wind, 138.3, 148.5, 0.25, fi=0.6, fo=0.4); bed(lambda n: band(n, 40, 400, -1) * 0.3, 148.5, 161, 0.15)
    add(sparkle(), 5.4, 0.3); add(whoosh(0.6), 6.9, 0.2); add(pop(), 8.3, 0.35); add(woodthud(), 9.0, 0.35); add(thud(110, 0.25, 0.7), 9.45, 0.35); add(thud(80, 0.3, 0.8), 9.8, 0.4)
    bed(wind, 12.0, 15.8, 0.3); add(whoosh(0.9), 14.3, 0.35)
    # excavation
    bed(lambda n: engine(n, 38), 16.0, 39.6, 0.22, fi=0.8, fo=1.0)
    for k in range(int((39.4 - 17.0) / (1 / 0.45))): t0 = 17.0 + k / 0.45; add(dig(), t0 + 0.4, 0.4); add(dump(), t0 + 1.6, 0.25)
    add(whoosh(0.6), 20.8, 0.3); add(rustle(1.2), 23.0, 0.25); add(sparkle(), 23.2, 0.3)
    add(thud(70, 0.6, 0.9), 25.3, 0.5); add(band(int(0.4 * SR), 500, 6000) * env(int(0.4 * SR), 0.001, d=0.08) * 0.6, 26.5, 0.5)
    add(pop(), 28.6, 0.3); add(boom(), 34.4, 0.25)
    # concrete
    bed(lambda n: engine(n, 46, 0.4), 39.2, 48.4, 0.16, fi=0.6, fo=0.8); bed(slosh, 42.6, 47.6, 0.35, fi=0.3, fo=0.5)
    add(pop(), 43.1, 0.25); add(pop(), 44.7, 0.25); add(whoosh(0.5), 47.0, 0.15)
    # weeping tile
    add(whoosh(0.5), 47.9, 0.25); add(rustle(0.8), 51.6, 0.3); add(thud(120, 0.3, 0.6), 53.3, 0.4)
    for k in range(14): add(drip(), 56.2 + k * 0.33, 0.35, 0.3 if k % 2 else -0.3)
    bed(lambda n: band(n, 300, 2500) * 0.4, 57.5, 60.6, 0.12)
    # framing
    add(whoosh(0.6), 60.7, 0.25); bed(lambda n: band(n, 100, 1500, -0.5), 61.0, 63.6, 0.15)
    for k in range(18): add(hammer(), 66.0 + k * 0.08 + (k % 3) * 0.02, 0.25, (k % 5 - 2) * 0.2)
    add(thud(120, 0.25, 0.6), 68.3, 0.35)
    for t in (69.4, 70.0, 71.0, 71.6): add(woodthud(), t, 0.55)
    add(zip_(0.5), 74.7, 0.3)
    for k in range(16): add(nailgun(), 71.5 + k * 0.22, 0.3, (k % 4 - 1.5) * 0.3)
    add(crane_beep(), 76.6, 0.35); bed(lambda n: engine(n, 52, 0.2), 76.5, 86.3, 0.1, fi=0.6, fo=0.6)
    for i in range(17): add(thud(110, 0.25, 0.6), 77.45 + i * 0.27, 0.3)
    for k in range(20): add(nailgun(), 81.9 + k * 0.1, 0.22, (k % 4 - 1.5) * 0.3)
    add(plastic(1.2), 83.8, 0.5)
    for k in range(14): add(staple(), 86.6 + k * 0.07, 0.4)
    add(thud(200, 0.15, 0.6), 87.3, 0.4); add(thud(100, 0.4, 0.9), 87.6, 0.5); add(whoosh(0.8), 92.3, 0.35)
    # wall lab
    add(whoosh(0.5), 94.0, 0.3); add(zip_(1.4), 97.7, 0.6); add(switch(), 99.0, 0.4); add(switch(), 99.6, 0.4)
    add(clink(1800), 101.0, 0.3); add(clink(2100), 101.3, 0.3); add(thud(180, 0.2, 0.5), 102.3, 0.4); add(clink(900), 104.4, 0.35); add(thud(140, 0.3, 0.6), 104.6, 0.3)
    for k in range(6): add(step(), 105.5 + k * 0.28, 0.4, 0.4 - k * 0.12)
    add(paper(), 107.1, 0.4); add(stamp(), 108.4, 0.6); add(bell(), 108.5, 0.25)
    for i in range(9): add(rustle(0.4), 113.4 + i * 0.22, 0.25)
    bed(wind, 115.3, 118.0, 0.25); add(whoosh(0.7), 115.3, 0.3); add(whoosh(0.6), 117.1, 0.25); add(thud(140, 0.2, 0.5), 122.7, 0.3); add(plastic(1.6), 119.8, 0.6); add(sparkle(), 121.5, 0.25)
    bed(lambda n: hiss(n) * 0.6, 123.0, 136.0, 0.14, fi=0.5, fo=0.6)
    add(beep(330, 0.3), 126.9, 0.2); add(beep(262, 0.4), 127.2, 0.2)
    for k in range(10): add(drip(), 129.5 + k * 0.5, 0.35)
    add(boom(), 133.3, 0.2)
    for i in range(3): add(thud(120, 0.3, 0.8), 135.95 + i * 0.25, 0.4)
    add(rustle(0.5), 136.5, 0.3); add(woodthud(), 137.0, 0.3); add(thud(150, 0.25, 0.7), 137.6, 0.4)
    # finale
    add(whoosh(0.6), 138.1, 0.3); [add(nailgun(), 138.5 + k * 0.1, 0.2) for k in range(8)]
    add(whoosh(0.9), 144.1, 0.35); add(sparkle(), 144.9, 0.3); add(sparkle(), 146.4, 0.3)
    add(whoosh(0.5), 148.3, 0.3); add(switch(), 149.65, 0.9); add(whoosh(0.9), 150.85, 0.35); add(sparkle(), 151.2, 0.3)
    tl, ts = 157.0, 157.5; add(pop(), tl - 0.2, 0.4); add(switch(), tl + 0.3, 0.7); add(pop(), ts - 0.1, 0.4); add(switch(), ts + 0.4, 0.7); add(bell(), ts + 0.6, 0.3)
    # music: light score under the explanation, gentle theme at the end; ducks under speech
    for a, b, fn, g in [(0.0, 94.2, lambda a, b: score(a, b, 96), 0.2), (94.2, 148.5, lambda a, b: score(a, b, 92), 0.18), (148.5, 160.6, theme, 0.28)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.32 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        fade = np.clip(np.minimum(t - a + 0.05, b - t) / 0.5, 0, 1); add(sc / (np.abs(sc).max() + 1e-9) * duck * fade, a, g)
    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close(); print("raw mix", outp)

if __name__ == "__main__": main()
