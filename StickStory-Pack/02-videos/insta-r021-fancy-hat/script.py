# Reel r021 – PARABLE "Why do people who look rich go broke? One village hat contest explains it." Finn narrates; Tyler (hat race), Ruth (plain hat, full chest).
# Set: village green with a hat-contest stage and bunting (sunny afternoon). Graphics: hat sizes growing, coin chests emptying, "BUY NOW PAY LATER hat shop" sign,
# plain-hat chest filling, twist card "rich = what you KEEP, not what you wear", real-life card (income – spending = wealth; spending to impress hides the savings).
# No statistics used; general principle only (net worth = what you own minus what you owe).
R = [
('f01','finn',"Why do people who look rich go broke? One village hat contest explains it."),
('f02','finn',"Every villager earns the same ten coins a week, and every villager owns one plain straw hat."),
('f03','finn',"Then one villager shows up with a feather on his hat. Everyone stares."),
('t01','tyler',"Oh, a feather? Cute. I got TWO feathers and a tiny gold bell. Borrowed the coins, but still."),
('f04','finn',"Next week, the feather guy adds a bird. A real bird. Tyler adds a fountain."),
('f05','finn',"The hats get taller. The coin chests get emptier. Nobody can see the chests, so nobody notices."),
('f06','finn',"The third villager keeps her plain straw hat and drops a few coins in her chest, every single week."),
('r01','ruth',"Nobody claps for my hat. But my chest is full, and my hat has never owed anybody money."),
('f07','finn',"Here's the twist. Everyone thought the fancy hats were rich. The plain hat was the only one who actually was."),
('f08','finn',"In real life, rich isn't what you wear or drive. It's what you own minus what you owe. Spending to impress just hides an empty chest."),
('cta','finn',"Comment HAT if you've seen a hat race like this. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'ten coins'), 'name': 'blip', 'gain': -16}, {'t': W('f03', 'feather'), 'name': 'sparkle', 'gain': -15},
            {'t': W('t01', 'bell'), 'name': 'pop', 'gain': -15}, {'t': W('f04', 'bird'), 'name': 'boing', 'gain': -15}, {'t': W('f04', 'fountain'), 'name': 'whoosh', 'gain': -15},
            {'t': W('f05', 'emptier'), 'name': 'womp', 'gain': -16}, {'t': W('f06', 'chest'), 'name': 'click', 'gain': -16}, {'t': W('r01', 'full'), 'name': 'powerup', 'gain': -15},
            {'t': W('f07', 'actually'), 'name': 'riser', 'gain': -18}, {'t': W('f08', 'minus'), 'name': 'marker', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
