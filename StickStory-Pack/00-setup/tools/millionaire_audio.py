#!/usr/bin/env python3
"""millionaire-50 sound: synthesized SFX + upbeat score (numpy only), mixed under the aligned VO.
usage (from 02-videos/millionaire-50): python3 ../../00-setup/tools/millionaire_audio.py <out_raw.wav>"""
import sys, os, json, re, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import coffee_audio as CA  # resets A.N; we reset again below
import paycheck_audio as A
from paycheck_audio import SR, band, env, sine, pluck_note, piano, thud, pop, tick, key, beep, clink, pencil, paper, rustle, sizzle, load_wav
from coffee_audio import bell, step, scratch, boom, whoosh, coins, sparkle, score, theme

DUR = 185.0; N = int(SR * DUR)
A.N = N; A.L = np.zeros(N); A.R = np.zeros(N)
add, bed = A.add, A.bed
rng = np.random.default_rng(7)
T = json.load(open("timing.json")); START = {k: t for k, t, d, _ in T}
WD = {k: json.load(open(f"vo/trim/{k}.json")) for k in START}
nm = lambda x: re.sub(r"[^a-z0-9-]", "", x.lower())
def w(l, word, n=0):
    m = [x for x in WD[l] if nm(x["word"]) == nm(word)]; return START[l] + m[min(n, len(m) - 1)]["start"]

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

def main():
    outp = sys.argv[1]
    vo = np.zeros(N); spans = []
    for k, t, d, _ in T:
        x = load_wav(f"vo/trim/{k}.wav"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ---- transitions ----
    for t in (13.75, 19.4, 41.3, 51.8, 76.9, 96.5, 116.3, 131.8, 174.3): add(whoosh(0.55), t - 0.3, 0.45)
    for t in (19.5, 41.4, 51.9, 77.0, 96.6, 116.4, 131.9): add(pop(), t + 0.05, 0.45); add(clink(1568), t + 0.1, 0.12)
    # ---- hook ----
    add(A.ding(), 0.9, 0.35)
    tSo = w("f01", "so"); add(riser(0.6), tSo - 0.6, 0.5); add(sparkle(), tSo, 0.45); add(coins(), tSo + 0.3, 0.35); add(kaching(), tSo + 1.4, 0.25)
    tMy = w("f01", "my"); add(scratch(), tMy - 0.2, 0.55); add(pop(), w("f01", "budget"), 0.4); add(kaching(), w("f01", "fifty"), 0.45); add(clink(2600), tMy + 0.5, 0.25)
    add(boom(), 10.45, 0.5); add(sparkle(), 10.8, 0.4); add(stamp(), 11.45, 0.6); add(coins(), 10.6, 0.3)
    for t in (w("f02", "spoiler"), w("f02", "spoiler") + 0.3, w("f02", "caviar"), w("f02", "costs") - 0.2): add(pop(), t, 0.4)
    # ---- day 1 ----
    t5 = w("f03", "five"); add(alarm(1.4), t5, 0.35, 0.3); add(boing(), t5 + 0.35, 0.5); add(sparkle(), t5 + 0.55, 0.4); add(pop(), t5, 0.3)
    add(A.ding(), w("f03", "cost"), 0.4)
    tBy = w("f04", "by"); add(snore(2.8), tBy + 0.1, 0.35); add(pop(), w("f04", "two"), 0.4)
    for k in range(18): add(key(), tBy + 0.2 + k * 0.11, 0.25, 0.4)
    tL = w("f04", "lesson")
    for k in range(20): add(A.swipe(), tL + 0.1 + k * 0.22, 0.12, -0.5)
    add(pop(), w("f04", "waking"), 0.4); add(stamp(), w("f04", "useless"), 0.6); add(pop(), w("f04", "first"), 0.4)
    for i in range(3): add(pencil(0.35), w("f04", "planned") + i * 0.45, 0.4); add(tick(), w("f04", "planned") + i * 0.45 + 0.35, 0.5)
    add(A.ding(), w("f04", "ten"), 0.4)
    # ---- day 2 ----
    for t in np.arange(41.45, 43.6, 0.27): add(step(), t, 0.4, -0.3)
    for i in range(3): add(pop(), w("f05", "expensive") + i * 0.15, 0.35)
    add(buzzer(), w("f05", "wrong"), 0.4); add(stamp(), w("f05", "wrong"), 0.4)
    add(sparkle(), w("f05", "library"), 0.4); add(stamp(), w("f05", "free"), 0.5)
    for i in range(3): add(thud(160, 0.2, 0.7), w("f05", "three") + i * 0.35 + 0.28, 0.5)
    add(A.ding(), w("f05", "zero"), 0.4)
    # ---- day 3 ----
    for k in range(14): add(tick(), w("f06", "line") - 0.3 + k * 0.1, 0.3, -0.3)
    add(pop(), w("f06", "sixty-four"), 0.45); add(boom(), w("f06", "sixty-four"), 0.25)
    for t in (w("f06", "gym"), w("f06", "streaming"), w("f06", "streaming") + 0.35, w("f06", "cloud")): add(beep(880, 0.1), t, 0.3)
    for i in range(3): add(pop(), w("f06", "photos") + i * 0.18, 0.3)
    add(pop(), w("f07", "that's"), 0.4)
    for k in range(14): add(tick(), w("f07", "hundred") + k * 0.1, 0.3)
    add(whoosh(1.2), w("f07", "gone") - 0.6, 0.45); add(stamp(), w("f07", "gone"), 0.5)
    for i in range(4): add(stamp(), w("f07", "canceled") + i * 0.25, 0.45, -0.5 + i * 0.33)
    add(pop(), w("f07", "three"), 0.4); add(kaching(), w("f07", "three") + 0.1, 0.3)
    # ---- day 4 ----
    add(pop(), w("f08", "cook"), 0.4); add(beep(523, 0.15), w("f08", "fifteen"), 0.3)
    add(thud(120, 0.3, 0.9), w("f08", "twenty-two") + 0.1, 0.55); add(paper(), w("f08", "twenty-two"), 0.35); add(kaching(), w("f08", "twenty-two") + 0.2, 0.3)
    bed(sizzle, w("f08", "so"), w("f09", "that's") - 0.1, 0.12)
    for i in range(5): add(pop(), w("f08", "five") + i * 0.12, 0.3, -0.4 + i * 0.2)
    add(pop(), w("f08", "four"), 0.4)
    add(whoosh(0.6), w("f09", "that's"), 0.3); add(pop(), w("f09", "ten"), 0.4)
    add(riser(0.8), w("f09", "two") - 0.8, 0.4); add(coins(), w("f09", "two"), 0.45); add(kaching(), w("f09", "two") + 1.2, 0.35)
    # ---- day 5 ----
    add(pop(), w("f10", "thirty"), 0.4); add(kaching(), w("f10", "three"), 0.35)
    for k in range(29): add(tick(), w("f10", "thirty", 1) + k * 0.05, 0.25)
    add(pop(), w("f10", "want"), 0.4); add(pop(), w("f10", "need"), 0.4)
    add(click(), w("f10", "cart"), 0.7); add(A.ding(), w("f10", "cart") + 0.1, 0.3)
    for t in np.arange(w("f10", "walked"), w("f10", "walked") + 1.6, 0.23): add(step(), t, 0.4, 0.4)
    add(stamp(), w("f11", "day") + 0.1, 0.45)
    # ---- day 6 ----
    add(pop(), 116.4, 0.35); add(whoosh(0.6), w("f12", "first") - 0.2, 0.3); add(pop(), w("f12", "first"), 0.35)
    for i in range(3): add(whoosh(0.4), w("f12", "before") + 0.4 + i * 0.15, 0.2); add(pop(), w("f12", "before") + 0.5 + i * 0.15, 0.3)
    add(pop(), w("f12", "automatically") - 0.2, 0.35); add(click(), w("f12", "automatically") + 0.2, 0.8)
    add(whoosh(0.5), w("f12", "ten"), 0.3); add(clink(2637), w("f12", "ten") + 0.85, 0.45); add(pop(), w("f12", "ten"), 0.3)
    for k in range(5): add(tick(), w("f12", "every") + k * 0.4, 0.4); add(clink(3136), w("f12", "every") + k * 0.4 + 0.05, 0.15)
    # ---- day 7 ----
    for t in np.arange(132.0, w("f13", "better") - 0.3, 0.27): add(step(), t, 0.3, -0.4); add(step(), t + 0.12, 0.3, 0.4)
    add(clap(), w("f13", "better"), 0.6); add(sparkle(), w("f13", "better") + 0.05, 0.35)
    add(paper(), w("f13", "instead"), 0.4); add(scratch(), w("f13", "out"), 0.35); add(pop(), w("f13", "potluck"), 0.45)
    add(thud(140, 0.25, 0.8), w("f13", "dish") + 0.1, 0.5); add(clink(2349), w("f13", "dish") + 0.12, 0.2); add(pop(), w("f13", "eight"), 0.35)
    add(pop(), w("f14", "millionaire"), 0.4); add(sparkle(), w("f14", "millionaire"), 0.4); add(sparkle(), w("f14", "spiritually"), 0.45)
    # ---- results ----
    add(boom(), 149.6, 0.35); add(sparkle(), 149.7, 0.35); add(rustle(0.8), w("f15", "bill") - 0.3, 0.4)
    for i in range(6): add(tick(), w("f15", "bill") + 0.3 + i * 0.25, 0.35)
    add(thud(110, 0.3, 0.7), w("f15", "budget"), 0.4); add(stamp(), w("f15", "thirty-three"), 0.45); add(clink(2637), w("f15", "ten"), 0.35); add(A.ding(), w("f15", "savings"), 0.35)
    add(boom(), w("f16", "but"), 0.35); add(pop(), w("f16", "free"), 0.4); add(pop(), w("f16", "free") + 0.4, 0.4)
    add(riser(0.9), w("f16", "three") - 0.9, 0.45); add(coins(), w("f16", "three"), 0.5); add(kaching(), w("f16", "three") + 1.2, 0.4)
    add(pop(), w("f16", "being"), 0.35); add(pop(), w("f16", "yacht") + 0.1, 0.8); add(boom(), w("f16", "yacht") + 0.1, 0.2)
    for i in range(7): add(pop(), w("f16", "boring") + i * 0.22, 0.25, -0.3 + i * 0.1)
    add(stamp(), w("f16", "free", 1), 0.5)
    # ---- outro: like + subscribe, next topic, wordmark ----
    tl, ts = w("f17", "like"), w("f17", "subscribe")
    add(pop(), tl - 0.1, 0.45); add(click(), tl + 0.3, 0.8); add(sparkle(), tl + 0.3, 0.35)
    add(pop(), ts - 0.1, 0.45); add(click(), ts + 0.35, 0.8); add(bell(), ts + 0.6, 0.35)
    add(whoosh(0.5), w("f17", "next") - 0.4, 0.4); add(pop(), w("f17", "next"), 0.4); add(pop(), w("f17", "why"), 0.4); add(honk(), w("f17", "cheap"), 0.35)
    add(whoosh(0.5), 180.7, 0.4); add(piano(261.63, 2.5, 0.25), 181.1); add(piano(392, 2.5, 0.15), 181.15); add(piano(523.25, 2.5, 0.12), 181.2); add(sparkle(), 181.2, 0.3)

    # ---- music: short hook bed, main groove, ending theme; ducks under speech ----
    for a, b, fn, g in [(4.6, 8.3, lambda a, b: score(a, b, 120), 0.28), (13.75, 174.3, lambda a, b: score(a, b, 108), 0.22), (174.3, 184.5, theme, 0.3)]:
        sc = fn(a, b); t = a + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
        for x0, x1 in spans: duck *= 1 - 0.5 * np.clip(np.minimum((t - x0 + 0.3) / 0.3, (x1 + 0.4 - t) / 0.4), 0, 1)
        add(sc * duck, a, g)

    L, R = A.L + vo, A.R + vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    wv = wave.open(outp, "wb"); wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(st.tobytes()); wv.close()
    print("raw mix", outp)

if __name__ == "__main__": main()
