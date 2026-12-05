# Reel r009 – "Why is the Fed raising rates? One apple village explains it." PARABLE style. Finn narrates; Tyler borrower, Ruth = village elder.
# Set: autumn apple village (orchard, market stall, little bank). Music: lofi_chill.
# Real-world facts (checked 2026-12-05): FOMC meets Dec 8–9, 2026; most economists expect a quarter-point hike (Reuters poll: to 4.00–4.25%).
# Hikes push up variable rates like credit-card APRs (tied to prime); high-yield savings rates tend to rise too. Fixed-rate loans you already have don't change.
R = [
('f01','finn',"Why is the Fed about to raise rates? One apple village explains it."),
('f02','finn',"This village grows one hundred apples a year. And everyone has coins."),
('f03','finn',"One spring, the village bank makes borrowing super cheap. So everyone borrows."),
('t01','tyler',"Cheap coins! I'm buying all the apples!"),
('f04','finn',"But there are still only one hundred apples. Too many coins chase too few apples, so the price jumps. That's inflation."),
('f05','finn',"So the village elder does one thing. She makes borrowing expensive."),
('r01','ruth',"Want to borrow, dear? It costs more now."),
('f06','finn',"People borrow less, and saving pays more. Fewer coins chase the apples, and prices cool down."),
('f07','finn',"Even crazier: it works slowly, and it stings. Some apple stands sell less, and some jobs get harder to find."),
('f08','finn',"In real life, the elder is the Fed. It meets December eighth and ninth, and most economists expect a quarter point hike."),
('f09','finn',"For you, credit card interest can go up, but your savings account can pay more."),
('cta','finn',"Comment FED if you'll pay down your card first. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'hundred'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'cheap'), 'name': 'sparkle', 'gain': -16},
            {'t': T('t01', 0.3), 'name': 'powerup', 'gain': -17}, {'t': W('f04', 'jumps'), 'name': 'boom', 'gain': -14}, {'t': W('f04', 'inflation'), 'name': 'error', 'gain': -16},
            {'t': W('f05', 'expensive'), 'name': 'thud', 'gain': -15}, {'t': T('r01', 0.5), 'name': 'click', 'gain': -16}, {'t': W('f06', 'cool'), 'name': 'freeze', 'gain': -17},
            {'t': W('f07', 'stings'), 'name': 'womp', 'gain': -17}, {'t': W('f08', 'Fed'), 'name': 'marker', 'gain': -16}, {'t': W('f09', 'savings'), 'name': 'powerup', 'gain': -17}]
if __name__ == '__main__':
    print(len(R), sum(len(x[2].split()) for x in R), 'words')
