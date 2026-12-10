# Reel r019 – PARABLE "Where does all your money go? One spaceship fuel gauge explains it." Finn narrates; Tyler (checks only at the end).
# Set: spaceship cockpit in deep space (stars, planet, dashboard). Graphics: 3 ships with the same tank, empty-gauge alarm, a captain's log with burns,
# the leak found, kinetic math card, "try it: 30-day log" card.
# Maths (checked): $6/day x 30 = $180/month; $6 x 365 = $2,190/year ("over two thousand a year"). Advice = track spending for 30 days (general budgeting habit).
R = [
('f01','finn',"Where does all your money go? One spaceship fuel gauge explains it."),
('f02','finn',"Three ships launch with the exact same tank of fuel for the whole month."),
('f03','finn',"Ship one never looks at the gauge. Week three, the engines cough. Empty. Nobody knows why."),
('t01','tyler',"I checked! Once. At the end of the month. It said zero. Super helpful."),
('f04','finn',"Ship three writes down every single burn in a log. Big ones, tiny ones, all of them."),
('f05','finn',"And on day four, the log shows a leak. A snack stop here, a little boost there. Six bucks a day."),
('f06','finn',"Six bucks sounds like nothing. But six a day is a hundred and eighty a month. Over two thousand a year."),
('f07','finn',"Here's the twist. Ship three never had more fuel. It just saw the leak, so it could plug it."),
('f08','finn',"Try it. Write down everything you spend for thirty days. You can't fix a leak you can't see."),
('cta','finn',"Comment LEAK if you're starting your log today. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('f02', 'launch'), 'name': 'riser', 'gain': -16}, {'t': W('f03', 'cough'), 'name': 'error', 'gain': -16},
            {'t': W('f03', 'Empty'), 'name': 'womp', 'gain': -16}, {'t': W('t01', 'zero'), 'name': 'thud', 'gain': -16}, {'t': W('f04', 'log'), 'name': 'marker', 'gain': -16},
            {'t': W('f05', 'leak'), 'name': 'freeze', 'gain': -16}, {'t': W('f05', 'Six'), 'name': 'blip', 'gain': -15}, {'t': W('f06', 'hundred'), 'name': 'pop', 'gain': -15},
            {'t': W('f06', 'two thousand'), 'name': 'boom', 'gain': -16}, {'t': W('f07', 'plug'), 'name': 'powerup', 'gain': -15}, {'t': W('f08', 'thirty'), 'name': 'click', 'gain': -15}]
if __name__ == '__main__': print(len(R), sum(len(x[2].split()) for x in R), 'words')
