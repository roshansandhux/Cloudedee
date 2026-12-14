# fin24 version B (Finn narrates, ~10 min): film SFX + music-box bed at -12 dB (owner rule).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin24-compare'; P = f'{E}/public/fin24-compare'
J = json.load(open(f'{D}/fin24_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
T2 = lambda k: I[k]['t2']
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for k in ['f06', 'f08', 'f16', 'f21', 'f27', 'f31', 'f35', 'f42', 'f49', 'f57', 'f63']: a(T(k) - 2.2, 'boom', -20)
a(0.2, 'whoosh', -20); a(W('f02', 'nineteen'), 'thud', -15); a(W('f04', 'one million'), 'powerup', -18)
for k in ['s01', 's02', 's03', 's04', 's05', 's06', 's07', 's08', 's09', 's10', 's11', 's12']: a(T(k) - 0.15, 'shadowin', -22)
for i, w in enumerate(['beach', 'car', 'party', 'friend']): a(W('f10', w), 'pop', -18)
a(W('f12', 'rigged'), 'thud', -15); a(T('f13', 0.2), 'blip', -18)
a(W('f17', 'taps'), 'click', -12); a(W('f17', 'taps') + 0.6, 'thud', -14); a(T('f18b'), 'womp', -18)
for w in ['sixty', 'fifty', 'seventy', 'shirt', 'delivery']: a(W('f23', w), 'blip', -19)
a(T('f25'), 'whoosh', -20); a(W('f26', 'ten'), 'pop', -15); a(W('f26', 'three hundred'), 'thud', -14)
a(W('f28', 'card says'), 'powerup', -20); a(W('f28', 'says no'), 'error', -18); a(T('f30', 0.4), 'typekey', -16); a(T('f30b'), 'tick', -18)
for w in ['eighty nine', 'insurance', 'rent']: a(W('f32', w), 'error', -19)
a(T('f33'), 'whoosh', -20); a(T('f35') - 0.3, 'heartbeat', -16); a(T('f36'), 'heartbeat', -16); a(W('f36', 'nine thousand'), 'thud', -14)
a(W('f37', 'twenty two'), 'boom', -17); a(W('f39', 'twenty five'), 'thud', -14); a(T('f41'), 'womp', -18)
a(T('s10') - 0.4, 'crack', -18); a(T('f44'), 'drone', -22); a(T('f45b'), 'whoosh', -20)
a(W('f47', 'camera'), 'swoosh_up', -16); a(W('f47', 'camera') + 0.5, 'shadowin', -18); a(T('y04'), 'boom', -14)
for k in ['f50', 'f51', 'f52', 'f53', 'f54']: a(T(k), 'pop', -15)
a(T('f56'), 'tick', -18); a(T('s11') - 0.6, 'slap', -12)
a(T('f58', 0.6), 'sparkle', -22); a(W('f60', 'forty'), 'powerup', -16); a(W('f62', 'million'), 'thud', -14)
a(T2('y05') + 0.2, 'sparkle', -18); a(T('f67', 0.25), 'pop', -14)
c.sort(key=lambda x: x['t'])
json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(f'{D}/fin24_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/fin24_cues.json', f'{P}/vo.wav', f'{E}/public/sfx', '/tmp/fin24_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin24_pre.wav', M + 'film_musicbox.wav', f'{P}/mix.wav', '-12'], check=True); print('fin24 B -> mix.wav')
