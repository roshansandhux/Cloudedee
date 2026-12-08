# Reel r015 – PARABLE "Why do you leave the store with more than you planned? One market explains it." Finn narrates; Tyler (impulse), Ruth (list).
# Set: cosy town market at night with fairy lights (December). Music: festive_bells.
# Real-world facts (widely reported store design): everyday staples often placed toward the back; higher-priced/brand items at eye level;
# charm pricing (.99); impulse items at checkout. Framed as "stores design layouts to make you buy more" – no numbers.
R = [
('f01','finn',"Why do you always leave the store with way more than you planned? One market explains it."),
('f02','finn',"In this town, everybody comes to the market for one thing. Bread."),
('f03','finn',"So the owner puts the bread all the way at the back. To get it, you walk past cookies, candles, and a giant inflatable duck."),
('t01','tyler',"I came for bread. I'm leaving with a duck."),
('f04','finn',"The fancy stuff sits right at eye level. The cheaper stuff hides down by your shoes."),
('f05','finn',"Prices end in ninety nine, so four dollars feels like three. And candy waits right at the checkout."),
('f06','finn',"The first shopper wanders and buys whatever looks fun."),
('f07','finn',"The second is so scared of spending, she skips the bread too."),
('f08','finn',"The third walks in with a list, goes straight to the bread, and walks out."),
('r01','ruth',"The store has a plan, dear. So should you."),
('f09','finn',"In real life, stores really do design their aisles and shelves to make you buy more. A list and a budget are your shield."),
('cta','finn',"Comment LIST if you're bringing one next time. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'Bread'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'back'), 'name': 'whoosh', 'gain': -16},
            {'t': W('f03', 'duck'), 'name': 'boing', 'gain': -15}, {'t': T('t01', 0.6), 'name': 'womp', 'gain': -17}, {'t': W('f04', 'eye level'), 'name': 'sparkle', 'gain': -16},
            {'t': W('f05', 'ninety nine'), 'name': 'click', 'gain': -16}, {'t': W('f05', 'candy'), 'name': 'pop', 'gain': -17}, {'t': W('f08', 'list'), 'name': 'marker', 'gain': -15},
            {'t': W('f08', 'walks out'), 'name': 'powerup', 'gain': -16}, {'t': W('f09', 'shield'), 'name': 'powerup', 'gain': -16}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
