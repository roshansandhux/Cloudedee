# fin13 – "Who Really Pays for Tariffs?" (Finnomics, PaperBillions/StickStory documentary format, Finn narrates, no captions)
# Fictional characters only (no real politicians drawn). Policy described neutrally; both sides of the argument shown.
# SOURCES (see research.md for links)
# NY Fed Liberty Street (Amiti, Flanagan, Heise, Weinstein, Feb 12 2026): ~90% of 2025 tariff burden on US firms+consumers (94% Jan–Aug, 86% Nov 2025);
#   average tariff rate on US imports rose from 2.6% to 13% during 2025.
# Pass-through to consumer prices: estimates vary (CBO ~70%, NY Fed retail ~56%) → "about half to two-thirds".
# Yale Budget Lab: consumer-facing effective rate ~16% before the SCOTUS ruling (highest since 1936); ~$570 extra per household in 2026 (via CNBC, Mar 23 2026).
# Supreme Court, Feb 20 2026, 6-3: IEEPA does not authorise tariffs; CIT (Mar 4 2026) ordered refunds with interest to IMPORTERS.
# Section 122: 10% for max 150 days → expired Jul 24 2026; replaced by Section 301 tariffs of 10% or 12.5% on ~60 economies. Sec. 232 metals stay.
# Customs revenue: FY2025 ≈ $195B net (record); FY2026 ≈ $173B net after large refunds (Treasury via Reuters/trackers).
# Flaaen, Hortaçsu, Tintelnot (AER 2020): 2018 washer tariffs → washer prices +~12%, dryers (not tariffed) +~12%.
# Smoot-Hawley (Jun 17 1930): 20,000+ goods; retaliation; US imports fell >40% in two years (Depression was the bigger cause; Irwin).
# Example toy maths (labelled as example): $10 import price × 20% tariff = $2 paid at the border.
L = [
# ---- open (thumbnail scene: container port, price tags slapped on everything)
('f401','finn',"Every time a new tariff starts, someone pays for it. Some people say other countries pay. Economists say it's mostly you. So who's right?"),
('x401','tag',"Hello! I'm Tag, the tariff tag. I stick myself on things from other countries. And then? Things get a little more expensive. Nothing personal."),
('f402','finn',"In twenty twenty five, the average tariff on things coming into America jumped from about two point six percent to about thirteen percent. Billions of dollars, every single month."),
('t401','tyler',"Bro, I just opened a toy shop. Please tell me this has nothing to do with toys."),
('f403','finn',"Tyler, it has everything to do with toys. Today, we follow one toy, one dollar at a time, and find out who really pays."),
('x402','tag',"Spoiler. It's not me. I'm just a sticker."),
# ---- intro
('f404','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. My moth piggy bank imports nothing. Except dust."),
('f405','finn',"Today: what a tariff actually is, the journey of one toy, the mystery of the washing machines, a famous mistake from nineteen thirty, the big Supreme Court twist, and what it all means for your wallet."),
# ---- ch1: what is a tariff
('f406','finn',"Chapter one: what is a tariff? A tariff is a tax on imports. That means things made in another country and brought into this one."),
('f407','finn',"And here's the part most people miss. The foreign country doesn't send a check. The company bringing the goods in pays the tariff, right at the border, to US Customs."),
('c401','carla',"Officer Carla, US Customs. When a container arrives, the importer owes the duty. No duty, no toys. That's the rule."),
('t402','tyler',"Wait. The importer. That's me! I'm the importer! I owe the robot tax?"),
('f408','finn',"Yep. Let's say Tyler buys a toy robot from a factory overseas for ten dollars. With a twenty percent tariff, Tyler pays two dollars at the border. Per robot."),
('t403','tyler',"I ordered five thousand robots! That's ten thousand dollars before I sell a single one!"),
('c402','carla',"Payment's due, sir. We take checks, wire transfers, and absolutely no robots."),
('f409','finn',"So who actually wrote the check? Tyler. But the real question is who pays in the end. Because Tyler has three options."),
# ---- ch2: the journey of one toy
('f410','finn',"Chapter two: the journey of one toy. Our robot starts in a factory far away, rides a giant ship across the Pacific, and lands at a busy port in Los Angeles."),
('x403','tag',"And that's where I jump on! Like a surprise passenger. With a bill."),
('f411','finn',"Now, someone has to eat that two dollars. Option one: the factory cuts its price, to keep Tyler as a customer."),
('f412','finn',"Option two: Tyler eats it himself, and makes less profit on every robot. Option three: Tyler raises the price, and the shopper pays."),
('r401','ruth',"Option four: Grandma doesn't buy the robot. She knits one. It's called a sock with buttons."),
('f413','finn',"So what really happened with the twenty twenty five tariffs? Economists at the Federal Reserve Bank of New York checked the import data."),
('f414','finn',"They found that about ninety percent of the cost landed on American companies and American shoppers. Foreign factories only cut their prices a tiny bit."),
('t404','tyler',"Ninety percent? So the factory said: not my problem, bro?"),
('f415','finn',"Pretty much. Over the year, the share paid by Americans moved from about ninety four percent to about eighty six. Still, the big majority stayed at home."),
('x404','tag',"I told you. I don't travel well. I stay right here with you."),
# ---- ch3: the washing machine mystery
('f416','finn',"Chapter three: the mystery of the washing machines. In twenty eighteen, America put tariffs on imported washing machines."),
('f417','finn',"Economists studied the prices. Washing machines got about twelve percent more expensive. That part makes sense."),
('f418','finn',"But here's the weird part. Clothes dryers also got about twelve percent more expensive. And dryers didn't even have a tariff."),
('r402','ruth',"Of course. Nobody buys a washer without a dryer. They're a couple. You tax one, the other one gets expensive out of sympathy."),
('f419','finn',"Exactly. Stores sell them as a pair, so they raised both prices together. And companies that made washers at home raised their prices too, because the competition just got more expensive."),
('t405','tyler',"Wait, so even stuff that's made here can get pricier? That's sneaky."),
('f420','finn',"That's the hidden cost. A tariff can push up prices on things that never crossed a border. The study found shoppers paid more than the full tariff. Ouch."),
('x405','tag',"I'm basically a celebrity. I don't even have to be there, and prices still go up."),
# ---- ch4: 1930
('f421','finn',"Chapter four: the famous mistake. Let's go back to nineteen thirty. America passed a law called the Smoot Hawley Tariff Act."),
('f422','finn',"It raised tariffs on more than twenty thousand kinds of goods. The goal was to protect American farms and factories during hard times."),
('f423','finn',"But other countries got angry, and many put tariffs right back on American products. Farmers and factories suddenly had fewer customers abroad."),
('r403','ruth',"My grandma used to say: if you throw a rock at your neighbor's window, don't be surprised when your own glass starts breaking."),
('f424','finn',"In two years, America's imports fell by more than forty percent. To be fair, the Great Depression was the biggest reason. But most economists agree the tariff war made things worse."),
('t406','tyler',"So tariffs are like a food fight. Everybody gets messy, and nobody eats."),
('f425','finn',"That's actually not a bad way to say it. And it's why, after World War Two, countries spent decades bringing tariffs back down."),
# ---- ch5: 2025
('f426','finn',"Chapter five: the big tariff year. Fast forward to twenty twenty five. America raised tariffs on goods from many countries, very quickly."),
('f427','finn',"The tax people actually face on imported goods climbed to around sixteen percent. That's the highest since the nineteen thirties, according to the Yale Budget Lab."),
('f428','finn',"And the government collected a record amount. Around one hundred ninety five billion dollars from tariffs in one fiscal year."),
('x406','tag',"A record year for me! I would like a trophy. Shaped like a sticker."),
('s401','swipe',"Mister Swipe here! Prices going up? Don't worry about it. Just put it on the card. Future you can figure it out!"),
('r404','ruth',"Future you has enough problems, Mister Swipe. Don't send him your bills too."),
('f429','finn',"Remember, all that money was paid by importers like Tyler. And as we saw, most of it ends up coming from American companies and families."),
('t407','tyler',"So when the news says the government collected billions, part of those billions came out of my toy shop?"),
('f430','finn',"Part of them, yes. And part of them came out of the pockets of the people buying your robots."),
# ---- ch6: how it reaches your receipt
('f431','finn',"Chapter six: how a tariff sneaks onto your receipt. Most companies don't raise prices the very next day. They wait, they think, they check what everyone else does."),
('f432','finn',"Studies differ, but roughly half to two thirds of the tariff cost seems to show up in the prices shoppers pay. Businesses eat the rest out of their profits."),
('t408','tyler',"So I'm stuck in the middle. If I raise prices, kids are sad. If I don't, I'm sad."),
('r405','ruth',"Welcome to business, sweetie. Everyone in the middle gets squeezed. That's why it's called the middle."),
('f433','finn',"And companies get creative. Smaller boxes. Fewer extras. Cheaper materials. Or they buy from a different country with lower tariffs."),
('x407','tag',"Some factories move to a new country to avoid me. Rude. I take it very personally."),
('f434','finn',"Moving production costs money too, and it takes years. So in the short run, someone still pays. Usually a little bit of everyone."),
('c403','carla',"And some people try to cheat by lying about where things come from. That's called smuggling. We catch a lot of it. Please don't do it."),
# ---- ch7: the supreme court twist
('f435','finn',"Chapter seven: the big twist. In February twenty twenty six, the biggest of those tariffs went all the way to the Supreme Court."),
('f436','finn',"On February twentieth, the court ruled six to three that the emergency law used for many of the twenty twenty five tariffs did not allow the president to set tariffs."),
('t409','tyler',"Wait, so the tariffs were illegal? So I get my ten thousand dollars back?"),
('f437','finn',"Courts ordered refunds, with interest. And here's the twist. Refunds go to the importer, the company that paid at the border. Not to the shoppers who paid higher prices."),
('t410','tyler',"So I get a refund, but the kid who paid extra for a robot gets nothing?"),
('r406','ruth',"Well, Tyler, you could always lower your prices to say thank you. Just a thought."),
('t411','tyler',"I'll think about it. Okay, I thought about it. Robots are on sale."),
('f438','finn',"Billions of dollars have been refunded so far. That's one reason tariff money in fiscal twenty twenty six fell to about one hundred seventy three billion dollars."),
('x408','tag',"Did I leave? Oh, no, no, no. I just changed my outfit."),
('f439','finn',"Right. Other laws can still be used for tariffs. A ten percent tariff came in for five months, and since July, new tariffs of ten or twelve and a half percent apply to imports from around sixty countries."),
('c404','carla',"New rules, same paperwork. Trust me, my desk did not get any smaller."),
# ---- ch8: why have tariffs at all
('f440','finn',"Chapter eight: so why have tariffs at all? To be fair, there are real reasons people support them."),
('f441','finn',"Supporters say tariffs can protect important industries, like steel or medicine, so a country doesn't depend too much on others. They can bring some factory jobs home."),
('f442','finn',"They can also be used as a bargaining chip in trade talks. And they raise money for the government, without a new tax on paychecks."),
('f443','finn',"Critics say the costs are high. Higher prices for families, other countries hitting back, and businesses that can't plan because the rules keep changing."),
('r407','ruth',"So it's like medicine. A little might help in the right spot. Too much, and you feel worse than before."),
('t412','tyler',"I just want to know what my robots will cost next month, bro. That's all I'm asking."),
('f444','finn',"And that's a real cost too. When rules change fast, businesses wait instead of hiring or building. Uncertainty is expensive."),
('f445','finn',"Economists still argue about the perfect amount. But they mostly agree on one thing: a tariff is a tax, and taxes are mostly paid by the people inside the country."),
# ---- ch9: what it means for you
('f446','finn',"Chapter nine: what does this mean for you? Researchers at Yale estimated the average household pays about five hundred seventy dollars extra in twenty twenty six because of tariffs."),
('t413','tyler',"Five hundred seventy dollars? That's like a hundred and fourteen robots. At the new sale price."),
('f447','finn',"It's not a bill you get in the mail. It hides in small price bumps on things like electronics, furniture, toys and clothes."),
('r408','ruth',"Rule one: compare prices before you buy. Same thing, different store, sometimes a very different number."),
('f448','finn',"Rule two: don't panic buy. When people hear tariffs are coming, they rush to stock up, and they often spend more than they would have saved."),
('t414','tyler',"Rule three: used stuff is awesome. A used bike doesn't care about tariffs. It already got here."),
('f449','finn',"Rule four: keep an emergency fund. When prices bounce around, a little cushion means you don't need a credit card for surprises."),
('s402','swipe',"Or! You could use a credit card for surprises! I love surprises!"),
('r409','ruth',"Mister Swipe, at your interest rates, the only surprise is how much it costs later."),
('f450','finn',"And rule five: stay curious. When someone says, someone else will pay, ask the Finnomics question. Who actually writes the check?"),
# ---- ending
('t415','tyler',"Okay. I got my refund, I lowered my prices, and I'm buying some robots from a toy maker right here in town."),
('x409','tag',"Fine. I'll go stick myself on something else. Maybe a pineapple."),
('f451','finn',"So, who really pays for tariffs? The importer writes the check. But most of the cost ends up with businesses and families like yours."),
('r410','ruth',"And that's why smart shoppers ask questions. Not because they're grumpy. Because they're paying."),
('f452','finn',"And my moth? He tried to import a crumb from overseas. Carla charged him a tariff. He paid in dust."),
('c405','carla',"Duty paid in full. Welcome to America, little guy."),
('f453','finn',"If this helped you understand where your money really goes, hit like and subscribe to Finnomics. See you in the next one."),
]
S1 = [ # Short 1 – the dryer mystery
('f4a1','finn',"In twenty eighteen, America put a tariff on imported washing machines. Prices went up about twelve percent. Makes sense."),
('f4a2','finn',"But clothes dryers also went up about twelve percent. And dryers had no tariff at all."),
('t4a1','tyler',"Bro, did the dryer get jealous?"),
('r4a1','ruth',"Washers and dryers are a couple, sweetie. Stores price them together. Tax one, and the other gets expensive too."),
('f4a3','finn',"And companies making washers at home raised their prices as well, because their competition got more expensive."),
('f4a4','finn',"Economists found shoppers paid even more than the tariff itself. That's the hidden cost: prices can rise on things that never crossed a border."),
('t4a2','tyler',"So I should buy my socks before the sock tariff? Just in case?"),
('f4a5','finn',"No panic buying, Tyler. Compare prices, buy what you need. Your socks will be fine."),
('cta13','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
S2 = [ # Short 2 – the refund twist
('f4b1','finn',"Who pays a tariff? Not the other country. The importer pays it at the border. Then most of the cost gets passed on to businesses and shoppers."),
('t4b1','tyler',"I'm the importer! I paid two dollars on every toy robot. Ten thousand dollars total!"),
('f4b2','finn',"Then, in February twenty twenty six, the Supreme Court ruled six to three that many of those tariffs weren't allowed under the law that was used."),
('t4b2','tyler',"So I get my money back!"),
('f4b3','finn',"Courts ordered refunds, with interest. But only to importers. The shoppers who paid higher prices don't get a check."),
('r4b1','ruth',"So Tyler, how about a thank you sale for your customers?"),
('t4b3','tyler',"Fine. Robots are twenty percent off. Happy now, Grandma?"),
('f4b5','finn',"And tariffs aren't gone. Since July, new ones of ten or twelve and a half percent apply to imports from about sixty countries."),
('f4b4','finn',"The lesson: whoever writes the check isn't always who pays in the end. Follow the money."),
('cta13','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 17.0 + len(L) * 0.25), 's est')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3.5), 's est')
