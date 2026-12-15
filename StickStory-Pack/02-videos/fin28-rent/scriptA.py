# fin28 "RENT." – version A: ~3 min animated short film. Quiet narrator (Finn boy voice) + Percy (a smug percent-sign landlord with a ring of keys)
# + hero + Pearl (owns a small apartment building since 1971).
# FACTS: Fed G.19 / LendingTree Q3 2026: avg APR ≈ 21.2% all accounts, ≈ 22.4% on accounts charged interest -> "about 22%".
#        FDIC national savings average ≈ 0.39% APY (Dec 2026); top high-yield savings ≈ 4.4% APY (Dec 2026).
# EXAMPLE MATHS (python): $3,000 at 22%: $55/month, $660/year, ≈ $1.81/day. Left alone it doubles in ≈ 3.5 years (monthly compounding: ≈ $8,923 after 5 yrs).
#        $1,000 at 0.39% = $3.90/yr, doubles in ≈ 178 years; at 4.4% = $44/yr, doubles in ≈ 16 years. 22 / 0.39 ≈ 56x.
#        $3,000 paid $200/month at 22% -> 18 months, ≈ $541 interest ($100/month -> 44 months, ≈ $1,395).
# (start_sec, id, who, text)   who: nar, percy, you, pearl
A = [
(0.6, 'n01', 'nar', "Every month, he paid rent."),
(4.2, 'n02', 'nar', "Not for his apartment. For money."),
(9.0, 'n03', 'nar', "Three thousand dollars on a card. A few months of, I'll pay it later."),
(16.0, 'p01', 'percy', "Good evening. I'm Percy. I'll be living in your wallet now."),
(22.4, 'p02', 'percy', "Rent is fifty-five dollars. Every month. For borrowing my money."),
(29.2, 'y01', 'you', "Fifty-five? For nothing?"),
(32.6, 'p03', 'percy', "Not nothing. For time. Time is my favorite thing to sell."),
(39.0, 'n04', 'nar', "One dollar and eighty-one cents a day. Even while he slept."),
(45.4, 'n05', 'nar', "Six hundred and sixty dollars a year. And he still owed the three thousand."),
(52.6, 'n06', 'nar', "He did have savings. One thousand dollars, at his big bank."),
(58.8, 'n07', 'nar', "The bank paid him zero point three nine percent. Three dollars and ninety cents. For a whole year."),
(67.4, 'y02', 'you', "Three ninety? That's a sandwich. A small one."),
(72.2, 'n08', 'nar', "Then he saw it."),
(75.2, 'n09', 'nar', "The bank rented his money for less than half a percent. And rented money back to him at twenty-two."),
(83.4, 'p04', 'percy', "Same money. Fifty-six times the price. Isn't it beautiful?"),
(90.2, 'n10', 'nar', "Left alone, his debt would double in about three and a half years. His savings? In about a hundred and seventy-eight."),
(100.4, 'y03', 'you', "So I'm the tenant. Everywhere."),
(105.0, 'n11', 'nar', "Pearl has owned a little building on his street since nineteen seventy-one."),
(110.8, 'r01', 'pearl', "In this life, honey, you either pay rent, or you collect it."),
(116.8, 'r02', 'pearl', "First, evict your most expensive tenant. Every dollar you pay on that card earns you twenty-two percent. Guaranteed."),
(126.2, 'y04', 'you', "Evict Percy? Can I do that?"),
(129.8, 'p05', 'percy', "You wouldn't. I have a lease. Somewhere."),
(134.0, 'n12', 'nar', "Two hundred dollars a month. Every month. Like rent, but backwards."),
(139.6, 'n13', 'nar', "Eighteen months later, Percy packed his little suitcase."),
(144.6, 'p06', 'percy', "Fine. I know when I'm not wanted. Call me."),
(150.0, 'n14', 'nar', "The two hundred didn't stop. It just changed direction."),
(155.0, 'n15', 'nar', "Into savings that paid four point four percent. Into his own future."),
(161.0, 'r03', 'pearl', "Now the money pays you rent, honey. Small at first. Then not small."),
(167.6, 'n16', 'nar', "Stop paying rent on money. Start collecting it."),
]
