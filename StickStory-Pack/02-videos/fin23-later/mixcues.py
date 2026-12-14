# Version B (Finn narrates, ~10 min): light SFX (film style) + piano bed at -12 dB (owner rule).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin23-later'; P = f'{E}/public/fin23-later'
J = json.load(open(f'{D}/fin23_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for k in ['f07', 'f09', 'f16c', 'f17', 'f23', 'f31', 'f43', 'f47', 'f55']: a(T(k) - 2.2, 'boom', -20)
a(T('l01') - 0.3, 'boom', -17); a(W('f04', 'four hundred'), 'thud', -14)
for i in range(6): a(T('f05') + i * 0.55, 'sparkle', -26)
a(T('f12', 0.5), 'whoosh', -22); a(W('f14', 'Next month'), 'thud', -17)
for t in (W('f21', 'Sale'), W('f21', 'Free'), W('f21', 'Only three'), W('f21', 'Buy now')): a(t, 'blip', -18)
a(T('f24', 0.6), 'error', -17); a(T('f25', 0.3), 'swoosh_up', -20); a(W('f35', 'seven hundred'), 'powerup', -18); a(T('y06'), 'thud', -15)
a(W('f39', 'One missing'), 'womp', -18); a(W('f41', 'three hundred'), 'thud', -16)
for k in ['f48', 'f49', 'f50', 'f51', 'f52', 'f53']: a(T(k), 'pop', -15)
a(T('f47', 0.6), 'thud', -13); a(T('f55', 0.6), 'tick', -14); a(W('y08', 'No'), 'boom', -14); a(T('f57', 0.3), 'click', -12); a(T('f60'), 'powerup', -16); a(T('f66', 0.4), 'pop', -14)
c.sort(key=lambda x: x['t'])
json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(f'{D}/fin23_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/fin23_cues.json', f'{P}/vo.wav', f'{E}/public/sfx', '/tmp/fin23_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin23_pre.wav', M + 'film_piano.wav', f'{P}/mix.wav', '-12'], check=True); print('fin23 B -> mix.wav')
