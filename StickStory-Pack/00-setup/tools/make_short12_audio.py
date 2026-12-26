#!/usr/bin/env python3
"""short12 "MARKET vs TRADER" (14 s, no voice): silly low boxing march + soft tonal punches.  usage: make_short12_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
import nochirp; nochirp.apply(globals())  # OWNER RULE: no bird-like sounds
b = .30; HITS = [1.0, 2.7, 4.2, 5.7, 6.0, 6.3, 6.6]
def march(a, z, root, g=.16, mel=(12, 15, 19, 15, 17, 15, 12, 10)):
    t = a; i = 0
    while t < z - .05:
        bass(root + (0 if i % 4 < 2 else 7) - 12, t, b * .45, g); kick(t, .15) if i % 2 == 0 else None
        if i % 2: pluck(root + 12 + (3 if i % 4 == 1 else 7), t, .10, 1000, .12, .2)
        piano(root + mel[i % len(mel)], t, .12, -.15, .5); t += b; i += 1
march(.1, 5.55, 48); march(5.6, 6.95, 49, .18, (12, 13, 12, 13)); [piano(m, 7.15 + k * .42, .26, 0, 1.6) for k, m in enumerate((63, 60, 56, 55))]; pad([44, 48, 51], 7.1, 8.6, .10, 500, .3)
march(9.0, 10.1, 48, .17)
for i in range(6):  # ending: calm tea waltz
    t = 10.25 + i * .6; bass((41, 45, 48)[i % 3] - (0 if i < 5 else 7), t, .3, .13); [piano(m, t + .2 * (k + 1), .09, .1, .8) for k, m in enumerate((60, 65))]; piano((69, 67, 65, 67, 69, 65)[i], t, .15, -.1, 1.2)
def gong(t0, g):  # round low ring-side bell
    n = int(1.2 * SR); t = np.arange(n) / SR; place(sfx, (np.sin(2 * np.pi * 392 * t) + .5 * np.sin(2 * np.pi * 588 * t) * np.exp(-t * 5)) * env(n, .003, .35), t0, g)
gong(.05, .22); gong(.32, .18)
def hit(t, g=1.0):
    thud(t, .75 * g); n = int(.16 * SR); x = np.arange(n) / SR; f = 170 + 260 * np.exp(-x * 45); place(sfx, np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(n, .001, .035), t, .42 * g); sub_boom(t, .28 * g, 46, .5, sfx)
for h in HITS: swoop(h - .1, .07, True, .25); hit(h)
hit(12.57, .8); swoop(12.8, .08, True, .6); thud(13.35, .35)
for t in (1.62, 3.3, 4.8, 9.55): pop(t, .2)
low_note(8.75, 60, .3); low_note(8.92, 67, .3)
write(OUT + '/music.wav', mus, .8); write(OUT + '/sfx.wav', sfx, .9)
