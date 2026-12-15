# fin30 version B (Finn narrates, ~11 min): envelope/rustle/chitter/jingle/scribble SFX + film_office bed at -12 dB (owner rule).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin30-match'; P = f'{E}/public/fin30-match'
J = json.load(open(f'{D}/fin30_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for k in ['f06', 'f07', 'f12', 'f17', 'f20', 'f26', 'f32', 'f37', 'f38', 'f41', 'f45', 'f51']: a(T(k) - 2.2, 'boom', -20)
for l in J['lines']:
    if l['who'] == 'lefty': a(l['t'] - 0.35, 'chitter', -24)
# open
a(0.3, 'subhit', -14); a(W('f01', 'fifteen'), 'kaching', -16)
for i in range(3): a(W('f01', 'here') + i * 0.15, 'pop', -18)
a(W('f01', 'no thanks'), 'stamp', -14); a(T('f02'), 'envelope', -16)
for i in range(8): a(T('f02', 0.3) + i * 0.5, 'whoosh', -28)
a(T('f03'), 'copier', -28); a(T('f03', 0.3), 'step', -22); a(W('f04', 'page forty'), 'thud', -16); a(T('l01') - 0.4, 'rustle', -16); a(T('l01') - 0.1, 'boing', -22); a(W('f05', 'three hundred'), 'jingle', -16)
# intro
a(W('f06', 'The match'), 'sparkle', -16); a(W('f06', 'free lunch'), 'envelope', -18)
# jar
a(W('f07', 'four oh one'), 'pop', -18); a(W('f08', 'Every payday'), 'whoosh', -20); a(W('f08', 'automatically'), 'coin', -16); a(W('f09', 'before income'), 'swoosh_up', -18)
a(T('y01'), 'pop', -18); a(T('f10', 0.1), 'latch', -14); a(W('f10', 'penalty'), 'stamp', -14); a(W('f11', 'twenty twenty-six'), 'blip', -16); a(W('f11', 'part that'), 'sparkle', -16)
# match
a(W('f12', 'You save'), 'coin', -14); a(W('f12', 'adds more'), 'kaching', -14); a(T('f13', 0.1), 'pop', -16); a(W('f14', 'six percent'), 'swoosh_up', -18); a(W('f14', 'adds half'), 'powerup', -16)
a(T('y02'), 'pop', -16); a(W('f15', 'No saving'), 'buzz', -16); a(T('f16', 0.05), 'pop', -18); a(W('f16', 'dollar for dollar'), 'pop', -18); a(W('f16', 'nothing at all'), 'pop', -18); a(W('f16', 'worth thousands'), 'kaching', -16)
# lefty
a(T('f17'), 'envelope', -16); a(W('f17', 'gold one'), 'sparkle', -16); a(T('l02') - 0.4, 'rustle', -16); a(T('l02') - 0.1, 'boing', -22); a(T('y04'), 'womp', -22); a(W('l03', 'Name'), 'jingle', -16)
a(W('f18', 'just stays'), 'stamp', -14); a(T('l04'), 'chitter', -22)
for k in range(12): t0 = T('f19', 0.2) + (I['f19']['t2'] - T('f19', 0.2)) * k / 12; a(t0, 'envelope', -24); a(t0 + 0.2, 'munch' if k % 3 == 0 else 'rustle', -24)
a(T('l05', 0.5), 'jingle', -16)
# why
for w in [('f21', 'Reason one'), ('f21', 'Reason two'), ('f22', 'Reason three'), ('f22', 'Reason four')]: a(W(*w), 'pop', -16)
a(T('l06', 0.3), 'pop', -14); a(W('f23', 'one in four'), 'thud', -14); a(T('f24', 0.1), 'kaching', -16); a(W('f24', 'twenty-four'), 'subhit', -12); a(W('f25', 'under thirty'), 'swoosh_up', -18); a(T('l07', 0.5), 'jingle', -16)
# math
for i in range(10): a(T('f26') + i * 0.8, 'envelope', -28)
a(T('f28', 0.3), 'riser', -18); a(T('f28', 1.0), 'kaching', -14); a(T('y05'), 'heartbeat', -18); a(W('f29', 'sixty thousand'), 'pop', -16); a(W('f29', 'Compounding'), 'powerup', -16)
a(T('l08') - 0.3, 'whoosh', -18); a(T('l08', 0.5), 'jingle', -16); a(T('y06'), 'subhit', -12); a(W('l09', 'You left'), 'stamp', -12)
a(W('f30', 'fifty percent'), 'kaching', -14); a(W('f31', 'ten percent'), 'blip', -16); a(W('f31', 'Fifty percent'), 'powerup', -14)
# gus
a(T('f32', 0.1), 'step', -22); a(T('f32', 0.3), 'step', -22); a(T('g01', 0.3), 'envelope', -14); a(W('g02', 'first day'), 'pop', -18); a(T('y07'), 'heartbeat', -20)
a(W('f34', 'twelve percent'), 'blip', -16); a(W('f34', 'about two hundred and twenty'), 'register', -16); a(W('f35', 'his jar'), 'coin', -16); a(W('f35', 'Three hundred and seventy'), 'kaching', -14)
for i in range(4): a(W('g05', 'Three percent') + i * 0.5, 'pop', -16)
a(T('f36', 0.2), 'swoosh_up', -18)
# form
a(T('f37', 0.15), 'marker', -18); a(W('f37', 'Six percent') + 0.3, 'scribble', -10); a(W('f37', 'Three of them'), 'typekey', -20); a(T('l10') - 0.5, 'whip', -16); a(T('y09'), 'subhit', -12); a(T('y09') + 0.1, 'slap', -18); a(T('l11'), 'womp', -18)
# trap
a(T('f38', 0.2), 'pop', -16); a(W('f38', 'automatically'), 'beam', -18); a(W('f38', 'automatically') + 0.3, 'scribble', -14); a(W('f39', 'three percent only'), 'womp', -16); a(T('l12', 0.4), 'munch', -16); a(W('f40', 'about a hundred'), 'stamp', -12); a(W('f40', 'So even'), 'ding' if False else 'bell', -18)
# vesting
a(T('f41', 0.2), 'tick', -18); a(W('f42', 'after up to three'), 'swoosh_up', -18); a(W('f42', 'a bit at a time'), 'swoosh_up', -18); a(T('l13', 0.6), 'pop', -16); a(T('f43', 0.1), 'pop', -16); a(W('f43', 'knowing the date'), 'marker', -16)
a(W('f44', 'fifty percent'), 'thud', -16)
# moves
for k in ['f46', 'f47', 'f48', 'f49', 'f50']: a(T(k), 'marker', -15); a(T(k) + 0.05, 'pop', -16)
# end + outro
for i in range(6): a(T('f51') + 0.3 + i * 1.0, 'envelope', -22)
a(W('f52', 'Forty years'), 'powerup', -16)
for i in range(10): a(W('f52', 'Forty years') + 0.2 + i * 0.3, 'coin', -22)
a(W('f52', 'Almost a million'), 'kaching', -14); a(W('y10', 'half'), 'whoosh', -18); a(T('l14', 0.5), 'munch', -16); a(W('f53', 'So read'), 'stamp', -14); a(T('f54', 0.2), 'pop', -14)
c.sort(key=lambda x: x['t'])
json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(f'{D}/fin30_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/fin30_cues.json', f'{P}/vo.wav', f'{E}/public/sfx', '/tmp/fin30_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin30_pre.wav', M + 'film_office.wav', f'{P}/mix.wav', '-21'], check=True); print('fin30 B -> mix.wav')
