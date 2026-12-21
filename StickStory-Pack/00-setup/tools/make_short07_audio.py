#!/usr/bin/env python3
"""short07 "Why Billionaires Sometimes Pay Themselves $1" – playful G-major plucks + bass, coin/register tones (no noise/chirps).
usage: make_short07_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def coin(t0, gain=0.07):
    for k, m in enumerate([79, 84]): bell(m - 12, t0 + k * 0.06, gain)
G = 43
sub_boom(0.02, 0.4, 42, 1.8); chime(0.05, [67, 71, 74], 0.07)
for k in range(12): tick(0.6 + k * 0.15, 0.03, 1400)
coin(W('billion'))
pop(W('salary'), 0.14, 500); glide_down(W('banana'), 520, 220, 1.0, 0.05); thud(W('enough'), 0.2)
coin(W('dollar')); swoop(W('Why') - 0.1, 0.05)
# story groove
a = W("Let's"); b = W('Did')
pulse(a, b, G, 108, 0.09); pad([55, 59, 62, 66], a, b, 0.045, 900, att=0.6)
for k, m in enumerate([67, 71, 74, 79, 74, 71, 72, 76]): pluck(m + 12, a + k * 0.55, 0.05, 1500, 0.25)
pop(W('percent'), 0.15, 520); coin(W('million')); coin(W('million', 1))
swell(W('becomes'), W('successful') + 0.3, [55, 62, 67, 71], 0.06)
for k in range(4): pluck(79 + k * 2, W('doubles') + k * 0.12, 0.07, 1800, 0.3)
sub_boom(W('doubles'), 0.25, 44, 1.4)
for k in range(10): tick(W('suddenly') + k * 0.1, 0.03, 1300)
coin(W('million', 3))
# notice + ledger
a = W('Did'); b = W("That's")
drone(G, a, b, 0.05, 320); pop(W('increased'), 0.14, 560); thud(W('paycheck'), 0.3)
# reward
a = W("That's"); b = W('But', 1)
pulse(a, b, G, 100, 0.08); pad([55, 59, 62, 67], a, b, 0.05, 800, att=0.8)
tom(W('reward'), 0.2, 110); chime(W('owning'), [71, 74, 79], 0.06)
# spending
swoop(W('question'), 0.05)
for w_, m in [('houses', 67), ('cars', 71), ('jets', 74)]: pop(W(w_), 0.16, 440 + (m - 67) * 30)
a = W('They', 1); b = W('And', 2)
pulse(a, b, G, 104, 0.08)
for w_ in ['sell', 'dividends', 'borrow']: tom(W(w_), 0.2, 120)
# catch
sub_boom(W('catch'), 0.4, 40, 2.0); thud(W('catch'), 0.35)
a = W('catch'); b = W('For', 2)
drone(G - 12, a, b, 0.06, 300); pulse(W('They', 2), b, G - 2, 96, 0.07)
swoop(W('necessarily'), 0.05)
for w_ in ['stock', 'bonuses', 'compensation']: coin(W(w_))
# ending: warm resolution
a = W('For', 2)
pad([55, 59, 62, 67, 71], a, DUR - 0.4, 0.08, 1000, att=1.0)
for k, m in enumerate([79, 78, 76, 74, 71, 74, 79]): piano(m, a + 0.2 + k * 0.7, 0.05, dec=2.0)
sub_boom(W('business', 1), 0.35, 40, 2.0); chime(W('business', 1), [67, 71, 74, 79], 0.07)
finish('short07')
