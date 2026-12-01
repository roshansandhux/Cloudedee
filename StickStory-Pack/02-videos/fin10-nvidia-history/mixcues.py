# SFX cue sheets for fin10 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin10-nvidia-history'; P = f'{E}/public/fin10-nvidia-history'
def run(name, wav, out, music, extra_fn):
    J = json.load(open(f'{D}/{name}_lines.json')); I = {l['id']: l for l in J['lines']}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
    c += extra_fn(T, W, I); c.sort(key=lambda x: x['t'])
    cues = f'{D}/{name}_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/{wav}', f'{E}/public/sfx', pre], check=True)
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + music, f'{P}/{out}', '-9'], check=True); print(name, '->', out)
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15} for k in ['f106', 'f109', 'f114', 'f117', 'f120', 'f123', 'f127', 'f130', 'f134', 'f137', 'f142', 'f146', 'f150', 'f154']]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -18} for k in ['f109', 'f114', 'f117', 'f120', 'f123', 'f127', 'f130', 'f134', 'f137', 'f142', 'f146', 'f150']]
    ex += [{'t': T('f101', 0.5), 'name': 'boing', 'gain': -18}, {'t': T('f103', 0.6), 'name': 'powerup', 'gain': -18}, {'t': T('t103', 0.3), 'name': 'blip', 'gain': -16}, {'t': I['f105']['t2'] + 0.1, 'name': 'boom', 'gain': -11},
           {'t': W('f114', 'nobody'), 'name': 'womp', 'gain': -18}, {'t': W('f115', 'falls'), 'name': 'error', 'gain': -17}, {'t': W('g102', 'five million'), 'name': 'sparkle', 'gain': -18},
           {'t': T('f118'), 'name': 'riser', 'gain': -21}, {'t': W('g103', 'worked'), 'name': 'powerup', 'gain': -15}, {'t': T('f120', 0.1), 'name': 'tick', 'gain': -14},
           {'t': T('f121', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': T('f124', 0.4), 'name': 'swoosh_up', 'gain': -18}, {'t': T('f128', 0.5), 'name': 'beam', 'gain': -19},
           {'t': W('f132', 'fell'), 'name': 'boom', 'gain': -13}, {'t': W('f132', 'fell') + 0.2, 'name': 'womp', 'gain': -17}, {'t': W('f135', 'cancelled'), 'name': 'thud', 'gain': -14},
           {'t': T('f139'), 'name': 'riser', 'gain': -20}, {'t': W('f140', 'october'), 'name': 'boom', 'gain': -14}, {'t': W('f144', 'drops'), 'name': 'boom', 'gain': -11},
           {'t': W('f144', 'drops') + 0.3, 'name': 'error', 'gain': -16}, {'t': W('f147', 'reinstated'), 'name': 'click', 'gain': -16}, {'t': T('f155', 0.45), 'name': 'click', 'gain': -15}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'powerup', 'gain': -17}] + [{'t': T(k, 0.3), 'name': 'boom', 'gain': -15} for k in ['f1a2', 'f1a3', 'f1a4']] + [{'t': T('r1a1'), 'name': 'womp', 'gain': -17}, {'t': T('cta10') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'sparkle', 'gain': -18}, {'t': T('f1b2', 0.3), 'name': 'womp', 'gain': -17}, {'t': T('g1b2'), 'name': 'powerup', 'gain': -16}, {'t': T('f1b3', 0.6), 'name': 'boom', 'gain': -14}, {'t': T('cta10') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin10', 'vo.wav', 'mix.wav', 'epic_tension.wav', main); run('fin10s1', 's1_vo.wav', 's1_mix.wav', 'dark_news.wav', s1); run('fin10s2', 's2_vo.wav', 's2_mix.wav', 'curious_explainer.wav', s2)
