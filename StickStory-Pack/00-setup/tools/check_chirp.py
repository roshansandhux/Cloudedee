#!/usr/bin/env python3
"""Fails when a music/SFX bed has high short tones that can sound like birds. usage: check_chirp.py <bed.wav>..."""
import sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly, stft
bad = 0
for p in sys.argv[1:]:
    x, sr = sf.read(p, dtype='float32'); x = resample_poly(x.mean(1) if x.ndim > 1 else x, 1, 4); sr //= 4
    f, t, Z = stft(x, sr, nperseg=1024, noverlap=512); P = abs(Z)[(f > 1400) & (f < 5500)]; m = 20 * np.log10(P.max(0) + 1e-9)
    hot = t[m > -42]; ev = [a for i, a in enumerate(hot) if i == 0 or a - hot[i - 1] > 1]
    print(f'chirp check {p}: loudest high tone {m.max():.0f} dB, {len(ev)} chirpy moments', [round(float(a), 1) for a in ev[:12]]); bad += len(ev)
if bad: sys.exit('CHIRP CHECK FAILED: replace these sounds with low ones (see nochirp.py)')
