# Reel r006 – "Your raise is making you broke" (lifestyle creep). hook · clarify · proof · twist · comment CTA. Finn + Tyler.
# Set: Tyler's flashy new apartment (gold + purple, LED strips). Music: tech_pulse.
# Facts: maths only – a $5,000/yr raise fully spent = $0 saved; save half = $2,500/yr; 5 years = $12,500 (before interest/taxes).
R = [
('f01','finn',"Your raise is secretly making you broke."),
('t01','tyler',"No way, bro. I just got a five thousand dollar raise!"),
('f02','finn',"And then you got a bigger apartment, a nicer car payment, and food delivery every night."),
('f03','finn',"That's lifestyle creep. Your spending grows as fast as your pay, so you save zero."),
('t02','tyler',"Wait. I'm making more and I still have nothing?"),
('f04','finn',"Try this. Every raise, save half. Five thousand raise? Save twenty five hundred a year."),
('f05','finn',"Do that for five years, and that's twelve thousand five hundred dollars, before any interest."),
('t03','tyler',"And I still get the other half to spend?"),
('f06','finn',"Even crazier: you won't miss it, because you never got used to spending it."),
('cta','finn',"Comment RAISE if you're saving half yours. And check out my channel, the link's in my bio!"),
]
def cues(T, W):
    return [{'t': 0.05, 'name': 'boom', 'gain': -14}, {'t': W('t01', 'five thousand'), 'name': 'powerup', 'gain': -16},
            {'t': W('f02', 'apartment'), 'name': 'pop', 'gain': -17}, {'t': W('f02', 'car'), 'name': 'pop', 'gain': -17}, {'t': W('f02', 'food'), 'name': 'pop', 'gain': -17},
            {'t': W('f03', 'zero'), 'name': 'womp', 'gain': -16}, {'t': T('t02', 0.3), 'name': 'error', 'gain': -17},
            {'t': W('f04', 'half'), 'name': 'marker', 'gain': -16}, {'t': W('f05', 'twelve'), 'name': 'sparkle', 'gain': -16},
            {'t': T('t03', 0.5), 'name': 'boing', 'gain': -18}, {'t': W('f06', 'miss'), 'name': 'swoosh_up', 'gain': -17}]
if __name__ == '__main__':
    assert 5000 / 2 == 2500 and 2500 * 5 == 12500; print(len(R), sum(len(x[2].split()) for x in R), 'words')
