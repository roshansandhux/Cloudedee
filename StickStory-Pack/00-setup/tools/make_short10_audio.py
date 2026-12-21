#!/usr/bin/env python3
"""short10 "Why Governments Actually Want Some Inflation" – A-minor → A-major score, warm/cold tonal colours (no noise/chirps).
usage: make_short10_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
A = 45
sub_boom(0.02, 0.4, 42, 1.8); chime(0.05, [69, 72, 76], 0.06)
a = 0.3; b = W('So')
pulse(a, b, A, 100, 0.08); drone(A, a, b, 0.04, 320)
pop(W('expensive'), 0.15, 520); pop(W('increases'), 0.15, 580); glide_down(W('less'), 480, 220, 1.0, 0.05)
# target
a = W('So'); b = W('Imagine')
swell(a, W('aim'), [57, 64, 69], 0.05); pad([57, 61, 64, 69], W('aim'), b, 0.06, 900, att=0.4)
chime(W('two'), [69, 73, 76], 0.07)
# falling prices: cold, descending
a = W('Imagine'); b = W('If')
pulse(a, b, A, 96, 0.08); pad([57, 60, 64, 67], a, b, 0.045, 800, att=0.6)
for w_, m in [('dollar', 76), ('ninety', 74), ('eighty', 72)]: pluck(m, W(w_), 0.07, 1500, 0.3)
pop(W('now'), 0.14, 520); pop(W('wait'), 0.14, 380)
thud(W('car'), 0.22); thud(W('house'), 0.28)
# delay / business: low, slowing
a = W('If'); b = W('But', 2)
drone(A - 12, a, b, 0.06, 280); pulse(a, b, A - 2, 88, 0.07)
for k in range(5): tick(W('delay') + k * 0.3, 0.04, 900)
glide_down(W('less', 1), 420, 180, 1.2, 0.05); sub_boom(W('jobs'), 0.3, 40, 1.8); thud(W('jobs'), 0.3)
# debt
a = W('But', 2); b = W('So', 1)
pulse(a, b, A, 96, 0.08); pad([57, 60, 64, 67], a, b, 0.045, 800, att=0.6)
bell(64, W('borrowing'), 0.06)
glide_down(W('falling', 1), 520, 200, 2.0, 0.05); thud(W('same'), 0.25); sub_boom(W('harder'), 0.35, 40, 1.8)
# zero / buffer: hopeful lift
thud(W('zero'), 0.25)
a = W('A', 4); b = W('But', 4)
swell(a, W('buffer'), [57, 64, 69, 73], 0.06); pad([57, 61, 64, 69, 73], W('buffer'), b, 0.06, 1000, att=0.5)
chime(W('buffer'), [69, 73, 76], 0.06); tom(W('room'), 0.2, 120)
# too hot
sub_boom(W('dangerous'), 0.4, 40, 2.0); thud(W('dangerous'), 0.35)
for k in range(6): tom(W('too') + k * 0.15, 0.12, 90 + k * 15)
# goal + ending: A major resolution
a = W("That's")
pad([57, 61, 64, 69, 73], a, DUR - 0.4, 0.08, 1000, att=1.0); pulse(a, DUR - 1.2, A, 100, 0.07)
for w_ in ['low', 'stable', 'predictable']: chime(W(w_), [69, 76], 0.05)
for k, m in enumerate([81, 80, 76, 73, 76, 81]): piano(m, W('goal') + k * 0.8, 0.05, dec=2.0)
pop(W('upward'), 0.14, 620); pop(W('downward'), 0.14, 360)
sub_boom(W('downward') + 0.4, 0.3, 40, 2.0); chime(W('downward') + 0.4, [69, 73, 76, 81], 0.07)
finish('short10')
