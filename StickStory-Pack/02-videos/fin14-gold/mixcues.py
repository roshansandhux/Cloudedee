# SFX cue sheets for fin13 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin14-gold'; P = f'{E}/public/fin14-gold'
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
CH = ['f504', 'f506', 'f510', 'f515', 'f518', 'f522', 'f526', 'f530', 'f535', 'f540', 't511']
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15} for k in CH]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -18} for k in CH[1:-1]]
    ex += [{'t': 0.2, 'name': 'powerup', 'gain': -18}, {'t': T('o501', 0.2), 'name': 'sparkle', 'gain': -17}, {'t': T('f502'), 'name': 'riser', 'gain': -20}, {'t': W('f502', 'thirty seven'), 'name': 'boom', 'gain': -14}, {'t': T('o502', 0.3), 'name': 'womp', 'gain': -18}]
    ex += [{'t': W('f507', 'melt'), 'name': 'swoosh_up', 'gain': -17}, {'t': W('f507', 'twenty two'), 'name': 'pop', 'gain': -15}, {'t': T('f508') + 0.5, 'name': 'error', 'gain': -18}, {'t': T('r501', 0.6), 'name': 'boing', 'gain': -18}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ['f511', 'f512', 'f513', 't503']] + [{'t': T('f514'), 'name': 'riser', 'gain': -18}, {'t': T('f514') + 1.2, 'name': 'whoosh', 'gain': -16}]
    ex += [{'t': T('f515') + 2.4, 'name': 'swoosh_up', 'gain': -18}, {'t': T('t504', 0.5), 'name': 'click', 'gain': -14}, {'t': W('f516', 'nine to ten'), 'name': 'boom', 'gain': -13}, {'t': T('o505', 0.3), 'name': 'boing', 'gain': -17}, {'t': T('f517') + 0.5, 'name': 'whoosh', 'gain': -18}, {'t': T('r503', 0.6), 'name': 'womp', 'gain': -18}]
    ex += [{'t': W('f519', 'three point eight'), 'name': 'thud', 'gain': -15}, {'t': T('f520') + 0.2, 'name': 'boing', 'gain': -16}, {'t': T('o506', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': T('f521', 0.2), 'name': 'tick', 'gain': -15}]
    ex += [{'t': W('f522', 'highest'), 'name': 'powerup', 'gain': -17}, {'t': T('f524', 0.2), 'name': 'error', 'gain': -16}, {'t': T('s501', 0.1), 'name': 'boing', 'gain': -17}, {'t': T('f525', 0.3), 'name': 'whoosh', 'gain': -16}, {'t': T('o507', 0.6), 'name': 'womp', 'gain': -18}]
    ex += [{'t': W('f527', 'fell'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('r507', 0.5), 'name': 'pop', 'gain': -16}, {'t': T('f528'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('t506', 0.7), 'name': 'thud', 'gain': -15}]
    ex += [{'t': W('f531', 'markup'), 'name': 'pop', 'gain': -15}, {'t': T('f532') + 0.5, 'name': 'pop', 'gain': -16}, {'t': T('f533'), 'name': 'riser', 'gain': -20}, {'t': T('t508', 0.2), 'name': 'sparkle', 'gain': -17}, {'t': T('f534') + 0.2, 'name': 'womp', 'gain': -18}]
    ex += [{'t': W('f536', 'three hundred'), 'name': 'boom', 'gain': -15}, {'t': T('r509', 0.3), 'name': 'pop', 'gain': -16}, {'t': T('o509', 0.2), 'name': 'sparkle', 'gain': -17}]
    ex += [{'t': T(k) - 0.1, 'name': 'pop', 'gain': -15} for k in ['f541', 'r510', 'f542', 't510', 'f543']] + [{'t': T('s502', 0.2), 'name': 'boing', 'gain': -17}, {'t': T('r511', 0.7), 'name': 'womp', 'gain': -18}]
    ex += [{'t': T('o510', 0.3), 'name': 'sparkle', 'gain': -17}, {'t': T('f546', 0.4), 'name': 'sparkle', 'gain': -18}, {'t': T('f547', 0.2), 'name': 'powerup', 'gain': -17}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'powerup', 'gain': -17}, {'t': T('t5a1', 0.6), 'name': 'click', 'gain': -14}, {'t': T('f5a2'), 'name': 'boom', 'gain': -14}, {'t': T('r5a1', 0.3), 'name': 'womp', 'gain': -18}, {'t': T('f5a4', 0.3), 'name': 'sparkle', 'gain': -18}, {'t': T('cta14') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'sparkle', 'gain': -17}, {'t': T('f5b2') + 1.5, 'name': 'boom', 'gain': -14}, {'t': T('o5b1', 0.2), 'name': 'sparkle', 'gain': -18}, {'t': T('f5b3', 0.6), 'name': 'thud', 'gain': -15}, {'t': T('f5b4', 0.4), 'name': 'boing', 'gain': -17}, {'t': T('cta14') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin14', 'vo.wav', 'mix.wav', 'epic_tension.wav', main); run('fin14s1', 's1_vo.wav', 's1_mix.wav', 'dark_news.wav', s1); run('fin14s2', 's2_vo.wav', 's2_mix.wav', 'curious_explainer.wav', s2)
