# Version A v2: quiet narrator (Finn) + horror-whisper shadow + new film SFX + piano bed.
import json, subprocess, numpy as np, soundfile as sf, os
from scriptA import A
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
P = f'{E}/public/fin23-later'; D = f'{E}/src/videos/fin23-later'; DUR = 179.0; SR = 48000
os.makedirs(P, exist_ok=True)
vo = np.zeros(int(DUR * SR), np.float32); lines = []
for t, lid, who, text in A:
    a, _ = sf.read(f'rawA/{lid}.wav', dtype='float32'); i = int(t * SR); vo[i:i + len(a)] += a[:len(vo) - i]
    lines.append({'id': lid, 'who': who, 't': t, 't2': round(t + len(a) / SR, 3), 'text': text})
sf.write('/tmp/fin23A_vo.wav', vo, SR)
# per-frame envelope for the shadow's mouth (only shadow lines)
env = []
for f in range(int(DUR * 30) + 1):
    s = f / 30; on = any(l['who'] == 'shadow' and l['t'] <= s <= l['t2'] for l in lines)
    seg = vo[int(s * SR): int(s * SR) + SR // 30]; v = 0.0
    if on and len(seg): v = float(np.clip((20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9) + 46) / 32, 0, 1))
    env.append(round(v, 2))
json.dump({'lines': lines, 'v': env}, open(f'{D}/filmA_vo.json', 'w'))
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
# typing ticks under every white text line
for t, txt in [(0.6, 'Every month started the same.'), (9.8, 'Maybe I should save $5 a day...'), (61, 'He believed it.'), (64.5, 'Month after month.'), (68, "But broke isn't who you are."), (70.5, "It's what you keep putting off."), (125, 'Willpower gets you started.'), (128.9, 'Automatic keeps you going.'), (140, 'Nobody else will invest for you.'), (143.5, 'So he did it himself.'), (147.3, 'Even starting at 30, he ended up with $344,000.'), (152.4, 'But the same $5 a day, started at 20 instead of 30...'), (155.8, 'would have grown to $791,000.')]:
    for k in range(0, len(txt), 2): a(t + k * 0.035, 'typekey', -30)
for t in (4, 22, 41, 50, 124): a(t, 'drone', -20)
a(5.6, 'buzz', -12); a(6.1, 'buzz', -12); a(11.0, 'shadowin', -13); a(12.2, 'subhit', -16)
for t in (16.4, 19.2, 27.3, 36, 38.6, 95.8, 103.6, 106.3, 109): a(t - 0.1, 'whoosh', -26)
for t in (20, 21, 22): a(t, 'pop', -16)
a(27, 'whip', -20)
for i in range(7): a(32.5 + i * 0.9, 'pop', -19)
for t in (33, 34.2, 35.4): a(t, 'buzz', -20)
for i in range(4): a(41.5 + i, 'tick', -18)
for i in range(9): a(41.3 + i * 1.0, 'heartbeat', -15)
for i in range(12): a(50.2 + i * 0.8, 'heartbeat', -13)
a(44.5, 'error', -18); a(50.5, 'shadowin', -15); a(55.5, 'crack', -7); a(55.5, 'subhit', -14)
a(61.0, 'breath', -24); a(64.5, 'breath', -26); a(68, 'riser', -24)
for t in (75.3, 75.9, 76.5): a(t, 'buzz', -10)
a(77.3, 'whip', -14); a(77.45, 'slap', -5); a(80.3, 'alarm', -16); a(80.4, 'swoosh_up', -20); a(82.4, 'subhit', -10)
a(88, 'click', -11); a(89.5, 'sparkle', -16)
a(92, 'rain', -14)
for i in range(28): a(92.2 + i * 0.35, 'step', -22, -0.3 + i * 0.02)
for i in range(22): a(102.3 + i * 0.4, 'step', -24)
a(110.9, 'subhit', -9); a(111, 'powerup', -16)
for i in range(0, 28, 2): a(112.2 + i * 0.12, 'pop', -24)
a(116, 'sparkle', -17); a(120, 'swoosh_up', -18); a(124, 'riser', -24)
for i in range(18): a(124.2 + i * 0.39, 'step', -23)
a(130.5, 'shadowin', -13); a(131.6, 'subhit', -14); a(135.4, 'subhit', -8); a(135.5, 'crack', -16); a(135.5, 'whoosh', -16)
for i in range(4): a(135.8 + i * 0.39, 'step', -23)
a(138, 'powerup', -18); a(159.4, 'subhit', -11); a(163.2, 'shadowin', -20)
for i in range(11): a(163.5 + i * 0.4, 'step', -25)
a(168.2, 'marker', -16); a(172.4, 'pop', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin23A_vo.wav', f'{E}/public/sfx', '/tmp/fin23A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin23A_pre.wav', M + 'film_piano.wav', f'{P}/filmA_mix.wav', '-9'], check=True); print('A v2 -> filmA_mix.wav')
