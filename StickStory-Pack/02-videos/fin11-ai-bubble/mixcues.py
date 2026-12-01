# SFX cue sheets for fin10 + Shorts, then mix (mix_stick.py) and music (add_music.sh, -9 dB).
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin11-ai-bubble'; P = f'{E}/public/fin11-ai-bubble'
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
    ex = [{'t': round(T(k) - 0.45, 3), 'name': 'whip', 'gain': -15} for k in ['f204', 'f206', 'f210', 'f215', 'f219', 'f223', 's201', 'f234', 'f237', 'f241', 'f248', 'f251', 'f256']]
    ex += [{'t': round(T(k) + 0.2, 3), 'name': 'marker', 'gain': -18} for k in ['f206', 'f210', 'f215', 'f219', 'f223', 'f229', 'f234', 'f237', 'f241', 'f248', 'f251']]
    ex += [{'t': 0.2, 'name': 'riser', 'gain': -20}, {'t': T('b201', 0.3), 'name': 'boing', 'gain': -17}, {'t': T('b202', 0.5), 'name': 'squeak' if False else 'blip', 'gain': -16},
           {'t': W('t202', 'thousand'), 'name': 'powerup', 'gain': -17}, {'t': W('f209', 'wait'), 'name': 'womp', 'gain': -18}, {'t': W('f212', 'every'), 'name': 'tick', 'gain': -15},
           {'t': T('f216'), 'name': 'pop', 'gain': -16}, {'t': T('f217'), 'name': 'boom', 'gain': -14}, {'t': T('b203', 0.5), 'name': 'boing', 'gain': -17},
           {'t': T('f220'), 'name': 'whoosh', 'gain': -18}, {'t': T('f225', 0.4), 'name': 'thud', 'gain': -14}, {'t': T('f227', 0.3), 'name': 'error', 'gain': -17},
           {'t': T('s201'), 'name': 'sparkle', 'gain': -18}, {'t': T('f232', 0.4), 'name': 'riser', 'gain': -21}, {'t': T('f233', 0.5), 'name': 'click', 'gain': -16},
           {'t': T('f235', 0.3), 'name': 'click', 'gain': -16}, {'t': T('f238'), 'name': 'boom', 'gain': -11}, {'t': T('f238', 0.4), 'name': 'error', 'gain': -16},
           {'t': T('b205', 0.2), 'name': 'womp', 'gain': -17}, {'t': W('f243', 'seventy'), 'name': 'boom', 'gain': -14}, {'t': T('f245', 0.3), 'name': 'thud', 'gain': -15},
           {'t': T('f246'), 'name': 'sparkle', 'gain': -18}, {'t': T('f252', 0.5), 'name': 'pop', 'gain': -18}]
    ex += [{'t': T(k), 'name': 'pop', 'gain': -16} for k in ['r206', 'f253', 'f254', 't210', 'r207']]
    ex += [{'t': W('f257', 'two crumbs'), 'name': 'sparkle', 'gain': -17}, {'t': T('f258', 0.4), 'name': 'click', 'gain': -15}]
    return ex
def s1(T, W, I):
    return [{'t': 0.2, 'name': 'whoosh', 'gain': -17}, {'t': T('f2a2'), 'name': 'pop', 'gain': -15}, {'t': T('f2a3', 0.5), 'name': 'powerup', 'gain': -17}, {'t': T('t2a1', 0.4), 'name': 'boing', 'gain': -17}, {'t': T('f2a5', 0.6), 'name': 'thud', 'gain': -14}, {'t': T('cta11') - 0.3, 'name': 'whip', 'gain': -15}]
def s2(T, W, I):
    return [{'t': 0.2, 'name': 'sparkle', 'gain': -18}, {'t': T('f2b3', 0.2), 'name': 'boom', 'gain': -13}, {'t': T('r2b1'), 'name': 'pop', 'gain': -16}, {'t': T('f2b5', 0.5), 'name': 'thud', 'gain': -15}, {'t': T('cta11') - 0.3, 'name': 'whip', 'gain': -15}]
run('fin11', 'vo.wav', 'mix.wav', 'dark_news.wav', main); run('fin11s1', 's1_vo.wav', 's1_mix.wav', 'tech_pulse.wav', s1); run('fin11s2', 's2_vo.wav', 's2_mix.wav', 'epic_tension.wav', s2)
