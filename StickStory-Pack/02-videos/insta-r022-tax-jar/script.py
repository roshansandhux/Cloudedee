# Reel r022 – PARABLE "Why isn't a big tax refund free money? One village tax jar explains it." Finn narrates; Tyler (celebrates refund), Ruth.
# Set: snowy village town hall at winter noon, big glass tax jar. Graphics: monthly coins going into the jar (overpaying), year-end "REFUND!" party,
# "it was YOUR money" card, Ruth's own savings jar, twist, real-life card.
# Facts: a US/Canada tax refund means more tax was withheld from your pay than you owed; the government returns the extra without interest (IRS: a refund is
# an overpayment). You can adjust withholding (US: Form W-4) so more stays in each paycheck – or deliberately keep it as forced savings. No numbers used.
R = [
('f01','finn',"Why isn't a big tax refund free money? One village tax jar explains it."),
('f02','finn',"Every month, the villagers drop their tax coins into the big jar at the town hall."),
('f03','finn',"But one villager drops in a few extra coins every month. Just in case."),
('t01','tyler',"And then at the end of the year, the jar gives me a big pile of coins back! Best day ever. It's like a gift!"),
('f04','finn',"It's not a gift. It's his own coins. He lent them to the jar all year, and the jar paid him nothing for it."),
('f05','finn',"The second villager pays exactly what he owes. No party at the end, but no extra coins stuck in the jar either."),
('f06','finn',"The third villager does something smarter. She pays the right amount, and puts the extra coins in her own savings jar."),
('r01','ruth',"Same coins at the end of the year. Except mine were working for me, not sitting in the town hall."),
('f07','finn',"Here's the twist. The big refund party feels amazing, but it's literally a party for getting your own money back."),
('f08','finn',"In real life, a big refund means too much tax came out of your paychecks. You can adjust that, or save the extra yourself, every month."),
('cta','finn',"Comment REFUND if you thought it was free money. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'drop'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'extra'), 'name': 'blip', 'gain': -16},
            {'t': W('t01', 'big pile'), 'name': 'powerup', 'gain': -15}, {'t': W('t01', 'gift'), 'name': 'sparkle', 'gain': -15}, {'t': W('f04', 'not a gift'), 'name': 'error', 'gain': -15},
            {'t': W('f04', 'nothing'), 'name': 'womp', 'gain': -16}, {'t': W('f05', 'exactly'), 'name': 'click', 'gain': -16}, {'t': W('f06', 'own savings'), 'name': 'swoosh_up', 'gain': -16},
            {'t': W('r01', 'working'), 'name': 'marker', 'gain': -16}, {'t': W('f07', 'literally'), 'name': 'boing', 'gain': -16}, {'t': W('f08', 'adjust'), 'name': 'click', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
