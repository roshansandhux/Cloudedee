# fin26 version A mix: voices (buildvoA) + film SFX + clockwork music-box bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin26-minimum'; P = f'{E}/public/fin26-minimum'; DUR = 180.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for the narrator's on-screen words
    if l['who'] != 'min':
        for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.1, 'button', -20)
# 1–2 card + Min pops up
a(0.6, 'thud', -18); a(4.7, 'pop', -12); a(5.0, 'sparkle', -20); a(13.9, 'kaching', -18); a(18.6, 'boing', -22)
# 3 treadmill months
for k in range(40): a(22 + k * 0.34, 'step', -32)
for k in range(6): a(24.5 + k * 2.3, 'shrink', -20)
a(33.4, 'powerup', -20)
# 4 statement
a(38.4, 'subhit', -16); a(43.2, 'whoosh', -20); a(45, 'heartbeat', -18); a(49.4, 'drone', -22)
# 5 time machine
for k in range(26): a(55 + k * 0.95, 'whoosh', -30, 0.3)
for k in range(70): a(55 + k * 0.34, 'step', -34)
for t in [55, 60.6, 65.4]: a(t, 'chain', -16); a(t + 0.1, 'shrink', -20)
a(73.4, 'sparkle', -22); a(78.8, 'subhit', -10); a(78.85, 'thud', -12); a(83, 'typekey', -20); a(85, 'kaching', -12); a(90.2, 'womp', -16)
# 6 split bars
a(95.2, 'pop', -16); a(96.0, 'pop', -18); a(97.4, 'pop', -16); a(98.2, 'pop', -18); a(102.6, 'shadowin', -24)
# 7 one change
a(108.2, 'subhit', -16); a(110.4, 'marker', -14); a(115, 'pop', -18); a(116.2, 'click', -10); a(120.4, 'error', -18); a(126, 'boing', -12); a(126.2, 'whoosh', -16)
# 8 57 months
for k in range(34): a(130.6 + k * 0.35, 'coin', -26, 0.2)
a(142.6, 'chain', -8); a(142.65, 'stamp', -8); a(142.8, 'sparkle', -16); a(143, 'powerup', -18)
for i in range(14): a(149.6 + i * 0.2 + 0.6, 'coin', -20, 0.4)
# 9–10 curb + end
a(155.4, 'shrink', -18); a(160.6, 'subhit', -14); a(168, 'subhit', -12); a(168.4, 'sparkle', -20)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin26A_vo.wav', f'{E}/public/sfx', '/tmp/fin26A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin26A_pre.wav', M + 'film_clockwork.wav', f'{P}/filmA_mix.wav', '-9'], check=True); print('fin26 A -> filmA_mix.wav')
