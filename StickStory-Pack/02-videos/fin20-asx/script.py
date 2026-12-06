# fin20 – ASX stocks (Finnomics, StickStory documentary format, ~11 min, no captions). Opens straight on the hook (owner rule 2026-12-05).
# Fictional characters only (Tyler, Ruth, Swipe, Rocky the iron ore). Real companies named only as facts (CBA, BHP). Numbers say "about" where sources differ.
# SOURCES (research 2026-12-06)
# Bloomberg 2026-11-20 "Australian Stocks Post Worst Week Since 2022 as Miners Tumble": ASX 200 −5%+ in the week, mining gauge −12%+ (most since 2020),
#   tied to a global sell-off from strains in the AI trade. https://www.bloomberg.com/news/articles/2026-11-20/australian-stocks-asx200-worst-week-since-2022-as-miners-tumble
# Discovery Alert / Motley Fool AU (week 47 2026): BHP −12.67% to $51.40 (7-month low); CBA $287.2B overtook BHP $266.1B as biggest ASX company;
#   copper ≈ −10% to a 7-month low, treated as an AI-infrastructure proxy (one analysis). Wisevoter 2026-11-26: BHP back to $53.99 (≈ +5%).
# Investing.com / Trading Economics: ASX 200 closed 9,161.9 on Fri Dec 4 2026, 7-session winning streak, ≈ 1.45% below 52-week high 9,296.7.
# SSGA / State Street STW factsheet / Admiral Markets 2026: Financials ≈ 32–34%, Materials ≈ 24–28% of the ASX 200 (together ≈ 58–60%); CBA ≈ 10% weight.
# ABC 2019-07-29 + ABS: ASX 200 peaked Nov 2007 (≈ 6,850), fell ≈ 54% to Feb 2009, price index regained the record only in July 2019 (≈ 11.7 years);
#   accumulation (total return, dividends reinvested) index regained it ≈ Sept–Oct 2013. ASX 200 dividend yield ≈ 4%+ (≈ 4.4% cited).
# Franking credits: company tax rate 30%; fully franked $70 dividend carries a $30 credit (= $100 pre-tax profit). Morningstar AU: franking adds ≈ 2%/yr (estimate).
# APRA: total super assets ≈ $4.7 trillion (Sept 2026; $4.77T June 2026). Super Guarantee = 12% of wages since 1 July 2025.
# Betashares (MSCI, June 2026): Australia ≈ 1.4% of global share market (≈ 2% other sources). BlackRock/ASX 2023 study: 58% of Aussie investors own
#   local shares directly vs 16% international.
# MATHS (python): $70 + $30 = $100; 12% × $70,000 = $8,400/yr; 6,850 × 0.46 ≈ 3,150; Nov 2007 → Jul 2019 ≈ 11.7 yrs; CBA − BHP ≈ $21B;
#   BHP 51.40 → 53.99 = +5.0%; 33 + 25 ≈ 58%; $4.7T / 27.6M people ≈ $170k each.
L = [
# ---- OPEN (straight on the hook – no logo, no intro)
('f201','finn',"In one week in November, Australia's biggest miners lost more than twelve percent. The most valuable company in the country lost its crown."),
('f202','finn',"Not in a year. Not in a month. In five trading days. The whole market had its worst week since twenty twenty two."),
('f203','finn',"And here's the strangest part. Nothing collapsed in Australia. No mine caved in. The trigger was investors in America getting nervous about artificial intelligence."),
('t201','tyler',"Wait. Robots in California made Australian rocks cheaper?"),
('f204','finn',"Kind of! And that one weird chain tells you everything about the A S X. Let me show you how it really works."),
# ---- INTRO (after the hook)
('f205','finn',"I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, by the way. My piggy bank is currently a moth hotel."),
('f206','finn',"Today: what the A S X actually is, why it's mostly banks and rocks, the twelve year wait, a tax trick almost nobody outside Australia knows, and what it all means for your money."),
# ---- CH1 what is the ASX
('f207','finn',"First, the basics. The A S X is the Australian Securities Exchange, in Sydney. It's a giant marketplace where people buy and sell tiny pieces of companies, called shares."),
('t202','tyler',"So it's like a farmers market. But for companies."),
('f208','finn',"Exactly. And when people say the market went up, they usually mean the A S X two hundred. That's a scoreboard of the two hundred biggest companies listed there."),
('f209','finn',"On Friday, December fourth, it closed at about nine thousand, one hundred sixty two points. That's only about one and a half percent below its high of the last year."),
('r201','ruth',"In my day the scoreboard was a man with chalk, sweetie. He had excellent handwriting."),
('f210','finn',"Wait, but the scary week? It didn't stay scary. Seven winning days in a row. Markets panic fast, and calm down quietly."),
('t203','tyler',"So if I'd panicked and sold, I would have sold right at the bottom?"),
('f211','finn',"That's how most people lose money in the stock market. Not by picking bad companies. By running out the door at the wrong time."),
# ---- CH2 banks and rocks
('f212','finn',"Now let's open the A S X up and look inside. Imagine the whole market is one big pizza."),
('f213','finn',"About one third of the pizza is financials. Banks, insurers, money businesses. Another quarter is materials. Mostly mining companies digging stuff out of the ground."),
('t204','tyler',"So almost sixty percent of the pizza is banks and rocks?"),
('f214','finn',"Pretty much! And one single bank, Commonwealth Bank, is about ten percent of the whole index by itself. One slice. Ten percent."),
('r202','ruth',"That's not a pizza, darling. That's a cheese plate with a hard hat."),
('f215','finn',"Compare that to America, where the biggest slices are tech companies. Phones, chips, software. Australia's market is old school: lending money and digging holes."),
('f216','finn',"That's not good or bad. It just means the A S X moves when two things move. Interest rates, which drive the banks. And China, which drives the miners."),
# ---- CH3 Rocky & the chain
('f217','finn',"To understand the miners, meet a friend of mine."),
('k201','rocky',"G'day! I'm Rocky. Iron ore. Dug up in Western Australia, shipped across the ocean, melted into steel. I'm basically a skyscraper waiting to happen."),
('f218','finn',"Most of Rocky's family gets shipped to China, which makes more steel than anyone. So when China builds a lot, miners like B H P make a lot."),
('k202','rocky',"And when China stops building, I just sit on a boat. Thinking about my life choices."),
('f219','finn',"But November was different. The sell-off started with fears about the A I trade in America. And one metal got dragged in: copper."),
('f220','finn',"Copper goes into data centers, power lines, all the wiring that A I needs. So some traders treat copper like an A I bet. When A I stocks wobbled, copper fell about ten percent, to a seven month low."),
('k203','rocky',"Copper's my cousin. Very dramatic. Cries when the internet gets slow."),
('f221','finn',"So here's the chain. Nervous A I investors in America. Copper drops. Mining stocks drop. And Australia's market has its worst week in years."),
('t205','tyler',"That's like my phone dying because my neighbor's cat sneezed."),
('f222','finn',"That's actually a great way to put it. When your market is a quarter mining, you're connected to the whole planet, whether you like it or not."),
# ---- CH4 the crown swap
('f223','finn',"Now the crown. Before that week, the most valuable company on the A S X was B H P, the giant mining company."),
('f224','finn',"Then B H P fell about twelve point seven percent in one week, to fifty one dollars forty. A seven month low."),
('f225','finn',"And Commonwealth Bank walked right past it. About two hundred eighty seven billion dollars, versus about two hundred sixty six billion for B H P."),
('r203','ruth',"A bank beating a mine. The bank didn't even have to dig, sweetie. It just sat there and charged interest."),
('t206','tyler',"So B H P is finished?"),
('f226','finn',"Nope! Just a few days later it was back near fifty four dollars. Up about five percent from the bottom. The crown is a hat. Hats move around."),
('f227','finn',"The lesson: the biggest company today isn't always the biggest company next week. Rankings are a snapshot, not a promise."),
# ---- CH5 the 12-year wait
('f228','finn',"Okay. Now the part most people don't know. Get comfortable."),
('f229','finn',"In November two thousand seven, the A S X two hundred hit a record, around six thousand eight hundred fifty points. Life was good."),
('f230','finn',"Then the global financial crisis hit. By February two thousand nine, the index had fallen about fifty four percent. More than half. Gone."),
('t207','tyler',"Okay but it bounced back fast, right? Like B H P?"),
('f231','finn',"The price index didn't get back to that record until July twenty nineteen. Almost twelve years later."),
('t208','tyler',"Twelve years?! I'd be twenty six! I'd have a mortgage! And a back problem!"),
('k204','rocky',"I was in a boat for most of it. Very long trip."),
('f232','finn',"So if you only look at the price, the A S X looked like a terrible investment for over a decade. But that's not the whole story."),
('r204','ruth',"It never is, sweetie. The price is the cover. The good part is inside the book."),
# ---- CH6 dividends
('f233','finn',"Australian companies love paying dividends. That's a slice of the profit sent straight to the people who own the shares. Usually twice a year."),
('f234','finn',"The A S X has one of the higher dividend yields in the world. Over four percent a year has been common. Banks and miners are famous for it."),
('f235','finn',"Now watch this. If you count the dividends, and reinvest them, the market got back to its two thousand seven high by around twenty thirteen. Not twelve years. About six."),
('t209','tyler',"So the dividends cut the waiting time in half?"),
('f236','finn',"Basically! The price chart was sad. The total return chart was way less sad. Same market, two different stories."),
('r205','ruth',"I reinvested every dividend since the nineties. My shares had babies, and then the babies had babies."),
('t210','tyler',"Grandma's a share farm."),
('f237','finn',"So when someone says the market went nowhere for twelve years, ask them one question. Did you count the dividends?"),
# ---- CH7 franking credits
('f238','finn',"And now, the Australian secret weapon. Franking credits."),
('t211','tyler',"Franking? Sounds like a guy named Frank doing something weird."),
('f239','finn',"Here's how it works. An Australian company makes a profit. It pays company tax first. Usually thirty percent."),
('f240','finn',"So out of one hundred dollars of profit, thirty goes to tax, and the company pays you a seventy dollar dividend."),
('f241','finn',"But the dividend comes with a little note attached. It says: tax was already paid on this money. That note is the franking credit. Thirty dollars worth."),
('r206','ruth',"So the government doesn't tax the same money twice. Even they think that would be rude."),
('f242','finn',"Right. When you do your tax return, that credit counts as tax you already paid. If your tax rate is low, you can even get some of it back as a refund."),
('f243','finn',"Some analysts estimate franking adds about two percent a year to returns for Australian investors. That's one big reason Aussies love their local shares."),
('k205','rocky',"I'd frank my credits too. If I knew what that meant."),
# ---- CH8 super
('f244','finn',"Now the biggest money pile in Australia. Superannuation. Super, for short."),
('f245','finn',"Every employer must put twelve percent of your wages into a retirement fund. Earn seventy thousand dollars a year, and about eight thousand four hundred goes into super. Automatically."),
('t212','tyler',"Free money I can't touch until I'm old? That's the most grandma thing I've ever heard."),
('r207','ruth',"Thank you, Tyler. That's the nicest thing you've said all week."),
('f246','finn',"All those little twelve percents add up. Australia's super funds hold about four point seven trillion dollars. That's roughly one hundred seventy thousand dollars for every person in the country."),
('f247','finn',"And a big chunk of that money is invested in A S X shares. So millions of Australians own Commonwealth Bank and B H P, and they don't even know it."),
('t213','tyler',"Wait, so in November, my super lost money and I didn't even notice?"),
('f248','finn',"Probably a little! But super is a fifty year game. One bad week is a sneeze. The question is where it's invested over the long run."),
('s201','swipe',"Fifty years? Why wait? Borrow against it! Put some B H P on my card! Mining on credit, what could go wrong?"),
('r208','ruth',"Everything, Mr. Swipe. Everything could go wrong. Back in your wallet."),
# ---- CH9 home bias
('f249','finn',"Here's a twist most Aussie investors miss. Australia is a big country. But its share market is small."),
('f250','finn',"The A S X is only about one and a half to two percent of all the shares in the world. Tiny. About the size of one slice of a giant world pizza."),
('f251','finn',"But Australian investors love home cooking. One study found fifty eight percent of Aussie investors owned local shares directly. Only sixteen percent owned international shares."),
('t214','tyler',"That's like only ever eating at one restaurant. Even if it's a good restaurant."),
('f252','finn',"Exactly. If you only own the A S X, you mostly own banks and miners. You miss most of the world's tech companies, health companies, and brands."),
('r209','ruth',"I love my bank shares, sweetie. But I also own a fund with the whole world in it. Eggs, meet more baskets."),
('k206','rocky',"I've been to China. Highly recommend travel."),
# ---- CH10 what it means for you
('f253','finn',"So, what does all of this mean for your wallet? Five simple rules."),
('f254','finn',"Rule one. Know what you own. The A S X is mostly banks and mining. When rates or China move, it moves."),
('f255','finn',"Rule two. Count the dividends. The price chart only tells half the story. Reinvesting them is how Grandma built her share farm."),
('f256','finn',"Rule three. Franking credits are real money. Understand them before you compare Aussie shares with anything else."),
('f257','finn',"Rule four. Think about the world. A low cost fund that holds Australia and international shares spreads your risk."),
('f258','finn',"And rule five. Don't panic in a bad week. November's crash was followed by seven green days in a row. Patience is a superpower."),
('t215','tyler',"And rule six. Never buy rocks on Mr. Swipe's card."),
('f259','finn',"Rule six approved."),
# ---- RECAP
('f260','finn',"Quick recap. The A S X is Australia's stock market, and it's mostly banks and miners."),
('f261','finn',"In November, an A I scare in America dragged copper down, miners crashed, and Commonwealth Bank took B H P's crown."),
('f262','finn',"The price index took almost twelve years to recover from two thousand seven. With dividends, about six."),
('f263','finn',"Franking credits stop the same profit being taxed twice. And super puts twelve percent of every paycheck into the market."),
# ---- OUTRO
('t216','tyler',"Okay, I'm doing it. I'm checking my super. I'm reinvesting dividends. And I'm learning what franking means. For real this time."),
('r210','ruth',"I'll believe it when I see the spreadsheet, sweetie."),
('k207','rocky',"Right, my boat's leaving. Hooroo, everyone!"),
('f264','finn',"And my moth? He just bought one share of a tiny Aussie company. He's waiting for his first dividend. It's going to be one crumb. Fully franked."),
('f265','finn',"If this helped you understand the Aussie stock market, hit like and subscribe to Finnomics. I'll see you in the next one."),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', 'est', round((c / 17.0 + len(L) * 0.25) * 0.93 / 60, 1), 'min')
    ids = [x[0] for x in L]; assert len(ids) == len(set(ids))
