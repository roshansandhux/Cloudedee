#!/usr/bin/env python3
"""Paycheck-48h sound: every SFX, ambience and the score are synthesized here (numpy only), then mixed with the VO.
usage: python3 paycheck_audio.py <vo_dir> <out_raw.wav>   (finalize with ffmpeg loudnorm afterwards)"""
import sys, wave, json, numpy as np

SR = 48000; DUR = 180.0; N = int(SR * DUR)
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)

def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=None, d=None):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4))
    if d is not None: e *= np.exp(-t / d)
    if r is not None:
        rr = int(r * SR); e[-rr:] *= np.linspace(1, 0, rr) if rr > 0 else 1
    return e
def band(n, lo, hi, tilt=0.0):
    """noise with a band-pass spectrum (FFT mask); tilt<0 darkens (pink/brown-ish)"""
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    m = ((f >= lo) & (f <= hi)).astype(float); m[1:] *= (f[1:] / 1000.0) ** tilt
    # soft edges
    m = np.convolve(m, np.ones(31) / 31, mode="same")
    y = np.fft.irfft(X * m, n); return y / (np.abs(y).max() + 1e-9)
def sine(f, d, ph=0): t = tt(d); return np.sin(2 * np.pi * f * t + ph)
def add(sig, t, g=1.0, pan=0.0):
    i = int(t * SR); sig = np.asarray(sig) * g
    if i >= N: return
    sig = sig[: N - i]; gl = np.cos((pan + 1) * np.pi / 4) * 1.414; gr = np.sin((pan + 1) * np.pi / 4) * 1.414
    L[i:i + len(sig)] += sig * gl; R[i:i + len(sig)] += sig * gr
def bed(sig_fn, a, b, g, fi=0.15, fo=0.15, pan=0.0):
    n = int((b - a) * SR); s = sig_fn(n)
    e = np.ones(n); fi_n = int(fi * SR); fo_n = int(fo * SR)
    if fi_n: e[:fi_n] = np.linspace(0, 1, fi_n)
    if fo_n: e[-fo_n:] *= np.linspace(1, 0, fo_n)
    add(s * e, a, g, pan)

# ---------------- one-shots ----------------
def buzz():  # phone vibrating on wood: 3 pulses, 170 Hz with rattle
    out = np.zeros(int(0.95 * SR))
    for k in range(3):
        n = int(0.22 * SR); t = np.arange(n) / SR
        p = np.sign(np.sin(2 * np.pi * 172 * t)) * 0.5 + np.sin(2 * np.pi * 344 * t) * 0.3
        p = p * env(n, 0.01, 0.03) * (0.8 + 0.2 * band(n, 2000, 6000))
        out[int(k * 0.3 * SR):int(k * 0.3 * SR) + n] += p
    return out * 0.6
def ding():  # gentle notification chime
    d = 0.9; n = int(d * SR)
    return (sine(1318.5, d) * 0.6 + sine(1975.5, d) * 0.3 + sine(2637, d) * 0.1) * env(n, 0.003, d=0.25)
def tone():  # incoming text: two notes
    a = (sine(880, .18) * env(int(.18 * SR), .003, d=.07)); b = (sine(1174.7, .4) * env(int(.4 * SR), .003, d=.12))
    out = np.zeros(int(.55 * SR)); out[:len(a)] += a; out[int(.11 * SR):int(.11 * SR) + len(b)] += b; return out * 0.6
def key():
    n = int(0.03 * SR); return band(n, 1500, 9000) * env(n, 0.0005, d=0.006) * 0.5
def bksp():
    n = int(0.035 * SR); return band(n, 600, 4000) * env(n, 0.0005, d=0.008) * 0.5
def send():
    n = int(0.35 * SR); t = np.arange(n) / SR; s = band(n, 800, 7000) * np.sin(np.pi * t / t[-1]) ** 2
    return s * 0.35 + sine(1567, .35) * env(n, .01, d=.08) * 0.15
def beep(f=1046, d=0.16):
    n = int(d * SR); return (sine(f, d) * 0.7 + sine(f * 2, d) * 0.15) * env(n, 0.003, 0.02)
def scrape():  # knife on toast
    n = int(0.7 * SR); t = np.arange(n) / SR
    s = band(n, 1200, 7000, -0.3) * (0.6 + 0.4 * np.sin(2 * np.pi * 22 * t) ** 2) * np.sin(np.pi * t / t[-1])
    return s * 0.45
def thud(f=70, d=0.35, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR; fr = f * (1 + 0.8 * np.exp(-t / 0.03))
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.002, d=d / 4) + band(n, 100, 900) * env(n, 0.001, d=0.02) * 0.4) * g
def pop():
    n = int(0.12 * SR); t = np.arange(n) / SR; fr = 500 * np.exp(-t / 0.03) + 180
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(n, 0.001, d=0.03) * 0.6
def tick():
    n = int(0.05 * SR); return (band(n, 2000, 8000) * 0.5 + sine(2400, .05) * 0.5) * env(n, 0.0005, d=0.008) * 0.5
def fridge_open():
    n = int(0.6 * SR); suck = band(n, 200, 3000, -0.5) * env(n, 0.002, d=0.08) * 0.5
    clank = np.zeros(n); g = (sine(2900, .2) * .2 + sine(4100, .2) * .1) * env(int(.2 * SR), .001, d=.04); clank[int(.05 * SR):int(.05 * SR) + len(g)] += g
    return suck + clank
def fridge_close(): return thud(85, 0.4, 0.8) + np.pad(band(int(.25 * SR), 300, 2500) * env(int(.25 * SR), .001, d=.03) * .3, (0, int(.15 * SR)))
def splash():
    n = int(0.8 * SR); s = band(n, 300, 6000, -0.4) * env(n, 0.002, d=0.12)
    for k in range(14):  # droplets
        i = int(rng.uniform(0.05, 0.6) * SR); m = int(.03 * SR); f = rng.uniform(900, 2200)
        s[i:i + m] += np.sin(2 * np.pi * np.linspace(f, f * 1.6, m) * np.arange(m) / SR) * env(m, .0005, d=.008) * 0.3
    return s * 0.8
def clack(): return thud(140, 0.15, 0.6) + np.pad(band(int(.05 * SR), 1500, 8000) * env(int(.05 * SR), .0003, d=.005) * .7, (0, int(.1 * SR)))
def clink(f=2600):
    d = 0.9; n = int(d * SR); return (sine(f, d) * 0.5 + sine(f * 1.47, d) * 0.3 + sine(f * 2.32, d) * 0.15) * env(n, 0.0005, d=0.18) * 0.5
def pencil(d):
    n = int(d * SR); t = np.arange(n) / SR
    am = np.abs(np.sin(2 * np.pi * 5.5 * t + rng.uniform(0, 3))) ** 0.6
    return band(n, 2500, 10000, -0.2) * am * env(n, 0.02, 0.05) * 0.35
def paper():
    n = int(0.45 * SR); t = np.arange(n) / SR
    return band(n, 800, 9000, -0.3) * np.sin(np.pi * t / t[-1]) ** 1.5 * 0.4 + np.pad(thud(160, .12, .25), (int(.3 * SR), n))[:n]
def swipe():
    n = int(0.28 * SR); t = np.arange(n) / SR; return band(n, 1500, 9000) * np.sin(np.pi * t / t[-1]) ** 2 * 0.25
def tack(): return np.pad(clink(3400)[: int(.2 * SR)] * .5, (0, 0)) + thud(220, .2, .4)[: int(.2 * SR)]
def rustle(d=0.8):
    n = int(d * SR); t = np.arange(n) / SR; return band(n, 400, 5000, -0.6) * np.sin(np.pi * t / t[-1]) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) * 0.3
def pluck_note(f, d, g=1.0, bright=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * h * t) * (bright ** (h - 1)) / h for h in range(1, 6))
    return s * env(n, 0.004, d=d / 3.5) * g
def piano(f, d=3.0, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * h * t * (1 + 0.0004 * h * h)) * np.exp(-t * (0.8 + h * 0.6)) / h ** 1.3 for h in range(1, 8))
    return s * env(n, 0.003) * g

# ---------------- beds ----------------
def hum(n):  # fridge hum: 60/120/180 Hz + compressor noise, slow wobble
    t = np.arange(n) / SR; w = 1 + 0.08 * np.sin(2 * np.pi * 0.3 * t)
    return (np.sin(2 * np.pi * 60 * t) * 0.5 + np.sin(2 * np.pi * 120 * t) * 0.35 + np.sin(2 * np.pi * 180 * t) * 0.12) * w * 0.5 + band(n, 60, 400, -1) * 0.15
def room(n): return band(n, 40, 700, -1.0) * 0.5
def rainf(n):
    s = band(n, 1500, 12000, -0.4) * 0.5; i = rng.integers(0, n, n // 1200)
    for k in i: m = min(240, n - k); s[k:k + m] += rng.uniform(.2, .6) * np.exp(-np.arange(m) / 40) * rng.choice([-1, 1])
    return s
def carrain(n):
    t = np.arange(n) / SR; return band(n, 300, 5000, -0.8) * 0.5 + band(n, 25, 120, -1) * (0.6 + 0.1 * np.sin(2 * np.pi * 0.5 * t)) + rainf(n) * 0.25
def murmur(n):  # restaurant babble: band noise with syllable-rate amplitude from several "voices"
    t = np.arange(n) / SR; s = np.zeros(n)
    for v in range(8):
        f = rng.uniform(3, 6); ph = rng.uniform(0, 6)
        am = np.clip(np.sin(2 * np.pi * f * t + ph) + 0.3 * np.sin(2 * np.pi * 0.31 * t * (v + 1)), 0, None)
        s += band(n, rng.uniform(250, 400), rng.uniform(1600, 2800), -0.6) * am
    return s / 8 * 1.6
def office(n):
    s = band(n, 80, 3000, -0.9) * 0.6
    for k in rng.uniform(0, n / SR, int(n / SR * 4)):
        i = int(k * SR); m = int(.03 * SR)
        if i + m < n: s[i:i + m] += key()[:m] * 0.5
    return s
def sizzle(n):
    s = band(n, 2500, 14000, -0.2) * 0.35; i = rng.integers(0, n, n // 300)
    for k in i: m = min(120, n - k); s[k:k + m] += rng.uniform(.1, .7) * np.exp(-np.arange(m) / 15) * rng.choice([-1, 1])
    return s
def station(n): return band(n, 60, 2500, -1) * 0.6 + band(n, 200, 500) * 0.15

# ---------------- score (92 BPM, A minor-ish, plucks + shaker + soft stabs) ----------------
def score(a, b):
    bpm = 92; beat = 60 / bpm; n = int((b - a) * SR); out = np.zeros(n + SR * 2)
    notes = {"A2": 110, "F2": 87.31, "C3": 130.81, "G2": 98, "E3": 164.81}
    prog = [("A2", [220, 261.63, 329.63]), ("F2", [174.61, 220, 261.63]), ("C3", [196, 261.63, 329.63]), ("G2", [196, 246.94, 293.66])]
    mel = [659.25, 0, 587.33, 523.25, 0, 493.88, 523.25, 0]
    nb = int((b - a) / beat) + 1
    for i in range(nb):
        t0 = i * beat; bar = (i // 4) % 4; root, chord = prog[bar]; bi = int(t0 * SR)
        def put(sig, at=bi):
            m = min(len(sig), len(out) - at); out[at:at + m] += sig[:m]
        if i % 4 in (0, 2) or (i % 4 == 3 and bar % 2): put(pluck_note(notes[root], beat * 0.9, 0.55, 0.45))
        for h in range(2):  # shaker 8ths
            m = int(.06 * SR); put(band(m, 5000, 12000) * env(m, .002, d=.018) * (0.16 if h else 0.1), bi + int(h * beat / 2 * SR))
        if i % 4 in (1, 3):  # off-beat chord stab
            st = sum(pluck_note(f, beat * 0.5, 0.12, 0.3) for f in chord); put(st, bi + int(beat / 2 * SR))
        if i >= 16 and (i // 2) % 2 == 0:  # little motif from bar 5
            f = mel[(i * 2) % 8]
            if f: put(pluck_note(f, beat * 0.8, 0.09, 0.25))
    out = out[:n]; fi = int(1.2 * SR); out[:fi] *= np.linspace(0, 1, fi); out[-int(.015 * SR):] *= np.linspace(1, 0, int(.015 * SR))
    return out

# ---------------- VO ----------------
def load_wav(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float) / 32768
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
    return x

def main():
    vo_dir, out = sys.argv[1], sys.argv[2]
    VO = [(12.0, "t1.wav"), (47.0, "t2.wav"), (105.2, "t3.wav"), (124.0, "t4.wav")]
    vo = np.zeros(N); spans = []
    for t, f in VO:
        x = load_wav(f"{vo_dir}/{f}"); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12; i = int(t * SR); vo[i:i + len(x)] += x[: N - i]; spans.append((t, t + len(x) / SR))

    # ambience beds
    bed(room, 0, 18, 0.05, 0.5, 0.8)
    bed(hum, 18, 24, 0.05); bed(station, 27.5, 31.5, 0.12); bed(office, 31.5, 36, 0.10); bed(station, 36, 40.5, 0.10)
    bed(hum, 40.5, 46, 0.10); bed(hum, 50.4, 55, 0.07); bed(room, 55, 67.5, 0.05)
    bed(murmur, 67.5, 79, 0.16, 0.2, 0.2)
    bed(lambda n: murmur(n) * np.interp(np.arange(n), [0, int(.4 * SR), int(4.2 * SR), int(4.7 * SR), n], [0, 1, 1, 0, 0]), 69.6, 74.4, 0.16, 0.05, 0.05)  # table laughter swell
    bed(rainf, 79, 84, 0.22, 0.1, 0.2); bed(carrain, 84, 92, 0.22, 0.2, 0.4)
    bed(sizzle, 92, 98.4, 0.18, 0.1, 0.1); bed(sizzle, 98.4, 102.5, 0.07, 0.1, 0.3); bed(hum, 92, 104, 0.05)
    bed(hum, 104, 120, 0.05, 0.3, 0.6)
    bed(room, 120, 155, 0.05, 0.5, 0.5); bed(hum, 146, 155, 0.05)
    bed(room, 155, 161, 0.05); bed(hum, 164.2, 170, 0.10, 0.05, 0.2); bed(hum, 175.5, 178, 0.10, 0.1, 0.1); bed(room, 161, 178, 0.03)

    # one-shots
    add(buzz(), 0.5, 0.25); add(ding(), 1.0, 0.2, 0.1)
    add(rustle(1.0), 6.5, 0.4, -0.2)
    add(buzz(), 8.95, 0.25); add(ding(), 9.05, 0.2, 0.1)
    add(piano(220, 4.0, 0.22), 14.9); add(piano(329.63, 4.0, 0.12), 14.95)
    for t in (18.9, 19.9, 20.9): add(scrape(), t, 0.6, 0.15)
    add(tick(), 24.1, 0.3)
    add(beep(1318, .18), 28.45, 0.45); add(pop(), 28.5, 0.35, -0.6)
    add(pop(), 32.0, 0.5); add(buzz()[: int(.8 * SR)] * 0.6, 33.6, 0.5, 0.4); add(pop(), 33.7, 0.35, -0.6)
    add(beep(1568, .14), 37.55, 0.45); add(pop(), 37.7, 0.35, -0.6)
    add(fridge_open(), 40.5, 0.5); add(thud(120, .18, .4), 42.2, 0.6); add(fridge_close(), 45.5, 0.45)
    for k in range(6): add(tick(), 46.3 + k * 0.1, 0.18)
    add(thud(60, 0.5, 1.0), 55.7, 0.3); add(rustle(0.6), 55.75, 0.4)
    add(tone(), 58.8, 0.45)
    for k in range(13): add(key(), 61.8 + k * 0.1 + rng.uniform(-.01, .01), 0.45)
    for k in range(13): add(bksp(), 64.4 + k / 22, 0.4)
    for k in range(9): add(key(), 65.3 + k * 0.1 + rng.uniform(-.01, .01), 0.45)
    add(send(), 66.7, 0.5)
    add(clink(2600), 72.4, 0.25, 0.4); add(clink(2900), 72.7, 0.3, 0.4)
    add(beep(1318, .2), 76.85, 0.4); add(pop(), 76.9, 0.35, -0.6)
    add(splash(), 80.0, 0.4); add(pop(), 82.5, 0.35, -0.6); add(tone(), 81.7, 0.2)
    add(buzz(), 96.1, 0.45, 0.2); add(ding(), 96.2, 0.2, 0.2)
    add(clack(), 100.78, 0.6)
    for k in range(5): add(tick(), 104.2 + k * 0.13, 0.2)
    add(piano(110, 3.0, 0.15), 104.25)  # low dull note as the music dies
    add(swipe(), 108.6, 0.5); add(swipe(), 109.8, 0.5); add(tick(), 110.6, 0.35)
    for t, d in [(120.5, 1.0), (123.4, .8), (124.8, .8), (126.2, .8), (127.6, .8), (128.7, .5), (130.2, .8), (131.3, .7), (134.8, .8), (135.8, .8), (136.8, .8), (137.9, .5), (138.5, .8)]:
        add(pencil(d), t, 0.5, -0.2)
    for t, p in [(123.0, .4), (124.4, .5), (125.8, .4), (127.2, .5), (134.6, -.5), (135.6, -.5), (136.6, -.5)]: add(paper(), t, 0.45, p)
    add(paper(), 146.4, 0.3); add(tack(), 148.4, 0.6, 0.3)
    add(buzz(), 155.5, 0.25); add(ding(), 156.0, 0.2, 0.1)
    add(tone(), 161.3, 0.45)
    add(fridge_open(), 164.15, 0.5)
    for k in range(32): add(key(), 170.2 + k / 16 + rng.uniform(-.008, .008), 0.4)
    add(send(), 172.5, 0.5); add(tone(), 173.4, 0.45)
    add(rustle(0.5), 175.5, 0.3)
    add(piano(261.63, 2.5, 0.2), 179.0); add(piano(392, 2.5, 0.12), 179.05)

    # score with ducking under VO2
    sc = score(27.5, 104.2); t = 27.5 + np.arange(len(sc)) / SR; duck = np.ones(len(sc))
    for a, b in spans:
        duck *= 1 - 0.55 * np.clip(np.minimum((t - a + 0.3) / 0.3, (b + 0.4 - t) / 0.4), 0, 1)
    add(sc * duck, 27.5, 0.3)

    L[:] += vo; R[:] += vo
    peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.9 / peak if peak > 0.9 else 1.0
    st = (np.stack([L, R], 1) * g * 32767).astype(np.int16)
    w = wave.open(out, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
    print("raw mix", out, "spans", spans)

if __name__ == "__main__": main()
