# Version A (wordless, ~3 min): SFX cue sheet + piano bed. No voice, so the music sits only a little under the SFX.
import json, subprocess, numpy as np, soundfile as sf
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
P = f'{E}/public/fin23-later'; D = f'{E}/src/videos/fin23-later'; DUR = 179.0
import os; os.makedirs(P, exist_ok=True)
sf.write('/tmp/fin23A_silent.wav', np.zeros(int(DUR * 48000), np.float32), 48000)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for t in (5.6, 6.1): a(t, 'blip', -14)
a(12.2, 'boom', -18); a(12.8, 'whoosh', -21)
for t in (16.4, 19.2, 27.3, 36, 38.6, 52.3, 95.8, 103.6, 106.3, 109, 163.4): a(t, 'whoosh', -22)
for t in (20, 21, 22): a(t, 'pop', -16)
a(27, 'whip', -20)
for i in range(7): a(32.5 + i * 0.9, 'pop', -19)
for t in (33, 34.2, 35.4): a(t, 'blip', -19)
for i in range(4): a(41.5 + i, 'tick', -20)
a(44.5, 'error', -16); a(54.4, 'boom', -16); a(55.5, 'thud', -12); a(55.5, 'freeze', -17)
a(68, 'riser', -24)
for t in (75.3, 75.9, 76.5): a(t, 'blip', -13)
a(77.3, 'whip', -14); a(77.45, 'thud', -9)
a(80.3, 'swoosh_up', -18); a(82.4, 'boom', -14); a(88, 'click', -11); a(89.5, 'sparkle', -16)
a(110.9, 'boom', -12); a(111, 'powerup', -16)
for i in range(0, 28, 2): a(112.2 + i * 0.12, 'pop', -24)
a(116, 'sparkle', -17); a(120, 'swoosh_up', -18); a(124, 'riser', -24); a(131.6, 'boom', -14); a(135.4, 'boom', -12); a(135.5, 'whoosh', -16)
a(138, 'powerup', -18); a(159.2, 'thud', -12); a(168.2, 'marker', -16); a(172.4, 'pop', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin23A_silent.wav', f'{E}/public/sfx', '/tmp/fin23A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin23A_pre.wav', M + 'film_piano.wav', f'{P}/filmA_mix.wav', '-2'], check=True); print('A -> filmA_mix.wav')
