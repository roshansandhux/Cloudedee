# Reel r028 – PARABLE "Should you buy the protection plan at checkout? One village pottery stall explains it." Finn narrates; Tyler (buys every plan), Ruth (protection jar).
# Set: pottery stall in a village lane, afternoon. Graphics: 10-coin pot + 3-coin "crack protection" upsell, Tyler's pile of plans (10 pots x 3 = 30 coins),
# 1 pot cracks → plan pays (and the seller still kept most), villager 2 never buys pots, Ruth's own "protection jar" (30 coins in, 1 pot = 10 out, 20 left),
# twist card, real-life card. Concept: extended warranties/protection plans are priced so the seller profits; self-insure small stuff. No statistics.
# Maths: 10 x 3 = 30; 30 - 10 = 20.
R = [
('f01','finn',"Should you buy the protection plan at checkout? One village pottery stall explains it."),
('f02','finn',"Every pot at this stall costs ten coins. And every time, the seller leans in and whispers: crack protection, only three coins."),
('t01','tyler',"Three coins to never worry again? Yes please. Protect everything!"),
('f03','finn',"So Tyler buys ten pots, and ten plans. That's thirty coins of protection."),
('f04','finn',"One pot cracks. The plan replaces it. Tyler feels like a genius. But the seller kept thirty coins and paid out ten."),
('f05','finn',"The second villager is so worried about cracks, he never buys a pot at all, and carries water in his hands."),
('r01','ruth',"I skip the plan, and drop those three coins into my own protection jar. When a pot cracks, I pay for it myself, and the rest stays mine."),
('f06','finn',"Here's the twist. Ruth's jar had thirty coins, paid ten for the cracked pot, and still had twenty left. The seller's plan is a business, and the business is winning."),
('f07','finn',"In real life, check if the maker's warranty already covers it, see if your credit card adds warranty protection, and for cheap stuff, your emergency fund is the plan."),
('cta','finn',"Comment CRACK if you've bought one of these plans. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'whispers'), 'name': 'whoosh', 'gain': -16}, {'t': W('f02', 'three coins'), 'name': 'blip', 'gain': -16},
            {'t': W('t01', 'Protect'), 'name': 'sparkle', 'gain': -16}, {'t': W('f03', 'thirty'), 'name': 'thud', 'gain': -16}, {'t': W('f04', 'cracks'), 'name': 'error', 'gain': -16},
            {'t': W('f04', 'genius'), 'name': 'powerup', 'gain': -17}, {'t': W('f04', 'paid out'), 'name': 'womp', 'gain': -16}, {'t': W('f05', 'hands'), 'name': 'boing', 'gain': -16},
            {'t': W('r01', 'jar'), 'name': 'pop', 'gain': -15}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f07', 'emergency'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
