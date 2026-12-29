"""More poses for the Juno film (same body, only other joint positions). Arm = shoulder, elbow, wrist; written for the left of the picture, the right one is mirrored."""
from juno import POSES, POCK
S_ = (-.128, .008, .588); REST = (S_, (-.188, .030, .468), (-.192, -.020, .352))
POSES.update({
 'eat':    dict(arm=[REST, (S_, (-.195, -.060, .485), (-.085, -.205, .565))], hand=['rest', 'rest']),
 'point':  dict(arm=[(S_, (-.245, -.040, .600), (-.365, -.120, .650)), REST], hand=['open', 'rest']),
 'pointr': dict(arm=[REST, (S_, (-.245, -.040, .600), (-.365, -.120, .650))], hand=['rest', 'open']),
 'palms':  dict(arm=[(S_, (-.185, -.050, .475), (-.115, -.200, .505))] * 2, hand=['open', 'open']),
 'hips':   dict(arm=[(S_, (-.250, .050, .480), (-.165, -.030, .385))] * 2, hand=['rest', 'rest']),
 'reach':  dict(arm=[REST, (S_, (-.175, -.090, .500), (-.110, -.250, .450))], hand=['rest', 'rest']),
 'shrug':  dict(arm=[(S_, (-.215, .000, .490), (-.300, -.100, .555))] * 2, hand=['open', 'open']),
 'panic':  dict(arm=[(S_, (-.285, -.020, .650), (-.245, -.050, .790))] * 2, hand=['open', 'open']),
 'think':  dict(arm=[POCK, (S_, (-.180, -.070, .480), (-.075, -.180, .575))], hand=[None, 'rest']),
 'hold2':  dict(arm=[(S_, (-.180, -.060, .470), (-.085, -.215, .440))] * 2, hand=['rest', 'rest']),
 'grab':   dict(arm=[(S_, (-.215, -.060, .640), (-.185, -.150, .770))] * 2, hand=['open', 'open'])})
POSES.update({
 'wide':   dict(arm=[(S_, (-.235, -.020, .500), (-.285, -.130, .545))] * 2, hand=['open', 'open']),
 'thumb':  dict(arm=[REST, (S_, (-.215, -.050, .480), (-.215, -.170, .600))], hand=['rest', 'rest']),
 'drop':   dict(arm=[(S_, (-.205, -.060, .470), (-.180, -.200, .400))] * 2, hand=['open', 'open'])})
POSES.update({
 'sit':    dict(arm=[(S_, (-.180, -.060, .470), (-.085, -.215, .440))] * 2, hand=['rest', 'rest'], leg=[((-.01, -.17), (-.02, -.19, .115, 0)), ((.01, -.17), (.02, -.19, .115, 0))]),
 'pull':   dict(arm=[(S_, (-.170, -.130, .500), (-.090, -.290, .430))] * 2, hand=['rest', 'rest'], leg=[((-.02, -.05), (-.05, -.15, 0, 0)), ((.02, .02), (.05, .12, 0, .3))]),
 'punch':  dict(arm=[(S_, (-.180, -.060, .470), (-.120, -.190, .500)), (S_, (-.150, -.170, .575), (-.090, -.340, .590))], hand=['rest', 'rest']),
 'phone':  dict(arm=[REST, (S_, (-.180, -.070, .470), (-.080, -.235, .500))], hand=['rest', 'rest'])})
POSES.update({
 'two':    dict(arm=[(S_, (-.272, -.010, .690), (-.238, -.030, .860)), (S_, (-.225, -.070, .560), (-.185, -.160, .690))], hand=['open', 'open'], leg=[((-.03, -.03), (-.05, -.02, 0, 0)), ((.03, -.03), (.05, -.02, 0, 0))]),
 'point1': dict(arm=[REST, (S_, (-.190, -.090, .520), (-.165, -.260, .590))], hand=['rest', 'open']),
 'call':   dict(arm=[REST, (S_, (-.265, -.030, .640), (-.200, -.050, .790))], hand=['rest', 'rest'])})
_sit = POSES['sit']['leg']
POSES.update({
 'phonesit': dict(arm=POSES['phone']['arm'], hand=['rest', 'rest'], leg=_sit), 'callsit': dict(arm=[REST, (S_, (-.265, -.030, .640), (-.200, -.050, .790))], hand=['rest', 'rest'], leg=_sit), 'hands_sit': dict(arm=[(S_, (-.185, -.020, .470), (-.120, -.170, .400))] * 2, hand=['rest', 'rest'], leg=_sit),
 'behind': dict(arm=[(S_, (-.205, .090, .490), (-.110, .175, .400))] * 2, hand=['rest', 'rest']),
 'cane':   dict(arm=[REST, (S_, (-.195, -.060, .490), (-.205, -.200, .465))], hand=['rest', 'rest'])})
from juno import FACES
FACES['blow'] = {**{k: v for k, v in FACES['calm'].items() if k not in ('mouth', 'tick')}, 'open': [(-.016, -.120), (0, -.110), (.016, -.120), (.014, -.138), (0, -.146), (-.014, -.138)], 'teeth': 0}
POSES['floorsit'] = dict(arm=[(S_, (-.215, -.050, .480), (-.170, -.190, .400))] * 2, hand=['rest', 'rest'], leg=[((-.03, -.16), (-.05, -.30, .200, 0)), ((.03, -.16), (.05, -.30, .200, 0))])
POSES['panicsit'] = dict(POSES['panic'], leg=POSES['floorsit']['leg'])
POSES['tap'] = dict(arm=[REST, (S_, (-.165, -.170, .640), (-.090, -.350, .790))], hand=['rest', 'open'])   # hand up on the red cushion of the arcade machine
