# Reel r036 – PARABLE "Why do some people start January broke? One winter festival explains it." Finn narrates; Tyler (no list, no limit), Ruth (one total, split per person).
# Set: snowy village square at night, festival lights, gift stall. Graphics: festival in 6 days, Tyler's basket overflowing, "January: 0 coins + IOU", villager 2 gives nothing ("bah"),
# Ruth's gift list (20 coins total: names + amounts), twist "nobody remembers the price", real life: pick a total first, split it per person, pay with cash/debit.
# Concept: holiday gift budget (timely – week before Christmas). Parable maths only (20 coins split). No statistics.
R = [
('f01','finn',"Why do some people start January broke? One winter festival explains it."),
('f02','finn',"The village festival is in six days. Everyone gives gifts. Three villagers each have twenty coins saved."),
('t01','tyler',"No list, no limit. I'll just grab whatever looks nice!"),
('f03','finn',"Tyler fills a whole basket. Then he asks the stall keeper to write the rest on his tab. January Tyler is not going to be happy."),
('f04','finn',"The second villager panics about money so much, he gives nobody anything. He spends the festival alone, eating cold soup."),
('r01','ruth',"I write one number first. Twenty coins, total. Then I split it. Five for my daughter, four for my grandson, and so on. When the coins are gone, I start knitting."),
('f05','finn',"Here's the twist. Nobody at the festival remembered what anything cost. They remembered who thought of them."),
('f06','finn',"In real life, pick your total gift budget before you shop. Split it by person, write it down, and pay with cash or debit. January you will say thank you."),
('cta','finn',"Comment LIST if you're making yours tonight. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'six'), 'name': 'tick', 'gain': -16}, {'t': W('f02', 'twenty'), 'name': 'blip', 'gain': -16},
            {'t': W('t01', 'grab'), 'name': 'boing', 'gain': -17}, {'t': W('f03', 'tab'), 'name': 'error', 'gain': -15}, {'t': W('f04', 'alone'), 'name': 'womp', 'gain': -16},
            {'t': W('r01', 'number'), 'name': 'marker', 'gain': -15}, {'t': W('r01', 'knitting'), 'name': 'sparkle', 'gain': -16}, {'t': W('f05', 'twist'), 'name': 'riser', 'gain': -18},
            {'t': W('f06', 'total'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
