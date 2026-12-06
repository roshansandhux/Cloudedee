# Reel r011 – PARABLE "Why does your bank pay you almost nothing? One granary explains it." Finn narrates; Ruth comments, Tyler is the farmer who switches.
# Set: golden wheat village with a big wooden granary + a second smaller granary down the road. Music: tech_pulse.
# Real-world facts (general, no specific rates): banks earn the gap ("spread") between what they charge borrowers and what they pay savers;
# savings rates differ a lot between banks – online high-yield savings accounts often pay much more than many big banks' standard savings.
R = [
('f01','finn',"Why does your bank pay you almost nothing? One granary explains it."),
('f02','finn',"In this village, farmers store spare grain in the big granary. For every hundred bags, the keeper gives one extra bag a year."),
('f03','finn',"But the keeper doesn't just sit there. He lends your grain to the baker, and the baker pays back seven extra bags."),
('r01','ruth',"So you get one bag, and he keeps six? Clever man."),
('f04','finn',"That gap is how banks make money. It's called the spread."),
('f05','finn',"The first farmer never checks. His grain sits there for years, earning one bag."),
('f06','finn',"The second farmer walks down the road. The other granary offers four bags, for the exact same grain."),
('t01','tyler',"Same grain. Four times the bags. Why did nobody tell me?"),
('f07','finn',"Even crazier: the big keeper was counting on you never checking."),
('f08','finn',"In real life, savings rates are wildly different between banks. Online high yield savings accounts often pay way more than a normal account."),
('f09','finn',"Same money. Different granary. Check your rate."),
('cta','finn',"Comment GRAIN if you're checking your rate today. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'one extra'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'lends'), 'name': 'whoosh', 'gain': -16},
            {'t': W('f03', 'seven'), 'name': 'sparkle', 'gain': -15}, {'t': T('r01', 0.5), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'spread'), 'name': 'marker', 'gain': -15},
            {'t': W('f05', 'years'), 'name': 'womp', 'gain': -17}, {'t': W('f06', 'four'), 'name': 'powerup', 'gain': -15}, {'t': T('t01', 0.3), 'name': 'error', 'gain': -17},
            {'t': W('f07', 'counting'), 'name': 'freeze', 'gain': -16}, {'t': W('f08', 'wildly'), 'name': 'swoosh_up', 'gain': -17}, {'t': W('f09', 'Check'), 'name': 'click', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
