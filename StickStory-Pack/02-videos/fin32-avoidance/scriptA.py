# fin32 "AVOIDANCE." – NEW story style (owner brief 2026-12-15, Day One-like): ~3.3 min, first-person inner monologue, present tense,
# Hook -> Internal Enemy -> Breaking Point -> Shift. Narrator = the hero ("I"), quiet Finn voice. The Shade = inner voice (sample 5: low whisper).
# Money angle: money avoidance ("ostrich effect") – not opening statements makes the damage bigger (late fees, overdraft fees, forgotten subscriptions).
# FACTS used loosely in-story: $35 is a common overdraft fee at big US banks (CFPB data: typical $35); everything else is the character's own story.
import os, soundfile as sf
SEQ = [
# --- HOOK
(1.2, 'n01', 'nar', "Every morning, my phone buzzes. Same little banner. Your statement is ready."),
(0.9, 'n02', 'nar', "I swipe it away before I can see the number."),
(1.6, 'n03', 'nar', "I'm not bad with money. I just don't look at it."),
(1.0, 'n04', 'nar', "Because if I don't look, it isn't real."),
(1.2, 'n04b', 'nar', "For two years, that works."),
# --- ESCALATION / INTERNAL ENEMY
(2.0, 'n05', 'nar', "The envelopes start on the kitchen table. Then they move into a drawer. Then the drawer stops closing."),
(1.2, 's01', 'shade', "Not today. You're tired. Look at it after payday."),
(1.0, 'n06', 'nar', "That voice is always calm. Always reasonable. It never says no. It only says later."),
(0.9, 's01b', 'shade', "You work so hard. You deserve not to think about it."),
(1.4, 'n07', 'nar', "At the checkout, I tap my card and look at the ceiling. If the screen says approved, I'm fine."),
(0.8, 's02', 'shade', "See? Approved. Why ruin a good day with numbers?"),
(1.0, 'n08', 'nar', "So I don't. I check the weather. I check my friends' photos. I check everything, except the one thing that is quietly checking me."),
(1.4, 'n09', 'nar', "Avoiding it feels like peace. It isn't. It's interest."),
(1.0, 'n09b', 'nar', "Every month I don't look, the bank does. And the bank never gets tired."),
# --- BREAKING POINT
(2.4, 'n10', 'nar', "Then, one Tuesday, my card is declined."),
(1.8, 'n11', 'nar', "For a coffee. Four dollars and fifty cents. And a line of people behind me, waiting."),
(1.4, 'n11b', 'nar', "Nobody says anything. They don't have to. My face is loud enough."),
(2.0, 'n12', 'nar', "That night, I finally open the drawer."),
(1.4, 'n13', 'nar', "Two late fees. Three overdraft charges, thirty-five dollars each. A subscription I forgot I ever had."),
(1.6, 's03', 'shade', "Close it. You'll feel better."),
(1.2, 'n14', 'nar', "And that's the lie. Closing it is exactly what made me feel worse."),
(1.6, 'n15', 'nar', "The truth isn't a monster. It's just a number. A number I made bigger by not looking at it."),
# --- THE SHIFT
(2.4, 'n16', 'nar', "So I sit on the floor, and I read every line. Out loud."),
(1.2, 'n17', 'nar', "It takes forty minutes. Forty minutes, against two years of hiding."),
(1.0, 'n17b', 'nar', "It isn't the end of the world. It's a problem with a size. And a problem with a size can be fixed."),
(1.2, 'n18', 'nar', "I write the total on a piece of paper and tape it to the fridge, where I can't pretend."),
(1.8, 'n19', 'nar', "Now, every Sunday, ten minutes. A cup of tea. The app open. I look."),
(1.0, 'n20', 'nar', "The first Sunday, my hands shake. By the fourth, they don't."),
(1.0, 'n20b', 'nar', "I cancel the subscription. I call the bank and ask them to waive a fee. They waive two."),
(1.2, 's04', 'shade', "You're looking again."),
(0.9, 'n21', 'nar', "Yes. I am."),
(1.6, 'n22', 'nar', "The number gets smaller slowly. The fear gets smaller fast."),
(2.0, 'n23', 'nar', "Money doesn't hurt you when you look at it. It hurts you while you don't."),
(2.2, 'n24', 'nar', "Open the app."),
]
_D = os.path.dirname(os.path.abspath(__file__)); A = []; _t = 0.0
for g, lid, who, text in SEQ:
    _t += g; A.append((round(_t, 2), lid, who, text)); p = f'{_D}/rawA/{lid}.wav'
    _t += sf.info(p).duration if os.path.exists(p) else len(text) / 13
TOTAL = _t
if __name__ == '__main__':
    print('words', sum(len(x[3].split()) for x in SEQ), 'total', round(TOTAL, 1))
