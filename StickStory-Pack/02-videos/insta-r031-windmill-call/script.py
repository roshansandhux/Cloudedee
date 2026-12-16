# Reel r031 – PARABLE "Are you paying more than your neighbor for the exact same thing? One village windmill explains it." Finn narrates; Tyler (never asks), Ruth (asks once a year).
# Set: windmill on a breezy green hill, bright noon. Graphics: miller's price board (new customers 5 coins/sack), yearly creep 5→6→7→8 for loyal Tyler,
# villager 2 grinds by hand with two rocks, Ruth's "one question" card, new price 5, twist "loyalty without asking = paying extra", real-life call script (phone, internet, insurance).
# Concept: providers often give the best deals to new customers; existing customers can ask. No statistics.
R = [
('f01','finn',"Are you paying more than your neighbor for the exact same thing? One village windmill explains it."),
('f02','finn',"The miller grinds everyone's wheat. New customers pay five coins a sack. Nice and cheap."),
('f03','finn',"But every year, the miller quietly adds a coin for his old customers. Six coins. Then seven. Then eight."),
('t01','tyler',"I've been loyal for years! He must give me the best price. Right?"),
('f04','finn',"Wrong. Tyler now pays eight coins for the exact same flour his new neighbor gets for five."),
('f05','finn',"The second villager gets so mad at millers, he grinds his wheat at home with two rocks. It takes him all week."),
('r01','ruth',"Once a year, I ask the miller one question: what do new customers pay? I'm thinking of trying the other mill. He drops me back to five, every time."),
('f06','finn',"Here's the twist. The price was never fixed. It was just waiting for someone to ask."),
('f07','finn',"In real life, call your phone, internet and insurance companies once a year. Ask for their best price, and say you're comparing offers. Be polite, and be ready to actually switch."),
('cta','finn',"Comment CALL if you're making one this week. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'five coins'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'Six'), 'name': 'tick', 'gain': -16},
            {'t': W('f03', 'seven'), 'name': 'tick', 'gain': -16}, {'t': W('f03', 'eight'), 'name': 'tick', 'gain': -15}, {'t': W('t01', 'Right'), 'name': 'boing', 'gain': -17},
            {'t': W('f04', 'Wrong'), 'name': 'error', 'gain': -15}, {'t': W('f05', 'two rocks'), 'name': 'thud', 'gain': -16}, {'t': W('r01', 'question'), 'name': 'click', 'gain': -16},
            {'t': W('r01', 'five'), 'name': 'powerup', 'gain': -15}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f07', 'call'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
