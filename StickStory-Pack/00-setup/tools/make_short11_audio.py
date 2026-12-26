#!/usr/bin/env python3
"""short11 "Why your printer won't copy money" – bouncy sneaky A-minor score + soft tonal effects (no noise, no chirps).
usage: make_short11_audio.py 1 words.json <outdir> <dur>   (words.json = [] ; timing comes from the short's timing.json)"""
from shorts_base import *
import os; import nochirp; nochirp.apply(globals())  # OWNER RULE: no bird-like sounds
TJ = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../../../documentaries/short11-printer-money/timing.json')); L = {l['id']: l for l in TJ['lines']}
s = lambda i: L[i]['start']; c = lambda i, k: L[i]['caps'][k][0]
A = 45; BPM = 112; b_ = 60 / BPM
def groove(a, b, roots, g=.10, plk=True):
    t = a; i = 0
    while t < b - .05:
        r = roots[(i // 4) % len(roots)]; bass(r, t, b_ * .4, g)
        if i % 2 == 0: kick(t, .16)
        if plk: pluck(r + (24, 31, 27, 31)[i % 4], t + b_ / 2, .05, 1200, .16, (-.3, .3)[i % 2])
        t += b_; i += 1
groove(0, s('p02') - .1, [A]); thud(s('p02') + .27, .5); sub_boom(s('p02') + .27, .35, 44, 1.2)
groove(s('p03') - .05, c('p03', 2) - .1, [A, A + 5]); groove(s('p04') - .05, s('p05') - .1, [A + 3])
groove(s('p05') - .05, s('p07') - .1, [A, A - 4], .08); groove(s('p07') - .05, s('p08') - .1, [A, A + 3, A + 5]); groove(s('p08') - .05, s('p09') - .1, [A - 4, A - 2])
pad([57, 60, 64], s('p05') - .1, s('p07'), .05, 800, .4); pad([57, 60, 65], s('p08') - .1, s('p09'), .04, 800, .4)
drone(A - 12, s('p09'), s('p11'), .05, 260); pulse(s('p10'), s('p11') - .1, A - 5, 84, .08)
for k in (0, 1): heart(s('p11') + k * .62, .22)
drone(A - 12, s('p11'), s('p14') - .1, .05, 240); groove(s('p12'), s('p14') - .15, [A, A + 1, A - 2, A], .08); pad([57, 60, 64, 68], s('p13'), s('p14') - .1, .045, 750, .6)
groove(s('p14') - .05, s('p15') - .1, [A]); pad([57, 60, 64, 71], s('p15'), DUR - .6, .07, 700, .3); heart(s('p15') + .35, .22); heart(s('p15') + .95, .16)
# effects
for i in range(3): tom(.05 + i * .5, .22, 110 + i * 14); swoop(.30 + i * .5, .035, True, .35)
swoop(s('p03') + .2, .03, True, .4); thud(s('p03') + .90, .4); [beep(s('p03') + 1.12 + k * .13, 330 - 60 * k, .08, .11) for k in range(2)]; swoop(s('p03') + 1.5, .06, True, .4); thud(s('p03') + 1.38, .25)
for k in range(3): keyclick(s('p04') + .1 + k * .28, .035)
swoop(s('p05') + .4, .04, False, .9)
for k in range(6): synapse(s('p06') + .12 + k * .16, 57 + (0, 3, 5, 7, 10, 12)[k], .07, -.3 + k * .12)
for k in range(5): pop(s('p07') + .02 + k * .16, .11, 330 + k * 30); synapse(c('p07', 1) + k * .13, 57 + (0, 3, 7, 10, 12)[k], .06)
swoop(c('p07', 3) + .25, .05, False, .35); thud(c('p07', 3) + .42, .3); chime(c('p07', 3) + .44, [57, 64, 69], .10)
thud(c('p08', 2), .3); [beep(c('p08', 2) + .02 + k * .16, 300, .08, .12) for k in range(2)]
swoop(s('p09') + .2, .04, False, .3); thud(s('p09') + .40, .6); sub_boom(s('p09') + .40, .3, 42, 1.4)
swoop(c('p10', 2), .05, True, .4); pop(c('p10', 2) + .08, .16, 380); glide_down(c('p10', 3), 330, 200, .6, .05)
synapse(s('p11') + .45, 45, .1); [keyclick(s('p12') + k * .09, .03) for k in range(6)]
for k in range(9): knock(c('p12', 2) + .14 + k * .125, .03, 700 + 60 * (k % 3), .2)
for k in range(12): synapse(s('p13') + .35 + k * .1, 57 + (0, 3, 7, 10)[k % 4], .035, -.4 + k * .07)
for i in (3, 4): thud(c('p13', i), .22); pop(c('p13', i), .13, 400)
for k in range(5): tom(s('p14') + .12 + k * .48, .10, 120)
thud(s('p15') + .3, .35); synapse(s('p15') + .55, 45, .12)
finish('short11')
