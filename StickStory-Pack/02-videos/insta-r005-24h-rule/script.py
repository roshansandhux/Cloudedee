# Reel r005 – "The 24-hour rule" (creator-reel-script: hook · clarify · proof · twist · comment CTA). Finn + Grandma Ruth.
# Set: Finn's bedroom at 2 a.m. (dark blue, phone glow, moon). Music: dark_news. Hook visible from frame 0.
# Facts: maths only – 2 impulse buys x $50 x 52 weeks = $5,200 a year (checked). Countdown timers = common urgency tactic in online shops.
R = [
('f01','finn',"Stop buying stuff at two in the morning."),                                         # HOOK
('r01','ruth',"Finn. Phone down. What's in the cart?"),
('f02','finn',"Okay, here's the trick. Wait twenty four hours before you buy anything over fifty dollars."),   # CLARIFY
('f03','finn',"Two fifty dollar impulse buys a week is five thousand two hundred dollars a year."),           # PROOF
('r02','ruth',"That's a used car. Or a very fancy vacation for me."),
('f04','finn',"So put it in the cart, close the app, and set a reminder for tomorrow."),
('r03','ruth',"And that timer that says ten minutes left? It's there to rush you."),                         # TWIST
('f05','finn',"Even crazier: by the next day, half my cart looked kind of dumb."),
('f06','finn',"Still want it after a day? Then buy it, guilt free."),
('cta','finn',"Comment WAIT if you're trying this. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return ([{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': T('r01', 0.1), 'name': 'click', 'gain': -15},
            {'t': W('f02', 'twenty four'), 'name': 'tick', 'gain': -16}, {'t': W('f02', 'fifty'), 'name': 'pop', 'gain': -18},
            {'t': W('f03', 'five thousand'), 'name': 'boom', 'gain': -13}, {'t': T('r02', 0.4), 'name': 'sparkle', 'gain': -18},
            {'t': W('f04', 'close'), 'name': 'whoosh', 'gain': -17}, {'t': W('f04', 'reminder'), 'name': 'blip', 'gain': -15}]
    + [{'t': T('r03', 0.2) + i * 0.5, 'name': 'tick', 'gain': -17} for i in range(5)] + [
            {'t': W('r03', 'rush'), 'name': 'error', 'gain': -16}, {'t': W('f05', 'dumb'), 'name': 'womp', 'gain': -17},
            {'t': W('f06', 'guilt'), 'name': 'powerup', 'gain': -16}])
if __name__ == '__main__':
    assert 2 * 50 * 52 == 5200; print(len(R), sum(len(x[2].split()) for x in R), 'words')
