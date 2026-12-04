#!/usr/bin/env python3
"""lottery-broke sound: synthesized SFX + upbeat score (numpy only), mixed under the aligned VO.
usage (from 02-videos/lottery-broke): python3 ../../00-setup/tools/lottery_audio.py <out_raw.wav>"""
import sys, os, json, re, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA  # resets A.N; we reset again below
import paycheck_audio as A
from paycheck_audio import SR, band, env, sine, pluck_note, piano, thud, pop, tick, key, beep, clink, pencil, paper, rustle, sizzle, load_wav
from coffee_audio import bell, step, scratch, boom, whoosh, coins, sparkle, score, theme

DUR = 152.0; N = int(SR * DUR)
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

def main():
    outp = sys.argv[1]
    vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ---- transitions ----
    for t in (16.9, 19.9, 40.4, 67.8, 88.0, 108.6, 121.0, 137.5, 144.1): add(whoosh(0.55), t - 0.3, 0.45)
    for t in (20.0, 40.5, 67.9, 88.1, 108.7): add(pop(), t + 0.05, 0.45); add(clink(1568), t + 0.1, 0.12)
    # ---- hook ----
    add(pop(), w('f01', 'larry'), 0.4)
    add(riser(0.8), w('f01', 'ten') - 0.8, 0.4); add(kaching(), w('f01', 'ten'), 0.45); add(sparkle(), w('f01', 'ten') + 0.1, 0.4)
    add(boom(), w('f01', 'jackpot'), 0.4); add(clap(), w('f01', 'jackpot') + 0.2, 0.4); add(clap(), w('f01', 'jackpot') + 0.45, 0.35, 0.4); add(clap(), w('f01', 'jackpot') + 0.7, 0.35, -0.4)
    for k in range(4): add(boing(), w('l01', 'rich') + k * 0.42, 0.25)
    add(scratch(), w('f02', 'two') - 0.25, 0.5); add(pop(), w('f02', 'selling'), 0.4); add(click(), w('f02', 'jet'), 0.6)
    for k in range(16): add(tick(), w('f02', 'lose') + 0.3 + k * 0.12, 0.25)
    add(stamp(), w('f02', 'fast'), 0.55); add(sadhorn(), w('l02', 'easy') + 0.2, 0.25)
    add(riser(0.9), 16.0, 0.4); add(boom(), 16.95, 0.45); add(sparkle(), 17.1, 0.35)
    # ---- reason 1 ----
    add(pop(), w('f03', 'one'), 0.4); add(pop(), w('f03', 'all'), 0.35)
    add(scissor(), w('f03', 'half') - 0.1, 0.5); add(whoosh(0.6), w('f03', 'half') + 0.3, 0.3); add(slide_down(), w('f03', 'half') + 0.4, 0.3)
    add(pop(), w('f03', 'five'), 0.45)
    add(stamp(), w('f04', 'taxes'), 0.5); add(chomp(), w('f04', 'bite') - 0.1, 0.6)
    for k in range(12): add(tick(), w('f04', 'closer') + k * 0.08, 0.25)
    add(A.ding(), w('f04', 'three'), 0.4); add(rustle(0.5), w('f04', 'spent'), 0.4); add(kaching(), w('f04', 'spent') + 0.4, 0.25)
    add(boing(), w('l03', 'wait'), 0.35); add(pop(), w('l03', 'math'), 0.35)
    # ---- reason 2 ----
    add(pop(), w('f05', 'two'), 0.4); add(riser(0.6), w('f05', 'house') - 0.6, 0.3); add(boom(), w('f05', 'house'), 0.35)
    add(engine(1.5, 1.6), w('f05', 'cars'), 0.3, -0.4); add(honk(), w('f05', 'cars') + 0.3, 0.25, 0.3); add(splash(), w('f05', 'boat'), 0.4)
    add(pop(), w('f05', 'price'), 0.4)
    add(pop(), w('f06', 'big'), 0.4)
    for word in ('property', 'insurance', 'repairs', 'pool'): add(whoosh(0.4), w('f06', word) - 0.15, 0.25); add(paper(), w('f06', word) + 0.25, 0.45); add(stamp(), w('f06', word) + 0.35, 0.3)
    for k in range(24): add(tick(), w('f06', 'twenty') + k * 0.09, 0.25)
    add(stamp(), w('f06', 'two', 1), 0.5); add(buzzer(), w('f06', 'two', 1) + 0.2, 0.3)
    add(pop(), w('f07', 'his'), 0.4)
    for k in range(5): add(paper(), w('f07', 'every') + k * 0.38, 0.3); add(clink(1046), w('f07', 'every') + k * 0.38, 0.15)
    add(pop(), w('f07', 'jackpot'), 0.4); add(stamp(), w('f07', 'once'), 0.5)
    # ---- reason 3 ----
    add(pop(), w('f08', 'three'), 0.4); add(doorbell(), w('f08', 'suddenly'), 0.45)
    for t in np.arange(w('f08', 'cousins'), w('f08', 'idea') + 0.6, 0.28): add(step(), t, 0.3, 0.4)
    add(llama(), w('f08', 'llama') + 0.2, 0.4, 0.5); add(sparkle(), w('l04', 'future'), 0.4)
    add(pop(), w('f09', 'yes'), 0.4); add(rustle(0.8), w('f09', 'hundred') - 0.2, 0.45); add(kaching(), w('f09', 'hundred'), 0.35)
    add(rustle(0.6), w('f09', 'fifty') - 0.2, 0.4); add(kaching(), w('f09', 'fifty'), 0.3)
    # ---- reason 4 ----
    add(pop(), w('f10', 'four'), 0.4)
    for i in range(3): add(chalk(), w('f10', 'nobody') + i * 0.4, 0.4); add(tick(), w('f10', 'nobody') + i * 0.4 + 0.3, 0.4)
    add(chalk(), w('f10', 'handle'), 0.45); add(buzzer(), w('f10', 'mountain'), 0.3)
    add(pop(), w('f10', 'researchers'), 0.4); add(stamp(), w('f10', 'wild'), 0.45)
    add(riser(0.9), w('f11', 'likely'), 0.3); add(pop(), w('f11', 'small'), 0.35); add(A.ding(), w('f11', 'winners', 1), 0.4)
    for k in range(10): add(tick(), w('f11', 'delayed') - 0.4 + k * 0.07, 0.3)
    add(stamp(), w('f11', 'delayed') + 0.2, 0.5)
    # ---- twist ----
    add(boom(), w('f12', 'twist'), 0.35)
    for k in range(4): add(step(), w('f12', 'pay') + k * 0.45, 0.45); add(clink(1046 * (1.12 ** k)), w('f12', 'pay') + k * 0.45 + 0.05, 0.2)
    for k in range(4): add(pop(), w('f12', 'earn') + k * 0.25, 0.3)
    add(stamp(), w('f12', 'still'), 0.5); add(sadhorn(), w('f12', 'broke') + 0.1, 0.25)
    add(sparkle(), w('f12', 'fancier'), 0.4); add(boing(), w('f12', 'fancier'), 0.3)
    # ---- smart ----
    add(pop(), w('f14', 'smart') - 0.2, 0.4)
    for word in ('quiet', 'wait', 'planner', 'debt', 'invest'): add(tick(), w('f14', word), 0.5); add(A.ding(), w('f14', word) + 0.3, 0.25)
    add(sparkle(), w('f14', 'slice'), 0.35); add(pop(), w('f14', 'slice'), 0.35)
    add(whoosh(0.5), 133.7, 0.3); add(coins(), w('f15', 'ten'), 0.35); add(sparkle(), w('f15', 'lifetime'), 0.45)
    # ---- joke ----
    add(rustle(0.4), w('l05', 'ticket'), 0.35); add(pop(), w('l05', 'ticket'), 0.3)
    add(buzzer(), w('f16', 'pass'), 0.2); add(pop(), w('f16', 'pass'), 0.4)
    for t in np.arange(w('f16', 'ends') + 0.25, 144.2, 0.27): add(step(), t, 0.35, 0.5)
    # ---- outro: like + subscribe, wordmark ----
    tl, ts = w('f13', 'like'), w('f13', 'subscribe')
    add(pop(), tl - 0.1, 0.45); add(click(), tl + 0.3, 0.8); add(sparkle(), tl + 0.3, 0.35)
    add(pop(), ts - 0.1, 0.45); add(click(), ts + 0.35, 0.8); add(bell(), ts + 0.6, 0.35)
    add(whoosh(0.5), 147.7, 0.4); add(piano(261.63, 2.5, 0.25), 148.1); add(piano(392, 2.5, 0.15), 148.15); add(piano(523.25, 2.5, 0.12), 148.2); add(sparkle(), 148.2, 0.3)

    # ---- music: short hook bed, main groove, ending theme; ducks under speech ----
    for a, b, fn, g in [(0.0, 16.9, lambda a, b: score(a, b, 120), 0.3), (16.9, 144.1, lambda a, b: score(a, b, 108), 0.3), (144.1, 151.5, theme, 0.32)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.32 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        fade = np.clip(np.minimum(t - a + 0.05, b - t) / 0.4, 0, 1); add(sc * duck * fade, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close()
    print("raw mix", outp)

if __name__ == "__main__": main()
