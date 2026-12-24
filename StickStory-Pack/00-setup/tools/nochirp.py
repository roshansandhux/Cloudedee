"""OWNER RULE (repeated 2026-12-24): nothing in a video may sound like birds chirping.
Every score script must call `import nochirp; nochirp.apply(globals())` right after its instrument definitions (see make_doc14_audio.py).
It swaps all twittery instruments (fast high bells, rising glides, bubbles, crackle, bird, sparkle, beeps) for low, soft, single sounds."""
import numpy as np
def low(m, top=76):
    while m > top: m -= 12
    return m
def apply(g):
    SR, place, env, hz, bell0, pluck0 = g['SR'], g['place'], g['env'], g['hz'], g['bell'], g['pluck']
    def soft(t0, m, gain, dec=0.35, pan=0.0):  # one mellow low note
        n = int(1.4 * SR); t = np.arange(n) / SR; f = hz(low(m, 67))
        place(g['sfx'], (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6)) * env(n, 0.006, dec), t0, gain, pan)
    def tap(t0, gain, f0=300, pan=0.0):  # muted wooden tap
        n = int(0.12 * SR); t = np.arange(n) / SR; place(g['sfx'], np.sin(2 * np.pi * f0 * t) * env(n, 0.002, 0.03), t0, gain, pan)
    def coins(t0, n=8, gain=0.05): tap(t0, gain * 1.6, 330, -0.1); tap(t0 + 0.13, gain * 1.1, 290, 0.1); soft(t0 + 0.02, 62, gain * 0.7, 0.3)
    def swoop(t0, gain=0.07, up=True, d=0.5):  # low falling breath, never a rising glide
        n = int(d * SR); t = np.arange(n) / SR; p = t / d; f = 210 - 80 * p
        place(g['sfx'], np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * p) ** 2, t0 - d / 2, gain)
    g.update(coins=coins, swoop=swoop, low_note=soft,
        bell=lambda m, t0, gain=0.1, pan=0.0, buf=None: bell0(low(m, 72), t0, gain, pan, buf),
        pluck=lambda m, t0, gain=0.1, cut=1800, dec=0.22, pan=0.0: pluck0(low(m), t0, gain, min(cut, 1000), dec, pan),
        chime=lambda t0, notes, gain=0.18, gap=0.09: soft(t0, notes[0], gain * 0.8, 0.5),
        confirm=lambda t0, gain=0.07: soft(t0, 67, gain, 0.4), beep=lambda t0, f0=0, gain=0.1, d=0.08, pan=0.0: soft(t0, 60, gain, 0.2, pan),
        ping=lambda t0, f0=0, gain=0.07, pan=0.0, echoes=3, buf=None: soft(t0, 62, gain, 0.6, pan),
        tick=lambda t0, gain=0.1, f0=0, pan=0.0: tap(t0, gain * 1.3, 420 if f0 > 1800 else 340, pan),
        pop=lambda t0, gain=0.18, f0=0, pan=0.0: tap(t0, gain * 0.9, 240, pan), register=lambda t0, gain=0.12: coins(t0, 2, gain * 0.5),
        sparkle=lambda *a, **k: None, bubbles=lambda *a, **k: None, bird=lambda *a, **k: None, crackle=lambda *a, **k: None, clicks=lambda *a, **k: None)
