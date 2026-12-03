#!/usr/bin/env python3
"""duck_bed.py <voice> <music> <out.wav> [music_db=-21] [duck_db=-7] : voice + music bed ducked under speech (stereo 48k)."""
import sys, subprocess, wave, numpy as np
vo, mu, out = sys.argv[1:4]; mdb = float(sys.argv[4]) if len(sys.argv) > 4 else -21; ddb = float(sys.argv[5]) if len(sys.argv) > 5 else -7; SR = 48000
rd = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32).reshape(-1, 2) / 32768
v, m = rd(vo), rd(mu); N = max(len(v), len(m)); v = np.pad(v, ((0, N - len(v)), (0, 0))); m = np.pad(m, ((0, N - len(m)), (0, 0)))
# match music level relative to voice RMS (speech parts)
hop = 480; e = np.sqrt(np.convolve((v[:, 0] ** 2), np.ones(hop) / hop, 'same')); spk = e > 0.02
vr = np.sqrt((v[spk] ** 2).mean()); mr = np.sqrt((m ** 2).mean()) + 1e-9; m *= vr / mr * 10 ** (mdb / 20)
# smooth duck envelope: attack 60 ms, release 450 ms
g = np.where(spk, 10 ** (ddb / 20), 1.0).astype(np.float32); out_g = np.empty_like(g); s = 1.0
aA, aR = np.exp(-1 / (0.06 * SR)), np.exp(-1 / (0.45 * SR))
for i in range(N): x = g[i]; a = aA if x < s else aR; s = a * s + (1 - a) * x; out_g[i] = s
mix = v + m * out_g[:, None]; mix /= max(1, np.abs(mix).max() / 0.95)
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close(); print('bed ok', N / SR)
