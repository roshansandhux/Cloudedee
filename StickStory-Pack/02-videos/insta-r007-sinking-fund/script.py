# Reel r007 – "Christmas isn't a surprise" (sinking funds). hook · clarify · proof · twist · comment CTA. Finn + Grandma Ruth.
# Set: Ruth's cosy living room in December (tree, snowy window, labelled jars). Music: festive_bells.
# Facts: maths only – $1,000 of holiday spending / 12 months ≈ $83.33 a month; $600 yearly insurance / 12 = $50 a month (checked).
R = [
('f01','finn',"Christmas is not a surprise. Stop acting shocked."),
('r01','ruth',"Every December, people say, where did all my money go?"),
('f02','finn',"The fix is called a sinking fund. Save a little every month for a big bill you know is coming."),
('f03','finn',"Spend about a thousand dollars on the holidays? That's about eighty three dollars a month."),
('r02','ruth',"Car insurance six hundred a year? Fifty a month. I have a jar for everything."),
('f04','finn',"Grandma, you have a jar labeled jars."),
('r03','ruth',"It's for buying more jars, dear."),
('f05','finn',"Even crazier: the bills don't get smaller. They just stop being emergencies."),
('cta','finn',"Comment FUND if you're starting one for next December. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('r01', 'where'), 'name': 'womp', 'gain': -18},
            {'t': W('f02', 'sinking'), 'name': 'sparkle', 'gain': -16}, {'t': W('f03', 'eighty'), 'name': 'pop', 'gain': -16},
            {'t': W('r02', 'fifty'), 'name': 'pop', 'gain': -16}, {'t': W('r02', 'jar'), 'name': 'click', 'gain': -15},
            {'t': W('f04', 'jars'), 'name': 'boing', 'gain': -16}, {'t': T('r03', 0.6), 'name': 'sparkle', 'gain': -18},
            {'t': W('f05', 'emergencies'), 'name': 'powerup', 'gain': -16}]
if __name__ == '__main__':
    assert round(1000 / 12, 2) == 83.33 and 600 / 12 == 50; print(len(R), sum(len(x[2].split()) for x in R), 'words')
