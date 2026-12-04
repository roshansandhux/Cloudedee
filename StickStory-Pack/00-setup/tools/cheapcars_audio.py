#!/usr/bin/env python3
"""cheap-cars sound: synthesized SFX + upbeat score (numpy only), mixed under the aligned VO.
usage (from 02-videos/cheap-cars): python3 ../../00-setup/tools/cheapcars_audio.py <out_raw.wav>"""
import sys, os, json, re, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA  # resets A.N; we reset again below
import paycheck_audio as A
from paycheck_audio import SR, band, env, sine, pluck_note, piano, thud, pop, tick, key, beep, clink, pencil, paper, rustle, sizzle, load_wav
from coffee_audio import bell, step, scratch, boom, whoosh, coins, sparkle, score, theme

DUR = 178.0; N = int(SR * DUR)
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

def main():
    outp = sys.argv[1]
    vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ---- transitions ----
    for t in (17.3, 20.3, 59.5, 81.5, 101.5, 121.9, 138.9, 155.2, 164.8, 170.3): add(whoosh(0.55), t - 0.3, 0.45)
    for t in (20.4, 59.6, 81.6, 101.6, 122.0): add(pop(), t + 0.05, 0.45); add(clink(1568), t + 0.1, 0.12)
    # ---- hook ----
    add(engine(3.0), 0.3, 0.3, -0.3); add(clink(900), w('f01', 'dent'), 0.4); add(thud(150, 0.2, 0.6), w('f01', 'dent'), 0.3)
    add(scratch(), w('f01', 'millionaire') - 0.2, 0.5); add(sparkle(), w('f01', 'millionaire'), 0.45); add(kaching(), w('f01', 'millionaire') + 0.3, 0.35)
    add(engine(2.5, 1.6), w('f02', 'friend') - 0.3, 0.3, 0.3); add(kaching(), w('f02', 'sixty'), 0.4); add(pop(), w('f02', 'sixty'), 0.35)
    add(sadhorn(), w('f02', 'lunch'), 0.3); add(pop(), w('f02', 'going'), 0.35)
    add(riser(0.9), 16.4, 0.4); add(boom(), 17.35, 0.45); add(sparkle(), 17.5, 0.35)
    # ---- reason 1: value drops ----
    add(pop(), w('f03', 'one'), 0.4); add(engine(2.0, 1.3), w('f03', 'drive') - 0.2, 0.3)
    add(stamp(), w('f03', 'fifth'), 0.45); add(slide_down(), w('f03', 'fifth') + 0.2, 0.35)
    add(kaching(), w('f04', 'twelve'), 0.3); add(whoosh(0.8), w('f04', 'gone') - 0.3, 0.4); add(stamp(), w('f04', 'gone'), 0.5)
    add(pop(), w('f04', 'half'), 0.4); add(slide_down(), w('f04', 'half'), 0.3)
    add(pop(), w('p01', 'hit'), 0.4)
    add(pop(), w('f05', 'used'), 0.4); add(kaching(), w('f05', 'six'), 0.3); add(A.ding(), w('f05', 'four'), 0.4); add(pop(), w('f05', 'barely'), 0.35)
    for k in range(18): add(tick(), w('f14', 'over') + k * 0.09, 0.25, -0.4)
    add(stamp(), w('f14', 'thirty'), 0.5); add(buzzer(), w('f14', 'thirty') + 0.1, 0.3)
    add(A.ding(), w('f14', 'two'), 0.45); add(sparkle(), w('f14', 'two'), 0.35)
    # ---- reason 2: payment ----
    add(pop(), w('f06', 'two'), 0.4); add(paper(), w('f06', 'payment'), 0.4)
    add(kaching(), w('f06', 'twenty'), 0.3); add(pop(), w('f06', 'month'), 0.35); add(stamp(), w('f06', 'six', 1), 0.5)
    for k in range(6): add(tick(), w('f06', 'six', 1) + 0.3 + k * 0.12, 0.3)
    add(boing(), w('j01', 'only'), 0.35)
    add(riser(0.7), w('f07', 'interest') - 0.4, 0.35)
    for k in range(22): add(tick(), w('f07', 'really') + k * 0.07, 0.25)
    add(stamp(), w('f07', 'seventy'), 0.55); add(boom(), w('f07', 'seventy'), 0.25)
    add(pop(), w('f07', 'insurance'), 0.4); add(gulp_pump(), w('f07', 'gas') - 0.2, 0.4)
    # ---- reason 3: invest ----
    add(pop(), w('f08', 'three'), 0.4); add(boom(), w('f08', 'big'), 0.35)
    for k in range(6): add(coins(), w('f08', 'invested') + k * 0.5, 0.15, -0.5 + k * 0.2)
    for k in range(30): add(tick(), w('f08', 'six') + k * 0.08, 0.22)
    add(riser(0.9), w('f08', 'eighty') - 0.9, 0.4); add(kaching(), w('f08', 'eighty'), 0.45); add(sparkle(), w('f08', 'eighty') + 0.2, 0.4)
    add(sparkle(), w('f09', 'growing'), 0.35); add(slide_down(), w('f09', 'shrinking'), 0.35)
    add(whoosh(0.5), w('p02', 'car') - 0.3, 0.3); add(A.ding(), w('p02', 'further'), 0.35)
    # ---- reason 4: costs ----
    add(pop(), w('f15', 'four'), 0.4)
    for i, word in enumerate(('insurance', 'repairs', 'tires')): add(pop(), w('f15', word), 0.4, -0.4 + i * 0.4); add(kaching(), w('f15', word) + 0.1, 0.2)
    add(clink(700), w('f15', 'repairs') + 0.3, 0.3)
    add(stamp(), w('f15', 'nine'), 0.5)
    add(scratch(), w('j03', 'nine') - 0.1, 0.45); add(buzzer(), w('j03', 'tires'), 0.3)
    add(A.ding(), w('f16', 'three'), 0.45); add(sparkle(), w('f16', 'three'), 0.3)
    # ---- twist ----
    add(boom(), 122.0, 0.3); add(pop(), w('f10', 'look'), 0.45); add(pop(), w('f10', 'rich', 1), 0.45)
    add(pop(), w('f10', 'bank'), 0.4); add(pop(), w('f10', 'bank') + 0.3, 0.4); add(thud(80, 0.5, 0.9), w('f10', 'bank') + 0.6, 0.45)
    add(pop(), w('f10', 'people', 1), 0.4)
    for k in range(8): add(rustle(0.2), w('f10', 'spend') + k * 0.12, 0.12)
    add(stamp(), w('f10', 'spend') + 1.4, 0.4)
    add(crickets(4.0), w('p03', 'quietest') - 0.6, 0.18); add(sparkle(), w('p03', 'loudest'), 0.45); add(coins(), w('p03', 'loudest') + 0.2, 0.35)
    # ---- 6 years later ----
    add(riser(0.8), 138.4, 0.35); add(stamp(), 139.5, 0.4)
    for k in range(20): add(tick(), w('f17', 'six') + k * 0.06, 0.22)
    add(pop(), w('f17', 'owns'), 0.4); add(stamp(), w('f17', 'twenty'), 0.4); add(slide_down(), w('f17', 'twenty') + 0.2, 0.3)
    add(pop(), w('f17', 'cheap'), 0.4); add(kaching(), w('f17', 'eighty'), 0.45); add(sparkle(), w('f17', 'eighty') + 0.2, 0.4)
    add(A.ding(), w('f17', 'still'), 0.35)
    # ---- rule ----
    for i, word in enumerate(('reliable', 'keep', 'showing')): add(stamp(), w('f11', word), 0.45); add(A.ding(), w('f11', word) + 0.15, 0.25)
    add(sparkle(), w('f11', 'showing') + 0.3, 0.35)
    # ---- joke ----
    add(honk(), w('j02', 'ride'), 0.35); add(engine(2.4, 1.4), w('j02', 'ride') + 0.4, 0.3)
    add(pop(), w('f12', 'worth'), 0.4); add(sadhorn(), w('f12', 'something') + 0.4, 0.25)
    # ---- outro: like + subscribe, wordmark ----
    tl, ts = w('f13', 'like'), w('f13', 'subscribe')
    add(pop(), tl - 0.1, 0.45); add(click(), tl + 0.3, 0.8); add(sparkle(), tl + 0.3, 0.35)
    add(pop(), ts - 0.1, 0.45); add(click(), ts + 0.35, 0.8); add(bell(), ts + 0.6, 0.35)
    add(whoosh(0.5), 173.7, 0.4); add(piano(261.63, 2.5, 0.25), 174.1); add(piano(392, 2.5, 0.15), 174.15); add(piano(523.25, 2.5, 0.12), 174.2); add(sparkle(), 174.2, 0.3)

    # ---- music: short hook bed, main groove, ending theme; ducks under speech ----
    for a, b, fn, g in [(17.3, 170.3, lambda a, b: score(a, b, 108), 0.22), (170.3, 177.5, theme, 0.3)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.5 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        add(sc * duck, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close()
    print("raw mix", outp)

if __name__ == "__main__": main()
