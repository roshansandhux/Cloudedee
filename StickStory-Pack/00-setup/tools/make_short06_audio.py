#!/usr/bin/env python3
"""short06 "Can a CEO Be Fired From Their Own Company?" – C-minor boardroom groove, tonal stamps (no noise/chirps).
usage: make_short06_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def cashreg(t0, gain=0.08):  # register: two low bell tones
    for k, m in enumerate([67, 72]): bell(m, t0 + k * 0.08, gain)
C = 48
# hook: hit on "YOU'RE FIRED!" at frame 0, then a hopeful garage pluck line
sub_boom(0.02, 0.45, 40, 2.0); thud(0.02, 0.4)
for k, m in enumerate([60, 64, 67, 72, 67, 64]): pluck(m + 12, W('starting') + k * 0.28, 0.06, 1600, 0.3)
# growth: rising pulse, counter ticks, register at billion
a = W('Ten'); b = W('Then')
pulse(a, b, C, 104, 0.08); swell(a, W('billion'), [48, 55, 60, 64], 0.06)
for k in range(14): tick(a + 0.6 + k * 0.12, 0.035, 1400)
cashreg(W('billion'))
# fired: tense drone, stamp
a = W('Then'); b = W('How')
drone(C - 12, a, b, 0.07, 300); pulse(W('walk'), W('fired'), C - 1, 96, 0.06)
sub_boom(W('fired'), 0.5, 38, 2.2); thud(W('fired'), 0.45)
swoop(W('How') - 0.1, 0.05, up=True)
# ownership: friendly bass groove
a = W("Let's"); b = W('But', 1)
pulse(a, b, C, 100, 0.09); pad([48, 51, 55, 58], a, b, 0.05, 800, att=0.6)
pop(W('percent'), 0.15, 520)
for w_ in ['investors', 'restaurants']: cashreg(W(w_))
for k in range(3): pop(W('More', k), 0.16, 440 + 110 * k)
glide_down(W('twenty'), 520, 200, 1.2, 0.06)
# catch: three card hits
thud(W('catch'), 0.3)
for w_, k in [('founder', 0), ('owner', 0), ('CEO', 0)]: tom(W(w_, k), 0.22, 110)
chime(W('three'), [67, 71, 74], 0.06)
# board: steady march
a = W('Shareholders'); b = W('If')
pulse(a, b, C, 92, 0.08); pad([48, 55, 60, 63], a, b, 0.05, 700, att=0.8)
for k in range(3): tom(W('board', k), 0.16, 90)
# vote: confidence drop, thumbs-down knocks, nameplate swap
glide_down(W('loses'), 600, 160, 1.4, 0.06)
for k in range(5): knock(W('confidence') + 0.3 + k * 0.13, 0.08, 700)
sub_boom(W('replace'), 0.35, 40, 1.8); thud(W('replace'), 0.3)
# wait / still rich
swell(W('wait') - 0.3, W('Do'), [55, 58, 62], 0.05)
a = W('Not'); b = W('So', 1)
pad([48, 52, 55, 60, 64], a, b, 0.07, 1000, att=0.6)
thud(W('job'), 0.25); pop(W('shares', 1), 0.16, 620); cashreg(W('wealthy'))
for k, m in enumerate([72, 76, 79, 84]): piano(m, W('wealthy') + k * 0.15, 0.05, dec=1.6)
# protection: build up
a = b
pulse(a, W('Because'), C, 100, 0.08); drone(C - 12, a, W('Because'), 0.05, 320)
tom(W('special'), 0.2, 100); tom(W('voting'), 0.22, 120); swell(W('voting'), W('control'), [48, 55, 60, 63, 67], 0.06)
# ending: resolve, final question hit on "forever"
a = W('Because')
pad([48, 51, 55, 60, 63], a, DUR - 0.4, 0.08, 900, att=1.0)
for k, m in enumerate([72, 70, 67, 63, 67, 72]): piano(m, a + 0.2 + k * 0.6, 0.05, dec=2.0)
sub_boom(W('forever'), 0.4, 38, 2.2); thud(W('forever'), 0.35)
finish('short06')
