# fin29 version B (Finn narrates, ~10.5 min): mosquito/slurp/coin/swap SFX + film_meadow bed at -12 dB (owner rule).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin29-fees'; P = f'{E}/public/fin29-fees'
J = json.load(open(f'{D}/fin29_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for k in ['f06', 'f08', 'f11', 'f15', 'f21', 'f24', 'f26', 'f29', 'f32', 'f35', 'f39', 'f41', 'f47']: a(T(k) - 2.2, 'boom', -20)
for l in J['lines']:
    if l['who'] == 'sip': a(l['t'] - 0.5, 'mosq', -26)
# open
a(0.3, 'subhit', -14); a(W('f01', 'forty years'), 'thud', -14); a(T('f02'), 'whoosh', -20); a(W('f02', 'tiny straw'), 'slurp', -14)
for i in range(4): a(W('f03', 'Every month') + i * 1.3 + 0.8, 'coin', -20)
a(W('f04', 'something lands') - 0.6, 'mosq', -12); a(W('f04', 'bow tie'), 'pop', -16); a(T('s01', 0.9), 'slurp', -16); a(T('f05', 0.5), 'slurp', -18)
# straw
for w in ['People', 'computers', 'paperwork', 'profit']: a(W('f08', w), 'pop', -16)
a(W('f09', 'expense ratio'), 'stamp', -14); a(W('f09', 'straight out'), 'slurp', -14); a(T('y01'), 'womp', -18)
a(W('f10', 'never write'), 'stamp', -14)
for i in range(8): a(W('f10b', 'Leave it') + i * 0.5, 'drip', -20)
a(W('f10b', 'one day'), 'thud', -14)
# one percent
for i in range(10): a(T('f11') + i * 0.08, 'blip', -24)
a(W('f11', 'hundred dollars'), 'coin', -14); a(T('y02'), 'pop', -16); a(W('f12', "It's one percent of"), 'subhit', -12)
for i in range(7): a(T('f13') + 0.2 + i * 0.18, 'blip', -20)
a(W('f13', 'Sip takes'), 'slurp', -12); a(W('f13', 'one seventh'), 'stamp', -14); a(T('s03'), 'slurp', -16)
for w in ['Not next', 'twenty years', 'Never.']: a(W('f14', w), 'pop', -15)
# forty years
a(W('f15', 'two hundred'), 'register', -16); a(T('f16'), 'powerup', -16); a(W('f17', 'Now add'), 'mosq', -16); a(W('f17', 'nine hundred'), 'womp', -16)
a(T('y03'), 'heartbeat', -18); a(T('f18'), 'subhit', -10); a(T('f18') + 0.05, 'stamp', -14); a(T('s04'), 'slurp', -14)
for i in range(8): a(T('f19') + i * 0.35, 'blip', -18)
a(W('f19', 'ten thousand'), 'kaching', -14); a(W('f20', 'hundred and twenty-seven'), 'register', -16); a(W('f20', 'The other'), 'whoosh', -18); a(T('y04'), 'pop', -15)
# proof
a(T('f21', 0.3), 'swoosh_up', -18); a(W('f22', 'quarter percent'), 'powerup', -18); a(W('f23', 'one percent'), 'womp', -18); a(W('f23', 'Almost thirty'), 'stamp', -14); a(T('s06'), 'sparkle', -18)
# cousins
for w in [('f24', 'sales load'), ('f24', 'account fees'), ('f25', 'advisers'), ('f25', 'workplace')]: a(W(*w) - 0.3, 'mosq', -18); a(W(*w), 'pop', -16)
a(T('f25b'), 'marker', -16)
# how big
a(T('f26') + 0.4, 'blip', -16); a(W('f26', 'zero point four'), 'blip', -16); a(W('f27', 'zero point zero five'), 'sparkle', -16); a(W('f28', 'about a hundred'), 'stamp', -14); a(T('y05'), 'pop', -16)
# Bea
a(T('f29'), 'hum', -24); a(T('f29') + 3, 'hum', -26); a(T('b01') - 0.4, 'step', -24); a(T('b02'), 'honey', -16); a(T('b02') + 1, 'hum', -24); a(T('f30'), 'swoosh_up', -18); a(W('f31', 'paying without'), 'thud', -14)
# find it
a(T('f32'), 'marker', -16); a(T('b04') - 0.4, 'step', -22); a(W('f33', 'fee disclosure'), 'swoosh_up', -16); a(W('f34', 'What do I'), 'pop', -16); a(W('y07', 'one point'), 'stamp', -14); a(T('s09'), 'womp', -18)
# switch
a(W('f35', 'So he did'), 'swap', -10); a(W('f35', 'So he did') + 0.1, 'pfft', -14); a(W('f36', 'In a normal'), 'blip', -16); a(T('s10'), 'pfft', -16); a(T('y08'), 'subhit', -12)
a(T('f37'), 'powerup', -14)
for i in range(8): a(T('f37') + 0.4 + i * 0.4, 'coin', -20)
a(W('f37', 'one point two'), 'kaching', -14); a(W('f38', 'about eighteen'), 'stamp', -14); a(T('s11'), 'pfft', -18)
# cheap
for i in range(6): a(T('f39') + 0.6 + i * 0.3, 'pop', -22)
a(T('f40'), 'whoosh', -18); a(W('f40', 'So paying'), 'stamp', -14); a(T('b06'), 'honey', -18); a(T('y09'), 'pop', -16)
# moves
for k in ['f42', 'f43', 'f44', 'f45', 'f46']: a(T(k), 'marker', -15); a(T(k) + 0.05, 'pop', -16)
# small + outro
for i in range(6): a(T('f47') + 0.5 + i * 1.2, 'coin', -22)
a(T('s12') - 0.2, 'pfft', -20); a(T('y10'), 'sparkle', -20); a(T('f49', 0.6), 'sparkle', -16); a(T('f50', 0.2), 'pop', -14)
c.sort(key=lambda x: x['t'])
json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(f'{D}/fin29_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/fin29_cues.json', f'{P}/vo.wav', f'{E}/public/sfx', '/tmp/fin29_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin29_pre.wav', M + 'film_meadow.wav', f'{P}/mix.wav', '-12'], check=True); print('fin29 B -> mix.wav')
