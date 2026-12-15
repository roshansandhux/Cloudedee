# fin31 version B (Finn narrates, ~10.5 min): notify/bubble/squelch/unsub/pageturn/renew SFX + film_bubble bed at -12 dB (owner rule).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin31-subscribed'; P = f'{E}/public/fin31-subscribed'
J = json.load(open(f'{D}/fin31_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -40, 'loop': True}]
def a(t, n, g): c.append({'t': round(t, 3), 'name': n, 'gain': g})
for k in ['f06', 'f07', 'f12', 'f17', 'f22', 'f27', 'f32', 'f37', 'f41', 'f45', 'f51']: a(T(k) - 2.2, 'boom', -20)
for l in J['lines']:
    if l['who'] == 'otto': a(l['t'] - 0.3, 'bubble', -20)
# open
a(0.3, 'subhit', -14); a(W('f01', 'Most people'), 'pop', -16); a(W('f02', 'two hundred'), 'riser', -18); a(T('f02', 0.6), 'kaching', -14); a(W('f02', 'two and a half'), 'stamp', -14)
a(T('f03'), 'whoosh', -22); a(T('o01') - 0.4, 'boing', -20); a(T('f04', 0.3), 'squelch', -16)
for i in range(10): a(T('f04', 0.3) + i * 0.3, 'notify', -26)
a(T('f05', 0.4), 'pop', -16)
# intro
a(W('f06', 'Subscriptions'), 'sparkle', -16); a(W('f06', 'never feel'), 'renew', -18)
# trial
a(T('f07', 0.1), 'notify', -16); a(W('f08', 'Your card'), 'cardswipe', -14); a(T('y01'), 'pop', -18); a(T('o02') - 0.3, 'boing', -22)
a(W('f09', 'Doing nothing') + 0.6, 'stamp', -12); a(T('f10'), 'notify', -12); a(T('f10', 0.05), 'register', -16); a(T('f10b', 0.1), 'renew', -14); a(T('f10b', 0.12), 'pop', -16); a(T('f11', 0.1), 'squelch', -14)
# arms
for w in [('f12', 'Another show'), ('f12', 'Then music'), ('f12', 'second music'), ('f13', 'a gym'), ('f13', 'meal kit'), ('f14', 'A cloud'), ('f14', 'An app for'), ('f14', 'A news'), ('f14', 'A game'), ('f14', 'relax')]:
    a(W(*w), 'squelch', -20); a(W(*w) + 0.05, 'notify', -22)
a(W('f13', 'twice'), 'womp', -22); a(T('o04', 0.6), 'squelch', -16); a(W('f15', 'Nine'), 'pop', -18); a(W('f15', 'Eleven'), 'pop', -18); a(T('f16', 0.05), 'thud', -16); a(W('f16', 'A small one'), 'blip', -16)
# why
a(W('f17', 'First'), 'pop', -14); a(W('f17', 'cash'), 'cardswipe', -18); a(W('f17', 'only notices'), 'heartbeat', -20); a(T('f18', 0.02), 'pop', -14)
for i in range(11): a(T('f18', 0.05) + i * 0.08, 'coin', -26)
a(T('f19', 0.02), 'pop', -14)
for w in ['third', 'twelfth', 'twenty-ninth']: a(W('f19', w), 'notify', -18)
a(T('y02'), 'pop', -18); a(W('f20', 'three out'), 'swoosh_up', -18); a(W('o05', 'Shh'), 'whoosh', -24); a(W('f21', 'hiding'), 'squelch', -18); a(T('f21b', 0.2), 'marker', -18)
# number
a(T('f22', 0.1), 'pop', -18); a(T('y03'), 'womp', -22); a(T('f23', 0.1), 'swoosh_up', -18); a(W('f23', 'wrote down'), 'scribble', -12)
for i in range(11): a(T('f24', 0.05) + (T('f24', 0.9) - T('f24', 0.05)) * i / 11, 'register', -24)
a(W('f24', 'Two hundred'), 'subhit', -10); a(W('f24', 'Two hundred') + 0.05, 'kaching', -14); a(T('f25', 0.02), 'stamp', -14); a(W('f25', 'car'), 'honk' if False else 'boing', -20)
a(T('y04'), 'heartbeat', -18); a(T('o06'), 'boing', -20); a(W('f26', 'Five hundred'), 'stamp', -12); a(W('f26', 'one sandwich'), 'womp', -18)
# tricks
for k in ['f27', 'f28', 'f29', 'f30', 'f31']: a(T(k), 'pop', -14)
a(W('f27', 'goes up'), 'swoosh_up', -18); a(W('f28', 'Tomorrow'), 'alarm', -22); a(T('o07'), 'renew', -14); a(T('o07', 0.05), 'pop', -14)
for i, w in enumerate(['a menu', 'sub-menu', 'survey', 'a special', 'second special', 'phone call']): a(W('f29', w), 'click', -16)
a(W('f30', 'quietly starts'), 'notify', -14); a(T('o08'), 'squelch', -18); a(W('f31', 'They just say'), 'pop', -16)
# ida
a(T('f32', 0.1), 'pageturn', -14); a(T('i01', 0.3), 'pageturn', -18); a(T('f32b', 0.2), 'stamp', -18); a(T('i02', 0.2), 'bell', -16); a(T('i03', 0.5), 'subhit', -10); a(T('i03', 0.55), 'drip', -14)
a(W('f34', 'Ida'), 'swap', -18); a(T('i04', 0.3), 'sparkle', -18); a(T('f35', 0.2), 'pageturn', -18); a(W('f35', 'sign up again'), 'pop', -18); a(T('f36', 0.3), 'scribble', -12)
# cut
for w in ['The gym', 'The meal', 'Two shows', 'No and no', 'The money app']: a(W('f37', w), 'unsub', -14); a(W('f37', w) + 0.3, 'poof', -22)
a(T('f37', 0.95), 'unsub', -14); a(T('o09'), 'squelch', -18); a(T('y06'), 'slap', -22); a(W('f38', 'A hundred'), 'kaching', -12)
for i in range(8): a(W('f39', 'each website') + i * 0.6, 'click', -18)
a(W('f40', 'half price'), 'pop', -14); a(W('f40', 'A cheaper'), 'stamp', -12); a(T('o10'), 'shrink', -14)
# rules
a(W('f41', 'In twenty'), 'pop', -16); a(T('f42', 0.15), 'stamp', -12); a(W('f42', 'California'), 'pop', -18)
for w in ['a list', 'a calendar', "Ida's"]: a(W('f43', w), 'pop', -16)
a(T('i06', 0.2), 'pageturn', -18); a(W('f44', 'screenshot'), 'click', -12); a(W('f44', 'call your bank'), 'whoosh', -18); a(T('f44b', 0.2), 'pop', -18)
# moves
for k in ['f45', 'f46', 'f47', 'f48', 'f49', 'i07']: a(T(k), 'marker', -15); a(T(k) + 0.05, 'pop', -16)
a(W('f50', 'Ida always'), 'boing', -20)
# end + outro
a(T('f51', 0.05), 'pop', -16); a(W('f51', 'six dollars'), 'whoosh', -20); a(W('f51', 'set up'), 'notify', -12); a(W('f51', 'set up') + 0.1, 'powerup', -16)
for w in ['Ten years', 'Twenty years', 'Thirty years']: a(W('f52', w), 'kaching', -16)
for i in range(10): a(W('f52', 'Ten years') + i * 0.5, 'coin', -24)
a(T('f53', 0.2), 'swap', -18); a(T('o11'), 'squelch', -18); a(T('y07'), 'pop', -18); a(T('f53b', 0.3), 'sparkle', -18); a(W('f54', "Otto's not"), 'stamp', -14)
a(W('f55', 'Subscribe for'), 'pop', -14); a(W('f55', 'free though'), 'kaching', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(f'{D}/fin31_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/fin31_cues.json', f'{P}/vo.wav', f'{E}/public/sfx', '/tmp/fin31_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin31_pre.wav', M + 'film_bubble.wav', f'{P}/mix.wav', '-21'], check=True); print('fin31 B -> mix.wav')
