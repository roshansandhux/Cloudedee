# SFX cue sheet for fin18 (no Shorts), then mix (mix_stick.py) and music (add_music.sh, -12 dB owner rule 2026-12-02).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin18-nvidia-senate'; P = f'{E}/public/fin18-nvidia-senate'
MUSIC_DB = '-12'
J = json.load(open(f'{D}/fin18_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
CH = ['f104', 'f107', 'f112', 'f117', 'f123', 'f128', 'f132', 'f136', 'f140', 'f144', 'f148', 'f154', 't112']
c += [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -16} for k in CH] + [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
# gavel bangs = thud
c += [{'t': T('v101') + d, 'name': 'thud', 'gain': -14} for d in (0.05, 0.5)] + [{'t': W('v103', 'Order'), 'name': 'thud', 'gain': -14}, {'t': W('v104', 'banged'), 'name': 'thud', 'gain': -15}, {'t': W('v104', 'twice'), 'name': 'thud', 'gain': -15}, {'t': T('v106'), 'name': 'thud', 'gain': -14}]
c += [{'t': W('f101', 'raised'), 'name': 'swoosh_up', 'gain': -19}, {'t': T('f102') + 0.3, 'name': 'boom', 'gain': -16}, {'t': W('f102', 'How did'), 'name': 'riser', 'gain': -21}, {'t': T('t101', 0.2), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f103', k), 'name': 'pop', 'gain': -16} for k in ('what he said', 'what it means', 'wallet')]
c += [{'t': W('f108', k), 'name': 'pop', 'gain': -16} for k in ('money', 'banks', 'rules')] + [{'t': W('r101', 'crime'), 'name': 'thud', 'gain': -15}, {'t': W('f110', 'stepped down'), 'name': 'pop', 'gain': -16}, {'t': W('f110', 'Eleven'), 'name': 'pop', 'gain': -16}, {'t': T('t102', 0.3), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f112', k), 'name': 'pop', 'gain': -16} for k in ('Chatbots', 'self driving', 'military')] + [{'t': T('g101', 0.05), 'name': 'sparkle', 'gain': -18}, {'t': W('f113', 'export controls'), 'name': 'thud', 'gain': -15}, {'t': W('f114', 'twenty five'), 'name': 'click', 'gain': -16}]
c += [{'t': W('f115', k), 'name': 'thud', 'gain': -16} for k in ('very few', 'reportedly', 'stopped')] + [{'t': T('f116') + 0.5, 'name': 'whoosh', 'gain': -17}]
c += [{'t': T('f117') + 3, 'name': 'riser', 'gain': -20}, {'t': T('f119') + 0.4, 'name': 'boom', 'gain': -16}, {'t': T('t104', 0.2), 'name': 'womp', 'gain': -19}, {'t': T('f122') + 1, 'name': 'thud', 'gain': -14}, {'t': W('f122', 'investigations'), 'name': 'thud', 'gain': -15}]
c += [{'t': W('f124', k), 'name': 'pop', 'gain': -15} for k in ('Step one', 'Step two', 'Step three')] + [{'t': T('f125') + 0.3 + i * 1.1, 'name': 'boing', 'gain': -21} for i in range(5)]
c += [{'t': W('f127', k), 'name': 'pop', 'gain': -16} for k in ('blamed', 'fined', 'lose')] + [{'t': T('f128') + 2.5, 'name': 'boom', 'gain': -16}, {'t': W('f129', 'His answer'), 'name': 'click', 'gain': -15}, {'t': W('f130', 'gossip'), 'name': 'thud', 'gain': -15}]
c += [{'t': W('f132', 'one percent'), 'name': 'womp', 'gain': -19}, {'t': T('f133') + 0.5, 'name': 'swoosh_up', 'gain': -18}, {'t': W('f134', 'without'), 'name': 'thud', 'gain': -15}, {'t': W('f135', 'one percent'), 'name': 'boom', 'gain': -16}, {'t': T('t108', 0.2), 'name': 'boing', 'gain': -19}]
c += [{'t': T('f136') + 2, 'name': 'boom', 'gain': -16}, {'t': T('s101', 0.05), 'name': 'boing', 'gain': -18}] + [{'t': W('f139', k), 'name': 'pop', 'gain': -16} for k in ('in charge', 'checks', 'truth')]
c += [{'t': T('f140') + 2, 'name': 'boom', 'gain': -16}] + [{'t': W('f141', k), 'name': 'pop', 'gain': -15} for k in ('giant market', 'new rules', 'twenty five', "don't buy")] + [{'t': T('t109', 0.2), 'name': 'boing', 'gain': -19}]
c += [{'t': T('f144') + 2, 'name': 'whoosh', 'gain': -17}, {'t': W('f145', 'subpoenas'), 'name': 'whoosh', 'gain': -17}, {'t': W('f145', 'Third'), 'name': 'whoosh', 'gain': -17}, {'t': W('f146', 'Nothing is decided'), 'name': 'thud', 'gain': -15}]
c += [{'t': W('f149', 'about seven'), 'name': 'pop', 'gain': -15}, {'t': T('t111', 0.4), 'name': 'boing', 'gain': -19}] + [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ('f150', 'f151', 'f152', 'f154', 'f155', 'f156', 'f157')] + [{'t': T('s102', 0.05), 'name': 'boing', 'gain': -18}, {'t': T('s103') + 0.5, 'name': 'whoosh', 'gain': -17}]
c += [{'t': W('t112', 'Forty seven'), 'name': 'click', 'gain': -16}, {'t': W('r109', 'Forty eight'), 'name': 'click', 'gain': -16}, {'t': W('f158', 'If this'), 'name': 'powerup', 'gain': -18}]
c.sort(key=lambda x: x['t'])
cues = f'{D}/fin18_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
pre = '/tmp/fin18_pre.wav'
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/vo.wav', f'{E}/public/sfx', pre], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + 'tech_pulse.wav', f'{P}/mix.wav', MUSIC_DB], check=True); print('fin18 -> mix.wav')
