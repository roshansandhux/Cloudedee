# SFX cue sheets for fin17 + Shorts, then mix (mix_stick.py) and music (add_music.sh; main -12 dB, Shorts -15 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin17-us-debt'; P = f'{E}/public/fin17-us-debt'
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
CH = ['f804', 'f807', 'f811', 'f816', 'f820', 'f823', 'f829', 'f834', 'f838', 'f842', 'f847', 'f851', 't814']
def main(T, W, I):
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -16} for k in CH]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -19} for k in CH[1:-1]]
    ex += [{'t': 0.3, 'name': 'pop', 'gain': -17}, {'t': T('f801', 0.3), 'name': 'pop', 'gain': -17}, {'t': T('f801', 0.5), 'name': 'pop', 'gain': -17}, {'t': T('f801', 0.7), 'name': 'pop', 'gain': -17}]
    ex += [{'t': T('f802') + 0.3, 'name': 'riser', 'gain': -20}, {'t': T('f802') + 3.2, 'name': 'boom', 'gain': -15}, {'t': T('r801') + 1.5, 'name': 'thud', 'gain': -15}, {'t': T('f803'), 'name': 'error', 'gain': -18}, {'t': T('b801', 0.1), 'name': 'sparkle', 'gain': -18}]
    ex += [{'t': T('f807') + 2.4, 'name': 'riser', 'gain': -20}, {'t': T('f807') + 5.9, 'name': 'boom', 'gain': -15}, {'t': W('f808', 'one hundred nineteen'), 'name': 'thud', 'gain': -15}, {'t': T('t802', 0.2), 'name': 'boing', 'gain': -18}, {'t': T('f810') + 1.5, 'name': 'swoosh_up', 'gain': -18}]
    ex += [{'t': T('f811') + 3, 'name': 'pop', 'gain': -16}, {'t': T('f811') + 3.8, 'name': 'pop', 'gain': -16}, {'t': T('f812'), 'name': 'click', 'gain': -15}] + [{'t': T('f813') + 1 + i * 1.6, 'name': 'pop', 'gain': -15} for i in range(3)] + [{'t': T('f814', 0.1), 'name': 'thud', 'gain': -17}, {'t': T('f815') + 1, 'name': 'swoosh_up', 'gain': -18}]
    ex += [{'t': T('f816') + 2.2, 'name': 'swoosh_up', 'gain': -18}, {'t': T('t805', 0.5), 'name': 'boing', 'gain': -19}, {'t': T('f818') + 0.6, 'name': 'pop', 'gain': -16}, {'t': T('f818') + 2.2, 'name': 'pop', 'gain': -16}, {'t': W('f819', 'thirty three'), 'name': 'thud', 'gain': -16}]
    ex += [{'t': W('f820', 'four and a half'), 'name': 'boom', 'gain': -15}, {'t': T('f821') + 0.5, 'name': 'riser', 'gain': -20}, {'t': T('t806', 0.3), 'name': 'boing', 'gain': -18}]
    ex += [{'t': T('f823') + 2.2, 'name': 'swoosh_up', 'gain': -18}, {'t': T('f824') + 1.5, 'name': 'pop', 'gain': -15}, {'t': W('f824', 'number two'), 'name': 'pop', 'gain': -15}, {'t': T('f826') + 1.5, 'name': 'womp', 'gain': -19}, {'t': W('f827', 'China owns'), 'name': 'thud', 'gain': -15}, {'t': T('f828') + 1, 'name': 'pop', 'gain': -16}, {'t': T('f828') + 2.5, 'name': 'pop', 'gain': -16}]
    ex += [{'t': T('f829') + 2.3, 'name': 'boom', 'gain': -16}] + [{'t': W(k, w), 'name': 'pop', 'gain': -15} for k, w in [('f830', 'mutual'), ('f830', 'banks'), ('f830', 'state and'), ('f831', 'pension'), ('f831', 'insurance'), ('f831', 'everyone else')]]
    ex += [{'t': T('r806', 0.1), 'name': 'sparkle', 'gain': -17}, {'t': T('t809', 0.4), 'name': 'womp', 'gain': -19}, {'t': W('f833', 'three quarters'), 'name': 'boom', 'gain': -15}]
    ex += [{'t': W('f835', 'seventeen'), 'name': 'pop', 'gain': -16}, {'t': W('f835', 'nineteen eighty'), 'name': 'pop', 'gain': -16}] + [{'t': W('f836', w), 'name': 'thud', 'gain': -16} for w in ['ten trillion', 'twenty trillion', 'thirty trillion', 'forty trillion']]
    ex += [{'t': T('f837') + 0.3 + i * 0.7, 'name': 'pop', 'gain': -17} for i in range(5)]
    ex += [{'t': W('f838', 'one point one four'), 'name': 'boom', 'gain': -15}, {'t': W('f839', 'thirty six'), 'name': 'click', 'gain': -16}, {'t': T('f840') + 0.5, 'name': 'pop', 'gain': -16}, {'t': T('s801', 0.1), 'name': 'boing', 'gain': -18}, {'t': T('f841') + 2, 'name': 'whoosh', 'gain': -17}]
    ex += [{'t': W('f843', 'Difference one'), 'name': 'pop', 'gain': -16}, {'t': W('f843', 'Difference two'), 'name': 'pop', 'gain': -16}, {'t': W('f843', 'rolling'), 'name': 'pop', 'gain': -16}, {'t': T('f844') + 0.5, 'name': 'riser', 'gain': -20}, {'t': W('f845', 'Moody'), 'name': 'thud', 'gain': -15}, {'t': T('f846') + 2, 'name': 'riser', 'gain': -20}, {'t': T('s802', 0.1), 'name': 'boing', 'gain': -18}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -15} for k in ['f848', 'f849', 'f850']] + [{'t': T(k) - 0.1, 'name': 'pop', 'gain': -15} for k in ['f851', 'f852', 'f853', 'f854']]
    ex += [{'t': T('t814') + 0.8 + i * 1.2, 'name': 'thud', 'gain': -16} for i in range(3)] + [{'t': T('f856') + 3, 'name': 'sparkle', 'gain': -18}, {'t': T('f857') + 1.2, 'name': 'powerup', 'gain': -18}]
    return ex
def s1(T, W, I):
    return [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': 0.2, 'name': 'pop', 'gain': -17}, {'t': T('f8a2'), 'name': 'pop', 'gain': -15}, {'t': T('f8a2') + 3.2, 'name': 'pop', 'gain': -15}, {'t': T('f8a2') + 4.2, 'name': 'pop', 'gain': -15}, {'t': T('t8a2', 0.2), 'name': 'boing', 'gain': -18}, {'t': T('f8a3'), 'name': 'swoosh_up', 'gain': -17}, {'t': T('f8a4', 0.6), 'name': 'boom', 'gain': -16}, {'t': T('ctx17') - 0.3, 'name': 'whip', 'gain': -16}]
def s2(T, W, I):
    return [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': 0.3, 'name': 'pop', 'gain': -17}, {'t': T('f8b1', 0.6), 'name': 'thud', 'gain': -15}, {'t': T('f8b2'), 'name': 'click', 'gain': -16}, {'t': T('t8b2', 0.2), 'name': 'boing', 'gain': -18}] + [{'t': T('f8b3') + i * 0.9, 'name': 'pop', 'gain': -15} for i in range(3)] + [{'t': T('s8b1', 0.1), 'name': 'boing', 'gain': -18}, {'t': T('r8b1') + 0.4, 'name': 'whoosh', 'gain': -17}, {'t': T('ctx17') - 0.3, 'name': 'whip', 'gain': -16}]
run('fin17', 'vo.wav', 'mix.wav', 'dark_news.wav', main); run('fin17s1', 's1_vo.wav', 's1_mix.wav', 'tech_pulse.wav', s1, '-15'); run('fin17s2', 's2_vo.wav', 's2_mix.wav', 'curious_explainer.wav', s2, '-15')  # Shorts: music -15 dB (owner 2026-12-02)
