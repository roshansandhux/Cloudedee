#!/usr/bin/env python3
"""short09 "Why Companies Buy Their Own Shares" – F-major trattoria plucks (mandolin-ish tremolo), tonal pops (no noise/chirps).
usage: make_short09_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def mando(m, t0, d=0.4, gain=0.04, pan=0.0):  # tremolo pluck
    for k in range(int(d / 0.07)): pluck(m, t0 + k * 0.07, gain * (1 - k * 0.04), 1700, 0.08, pan)
def slice_pop(t0, gain=0.12): pop(t0, gain, 380); pop(t0 + 0.08, gain * 0.7, 520)
Fr = 41
sub_boom(0.02, 0.35, 44, 1.6); chime(0.05, [65, 69, 72], 0.06)
a = 0.3; b = W('Imagine', 1)
pulse(a, b, Fr, 104, 0.08); pad([53, 57, 60, 65], a, b, 0.045, 900, att=0.6)
for k, m in enumerate([72, 76, 77, 79, 77, 76]): mando(m, 0.4 + k * 0.6, 0.35, 0.03)
slice_pop(W('pieces'))
glide_down(W('pointless'), 520, 220, 1.0, 0.05); thud(W('pointless'), 0.2)
for k in range(5): tom(W('biggest') + k * 0.22, 0.14, 100 + k * 8)
# ten shares
a = W('Imagine', 1); b = W('Now')
pulse(a, b, Fr, 100, 0.08); pad([53, 57, 60, 64], a, b, 0.045, 900, att=0.6)
for k in range(10): pluck(72 + (k % 5) * 2, W('divided') + k * 0.08, 0.04, 1500, 0.1)
chime(W('share'), [72, 77], 0.06); pop(W('percent'), 0.14, 520)
# buyback
a = W('Now'); b = W('But', 1)
pulse(a, b, Fr - 2, 108, 0.09); drone(Fr - 12, a, b, 0.04, 320)
for k in range(4): bell(67 + k * 2, W('cash') + k * 0.1, 0.035)
swoop(W('two'), 0.06); slice_pop(W('two') + 0.2); thud(W('retire'), 0.3)
pop(W('eight'), 0.15, 460)
# changed: reveal
a = W('But', 1); b = W('This')
swell(a, W('twelve'), [53, 60, 65, 69], 0.06); pad([53, 57, 60, 65, 69], W('twelve'), b, 0.06, 1000, att=0.4)
for k, m in enumerate([72, 76, 79, 84]): piano(m, W('twelve') + k * 0.14, 0.05, dec=1.8)
pop(W('increased'), 0.15, 600)
# named + uses
a = W('This'); b = W('But', 2)
pulse(a, b, Fr, 104, 0.08); pad([53, 57, 60, 64], a, b, 0.04, 800, att=0.6)
chime(W('buyback'), [65, 69, 72, 77], 0.07); tom(W('return'), 0.2, 110); tom(W('reduce'), 0.2, 120)
# catch
sub_boom(W('catch'), 0.4, 40, 2.0); thud(W('catch'), 0.35)
a = W('catch'); b = W('So')
drone(Fr - 12, a, b, 0.06, 300); pulse(W('spend'), b, Fr - 1, 96, 0.07)
glide_down(W('spend'), 500, 200, 1.6, 0.05)
sub_boom(W('destroy'), 0.3, 40, 1.8); thud(W('destroy'), 0.3)
# dividends vs buybacks
a = W('So'); b = W('A', 4)
pulse(a, b, Fr, 100, 0.08); pad([53, 57, 60, 65], a, b, 0.05, 900, att=0.6)
pop(W('dividends'), 0.15, 480); pop(W('flexible'), 0.15, 560)
for k in range(3): pluck(77 + k * 3, W('flexible') + k * 0.1, 0.05, 1600, 0.2)
# ending
a = W('A', 4)
pad([53, 57, 60, 65, 69], a, DUR - 0.4, 0.08, 1000, att=1.0)
for k, m in enumerate([77, 76, 72, 69, 72, 77]): mando(m, a + 0.2 + k * 0.7, 0.45, 0.03)
sub_boom(W('valuable'), 0.35, 40, 2.0); chime(W('valuable'), [65, 69, 72, 77], 0.07)
finish('short09')
