# Reel r012 – PARABLE "Why do people stay stuck in debt? One fishing boat explains it." Finn narrates; Tyler (minimum payer), Ruth (aha line).
# Set: harbour at sunrise (pier, boats, gulls). Music: dark_news.
# Real-world maths (checked): $1,000 balance at 22% APR paying $25/month -> ~72.8 months (~6 years), ~$1,819 paid, ~$819 interest.
R = [
('f01','finn',"Why do some people stay stuck in debt for years? One fishing boat explains it."),
('f02','finn',"Three fishermen each want a boat. The boat maker says: take it now, pay me back later, plus a little extra every month."),
('f03','finn',"The first fisherman takes the boat and pays the smallest amount allowed."),
('t01','tyler',"Tiny payment? Easy! Boat for me!"),
('f04','finn',"But the extra keeps growing on what he still owes. Years later, he's still paying for the same old boat."),
('f05','finn',"The second fisherman says no thanks. He fishes from the dock and saves for years."),
('f06','finn',"The third fisherman takes the boat too. But every big catch goes straight to paying it off. In one season, the boat is his."),
('r01','ruth',"The first one rented his own boat. Forever."),
('f07','finn',"In real life, a thousand dollar card balance at about twenty two percent interest, paying twenty five dollars a month, takes about six years to pay off. About eight hundred dollars of that is pure interest."),
('f08','finn',"Debt isn't always the villain. Slow payoff is."),
('cta','finn',"Comment BOAT if you're paying yours off faster. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'later'), 'name': 'tick', 'gain': -17}, {'t': W('f03', 'smallest'), 'name': 'pop', 'gain': -17},
            {'t': T('t01', 0.3), 'name': 'powerup', 'gain': -17}, {'t': W('f04', 'Years'), 'name': 'womp', 'gain': -16}, {'t': W('f05', 'saves'), 'name': 'click', 'gain': -16},
            {'t': W('f06', 'big catch'), 'name': 'sparkle', 'gain': -16}, {'t': W('f06', 'his'), 'name': 'powerup', 'gain': -15}, {'t': W('r01', 'Forever'), 'name': 'thud', 'gain': -15},
            {'t': W('f07', 'six years'), 'name': 'error', 'gain': -16}, {'t': W('f07', 'eight hundred'), 'name': 'boom', 'gain': -14}, {'t': W('f08', 'Slow'), 'name': 'marker', 'gain': -16}]
if __name__ == '__main__':
    import math; P, A, r = 1000, 25, 0.22 / 12; n = -math.log(1 - r * P / A) / math.log(1 + r); assert 70 < n < 75 and 780 < n * A - P < 860
    print(len(R), sum(len(x[2].split()) for x in R), 'words')
