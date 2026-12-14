# Reel r026 – PARABLE "Why can a $4 coffee cost you $39? One village bridge explains it." Finn narrates; Tyler (overdrafts), Ruth (says no + low alert).
# Set: river bridge with toll booth at sunset. Graphics: coin pouch (3 coins) vs bread (4), keeper "covers" + 35-coin fee stamp, 4 crossings x 35 = 140 counter,
# villager 2 hides coins under bed, Ruth's "just say no" sign + bell, twist card, real-life card.
# Facts: overdraft fees – CFPB research found they were typically about $35 at big banks; many banks have since cut or dropped them (check yours).
#   US Regulation E (2010): banks may charge overdraft fees on ATM and one-time debit-card transactions ONLY if you opted in → opting out = declined, no fee.
#   Maths: 4 + 35 = 39; 4 x 35 = 140.
R = [
('f01','finn',"Why can a four dollar coffee cost you thirty-nine dollars? One village bridge explains it."),
('f02','finn',"In this village, your coins live in a pouch at the bridge. Every time you cross to the market, the keeper takes what you spend."),
('f03','finn',"One morning, Tyler's pouch has three coins. He buys a loaf of bread for four."),
('t01','tyler',"No problem! The keeper let me through anyway. What a nice guy!"),
('f04','finn',"Not so nice. The keeper covered the missing coin, then charged thirty-five coins for the favor. A four coin loaf now costs thirty-nine."),
('f05','finn',"And Tyler crossed three more times that day. Thirty-five each time. One bad day, a hundred and forty coins in fees."),
('f06','finn',"The second villager gets so scared of the bridge, he hides every coin under his bed, and stops going to the market at all."),
('r01','ruth',"I told the keeper: if my pouch is empty, just say no. And I wear a little bell that rings when I'm running low."),
('f07','finn',"Here's the twist. Hearing no at the bridge costs nothing. Hearing yes cost Tyler way more than the bread."),
('f08','finn',"In real life, that's an overdraft fee. Some banks still charge around thirty-five dollars, many have cut them, so check yours. In the US, you can turn off overdraft coverage for debit cards and ATMs, and set a low balance alert."),
('cta','finn',"Comment ALERT if you're setting one up today. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'keeper'), 'name': 'click', 'gain': -16}, {'t': W('f03', 'three coins'), 'name': 'blip', 'gain': -16},
            {'t': W('t01', 'nice'), 'name': 'sparkle', 'gain': -17}, {'t': W('f04', 'thirty-five'), 'name': 'thud', 'gain': -15}, {'t': W('f04', 'thirty-nine'), 'name': 'error', 'gain': -16},
            {'t': W('f05', 'Thirty-five'), 'name': 'tick', 'gain': -16}, {'t': W('f05', 'hundred'), 'name': 'womp', 'gain': -15}, {'t': W('f06', 'bed'), 'name': 'boing', 'gain': -16},
            {'t': W('r01', 'bell'), 'name': 'sparkle', 'gain': -15}, {'t': W('f07', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f08', 'turn off'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
