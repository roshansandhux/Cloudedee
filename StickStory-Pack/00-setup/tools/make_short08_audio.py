#!/usr/bin/env python3
"""short08 "How Visa Makes Money Without Lending You Money" – E-minor network pulse, tonal data blips (no noise/chirps).
usage: make_short08_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def blip(t0, m=76, gain=0.05, pan=0.0): pluck(m, t0, gain, 1400, 0.12, pan)
def approve(t0, gain=0.07):
    for k, m in enumerate([71, 76]): bell(m - 12, t0 + k * 0.1, gain)
E = 40
sub_boom(0.02, 0.35, 44, 1.6); chime(0.05, [64, 67, 71], 0.06)
a = 0.0; b = W('So')
pulse(0.3, b, E, 100, 0.08); pad([52, 55, 59, 62], 0.3, b, 0.045, 800, att=0.6)
blip(W('card'), 79, 0.08); approve(W('card') + 0.4)
pop(W('paid'), 0.15, 520); tom(W('bank'), 0.2, 110)
swell(W('So') - 0.2, W('Visa', 1), [52, 59, 64], 0.05); thud(W('do'), 0.2)
# four players
a = W('Imagine'); b = W('When')
pulse(a, b, E, 104, 0.09); drone(E, a, b, 0.04, 320)
for w_, k in [('You', 2), ('bank', 1), ("restaurant's", 0), ('Visa', 2)]: tom(W(w_, k), 0.2, 100 + 10 * k)
# message flight
a = W('When'); b = W('All')
pulse(a, b, E, 112, 0.09); pad([52, 55, 59, 64], a, b, 0.04, 900, att=0.5)
blip(W('tap'), 81, 0.08)
for k in range(8): blip(W('send') + k * 0.22, 76 + (k % 3) * 3, 0.04, -0.5 + k * 0.12)
for k in range(4): knock(W('checks') + k * 0.2, 0.06, 800)
for k in range(6): blip(W('sends') + k * 0.2, 83 - (k % 3) * 3, 0.04, 0.5 - k * 0.15)
approve(W('response'))
for k in range(8): tick(W('All') + k * 0.25, 0.04, 1200)
chime(W('seconds'), [71, 76, 79], 0.07)
# fees: coins
a = W('But'); b = W('Now')
pulse(a, b, E, 100, 0.08); pad([52, 55, 59, 62, 66], a, b, 0.05, 800, att=0.6)
sub_boom(W('money'), 0.3, 42, 1.6)
for k in range(10): bell(67 + (k % 3) * 2, W('fees') + k * 0.18, 0.035)
# billions
a = W('Now'); b = W('But', 1)
pulse(a, b, E + 2, 116, 0.09); swell(a, W('billions'), [52, 59, 64, 67], 0.06)
for k in range(16): tick(W('billions') + k * 0.08, 0.03, 1300)
for w_ in ['burger', 'coffee', 'car', 'flight']: pop(W(w_, 2) if w_ == 'burger' else W(w_), 0.16, 480)
# unpaid
glide_down(W('bill'), 520, 200, 1.0, 0.05); sub_boom(W('bill'), 0.35, 40, 1.8); thud(W('bill'), 0.3)
# lender
a = W('In'); b = W("That's")
drone(E, a, b, 0.05, 300); pulse(a, b, E, 96, 0.07)
for w_ in ['lender', 'interest', 'risk']: tom(W(w_), 0.2, 110)
# genius + ending
chime(W('genius'), [64, 68, 71, 76], 0.08)
a = W("That's"); b = W('It', 2)
pad([52, 56, 59, 64], a, b, 0.06, 900, att=0.6)
for w_ in ['sell', 'own', 'lend']: thud(W(w_), 0.2); pop(W(w_) + 0.3, 0.1, 380)
a = W('It', 2)
pad([52, 56, 59, 64, 68], a, DUR - 0.4, 0.08, 1000, att=0.8); pulse(a, DUR - 1.0, E, 104, 0.08)
for k in range(12): blip(W('network', 2) + k * 0.16, 76 + (k % 4) * 2, 0.04, -0.6 + k * 0.1)
sub_boom(W('move'), 0.35, 40, 2.0); chime(W('move'), [64, 68, 71, 76], 0.07)
finish('short08')
