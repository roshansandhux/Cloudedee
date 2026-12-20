# Reel r038 – PARABLE "Zero percent interest can turn into ALL the interest. One blacksmith explains it." Finn narrates; Tyler (pays a little, 1 coin left), Ruth (divides by 11 moons).
# Set: village forge at warm evening, glowing anvil, sparks. Graphics: plough 24 coins, "NO INTEREST FOR 12 MOONS* (*if paid in full)", Tyler 1 coin left at moon 12 → all 12 moons of interest added back,
# villager 2 digs with his hands, Ruth 24 ÷ 11 ≈ a bit over 2 coins a moon → done early, twist, real life: deferred-interest promos – divide price by months minus one, set autopay.
# Concept: deferred-interest promotions ("no interest if paid in full") – if any balance remains when the promo ends, interest from the purchase date is charged (CFPB consumer guidance). Parable numbers only.
R = [
('f01','finn',"Zero percent interest can turn into ALL the interest. One blacksmith explains it."),
('f02','finn',"The blacksmith sells a new plough for twenty four coins. His sign says no interest for twelve moons. Tiny letters: if paid in full."),
('t01','tyler',"No interest? Then there's no rush. I'll pay whenever."),
('f03','finn',"Tyler pays a little, here and there. At moon twelve, he still owes one single coin."),
('f04','finn',"And the blacksmith adds the interest for all twelve moons. Not on one coin. On the whole plough, from day one."),
('f05','finn',"The second villager is so scared of deals, he digs his whole field with his hands. It is a very small field."),
('r01','ruth',"I divide twenty four by eleven moons, not twelve. A little over two coins a moon. I finish a moon early, and pay zero interest."),
('f06','finn',"Here's the twist. The deal was never free. It was free only if you finished on time."),
('f07','finn',"In real life, many no interest if paid in full deals work like this. Divide the price by the months, minus one, and set up autopay. Then it really is zero percent."),
('cta','finn',"Comment ZERO if you've seen one of these deals. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'twenty'), 'name': 'blip', 'gain': -16}, {'t': W('f02', 'Tiny'), 'name': 'click', 'gain': -16},
            {'t': W('t01', 'whenever'), 'name': 'boing', 'gain': -17}, {'t': W('f03', 'one single'), 'name': 'tick', 'gain': -15}, {'t': W('f04', 'all twelve'), 'name': 'error', 'gain': -15},
            {'t': W('f05', 'hands'), 'name': 'thud', 'gain': -16}, {'t': W('r01', 'eleven'), 'name': 'marker', 'gain': -15}, {'t': W('r01', 'zero'), 'name': 'powerup', 'gain': -15},
            {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f07', 'Divide'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
