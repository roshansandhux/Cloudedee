# Reel r017 – PARABLE "Why do some people get cheap loans and others get rejected? One village trust book explains it." Finn narrates; Tyler (late), Ruth.
# Set: lender's cottage library at evening (bookshelves, big ledger, candle). Music: tech_pulse.
# Real-world facts: your credit report records borrowing + payments; payment history is the biggest part of a FICO score (35%, myFICO);
# having no credit history can make approval harder. No numbers beyond that.
R = [
('f01','finn',"Why do some people get cheap loans, and others get rejected? One village trust book explains it."),
('f02','finn',"The village lender keeps a giant book. Every time someone borrows, she writes down if they paid back on time."),
('f03','finn',"The first villager never borrows anything. Ever."),
('f04','finn',"When he finally needs a cart, his page is empty. The lender has no idea if he's trustworthy. Rejected."),
('t01','tyler',"I borrowed a little and paid it back. Eventually. Like, three months late?"),
('f05','finn',"Late marks. Now every loan costs him extra."),
('f06','finn',"The third villager borrows a tiny bit and pays it back on time, again and again. Her page fills up with gold stars."),
('r01','ruth',"So when she needs a house, the lender smiles and offers her the cheapest deal in town."),
('f07','finn',"Even crazier: she didn't borrow because she needed it. She borrowed small, on purpose, to build trust."),
('f08','finn',"In real life, that book is your credit report. Paying on time is the biggest part of your credit score, and having no history at all can make approval harder."),
('cta','finn',"Comment STARS if you're building yours. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'writes'), 'name': 'marker', 'gain': -16}, {'t': W('f03', 'Ever'), 'name': 'thud', 'gain': -16},
            {'t': W('f04', 'empty'), 'name': 'womp', 'gain': -17}, {'t': W('f04', 'Rejected'), 'name': 'error', 'gain': -14}, {'t': W('t01', 'three months'), 'name': 'tick', 'gain': -16},
            {'t': W('f05', 'Late'), 'name': 'error', 'gain': -16}, {'t': W('f06', 'gold stars'), 'name': 'sparkle', 'gain': -14}, {'t': W('r01', 'cheapest'), 'name': 'powerup', 'gain': -15},
            {'t': W('f07', 'on purpose'), 'name': 'marker', 'gain': -16}, {'t': W('f08', 'biggest'), 'name': 'swoosh_up', 'gain': -17}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
