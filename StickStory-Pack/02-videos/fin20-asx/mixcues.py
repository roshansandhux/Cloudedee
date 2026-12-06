# SFX cue sheet for fin20 (ASX, no Shorts), then mix (mix_stick.py) and music (add_music.sh, -12 dB owner rule 2026-12-02).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin20-asx'; P = f'{E}/public/fin20-asx'
MUSIC_DB = '-12'
J = json.load(open(f'{D}/fin20_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
CH = ['f205', 'f207', 'f212', 'f217', 'f223', 'f228', 'f233', 'f238', 'f244', 'f249', 'f253', 'f260', 't216']
c += [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -16} for k in CH] + [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
# hook
c += [{'t': W('f201', 'twelve percent'), 'name': 'boom', 'gain': -15}, {'t': W('f202', 'Not in a year'), 'name': 'thud', 'gain': -16}, {'t': W('f202', 'Not in a month'), 'name': 'thud', 'gain': -16}, {'t': W('f202', 'In five'), 'name': 'boom', 'gain': -15}]
c += [{'t': W('f203', 'Nothing'), 'name': 'riser', 'gain': -21}, {'t': T('t201', 0.2), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f206', k), 'name': 'pop', 'gain': -16} for k in ('what the', 'banks and rocks', 'twelve year', 'tax trick')]
# ch1-ch2
c += [{'t': W('f209', 'nine thousand'), 'name': 'click', 'gain': -16}, {'t': T('r201', 0.3), 'name': 'click', 'gain': -18}, {'t': W('f210', 'Seven'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('t202', 0.2), 'name': 'boing', 'gain': -20}]
c += [{'t': W('f212', 'pizza'), 'name': 'pop', 'gain': -15}, {'t': W('f213', 'one third'), 'name': 'pop', 'gain': -15}, {'t': W('f213', 'quarter'), 'name': 'pop', 'gain': -15}, {'t': W('f214', 'ten percent'), 'name': 'thud', 'gain': -15}, {'t': T('r202', 0.6), 'name': 'boing', 'gain': -19}]
# ch3 rocky
c += [{'t': T('k201', 0.02), 'name': 'sparkle', 'gain': -18}, {'t': T('k202', 0.3), 'name': 'womp', 'gain': -19}, {'t': W('f219', 'A I trade'), 'name': 'riser', 'gain': -21}, {'t': W('f221', 'Copper drops'), 'name': 'thud', 'gain': -15}, {'t': W('f221', 'Mining stocks'), 'name': 'thud', 'gain': -15}, {'t': T('t205', 0.5), 'name': 'boing', 'gain': -19}]
# ch4 crown
c += [{'t': W('f224', 'twelve point'), 'name': 'boom', 'gain': -15}, {'t': W('f225', 'walked'), 'name': 'swoosh_up', 'gain': -17}, {'t': W('f226', 'back near'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('t206', 0.2), 'name': 'womp', 'gain': -20}]
# ch5 twelve years
c += [{'t': W('f229', 'record'), 'name': 'sparkle', 'gain': -18}, {'t': W('f230', 'fifty four'), 'name': 'boom', 'gain': -15}, {'t': W('f231', 'twelve years'), 'name': 'thud', 'gain': -14}, {'t': T('t208', 0.15), 'name': 'boing', 'gain': -18}, {'t': T('k204', 0.3), 'name': 'womp', 'gain': -20}]
# ch6 dividends
c += [{'t': W('f233', 'slice of the profit'), 'name': 'click', 'gain': -16}, {'t': W('f235', 'about six'), 'name': 'powerup', 'gain': -18}, {'t': T('r205', 0.5), 'name': 'sparkle', 'gain': -18}, {'t': T('t210', 0.2), 'name': 'boing', 'gain': -19}]
# ch7 franking
c += [{'t': T('t211', 0.4), 'name': 'boing', 'gain': -19}, {'t': W('f240', 'thirty goes'), 'name': 'click', 'gain': -15}, {'t': W('f240', 'seventy'), 'name': 'click', 'gain': -15}, {'t': W('f241', 'note'), 'name': 'pop', 'gain': -15}, {'t': W('f243', 'two percent'), 'name': 'powerup', 'gain': -18}]
# ch8 super + swipe
c += [{'t': W('f245', 'twelve percent'), 'name': 'click', 'gain': -15}, {'t': W('f246', 'four point seven'), 'name': 'boom', 'gain': -16}, {'t': T('s201', 0.03), 'name': 'boing', 'gain': -18}, {'t': T('r208') + 1.2, 'name': 'whoosh', 'gain': -17}]
# ch9 world
c += [{'t': W('f250', 'Tiny'), 'name': 'pop', 'gain': -15}, {'t': W('f251', 'fifty eight'), 'name': 'click', 'gain': -16}, {'t': W('f252', 'miss'), 'name': 'thud', 'gain': -16}, {'t': T('k206', 0.2), 'name': 'sparkle', 'gain': -19}]
# ch10 rules + recap
c += [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ('f254', 'f255', 'f256', 'f257', 'f258', 'f260', 'f261', 'f262', 'f263')] + [{'t': T('t215', 0.2), 'name': 'boing', 'gain': -18}, {'t': T('f259'), 'name': 'click', 'gain': -15}]
c += [{'t': T('k207', 0.6), 'name': 'whoosh', 'gain': -18}, {'t': W('f265', 'If this'), 'name': 'powerup', 'gain': -18}]
c.sort(key=lambda x: x['t'])
cues = f'{D}/fin20_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
pre = '/tmp/fin20_pre.wav'
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/vo.wav', f'{E}/public/sfx', pre], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + 'curious_explainer.wav', f'{P}/mix.wav', MUSIC_DB], check=True); print('fin20 -> mix.wav')
