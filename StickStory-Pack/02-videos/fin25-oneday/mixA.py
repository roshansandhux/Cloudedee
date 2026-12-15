# fin25 version A mix: voices (buildvoA) + storm/film SFX + rainy-window piano bed.
import json, subprocess, os
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin25-oneday'; P = f'{E}/public/fin25-oneday'; DUR = 180.0; os.makedirs(P, exist_ok=True)
subprocess.run(['python3', 'buildvoA.py'], check=True)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
def typ(t, txt, g=-31):
    for k in range(0, len(txt), 2): a(t + k * 0.035, 'typekey', g)
for t, txt in [(0.6, 'Every payday, the money came in.'), (4.2, 'And by Friday... it was gone.'), (16, 'Relax. Nothing bad ever happens to me.'), (26, 'Then came one day.'),
               (44, '$1,200. He had $43.'), (58, 'One bad day...'), (70.4, '...became a bad month.'), (84.6, "That's almost 400% a year."), (91, "It wasn't the car that broke him."),
               (95.4, 'It was having nothing between him and the storm.'), (116.2, '$25 a week. Before he could spend it.'), (129.4, 'One year later: $1,300.'), (138, 'And then... one day.'),
               (150.6, 'Yeah. I was expecting you.'), (163.6, "It's not if the storm comes. It's when."), (170.4, 'Be ready.')]: typ(t, txt)
# 1 payday
for i in range(10): a(0.25 + i * 0.09, 'coin', -22, -0.3 + i * 0.06)
for i in range(6): a(1.8 + i * 0.95, 'whoosh', -24, 0.4); a(1.85 + i * 0.95, 'coin', -24, 0.5)
a(7.4, 'womp', -16)
# 2 sunny street
for k in range(40): a(8.8 + k * 0.35, 'step', -30, -0.1)
a(9.2, 'shadowin', -20); a(20.4, 'subhit', -18)
# 3 one day
a(25.4, 'subhit', -14); a(28.6, 'riser', -24); a(34, 'clunk', -8); a(34.05, 'subhit', -14); a(36.3, 'shadowin', -14); a(36.8, 'thunder', -8)
a(36.9, 'rain', -26); a(40.4, 'whoosh', -20); a(40.9, 'thud', -14)
# 4 bank + swipe
a(44, 'pop', -18); a(46.4, 'error', -14); a(46.9, 'error', -18); a(52.4, 'whoosh', -20); a(53, 'cardswipe', -10); a(53.1, 'slap', -14)
a(46, 'rain', -26)
# 5 dominoes
for k, t in enumerate([59, 61, 63, 65, 67, 69]): a(t + 0.3, 'domino', -10, -0.4 + k * 0.16)
a(59.2, 'thunder', -16); a(72.4, 'thunder', -14); a(58.2, 'rain', -26); a(68.2, 'rain', -26)
# 6 loan sign
a(76, 'buzz', -24); a(77, 'buzz', -26); a(84.6, 'subhit', -12); a(87, 'error', -18); a(78.2, 'rain', -26)
# 7 curb
for t in [91.2, 92.6, 101.2]: a(t, 'rain', -20)
a(91.4, 'thunder', -10); a(97.6, 'thunder', -12)
for k in range(22): a(91 + k * 0.55, 'heartbeat', -20)
# 8 gran
a(103.4, 'step', -26); a(107.8, 'umbrella', -10); a(108.4, 'sparkle', -22)
# 9 jar montage
a(114.2, 'subhit', -16)
for i in range(18): a(117 + i * 0.55 + 0.5, 'coin', -20, 0.2)
a(124, 'rain', -28); a(129.8, 'powerup', -16); a(130, 'sparkle', -18)
# 10 again
for k in range(9): a(138 + k * 0.35, 'step', -32)
a(141, 'clunk', -10); a(144.5, 'shadowin', -14); a(145.2, 'thunder', -8); a(145.3, 'rain', -22); a(152.2, 'umbrella', -8); a(152.6, 'sparkle', -20)
for i in range(8): a(154 + i * 0.12, 'coin', -22, -0.4)
a(155.4, 'thud', -10); a(155.45, 'marker', -16); a(158.8, 'womp', -16); a(161, 'sparkle', -20)
# 11 end
a(165, 'subhit', -12); a(170.4, 'powerup', -20)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin25A_vo.wav', f'{E}/public/sfx', '/tmp/fin25A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin25A_pre.wav', M + 'film_rain.wav', f'{P}/filmA_mix.wav', '-9'], check=True); print('fin25 A -> filmA_mix.wav')
