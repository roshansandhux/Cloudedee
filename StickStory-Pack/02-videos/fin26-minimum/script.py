# fin26 "MINIMUM." – version B (~10 min). Finnomics animated short film, narrated by Finn (boy voice). Speakers: finn, min (MIN DUE button villain), you (hero), dot (retired bank teller).
# FACTS:
#   NY Fed Household Debt & Credit Report Q3 2026 (Nov 10 2026): credit card balances ~$1.29 trillion (record), +$22B in the quarter.
#   Fed G.19 (Q3 2026): average rate on card accounts assessed interest ~22.4%.
#   CARD Act (2009) / CFPB: statements must show a Minimum Payment Warning (time + total cost paying only the minimum) and the
#     monthly payment that pays the balance off in 3 years (36 months) with its total cost.
#   Boston College study (2014) / NBER: the 3-year payment number nudges some people to pay that amount.
#   Balance transfers: intro 0% periods often 12–21 months; transfer fee usually 3–5%; regular rate applies after the intro period.
# MATHS (python, examples only, minimum = 1% of balance + interest, at least $25):
#   $5,000 @ 22.4%: month-1 interest $93.33, so of the $143.33 minimum only $50 pays the debt.
#   Minimum after 1 yr $128.33, 5 yrs $79.22, 10 yrs $43.34 (balance still ~$1,497); minimum only: 231 months (~19 yrs), ~$13,257 paid (~$8,257 interest).
#   Fixed $143.33: 57 months, ~$8,162. Fixed $192 (36-month box): 36 months, ~$6,912. $250: 26 months, ~$6,318. $300: 21 months, ~$6,046.
#   3 cards $8,000 (STORE $900 @18%, BLUE $2,600 @22%, GOLD $4,500 @29%), $450/month total:
#     avalanche (highest rate first) 23 months, ~$2,008 interest; snowball (smallest first) 23 months, ~$2,334 interest, first card gone in month 5.
#     minimums only: GOLD alone ~233 months, ~$14,161 paid.
#   Balance transfer: $5,000 + 3% fee = $5,150; 0% for 18 months -> ~$286/month to clear it in time.
L = [
# COLD OPEN
('f01', 'finn', "One point two nine trillion dollars. That's how much Americans owe on their credit cards right now. A new record."),
('f02', 'finn', "And the easiest way to keep owing it? Isn't a scary bank. It's a tiny, friendly button. It says: minimum."),
('f03', 'finn', "This is him. He owes five thousand dollars on one card. And every month, a cute little button tells him he's doing great."),
('m01', 'min', "Hi! I'm Min. Just pay me. Only me."),
('f04', 'finn', "Sounds harmless, right? Paying the minimum on time. That's responsible. That's what grown-ups do."),
('f05', 'finn', "So why would paying it every single month keep him in debt for almost twenty years? Let's find out."),
# INTRO
('f06', 'finn', "Hi, I'm Finn. I'm fourteen, I make videos about money, and this is not financial advice. It's a story about a very nice button."),
('f07', 'finn', "Meet Min. Min lives on every credit card statement. Min is polite. Min is small. And Min is the most expensive thing on the page."),
# THE CARD
('f08', 'finn', "Let's rewind. How do you end up with five thousand dollars on a card? Usually, not with one big crazy purchase."),
('f09', 'finn', "A new apartment needs a couch. The laptop dies. A friend's wedding needs a flight. Then a dentist, then a few takeout nights."),
('y01', 'you', "It's fine. It's all stuff I needed. Mostly."),
('f10', 'finn', "And one day the statement says: balance, five thousand dollars. Interest rate, about twenty-two percent. That's normal for cards right now."),
('m02', 'min', "Don't look at that big scary number. Look at me. I'm tiny!"),
# MIN
('f11', 'finn', "Here's Min's offer. The minimum payment this month: one hundred and forty-three dollars and thirty-three cents."),
('y02', 'you', "That's it? I can do that. Easy."),
('f12', 'finn', "Easy. And he pays it on time. Gold star. But let's open the payment up and see where his money actually goes."),
('f13', 'finn', "Ninety-three dollars goes to interest. That's just the bank's fee for the month. Only fifty dollars actually pays down the debt."),
('m03', 'min', "Fifty is still a number! Numbers are great!"),
('f14', 'finn', "So after a whole month, and a hundred and forty-three dollars, he owes four thousand nine hundred and fifty. Hm."),
# SHRINKING
('f15', 'finn', "And then something that feels amazing happens. Next month, Min gets smaller. And the month after, smaller again."),
('y03', 'you', "It's going down. The payment is going down! I'm winning!"),
('f16', 'finn', "Here's why it shrinks. Min is built from the interest plus about one percent of what you owe. Owe a bit less, Min gets a bit smaller."),
('f17', 'finn', "Which sounds great. Except, a smaller payment means less money hitting the debt. So the debt slows down, too."),
('m04', 'min', "Don't think about it. Just enjoy how tiny I am."),
('f18', 'finn', "It's like running on a treadmill that gets slower every time you speed up. You're moving. You're sweating. You're going nowhere."),
# THE WARNING
('f19', 'finn', "Then one night, he actually reads his statement. Not the big number. The small box nobody reads."),
('f20', 'finn', "Since a law in two thousand nine, card statements have to show it. It's called the minimum payment warning."),
('f21', 'finn', "It says: if you only pay the minimum, here's how long it takes, and here's how much you'll pay in total."),
('y04', 'you', "Okay. How bad can it be? Like, two years?"),
('m05', 'min', "Don't read that part. It's boring. Look, a cat video!"),
# TIME MACHINE
('f22', 'finn', "Let's take a little trip into his future. He's twenty-four. He keeps paying exactly what Min asks. Nothing more."),
('f23', 'finn', "One year later, Min is a hundred and twenty-eight. Five years later, seventy-nine. Ten years later, forty-three dollars."),
('y05', 'you', "Forty-three! Basically done, right?"),
('f24', 'finn', "Ten years in, he still owes almost fifteen hundred dollars. On the couch. That he doesn't even have anymore."),
('m06', 'min', "You're my favorite customer. Ten years! We should get matching sweaters."),
('f25', 'finn', "The final answer from the box: about nineteen years. He'll be forty-three when he makes the last payment."),
('f25b', 'finn', "And the total? About thirteen thousand two hundred dollars. For five thousand dollars of stuff. More than eight thousand of that is pure interest."),
('y06', 'you', "Nineteen... years? I'll have grey hair before I own my couch."),
# WHY
('f26', 'finn', "So why does the bank make the minimum so small? Because a small minimum is the friendliest way to keep you paying interest."),
('f27', 'finn', "Every month you carry a balance is a month the bank earns. A tiny payment isn't a favor. It's a business plan."),
('m07', 'min', "I prefer the word relationship. A long, long relationship."),
('f28', 'finn', "And here's the sneaky part. Paying the minimum on time doesn't feel like a problem. No late fees. No angry calls. Just a quiet nineteen years."),
# DOT
('f29', 'finn', "This is Dot. Dot was a bank teller for forty-one years. She has seen every kind of debt that exists. Twice."),
('d01', 'dot', "Forty-one years behind that counter, honey. People paid the minimum like it was rent. Some of them paid it longer than they paid their actual rent."),
('y07', 'you', "So what do I do? Pay it all off tomorrow? I don't have five thousand dollars."),
('d02', 'dot', "Nobody's asking you to. Here's the trick the bank won't put in big letters. Pick a payment. And never let it shrink."),
('f30', 'finn', "That's it. That's the whole trick. Min shrinks every month. You don't follow Min down. You keep paying the same number."),
('d03', 'dot', "When the minimum goes down, your extra goes up. Every dollar of that extra hits the debt itself."),
# FIXED
('f31', 'finn', "Let's run it. Same card, same five thousand dollars, same rate. But he pays one hundred forty-three dollars and thirty-three cents every month. Forever."),
('f32', 'finn', "Paid off in fifty-seven months. Four years and nine months, instead of nineteen years. And about eight thousand one hundred and sixty dollars total."),
('y08', 'you', "Wait. Same first payment. And I save five thousand dollars?"),
('f33', 'finn', "About five thousand ninety-five dollars. Just by refusing to follow the button down."),
('f34', 'finn', "And remember that box on the statement? It also shows the three-year number. For him, it's about a hundred and ninety-two dollars a month."),
('f35', 'finn', "Pay that, and he's done in exactly three years, for about six thousand nine hundred. Two hundred fifty a month? Twenty-six months."),
('f35b', 'finn', "Researchers have found that when people see that three-year number, some of them start paying it. Turns out a better number on the page actually helps."),
('m08', 'min', "Who told him about the box? Was it the old lady? It was the old lady."),
# MORE CARDS
('f36', 'finn', "But wait. Plot twist. When he finally opens all his mail, it isn't one card. It's three."),
('f37', 'finn', "A store card with nine hundred dollars. A blue card with twenty-six hundred. And a gold card with forty-five hundred, at twenty-nine percent."),
('y09', 'you', "I forgot about the store card. I got it for a ten percent discount on a lamp."),
('f38', 'finn', "Eight thousand dollars in total. And three little Mins. On minimums only, the gold card alone would take him around nineteen years. Again."),
('m09', 'min', "We're a family now. Say hi, cousins!"),
('f39', 'finn', "Okay. He can put four hundred fifty dollars a month toward all three. So which card gets the extra money first?"),
# SNOWBALL VS AVALANCHE
('f40', 'finn', "There are two famous ways to do this. Both start the same. Pay every minimum on time, every month. Then all the extra goes to one card."),
('f41', 'finn', "Method one: the avalanche. Extra money goes to the card with the highest interest rate first. That's the gold card. It's the most expensive, so you kill it first."),
('f42', 'finn', "Method two: the snowball. Extra money goes to the smallest balance first. That's the store card. It's gone in five months, and you get a little win."),
('d04', 'dot', "Then you roll that payment into the next card. It gets bigger, like a snowball rolling downhill. Very satisfying. I used to cheer at the counter."),
('f43', 'finn', "So who wins? On our example, both finish in about twenty-three months. The avalanche pays about two thousand in interest. The snowball, about twenty-three hundred."),
('y10', 'you', "So the avalanche is better. Done. Easy."),
('d05', 'dot', "On paper, yes. But the best plan is the one you actually stick with. Some people need to see a card die early. That's okay."),
('f44', 'finn', "Studies on debt payoff have found that wins like closing a card can help people keep going. So pick the one that fits your brain. Either one beats Min."),
('m10', 'min', "Both of these are terrible for me. I'd like to speak to a manager."),
# TRANSFER
('f45', 'finn', "Now, one more tool. And Min's favorite disguise. The balance transfer."),
('f46', 'finn', "Some cards offer zero percent interest for a while, often twelve to twenty-one months, if you move your old balance onto them."),
('f47', 'finn', "There's usually a fee, around three to five percent. On five thousand dollars at three percent, that's a hundred and fifty dollars."),
('y11', 'you', "Zero percent? That's free money. Sign me up for six of them."),
('f48', 'finn', "Careful. It only works if you pay it off before the deal ends. Five thousand one hundred fifty, over eighteen months, is about two hundred eighty-six a month."),
('f49', 'finn', "If he only pays the minimum, the clock runs out, the regular rate comes back, and Min is waiting at the door in sunglasses."),
('m11', 'min', "Surprise! Zero percent was just my vacation. I'm back."),
('d06', 'dot', "And the big mistake: moving the debt, then filling the old card right back up. Now you have two problems and one fancy name for it."),
# FIVE MOVES
('f50', 'finn', "Okay. Here's what to actually do. Five moves."),
('f51', 'finn', "Move one: pick a fixed payment. Look at the three-year number on your statement, or the first minimum. Pay that every month, even when Min shrinks."),
('f52', 'finn', "Move two: set autopay for at least the minimum, so you never miss one. Then add your extra on top. A late payment can cost a fee, and hurt your credit score."),
('f53', 'finn', "Move three: if you have more than one card, choose. Avalanche to save the most. Snowball to win early. Write the order down."),
('f54', 'finn', "Move four: stop the leak. Take the card out of your phone, out of your wallet, maybe out of your house. You can't bail out a boat that's still filling."),
('f55', 'finn', "Move five: call and ask for a lower rate. It's one phone call. The worst they can say is no. And Min hates phone calls."),
('m12', 'min', "Please don't call. I get nervous. I'm a button."),
# PAID
('f56', 'finn', "Back to our guy. He picks avalanche. Gold card first. Four hundred fifty a month, every month, on autopay. Card in a drawer."),
('f57', 'finn', "Month five, nothing exciting. Month twelve, the gold card is getting thin. Month sixteen... it's gone."),
('y12', 'you', "One down. Two to go. I'm actually doing this."),
('f58', 'finn', "Then the blue card. Then, finally, the store card with the lamp. Twenty-three months. Paid off. Instead of nineteen years."),
('m13', 'min', "But... I was so nice to you. I was so small."),
('y13', 'you', "That's exactly the problem, Min."),
('d07', 'dot', "Now keep paying that four hundred fifty. Just pay it to yourself. Into savings. Same habit, better owner."),
# THE BANK'S PLAN
('f59', 'finn', "So here's the thing about the minimum. It isn't a plan. It's the bank's plan. And it was designed to feel nice."),
('f60', 'finn', "Your plan is simple. Pick a number. Keep it. Don't follow the button down. And watch the years fall off."),
('f61', 'finn', "If you have a card right now, go look for that little box on your statement tonight. It might be the most important thing you read all year."),
('f62', 'finn', "Thanks for watching. If this helped, subscribe. And next time a tiny button tells you you're doing amazing, ask it: for how many years?"),
]
