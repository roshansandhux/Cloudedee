#!/usr/bin/env python3
"""short04 "Why Can't You Remember Falling Asleep?" – night lullaby score in A minor (tonal only, no noise/chirps).
usage: make_short04_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def glide_down(t0, f0=660, f1=180, d=1.6, gain=0.06):
    n = int(d * SR); tt = np.arange(n) / SR; fr = f0 * (f1 / f0) ** (tt / d); ph = 2 * np.pi * np.cumsum(fr) / SR
    place(sfx, (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-tt * 1.4) * np.minimum(1, tt / 0.05), t0, gain, 0.0)
def blip(t0, m, gain=0.05, pan=0.0):
    f = hz(m); n = int(0.5 * SR); tt = np.arange(n) / SR; place(sfx, lpf(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 7) * np.minimum(1, tt / 0.01), 1800), t0, gain, pan)
A = 45
# hook – music-box lullaby over a soft pad
pad([57, 60, 64], 0, W('Imagine'), 0.06, 800, att=0.6)
for k, m in enumerate([69, 72, 76, 74, 72, 71, 69, 64, 67, 69]): pluck(m + 12, 0.1 + k * 0.42, 0.045, 1600, 0.6)
for k in range(9): tick(3.3 + k * 0.42, 0.05)   # clock seconds
sub_boom(W('can\'t'), 0.3, 41, 1.8); thud(W('can\'t'), 0.22)
glide_down(W('why'), 640, 220, 1.2, 0.05)
# security camera – low pulse, synth blips for recording
a = W('Imagine'); b = W('But', 1)
drone(A - 12, a, b, 0.06, 300); pulse(a, b, A, 82, 0.08)
for k in range(12): blip(W('recording') + k * 0.36, [69, 72, 76, 79][k % 4], 0.035, (k % 2 - 0.5) * 0.6)
for k in range(6): chime(W('awake') + 1.0 + k * 0.62, [76, 81], 0.025)
# falling asleep – everything slows, glide
a = W('But', 1); b = W('But', 2)
pad([53, 57, 60, 64], a, b, 0.06, 700, att=1.5); glide_down(W('start'), 600, 160, 2.6, 0.06)
# weird – hit + low cluster
sub_boom(W('weird'), 0.32, 40, 2.0); swell(W('But', 2) - 0.2, W('weird') + 0.2, [52, 55, 58], 0.05)
# not switched off – dreamy pad + knock + blips
a = W('Your', 2); b = W('Yet')
pad([48, 55, 59, 62, 66], a, b, 0.06, 900, att=1.0)
knock(W('sounds') - 0.1, 0.12); knock(W('sounds') + 0.25, 0.1)
for k in range(8): blip(W('dreamlike') - 0.6 + k * 0.3, [74, 78, 81, 79][k % 4], 0.035, (k % 3 - 1) * 0.5)
glide_down(W('none'), 700, 150, 2.0, 0.06)
# stranger
sub_boom(W('stranger'), 0.34, 39, 2.0)
a = W('If'); b = W('That\'s')
pad([45, 52, 57, 60], a, b, 0.06, 700, att=0.6); thud(W('wakes'), 0.3); heart(W('wakes') + 0.3, 0.1)
# light switch vs dimmer
tick(W('light'), 0.12); tick(W('light') + 0.25, 0.1)
glide_down(W('lowering'), 520, 140, 3.0, 0.07)
# awareness fades – warm descending piano
a = W('Your', 3); b = W('So')
pad([45, 52, 57, 60, 64], a, b, 0.07, 900, att=1.2)
for k, m in enumerate([76, 74, 72, 71, 69, 67, 64, 62]): piano(m, a + 0.3 + k * 0.62, 0.06, dec=2.2)
# tonight – lullaby returns, ends on a soft A-major resolution
a = W('So')
pad([57, 61, 64, 69], a, DUR - 0.5, 0.08, 900, att=1.0)
for k, m in enumerate([69, 72, 76, 74, 72, 71, 69, 73]): pluck(m + 12, a + 0.2 + k * 0.48, 0.045, 1600, 0.6)
swell(W('missed') - 0.6, W('missed') + 0.6, [57, 61, 64, 69], 0.06); sub_boom(W('missed'), 0.2, 45, 2.0)
finish('short04')
