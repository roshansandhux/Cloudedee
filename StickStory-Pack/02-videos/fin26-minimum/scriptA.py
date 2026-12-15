# fin26 "MINIMUM." – version A: ~3 min animated short film. Quiet narrator (Finn boy voice) + "Min" (sweet little MIN DUE button villain) + hero.
# FACTS: NY Fed Household Debt & Credit Report Q3 2026 (Nov 10 2026): US credit card balances record ~$1.29 trillion.
#        Fed G.19 (Q3 2026): average rate on card accounts assessed interest ~22.4%.
#        CARD Act (2009) / CFPB: every statement shows a "Minimum Payment Warning": how long + total cost if you pay only the minimum,
#        and the monthly payment that clears the balance in 36 months.
# MATHS (python, example only): $5,000 at 22.4% APR, minimum = 1% of balance + interest (at least $25):
#        first minimum $143.33; after 1 yr $128.33; after 5 yrs $79.22; after 10 yrs $43.34 with ~$1,497 still owed;
#        minimum only -> 231 months (~19.25 yrs), total paid ~$13,257 (~$8,257 interest).
#        Keep paying a FIXED $143.33 -> 57 months (4 yrs 9 mo), total ~$8,162 -> ~$5,095 saved, ~14.5 years sooner.
# (start_sec, id, who, text)   who: nar, min, you
A = [
(0.6, 'n01', 'nar', "Five thousand dollars on one card."),
(4.6, 'n02', 'nar', "And one very friendly little button."),
(9.4, 'm01', 'min', "Hi! I'm Min. Just pay me."),
(13.8, 'm02', 'min', "Only a hundred and forty-three dollars."),
(18.6, 'y01', 'you', "That's it? Easy."),
(22.2, 'n03', 'nar', "And the best part? Next month, Min got even smaller."),
(29.0, 'm03', 'min', "See? You're doing amazing."),
(33.4, 'y02', 'you', "It's going down. I'm winning!"),
(38.6, 'n04', 'nar', "Then, one night, he read the small print."),
(45.0, 'n05', 'nar', "Minimum payment warning."),
(49.4, 'n06', 'nar', "If he only ever paid the minimum..."),
(55.0, 'n07', 'nar', "One year later: a hundred and twenty-eight."),
(60.6, 'n08', 'nar', "Five years: seventy-nine."),
(65.4, 'n09', 'nar', "Ten years: forty-three. And he still owes fifteen hundred."),
(73.4, 'm04', 'min', "You're my favorite customer."),
(78.8, 'n10', 'nar', "Nineteen years."),
(83.0, 'n11', 'nar', "Thirteen thousand dollars. For a five-thousand-dollar card."),
(90.2, 'y03', 'you', "Nineteen... years?"),
(95.0, 'n12', 'nar', "The minimum shrinks, so the debt stays. That's the trick."),
(102.6, 'm05', 'min', "Shh. Don't tell anyone."),
(108.4, 'n13', 'nar', "So he made one tiny change."),
(113.6, 'y04', 'you', "A hundred and forty-three. Every month. No matter what."),
(120.4, 'm06', 'min', "No, no, no! Pay less! Just pay me!"),
(125.6, 'y05', 'you', "Nope. Same number."),
(130.0, 'n14', 'nar', "Every month, Min got smaller. His payment didn't."),
(137.0, 'n15', 'nar', "Four years and nine months later..."),
(142.6, 'n16', 'nar', "Paid off. Not in nineteen years. In under five."),
(149.4, 'n17', 'nar', "About five thousand dollars stayed in his pocket."),
(155.6, 'm07', 'min', "...but I was so nice to you."),
(160.6, 'n18', 'nar', "The minimum isn't a plan. It's the bank's plan."),
(168.2, 'n19', 'nar', "Pick your number. Keep it."),
]
