#!/usr/bin/env python3
"""short05 "Why Does Your Brain Create Fake Memories?" – curious D-minor score, tonal glitches (no noise/chirps).
usage: make_short05_audio.py 1 words.json <outdir> <dur>"""
from shorts_base import *
def glide(t0, f0, f1, d=1.2, gain=0.05, pan=0.0):
    n = int(d * SR); tt = np.arange(n) / SR; fr = f0 * (f1 / f0) ** (tt / d); ph = 2 * np.pi * np.cumsum(fr) / SR
    place(sfx, (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-tt * 1.6) * np.minimum(1, tt / 0.04), t0, gain, pan)
def glitch(t0, gain=0.04):  # stuttered low square-ish tone (tonal, filtered)
    for k in range(4):
        n = int(0.06 * SR); tt = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * (220 + 70 * k) * tt)) * np.exp(-tt * 20)
        place(sfx, lpf(s, 1600), t0 + k * 0.07, gain, (k % 2 - 0.5))
def snap(t0, gain=0.1):  # puzzle piece click: two short low tones
    for k, f in enumerate([520, 390]):
        n = int(0.08 * SR); tt = np.arange(n) / SR; place(sfx, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 60), t0 + k * 0.03, gain, 0)
D = 50
# hook: nostalgic music box that glitches
pad([62, 65, 69], 0, W('Imagine'), 0.06, 800, att=0.5)
for k, m in enumerate([74, 77, 81, 79, 77, 74, 76, 77]): pluck(m + 12, 0.1 + k * 0.5, 0.045, 1600, 0.6)
glitch(2.7); glitch(3.4, 0.035); sub_boom(W('brain'), 0.3, 38, 1.8); glide(W('changing'), 300, 520, 0.8, 0.04)
# fruit test – playful plucks, a chime per fruit
a = W('Imagine'); b = W('You', 3)
pad([50, 57, 62, 65], a, b, 0.05, 900, att=0.8)
for w_, m in [('banana', 74), ('apple', 77), ('orange', 81), ('strawberry', 86)]: chime(W(w_), [m, m + 7], 0.04)
for k in range(10): tick(W('Then') + k * 0.25, 0.04)
glide(W('grapes'), 600, 320, 0.9, 0.05)
chime(W('yes'), [74, 78, 81], 0.05)
sub_boom(W('no'), 0.32, 38, 1.8); thud(W('no'), 0.25)
# how – hush, then puzzle theme
swell(W('But') - 0.1, W('Because'), [50, 53, 57, 60], 0.06)
a = W('Because'); b = W('Sometimes')
pulse(a, b, D, 88, 0.07); pad([50, 57, 62, 65, 69], a, b, 0.05, 900, att=0.8)
thud(W('isn\'t'), 0.25)
for w_ in ['puzzle', 'information', 'emotions', 'expectations']: snap(W(w_) if w_ != 'information' else W('information', 0), 0.1)
# wrong piece
glide(W('incorrect'), 500, 160, 1.4, 0.06); glitch(W('incorrect') + 0.2)
# scary part
sub_boom(W('scary'), 0.36, 37, 2.2); swell(W('But', 1) - 0.2, W('scary') + 0.3, [49, 52, 55, 58], 0.05)
a = W('Someone'); b = W('And', 3)
drone(D - 12, a, b, 0.07, 300); pulse(a, b, D - 1, 90, 0.08)
for w_ in ['question', 'photograph', 'story']: snap(W(w_), 0.08); chime(W(w_), [69, 72], 0.03)
glitch(W('change')); glitch(W('change') + 0.5, 0.03)
# confidence vs accuracy
a = W('And', 3); b = W('Your', 6)
pad([50, 53, 57, 62], a, b, 0.06, 800, att=0.6)
for k in range(6): tick(W('confidence') + k * 0.12, 0.04)
glide(W('accuracy'), 520, 180, 1.2, 0.06); thud(W('wrong'), 0.25)
# not lying – warm resolution D major, then final stamp
a = W('Your', 6)
pad([50, 54, 57, 62, 66], a, DUR - 0.5, 0.08, 1000, att=1.2)
for k, m in enumerate([74, 78, 81, 79, 78, 74, 76, 78, 74]): piano(m, a + 0.3 + k * 0.62, 0.06, dec=2.2)
for k in range(4): snap(W('reconstructing') + k * 0.45, 0.07)
sub_boom(W('wrong', 1), 0.3, 38, 2.0); thud(W('wrong', 1), 0.3)
finish('short05')
