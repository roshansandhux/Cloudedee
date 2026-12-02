# SFX cue sheets for fin13 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin15-buffett'; P = f'{E}/public/fin15-buffett'
MUSIC_DB = '-12'  # owner 2026-12-02: music a little lower than before (-9)
def run(name, wav, out, music, extra_fn):
    J = json.load(open(f'{D}/{name}_lines.json')); I = {l['id']: l for l in J['lines']}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    W = lambda k, w: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * max(0, I[k]['text'].lower().find(w.lower())) / len(I[k]['text']), 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + [{'t': round(l['t'] + 0.2, 3), 'name': 'pop', 'gain': -27} for i, l in enumerate(J['lines']) if i % 5 == 0]
    c += extra_fn(T, W, I); c.sort(key=lambda x: x['t'])
    cues = f'{D}/{name}_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/{wav}', f'{E}/public/sfx', pre], check=True)
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + music, f'{P}/{out}', MUSIC_DB], check=True); print(name, '->', out)
CH = ['f604', 'f606', 'f611', 'f615', 'f618', 'f623', 'f627', 'f630', 'f634', 'f637', 't613']
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whoosh', 'gain': -18} for k in CH]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
    ex += [{'t': T('f602'), 'name': 'swoosh_up', 'gain': -19}, {'t': T('t601', 0.2), 'name': 'pop', 'gain': -17}]
    ex += [{'t': T('f607', 0.4), 'name': 'pop', 'gain': -16}, {'t': W('f608', 'berkshire'), 'name': 'pop', 'gain': -17}, {'t': T('r602', 0.6), 'name': 'sparkle', 'gain': -19}, {'t': T('f610') + 0.3, 'name': 'swoosh_up', 'gain': -19}]
    ex += [{'t': W('f612', 'five thousand'), 'name': 'boom', 'gain': -16}, {'t': T('f613', 0.4), 'name': 'pop', 'gain': -16}, {'t': T('f614', 0.3), 'name': 'click', 'gain': -16}]
    ex += [{'t': T('f616', 0.2), 'name': 'marker', 'gain': -18}, {'t': T('t605', 0.4), 'name': 'boing', 'gain': -18}, {'t': W('f616b', 'less than one'), 'name': 'thud', 'gain': -16}]
    ex += [{'t': W('f620', 'all three') + i * 0.5, 'name': 'click', 'gain': -15} for i in range(3)] + [{'t': T('f621', 0.3), 'name': 'thud', 'gain': -15}, {'t': T('w601', 0.1), 'name': 'sparkle', 'gain': -18}, {'t': T('w602', 0.5), 'name': 'womp', 'gain': -19}]
    ex += [{'t': W('f624', 'forty eight'), 'name': 'swoosh_up', 'gain': -18}, {'t': W('f625', 'no money'), 'name': 'thud', 'gain': -16}, {'t': T('w603', 0.4), 'name': 'pop', 'gain': -18}]
    ex += [{'t': W('f628', 'charity'), 'name': 'sparkle', 'gain': -18}, {'t': T('s601', 0.1), 'name': 'boing', 'gain': -18}, {'t': T('f629', 0.3), 'name': 'swoosh_up', 'gain': -19}]
    ex += [{'t': W('f631', 'greg'), 'name': 'pop', 'gain': -16}, {'t': W('f631', 'howard'), 'name': 'pop', 'gain': -16}, {'t': T('f633') + 0.8, 'name': 'sparkle', 'gain': -18}]
    ex += [{'t': T('f634', 0.3), 'name': 'blip', 'gain': -18}, {'t': T('t611', 0.5), 'name': 'womp', 'gain': -19}, {'t': T('f636', 0.6), 'name': 'sparkle', 'gain': -18}, {'t': T('s602', 0.1), 'name': 'boing', 'gain': -18}]
    ex += [{'t': T(k) - 0.1, 'name': 'pop', 'gain': -16} for k in ['f638', 'r612', 'f639', 't612', 'f640']]
    ex += [{'t': T('f642', 0.2), 'name': 'sparkle', 'gain': -19}, {'t': T('f643', 0.5), 'name': 'sparkle', 'gain': -19}, {'t': T('f644') + 1.5, 'name': 'powerup', 'gain': -19}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'sparkle', 'gain': -18}, {'t': T('f6a2'), 'name': 'click', 'gain': -15}, {'t': T('f6a3'), 'name': 'thud', 'gain': -16}, {'t': T('f6a4', 0.3), 'name': 'sparkle', 'gain': -18}, {'t': T('cta15') - 0.3, 'name': 'whip', 'gain': -16}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'tick', 'gain': -16}, {'t': T('f6b2') + 2, 'name': 'boom', 'gain': -15}, {'t': T('f6b3', 0.4), 'name': 'pop', 'gain': -16}, {'t': T('r6b1', 0.3), 'name': 'sparkle', 'gain': -18}, {'t': T('cta15') - 0.3, 'name': 'whip', 'gain': -16}]
run('fin15', 'vo.wav', 'mix.wav', 'lofi_chill.wav', main); run('fin15s1', 's1_vo.wav', 's1_mix.wav', 'curious_explainer.wav', s1); run('fin15s2', 's2_vo.wav', 's2_mix.wav', 'tech_pulse.wav', s2)
