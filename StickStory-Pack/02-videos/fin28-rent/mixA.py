# fin28 version A mix: voices (buildvoA) + film SFX + lounge bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin28-rent'; P = f'{E}/public/fin28-rent'; DUR = 180.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']; I = {l['id']: l for l in A}
T = lambda k, fr=0: I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for narrator/hero/Pearl words; a key jingle before each Percy line
    if l['who'] != 'percy':
        for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.3, 'keys', -22)
# 1 rent envelope + card
a(0.8, 'pop', -18); a(T('n02', 0.3), 'whoosh', -22); a(9.0, 'cardswipe', -16)
for i in range(3): a(10.6 + i * 0.6, 'blip', -20)
# 2 Percy moves in
a(16.0, 'latch', -12); a(16.1, 'subhit', -14); a(T('p01'), 'keys', -14); a(T('p02', 0.2), 'stamp', -12); a(T('p02', 0.25), 'register', -16); a(T('y01'), 'pop', -16)
a(T('p03', 0.4), 'tick', -16)
# 3 night drips
for k in range(10): a(T('n04') + 0.3 + k * 0.47, 'drip', -24)
a(T('n04', 0.15), 'coin', -16); a(T('n05', 0.1), 'thud', -14); a(T('n05', 0.55), 'blip', -18)
# 4 bank
a(52.6, 'whoosh', -22); a(T('n07'), 'sparkle', -18); a(T('n07', 0.75), 'coin', -18); a(T('y02'), 'womp', -18)
# 5 both windows + race
a(T('n08'), 'subhit', -10); a(T('n08') + 0.05, 'register', -14); a(T('n09', 0.55), 'whoosh', -18); a(T('p04', 0.25), 'stamp', -12); a(T('p04', 0.3), 'kaching', -16)
a(T('n10', 0.05), 'powerup', -16); a(T('n10', 0.55), 'shrink', -18); a(T('y03'), 'heartbeat', -18)
# 6 Pearl
a(105.2, 'step', -24); a(105.6, 'step', -24); a(T('r01') - 0.4, 'keys', -18); a(T('r02', 0.05), 'evict', -12); a(T('r02', 0.45), 'kaching', -16); a(T('y04'), 'pop', -16); a(T('p05', 0.3), 'whoosh', -20)
# 7 payoff
for k in range(18): a(T('n12') + k * (T('n13') - T('n12')) / 18, 'coin', -22)
a(T('n13', 0.2), 'evict', -10); a(T('n13', 0.25), 'sparkle', -16); a(T('p06') - 0.3, 'suitcase', -12)
# 8 direction change + interest paid
a(T('n14', 0.2), 'whoosh', -18)
for k in range(16): a(150.4 + k * 0.6, 'coin', -24, 0.2)
a(T('n15', 0.2), 'powerup', -18); a(T('r03', 0.3), 'register', -14)
a(167.4, 'subhit', -12); a(168.4, 'sparkle', -20)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin28A_vo.wav', f'{E}/public/sfx', '/tmp/fin28A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin28A_pre.wav', M + 'film_lounge.wav', f'{P}/filmA_mix.wav', '-18'], check=True); print('fin28 A -> filmA_mix.wav')
