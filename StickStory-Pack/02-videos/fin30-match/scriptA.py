# fin30 "MATCH." – version A: ~2:45 animated short film. Quiet narrator (Finn boy voice) + Lefty (a scrappy raccoon in a bandit mask who lives off
# whatever people leave on the table – here: the unclaimed 401(k) match) + hero (23, first real job) + Gus (mailroom, 38 years).
# FACTS: common single-tier formula = 50 cents per dollar on the first 6% of pay (Vanguard How America Saves). Financial Engines "Missing Out" (May 2015):
#        1 in 4 workers don't save enough to get the full match, avg $1,336/yr left; under-30s ≈ 2× as likely as over-60s (30% vs 16%).
#        Pre-tax 401(k) contributions lower income tax (12% bracket: $250 in → take-home ≈ $220 lower, before state tax).
# EXAMPLE MATHS (python, monthly compounding, 7%/yr, no raises): $50,000 salary; 6% = $250/mo; match 3% = $125/mo = $1,500/yr.
#        $125/mo for 40 yrs ≈ $328,102 ($60,000 put in by the company). $375/mo for 40 yrs ≈ $984,305 (age 23 → 63).
# SEQ = (gap_before_sec, id, who, text) → A = (start_sec, id, who, text) from the voice lengths in rawA/.   who: nar, lefty, you, gus
import os, soundfile as sf
SEQ = [
(0.6, 'n01', 'nar', "Day one at his first real job."),
(0.9, 'n02', 'nar', "A desk. A badge. And a very thick welcome packet."),
(1.0, 'n03', 'nar', "Page forty-one. Retirement plan. We match fifty cents on every dollar you put in, up to six percent of your pay."),
(0.8, 'y01', 'you', "Retirement? I'm twenty-three. I need my whole paycheck."),
(1.8, 'n04', 'nar', "So he skipped it. And on payday, next to his paycheck, there was a second envelope. Gold. With his name on it."),
(1.0, 'n05', 'nar', "The match. A hundred and twenty-five dollars. But only if he put in his part. He hadn't. So it just sat there. On the table."),
(1.6, 'l01', 'lefty', "Ooh. You gonna eat that?"),
(0.5, 'y02', 'you', "Eat what?"),
(0.5, 'l02', 'lefty', "The free money. Name's Lefty. I'm in leftovers."),
(1.6, 'n06', 'nar', "Every payday, the same thing. Paycheck in his pocket. Gold envelope on the table. And Lefty, with a very big sack."),
(0.7, 'l03', 'lefty', "Twelve envelopes a year. You're a very generous guy."),
(1.0, 'n07', 'nar', "Fifteen hundred dollars a year. Not a loan. Not a bonus. Free money, for saving money he should have been saving anyway."),
(2.2, 'n08', 'nar', "One night, he ran it forward. A hundred and twenty-five dollars a month, growing seven percent a year. For forty years."),
(1.2, 'n09', 'nar', "Three hundred and twenty-eight thousand dollars. Just from the part he never picked up."),
(0.7, 'l04', 'lefty', "Retirement looks good on me, huh?"),
(0.5, 'y03', 'you', "That's MY retirement!"),
(0.5, 'l05', 'lefty', "Was. You left it on the table, pal."),
(2.4, 'n10', 'nar', "Gus has worked in the mailroom for thirty-eight years. He has delivered every envelope in this building."),
(0.8, 'g01', 'gus', "First rule of the mailroom, kid. Never leave an envelope unopened. Especially the gold ones."),
(0.8, 'g02', 'gus', "You put in six percent, they put in three. Fifty cents on every dollar, the same day. Show me a stock that does that."),
(0.8, 'g03', 'gus', "And it comes out before taxes. So your paycheck shrinks by less than you put in."),
(0.8, 'y04', 'you', "So I just fill in one form?"),
(0.5, 'g04', 'gus', "One form. Six percent. Then go eat lunch."),
(1.6, 'n11', 'nar', "He filled in the form. Six percent."),
(0.6, 'l06', 'lefty', "Wait. Wait, wait, wait. What are you doing with my envelope?"),
(0.5, 'y05', 'you', "My envelope."),
(1.4, 'n12', 'nar', "From that payday on, the gold envelope came home with him. Every single time."),
(0.6, 'l07', 'lefty', "This is a very sad day for raccoons."),
(1.6, 'n13', 'nar', "His two hundred and fifty, plus their hundred and twenty-five. At sixty-three, almost a million dollars."),
(2.0, 'n14', 'nar', "Free money only works if you pick it up."),
(4.2, 'n15', 'nar', "Want the auto-enrollment trap, vesting, and every number? Watch the full video explanation. The link is in the description."),
]
_D = os.path.dirname(os.path.abspath(__file__)); A = []; _t = 0.0
for g, lid, who, text in SEQ:
    _t += g; A.append((round(_t, 2), lid, who, text)); p = f'{_D}/rawA/{lid}.wav'
    _t += sf.info(p).duration if os.path.exists(p) else len(text) / 13
TOTAL = _t
