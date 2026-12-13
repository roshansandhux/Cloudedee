# Reel r024 – PARABLE "Why do people keep paying for things that don't work? One leaky village boat explains it." Finn narrates; Tyler (keeps patching), Ruth.
# Set: misty lake dock at dawn. Graphics: the boat + patch counter, "already spent" coin pile, sunk-cost thought bubble, "would I start this today?" question card,
# Ruth's new small boat, twist card, real-life card (gym you never use, broken car repairs, a course you hate, a stock you won't sell "until I'm even").
# Concept: sunk cost fallacy – money already spent is gone either way; decide on what happens next. No statistics.
R = [
('f01','finn',"Why do people keep paying for things that don't work? One leaky village boat explains it."),
('f02','finn',"Three villagers each buy an old fishing boat. And on day one, all three boats spring a leak."),
('f03','finn',"The first villager pays five coins to patch it. Next week, another leak. Another five coins."),
('t01','tyler',"I've already put fifty coins into this boat. I can't quit now. That would waste the fifty!"),
('f04','finn',"So he pays again. And again. The boat still leaks. Every coin he adds makes it even harder to walk away."),
('f05','finn',"The second villager gets so annoyed, he swears off boats forever, and never catches a single fish again."),
('f06','finn',"The third villager asks one simple question. If I didn't own this boat already, would I buy it today?"),
('r01','ruth',"The answer was no. So I sold it for wood, bought a small sturdy boat, and I've been fishing ever since."),
('f07','finn',"Here's the twist. Those fifty coins were gone no matter what. The only coins he could still save were the next ones."),
('f08','finn',"In real life, it's the gym you never use, the car that keeps breaking, the stock you won't sell until you're even. Decide on what happens next, not on what you already spent."),
('cta','finn',"Comment BOAT if you've got a leaky boat of your own. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'leak'), 'name': 'womp', 'gain': -16}, {'t': W('f03', 'five coins'), 'name': 'blip', 'gain': -16},
            {'t': W('f03', 'Another five'), 'name': 'blip', 'gain': -16}, {'t': W('t01', 'fifty'), 'name': 'thud', 'gain': -16}, {'t': W('f04', 'again. And again'), 'name': 'tick', 'gain': -16},
            {'t': W('f04', 'harder'), 'name': 'error', 'gain': -16}, {'t': W('f05', 'forever'), 'name': 'boing', 'gain': -16}, {'t': W('f06', 'today'), 'name': 'sparkle', 'gain': -15},
            {'t': W('r01', 'sturdy'), 'name': 'powerup', 'gain': -15}, {'t': W('f07', 'gone'), 'name': 'riser', 'gain': -18}, {'t': W('f08', 'Decide'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
