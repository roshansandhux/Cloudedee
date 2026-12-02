# SFX cue sheets for fin10 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin12-athletes-broke'; P = f'{E}/public/fin12-athletes-broke'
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
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15} for k in ['f305', 'f307', 'f313', 'f318', 'f322', 'f325', 'p302', 'f330b', 'f331', 'f337', 'y309']]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -18} for k in ['f307', 'f313', 'f318', 'f322', 'f325', 'f327', 'f330b', 'f331', 'f337']]
    ex += [{'t': 0.2, 'name': 'powerup', 'gain': -18}, {'t': T('y301', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': W('f302', 'one in six'), 'name': 'boom', 'gain': -13},
           {'t': T('f304', 0.3), 'name': 'boing', 'gain': -17}, {'t': W('f308', 'mixed'), 'name': 'error', 'gain': -17}, {'t': T('f311', 0.3), 'name': 'riser', 'gain': -21},
           {'t': T('f312', 0.2), 'name': 'thud', 'gain': -15}, {'t': T('y303', 0.3), 'name': 'powerup', 'gain': -17}] + [{'t': T(k, 0.3), 'name': 'click', 'gain': -14} for k in ['f314', 'f315', 'f316']]
    ex += [{'t': T('f317', 0.6), 'name': 'womp', 'gain': -17}, {'t': T('f318', 0.3), 'name': 'tick', 'gain': -14}, {'t': W('f320', 'forty'), 'name': 'thud', 'gain': -15},
           {'t': W('f321c', 'tackle'), 'name': 'boom', 'gain': -13}, {'t': T('y306', 0.3), 'name': 'sparkle', 'gain': -18}, {'t': W('y306', 'boat'), 'name': 'boing', 'gain': -16},
           {'t': T('y307', 0.2), 'name': 'pop', 'gain': -16}, {'t': T('p302'), 'name': 'sparkle', 'gain': -16}, {'t': W('f329', 'five hundred'), 'name': 'thud', 'gain': -14},
           {'t': T('r305', 0.3), 'name': 'error', 'gain': -16}, {'t': T('f330d', 0.4), 'name': 'click', 'gain': -16}, {'t': T('f336', 0.4), 'name': 'powerup', 'gain': -17}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -16} for k in ['f332', 'f333', 'f334', 'f335', 'r306', 't303', 'f339', 'r307']]
    ex += [{'t': T('y309', 0.5), 'name': 'sparkle', 'gain': -17}, {'t': T('f341', 0.5), 'name': 'sparkle', 'gain': -17}, {'t': T('f342', 0.4), 'name': 'click', 'gain': -15}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'pop', 'gain': -16}, {'t': W('f3a2', 'mixed'), 'name': 'error', 'gain': -16}, {'t': T('f3a3', 0.4), 'name': 'thud', 'gain': -15}, {'t': T('r3a1'), 'name': 'sparkle', 'gain': -18}, {'t': T('cta12') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'powerup', 'gain': -17}] + [{'t': T('f3b2') + i * 0.7, 'name': 'click', 'gain': -15} for i in range(4)] + [{'t': T('y3b2', 0.3), 'name': 'boing', 'gain': -16}, {'t': T('r3b1', 0.6), 'name': 'womp', 'gain': -17}, {'t': T('cta12') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin12', 'vo.wav', 'mix.wav', 'epic_tension.wav', main); run('fin12s1', 's1_vo.wav', 's1_mix.wav', 'lofi_chill.wav', s1); run('fin12s2', 's2_vo.wav', 's2_mix.wav', 'curious_explainer.wav', s2)
