# fin16 – "Renting vs Buying a House: Which Is Smarter?" (Finnomics, StickStory documentary format, ~16 min, EASY explanations, no captions, NO thumbnails – owner)
# Fictional characters only. All example numbers are labelled examples.
# SOURCES (research 2026-12-02)
# NAR Oct 2026: Pending Home Sales Index 63.0 = record low since 2001 (−4.7% m/m, −16.7% y/y); existing-home sales pace 3.75M (−5.5%); median existing-home price $416,700 (+0.4% y/y).
# NAR 2026 Profile: first-time buyers 22% of buyers, median age 40 (record), record 10% paid all cash, median first-time down payment 9%.
# Freddie Mac PMMS: 30-yr fixed 7.28% (Nov 19 2026); 6.26% a year earlier. Redfin: sellers outnumbered buyers by ≈ 51% (July 2026); record gap ≈ 630,000 (Feb 2026); lock-in effect easing.
# Insurance ≈ $2,400–2,500/yr (Bankrate $2,424; NerdWallet $2,490). ATTOM avg single-family property-tax bill 2025 $4,427. Upkeep rule of thumb ≈ 1% of home value/yr.
# Apartment List national median rent $1,384 (Oct 2026). "5% rule" = popular rule of thumb (annual unrecoverable owner costs ≈ 5% of home value).
# EXAMPLE maths (python, see notes): $400,000 house, 20% down $80,000, closing ≈ 3% $12,000, loan $320,000 @ 7.2%/30y → P&I ≈ $2,172/mo;
#   + tax ≈ $333 + insurance ≈ $200 + upkeep ≈ $333 → ≈ $3,040/mo. Year-1 interest ≈ $22,900 vs principal ≈ $3,100. 30-yr total interest ≈ $462,000.
#   Same loan @ 3% ≈ $1,349/mo; @ 6.26% ≈ $1,972/mo. Example rent for a similar house $2,300 (+3%/yr).
#   10-yr race (home +3%/yr, sell cost 6%; renter invests down payment+closing+monthly difference at 7%/yr): buyer ≈ $229k, renter ≈ $283k.
#   Renter spends the difference: buyer ≈ $229k vs renter ≈ $0 extra. Homes +4%, investments 6%: 10 yr buyer ≈ $281k vs renter ≈ $266k; 20 yr ≈ $638k vs $510k.
#   Rent $2,800: 10 yr buyer ≈ $229k vs renter ≈ $185k. Sell after 2 yrs: buyer ≈ $85k vs renter ≈ $124k.
L = [
# ---- open
('f701','finn',"Tyler just walked into his first open house. Nice kitchen, little backyard, a tree. And then he saw the monthly payment."),
('t701','tyler',"Three thousand dollars a month?! Bro, that's more than my rent, my car and my snacks combined. And I have a lot of snacks."),
('f702','finn',"Right now in America, home sales are at their lowest level in decades. Lots of people are asking the same question as Tyler."),
('r701','ruth',"Should I rent, or should I buy? Sweetie, people have argued about that at my dinner table since nineteen seventy nine."),
('f703','finn',"Some people say renting is throwing money away. Others say buying is a money pit. Today we find out who's right, step by step, with real numbers. Easy mode."),
('h701','homer',"And I'm Homer, the house. Nobody ever asks the house. I have opinions. Mostly about gutters."),
# ---- intro
('f704','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. I rent my room from my parents. The price is doing dishes."),
('f705','finn',"Today: why nobody's buying right now, what a house really costs each month, where your payment actually goes, the myth that renting is throwing money away, a simple rule of thumb, a big ten year race between a renter and a buyer, and a checklist for your own decision."),
('f706','finn',"Grab a snack. This one's long, but I promise it's easy. Like a slow walk through a house tour."),
# ---- ch1: why nobody is buying
('f707','finn',"Chapter one: why is nobody buying houses right now? In October twenty twenty six, signed contracts to buy homes hit a record low. The lowest since records began in two thousand one."),
('f708','finn',"Compared to a year earlier, contract signings were down almost seventeen percent. Homes are selling at the slowest pace in about twenty five years."),
('t702','tyler',"So everybody's just standing outside the houses, looking at them through the window?"),
('f709','finn',"Kind of! Reason number one: mortgage rates. A mortgage is a loan you use to buy a house. In November, the average thirty year mortgage rate was about seven point three percent. A year earlier, it was about six point three."),
('f710','finn',"Reason number two: prices are still high. The typical home sold for about four hundred sixteen thousand dollars in October. Prices barely moved, even though fewer people are buying."),
('r702','ruth',"High prices and high interest. That's like a pizza that costs double, and then they charge you for the box."),
('f711','finn',"Put those together, and the monthly payment on a typical home is way more than it was just a few years ago. So many buyers are simply waiting."),
('h702','homer',"I've been on the market for ninety days. I've started doing yoga to cope."),
('f712','finn',"And here's a wild number. The typical first time home buyer is now forty years old. A record. In the nineteen eighties, it was people in their late twenties."),
('t703','tyler',"Forty?! So I have, like, fifteen more years of living above a laundromat?"),
# ---- ch2: lock-in effect
('f713','finn',"Chapter two: the golden handcuffs. There's another reason the market is frozen. Lots of people who already own homes don't want to move."),
('f714','finn',"A few years ago, many people locked in mortgages at around three percent. If they sell and buy another house today, their new loan might be over seven percent."),
('r703','ruth',"Same house, same size, but suddenly the monthly payment jumps by hundreds of dollars. Of course they stay put."),
('f715','finn',"Let's see it. On a three hundred twenty thousand dollar loan, three percent costs about one thousand three hundred fifty a month. At seven point two percent, it's about two thousand one hundred seventy. Over eight hundred dollars more, every month."),
('t704','tyler',"So people are basically trapped in their houses by their own good deal? That's the most rich people problem I've ever heard."),
('f716','finn',"Economists call it the lock-in effect. When fewer owners sell, fewer homes come up for sale, and the whole market slows down. Lately it's starting to ease, but slowly."),
('h703','homer',"My owner's mortgage is three percent. He says he'll leave me when they pry the keys from his cold, comfortable hands."),
# ---- ch3: the real monthly cost of buying
('f717','finn',"Chapter three: what buying REALLY costs every month. Let's use an example house. Four hundred thousand dollars. Close to the typical price right now."),
('f718','finn',"Say you put twenty percent down. That's eighty thousand dollars up front. You borrow the other three hundred twenty thousand, for thirty years, at about seven point two percent."),
('f719','finn',"Part one is the mortgage payment itself. That's about two thousand one hundred seventy dollars a month. That's the number most people look at. But it's not the whole story."),
('f720','finn',"Part two: property tax. You pay it to your town or county every year, for schools, roads and fire trucks. In our example, around four thousand dollars a year. About three hundred thirty a month."),
('t705','tyler',"Wait, you pay rent to the town? Even after you own the house?"),
('f721','finn',"Kind of, yes. Property tax never goes away, even when the mortgage is paid off. Part three: homeowners insurance. Around two thousand four hundred dollars a year in America right now. That's about two hundred a month."),
('f722','finn',"And part four, the one everybody forgets: repairs and upkeep. A common rule of thumb is about one percent of the home's value every year. Here, that's about four thousand a year, or three hundred thirty a month."),
('h704','homer',"Gutters, darling. Water heaters. Roofs. I'm beautiful, but I'm high maintenance."),
('f723','finn',"Add it all up. Mortgage, tax, insurance, repairs. That's about three thousand forty dollars a month for our example house."),
('r704','ruth',"And sometimes more. When my roof leaked in nineteen ninety four, the repair cost more than my car. I named the bucket under the leak Gerald."),
('f724','finn',"So when you compare renting and buying, never compare rent to just the mortgage payment. Compare rent to the whole thing."),
# ---- ch4: where your payment goes
('f725','finn',"Chapter four: where your mortgage payment actually goes. This part surprises almost everyone."),
('f726','finn',"Every mortgage payment is split into two pieces. Interest, which is what the bank charges you for the loan. And principal, which actually pays down what you owe."),
('f727','finn',"In the very first year of our example loan, you'd pay about twenty two thousand nine hundred dollars in interest. And only about three thousand one hundred dollars of principal."),
('t706','tyler',"Hold on. I pay twenty six thousand dollars, and only three thousand of it is actually mine?"),
('f728','finn',"In year one, yes. It slowly flips over time. In the later years, most of each payment goes to principal. But early on, the bank eats first."),
('s701','swipe',"Mister Swipe here! Interest is my love language! Thirty years of it? Be still, my beating chip!"),
('r705','ruth',"Mister Swipe, you would charge interest on a hug."),
('f729','finn',"Over the full thirty years, the total interest on this loan adds up to about four hundred sixty two thousand dollars. More than the price of the house itself."),
('h705','homer',"So technically, I cost eight hundred thousand dollars? I knew I was special."),
('f730','finn',"That doesn't automatically make buying bad. You'd probably refinance if rates fall, or pay extra. But it shows why the interest rate matters so much."),
# ---- ch5: upfront costs
('f731','finn',"Chapter five: the money you need before you even get the keys."),
('f732','finn',"First, the down payment. In our example, eighty thousand dollars. Many first time buyers put down less. The typical first time buyer put down about nine percent. But a smaller down payment usually means a bigger loan and often extra insurance for the lender."),
('f733','finn',"Second, closing costs. Fees for the loan, the lawyers, the paperwork and the inspection. Often around two to five percent of the price. In our example, let's say about twelve thousand dollars."),
('t707','tyler',"Twelve thousand dollars just for paperwork? What is the paper made of? Gold?"),
('f734','finn',"Third, an emergency fund. When you rent and the dishwasher breaks, you call the landlord. When you own, you are the landlord."),
('r706','ruth',"Rule in my house: never buy a home that empties your savings. The house will find a way to need money in the first month. Every single time."),
('h706','homer',"Can confirm. I like to welcome new owners with a surprise leak. It's a tradition."),
('f735','finn',"So in our example, a buyer needs roughly ninety two thousand dollars just to get started, plus a cushion for surprises."),
# ---- ch6: what renting really costs
('f736','finn',"Chapter six: what renting really costs. Rent is simpler, but it's not free."),
('f737','finn',"Let's say a similar house in the same neighborhood rents for two thousand three hundred dollars a month. That's our example renter, Tyler."),
('t708','tyler',"Two thousand three hundred. Plus renters insurance, which is cheap, like fifteen or twenty bucks a month. And the landlord fixes the roof. I like that part."),
('f738','finn',"The downside? Rent usually goes up over time. In our example, about three percent a year. And you don't own anything at the end. If the landlord sells, you might have to move."),
('r707','ruth',"And no painting your walls purple. Ask me how I know. I was nineteen. The landlord was not amused."),
('f739','finn',"But renting has big upsides too. You need much less money up front. Usually just a deposit and first month's rent. And you can move easily, for a new job, a new city, or a new adventure."),
('h707','homer',"Renters are like dating. Owners are like marriage. I'm not judging. I'm a house."),
# ---- ch7: the myth
('f740','finn',"Chapter seven: is renting really throwing money away? You've probably heard it. Why pay your landlord's mortgage when you could pay your own?"),
('f741','finn',"Here's the truth. Owners throw money away too. Just in different buckets."),
('f742','finn',"Mortgage interest? Gone. Property tax? Gone. Insurance? Gone. Repairs? Gone. Those are costs you never get back, just like rent."),
('t709','tyler',"Wait. So the homeowner is also throwing money away, they're just doing it with a nicer lawn?"),
('f743','finn',"Exactly. The only part of a mortgage payment that builds wealth is the principal. Plus any rise in the home's value. Everything else is the cost of living there."),
('r708','ruth',"Both renters and owners pay to have a roof over their heads. The real question is: whose roof costs less, and what do you do with the difference?"),
('f744','finn',"That's the whole key. Remember that sentence. What do you do with the difference?"),
# ---- ch8: the 5% rule
('f745','finn',"Chapter eight: a simple rule of thumb. It's called the five percent rule. Lots of money experts use it as a quick first check."),
('f746','finn',"Take the price of the home. Multiply by five percent. That's a rough estimate of the yearly costs an owner never gets back. Interest, taxes, upkeep, and the cost of tying up money in the house."),
('f747','finn',"For our four hundred thousand dollar house, five percent is twenty thousand dollars a year. Divide by twelve. About one thousand six hundred sixty seven dollars a month."),
('f748','finn',"If you can rent a similar home for less than that, renting might be the cheaper choice. If rent is a lot higher, buying starts to look better."),
('t710','tyler',"My rent is two thousand three hundred, which is more than one thousand six hundred sixty seven. So buying wins? Let's go!"),
('f749','finn',"Not so fast. With mortgage rates over seven percent, the real yearly cost of owning right now is higher than five percent. So this rule is just a starting point, not the final answer."),
('r709','ruth',"A rule of thumb is like a thumb, sweetie. Useful. But you wouldn't use it to measure a whole house."),
# ---- ch9: the big race
('f750','finn',"Chapter nine: the big race. Two people. Ten years. Same kind of house. Let's see who ends up with more money."),
('f751','finn',"In the left lane: Homer's new owner. She buys our four hundred thousand dollar house, with eighty thousand down and twelve thousand in closing costs."),
('f752','finn',"In the right lane: Tyler, the renter. Instead of buying, he invests the ninety two thousand dollars. And every month, he also invests the difference between owning and renting."),
('t711','tyler',"Because owning costs about three thousand forty, and my rent is two thousand three hundred. So I invest the extra seven hundred and forty. I'm a racer now."),
('f753','finn',"For our example, we'll say the house grows in value about three percent a year. Tyler's investments grow about seven percent a year. Rent goes up three percent a year. And when the owner sells, it costs about six percent in fees."),
('f754','finn',"Remember, these are just example numbers. Real life can be better or worse. Ready? Ten years. Go!"),
('h708','homer',"I'm in this race too, technically. I'll just be sitting here. Growing slowly. Like a tree. With plumbing."),
('f755','finn',"After ten years, the owner sells the house, pays the fees and the rest of the loan, and walks away with about two hundred twenty nine thousand dollars."),
('f756','finn',"And Tyler? His investment account is worth about two hundred eighty three thousand dollars."),
('t712','tyler',"I won?! The renter won?! Somebody get me a trophy. A rented trophy."),
('f757','finn',"In this example, yes. Because rent was cheaper than owning, and Tyler actually invested the difference, every single month."),
('r710','ruth',"And that last part is the whole secret. Did he actually invest it? Or did he buy nine streaming services and a hot tub?"),
# ---- ch10: the twist
('f758','finn',"Chapter ten: the twist. Change just a few things, and the winner changes too."),
('f759','finn',"Twist one: what if Tyler doesn't invest the difference? If he just spends it, the owner wins by a mile. After ten years, the owner has about two hundred twenty nine thousand. Tyler has whatever's left in his snack drawer."),
('t713','tyler',"Okay, in my defense, the snack drawer is very well organized."),
('f760','finn',"This is why some people say a house is a forced savings account. You have to pay the mortgage. Nobody forces you to invest."),
('f761','finn',"Twist two: what if rent is higher? If the same house rents for two thousand eight hundred instead, the owner wins after ten years. About two hundred twenty nine thousand, versus about one hundred eighty five thousand for the renter."),
('f762','finn',"Twist three: what if home prices grow faster, say four percent a year, and investments grow slower, say six percent? Then the owner wins after ten years, and wins even bigger after twenty."),
('h709','homer',"See? I can win races. I just need the right weather. And a good roof."),
('f763','finn',"So the honest answer is: it depends. On rent versus price, on how long you stay, on interest rates, and on whether you really invest what you save."),
('r711','ruth',"Anybody who tells you there's one right answer for everybody is selling something. Usually a house. Or a course."),
# ---- ch11: the time rule
('f764','finn',"Chapter eleven: the time rule. How long you stay matters a lot."),
('f765','finn',"Buying and selling a house costs a lot. Closing costs when you buy. Agent fees and other costs when you sell. Together, often around eight to ten percent of the price."),
('f766','finn',"If you buy and then sell after just two years, those costs eat you alive. In our example, after two years the owner would walk away with about eighty five thousand dollars, while Tyler's investments would be worth about one hundred twenty four thousand."),
('t714','tyler',"So buying a house and moving two years later is like buying a car and then immediately driving it into a lake?"),
('f767','finn',"Less dramatic, but kind of. Many experts suggest that if you don't plan to stay at least five years, renting is usually the safer choice."),
('r712','ruth',"I stayed in my house forty seven years. The house didn't make me rich. Staying put did."),
('h710','homer',"Long relationships are my favorite. Ruth even knows which floorboard squeaks. It's the third one. It's my way of saying hello."),
# ---- ch12: feelings
('f768','finn',"Chapter twelve: it's not just about money. Some of the biggest reasons to rent or buy are about life."),
('f769','finn',"Buying gives you stability. No landlord can make you move. You can paint the walls, build a treehouse, or get a dog the size of a sofa."),
('f770','finn',"Renting gives you freedom. You can move for a better job. You don't deal with the broken water heater at midnight. And you don't need a giant pile of cash up front."),
('t715','tyler',"I want a dog the size of a sofa. But I also don't want to fix a water heater. This is so hard, bro."),
('r713','ruth',"Then you're not ready, sweetie. That's okay. A house isn't a finish line. It's a tool. Use it when it fits your life."),
('s702','swipe',"Or! Buy the house AND the sofa dog AND a boat, all on credit! Live now, pay forever!"),
('r714','ruth',"Mister Swipe, the only thing you've ever helped anyone own is a payment plan."),
# ---- ch13: your checklist
('f771','finn',"Chapter thirteen: your rent or buy checklist. Six easy questions."),
('f772','finn',"Question one: will I stay at least five years? If not, renting usually wins."),
('f773','finn',"Question two: can I afford the whole monthly cost, not just the mortgage? Mortgage, tax, insurance and repairs, all together."),
('r715','ruth',"Question three: do I have money for the down payment, the closing costs, and an emergency fund, without emptying my savings?"),
('f774','finn',"Question four: how does rent compare to the cost of owning? Try the five percent rule as a quick check. Then do the real math."),
('t716','tyler',"Question five: if I rent, will I actually invest the difference? Be honest. Look at your snack drawer."),
('f775','finn',"Question six: what do I want my life to look like? Freedom to move, or a place to put down roots?"),
('f776','finn',"If most of your answers point to buying, great. If they point to renting, that's not failing. That's being smart."),
('h711','homer',"And if you do buy, please clean the gutters. I'm begging you."),
# ---- ending
('t717','tyler',"Okay. Final answer. I'm renting for now, I'm investing seven hundred dollars a month, and I'm saving for a down payment. Future house, I'm coming for you. Slowly."),
('r716','ruth',"And I'm staying right here. Paid off house, squeaky floorboard and all. That's my answer, and it was right for me."),
('f777','finn',"So, renting versus buying. Which is smarter? The one that fits your numbers, your timeline, and your life. And whatever you choose, make the difference work for you."),
('f778','finn',"And my moth? He rents a corner of my piggy bank. Zero dollars a month. He pays in vibes. Honestly, the best deal in this whole video."),
('h712','homer',"Rent free? In this economy? Legend."),
('f779','finn',"If this helped you understand renting and buying, hit like and subscribe to Finnomics. See you in the next one."),
]
S1 = [ # Short 1 – the real monthly cost of a house
('h7a0','finn',"Stop! Before you buy a house, look at this one number. It's way bigger than you think."),
('f7a1','finn',"You found a four hundred thousand dollar house. The mortgage payment is about two thousand one hundred seventy a month. Easy, right?"),
('t7a1','tyler',"Easy! I can totally afford two thousand one hundred seventy."),
('f7a2','finn',"Wait. Add property tax, about three hundred thirty. Insurance, about two hundred. Repairs, about three hundred thirty."),
('t7a2','tyler',"So it's actually over three thousand dollars a month?!"),
('f7a3','finn',"About three thousand forty. Plus around ninety two thousand up front for the down payment and closing costs."),
('r7a1','ruth',"Always compare rent to the whole cost of owning, sweetie. Not just the mortgage."),
('t7a3','tyler',"So the price tag is just the trailer. The monthly cost is the whole movie."),
('r7a2','ruth',"And keep an emergency fund, sweetie. Houses love surprise bills."),
('f7a4','finn',"That's an example at today's rates. Your numbers will be different. So always do the full math first."),
('ctx16','finn',"Tap the video link just below our video title on your screen to watch the full breakdown, or check our Instagram bio!"),
]
S2 = [ # Short 2 – is renting throwing money away?
('h7b0','finn',"Everyone says renting is throwing money away. Here's what nobody tells you."),
('f7b1','finn',"You've heard it a million times. But is it actually true?"),
('f7b2','finn',"Homeowners throw money away too. Mortgage interest, property tax, insurance, repairs. You never get those back either."),
('t7b1','tyler',"So owners are also throwing money away, just with a nicer lawn?"),
('f7b3','finn',"Pretty much. In year one of a typical loan at today's rates, most of the payment is interest, not ownership."),
('t7b3','tyler',"Wait, so in year one I'm kind of renting the house from the bank?"),
('f7b5','finn',"Kind of! Early on, most of each payment is the bank's charge for the loan."),
('r7b1','ruth',"The real question is: whose roof costs less, and what do you do with the difference?"),
('f7b4','finn',"If renting is cheaper and you invest the difference, renting can win. If you spend it, buying usually wins."),
('t7b2','tyler',"So the secret isn't renting or buying. It's my snack drawer."),
('r7b2','ruth',"And your snack drawer is not an investment account, Tyler. I checked."),
('ctx16','finn',"Tap the video link just below our video title on your screen to watch the full breakdown, or check our Instagram bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 17.0 + len(L) * 0.25), 's est', round((c / 17.0 + len(L) * 0.25)*0.93/60,1),'min real?')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3.5), 's est')
