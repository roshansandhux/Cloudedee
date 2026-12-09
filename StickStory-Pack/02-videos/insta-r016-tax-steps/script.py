# Reel r016 – PARABLE "Can a raise make you take home less? One village tax collector explains it." Finn narrates; Tyler (believes the myth), Ruth (aha).
# Set: village square with a tax collector's stepped stone staircase + coin buckets. Music: curious_explainer.
# Maths (example rates, checked): 100 coins at 10% = 10 tax -> keep 90. 110 coins: 100*10% + 10*20% = 12 tax -> keep 98 (myth: 110*80% = 88).
# Real-world fact: income tax brackets are marginal – only income above each threshold is taxed at the higher rate (US federal, Canada).
R = [
('f01','finn',"Can a raise make you take home less money? One village tax collector explains it."),
('f02','finn',"In this village, the tax collector has a rule. On your first one hundred coins, he takes one coin in every ten."),
('f03','finn',"On every coin above one hundred, he takes two in ten."),
('f04','finn',"A farmer earns one hundred coins. He pays ten, and keeps ninety."),
('t01','tyler',"Then the mayor offers me one hundred and ten coins? No way! Now all my coins get taxed two in ten!"),
('f05','finn',"That's the myth. Only the ten extra coins get the higher rate."),
('f06','finn',"The first hundred still pay ten. The extra ten pay two. Total tax: twelve. He keeps ninety eight, not ninety."),
('r01','ruth',"The higher step only touches the coins standing on it, dear."),
('f07','finn',"The first villager turns down the raise and keeps ninety. The second takes it and keeps ninety eight. The third asks for two hundred."),
('f08','finn',"In real life, income tax brackets work the same way. Only the money above each line is taxed at the higher rate."),
('f09','finn',"So income tax alone can't make a raise leave you with less. Take the raise."),
('cta','finn',"Comment STEPS if someone told you this myth. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'one coin'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'two in ten'), 'name': 'pop', 'gain': -16},
            {'t': W('f04', 'ninety'), 'name': 'click', 'gain': -16}, {'t': W('t01', 'all'), 'name': 'error', 'gain': -15}, {'t': W('f05', 'myth'), 'name': 'freeze', 'gain': -16},
            {'t': W('f06', 'twelve'), 'name': 'marker', 'gain': -15}, {'t': W('f06', 'ninety eight'), 'name': 'powerup', 'gain': -15}, {'t': T('r01', 0.6), 'name': 'sparkle', 'gain': -17},
            {'t': W('f07', 'two hundred'), 'name': 'boing', 'gain': -16}, {'t': W('f08', 'above'), 'name': 'swoosh_up', 'gain': -17}, {'t': W('f09', 'Take'), 'name': 'powerup', 'gain': -16}]
if __name__ == '__main__':
    assert 100 * 0.10 == 10 and 100 * 0.10 + 10 * 0.20 == 12 and 110 - 12 == 98; print(len(R), sum(len(x[2].split()) for x in R), 'words')
