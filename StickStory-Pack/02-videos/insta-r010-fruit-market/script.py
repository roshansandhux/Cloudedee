# Reel r010 – PARABLE "Why own a little of everything? One fruit market explains it." Finn narrates; Tyler (all-in on mangoes), Ruth (basket).
# Set: sunny fruit market with 10 striped stalls. Music: epic_tension.
# Real-world facts: an S&P 500 index fund holds ~500 large US companies; it can still fall in a bad year. No predictions.
R = [
('f01','finn',"Why do smart investors own a little of everything? One fruit market explains it."),
('f02','finn',"Three friends each get one hundred coins. The market has ten fruit stalls."),
('f03','finn',"The first friend puts every coin into the mango stall. It looks amazing."),
('t01','tyler',"Mangoes are the future, bro!"),
('f04','finn',"The second friend keeps every coin under the bed. Safe. But it never grows."),
('f05','finn',"The third friend buys a tiny piece of all ten stalls."),
('f06','finn',"One year later, a storm wipes out the mango trees."),
('t02','tyler',"My mangoes! No!"),
('f07','finn',"The coins under the bed? Still one hundred. But prices went up, so they buy less."),
('f08','finn',"The third friend lost her mango piece too. But the apple, banana and berry stalls grew."),
('r01','ruth',"The second friend wanted safety. I wanted a basket."),
('f09','finn',"In real life, an index fund is that basket. An S and P five hundred fund holds about five hundred big companies at once."),
('f10','finn',"It can still drop in a bad year. But one storm can't wipe it out."),
('cta','finn',"Comment BASKET if you'd own a little of everything. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'hundred'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'mango'), 'name': 'sparkle', 'gain': -16},
            {'t': T('t01', 0.3), 'name': 'powerup', 'gain': -17}, {'t': W('f04', 'bed'), 'name': 'thud', 'gain': -16}, {'t': W('f05', 'all ten'), 'name': 'marker', 'gain': -16},
            {'t': W('f06', 'storm'), 'name': 'boom', 'gain': -12}, {'t': T('t02', 0.2), 'name': 'error', 'gain': -15}, {'t': W('f07', 'less'), 'name': 'womp', 'gain': -17},
            {'t': W('f08', 'grew'), 'name': 'powerup', 'gain': -16}, {'t': W('r01', 'basket'), 'name': 'sparkle', 'gain': -16}, {'t': W('f09', 'five hundred big'), 'name': 'marker', 'gain': -16},
            {'t': W('f10', 'drop'), 'name': 'thud', 'gain': -16}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
