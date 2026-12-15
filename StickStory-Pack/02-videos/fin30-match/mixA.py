# fin30 version A mix: voices (buildvoA) + film SFX + office-bossa bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin30-match'; P = f'{E}/public/fin30-match'; DUR = 164.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']; I = {l['id']: l for l in A}
T = lambda k, fr=0: I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr
def W(k, w): l = I[k]; i = l['text'].lower().find(w.lower()); return l['t'] + (l['t2'] - l['t']) * (max(i, 0) / len(l['text']))
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for narrator/hero/Gus words; a chitter before Lefty lines
    if l['who'] != 'lefty':
        if l['id'] != 'n15':
            for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.35, 'chitter', -24, 0.3)
S2 = T('n04') - 0.3; S3 = T('n06') - 0.3; S4 = T('n08') - 0.3; S5 = T('n10') - 0.4; S6 = T('n11') - 0.3; S7 = T('n14') - 0.2; S8 = T('n15') - 0.3
# 1 day one
a(0.3, 'copier', -30); a(T('n01', 0.3), 'step', -24); a(T('n02', 0.5), 'thud', -16); a(T('n02', 0.2), 'pop', -20)
a(T('n03'), 'whoosh', -22); a(W('n03', 'fifty cents'), 'marker', -18); a(T('y01', 0.6), 'swoosh_up', -22); a(T('y01', 0.62), 'stamp', -16)
# 2 payday
a(S2 + 0.2, 'whoosh', -22); a(T('n04', 0.5), 'envelope', -14); a(W('n04', 'second'), 'pop', -16); a(W('n04', 'gold'), 'sparkle', -16)
a(W('n05', 'a hundred'), 'kaching', -18); a(W('n05', 'on the table'), 'thud', -20); a(T('l01') - 0.4, 'rustle', -16); a(T('l01') - 0.1, 'boing', -22)
a(T('y02'), 'womp', -22); a(W('l02', 'name'), 'jingle', -18)
# 3 montage (12 paydays)
pa, pb = T('n06', 0.1), T('n07', 0.2)
for k in range(12):
    t0 = pa + (pb - pa) * k / 12; a(t0, 'envelope', -22); a(t0 + (pb - pa) / 24, 'munch' if k % 3 == 0 else 'rustle', -22); a(t0 + (pb - pa) / 20, 'jingle', -24)
a(T('l03', 0.5), 'jingle', -16); a(T('n07', 0.02), 'kaching', -14); a(W('n07', 'not a loan'), 'pop', -20); a(W('n07', 'not a bonus'), 'pop', -20); a(W('n07', 'free money'), 'stamp', -12)
# 4 time-run
a(S4, 'riser', -16)
for k in range(8): a(S4 + 0.5 + k * 1.2, 'tick', -18)
a(T('n09'), 'subhit', -8); a(T('n09') + 0.05, 'thud', -12); a(T('n09') + 2.2, 'kaching', -14); a(T('l04'), 'jingle', -16); a(T('y03'), 'heartbeat', -16); a(T('l05', 0.5), 'stamp', -14)
# 5 mailroom
a(S5, 'whoosh', -22); a(S5 + 0.6, 'step', -22); a(S5 + 1.1, 'step', -22); a(T('g01', 0.3), 'envelope', -14); a(T('g01', 0.8), 'sparkle', -18)
a(W('g02', 'six'), 'pop', -16); a(W('g02', 'three'), 'pop', -14); a(W('g02', 'fifty'), 'powerup', -14); a(W('g02', 'the same day'), 'subhit', -12)
a(T('g03', 0.1), 'swoosh_up', -18); a(W('g03', 'so your'), 'blip', -18); a(T('g04'), 'whoosh', -20); a(T('g04', 0.5), 'pop', -18)
# 6 the form + payoff
a(S6, 'whoosh', -22); a(T('n11', 0.1), 'marker', -18); a(T('n11', 0.4), 'scribble', -10); a(T('n11', 0.9), 'stamp', -12)
a(T('l06') - 0.4, 'whip', -16); a(T('y05'), 'subhit', -12); a(T('y05') + 0.1, 'slap', -18)
for k in range(5): a(T('n12') + 0.2 + k * 1.25, 'envelope', -20)
a(T('l07'), 'womp', -18); a(T('n13', 0.05), 'powerup', -16)
for k in range(10): a(T('n13', 0.4) + k * 0.25, 'coin', -22, 0.2)
a(T('n13', 0.95), 'kaching', -14)
# 7 title + 8 CTA
a(S7 + 0.2, 'subhit', -12); a(S7 + 1.0, 'sparkle', -20); a(S8 + 0.4, 'pop', -14); a(S8 + 1.2, 'swoosh_up', -18); a(W('n15', 'the link'), 'bell', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin30A_vo.wav', f'{E}/public/sfx', '/tmp/fin30A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin30A_pre.wav', M + 'film_office.wav', f'{P}/filmA_mix.wav', '-15'], check=True); print('fin30 A -> filmA_mix.wav')
