# Reel r023 – PARABLE "Why do payday loans keep people broke? One village quick-coin lender explains it." Finn narrates; Tyler (rolls over), Ruth.
# Set: rainy village alley at night, lender's booth "QUICK COINS – NO QUESTIONS". Graphics: 100 now → 115 in 2 weeks, rollover calendar (fee every 2 weeks),
# fee counter 15→75 while debt stays 100, Ruth's rainy-day jar, twist card (≈391% a year), real-life card.
# Facts (CFPB): a typical two-week payday loan with a $15 per $100 fee equals an APR of almost 400% (15% × 365/14 ≈ 391%, checked);
# many borrowers roll loans over, paying new fees each time. 5 rollovers × 15 = 75 in fees, principal still 100 (checked). Alternatives: emergency fund,
# credit union small-dollar loans, asking for a payment plan.
R = [
('f01','finn',"Why do payday loans keep people broke? One village quick-coin lender explains it."),
('f02','finn',"On a rainy night, a booth opens in the alley. Quick coins. No questions."),
('f03','finn',"Borrow a hundred coins tonight, pay back a hundred and fifteen in two weeks. Sounds small, right?"),
('t01','tyler',"Fifteen coins? Easy. I'll just pay it back on payday."),
('f04','finn',"But on payday, the rent is due too. So the lender smiles: just pay the fifteen, and roll it over."),
('f05','finn',"Two weeks later, another fifteen. Then another. After ten weeks, he's paid seventy-five coins, and he still owes the whole hundred."),
('f06','finn',"The third villager walks right past the booth. She has a little rainy-day jar for nights like this."),
('r01','ruth',"Small jar, boring jar. But it never charges me fifteen coins to borrow my own money."),
('f07','finn',"Here's the twist. Fifteen coins every two weeks is almost four hundred percent a year."),
('f08','finn',"In real life, payday loans often work exactly like this. Try a rainy-day fund, a credit union, or asking for a payment plan first."),
('cta','finn',"Comment JAR if you're starting your rainy-day fund. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'booth'), 'name': 'click', 'gain': -16}, {'t': W('f03', 'fifteen'), 'name': 'blip', 'gain': -15},
            {'t': W('f03', 'small'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'rent'), 'name': 'thud', 'gain': -16}, {'t': W('f04', 'roll'), 'name': 'whoosh', 'gain': -15},
            {'t': W('f05', 'another'), 'name': 'tick', 'gain': -15}, {'t': W('f05', 'seventy-five'), 'name': 'error', 'gain': -15}, {'t': W('f05', 'whole'), 'name': 'womp', 'gain': -16},
            {'t': W('f06', 'rainy-day'), 'name': 'sparkle', 'gain': -15}, {'t': W('f07', 'four hundred'), 'name': 'riser', 'gain': -17}, {'t': W('f08', 'credit union'), 'name': 'click', 'gain': -16}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
