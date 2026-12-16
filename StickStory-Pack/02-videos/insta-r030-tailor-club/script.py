# Reel r030 – PARABLE "Should you open the store card to save 20% today? One village tailor explains it." Finn narrates; Tyler (opens the club tab), Ruth (pays in coins).
# Set: cozy tailor shop, evening lamplight. Graphics: coat 10 coins, "JOIN THE CLUB – 2 OFF TODAY!" banner, Tyler's tab book, tab growing each month (interest),
# villager 2 refuses to ever buy a coat (shivering), Ruth saved up and pays 10 in coins, no tab; twist: "2 off" vs months of extras; real-life card.
# Real life maths (python): $200 cart, 20% off = $160 on a store card at an EXAMPLE 30% APR, paying $10/month → 21 months, $46.90 interest > the $40 saved.
# Paid in full on the first bill → you do keep the $40. Store-card APRs are often around 30% (example; check the card's APR).
R = [
('f01','finn',"Should you open the store card to save twenty percent today? One village tailor explains it."),
('f02','finn',"A warm coat at the village tailor costs ten coins. And at the counter, the tailor smiles: join my club today, and get two coins off."),
('t01','tyler',"Two coins off? Free money! Sign me up. Put it on my tab!"),
('f03','finn',"Tyler's coat goes on the club tab. He pays a little each month, and every month, the tailor adds a bit extra for waiting."),
('f04','finn',"Almost two years later, the coat is finally paid off. He saved two coins at the counter, and paid way more than that in extras."),
('f05','finn',"The second villager is so scared of tabs, he never buys a coat at all, and spends the whole winter shivering."),
('r01','ruth',"I saved up ten coins and paid for my coat. No club, no tab. My coat has never sent me a bill."),
('f06','finn',"Here's the twist. The discount only wins if you pay the whole tab right away. Otherwise, the two coins off is just bait."),
('f07','finn',"In real life: a two hundred dollar cart, twenty percent off, a hundred sixty on a store card at an example thirty percent APR. Pay ten a month, and it takes twenty-one months and about forty-seven dollars in interest. More than the forty you saved."),
('cta','finn',"Comment STORE if a cashier ever offered you one. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'smiles'), 'name': 'sparkle', 'gain': -16}, {'t': W('f02', 'two coins off'), 'name': 'blip', 'gain': -16},
            {'t': W('t01', 'Sign me up'), 'name': 'powerup', 'gain': -16}, {'t': W('f03', 'extra'), 'name': 'tick', 'gain': -16}, {'t': W('f04', 'paid off'), 'name': 'thud', 'gain': -16},
            {'t': W('f04', 'way more'), 'name': 'womp', 'gain': -15}, {'t': W('f05', 'shivering'), 'name': 'freeze', 'gain': -16}, {'t': W('r01', 'bill'), 'name': 'pop', 'gain': -15},
            {'t': W('f06', 'twist'), 'name': 'riser', 'gain': -18}, {'t': W('f06', 'bait'), 'name': 'error', 'gain': -16}, {'t': W('f07', 'forty-seven'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
