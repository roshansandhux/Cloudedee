# SFX cue sheets for fin19 Shorts, then mix (mix_stick.py) and music (add_music.sh; Shorts -15 dB, owner 2026-12-02).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin19-gold-banks'; P = f'{E}/public/fin19-gold-banks'
def run(name, wav, out, music, extra_fn, mdb='-15'):
    J = json.load(open(f'{D}/{name}_lines.json')); I = {l['id']: l for l in J['lines']}; T = lambda k, fr=0: round(I[k]['t'] + (I[k]['t2'] - I[k]['t']) * fr, 3)
    c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}] + extra_fn(T); c.sort(key=lambda x: x['t'])
    cues = f'{D}/{name}_cues.json'; json.dump({'duration': J['duration'], 'cues': c, 'ticks': []}, open(cues, 'w'), indent=0)
    pre = f'/tmp/{name}_pre.wav'
    subprocess.run(['python3', f'{TOOLS}/mix_stick.py', cues, f'{P}/{wav}', f'{E}/public/sfx', pre], check=True)
    subprocess.run(['bash', f'{TOOLS}/add_music.sh', pre, M + music, f'{P}/{out}', mdb], check=True); print(name, '->', out)
def s1(T):
    c = [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': 0.2, 'name': 'sparkle', 'gain': -18}]
    c += [{'t': T('f9a1') + 0.3 + i * 0.35, 'name': 'pop', 'gain': -15} for i in range(3)] + [{'t': T('f9a1', 0.6), 'name': 'click', 'gain': -16}]
    c += [{'t': T('f9a2'), 'name': 'womp', 'gain': -17}, {'t': T('t9a1'), 'name': 'whoosh', 'gain': -16}, {'t': T('t9a1') + 0.9, 'name': 'pop', 'gain': -15}]
    c += [{'t': T('f9a3'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('r9a1', 0.2), 'name': 'sparkle', 'gain': -19}, {'t': T('f9a4') + 0.4, 'name': 'pop', 'gain': -16}]
    c += [{'t': T('f9a4') + 1.6 + i / 3, 'name': 'tick', 'gain': -20} for i in range(9)]
    c += [{'t': T('f9a5'), 'name': 'whip', 'gain': -16}, {'t': (T('f9a5') + T('f9a5', 1)) / 2 - 0.4, 'name': 'whip', 'gain': -16}, {'t': T('f9a6', 0.55), 'name': 'boom', 'gain': -15}]
    c += [{'t': T('f9a7') + 0.2, 'name': 'pop', 'gain': -16}, {'t': T('f9a7', 0.5), 'name': 'pop', 'gain': -16}] + [{'t': T('f9a8', 0.45) + i * 0.6, 'name': 'pop', 'gain': -15} for i in range(3)]
    return c + [{'t': T('ctx19') - 0.3, 'name': 'whip', 'gain': -16}]
def s2(T):
    c = [{'t': 0.1, 'name': 'boom', 'gain': -15}, {'t': T('f9b1'), 'name': 'click', 'gain': -16}] + [{'t': T('f9b1') + 0.5 + i * 0.3, 'name': 'pop', 'gain': -16} for i in range(3)]
    c += [{'t': T('f9b2', 0.5), 'name': 'boing', 'gain': -18}] + [{'t': T('f9b3') + 1.2 + i * 0.9, 'name': 'tick', 'gain': -17} for i in range(4)]
    c += [{'t': T('f9b4') + 0.2, 'name': 'error', 'gain': -18}, {'t': T('f9b4', 0.45), 'name': 'thud', 'gain': -16}, {'t': T('f9b5'), 'name': 'womp', 'gain': -17}]
    c += [{'t': T('f9b5', f), 'name': 'pop', 'gain': -16} for f in (0.3, 0.55, 0.85)] + [{'t': T('s9b1') - 0.2, 'name': 'boing', 'gain': -18}, {'t': T('r9b1', 0.3), 'name': 'thud', 'gain': -15}]
    c += [{'t': T('f9b6') + 1.2, 'name': 'thud', 'gain': -16}, {'t': T('f9b6', 0.6), 'name': 'powerup', 'gain': -18}] + [{'t': T('f9b7', f), 'name': 'pop', 'gain': -16} for f in (0, 0.15, 0.32)]
    return c + [{'t': T('ctx19') - 0.3, 'name': 'whip', 'gain': -16}]
run('fin19s1', 's1_vo.wav', 's1_mix.wav', 'epic_tension.wav', s1); run('fin19s2', 's2_vo.wav', 's2_mix.wav', 'dark_news.wav', s2)
