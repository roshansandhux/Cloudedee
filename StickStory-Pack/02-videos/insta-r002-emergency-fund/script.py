# Reel r002 – "The $20-a-week emergency fund". Finn + Grandma Ruth. Music: lofi_chill. Set: warm kitchen, savings jar.
# Facts: pure maths – $20 x 52 weeks = $1,040 (checked below). Advice = common guidance (separate account, automatic transfer).
R = [
('f01','finn',"Your car breaks down. The repair is five hundred dollars. Do you have it?"),
('f02','finn',"If not, it goes on a credit card, and the interest starts piling up."),
('r01','ruth',"That's why you need an emergency fund. Money that's only for surprises."),
('f03','finn',"But I can't save a thousand dollars at once!"),
('r02','ruth',"You don't have to. Twenty dollars a week is one thousand and forty dollars in a year."),
('f04','finn',"Twenty a week? That's like two snacks and a drink!"),
('r03','ruth',"Make it move automatically on payday, into a separate savings account. Out of sight, out of mind."),
('f05','finn',"And only touch it for real emergencies. A sale is not an emergency."),
('cta','finn',"Save this, and follow Finnomics for a new money tip every day! Not financial advice. I'm fourteen."),
]
def cues(T, W):
    return [{'t': W('f01', 'breaks'), 'name': 'boom', 'gain': -15}, {'t': W('f01', 'five hundred'), 'name': 'error', 'gain': -17},
            {'t': W('f02', 'interest'), 'name': 'swoosh_up', 'gain': -18}, {'t': T('r01', 0.3), 'name': 'sparkle', 'gain': -18},
            {'t': W('f03', 'thousand'), 'name': 'womp', 'gain': -17}] + [{'t': T('r02', 0.45) + i * 0.16, 'name': 'tick', 'gain': -20} for i in range(8)] + [
            {'t': W('r02', 'one thousand'), 'name': 'powerup', 'gain': -15}, {'t': W('f04', 'snacks'), 'name': 'pop', 'gain': -17},
            {'t': W('r03', 'automatically'), 'name': 'click', 'gain': -15}, {'t': W('r03', 'separate'), 'name': 'whoosh', 'gain': -18},
            {'t': W('f05', 'sale'), 'name': 'error', 'gain': -16}]
if __name__ == '__main__':
    assert 20 * 52 == 1040; c = sum(len(x[2]) for x in R); print(len(R), c, 'chars')
