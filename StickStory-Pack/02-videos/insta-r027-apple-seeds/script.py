# Reel r027 – PARABLE "What does anything REALLY cost? One bag of apple seeds explains it." Finn narrates; Tyler (honey cake), Ruth (seeds → orchard).
# Set: hillside orchard on a spring morning. Graphics: 3 x 10 coins (equal start), giant honey cake → crumbs, coins in a drawer + cobwebs,
# "cake OR seeds?" choice card, seedling → trees time jump (5 years), twist card "the cake cost an orchard", real-life card.
# Concept: opportunity cost – the real price of a choice is the best alternative you gave up. No statistics.
R = [
('f01','finn',"What does anything really cost? Hint: it's not the price tag. One bag of apple seeds explains it."),
('f02','finn',"Three villagers each find ten coins. Exactly the same start."),
('f03','finn',"The first one spends all ten on a giant honey cake. Delicious. Gone by lunch."),
('t01','tyler',"Best cake of my life. Totally worth it. I think. Probably."),
('f04','finn',"The second one is so afraid of choosing wrong, he chooses nothing. The coins just sit in a drawer, doing nothing, for years."),
('f05','finn',"The third villager asks one question. What else could these ten coins do? A cake, or a bag of apple seeds?"),
('r01','ruth',"I bought the seeds. Five years later, I had an orchard. Now I eat honey cake every Sunday, and the apples pay for it."),
('f06','finn',"Here's the twist. That cake didn't cost ten coins. It cost an orchard. The real price of anything is the best thing you gave up to get it."),
('f07','finn',"In real life, a new phone every year might be the trip you never took, or the investing you never started. Cake is fine. Just know what it really costs. Ask: what else could this money do?"),
('cta','finn',"Comment TRADE if this changed how you see prices. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'ten coins'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'honey cake'), 'name': 'pop', 'gain': -16},
            {'t': W('f03', 'Gone'), 'name': 'womp', 'gain': -16}, {'t': W('t01', 'I think'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'drawer'), 'name': 'thud', 'gain': -16},
            {'t': W('f04', 'years'), 'name': 'tick', 'gain': -16}, {'t': W('f05', 'seeds'), 'name': 'sparkle', 'gain': -15}, {'t': W('r01', 'orchard'), 'name': 'powerup', 'gain': -15},
            {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f06', 'orchard'), 'name': 'boom', 'gain': -17}, {'t': W('f07', 'Ask'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
