# Reel r003 – "Buy now, pay later trap". Finn + Tyler (impulsive friend). Music: tech_pulse. Set: neon mall / phone checkout.
# Facts: "pay in 4" plans split a purchase into 4 payments, usually every 2 weeks; some providers charge late fees, some longer
# plans charge interest (CFPB BNPL market report, 2022). Maths: $200 / 4 = $50.
R = [
('f01','finn',"This hoodie is two hundred dollars. Or, four easy payments of fifty!"),
('t01','tyler',"Fifty? Easy! I'll take it. And the shoes. And the headphones."),
('f02','finn',"Here's the catch. Buy now, pay later splits the price. It doesn't make it cheaper."),
('f03','finn',"Miss a payment and some apps charge a late fee. Longer plans can charge interest too."),
('t02','tyler',"Wait. Hoodie, shoes, headphones, and that game from last week..."),
('f04','finn',"That's four different payments every two weeks. That's how people lose track."),
('f05','finn',"The rule: if you can't afford it today, splitting it into four won't change that."),
('cta','finn',"Send this to a friend who loves pay later, and follow Finnomics! Not financial advice. I'm fourteen."),
]
def cues(T, W):
    return [{'t': W('f01', 'two hundred'), 'name': 'pop', 'gain': -17}, {'t': W('f01', 'four easy'), 'name': 'sparkle', 'gain': -17},
            {'t': W('t01', 'shoes'), 'name': 'blip', 'gain': -16}, {'t': W('t01', 'headphones'), 'name': 'blip', 'gain': -15},
            {'t': W('f02', 'catch'), 'name': 'freeze', 'gain': -16}, {'t': W('f02', 'cheaper'), 'name': 'thud', 'gain': -15},
            {'t': W('f03', 'late fee'), 'name': 'error', 'gain': -16}, {'t': W('f03', 'interest'), 'name': 'swoosh_up', 'gain': -18},
            {'t': T('t02', 0.2), 'name': 'tick', 'gain': -18}, {'t': T('t02', 0.45), 'name': 'tick', 'gain': -18}, {'t': T('t02', 0.7), 'name': 'tick', 'gain': -18},
            {'t': W('f04', 'four different'), 'name': 'boom', 'gain': -14}, {'t': W('f05', 'rule'), 'name': 'marker', 'gain': -16}]
if __name__ == '__main__':
    assert 200 / 4 == 50; c = sum(len(x[2]) for x in R); print(len(R), c, 'chars')
