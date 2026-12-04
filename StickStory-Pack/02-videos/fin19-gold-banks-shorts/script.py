# fin19 – 2 Shorts (9:16): gold crash + central banks buying/selling, told as "one chicken" style parables. Finn host (boy voice).
# SOURCES (checked 2026-12-04) – see shorts-scripts.md for links:
# WGC/Kitco: Oct 2026 central banks net +40 t (Sep 61 t), led by China + Poland; Russia, Kazakhstan top sellers.
# Visual Capitalist / WGC: Q3 2026 321.2 t (vs 226.3 t), 675 t in first 9 months (+6% y/y); Turkey −2 t Oct, −83 t YTD.
# Price: record ≈ $5,590–5,600 (Jan 2026); Dec 4 2026 −2.23% to ≈ $3,645.66 (others ≈ $3,670). Dollar near 20-month high, yields,
#   tech selloff, profit-taking; markets ≈ 91% odds of a Fed hike on Dec 9.
# MATHS (python): 5,600 → 3,650 = −34.8% ("about a third"); 1 t ≈ 32,150.7 oz ≈ $117M at $3,650; 675 t ≈ $79B at today's price.
CTA = "Tap the video link just below our video title on your screen to watch the full breakdown, or check our Instagram bio!"
S1 = [ # Short 1 – one gold bar
('h9a0','finn',"Why do central banks keep buying gold while it crashes? One gold bar explains it."),
('f9a1','finn',"Imagine everyone gets one gold bar. Same bar. Same day. The very top: about fifty six hundred dollars an ounce."),
('f9a2','finn',"Then gold drops. About a third. Down to around thirty six fifty. Group one panics."),
('t9a1','tyler',"Sell! Sell! Sell! Is it too late to buy tacos with this?"),
('f9a3','finn',"Group two does nothing."),
('r9a1','ruth',"Gold goes up, gold goes down. My sock drawer doesn't watch the news."),
('f9a4','finn',"And group three? They quietly buy the bars group one is selling. Cheaper. That's central banks."),
('f9a5','finn',"Three weeks later, group one has a taco wrapper. Months later, group three has a mountain of gold."),
('f9a6','finn',"And that part is real. In just nine months of twenty twenty six, central banks bought about six hundred seventy five tonnes."),
('f9a7','finn',"They're not trying to get rich by Friday. They just don't want all their savings in one kind of money."),
('f9a8','finn',"Will gold go back up? Nobody knows. But that's how the world splits in three. The panic sellers, the holders, and the buyers."),
('ctx19','finn',CTA),
]
S2 = [ # Short 2 – three vaults
('h9b0','finn',"Gold just crashed. So why are some countries buying it, and others dumping it? Three vaults explain it."),
('f9b1','finn',"Imagine three countries. Each one has a vault full of dollars."),
('f9b2','finn',"Country one keeps only dollars. Simple. But all its eggs are in one basket."),
('f9b3','finn',"Country two swaps a few dollars for gold, every single month. In October, China and Poland led the buying."),
('f9b4','finn',"Country three needs cash, fast. So it opens the vault and sells. Reports name Russia, Kazakhstan and Turkey as top sellers. Turkey alone, about eighty three tonnes this year."),
('f9b5','finn',"Then gold drops. Why? The dollar is near a twenty month high, interest rates might go up again on December ninth, and traders grabbed their profits."),
('s9b1','swipe',"Psst. Buy the dip on my card! Zero percent. For about a minute."),
('r9b1','ruth',"Absolutely not. Gold on credit is a pie made of debt."),
('f9b6','finn',"So who's winning? Here's the twist. Buyers still beat sellers. Even in October, central banks added forty tonnes overall."),
('f9b7','finn',"One basket. A panic basket. Or lots of baskets. Not financial advice. I'm fourteen."),
('ctx19','finn',CTA),
]
if __name__ == '__main__':
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3.5), 's est')
