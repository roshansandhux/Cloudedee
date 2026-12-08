# Reel r014 – PARABLE "Why does being broke cost more? One water bucket explains it." Finn narrates; Tyler (cheap buckets), Ruth (aha).
# Set: village well at midday (stone well, dusty path, hills). Music: lofi_chill.
# Maths (checked): 24 cheap buckets x 2 coins = 48 > 20. Shoes: $30 lasting 6 months = $60/yr; $90 lasting 3 years = $30/yr.
R = [
('f01','finn',"Why does being broke cost more? One water bucket explains it."),
('f02','finn',"In this village, everyone carries water home every day. So everyone needs a bucket."),
('f03','finn',"A cheap bucket costs two coins. It leaks, and it breaks every month."),
('f04','finn',"A good bucket costs twenty coins. It lasts two years."),
('t01','tyler',"Twenty?! I'll take the cheap one. I'm saving money!"),
('f05','finn',"Two years later, he's bought twenty four cheap buckets. That's forty eight coins. And he spilled half his water."),
('f06','finn',"The second villager bought a golden bucket for a hundred coins, just to look rich."),
('f07','finn',"The third bought one good bucket. Twenty coins. Done."),
('r01','ruth',"Cheap isn't the price on the tag. It's the price per use."),
('f08','finn',"In real life: thirty dollar shoes that last six months cost sixty dollars a year. Ninety dollar shoes that last three years cost thirty a year."),
('f09','finn',"Even crazier: the hard part is having the twenty coins at the start. That's why a small savings cushion changes everything."),
('cta','finn',"Comment BUCKET if you've bought the cheap one twice. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f03', 'two coins'), 'name': 'pop', 'gain': -17}, {'t': W('f03', 'breaks'), 'name': 'error', 'gain': -16},
            {'t': W('f04', 'twenty'), 'name': 'sparkle', 'gain': -16}, {'t': T('t01', 0.3), 'name': 'boing', 'gain': -17}, {'t': W('f05', 'forty eight'), 'name': 'boom', 'gain': -14},
            {'t': W('f06', 'golden'), 'name': 'sparkle', 'gain': -15}, {'t': W('f07', 'Done'), 'name': 'marker', 'gain': -15}, {'t': W('r01', 'per use'), 'name': 'powerup', 'gain': -16},
            {'t': W('f08', 'sixty'), 'name': 'error', 'gain': -17}, {'t': W('f08', 'thirty a year'), 'name': 'powerup', 'gain': -16}, {'t': W('f09', 'cushion'), 'name': 'click', 'gain': -16}]
if __name__ == '__main__':
    assert 2 * 24 == 48 and 30 * 2 == 60 and 90 / 3 == 30; print(len(R), sum(len(x[2].split()) for x in R), 'words')
