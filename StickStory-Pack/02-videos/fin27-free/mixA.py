# fin27 version A mix: voices (buildvoA) + film SFX + pizzicato bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin27-free'; P = f'{E}/public/fin27-free'; DUR = 180.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']; I = {l['id']: l for l in A}
T = lambda k, fr=0: I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for narrator/hero/Mo words; a split blip before each Fours line
    if l['who'] != 'four':
        for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.15, 'split', -20)
# 1–2 store + the Fours
a(0.6, 'bell', -22); a(T('n01'), 'thud', -18); a(T('n02', 0.6), 'whoosh', -22); a(8.6, 'boing', -14); a(8.7, 'split', -12); a(8.9, 'sparkle', -18)
a(T('q02', 0.2), 'kaching', -18); a(T('y01'), 'pop', -18)
# 3 checkout
a(T('n03', 0.75), 'click', -10); a(T('n03', 0.78), 'kaching', -16); a(T('n04', 0.5), 'pop', -14); a(T('n04', 0.6), 'cardswipe', -18)
# 4 montage
for k in ['q03', 'q04', 'q05']: a(T(k), 'pop', -14); a(T(k) + 0.4, 'split', -14); a(T(k) + 0.45, 'cardswipe', -20)
a(T('y02') - 0.3, 'split', -16); a(T('y02'), 'powerup', -20)
# 5 $820 + calendar
a(T('n05', 0.6), 'thud', -12); a(T('n06', 0.5), 'marker', -16); a(T('n06', 0.8), 'heartbeat', -18)
# 6 Friday
a(T('q06') - 0.4, 'knock', -8); a(T('q06', 0.9), 'knock', -12); a(T('n07'), 'blip', -16); a(T('n08'), 'bounce', -10); a(T('n08') + 0.05, 'error', -14)
a(T('n09', 0.05), 'stamp', -14); a(T('n09', 0.5), 'stamp', -14); a(T('y03'), 'womp', -18); a(T('n10', 0.05), 'pop', -16); a(T('n10', 0.5), 'thud', -14)
# 7 grid
a(91.2, 'whoosh', -22); a(92.6, 'subhit', -14)
# 8 Mo
a(T('n12', 0.2), 'step', -24); a(T('n12', 0.4), 'step', -24); a(T('n12', 0.7), 'bell', -14); a(T('o02', 0.6), 'subhit', -16)
# 9 rule + Fridays
a(120.0, 'marker', -14); a(T('q08'), 'shrink', -18)
for fr in [0.3, 0.6, 0.9]: a(T('n14', fr), 'poof', -12); a(T('n14', fr) + 0.05, 'marker', -18)
a(137.4, 'poof', -10); a(137.6, 'sparkle', -16)
# 10 jar
for k in range(24): a(142.4 + k * 0.26, 'coin', -24, 0.2)
for k in range(4): a(142.2 + k * 1.55, 'kaching', -20)
a(T('n17'), 'powerup', -18)
# 11–12 pay once, dusk
a(154.4, 'cardswipe', -14); a(155.2, 'stamp', -8); a(155.3, 'sparkle', -18); a(T('q09'), 'boing', -16); a(T('y06'), 'pop', -14)
a(160.8, 'subhit', -14); a(168.2, 'subhit', -12); a(168.6, 'sparkle', -20)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin27A_vo.wav', f'{E}/public/sfx', '/tmp/fin27A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin27A_pre.wav', M + 'film_pizzicato.wav', f'{P}/filmA_mix.wav', '-9'], check=True); print('fin27 A -> filmA_mix.wav')
