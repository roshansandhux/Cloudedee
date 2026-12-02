# SFX cue sheets for fin13 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin16-rent-vs-buy'; P = f'{E}/public/fin16-rent-vs-buy'
MUSIC_DB = '-12'  # owner 2026-12-02: music a little lower than before (-9)
def run(name, wav, out, music, extra_fn, mdb=None):
    J = json.load(open(f'{D}/{name}_lines.json')); I = {l['id']: l for l in J['lines']}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
    c += extra_fn(T, W, I); c.sort(key=lambda x: x['t'])
    cues = f'{D}/{name}_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/{wav}', f'{E}/public/sfx', pre], check=True)
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + music, f'{P}/{out}', mdb or MUSIC_DB], check=True); print(name, '->', out)
CH = ['f704', 'f707', 'f713', 'f717', 'f725', 'f731', 'f736', 'f740', 'f745', 'f750', 'f758', 'f764', 'f768', 'f771', 't717']
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -16} for k in CH]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
    ex += [{'t': 0.3, 'name': 'pop', 'gain': -17}, {'t': W('t701', 'three thousand'), 'name': 'boom', 'gain': -15}, {'t': T('f702', 0.1), 'name': 'swoosh_up', 'gain': -19}, {'t': T('h701', 0.1), 'name': 'boing', 'gain': -18}]
    ex += [{'t': W('f707', 'record low'), 'name': 'thud', 'gain': -15}, {'t': T('f709', 0.4), 'name': 'riser', 'gain': -20}, {'t': T('f710', 0.2), 'name': 'pop', 'gain': -16}, {'t': T('f712', 0.1), 'name': 'boom', 'gain': -15}, {'t': T('h702', 0.5), 'name': 'womp', 'gain': -19}]
    ex += [{'t': T('f715'), 'name': 'pop', 'gain': -16}, {'t': T('f715') + 1.5, 'name': 'pop', 'gain': -16}, {'t': W('f715', 'over eight'), 'name': 'thud', 'gain': -15}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ['f719', 'f720']] + [{'t': W('f721', 'insurance'), 'name': 'pop', 'gain': -15}, {'t': T('f722'), 'name': 'pop', 'gain': -15}, {'t': T('f723', 0.4), 'name': 'boom', 'gain': -15}, {'t': T('r704', 0.7), 'name': 'boing', 'gain': -19}]
    ex += [{'t': T('f727') + 0.5, 'name': 'swoosh_up', 'gain': -18}, {'t': T('t706', 0.3), 'name': 'error', 'gain': -18}, {'t': T('s701', 0.1), 'name': 'boing', 'gain': -18}, {'t': T('f729') + 0.5, 'name': 'riser', 'gain': -20}]
    ex += [{'t': T('f732'), 'name': 'pop', 'gain': -15}, {'t': T('f733'), 'name': 'pop', 'gain': -15}, {'t': T('t707', 0.4), 'name': 'boing', 'gain': -18}, {'t': T('f735', 0.4), 'name': 'thud', 'gain': -15}]
    ex += [{'t': T('f737', 0.2), 'name': 'sparkle', 'gain': -18}, {'t': T('f738') + 0.4, 'name': 'swoosh_up', 'gain': -19}] + [{'t': T('f739') + 0.5 + i * 0.8, 'name': 'click', 'gain': -16} for i in range(4)]
    ex += [{'t': W('f742', k), 'name': 'pop', 'gain': -15} for k in ['mortgage interest', 'property tax', 'insurance', 'repairs']] + [{'t': T('f744', 0.2), 'name': 'sparkle', 'gain': -18}]
    ex += [{'t': T('f746'), 'name': 'click', 'gain': -15}, {'t': W('f747', 'twenty thousand'), 'name': 'click', 'gain': -15}, {'t': W('f747', 'divide'), 'name': 'click', 'gain': -15}, {'t': T('t710', 0.3), 'name': 'boing', 'gain': -18}, {'t': T('f749', 0.3), 'name': 'error', 'gain': -18}]
    ex += [{'t': T('f754') + 1.0, 'name': 'riser', 'gain': -19}, {'t': T('f754') + 1.2, 'name': 'whoosh', 'gain': -16}, {'t': T('f755', 0.6), 'name': 'thud', 'gain': -15}, {'t': T('f756', 0.5), 'name': 'boom', 'gain': -15}, {'t': T('t712', 0.3), 'name': 'sparkle', 'gain': -17}]
    ex += [{'t': T(k), 'name': 'swoosh_up', 'gain': -17} for k in ['f759', 'f761', 'f762']] + [{'t': T('f763', 0.1), 'name': 'boom', 'gain': -15}]
    ex += [{'t': T('f765', 0.3), 'name': 'thud', 'gain': -16}, {'t': T('f766') + 1, 'name': 'swoosh_up', 'gain': -18}, {'t': T('t714', 0.6), 'name': 'womp', 'gain': -18}, {'t': T('f767', 0.2), 'name': 'sparkle', 'gain': -18}]
    ex += [{'t': T('f769') + 0.5 + i * 0.8, 'name': 'pop', 'gain': -17} for i in range(3)] + [{'t': T('f770') + 0.5 + i * 0.8, 'name': 'pop', 'gain': -17} for i in range(3)] + [{'t': T('s702', 0.1), 'name': 'boing', 'gain': -18}]
    ex += [{'t': T(k) - 0.1, 'name': 'pop', 'gain': -15} for k in ['f772', 'f773', 'r715', 'f774', 't716', 'f775']]
    ex += [{'t': T('f778') + 1, 'name': 'sparkle', 'gain': -18}, {'t': T('f779') + 1.2, 'name': 'powerup', 'gain': -18}]
    return ex
def s1(T, W, I):
    return [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': 0.2, 'name': 'pop', 'gain': -17}] + [{'t': T('f7a2') + d, 'name': 'pop', 'gain': -15} for d in (-0.2, 0.8, 2.8, 4.4)] + [{'t': T('t7a2', 0.2), 'name': 'boom', 'gain': -15}, {'t': T('ctx16') - 0.3, 'name': 'whip', 'gain': -16}]
def s2(T, W, I):
    return [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': 0.3, 'name': 'pop', 'gain': -17}] + [{'t': T('f7b2') + d, 'name': 'pop', 'gain': -15} for d in (1.2, 2.2, 3.2, 4.2)] + [{'t': T('t7b1', 0.4), 'name': 'boing', 'gain': -18}, {'t': T('f7b4', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': T('ctx16') - 0.3, 'name': 'whip', 'gain': -16}]
run('fin16', 'vo.wav', 'mix.wav', 'curious_explainer.wav', main); run('fin16s1', 's1_vo.wav', 's1_mix.wav', 'tech_pulse.wav', s1, '-15'); run('fin16s2', 's2_vo.wav', 's2_mix.wav', 'lofi_chill.wav', s2, '-15')  # Shorts: music -15 dB (owner 2026-12-02)
