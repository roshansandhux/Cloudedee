# Reel r029 – PARABLE "Can a tiny 1% fee really cost you $17,000? Two orchard keepers explain it." Finn narrates; Tyler (picked the 1% keeper), Ruth (tiny-fee keeper).
# Set: two orchards side by side at harvest, golden afternoon. Graphics: "1 in 100 apples" vs "1 in 2,000" keeper signs, growing orchards, year counter to 30,
# the fee keeper's basket growing, villager 2 keeps apples in the cellar (they rot), final scoreboard $57,435 vs $75,063, twist, real-life card.
# Maths (python): $10,000 for 30 years at an EXAMPLE 7%/yr return: fee 1% → 10000*1.06**30 = $57,435; fee 0.05% → 10000*1.0695**30 = $75,063; gap ≈ $17,600.
# Real life: index funds with expense ratios well under 0.1% are common; check the "expense ratio" before you invest. Returns are NOT guaranteed (example only).
R = [
('f01','finn',"Can a tiny one percent fee really cost you seventeen thousand dollars? Two orchard keepers explain it."),
('f02','finn',"Two villagers plant the same orchard, with the same trees. And each hires a keeper to look after it."),
('f03','finn',"Tyler's keeper has a fancy hat and takes just one apple out of every hundred, every single year."),
('t01','tyler',"One percent? That's nothing! He has a fancy hat. He must be good."),
('f04','finn',"Ruth's keeper wears an old cap, and takes one apple out of every two thousand. Tiny."),
('f05','finn',"The third villager doesn't trust keepers at all. He locks his apples in the cellar, where they don't grow a single new tree."),
('f06','finn',"Thirty years go by. Every apple the fancy keeper took was an apple that never grew into more trees."),
('r01','ruth',"Same trees, same rain, same thirty years. My orchard is almost a third bigger. The only difference was the keeper."),
('f07','finn',"In real money: ten thousand dollars growing at an example seven percent for thirty years. A one percent fee leaves about fifty-seven thousand. A tiny fee leaves about seventy-five thousand."),
('f08','finn',"Before you invest, find the expense ratio. Many index funds charge well under a tenth of a percent. The hat doesn't make the apples grow."),
('cta','finn',"Comment FEES if you're checking yours tonight. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'same orchard'), 'name': 'pop', 'gain': -16}, {'t': W('f03', 'fancy hat'), 'name': 'sparkle', 'gain': -16},
            {'t': W('f03', 'every hundred'), 'name': 'blip', 'gain': -16}, {'t': W('t01', 'nothing'), 'name': 'boing', 'gain': -17}, {'t': W('f04', 'two thousand'), 'name': 'blip', 'gain': -16},
            {'t': W('f05', 'cellar'), 'name': 'thud', 'gain': -16}, {'t': W('f06', 'Thirty years'), 'name': 'tick', 'gain': -16}, {'t': W('r01', 'third bigger'), 'name': 'powerup', 'gain': -15},
            {'t': W('f07', 'fifty-seven'), 'name': 'womp', 'gain': -16}, {'t': W('f07', 'seventy-five'), 'name': 'riser', 'gain': -17}, {'t': W('f08', 'expense ratio'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
