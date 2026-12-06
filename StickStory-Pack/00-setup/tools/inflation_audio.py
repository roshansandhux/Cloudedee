#!/usr/bin/env python3
"""inflation sound: synthesized SFX + upbeat score (numpy only), mixed under the aligned VO.
usage (from 02-videos/inflation): python3 ../../00-setup/tools/inflation_audio.py <out_raw.wav>"""
import sys, os, json, re, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA  # resets A.N; we reset again below
import paycheck_audio as A
from paycheck_audio import SR, band, env, sine, pluck_note, piano, thud, pop, tick, key, beep, clink, pencil, paper, rustle, sizzle, load_wav
from coffee_audio import bell, step, scratch, boom, whoosh, coins, sparkle, score, theme

DUR = 658.0; N = int(SR * DUR)
A.N = N; A.L = np.zeros(N); A.R = np.zeros(N)
add, bed = A.add, A.bed
rng = np.random.default_rng(7)
T = json.load(open("timing.json")); START = {k: t for k, t, d, _ in T}
WD = {k: json.load(open(f"vo/trim/{k}.json")) for k in START}
nm = lambda x: re.sub(r"[^a-z0-9-]", "", x.lower())
def w(l, word, n=0):
    m = [x for x in WD[l] if nm(x["word"]) == nm(word)]
    if not m: raise SystemExit(f"missing {l} {word}: " + " ".join(x["word"] for x in WD[l]))
    return START[l] + m[min(n, len(m) - 1)]["start"]

def kaching():
    out = np.zeros(int(1.4 * SR)); b = bell()[: len(out)]; out[: len(b)] += b * 0.8
    c = coins()[: int(0.9 * SR)] * 0.6; i = int(0.12 * SR); out[i:i + len(c)] += c[: len(out) - i]; return out
def alarm(d=1.4):
    out = np.zeros(int(d * SR))
    for k in range(int(d / 0.18)):
        s = beep(2093 if k % 2 == 0 else 1760, 0.09); i = int(k * 0.18 * SR); out[i:i + len(s)] += s[: len(out) - i]
    return out
def boing():
    n = int(0.5 * SR); t = np.arange(n) / SR; f = 180 + 260 * np.exp(-t * 5) * (1 + 0.3 * np.sin(2 * np.pi * 14 * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, d=0.18) * 0.6
def buzzer():
    n = int(0.45 * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 110 * t)) * 0.25 * env(n, 0.005, d=0.3) + np.sign(np.sin(2 * np.pi * 116 * t)) * 0.2 * env(n, 0.005, d=0.3)
def stamp(): return thud(90, 0.3, 0.9) + np.pad(band(int(0.08 * SR), 300, 4000) * env(int(0.08 * SR), 0.001, d=0.02) * 0.5, (0, int(0.22 * SR)))
def snore(d=2.6):
    n = int(d * SR); t = np.arange(n) / SR; a = np.clip(np.sin(2 * np.pi * t / 1.3), 0, 1) ** 2
    return band(n, 80, 500, -0.6) * a * (0.6 + 0.4 * np.sin(2 * np.pi * 32 * t)) * 0.5
def click(): return np.pad(band(int(0.02 * SR), 2000, 9000) * env(int(0.02 * SR), 0.0005, d=0.004) * 0.9, (0, int(0.05 * SR)))
def clap(): n = int(0.18 * SR); return band(n, 700, 6000) * env(n, 0.001, d=0.04) * 0.9
def honk():
    n = int(0.5 * SR); t = np.arange(n) / SR; s = sum(np.sign(np.sin(2 * np.pi * f * t)) for f in (392, 494)) * 0.12
    return s * env(n, 0.01, d=0.4)
def riser(d=1.0):
    n = int(d * SR); t = np.arange(n) / SR; return band(n, 800, 9000) * (t / d) ** 2 * 0.4 + np.sin(2 * np.pi * np.cumsum(300 + 900 * t / d) / SR) * (t / d) ** 2 * 0.1

def engine(d=2.0, rev=1.0):
    n = int(d * SR); t = np.arange(n) / SR; f = 38 + 30 * rev * np.clip(t / d * 1.6, 0, 1)
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.sign(np.sin(ph)) * 0.18 + np.sin(2 * ph) * 0.2
    return (s + band(n, 60, 400) * 0.15) * env(n, 0.15, d=0.5)
def sadhorn():
    out = np.zeros(int(1.6 * SR))
    for i, f in enumerate((392, 370, 349, 311)):
        n = int((0.6 if i == 3 else 0.3) * SR); t = np.arange(n) / SR; v = 1 + (0.02 * np.sin(2 * np.pi * 6 * t) if i == 3 else 0)
        s = sum(np.sin(2 * np.pi * f * h * v * t) / h for h in (1, 2, 3, 4)) * 0.2 * env(n, 0.02, d=0.12); j = int(i * 0.32 * SR); out[j:j + n] += s[: len(out) - j]
    return out
def slide_down():
    n = int(0.6 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t * 3) + 120) / SR) * env(n, 0.01, d=0.2) * 0.35
def crickets(d=3.0):
    n = int(d * SR); t = np.arange(n) / SR; g = (np.sin(2 * np.pi * 2.2 * t) > 0.3) * (np.sin(2 * np.pi * 30 * t) > 0)
    return np.sin(2 * np.pi * 4300 * t) * g * env(n, 0.3, d=0.6) * 0.25
def gulp_pump():
    n = int(0.8 * SR); return band(n, 200, 1500) * env(n, 0.05, d=0.3) * 0.4

def scissor():
    out = np.zeros(int(0.7 * SR))
    for k in range(3): n = int(0.06 * SR); x = band(n, 2500, 9000) * env(n, 0.001, d=0.03) * 0.7; j = int(k * 0.18 * SR); out[j:j + n] += x
    return out
def chomp():
    n = int(0.35 * SR); return np.concatenate([thud(120, 0.12, 0.9)[: int(0.12 * SR)], band(int(0.23 * SR), 300, 3000) * env(int(0.23 * SR), 0.002, d=0.06) * 0.6])
def splash():
    n = int(1.0 * SR); t = np.arange(n) / SR; return band(n, 400, 7000) * np.exp(-t * 4) * (1 - np.exp(-t * 60)) * 0.6
def doorbell():
    out = np.zeros(int(1.4 * SR)); a = piano(659.25, 0.9, 0.5); b = piano(523.25, 1.0, 0.5)
    out[: len(a)] += a[: len(out)]; j = int(0.45 * SR); out[j:j + len(b)] += b[: len(out) - j]; return out
def llama():
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 520 + 140 * np.sin(2 * np.pi * 9 * t) - 120 * t
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 30 * t)) * env(n, 0.03, d=0.25) * 0.4
def chalk():
    n = int(0.3 * SR); return band(n, 1500, 7000) * env(n, 0.01, d=0.1) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 40 * np.arange(n) / SR))) * 0.35

def L0(l): return START[l]

def main():
    outp = sys.argv[1]
    vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ---- shot transitions + chapter cards ----
    for t in (13.7, 25.9, 47.6, 75.2, 94.4, 159.4, 188.8, 218.0, 247.5, 256.3, 268.2, 295.0, 313.0, 352.0, 384.5, 411.0, 446.0, 486.0, 515.5, 542.5, 610.6, 621.4, 640.6, 647.2): add(whoosh(0.5), t - 0.3, 0.32)
    for a in (120.3, 199.2, 281.0, 332.2, 418.6, 496.6, 550.1, 594.9):
        add(whoosh(0.6), a - 0.3, 0.4); add(boom(), a + 0.1, 0.25); add(piano(523.25, 1.6, 0.18), a + 0.35); add(piano(659.25, 1.6, 0.14), a + 0.45); add(piano(783.99, 1.6, 0.12), a + 0.55); add(whoosh(0.5), a + 2.4, 0.3)
    add(riser(1.0), 42.4, 0.4); add(boom(), 43.35, 0.5); add(sparkle(), 43.5, 0.4); add(piano(392, 2.5, 0.2), 43.9); add(piano(523.25, 2.5, 0.15), 44.0)
    # ---- cold open ----
    add(rustle(0.8), w('n01', 'amazing'), 0.45); add(sparkle(), w('f01', 'twenty'), 0.45); add(kaching(), w('f01', 'twenty') + 0.2, 0.3)
    for word in ('pizza', 'movie', 'popcorn'): add(pop(), w('f01', word), 0.4)
    add(sparkle(), w('f01', 'king'), 0.4); add(tick(), w('f01', 'king'), 0.3)
    for t in np.arange(13.8, 15.6, 0.22): add(step(), t, 0.35, -0.3)
    add(doorbell(), 15.4, 0.25); add(beep(1200, 0.12), w('k01', 'twenty'), 0.3)
    add(scratch(), w('f02', 'one') - 0.1, 0.5); add(pop(), w('f02', 'twelve'), 0.35)
    for t in np.arange(26.0, 31.3, 0.3): add(step(), t, 0.25, 0.2)
    add(crickets(5.0), 26.0, 0.12); add(pop(), w('f03', 'wait'), 0.35); add(chomp(), w('n04', 'quieter'), 0.4); add(chomp(), w('n04', 'quieter') + 0.9, 0.35)
    add(whoosh(0.8), w('n04', 'wallet') - 0.3, 0.3); add(stamp(), w('n04', 'inflation'), 0.55); add(boom(), w('n04', 'inflation'), 0.3)
    # ---- ch1 ----
    for t in np.arange(47.7, 50.4, 0.27): add(step(), t, 0.3, 0.4)
    for word in ('bread', 'movie', 'gas'): add(pop(), w('g01', word), 0.35); add(clink(2093), w('g01', word) + 0.05, 0.15)
    add(boing(), w('f04', 'sticker'), 0.3); add(pop(), w('g02', 'same'), 0.4); add(pop(), w('g02', 'same') + 0.2, 0.35); add(slide_down(), w('g02', 'weaker'), 0.35)
    add(pop(), L0('n06') + 0.3, 0.35); add(slide_down(), w('n06', 'less'), 0.3)
    for k in range(40): add(tick(), w('n07', 'stacks') - 2.5 + k * 0.1, 0.18)
    add(stamp(), w('n07', 'stacks'), 0.45); add(chalk(), w('g03', 'seventy'), 0.4); add(chalk(), w('g03', 'twenty'), 0.4); add(A.ding(), w('g03', 'double'), 0.4)
    add(pop(), L0('f05'), 0.35); add(kaching(), w('f05', 'eighty'), 0.35); add(boing(), L0('g16') + 1.0, 0.2)
    # ---- ch2 island ----
    bed(lambda n: band(n, 200, 1200) * 0.3, 122.6, 159.4, 0.08)
    for k in range(10): add(pop(), w('n08', 'coconuts') + k * 0.08, 0.15)
    for k in range(10): add(clink(2349), w('n08', 'coins') + k * 0.06, 0.12)
    add(sparkle(), L0('n09') + 0.5, 0.35); add(engine(1.6, 2.0), w('y01', 'make'), 0.18)
    for k in range(10): add(clink(2637), w('y01', 'make') + 0.2 + k * 0.16, 0.18)
    for k in range(8): add(pop(), w('n10', 'wants') - 0.4 + k * 0.1, 0.2)
    add(stamp(), w('n11', 'two'), 0.45); add(sadhorn(), w('y02', 'richer'), 0.25)
    add(pop(), L0('n12') + 0.6, 0.35); add(whoosh(0.8), w('n12', 'chasing'), 0.3)
    add(boom(), w('n13', 'storm'), 0.4); bed(lambda n: band(n, 300, 5000) * 0.5, w('n13', 'storm'), L0('n14') - 0.3, 0.12); add(whoosh(1.2), w('n13', 'half'), 0.4)
    for word in ('money', 'workers', 'shipping', 'materials'): add(pop(), w('n14', word), 0.35)
    add(kaching(), w('n14', 'tag'), 0.35)
    add(riser(0.8), w('n15', 'lot') - 0.2, 0.3); add(buzzer(), w('n15', 'disaster'), 0.3)
    # ---- ch3 Maya ----
    add(pop(), w('n16', 'jar'), 0.4); add(clink(1568), w('n16', 'bed'), 0.25); add(sparkle(), w('m01', 'dream'), 0.35)
    for t in np.arange(w('f06', 'maya') - 0.5, w('f06', 'maya') + 0.4, 0.22): add(step(), t, 0.3, 0.4)
    for k in range(10): add(tick(), w('n17', 'ten', 2) - 0.6 + k * 0.2, 0.3)
    add(stamp(), w('n17', 'thirteen'), 0.45); add(pop(), L0('n18') + 0.3, 0.35); add(stamp(), w('n18', 'missing'), 0.35); add(slide_down(), w('n18', 'quarters'), 0.3)
    add(boing(), L0('m02'), 0.25); add(A.ding(), L0('f07') + 1.5, 0.3)
    add(pop(), L0('n19') + 0.3, 0.35); add(beep(880, 0.1), w('n19', 'same'), 0.3); add(slide_down(), w('n19', 'less'), 0.3)
    add(stamp(), w('n20', 'twenty'), 0.4); add(kaching(), w('n20', 'nine'), 0.35)
    for word in ('groceries', 'rent', 'gas'): add(pop(), w('n20', word), 0.35)
    add(rustle(0.8), w('n21', 'bill') - 0.5, 0.4); add(boom(), w('n21', 'bill'), 0.3); add(sadhorn(), w('n21', 'bus') + 0.3, 0.25)
    add(stamp(), w('m03', 'fired'), 0.55)
    # ---- ch4 shrink ----
    add(creak := click(), w('n42', 'drawer'), 0.6); add(rustle(0.6), L0('f17') - 0.2, 0.4); add(slide_down(), w('f17', 'air'), 0.35)
    add(stamp(), w('n43', 'shrinkflation'), 0.5)
    for word in ('chips', 'candy', 'toilet'): add(slide_down(), w('n43', word), 0.3)
    add(boing(), L0('m07') + 0.8, 0.3); add(pop(), w('n44', 'ounce'), 0.4); add(pop(), w('n44', 'ounce') + 0.4, 0.4); add(stamp(), w('n44', 'ounce') + 0.9, 0.4)
    for k in range(41): add(chomp() * 0.4, L0('f18') + 0.8 + k / 9, 0.12)
    add(chomp(), w('n45', 'rest'), 0.45); add(chomp(), w('n45', 'rest') + 0.25, 0.4)
    # ---- ch5 race ----
    add(pop(), w('n22', 'fifty'), 0.35); add(A.ding(), w('g05', 'runner') - 0.1, 0.3)
    for t in np.arange(w('g05', 'runner'), 352.0, 0.28): add(step(), t, 0.22)
    for t in np.arange(352.2, 384.4, 0.3): add(step(), t, 0.18, -0.3)
    add(sadhorn(), w('n23', 'passes'), 0.25)
    for word, ln in (('one', 'n23'), ('two', 'n24'), ('three', 'n25'), ('four', 'n26')): add(pop(), w(ln, word), 0.4)
    add(A.ding(), w('n25', 'emergency'), 0.3)
    add(pop(), w('g06', 'piece'), 0.4); add(riser(0.8), w('g06', 'grow') - 0.3, 0.3)
    add(riser(1.2), L0('n27'), 0.3); add(kaching(), w('n27', 'ten'), 0.35); add(A.ding(), w('n27', 'seven'), 0.35)
    for t in np.arange(411.1, w('g07', 'trips'), 0.18): add(step(), t, 0.25)
    add(thud(90, 0.4, 0.9), w('g07', 'trips') + 0.1, 0.55); add(boing(), w('g07', 'trips') + 0.2, 0.3)
    # ---- ch6 crash ----
    add(beep(660, 0.2), L0('n28') + 0.5, 0.25); add(boom(), w('n28', 'crashed'), 0.45); add(slide_down(), w('n28', 'crashed') + 0.2, 0.4)
    for k in range(6): add(beep(440, 0.1), w('n29', 'half') + k * 0.25, 0.2)
    add(stamp(), w('n29', 'half') + 0.8, 0.4); add(buzzer(), w('g08', 'bottom'), 0.25)
    add(pop(), w('n30', 'nothing'), 0.4)
    for k in range(6): add(clink(1568), w('n30', 'month') - 0.3 + k / 4, 0.18)
    add(riser(1.5), w('n31', 'back') - 1, 0.3); add(A.ding(), w('n31', 'back') + 0.5, 0.35); add(kaching(), w('n46', 'sale'), 0.35)
    add(clap(), w('g15', 'cart'), 0.3); add(rustle(1.0), w('g15', 'cart'), 0.3); add(sparkle(), w('g09', 'patience'), 0.4); add(stamp(), w('g09', 'panic'), 0.4)
    add(pop(), w('n32', 'soon'), 0.4); add(pop(), w('n32', 'many'), 0.4); add(stamp(), w('n32', 'bad'), 0.45)
    # ---- ch7 pay ----
    add(paper(), L0('f09'), 0.4); add(pop(), w('f09', 'two'), 0.35); add(pop(), w('f10', 'four'), 0.35); add(stamp(), w('g11', 'cut'), 0.55); add(sadhorn(), w('g11', 'cut') + 0.4, 0.2)
    add(pop(), L0('n34') + 0.5, 0.3); add(pop(), L0('n34') + 1.2, 0.3); add(slide_down(), L0('n34') + 2, 0.3); add(sparkle(), w('n34', 'skills'), 0.35)
    add(pop(), w('n35', 'fixed'), 0.4); add(riser(1.2), w('n35', 'income'), 0.25); add(stamp(), w('n35', 'easier'), 0.4)
    add(boing(), w('f11', 'villain'), 0.25)
    # ---- ch8 plan ----
    add(pencil(0.6), L0('n36') + 0.6, 0.35)
    for ln in ('f12', 'm04', 'f13', 'm05', 'f14'): add(pencil(0.4), L0(ln), 0.35); add(tick(), L0(ln) + 0.4, 0.45); add(A.ding(), L0(ln) + 0.45, 0.2)
    add(sparkle(), L0('n37') + 0.4, 0.35)
    # ---- epilogue ----
    add(clap(), w('n38', 'cash'), 0.4); add(clap(), w('n38', 'cash') + 0.25, 0.35, 0.4); add(kaching(), w('n38', 'cash'), 0.35); add(stamp(), w('n38', 'kept'), 0.45)
    add(engine(1.6, 1.2), L0('m06') + 0.2, 0.2)
    add(riser(1.0), L0('n39'), 0.25)
    for word, n in (('twice', 0), ('twice', 1)): add(buzzer(), w('n39', word, n), 0.25); add(stamp(), w('n39', word, n) + 0.8, 0.35)
    add(kaching(), w('n39', 'today'), 0.4); add(sparkle(), w('n40', 'bill'), 0.45); add(piano(783.99, 1.5, 0.15), w('n40', 'bill') + 0.1)
    for t in np.arange(L0('n41'), w('n41', 'faster') + 1.5, 0.25): add(step(), t, 0.2)
    add(sparkle(), w('n41', 'faster'), 0.4); add(doorbell(), 640.9, 0.25); add(laugh := pop(), w('g14', 'index'), 0.35)
    # ---- outro ----
    tl, ts = w('f16', 'like'), w('f16', 'subscribe')
    add(pop(), tl - 0.1, 0.45); add(click(), tl + 0.3, 0.8); add(sparkle(), tl + 0.3, 0.35)
    add(pop(), ts - 0.1, 0.45); add(click(), ts + 0.35, 0.8); add(bell(), ts + 0.6, 0.35)
    add(whoosh(0.5), 650.7, 0.4); add(piano(261.63, 2.5, 0.25), 651.3); add(piano(392, 2.5, 0.15), 651.35); add(piano(523.25, 2.5, 0.12), 651.4); add(sparkle(), 651.4, 0.3)

    # ---- music: short hook bed, main groove, ending theme; ducks under speech ----
    for a, b, fn, g in [(0.0, 43.3, lambda a, b: score(a, b, 96), 0.26), (43.3, 647.2, lambda a, b: score(a, b, 100), 0.28), (647.2, 657.5, theme, 0.32)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.32 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        fade = np.clip(np.minimum(t - a + 0.05, b - t) / 0.4, 0, 1); add(sc * duck * fade, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close()
    print("raw mix", outp)

if __name__ == "__main__": main()
