"""Camera positions of the film (stage3d.py draws them). Part 1: twelve bicycles."""
from places_film import market, keyfront
JF, LF = ['smug', 'doubt', 'calm', 'shock'], ['happy', 'calm', 'shock', 'doubt']
KP, OP = (.02, -.03, .06), (0, 0, .03)
def P(id, name, loc, turn, poses, faces, **k): return dict(id=id, name=name, loc=loc, turn=turn, poses=poses, faces=faces, **k)
Z = [-32, -16, 0, 16, 32]; F0 = dict(full_yaws=[0])
SETUPS = {
 'a_wide': dict(set=market, cam=((-.25, -3.35, .95), (-.35, .6, .80), 31), actors=[P('l', 'leo', (-1.62, .10, 0), 38, ['stroll*12', 'hands'], ['happy', 'calm'], free=1), P('j', 'juno', (-1.05, .20, 0), 42, ['stroll*12', 'hands'], ['calm', 'smug'], free=1)]),
 'a_lock': dict(set=market, cam=((-.62, -.95, .52), (-.44, .8, .44), 55), f=3.2, focus=1.02, actors=[dict(id='k', prop='lock_scene', loc=(-.52, .05, .46), turn=-38, steps=33, scale=.56)]),
 'a_two': dict(set=market, cam=((-.55, -1.75, 1.00), (-1.02, .30, .88), 42), actors=[P('l', 'leo', (-1.48, .18, 0), 14, ['hands', 'hands>eat:7', 'eat'], ['calm', 'shock', 'happy'], hold=[('key', 'R', KP)], yaws=[0, 28]), P('j', 'juno', (-.72, .12, 0), -14, ['pockets', 'pockets>onehand:6', 'onehand'], ['doubt', 'calm', 'shock', 'smug'], yaws=[0, -28])]),
 'a_leo': dict(set=market, cam=((-1.30, -1.25, .98), (-1.38, .20, .92), 46), actors=[P('l', 'leo', (-1.40, .18, 0), 8, ['shrug', 'shrug>pointr:6', 'pointr'], ['shock', 'happy'])]),
 'a_juno': dict(set=market, cam=((-.62, -1.35, .78), (-.72, .15, .93), 45), actors=[P('j', 'juno', (-.72, .12, 0), 6, ['pockets', 'pockets>hips:7', 'hips'], ['doubt', 'smug'], yaws=Z, **F0)]),
 'a_rack': dict(set=market, cam=((-.75, -1.05, .62), (.35, .75, .36), 28), f=3.5, actors=[]),
 'a_smith': dict(set='keyshop', cam=((.42, -.95, 1.12), (-.08, 1.30, 1.00), 43), actors=[P('s', 'smith', (-.10, 1.28, .16), 12, ['eat', 'eat>hold2:9', 'hold2'], ['calm', 'shock', 'worry', 'doubt'], hold=[('sandwich', 'R', (0, -.02, -.005))], yaws=[0, 24])]),
 'a_door': dict(set=keyfront, cam=((-.10, -2.75, 1.05), (.10, .4, 1.02), 27), actors=[dict(id='r', prop='rack_line', loc=(0, -.35, 1.10), free=1), P('j', 'juno', (0, -.35, 0), -62, ['lift*12'], ['smug', 'calm'], free=1), dict(id='d', prop='front_shelf', loc=(.52, -1.35, 0), free=1, noshadow=1)]),
 'a_shop': dict(set=keyfront, cam=((-.05, -2.70, 1.10), (.05, .3, 1.00), 28), actors=[P('l', 'leo', (-1.10, .35, 0), 26, ['hands', 'hands>shrug:6', 'shrug'], ['shock', 'doubt'], yaws=[0]), P('o', 'oldman', (1.22, .30, 0), -30, ['hold2'], ['worry', 'calm'], hold=[('shopping', None, (0, -.24, .40))]), P('j', 'juno', (0, -.10, 0), 4, ['lift'], ['calm', 'smug', 'doubt'], hold=[('rack_up', None)], yaws=[0])]),
 'a_jclose': dict(set=keyfront, cam=((-.22, -1.45, .92), (.02, -.05, .98), 46), actors=[P('j', 'juno', (0, -.10, 0), -8, ['lift'], ['smug', 'calm', 'worry', 'shock'], hold=[('rack_up', None)], yaws=[0, 26])]),
 'a_old': dict(set=keyfront, cam=((1.00, -1.25, .96), (1.20, .35, .82), 42), actors=[P('o', 'oldman', (1.22, .30, 0), -8, ['hold2', 'hold2>pointr:6', 'pointr'], ['worry', 'happy'], hold=[('shopping', None, (0, -.24, .40))])]),
 'a_leos': dict(set=keyfront, cam=((-.85, -1.05, 1.02), (-1.08, .35, .95), 46), actors=[P('l', 'leo', (-1.10, .35, 0), 14, ['think', 'think>panic:6', 'panic'], ['doubt', 'angry', 'shock'])]),
 'a_hands': dict(set=keyfront, cam=((-.12, -1.62, 1.12), (.0, -.10, .80), 44), actors=[P('j', 'juno', (0, -.10, 0), -4, ['hands>palms:8', 'palms'], ['shock', 'worry'], pitch=16)]),
 'a_pack': dict(set=keyfront, cam=((-.62, -1.45, .56), (-.45, .15, .31), 42), actors=[dict(id='b', prop='pack_gloves', loc=(-.45, .15, .0), turn=8, scale=1.35)]),
 'a_kid': dict(set='livingroom', cam=((.0, -1.50, .56), (.05, .20, .48), 42), actors=[P('k', 'kid', (.05, .15, 0), 6, ['hold2'], ['worry', 'doubt'], hold=[('biscuits', None, (0, -.300, .425))])]),
 'a_mum': dict(set='livingroom', cam=((-.42, -1.80, .98), (-.56, .3, .80), 40), actors=[P('m', 'mum', (-.50, .20, 0), 6, ['hips', 'hips>onehand:8', 'onehand'], ['smug', 'happy'], hold=[('gloves', 'R', (0, -.02, .05))])]),
}
