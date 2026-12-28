#!/usr/bin/env python3
"""voice.mp3 -> vo.wav, with a few very quiet or loud lines brought closer to the others"""
import json, os, subprocess, numpy as np, soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__))); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice.mp3', '-ac', '1', '-ar', '48000', 'vo.wav'], check=True)
v, r = sf.read('vo.wav'); G = dict(m21=9, k14=4, m31=3.5, l13=3.5, k10=2.5, m12=-2)
for l in json.load(open('timings.json'))['lines']:
    if l['id'] in G:
        a, b = int((l['start'] - .04) * r), int((l['end'] + .12) * r); n = int(.03 * r); g = np.full(b - a, 10 ** (G[l['id']] / 20)); g[:n] = np.linspace(1, g[0], n); g[-n:] = np.linspace(g[-1], 1, n); v[a:b] *= g
sf.write('vo.wav', np.clip(v, -1, 1), r, subtype='PCM_16')
