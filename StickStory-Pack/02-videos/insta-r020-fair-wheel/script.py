# Reel r020 – PARABLE "Why does the house always win? One village fair wheel explains it." Finn narrates; Tyler (plays all night), Ruth (owns the stall).
# Set: village fair at night (string lights, tents, big spinning wheel). Graphics: the wheel 18 red / 18 black / 2 green, "you win 18 of 38" bar,
# 100-coin pile shrinking, "I'm due" thought bubble, gambler's-fallacy card, Ruth's own stall, real-life card.
# Facts (checked): American roulette has 38 pockets (18 red, 18 black, 0 and 00); an even-money bet on red wins 18/38 ≈ 47.4%; house edge 2/38 ≈ 5.26%.
# Each spin is independent (gambler's fallacy = thinking you're "due"). Powerball jackpot odds 1 in 292,201,338 (powerball.com) – used on post only.
R = [
('f01','finn',"Why does the house always win? One village fair wheel explains it."),
('f02','finn',"The wheel has thirty-eight slots. Eighteen red, eighteen black, and two little green ones."),
('f03','finn',"Bet a coin on red. Win, and you get two coins back. Sounds like fifty-fifty, right?"),
('f04','finn',"Nope. Those two green slots belong to the wheel keeper. So you only win eighteen times out of thirty-eight."),
('t01','tyler',"I lost five times in a row. So the next one HAS to be red. I'm due!"),
('f05','finn',"He's not due. The wheel has no memory. By sunrise, his coin pile is gone."),
('f06','finn',"The second villager wins once, quits, and tells everyone he's a genius. Next week, he's back."),
('r01','ruth',"Me? I don't spin the wheel. I built my own stall next to it. Everybody needs snacks."),
('f07','finn',"Here's the twist. The wheel keeper doesn't need luck at all. Every hundred coins played, the green slots keep about five."),
('f08','finn',"In real life, casino games and lotteries are built the same way. If you play, use fun money you can afford to lose. Never your savings."),
('cta','finn',"Comment WHEEL if someone you know thinks they're due. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'thirty-eight'), 'name': 'tick', 'gain': -16}, {'t': W('f02', 'green'), 'name': 'sparkle', 'gain': -16},
            {'t': W('f03', 'fifty-fifty'), 'name': 'boing', 'gain': -16}, {'t': W('f04', 'Nope'), 'name': 'error', 'gain': -15}, {'t': W('t01', 'due'), 'name': 'riser', 'gain': -18},
            {'t': W('f05', 'no memory'), 'name': 'thud', 'gain': -16}, {'t': W('f05', 'gone'), 'name': 'womp', 'gain': -16}, {'t': W('f06', 'genius'), 'name': 'pop', 'gain': -16},
            {'t': W('r01', 'stall'), 'name': 'powerup', 'gain': -15}, {'t': W('f07', 'five'), 'name': 'marker', 'gain': -15}, {'t': W('f08', 'Never'), 'name': 'click', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
