# Reel r013 – PARABLE "Why pay for insurance you might never use? One village explains it." Finn narrates; Tyler (no plan), Ruth (aha line).
# Set: village of little wooden houses at dusk, one big pot in the square. Music: curious_explainer.
# Real-world facts (general): insurers pool premiums from many customers to pay the few who have a covered loss; small costs are better
# covered by an emergency fund. No numbers.
R = [
('f01','finn',"Why do people pay for insurance they might never use? One village explains it."),
('f02','finn',"One hundred families live in wooden houses. Every year, about one house catches fire."),
('f03','finn',"Nobody knows whose house it will be. And rebuilding costs way more than any family can save."),
('f04','finn',"The first family says, it won't happen to us, and plans nothing."),
('t01','tyler',"Fire? Never heard of her."),
('f05','finn',"The second family tries to save enough to rebuild alone. It would take them fifty years."),
('f06','finn',"The third group makes a deal. Every family drops a small coin into one big pot. Whoever's house burns gets rebuilt from the pot."),
('r01','ruth',"Ninety nine families pay a little, so one family doesn't lose everything."),
('f07','finn',"That's insurance. You're not buying a thing. You're sharing a risk."),
('f08','finn',"Even crazier: the families who never use the pot are the lucky ones."),
('f09','finn',"In real life, insurers pool money from lots of customers to pay the few who have a disaster. Small problems? That's what your emergency fund is for."),
('cta','finn',"Comment POOL if insurance finally makes sense. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'fire'), 'name': 'boom', 'gain': -15}, {'t': W('f03', 'way more'), 'name': 'womp', 'gain': -17},
            {'t': T('t01', 0.3), 'name': 'boing', 'gain': -17}, {'t': W('f05', 'fifty'), 'name': 'error', 'gain': -16}, {'t': W('f06', 'coin'), 'name': 'pop', 'gain': -16},
            {'t': W('f06', 'rebuilt'), 'name': 'powerup', 'gain': -15}, {'t': W('r01', 'everything'), 'name': 'sparkle', 'gain': -16}, {'t': W('f07', 'sharing'), 'name': 'marker', 'gain': -16},
            {'t': W('f08', 'lucky'), 'name': 'sparkle', 'gain': -17}, {'t': W('f09', 'emergency'), 'name': 'click', 'gain': -16}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
