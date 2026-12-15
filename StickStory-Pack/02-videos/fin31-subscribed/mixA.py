# fin31 version A mix: voices (buildvoA) + film SFX + bubble-pop synth bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin31-subscribed'; P = f'{E}/public/fin31-subscribed'; DUR = 160.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
A = json.load(open(f'{D}/filmA_vo.json'))['lines']; I = {l['id']: l for l in A}
T = lambda k, fr=0: I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr
def W(k, w): l = I[k]; i = l['text'].lower().find(w.lower()); return l['t'] + (l['t2'] - l['t']) * (max(i, 0) / len(l['text']))
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
for l in A:   # soft typewriter ticks for narrator/hero/Ida words; a bubble before Otto lines
    if l['who'] != 'otto':
        if l['id'] != 'n15':
            for k in range(0, min(len(l['text']), 46), 2): a(l['t'] + k * 0.035, 'typekey', -32)
    else: a(l['t'] - 0.3, 'bubble', -20, 0.3)
S2 = T('n04') - 0.3; S3 = T('n06') - 0.3; S4 = T('n09') - 0.4; S5 = T('n10') - 0.3; S6 = T('n12') - 0.3; S7 = T('n14') - 0.2; S8 = T('n15') - 0.3
# 1 the free trial
a(T('n01', 0.4), 'notify', -18); a(T('n02', 0.6), 'click', -14); a(T('n02', 0.62), 'pop', -18)
a(T('o01') - 0.5, 'bubble', -16); a(T('o01') - 0.3, 'boing', -22); a(T('o01', 0.7), 'squelch', -14); a(T('y01'), 'womp', -24)
a(T('n03') - 0.1, 'whoosh', -22); a(T('n03'), 'notify', -12); a(T('n03', 0.1), 'cardswipe', -18); a(W('n03', 'whole idea'), 'renew', -18)
# 2 montage – one new arm per subscription
for k in range(10):
    t0 = T('n04', 0.05) + (T('n05', 0.6) - T('n04', 0.05)) * (k + 1) / 10; a(t0 - 0.05, 'squelch', -22, 0.2); a(t0, 'notify', -24); a(t0 + 0.05, 'renew', -28)
a(T('o03', 0.6), 'squelch', -16); a(W('n05', 'nobody'), 'pop', -18)
# 3 the friend + the receipt
a(S3 + 0.2, 'whoosh', -22); a(T('y02'), 'womp', -22); a(W('n07', 'eighty-six'), 'pop', -16); a(W('n07', 'two hundred'), 'riser', -18)
for k in range(11): a(T('n08', 0.05) + (W('n08', 'two hundred') - T('n08', 0.05)) * k / 11, 'register', -24)
a(W('n08', 'two hundred'), 'subhit', -8); a(W('n08', 'two hundred') + 0.05, 'kaching', -14); a(W('n08', 'twenty-six'), 'stamp', -14)
a(T('y03'), 'heartbeat', -18); a(T('o04'), 'boing', -20)
# 4 library
a(S4, 'whoosh', -22); a(S4 + 0.5, 'pageturn', -16); a(T('i01', 0.3), 'pageturn', -18); a(T('i02', 0.3), 'bell', -18); a(T('i02', 0.4), 'pop', -18)
a(T('i03', 0.45), 'subhit', -10); a(T('i03', 0.5), 'drip', -14); a(T('i03', 0.8), 'drip', -16)
# 5 cancel
a(S5, 'whoosh', -22)
for t0 in [W('n10', 'the gym'), W('n10', 'the meal kit'), W('n10', 'two shows'), W('n10', 'never watched'), W('n10', 'two apps'), W('n10', 'apps, no') + 0.3]:
    a(t0, 'unsub', -14); a(t0 + 0.1, 'stamp', -20); a(t0 + 0.3, 'poof', -22)
a(T('o05'), 'squelch', -18); a(T('y05'), 'slap', -22); a(W('n11', 'a hundred'), 'kaching', -12); a(T('o06'), 'shrink', -16)
# 6 invest
a(S6, 'whoosh', -22); a(T('n12', 0.15), 'notify', -14); a(T('n12', 0.2), 'powerup', -18)
for k in range(8): a(T('n12', 0.3) + k * 0.7, 'coin', -24, 0.2)
a(T('n13', 0.05), 'riser', -18); a(T('n13', 0.95), 'kaching', -12); a(T('o07') - 0.3, 'bubble', -16); a(T('o07', 0.5), 'pop', -20)
# 7 title + 8 CTA
a(S7 + 0.2, 'subhit', -12); a(S7 + 1.0, 'sparkle', -20); a(S8 + 0.4, 'pop', -14); a(S8 + 1.2, 'swoosh_up', -18); a(W('n15', 'the link'), 'bell', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin31A_vo.wav', f'{E}/public/sfx', '/tmp/fin31A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin31A_pre.wav', M + 'film_bubble.wav', f'{P}/filmA_mix.wav', '-15'], check=True); print('fin31 A -> filmA_mix.wav')
