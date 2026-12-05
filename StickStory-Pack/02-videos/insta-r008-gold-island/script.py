# Reel r008 – "Why gold keeps going up. One island explains it." PARABLE style (playbook 1d). Finn narrates; Tyler + Ruth act as islanders.
# Set: tropical island village (sea, palms, cave with gold). Music: curious_explainer.
# Real-world facts (checked 2026-12-05): gold hit a record of about $5,589/oz on Jan 28, 2026 (CBS News); central banks have been big
# gold buyers (World Gold Council). Gold pays no interest and its price can fall. No predictions.
R = [
('f01','finn',"Why does gold keep going up? One little island explains it."),
('f02','finn',"On this island, people pay with paper shells. A basket of fish costs ten shells."),
('f03','finn',"There's also some gold in a cave. Nobody can make more of it. You can only dig, slowly."),
('f04','finn',"One year, the chief needs money. So he just prints more shells."),
('t01','tyler',"Free shells! I'm rich!"),
('f05','finn',"But the fish didn't multiply. Now a basket of fish costs twenty shells."),
('f06','finn',"The first group spends their shells fast, before prices jump again."),
('f07','finn',"The second group saves shells in a jar. Every year, the jar buys less fish."),
('f08','finn',"The third group trades shells for gold. Because the chief can print shells. He can't print gold."),
('r01','ruth',"Paper is a promise, dear. Gold is just gold."),
('f09','finn',"So when people stop trusting the shells, everyone wants gold, and its price climbs."),
('f10','finn',"In real life, gold hit a record near five thousand six hundred dollars an ounce this January, as central banks bought gold and people looked for safety."),
('f11','finn',"But gold pays no interest, and it can fall too. It's not magic. It's just the one thing nobody can print."),
('cta','finn',"Comment GOLD if you'd pick the cave. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'ten'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'gold'), 'name': 'sparkle', 'gain': -15},
            {'t': W('f04', 'prints'), 'name': 'whoosh', 'gain': -16}, {'t': T('t01', 0.3), 'name': 'powerup', 'gain': -17}, {'t': W('f05', 'twenty'), 'name': 'error', 'gain': -16},
            {'t': W('f06', 'fast'), 'name': 'swoosh_up', 'gain': -18}, {'t': W('f07', 'less'), 'name': 'womp', 'gain': -17}, {'t': W('f08', "can't print"), 'name': 'boom', 'gain': -14},
            {'t': T('r01', 0.6), 'name': 'sparkle', 'gain': -17}, {'t': W('f09', 'climbs'), 'name': 'riser', 'gain': -18}, {'t': W('f10', 'record'), 'name': 'marker', 'gain': -16},
            {'t': W('f11', 'fall'), 'name': 'thud', 'gain': -16}]
if __name__ == '__main__':
    print(len(R), sum(len(x[2].split()) for x in R), 'words')
