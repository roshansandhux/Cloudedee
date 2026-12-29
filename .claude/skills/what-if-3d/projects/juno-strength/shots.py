"""The cuts of the film, tied to the words. See film3d.py."""
from film3d import cut
import os as _o; STOP = _o.environ.get('STOP', 'b01-.35')   # where the film stops for now: STOP=p14 for more
CUTS = [
 cut(0, 'a_wide', cam=[[0, -.25, 0, .10, 1.06], [3.0, .10, .75, 0, 1.06]], j=dict(pose=[[0, 'stroll*12']], path=[[0, -2.0, .10, 0], [3.4, -.72, .24, 0]], face=[[0, 'calm']]), l=dict(pose=[[0, 'stroll*12']], path=[[0, -2.75, .02, 0], [3.4, -1.45, .14, 0]], face=[[0, 'happy']], pace=1.15)),
 cut('a01@turn-.12', 'a_lock', cam=[[0, 0, 0, 0, 1.08], [3.2, .04, .22, 0, 1.08]], whip=1, dust=.5, k=dict(step=[[0, 0], ['a01@key-.05', 0], ['a01@key+.35', .33], ['a01@other', .35], ['a01@other+.35', .70]])),
 cut('a01@still-.1', 'a_juno', cam=[[0, 0, 0, 0, 1.06], [1.2, 0, .14, 0, 1.06]], j=dict(face=[[0, 'doubt']], yaw=[[0, 0], [.55, 16]])),
 cut('a01@your#2-.1', 'a_two', cam=[[0, .16, 0, 0, 1.06], [3.4, -.10, .16, 0, 1.06]], l=dict(pose=[[0, 'hands'], ['a01@takes', 'hands>eat:7']], face=[[0, 'calm'], ['a01@blows', 'calm']], tilt=.05, shake=0), j=dict(face=[[0, 'doubt']], yaw=[[0, 0], ['a01@blows-.1', -28]])),
 cut('a01@puts-.1', 'a_lock', cam=[[0, 0, .18, 0, 1.08], [1.6, 0, .30, 0, 1.12]], dust=.5, bump=['a01@breaks'], k=dict(step=[[0, .35], ['a01@breaks', .72], ['a01@breaks+.42', 1]])),
 cut('a01>+.12', 'a_two', cam=[[0, 0, .10, 0, 1.06], [2.4, .05, .30, 0, 1.06]], l=dict(pose=[[0, 'eat']], face=[[0, 'shock']], yaw=[[0, 0], ['a02@congratulations', 28]]), j=dict(pose=[[0, 'pockets'], ['a02', 'pockets>onehand:6']], face=[[0, 'calm'], ['a02@congratulations', 'smug']], yaw=[[0, 0], [.3, -28]])),
 cut('a03-.12', 'a_leo', cam=[[0, 0, 0, 0, 1.06], [2.2, .08, .20, 0, 1.06]], whip=-1, l=dict(pose=[[0, 'shrug'], ['a03@theres', 'shrug>pointr:6']], face=[[0, 'shock'], ['a03@theres', 'happy']])),
 cut('a04-.25', 'a_juno', cam=[[0, .06, .05, -.05, 1.06], [1.5, -.05, .12, 0, 1.06]], j=dict(face=[[0, 'doubt']], yaw=[[0, 0], [.4, 32]])),
 cut('a04@you#2-.15', 'a_rack', cam=[[0, -.25, 0, .05, 1.06], [2.1, .55, .30, -.05, 1.06]]),
 cut('a04@all-.12', 'a_juno', cam=[[0, 0, .16, 0, 1.06], [.9, 0, .30, -.02, 1.08]], j=dict(pose=[[0, 'pockets'], [.1, 'pockets>hips:7']], face=[[0, 'smug']], yaw=[[0, 0]])),
 cut('a04@two-.1', 'a_smith', cam=[[0, .10, 0, 0, 1.06], [2.6, -.06, .16, 0, 1.06]], whip=1, s=dict(pose=[[0, 'eat']], face=[[0, 'calm']], nod=1.0)),
 cut('a04@when-.1', 'a_door', cam=[[0, 0, 0, 0, 1.06], [4.0, -.18, .14, 0, 1.06]], lin=1, r=dict(path=[[0, 1.40, -.35, 1.10], ['a04@third', -.15, -.35, 1.10]]), j=dict(pose=[[0, 'lift*12']], face=[[0, 'smug']], path=[[0, 1.40, -.35, 0], ['a04@third', -.15, -.35, 0]]), d=dict(top=1)),
 cut('a04@then-.08', 'a_smith', cam=[[0, 0, .12, 0, 1.06], [1.2, 0, .24, 0, 1.06]], s=dict(pose=[[0, 'eat']], face=[[0, 'shock']], yaw=[[0, 0], [.35, 24]])),
 cut('a04@then#2-.08', 'a_shop', cam=[[0, .20, 0, .10, 1.06], [1.3, .08, .14, 0, 1.06]], j=dict(face=[[0, 'smug']]), o=dict(hide=1), l=dict(face=[[0, 'shock']])),
 cut('a04@very-.1', 'a_smith', cam=[[0, 0, .10, 0, 1.06], [2.7, 0, .42, 0, 1.06]], s=dict(pose=[[0, 'eat'], ['a04@puts', 'eat>hold2:9']], face=[[0, 'shock'], ['a05-.1', 'worry']], yaw=[[0, 0]])),
 cut('a05@which-.15', 'a_smith', cam=[[0, .14, .20, 0, 1.06], [1.4, .02, .26, 0, 1.06]], s=dict(pose=[[0, 'hold2']], face=[[0, 'doubt']], yaw=[[0, 0], [.2, 24]])),
 cut('a06-.18', 'a_jclose', cam=[[0, 0, 0, 0, 1.06], [1.1, .05, .12, 0, 1.06]], j=dict(face=[[0, 'smug']])),
 cut('a07-.12', 'a_shop', cam=[[0, -.25, 0, .15, 1.06], [2.6, .15, .10, .05, 1.06]], j=dict(face=[[0, 'calm']]), o=dict(hide=1), l=dict(face=[[0, 'doubt']])),
 cut('a08-.12', 'a_jclose', cam=[[0, .08, .05, 0, 1.06], [1.9, -.04, .18, 0, 1.06]], j=dict(face=[[0, 'calm'], ['a08@attached', 'smug']])),
 cut('a08>+.25', 'a_old', cam=[[0, -.10, 0, 0, 1.06], [4.0, .06, .22, 0, 1.06]], whip=-1, o=dict(pose=[[0, 'hold2'], ['a09@red', 'hold2>pointr:6'], ['a09@could-.1', 'hold2']], face=[[0, 'worry'], ['a09@could', 'happy']])),
 cut('a10-.2', 'a_leos', cam=[[0, .08, 0, 0, 1.06], [2.2, 0, .24, 0, 1.08]], l=dict(pose=[[0, 'think']], face=[[0, 'doubt']])),
 cut('a11-.15', 'a_hands', cam=[[0, 0, 0, .06, 1.06], [2.6, 0, .20, 0, 1.06]], j=dict(pose=[[0, 'hands>palms:8']], face=[[0, 'worry'], ['a11@hands', 'shock']])),
 cut('a11@theyre-.15', 'a_pack', cam=[[0, .15, 0, .05, 1.06], [3.4, -.05, .30, 0, 1.06]]),
 cut('a12-.35', 'a_jclose', cam=[[0, 0, .12, 0, 1.06], [.9, 0, .30, 0, 1.08]], j=dict(face=[[0, 'worry']], yaw=[[0, 0]])),
 cut('a13-.05', 'a_leos', cam=[[0, 0, .05, 0, 1.06], [.25, 0, .34, 0, 1.12], [1.8, 0, .40, 0, 1.14]], bump=['a13', 'a13@oh'], l=dict(pose=[[0, 'think>panic:6']], face=[[0, 'angry']], shake=2)),
 cut('a14-.3', 'a_hands', cam=[[0, .10, .10, 0, 1.06], [2.8, -.10, .28, 0, 1.06]], j=dict(pose=[[0, 'palms']], face=[[0, 'worry']])),
 cut('a14@without-.1', 'a_kid', cam=[[0, .12, 0, 0, 1.06], [3.0, -.05, .30, 0, 1.06]], k=dict(face=[[0, 'worry']], shake=1.6)),
 cut('a14@and-.1', 'a_mum', cam=[[0, .10, 0, 0, 1.06], [3.6, -.04, .28, 0, 1.06]], m=dict(pose=[[0, 'hips'], ['a14@mother', 'hips>eat:8']], face=[[0, 'smug'], ['a14@excellent', 'happy']])),
]
import os, glob, importlib
for f in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__)) + '/shots[0-9].py')): CUTS += importlib.import_module(os.path.basename(f)[:-3]).CUTS
