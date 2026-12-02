# SFX cue sheets for fin13 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin13-tariffs'; P = f'{E}/public/fin13-tariffs'
def run(name, wav, out, music, extra_fn):
    J = json.load(open(f'{D}/{name}_lines.json')); I = {l['id']: l for l in J['lines']}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
    c += extra_fn(T, W, I); c.sort(key=lambda x: x['t'])
    cues = f'{D}/{name}_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/{wav}', f'{E}/public/sfx', pre], check=True)
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + music, f'{P}/{out}', '-9'], check=True); print(name, '->', out)
CH = ['f404', 'f406', 'f410', 'f416', 'f421', 'f426', 'f431', 'f435', 'f440', 'f446', 't415']
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15} for k in CH]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -18} for k in CH[1:-1]]
    ex += [{'t': 0.2, 'name': 'powerup', 'gain': -18}] + [{'t': 0.6 + i * 0.5, 'name': 'pop', 'gain': -17} for i in range(5)]
    ex += [{'t': W('f402', 'two point six'), 'name': 'riser', 'gain': -20}, {'t': W('f402', 'thirteen'), 'name': 'boom', 'gain': -14}, {'t': T('t401', 0.3), 'name': 'boing', 'gain': -17}]
    ex += [{'t': T('c401', 0.1), 'name': 'beam', 'gain': -19}, {'t': W('f408', 'twenty percent'), 'name': 'pop', 'gain': -15}, {'t': T('t403', 0.4), 'name': 'thud', 'gain': -15}, {'t': T('f409', 0.1), 'name': 'click', 'gain': -15}]
    ex += [{'t': T('f410') + 2.3, 'name': 'whoosh', 'gain': -18}, {'t': T('x403', 0.2), 'name': 'sparkle', 'gain': -18}] + [{'t': t, 'name': 'pop', 'gain': -15} for t in (T('f411'), W('f412', 'option two'), W('f412', 'option three'))]
    ex += [{'t': W('f414', 'ninety'), 'name': 'boom', 'gain': -14}, {'t': T('f415', 0.2), 'name': 'swoosh_up', 'gain': -18}, {'t': W('f417', 'twelve'), 'name': 'tick', 'gain': -14}, {'t': W('f418', 'twelve'), 'name': 'error', 'gain': -16}]
    ex += [{'t': T('r402', 0.5), 'name': 'sparkle', 'gain': -18}, {'t': W('f420', 'ouch'), 'name': 'womp', 'gain': -17}, {'t': T('f423', 0.4), 'name': 'whoosh', 'gain': -17}, {'t': W('f424', 'forty'), 'name': 'thud', 'gain': -14}, {'t': T('t406', 0.3), 'name': 'boing', 'gain': -17}]
    ex += [{'t': W('f427', 'sixteen'), 'name': 'riser', 'gain': -19}, {'t': T('f428', 0.2), 'name': 'powerup', 'gain': -17}, {'t': W('f428', 'hundred'), 'name': 'boom', 'gain': -14}, {'t': T('x406', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': T('r404', 0.6), 'name': 'womp', 'gain': -18}]
    ex += [{'t': T('f431') + 2.4, 'name': 'blip', 'gain': -17}, {'t': W('f432', 'half'), 'name': 'swoosh_up', 'gain': -18}] + [{'t': T('f433') + i * 0.8, 'name': 'pop', 'gain': -16} for i in range(3)] + [{'t': T('c403', 0.6), 'name': 'error', 'gain': -18}]
    ex += [{'t': W('f436', 'six to three'), 'name': 'boom', 'gain': -13}, {'t': W('f437', 'refunds go'), 'name': 'whoosh', 'gain': -16}, {'t': T('t410', 0.4), 'name': 'womp', 'gain': -17}, {'t': T('t411', 0.6), 'name': 'sparkle', 'gain': -17}, {'t': W('f438', 'one hundred'), 'name': 'thud', 'gain': -15}, {'t': T('x408', 0.3), 'name': 'boing', 'gain': -17}]
    ex += [{'t': T('f441'), 'name': 'click', 'gain': -15}, {'t': W('f441', 'factory jobs'), 'name': 'click', 'gain': -15}, {'t': T('f442'), 'name': 'click', 'gain': -15}, {'t': W('f442', 'raise money'), 'name': 'click', 'gain': -15}, {'t': T('f443'), 'name': 'thud', 'gain': -16}, {'t': W('f443', 'hitting back'), 'name': 'thud', 'gain': -16}, {'t': W('f443', "can't plan"), 'name': 'thud', 'gain': -16}]
    ex += [{'t': W('f446', 'five hundred'), 'name': 'boom', 'gain': -14}] + [{'t': T(k) - 0.1, 'name': 'pop', 'gain': -15} for k in ['r408', 'f448', 't414', 'f449', 'f450']] + [{'t': T('s402', 0.2), 'name': 'boing', 'gain': -17}, {'t': T('r409', 0.7), 'name': 'womp', 'gain': -18}]
    ex += [{'t': W('t415', 'right here'), 'name': 'sparkle', 'gain': -17}, {'t': T('x409') + 2.2, 'name': 'whoosh', 'gain': -17}, {'t': T('f452', 0.5), 'name': 'sparkle', 'gain': -18}, {'t': T('f453', 0.2), 'name': 'powerup', 'gain': -17}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'pop', 'gain': -16}, {'t': T('f4a1') + 2.5, 'name': 'tick', 'gain': -15}, {'t': T('f4a2') + 1.2, 'name': 'error', 'gain': -16}, {'t': T('r4a1', 0.3), 'name': 'sparkle', 'gain': -18}, {'t': T('f4a4', 0.4), 'name': 'thud', 'gain': -15}, {'t': T('cta13') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'powerup', 'gain': -17}, {'t': T('t4b1', 0.6), 'name': 'thud', 'gain': -15}, {'t': T('f4b2') + 1.5, 'name': 'boom', 'gain': -14}, {'t': T('f4b3') + 1.2, 'name': 'whoosh', 'gain': -16}, {'t': T('t4b3', 0.4), 'name': 'sparkle', 'gain': -17}, {'t': T('cta13') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin13', 'vo.wav', 'mix.wav', 'curious_explainer.wav', main); run('fin13s1', 's1_vo.wav', 's1_mix.wav', 'tech_pulse.wav', s1); run('fin13s2', 's2_vo.wav', 's2_mix.wav', 'lofi_chill.wav', s2)
