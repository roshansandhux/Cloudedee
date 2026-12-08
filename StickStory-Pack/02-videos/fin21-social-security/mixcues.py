# SFX cue sheet for fin21 (Social Security, no Shorts), then mix (mix_stick.py) and music (add_music.sh, -12 dB owner rule 2026-12-02).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin21-social-security'; P = f'{E}/public/fin21-social-security'
MUSIC_DB = '-12'
J = json.load(open(f'{D}/fin21_lines.json')); I = {l['id']: l for l in J['lines']}
T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
CH = ['f305', 'f307', 'f312', 'f317', 'f321', 'f326', 'f330', 'f334', 'f337', 'f343', 'f348', 'f355', 't312']
c += [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -16} for k in CH] + [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
c += [{'t': W('f301', 'twenty two'), 'name': 'boom', 'gain': -15}, {'t': W('f302', 'Not because of a stock'), 'name': 'thud', 'gain': -16}, {'t': W('f302', 'Not because of a war'), 'name': 'thud', 'gain': -16}, {'t': W('f302', 'run dry'), 'name': 'riser', 'gain': -20}]
c += [{'t': W('f303', k), 'name': 'pop', 'gain': -16} for k in ('Probably you', 'parents', 'coffee')] + [{'t': T('t301', 0.2), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f309', 'Twenty two'), 'name': 'click', 'gain': -16}, {'t': W('f310', 'collected'), 'name': 'powerup', 'gain': -18}, {'t': T('t302', 0.3), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f312', 'Twelve point four'), 'name': 'click', 'gain': -15}, {'t': W('f314', "It doesn't"), 'name': 'thud', 'gain': -15}, {'t': T('t303', 0.2), 'name': 'boing', 'gain': -19}, {'t': W('f316', 'seventy one'), 'name': 'pop', 'gain': -16}]
c += [{'t': T('j301', 0.02), 'name': 'sparkle', 'gain': -18}, {'t': W('f318', 'two point five six'), 'name': 'click', 'gain': -16}, {'t': W('f319', 'flipped'), 'name': 'womp', 'gain': -19}, {'t': W('f320', 'gap'), 'name': 'thud', 'gain': -15}, {'t': T('t304', 0.3), 'name': 'boing', 'gain': -20}]
c += [{'t': W('f322', 'Today'), 'name': 'thud', 'gain': -15}, {'t': W('f323', 'grumpy'), 'name': 'womp', 'gain': -19}, {'t': T('t305', 0.4), 'name': 'boing', 'gain': -19}, {'t': W('f325', 'twenty thirty two'), 'name': 'boom', 'gain': -16}]
c += [{'t': W('f326', 'late twenty'), 'name': 'boom', 'gain': -15}, {'t': W('f327', 'does not go'), 'name': 'swoosh_up', 'gain': -18}, {'t': W('f328', 'twenty two'), 'name': 'thud', 'gain': -14}, {'t': T('t306', 0.4), 'name': 'boing', 'gain': -19}]
c += [{'t': W('f331', 'twenty two'), 'name': 'womp', 'gain': -18}, {'t': W('f332', 'four hundred'), 'name': 'thud', 'gain': -15}, {'t': T('r305', 0.2), 'name': 'boing', 'gain': -19}, {'t': T('s301', 0.03), 'name': 'boing', 'gain': -18}, {'t': T('r306') + 1.0, 'name': 'whoosh', 'gain': -17}]
c += [{'t': W('f334', 'months away'), 'name': 'riser', 'gain': -20}] + [{'t': W('f335', k), 'name': 'pop', 'gain': -15} for k in ('sixty five', 'taxing', 'raised payroll')] + [{'t': W('f336', 'last minute'), 'name': 'thud', 'gain': -15}, {'t': T('t307', 0.3), 'name': 'boing', 'gain': -20}]
c += [{'t': W('f337', 'four point four'), 'name': 'boom', 'gain': -16}] + [{'t': W(k, w), 'name': 'click', 'gain': -14} for k, w in (('f338', 'Lever one'), ('f339', 'Lever two'), ('f340', 'Lever three'), ('f340', 'Lever four'), ('f340', 'lever five'))]
c += [{'t': W('f341', 'Every fix'), 'name': 'thud', 'gain': -15}, {'t': T('s302', 0.03), 'name': 'boing', 'gain': -18}, {'t': T('f342') + 0.3, 'name': 'thud', 'gain': -14}]
c += [{'t': T(k) + 0.2, 'name': 'pop', 'gain': -15} for k in ('f344', 'f345', 'f346')] + [{'t': T('t310', 0.6), 'name': 'sparkle', 'gain': -18}]
c += [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ('f349', 'f350', 'f351', 'f352', 'f353', 'f355', 'f356', 'f357', 'f358')] + [{'t': T('t311', 0.2), 'name': 'boing', 'gain': -18}, {'t': T('f354'), 'name': 'click', 'gain': -15}]
c += [{'t': T('j307', 0.6), 'name': 'whoosh', 'gain': -18}, {'t': W('f360', 'If this'), 'name': 'powerup', 'gain': -18}]
c.sort(key=lambda x: x['t'])
cues = f'{D}/fin21_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
pre = '/tmp/fin21_pre.wav'
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/vo.wav', f'{E}/public/sfx', pre], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + 'dark_news.wav', f'{P}/mix.wav', MUSIC_DB], check=True); print('fin21 -> mix.wav')
