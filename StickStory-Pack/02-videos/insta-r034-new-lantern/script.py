# Reel r034 – PARABLE "Why are some people always broke even with a good job? One lantern explains it." Finn narrates; Tyler (new lantern every season), Ruth (keeps hers, saves the difference).
# Set: village lantern shop at blue dusk, glowing windows. Graphics: lantern 12 coins, "NEW MODEL – NOW 5% SHINIER", Tyler buys 4 seasons = 48 coins vs Ruth 12 + 36 saved,
# villager 2 sits in the dark with no lantern, twist, real life: phones/gadgets – keep them longer, put the 'upgrade money' aside.
# Concept: upgrade cycle / keeping devices longer. Parable maths only (12 × 4 = 48; 48 − 12 = 36). No statistics.
R = [
('f01','finn',"Why do some people stay broke, even with a good job? One lantern explains it."),
('f02','finn',"Three villagers each buy the same lantern for twelve coins. It works great."),
('f03','finn',"Next season, the lantern maker shows a new model. Same light. Five percent shinier."),
('t01','tyler',"My old lantern looks so old now! I need the new one."),
('f04','finn',"Every season, a new model. Every season, Tyler buys it. Four lanterns. Forty eight coins. Same light."),
('f05','finn',"The second villager hates spending so much, he never buys a lantern at all. He reads in the dark. He trips a lot."),
('r01','ruth',"I keep my lantern until it actually breaks. Every season, I put the new lantern money in my jar instead."),
('f06','finn',"Here's the twist. After four seasons, both lanterns shine the same. But Ruth has thirty six extra coins."),
('f07','finn',"In real life, a phone that still works doesn't need replacing every year. Keep it longer, and put the upgrade money aside. That's how a good job turns into real savings."),
('cta','finn',"Comment KEEP if your phone is still going strong. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'twelve'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'shinier'), 'name': 'sparkle', 'gain': -15},
            {'t': W('t01', 'need'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'Four'), 'name': 'tick', 'gain': -16}, {'t': W('f04', 'Forty'), 'name': 'error', 'gain': -15},
            {'t': W('f05', 'trips'), 'name': 'thud', 'gain': -15}, {'t': W('r01', 'jar'), 'name': 'click', 'gain': -16}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18},
            {'t': W('f06', 'thirty'), 'name': 'powerup', 'gain': -15}, {'t': W('f07', 'aside'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
