# fin29 version A mix: voices (buildvoA) + film SFX + summer-meadow bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin29-fees'; P = f'{E}/public/fin29-fees'; DUR = 160.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']; I = {l['id']: l for l in A}
T = lambda k, fr=0: I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr
def W(k, w): l = I[k]; i = l['text'].lower().find(w.lower()); return l['t'] + (l['t2'] - l['t']) * (max(i, 0) / len(l['text']))
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for narrator/hero/Bea words; a tiny whine before each Sip line
    if l['who'] != 'sip':
        if l['id'] != 'n15':
            for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.5, 'mosq', -26, 0.3)
S2 = T('s01') - 0.4; S3 = T('n04') - 0.3; S4 = T('n07') - 0.3; S5 = T('n08') - 0.3; S6 = T('n10') - 0.4; S7 = T('n11') - 0.3; S8 = T('n14') - 0.2; S9 = T('n15') - 0.3
# 1 coins into the jar
a(0.8, 'pop', -18)
for k in range(9): a(T('n02') + k * 1.3 + 0.9, 'coin', -22)
a(T('n03', 0.6), 'sparkle', -20)
# 2 Sip flies in
a(S2 - 0.2, 'mosq', -12, 0.6); a(S2 + 1.4, 'pop', -16); a(S2 + 1.6, 'slurp', -14); a(T('y01'), 'womp', -18); a(T('s02', 0.6), 'slurp', -16)
# 3 one percent of everything
a(S3, 'whoosh', -22); a(W('n04', "it's one"), 'subhit', -12); a(W('n04', "it's one") + 0.05, 'stamp', -14)
for i in range(7): a(T('n05') + 0.2 + i * 0.18, 'blip', -20)
a(W('n05', 'sip took'), 'slurp', -12); a(W('n05', 'sip took') + 1.3, 'pfft', -20); a(T('s03'), 'slurp', -16)
for k in range(5): a(T('n06') + 0.3 + k * 0.6, 'coin', -24)
# 4 time-lapse
a(S4, 'riser', -16)
for i, w in enumerate(['ten', 'twenty', 'thirty']): a(W('n07', w), 'tick', -14); a(W('n07', w) + 0.05, 'whoosh', -20)
a(T('s04') - 0.2, 'slurp', -12); a(T('n16'), 'tick', -14); a(W('n16', 'almost'), 'kaching', -14)
# 5 two jars
a(S5, 'whoosh', -20); a(T('n08', 0.05), 'powerup', -16); a(W('n08', 'with it'), 'womp', -16)
a(T('n09'), 'subhit', -8); a(T('n09') + 0.05, 'thud', -12); a(T('y02'), 'heartbeat', -16); a(T('s05', 0.4), 'stamp', -12)
# 6 Bea's garden
a(S6, 'hum', -24); a(S6 + 2.8, 'hum', -26); a(S6 + 5.6, 'hum', -28); a(T('b01') - 0.4, 'step', -24)
a(T('b02', 0.15), 'swoosh_up', -18); a(W('b02', 'expense'), 'marker', -16); a(T('b03'), 'honey', -16); a(T('b03') + 0.4, 'hum', -24)
a(T('y03') - 0.8, 'mosq', -14, -0.5); a(T('s06'), 'womp', -20)
# 7 the switch
a(S7, 'whoosh', -22); a(T('n11', 0.2), 'marker', -16); a(T('n11', 0.55), 'swoosh_up', -16); a(W('n11', 'twenty'), 'stamp', -12)
a(T('n12', 0.3), 'swap', -10); a(T('n12', 0.32), 'pfft', -14); a(T('s07'), 'pfft', -16); a(T('y04'), 'subhit', -12)
a(T('n13'), 'powerup', -14)
for k in range(10): a(T('n13') + 0.1 + k * 0.22, 'coin', -22, 0.2)
a(T('n13') + 2.3, 'kaching', -14); a(T('s08') - 0.3, 'pfft', -22)
# 8 title + 9 CTA
a(S8 + 0.2, 'subhit', -12); a(S8 + 1.0, 'sparkle', -20); a(S9 + 0.4, 'pop', -14); a(S9 + 1.2, 'swoosh_up', -18); a(W('n15', 'the link'), 'ding' if False else 'bell', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin29A_vo.wav', f'{E}/public/sfx', '/tmp/fin29A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin29A_pre.wav', M + 'film_meadow.wav', f'{P}/filmA_mix.wav', '-18'], check=True); print('fin29 A -> filmA_mix.wav')
