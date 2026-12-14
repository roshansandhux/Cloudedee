# fin24 version A mix: voices (buildvoA) + film SFX + music-box bed.
import json, subprocess
E = '/home/user/Cloudedee/StickStory-Pack/00-setup/engine'; TOOLS = '/home/user/Cloudedee/StickStory-Pack/00-setup/tools'; M = '/home/user/Cloudedee/StickStory-Pack/01-assets/music/'
D = f'{E}/src/videos/fin24-compare'; P = f'{E}/public/fin24-compare'; DUR = 180.0
import os; os.makedirs(P, exist_ok=True)
c = [{'t': 0.0, 'name': 'roomtone', 'gain': -38, 'loop': True}]
def a(t, n, g, pan=0.0): c.append({'t': round(t, 3), 'name': n, 'gain': g, 'pan': pan})
def typ(t, txt, g=-31):
    for k in range(0, len(txt), 2): a(t + k * 0.035, 'typekey', g)
for t, txt in [(0.6, 'Every night, he watched other people live.'), (12.4, "I'm doing fine... right?"), (64, 'The likes lasted a day. The payments lasted years.'),
               (78, 'But behind every perfect post...'), (86, 'someone else was lying awake. Comparing too.'), (93, 'So he flipped the camera.'),
               (126, 'And compared himself to only one person.'), (130.4, 'Who he was last year.'), (138, '$10 a day, spent keeping up...'),
               (142.6, 'invested instead at 8%, grows to over $1,000,000 in 40 years.'), (158, 'Good for them.'), (161.4, 'Maybe they had more. But he had enough.')]: typ(t, txt)
for t in (0, 20, 40, 63, 80): a(t, 'drone', -21)
# 1 scroll
for i, t in enumerate((1.8, 3.2, 4.6)): a(t, 'swoosh_up', -22, -0.3 + i * 0.3); a(t + 1.0, 'pop', -20)
for t in (2.8, 4.2, 5.6, 6.2): a(t, 'buzz', -22)
a(5.4, 'riser', -20); a(6.9, 'shadowin', -11); a(7.0, 'subhit', -17)
for t in (7.6, 9.8, 15, 19.6, 25.4, 31.2, 42.4, 54.4, 70, 72.4, 96, 155): a(t - 0.25, 'breath', -27)
a(11.6, 'thud', -16); a(15, 'subhit', -12); a(15.05, 'whoosh', -20)
# 2 sneakers
a(17, 'whoosh', -20); a(21, 'click', -10); a(21.05, 'powerup', -18); a(21.65, 'thud', -10); a(23.2, 'marker', -14); a(23.25, 'sparkle', -18)
for i in range(3): a(23.8 + i * 0.4, 'pop', -16)
a(26.2, 'womp', -14)
# 3 brunch
a(29, 'whoosh', -20); a(30.2, 'boing', -20); a(32.4, 'marker', -14); a(32.45, 'sparkle', -18)
for i, t in enumerate((34, 35.2, 36.4, 37.4, 38.2)): a(t, 'swoosh_up', -22); a(t + 0.3, 'tick', -14)
# 4 trip
a(40, 'whoosh', -20); a(44, 'marker', -14); a(44.05, 'sparkle', -17); a(45.6, 'riser', -20); a(46.5, 'click', -12)
for i in range(18): a(46.6 + i * 0.19, 'tick', -24)
# 5 car
a(52, 'whoosh', -20); a(53, 'boing', -22)
for t in (58.8, 59.6, 60.4, 61.2): a(t, 'buzz', -12); a(t, 'error', -22)
# 6 3am
a(63, 'subhit', -16)
for i in range(26): a(63.4 + i * 0.52, 'heartbeat', -13)
a(69.6, 'shadowin', -14); a(72.4, 'riser', -20)
# 7 dive
a(77.2, 'riser', -14); a(79.9, 'whoosh', -10); a(80, 'subhit', -8); a(85.6, 'whoosh', -18); a(86, 'rain', -20)
# 8 flip
a(93.2, 'whoosh', -20); a(93.8, 'swoosh_up', -16); a(94.05, 'sparkle', -18); a(95.8, 'error', -14); a(96.4, 'shadowin', -16)
a(99.5, 'thud', -6); a(99.55, 'subhit', -12); a(100, 'womp', -16); a(101.4, 'powerup', -14); a(101.5, 'sparkle', -14)
a(103.2, 'boom', -14); a(103.25, 'alarm', -22)
# 9 montage
for t in (106.6, 110.6, 114.6, 118.6, 122.6): a(t - 0.1, 'whip', -16)
a(107.4, 'swoosh_up', -16); a(108.8, 'ding' if False else 'sparkle', -16)
a(111.6, 'riser', -18)
for i in range(3): a(115.2 + i * 1.4, 'boing', -22); a(115.9 + i * 1.4, 'pop', -20)
a(119.5, 'click', -10); a(119.55, 'powerup', -18)
for i in range(3): a(120.3 + i * 0.6, 'click', -12)
a(123, 'slap', -6); a(123.02, 'subhit', -8); a(123.1, 'sparkle', -14)
# 10 compare / 11 math
a(125.6, 'whoosh', -20); a(131, 'sparkle', -18)
for i in range(4): a(128 + i * 0.4, 'blip', -18)
a(137.6, 'whoosh', -20)
for i in range(30): a(139 + i * 0.4 + 0.5, 'tick' if i % 2 else 'pop', -22)
a(141, 'riser', -20); a(151, 'powerup', -14)
# 12 enough
a(153, 'whoosh', -20); a(155, 'shadowin', -24); a(159.4, 'pop', -12); a(159.45, 'sparkle', -14); a(164, 'boing', -24)
a(168.2, 'boom', -16); a(168.8, 'marker', -16); a(171, 'pop', -20); a(172.6, 'pop', -18)
c.sort(key=lambda x: x['t'])
json.dump({'duration': DUR, 'cues': c, 'ticks': []}, open(f'{D}/filmA_cues.json', 'w'), indent=0)
subprocess.run(['python3', 'buildvoA.py'], check=True)
subprocess.run(['python3', f'{TOOLS}/mix_stick.py', f'{D}/filmA_cues.json', '/tmp/fin24A_vo.wav', f'{E}/public/sfx', '/tmp/fin24A_pre.wav'], check=True)
subprocess.run(['bash', f'{TOOLS}/add_music.sh', '/tmp/fin24A_pre.wav', M + 'film_musicbox.wav', f'{P}/filmA_mix.wav', '-9'], check=True); print('A mix done')
