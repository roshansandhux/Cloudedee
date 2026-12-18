# Reel r035 – PARABLE "Free shipping can cost you more than shipping. One river ferry explains it." Finn narrates; Tyler (buys extra to ride free), Ruth (pays the small fee).
# Set: river dock at sunny morning, wooden ferry, water ripples. Graphics: ferry fee 1 coin or FREE if you carry 5 sacks, Tyler has 3 sacks → buys 2 extra sacks (4 coins) to save 1 coin,
# villager 2 swims across holding his sacks, Ruth pays 1 coin; twist "he saved 1 coin by spending 4"; real life: free-shipping minimum (only worth it for things you'd buy anyway).
# Concept: free-shipping thresholds nudge bigger carts. Parable maths only (4 − 1 = 3 coins worse off). No statistics.
R = [
('f01','finn',"Free shipping can cost you more than shipping. One river ferry explains it."),
('f02','finn',"The ferry across the river costs one coin. But the ferryman has a sign. Carry five sacks, and you ride for free!"),
('f03','finn',"Three villagers come to the dock. Each one has three sacks to bring home."),
('t01','tyler',"Free ride? I'll just buy two more sacks at the market. Done!"),
('f04','finn',"Those two extra sacks cost Tyler four coins. To save one coin. And he didn't even need them."),
('f05','finn',"The second villager refuses to pay the ferryman at all. He swims across, holding his sacks over his head. Soggy bread for a week."),
('r01','ruth',"I pay my one coin and ride with my three sacks. I didn't come for more sacks."),
('f06','finn',"Here's the twist. Tyler rode for free, and still paid the most. He saved one coin by spending four."),
('f07','finn',"In real life, when a site says add a little more for free shipping, check the maths. Only add things you were going to buy anyway. Otherwise, just pay the shipping."),
('cta','finn',"Comment FREE if a free shipping deal ever got you. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'one coin'), 'name': 'blip', 'gain': -16}, {'t': W('f02', 'free'), 'name': 'sparkle', 'gain': -15},
            {'t': W('t01', 'Done'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'four coins'), 'name': 'error', 'gain': -15}, {'t': W('f05', 'swims'), 'name': 'whoosh', 'gain': -16},
            {'t': W('f05', 'Soggy'), 'name': 'womp', 'gain': -16}, {'t': W('r01', 'coin'), 'name': 'click', 'gain': -16}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18},
            {'t': W('f07', 'maths'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
