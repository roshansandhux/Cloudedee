# Reel r004 – "A penny vs a million" (creator-reel-script 5-part structure: hook, clarify, proof, twist, CTA).
# Finn + Tyler. Set: daytime game-show stage "PENNY vs MILLION" (gold/red/blue). Music: epic_tension.
# Facts: pure maths. A penny on day 1 that doubles daily = $0.01 x 2^(day-1): day 10 $5.12, day 20 $5,242.88,
# day 29 $2,684,354.56, day 30 $5,368,709.12 (checked below). Honest caveat: real investments grow far slower and are not guaranteed.
R = [
('f01','finn',"A single penny can beat a million dollars."),                                   # 1 HOOK (8 words)
('t01','tyler',"No way. I'm taking the million. Right now."),
('f02','finn',"Okay. I take one penny, and it doubles every day for thirty days."),           # 2 CLARIFY
('f03','finn',"Day ten? Five dollars and twelve cents."),                                     # 3 PROOF
('t02','tyler',"Ha! Enjoy your sandwich, bro."),
('f04','finn',"Day twenty: five thousand, two hundred forty two dollars."),
('t03','tyler',"Still way less than my million!"),                                            # re-hook ~50 %
('f05','finn',"Day thirty: five point three seven million dollars."),
('t04','tyler',"Wait, what?!"),
('f06','finn',"Even crazier: on day twenty nine, I only had half. Half the money showed up on the very last day."),  # 4 TWIST
('f07','finn',"Real investing grows way slower, and it's never guaranteed. But the rule is the same. The biggest growth comes at the end. Start early, and don't quit."),
('cta','finn',"Comment PENNY if you'd take the penny. And check out my channel, the link's in my bio!"),  # 5 CTA
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('t01', 'million'), 'name': 'powerup', 'gain': -18},
            {'t': W('f02', 'doubles'), 'name': 'swoosh_up', 'gain': -18},
            {'t': W('f03', 'five'), 'name': 'pop', 'gain': -17}, {'t': T('t02', 0.5), 'name': 'boing', 'gain': -18},
            {'t': W('f04', 'five'), 'name': 'sparkle', 'gain': -17}, {'t': T('t03', 0.2), 'name': 'womp', 'gain': -19},
            {'t': T('f05') - 0.2, 'name': 'riser', 'gain': -18}, {'t': W('f05', 'five point'), 'name': 'boom', 'gain': -12},
            {'t': T('t04', 0.1), 'name': 'error', 'gain': -17}, {'t': W('f06', 'half'), 'name': 'freeze', 'gain': -17},
            {'t': W('f06', 'last day'), 'name': 'powerup', 'gain': -15}, {'t': W('f07', 'start early'), 'name': 'marker', 'gain': -16}]
if __name__ == '__main__':
    d = lambda n: 0.01 * 2 ** (n - 1)
    assert round(d(10), 2) == 5.12 and round(d(20), 2) == 5242.88 and round(d(30), 2) == 5368709.12 and d(29) * 2 == d(30)
    words = sum(len(x[2].split()) for x in R); print(len(R), 'lines', words, 'words')
