# Reel r033 – PARABLE "Is the giant size really cheaper? One honey stall says no." Finn narrates; Tyler (grabs the biggest jar), Ruth (divides price by spoons).
# Set: covered market honey stall, warm morning, bees. Graphics: small jar 3 coins / 12 spoons, giant "FAMILY SIZE – BEST VALUE!" jar 9 coins / 30 spoons,
# villager 2 buys 1-spoon tasters, Ruth's maths 3÷12 = 1/4 coin per spoon vs 9÷30 = 0.3; same 9 coins: Ruth 36 spoons vs Tyler 30; twist; real life: unit price on the shelf tag.
# Concept: unit pricing (price per ounce / per item, shown on many US shelf tags). Bigger packs are often but NOT always cheaper per unit. Parable maths checked in python.
R = [
('f01','finn',"Is the giant size really cheaper? One honey stall says no."),
('f02','finn',"The honey seller has two jars. The small one holds twelve spoons for three coins. The giant one says family size, best value. Thirty spoons for nine coins."),
('t01','tyler',"Biggest jar equals best deal. Everybody knows that!"),
('f03','finn',"The second villager doesn't trust any jar. He buys tiny tasting spoons, one coin each. Very fancy. Very expensive."),
('r01','ruth',"I just divide. Small jar, a quarter coin per spoon. Giant jar, almost a third of a coin per spoon. The little one wins."),
('f04','finn',"So with the same nine coins, Ruth buys three small jars. Thirty six spoons. Tyler gets thirty."),
('f05','finn',"Here's the twist. The label said best value. The maths never did."),
('f06','finn',"In real life, look for the unit price on the shelf tag. The price per ounce, or per item. Bigger is often cheaper, but not always, so compare the same unit."),
('cta','finn',"Comment UNIT if you'll check it next time. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'small'), 'name': 'pop', 'gain': -16}, {'t': W('f02', 'giant'), 'name': 'boing', 'gain': -16},
            {'t': W('t01', 'Everybody'), 'name': 'blip', 'gain': -17}, {'t': W('f03', 'tiny'), 'name': 'click', 'gain': -16}, {'t': W('f03', 'expensive'), 'name': 'womp', 'gain': -16},
            {'t': W('r01', 'divide'), 'name': 'marker', 'gain': -15}, {'t': W('r01', 'wins'), 'name': 'sparkle', 'gain': -15}, {'t': W('f04', 'Thirty six'), 'name': 'powerup', 'gain': -15},
            {'t': W('f05', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f06', 'unit'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
