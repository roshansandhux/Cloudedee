# Reel r032 – PARABLE "Why do some people pay three times more for the same thing? One village cart explains it." Finn narrates; Tyler (rent-to-own), Ruth (saves first).
# Set: dusty market road at golden afternoon, cart maker's shed. Graphics: cart 30 coins, "ONLY 1 COIN A WEEK!" sign, Tyler's week counter 10→50→90 = 90 coins (3x),
# villager 2 carries sacks on his back, Ruth saves 1 coin/week ×30 → buys it, then keeps the coins; twist "same coin a week – Ruth paid herself first"; real life: weekly payment × weeks.
# Concept: rent-to-own / weekly lease-to-own deals often total far more than the store price (FTC consumer advice on rent-to-own). Parable maths only (30 vs 90).
R = [
('f01','finn',"Why do some people pay three times more for the exact same thing? One village cart explains it."),
('f02','finn',"Three villagers need a cart. The cart maker sells one for thirty coins. Nobody has thirty coins."),
('f03','finn',"So the cart maker hangs a new sign. Take it home today. Only one coin a week!"),
('t01','tyler',"One coin? That's nothing! I'll take it right now."),
('f04','finn',"Ten weeks. Fifty weeks. Ninety weeks. Tyler finally owns his cart. He paid ninety coins for a thirty coin cart."),
('f05','finn',"The second villager hates deals so much, he carries every sack on his back. His back is not happy."),
('r01','ruth',"I pay one coin a week too. Into my own jar. Thirty weeks later, I buy the cart. Then the coins stay with me."),
('f06','finn',"Here's the twist. Tyler and Ruth both paid one coin a week. Ruth just paid herself first."),
('f07','finn',"In real life, rent to own deals for TVs, phones and furniture can cost way more than the store price. Before you sign, multiply the weekly payment by the number of weeks. Then save first, or buy used."),
('cta','finn',"Comment WEEKS if that maths surprised you. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'thirty'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'sign'), 'name': 'pop', 'gain': -16},
            {'t': W('t01', 'nothing'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'Ten'), 'name': 'tick', 'gain': -16}, {'t': W('f04', 'Fifty'), 'name': 'tick', 'gain': -16},
            {'t': W('f04', 'Ninety'), 'name': 'tick', 'gain': -15}, {'t': W('f04', 'ninety coins'), 'name': 'error', 'gain': -15}, {'t': W('f05', 'back'), 'name': 'thud', 'gain': -16},
            {'t': W('r01', 'jar'), 'name': 'click', 'gain': -16}, {'t': W('r01', 'buy'), 'name': 'powerup', 'gain': -15}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18},
            {'t': W('f07', 'multiply'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
