#!/usr/bin/env python3
"""rent-vs-buy sound: dark cinematic score (minor piano + pads + drone), rain/thunder, heartbeat, SFX; mixed under the aligned VO.
usage (from 02-videos/rent-vs-buy): python3 ../../00-setup/tools/rentbuy_audio.py <out_raw.wav>  then finalize_mix.sh-style loudnorm"""
import sys, os, json, re, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA
import paycheck_audio as A
from paycheck_audio import SR, band, env, piano, thud, pop, tick, beep, clink, pencil, paper, rustle, load_wav
from coffee_audio import bell, step, boom, whoosh, coins, sparkle, theme

DUR = 310.0; N = int(SR * DUR)
A.N = N; A.L = np.zeros(N); A.R = np.zeros(N)
add, bed = A.add, A.bed
T = json.load(open("timing.json")); START = {k: t for k, t, d, _ in T}
WD = {k: json.load(open(f"vo/trim/{k}.json")) for k in START}
nm = lambda x: re.sub(r"[^a-z0-9-]", "", x.lower())
def w(l, word, n=0):
    m = [x for x in WD[l] if nm(x["word"]) == nm(word)]
    if not m: raise SystemExit(f"missing {l} {word}: " + " ".join(x["word"] for x in WD[l]))
    return START[l] + m[min(n, len(m) - 1)]["start"]
def L0(l): return START[l]

def tone(f, d, harm=(1, 0.5, 0.25), a=0.6, r=1.0):
    n = int(d * SR); t = np.arange(n) / SR; s = sum(g * np.sin(2 * np.pi * f * h * t * (1 + 0.002 * (h - 1))) for h, g in zip((1, 2, 3), harm))
    e = np.minimum(1, t / a) * np.minimum(1, (d - t) / r); return s * np.clip(e, 0, 1)
def pad(freqs, d): return sum(tone(f, d, (1, 0.3, 0.12), a=1.2, r=1.5) + tone(f * 1.004, d, (1, 0.2), a=1.4, r=1.5) * 0.6 for f in freqs) / (len(freqs) * 1.6)

AM = [(110.0, [220.0, 261.63, 329.63]), (87.31, [174.61, 220.0, 261.63]), (130.81, [261.63, 329.63, 392.0]), (98.0, [196.0, 246.94, 293.66])]
def dark(a, b, bpm=66, prog=AM, mel=True, drone=True, octave=2.0):
    """slow minor piano + pad; 4 beats per chord"""
    beat = 60 / bpm; bar = 4 * beat; n = int((b - a) * SR); out = np.zeros(n + 4 * SR)
    def put(sig, at):
        m = min(len(sig), len(out) - at)
        if m > 0: out[at:at + m] += sig[:m]
    for i in range(int((b - a) / bar) + 1):
        root, ch = prog[i % len(prog)]; at = int(i * bar * SR)
        put(pad([root * 2] + ch, bar + 1.5) * 0.45, at); put(piano(root, bar, 0.35), at)
        if mel:
            arp = [ch[0] * octave, ch[1] * octave, ch[2] * octave, ch[1] * octave]
            for k, f in enumerate(arp):
                if (i + k) % 3 != 2: put(piano(f, beat * 2.2, 0.16), at + int(k * beat * SR))
    if drone:
        t = np.arange(len(out)) / SR; out += np.sin(2 * np.pi * 55 * t) * (0.18 + 0.06 * np.sin(2 * np.pi * 0.07 * t)) + np.sin(2 * np.pi * 82.4 * t) * 0.05
    out = out[:n]; fi = int(1.5 * SR); out[:fi] *= np.linspace(0, 1, fi); fo = int(1.5 * SR); out[-fo:] *= np.linspace(1, 0, fo); return out
def rain(n): return band(n, 900, 9000, -0.4) * 0.5 + band(n, 120, 900, -0.8) * 0.25
def thunder():
    n = int(4.0 * SR); t = np.arange(n) / SR
    crack = band(n, 800, 9000) * np.exp(-t * 18) * 0.7
    roll = band(n, 25, 260, -1) * np.exp(-t * 0.9) * (1 - np.exp(-t * 6)) * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t)) * 1.2
    return crack + roll + thud(40, 2.0, 0.6)[:n] if len(thud(40, 2.0, 0.6)) >= n else crack + roll
def heartbeat():
    out = np.zeros(int(0.7 * SR)); a = thud(55, 0.25, 0.9); b = thud(50, 0.3, 0.7); out[:len(a)] += a; j = int(0.24 * SR); out[j:j + len(b)] += b[: len(out) - j]; return out
def drip(): n = int(0.15 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(900 + 1400 * np.exp(-t * 40)) / SR) * env(n, 0.001, d=0.03) * 0.5
def hit():  # cinematic card hit: sub boom + bright metallic transient + low piano
    n = int(3.0 * SR); t = np.arange(n) / SR; m = band(n, 1500, 7000) * np.exp(-t * 6) * 0.25
    return m + (lambda b: np.pad(b, (0, max(0, n - len(b))))[:n])(boom()) * 0.9 + piano(55.0, 3.0, 0.6)[:n]
def riser(d=1.5):
    n = int(d * SR); t = np.arange(n) / SR; return band(n, 300, 6000) * (t / d) ** 3 * 0.5 + np.sin(2 * np.pi * np.cumsum(80 + 300 * (t / d) ** 2) / SR) * (t / d) ** 2 * 0.15
def click(): return np.pad(band(int(0.02 * SR), 2000, 9000) * env(int(0.02 * SR), 0.0005, d=0.004) * 0.9, (0, int(0.05 * SR)))
def scissor():
    out = np.zeros(int(0.7 * SR))
    for k in range(3): n = int(0.06 * SR); x = band(n, 2500, 9000) * env(n, 0.001, d=0.03) * 0.7; j = int(k * 0.18 * SR); out[j:j + n] += x
    return out
def swipe(): n = int(0.35 * SR); return band(n, 1500, 8000) * env(n, 0.02, d=0.12) * 0.4
def buzz(): n = int(0.5 * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 98 * t)) * 0.18 * env(n, 0.005, d=0.35)
def kaching():
    out = np.zeros(int(1.4 * SR)); b = bell()[: len(out)]; out[: len(b)] += b * 0.8
    c = coins()[: int(0.9 * SR)] * 0.6; i = int(0.12 * SR); out[i:i + len(c)] += c[: len(out) - i]; return out
def door(): n = int(0.5 * SR); return thud(110, 0.3, 0.8)[:n] if len(thud(110, 0.3, 0.8)) >= n else np.pad(thud(110, 0.3, 0.8), (0, n - len(thud(110, 0.3, 0.8))))

def main():
    outp = sys.argv[1]
    vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ---- cold open: ticking clock, room tone ----
    for k in range(15): add(tick(), 0.5 + k, 0.35, -0.4)
    bed(lambda n: band(n, 60, 400, -1) * 0.2, 0, 15.4, 0.25, fi=1.0, fo=0.4)
    add(heartbeat(), L0('n03') + 0.2, 0.5); add(heartbeat(), L0('n03') + 1.1, 0.45)
    # ---- cards ----
    add(riser(1.5), 13.9, 0.4); add(hit(), 15.45, 0.6); add(hit(), 19.35, 0.3)
    for a in (80.4, 134.2, 179.6, 216.3, 272.6): add(whoosh(0.6), a - 0.35, 0.3); add(hit(), a + 0.05, 0.5)
    for t in (31.0, 44.2, 52.3, 69.0, 107.0, 123.5, 148.0, 156.0, 164.2, 172.2, 193.9, 203.1, 234.5, 285.3, 288.9): add(whoosh(0.5), t - 0.3, 0.16)
    # ---- flashback / bank / house ----
    add(door(), 21.4, 0.3); add(pop(), L0('m02') + 0.3, 0.2)
    for t in np.arange(31.2, 32.6, 0.4): add(step(), t, 0.25)
    add(pop(), w('n05', 'eighty'), 0.3); add(paper(), L0('b01'), 0.35); add(kaching(), w('b01', 'four'), 0.3); add(sparkle(), w('b01', 'four') + 0.2, 0.25)
    add(boom(), w('n06', 'borrow') - 0.6, 0.3); add(boom(), w('n06', 'live') - 0.4, 0.4)
    bed(lambda n: band(n, 2500, 6000) * (np.sin(2 * np.pi * 3.1 * np.arange(n) / SR) > 0.7) * 0.15, 52.3, 63.0, 0.08, fi=1.0, fo=1.0)  # crickets at dusk
    add(pop(), w('n07', 'four'), 0.3); add(pop(), w('n07', 'five'), 0.3); add(clink(2637), L0('r01'), 0.3); add(clink(3136), L0('r01') + 0.15, 0.25)
    for k in range(40): add(pencil(0.1), L0('n08') + k * 0.11, 0.3)
    add(clink(2093), w('n08', 'hers'), 0.3); add(clink(2637), w('n08', 'hers') + 0.08, 0.25)
    bed(lambda n: band(n, 100, 1200, -0.6) * 0.3, 69.0, 80.4, 0.08)  # radiator/wind
    add(pop(), w('n09', 'seventeen'), 0.3)
    # ---- first bill ----
    add(rustle(0.8), L0('n10') + 0.4, 0.4)
    for word in ('twenty', 'tax', 'insurance', 'fee'): add(paper(), w('n11', word) - 0.1, 0.4); add(thud(80, 0.2, 0.6), w('n11', word), 0.3)
    add(boom(), L0('n12'), 0.4); add(heartbeat(), L0('m03') - 0.6, 0.35)
    # ---- interest ----
    add(riser(1.4), w('n13', 'thirty') - 0.2, 0.3); add(pop(), w('n13', 'four'), 0.35); add(boom(), w('n14', 'interest'), 0.35)
    for k in range(6): add(rustle(0.3), w('n14', 'never') + k * 0.3, 0.15)
    add(buzz(), w('n15', 'gone'), 0.25)
    # ---- storm ----
    bed(lambda n: rain(n), 136.4, 149.0, 0.3, fi=0.6, fo=1.2)
    for t in (136.9, 139.6, 141.0, 145.2): add(thunder(), t, 0.7, -0.2)
    for t in np.arange(142.0, 148.0, 0.9): add(drip(), t, 0.35, 0.2)
    add(drip(), 141.3, 0.4); add(boom(), w('n17', 'nine'), 0.35)
    bed(lambda n: rain(n) * 0.5, 149.0, 172.2, 0.08, fi=1.0, fo=1.5)
    add(beep(660, 0.12), w('n18', 'landlord'), 0.25); add(beep(440, 0.25), w('n18', 'landlord') + 0.2, 0.25)
    add(clink(1200), w('n19', 'emergency'), 0.3); add(swipe(), w('n19', 'credit') + 0.3, 0.5); add(beep(880, 0.15), w('n19', 'credit') + 1.0, 0.3)
    # ---- 3 AM nights ----
    for k in range(int((172.2 - 164.4) / 0.85)): add(heartbeat(), 164.4 + k * 0.85, 0.55)
    for k in range(7): add(tick(), 164.6 + k, 0.3, -0.4)
    add(boom(), w('n21', 'house'), 0.5); add(riser(1.0), w('n21', 'paycheck') - 1.0, 0.25)
    # ---- the other side ----
    add(beep(523, 0.1), L0('f03') - 0.6, 0.2); add(beep(523, 0.1), L0('f03') - 0.3, 0.2)
    add(door(), L0('n23') + 0.2, 0.3)
    for t in np.arange(L0('n23'), L0('n23') + 1.4, 0.35): add(step(), t, 0.25, 0.4)
    for k in range(6): add(clink(1400 + 100 * k), L0('n23') + 1.6 + k * 0.12, 0.15)
    add(sparkle(), w('n24', 'invested'), 0.3)
    for k in range(8): add(clink(2093 + 120 * k), w('n24', 'invested') + 0.5 + k * 0.8, 0.12)
    add(paper(), w('n25', 'thirty'), 0.35); add(door(), w('n25', 'left'), 0.25)
    for t in np.arange(w('n25', 'left'), w('n25', 'left') + 3.2, 0.42): add(step(), t, 0.25)
    bed(lambda n: band(n, 2500, 7000) * (np.sin(2 * np.pi * 5.0 * np.arange(n) / SR) > 0.9) * 0.1, 203.1, 216.3, 0.08, fi=1.0, fo=1.0)  # morning birds-ish
    # ---- truth / rules ----
    add(thud(120, 0.3, 0.6), w('n26', 'not'), 0.35); add(riser(1.4), w('n27', 'grow') - 0.6, 0.2)
    add(boom(), w('n28', 'dreams'), 0.3); add(swipe(), w('n28', 'dreams') + 0.5, 0.4); add(boom(), w('n28', 'numbers'), 0.4)
    for ln in ('n29', 'n30', 'n31', 'n32', 'n33'): add(thud(90, 0.25, 0.7), L0(ln), 0.3); add(piano(220.0, 1.5, 0.25), L0(ln))
    # ---- morning ----
    add(door(), w('n34', 'rooms'), 0.25); add(scissor(), w('n34', 'spending'), 0.45); add(kaching(), w('n34', 'credit') + 0.5, 0.3)
    for k in range(6): add(clink(1568 + 80 * k), w('n34', 'emergency') + k * 0.35, 0.2)
    bed(lambda n: band(n, 3000, 8000) * (np.sin(2 * np.pi * 4.0 * np.arange(n) / SR) > 0.92) * 0.12, 275.2, 298.6, 0.08, fi=1.0, fo=1.0)
    # ---- outro ----
    tl, ts = w('f05', 'like'), w('f05', 'subscribe')
    add(pop(), tl - 0.1, 0.4); add(click(), tl + 0.3, 0.8); add(sparkle(), tl + 0.3, 0.3)
    add(pop(), ts - 0.1, 0.4); add(click(), ts + 0.35, 0.8); add(bell(), ts + 0.6, 0.3)
    add(whoosh(0.5), 302.7, 0.3); add(piano(261.63, 3.0, 0.25), 303.3); add(piano(392, 3.0, 0.15), 303.35); add(piano(523.25, 3.0, 0.12), 303.4)

    # ---- music: dark score through the story, a warmer theme at the end; ducks under speech ----
    LIGHT = [(87.31, [174.61, 220.0, 261.63]), (130.81, [261.63, 329.63, 392.0]), (98.0, [196.0, 246.94, 293.66]), (110.0, [220.0, 261.63, 329.63])]
    secs = [(0.0, 15.4, lambda a, b: dark(a, b, 60, mel=False), 0.30), (15.4, 80.4, lambda a, b: dark(a, b, 70, LIGHT, drone=False), 0.26),
            (80.4, 179.6, lambda a, b: dark(a, b, 64), 0.30), (179.6, 216.3, lambda a, b: dark(a, b, 74, LIGHT, drone=False), 0.24),
            (216.3, 272.6, lambda a, b: dark(a, b, 66, mel=True), 0.24), (272.6, 298.6, lambda a, b: dark(a, b, 72, LIGHT, drone=False, octave=4.0), 0.26),
            (298.6, 309.6, theme, 0.30)]
    for a, b, fn, g in secs:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.32 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        fade = np.clip(np.minimum(t - a + 0.05, b - t) / 0.5, 0, 1); add(sc / (np.abs(sc).max() + 1e-9) * duck * fade, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close()
    print("raw mix", outp)

if __name__ == "__main__": main()
