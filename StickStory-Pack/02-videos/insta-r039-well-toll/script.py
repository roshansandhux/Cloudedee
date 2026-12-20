# Reel r039 – PARABLE "Paying money just to get your own money? One village well explains it." Finn narrates; Tyler (uses the far well every day), Ruth (plans one trip to her own village well).
# Set: two hill villages with wells, midday sun, dusty path. Graphics: own well free, neighbor village well 1 coin + own village 1 coin = 2 coins a bucket, Tyler 5 trips a week = 10 coins,
# villager 2 collects rainwater only (waits for clouds), Ruth: one bigger trip to her own well each week = 0 coins, twist, real life: ATM fees – use your bank's ATMs, plan withdrawals, cash back at checkout.
# Concept: out-of-network ATM fees (often charged by the ATM owner AND your bank). No specific fee averages claimed; parable numbers only.
R = [
('f01','finn',"Are you paying money just to get your own money? One village well explains it."),
('f02','finn',"Every villager can use the well in their own village for free. The well over in the next village charges one coin a bucket."),
('f03','finn',"And your own village charges one more coin, just for using someone else's well. Two coins for one bucket of your own water."),
('t01','tyler',"The far well is right next to my favorite bakery. Two coins, who cares?"),
('f04','finn',"Five trips a week. Ten coins a week, just to get water he already had."),
('f05','finn',"The second villager refuses to pay any well. He only drinks rainwater. He spends a lot of time staring at clouds."),
('r01','ruth',"I walk to my own well once a week and fill one big jug. Zero coins. And the walk is good for my knees."),
('f06','finn',"Here's the twist. The water was always free. The trip to the wrong well wasn't."),
('f07','finn',"In real life, out of network ATMs can charge a fee, and your bank might charge another one. Use your own bank's ATMs, plan bigger withdrawals, or ask for cash back at the store checkout."),
('cta','finn',"Comment CASH if you've paid an ATM fee this month. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'free'), 'name': 'sparkle', 'gain': -16}, {'t': W('f02', 'one coin'), 'name': 'blip', 'gain': -16},
            {'t': W('f03', 'Two coins'), 'name': 'error', 'gain': -15}, {'t': W('t01', 'cares'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'Ten'), 'name': 'tick', 'gain': -15},
            {'t': W('f05', 'clouds'), 'name': 'womp', 'gain': -16}, {'t': W('r01', 'Zero'), 'name': 'powerup', 'gain': -15}, {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18},
            {'t': W('f07', 'own bank'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
