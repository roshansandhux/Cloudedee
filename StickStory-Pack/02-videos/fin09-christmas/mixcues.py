# SFX cue sheets for fin09 + Shorts, then mix (mix_stick.py) and add festive music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; MUS = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/festive_bells.wav'
def load(n): M = json.load(open(f'{E}/src/videos/fin09-christmas/{n}_lines.json')); return M, {l['id']: l for l in M['lines']}
def run(name, wav, extra_fn, short=False):
    M, I = load(name); T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
    for i, l in enumerate(M['lines']):
        if i % 4 == 0: c.append({'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -26})
    c += extra_fn(T, I); c.sort(key=lambda x: x['t'])
    cues = f'{E}/src/videos/fin09-christmas/{name}_cues.json'; json.dump({'duration': M['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{E}/public/fin09-christmas/{wav}', f'{E}/public/sfx', pre], check=True)
    out = f'{E}/public/fin09-christmas/' + ('mix.wav' if name == 'fin09' else name[-2:] + '_mix.wav')
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, MUS, out, '-9'], check=True); print(name, '->', out)
def main(T, I):
    w = lambda k: {'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15}
    ex = [w(k) for k in ['f905', 'f909', 'j901', 'f917', 'f922', 'f926', 's901', 'f938', 'f942', 'f945', 'f949', 't910']]
    ex += [{'t': T('f903'), 'name': 'riser', 'gain': -20}, {'t': T('f903', 0.7), 'name': 'boom', 'gain': -13}, {'t': I['f904']['t2'] + 0.1, 'name': 'boom', 'gain': -11},
           {'t': T('f902', 0.3), 'name': 'error', 'gain': -20}, {'t': T('f906'), 'name': 'sparkle', 'gain': -20}, {'t': T('f909', 0.3), 'name': 'powerup', 'gain': -18},
           {'t': T('f912', 0.6), 'name': 'tick', 'gain': -16}, {'t': T('f913'), 'name': 'boing', 'gain': -17}, {'t': T('f915'), 'name': 'swoosh_up', 'gain': -17},
           {'t': T('j902'), 'name': 'marker', 'gain': -19}, {'t': T('f916'), 'name': 'womp', 'gain': -18}, {'t': T('f917', 0.4), 'name': 'thud', 'gain': -15},
           {'t': T('f919'), 'name': 'error', 'gain': -19}, {'t': T('f923'), 'name': 'click', 'gain': -18}, {'t': T('t904', 0.6), 'name': 'boing', 'gain': -18},
           {'t': T('f926'), 'name': 'sparkle', 'gain': -20}, {'t': T('f927'), 'name': 'whoosh', 'gain': -18}, {'t': T('r903'), 'name': 'thud', 'gain': -17},
           {'t': T('s901'), 'name': 'boom', 'gain': -14}, {'t': T('f932', 0.5), 'name': 'marker', 'gain': -19}, {'t': T('f935'), 'name': 'riser', 'gain': -22}, {'t': T('f935', 0.7), 'name': 'thud', 'gain': -15},
           {'t': T('f936'), 'name': 'boing', 'gain': -17}, {'t': T('t906'), 'name': 'womp', 'gain': -18}, {'t': T('f938', 0.3), 'name': 'thud', 'gain': -16},
           {'t': T('t907', 0.7), 'name': 'womp', 'gain': -18}, {'t': T('j905'), 'name': 'error', 'gain': -15}, {'t': T('j906', 0.8), 'name': 'thud', 'gain': -16},
           {'t': T('j907', 0.8), 'name': 'thud', 'gain': -16}, {'t': T('j908', 0.8), 'name': 'thud', 'gain': -16}, {'t': T('s905'), 'name': 'womp', 'gain': -18},
           {'t': T('f946', 0.5), 'name': 'powerup', 'gain': -19}, {'t': T('f948'), 'name': 'boing', 'gain': -17}, {'t': T('r911'), 'name': 'thud', 'gain': -17}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -16} for k in ['f950', 'f951', 'f952', 'f953', 'f954', 'f955']]
    ex += [{'t': T('t911'), 'name': 'sparkle', 'gain': -19}, {'t': T('f958', 0.5), 'name': 'sparkle', 'gain': -18}, {'t': T('f959', 0.45), 'name': 'click', 'gain': -15}]
    return ex
def s1(T, I):
    return [{'t': 0.15, 'name': 'error', 'gain': -16}] + [{'t': T(k, 0.85), 'name': 'thud', 'gain': -15} for k in ['j9a1', 'j9a2', 'j9a3', 'j9a4']] + \
           [{'t': T(k), 'name': 'whoosh', 'gain': -19} for k in ['j9a1', 'j9a2', 'j9a3', 'j9a4']] + [{'t': T('f9a6'), 'name': 'boom', 'gain': -15}, {'t': T('j9a5'), 'name': 'sparkle', 'gain': -18}, {'t': T('cta9') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, I):
    return [{'t': 0.15, 'name': 'sparkle', 'gain': -18}] + [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ['j9b1', 'f9b2', 'j9b2', 'f9b3', 'j9b3', 'r9b1', 'f9b5', 'f9b6']] + \
           [{'t': T('f9b3', 0.3), 'name': 'boing', 'gain': -17}, {'t': T('cta9') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin09', 'vo.wav', main); run('fin09s1', 's1_vo.wav', s1); run('fin09s2', 's2_vo.wav', s2)
