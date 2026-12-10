# Reel r018 – PARABLE "Why do smart people fall for scams? One fake royal messenger explains it." Finn narrates; Tyler (pays in beans), Ruth (checks at the castle).
# Set: village square at dawn, castle on the hill. Graphics: royal scroll, 4 red-flag cards, magic-bean receipt, house key, castle check, real-life card.
# Real-world facts (FTC "How to avoid a scam" / consumer.ftc.gov): scammers pretend to be from an organization you know, say there's a problem or prize,
# pressure you to act immediately, and tell you to pay in a specific way (gift card, wire transfer, crypto). Government agencies don't demand gift cards.
# Advice: hang up and contact the organization yourself using a number/website you know is real.
R = [
('f01','finn',"Why do smart people fall for scams? One fake royal messenger explains it."),
('f02','finn',"A stranger gallops into the village waving a shiny scroll. He says he's from the king."),
('f03','finn',"Your taxes are late. Pay ten coins right now, or you lose your house. And tell no one."),
('f04','finn',"Spot the trick: a famous name, a scary problem, a crazy deadline, and a weird way to pay."),
('t01','tyler',"I panicked and paid. In magic beans. He said the king only takes beans."),
('f05','finn',"The second villager argues, then hands over his house key, so the messenger can check his records."),
('f06','finn',"The third villager doesn't argue at all. She walks up to the castle and asks."),
('r01','ruth',"The king never sends strangers for beans. And he is never in that much of a hurry."),
('f07','finn',"Here's the twist. The scam didn't work because people were dumb. It worked because they were scared and rushed."),
('f08','finn',"In real life, the government won't demand gift cards, wire transfers or crypto. Hang up, and call the official number yourself."),
('cta','finn',"Comment CASTLE if a scammer ever tried this on you. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'gallops'), 'name': 'whoosh', 'gain': -15}, {'t': W('f03', 'right now'), 'name': 'tick', 'gain': -15},
            {'t': W('f03', 'tell no one'), 'name': 'thud', 'gain': -16}, {'t': W('f04', 'famous'), 'name': 'pop', 'gain': -16}, {'t': W('f04', 'scary'), 'name': 'pop', 'gain': -16},
            {'t': W('f04', 'deadline'), 'name': 'pop', 'gain': -16}, {'t': W('f04', 'weird'), 'name': 'pop', 'gain': -16}, {'t': W('t01', 'beans'), 'name': 'womp', 'gain': -16},
            {'t': W('f05', 'key'), 'name': 'error', 'gain': -15}, {'t': W('f06', 'castle'), 'name': 'swoosh_up', 'gain': -16}, {'t': W('r01', 'never'), 'name': 'marker', 'gain': -16},
            {'t': W('f07', 'scared'), 'name': 'riser', 'gain': -18}, {'t': W('f08', 'Hang up'), 'name': 'click', 'gain': -14}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
