# fin09 – "Christmas Will Cost Americans $1 TRILLION — Where Does It All Go?" (Finnomics, StickStory style, Finn hosts)
# SOURCES
# NRF 2026 holiday forecast: Nov–Dec retail sales $1.013T, +4.2% vs 2025; excludes auto dealers, gas stations, restaurants. Survey Oct 1–7 2026, 8,094 adults:
#   gift cards 47% most wanted, clothing 44%; 43% start before November; 56% say the economy shapes their plans.
# Adobe 2026 holiday forecast: online $275.1B (+6.7%), Nov 1–Dec 31; Cyber Monday >$15B. Black Friday online $13.1B (Adobe, fin06).
# LendingTree (2025 season): 37% took on holiday debt, avg $1,223 (up from $1,181). Fed G.19 / LendingTree Q3 2026: 22.36% APR on accounts assessed interest.
# NRF/Happy Returns 2025: 17% of holiday sales expected to be returned; 82% return unwanted gifts within a month.
# Bankrate gift card survey (Sept 2024): 43% have an unused gift card, avg $244, ~$27B total.
# FTC (Mar/Apr 2026): record $15.9B reported lost to fraud in 2025 (up from $12.5B). FTC: anyone who demands payment in gift cards is a scammer.
# Maths (python): $1.013T / 61 days = $192,206 per second; / 341.8M people (Census 2025) = $2,964; 1e12 $1 bills x 0.10922 mm = 109,220 km = 2.7x Earth's equator;
#   online share 275.1/1013 = 27%; $1,223 at 22.36% paying $50/mo = 33 months, $425 interest; $1,223/12 = $102/month.
L = [
# ---- cold open: Tyler's roof
('t901','tyler',"Finn! Look up! Forty thousand lights, a twelve foot inflatable Santa, and a reindeer that sings. I call it: Tyler Town."),
('f901','finn',"Tyler, it's December first. How much did Tyler Town cost?"),
('t902','tyler',"Bro, Christmas is about love. Not money. Also, I may have put the whole thing on a credit card."),
('f902','finn',"And the electric bill?"),
('t903','tyler',"The power company sent me a Christmas card. Handwritten. They said, thank you for everything."),
('f903','finn',"Okay. Tyler is not alone. This year, Americans are expected to spend more than one trillion dollars in just two months."),
('f904','finn',"One trillion! So where does all that money actually go? And how much of it is still going to be on a credit card next summer? Let's find out."),
# ---- intro
('f905','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics, where we turn scary money news into stuff you can actually use."),
('f906','finn',"My piggy bank's moth is wearing a tiny Santa hat. He's saving for a gift. So far he has one crumb."),
('f907','finn',"Quick reminder: this is not financial advice. I'm literally fourteen. I still get socks and say thank you."),
('f908','finn',"Today: how big a trillion really is, where it goes, the debt hangover, the return pile, the scams, and Grandma's secret Christmas club."),
# ---- how big is a trillion
('f909','finn',"The National Retail Federation, the big group that tracks stores, says holiday sales in November and December should hit one point zero one three trillion dollars."),
('f910','finn',"That's up four point two percent from last year. Bigger than ever."),
('f910b','finn',"Remember, a lot of that growth is just prices going up. If a toy costs more, the trillion gets bigger even if you buy the same toy."),
('r9x1','ruth',"When I was your age, a whole Christmas cost what your sneakers cost. And we were thrilled with an orange."),
('f911','finn',"But a trillion is hard to picture. So let's break it."),
('f912','finn',"Two months is about sixty one days. Divide a trillion by that, and Americans spend about one hundred ninety two thousand dollars. Every. Single. Second."),
('f913','finn',"In the time I said that sentence, someone bought a car's worth of wrapping paper."),
('f914','finn',"Now stack a trillion one dollar bills. Each bill is about a tenth of a millimeter thick. The stack would be about one hundred nine thousand kilometers tall."),
('f915','finn',"That's like wrapping it around the whole Earth almost three times. Like the biggest ribbon in history."),
('j901','jingles',"Jingles here, North Pole accounting. I did the per-person math. Split one trillion across about three hundred forty two million Americans."),
('j902','jingles',"That's around two thousand nine hundred sixty four dollars for every person in the country. Including babies. Babies are terrible at budgeting."),
('f916','finn',"Wait, three thousand dollars each? I don't spend three thousand dollars a year. I spend three dollars on gum."),
('j9x1','jingles',"Relax, kid. That's an average. Some people spend way more, some way less. Averages are like fruitcake. Nobody actually eats the average slice."),
('f916b','finn',"Still, it tells us something. Christmas is not a little treat anymore. It's one of the biggest money events of the whole year."),
# ---- the twist
('f917','finn',"Here's the twist most headlines skip. That trillion is not all Christmas presents."),
('f918','finn',"The National Retail Federation counts all store sales in November and December. Groceries. Clothes. Toilet paper. Your mom's emergency batteries."),
('f919','finn',"It does not count car dealers, gas stations or restaurants. So it's everything you buy in stores, during the two busiest months of the year."),
('j903','jingles',"So the trillion is the whole shopping cart. Turkey, tape, trees, and twelve rolls of tape you forget you already own."),
('f920','finn',"Exactly. Christmas just makes the cart a lot heavier. People buy more food, more decorations, and a lot more gifts."),
('f921','finn',"And fifty six percent of shoppers say the economy is affecting how they spend this year. Prices are higher, so people feel it."),
('f921b','finn',"For stores, these two months are huge. Some shops make a big part of their whole year's sales right here. That's why every ad is screaming at you right now."),
# ---- online vs stores
('f922','finn',"So where do people shop? Adobe tracks online sales, and it expects two hundred seventy five point one billion dollars online this season."),
('f923','finn',"That's about twenty seven percent of the trillion, bought from a couch, in pajamas, at two in the morning."),
('t904','tyler',"That's me. I'm the pajamas. I bought a heated blanket for my heated blanket."),
('f924','finn',"Black Friday alone did thirteen point one billion online. Cyber Monday is expected to pass fifteen billion."),
('f925','finn',"And forty three percent of shoppers start before November. So for some families, Christmas shopping starts while Halloween candy is still in the bowl."),
('t9x1','tyler',"I started in July. I bought a Christmas sweater in a heat wave. I sweated in it at a barbecue. No regrets."),
('f925b','finn',"Starting early is actually smart. Not because of the sweater. Because spreading purchases out means you can pay cash instead of one giant credit card bill."),
# ---- gift cards
('f926','finn',"What do people actually want? The top answer is gift cards. Forty seven percent of shoppers want one. Clothing is next at forty four percent."),
('r901','ruth',"Gift cards. In my day we called that money with extra steps."),
('f927','finn',"Grandma has a point. A Bankrate survey found forty three percent of Americans have at least one unused gift card."),
('f928','finn',"The average unused amount? Two hundred forty four dollars. Across the country that's about twenty seven billion dollars sitting in drawers."),
('r902','ruth',"I have one for a video rental store. It closed in two thousand ten. I'm keeping it. It might come back."),
('f929','finn',"Grandma, it is not coming back."),
('r903','ruth',"Neither is your allowance if you keep talking."),
('f930','finn',"Lesson: if you get a gift card, use it in January. A gift card in a drawer is a gift to the store, not to you."),
# ---- debt
('s901','swipe',"Ho ho ho! Did somebody say presents? Put them all on me. Mister Swipe. Merry Christmas, now pay later!"),
('f931','finn',"Oh no. Mister Swipe in a Santa suit."),
('s902','swipe',"It's festive! Everybody deserves the perfect gift. And I deserve the interest."),
('f932','finn',"Here's the scary part. LendingTree found thirty seven percent of Americans took on holiday debt last season. The average was one thousand two hundred twenty three dollars."),
('f933','finn',"And credit cards that carry a balance charge about twenty two percent interest right now."),
('f934','finn',"So let's do the math. You owe one thousand two hundred twenty three dollars. You pay fifty dollars a month."),
('f935','finn',"It takes thirty three months to pay off. Almost three years. And you pay about four hundred twenty five dollars in interest."),
('s903','swipe',"Which means the sweater you bought this Christmas is still being paid off two Christmases from now. Isn't that magical?"),
('f936','finn',"That's not magic. That's a gift that keeps on billing."),
('t905','tyler',"Wait. So Tyler Town is going to be paid off in, like, three Christmases?"),
('s904','swipe',"Four, if you only pay the minimum. I love you, Tyler."),
('t906','tyler',"Bro. That is creepy."),
('f937','finn',"Buy now pay later is the same trap with a bow on it. Four small payments feel easy, until you have six of them due in January."),
('s9x1','swipe',"Pay in four, pay in five, pay in forty! Every payment is a tiny Christmas!"),
('f937b','finn',"He's not wrong that it feels tiny. That's exactly the problem. Twenty dollars here and thirty there, and suddenly January is a monster."),
# ---- returns
('f938','finn',"Then comes the return pile. The National Retail Federation estimated about seventeen percent of holiday sales would come back as returns last year."),
('f939','finn',"And eighty two percent of people who return unwanted gifts do it within a month."),
('j904','jingles',"Seventeen percent. That's like making a cake and throwing away a whole slice before anybody eats."),
('t907','tyler',"I returned a robot vacuum my aunt gave me. It was scared of my carpet. It just cried in the corner."),
('f940','finn',"Returns cost stores billions to ship, check and restock. And guess who pays for that in the end? Everyone, through higher prices."),
('f941','finn',"So a simple trick: ask people what they want. Or give an experience. Nobody returns a pizza night."),
('r9x2','ruth',"I give every grandchild the same thing: a crisp twenty, a card, and a hug. Zero returns in forty years."),
('f941c','finn',"And the card always says, invest half. I have it framed."),
# ---- scams
('f942','finn',"Now the dark side of the holidays: scams. Americans reported losing a record fifteen point nine billion dollars to fraud in twenty twenty five. That's the Federal Trade Commission."),
('j905','jingles',"North Pole security alert! Three tricks we see every December."),
('j906','jingles',"One: a text says your package is stuck. Click this link and pay a small fee. Real delivery companies don't do that."),
('j907','jingles',"Two: a deal that is way too good. A brand new game console for forty nine dollars, from a site that was made yesterday."),
('j908','jingles',"Three: someone asks you to pay with gift cards. The FTC says it plainly: anyone who demands payment in gift cards is a scammer. Every time."),
('f943','finn',"So: don't click links in surprise texts. Go to the store's real app yourself. And if it feels rushed, it's probably a trap."),
('r904','ruth',"And if someone calls saying they're your grandson and need gift cards, hang up and call your real grandson."),
('f944','finn',"Grandma, I would never ask for gift cards."),
('r905','ruth',"I know. You'd ask for cash. You're smart."),
# ---- Ruth's Christmas club
('f945','finn',"Okay, so how do you do Christmas without the debt hangover? Grandma Ruth has done it for fifty years."),
('r906','ruth',"It's called a Christmas club. Banks used to offer them. You put a little money away every week, all year long."),
('r907','ruth',"When December comes, the money is already there. No interest. No stress. No Mister Swipe."),
('s905','swipe',"Rude."),
('f946','finn',"Let's do the math again. If the average holiday debt is one thousand two hundred twenty three dollars, that's about one hundred two dollars a month if you start in January."),
('f947','finn',"Or about twenty four dollars a week. And instead of paying interest, a high-yield savings account could even pay you a little."),
('j9x2','jingles',"At the North Pole we call it the elf envelope system. Every elf gets an envelope for each person. When it's empty, shopping is done."),
('f947b','finn',"That works with an app too. Make a little budget for each person. When it hits zero, you switch to homemade cards. Grandmas love homemade cards."),
('r908','ruth',"I also make a list. Names, a budget for each, and I check it twice. Somebody famous does that, I hear."),
('f948','finn',"Grandma, are you Santa?"),
('r909','ruth',"I'm better. I don't need reindeer. I have coupons."),
('t908','tyler',"Okay, Grandma Ruth, how do I fix Tyler Town?"),
('r910','ruth',"Sweetie, unplug the singing reindeer. Pay that card down fast. And next year, start your club in January."),
('t909','tyler',"Unplug Rudolph? That's so cold."),
('r911','ruth',"So is your bank account."),
# ---- recap
('f949','finn',"Let's wrap this up like a present. Six rules for a smart Christmas."),
('f950','finn',"One. Pick a total number before you shop. Not after."),
('f951','finn',"Two. If you can't pay the card in full in January, you can't afford it in December."),
('f952','finn',"Three. Be careful with buy now pay later. Small payments add up fast."),
('f953','finn',"Four. Use your gift cards. Don't donate them to the store."),
('f954','finn',"Five. Never pay anyone with gift cards, and never click a surprise package link."),
('f955','finn',"Six. Start a Christmas fund in January. Future you will feel like a genius."),
('f956','finn',"The trillion dollar Christmas isn't evil. Buying gifts for people you love is awesome. The trick is making sure January you isn't paying for December you."),
# ---- ending
('t910','tyler',"Finn! I did it! I unplugged half the lights and made a budget!"),
('f957','finn',"Tyler, I'm proud of you. What's that new sign?"),
('t911','tyler',"Tyler Town. Now Debt Free by Easter. Probably."),
('j909','jingles',"I'll put that in the books. Nice list."),
('s906','swipe',"Fine. I'll go spend Christmas at the mall. Alone. With my interest."),
('f958','finn',"And my moth finally bought his gift. One crumb. Paid in cash. No interest. Legend."),
('f959','finn',"If this saved you even one dollar, hit like and subscribe to Finnomics. Merry Christmas, happy holidays, and I'll see you in the next one."),
]
S1 = [ # Short 1 – scammers love Christmas (fast countdown, Jingles + Finn + Ruth)
('f9a1','finn',"Scammers love Christmas more than Santa does. Four tricks, fast."),
('j9a1','jingles',"Trick one: a text says your package is stuck. Pay a small fee. Fake."),
('f9a2','finn',"Never use the link. Open the real delivery app yourself."),
('j9a2','jingles',"Trick two: a new game console for forty nine dollars, from a website made yesterday."),
('f9a3','finn',"Too good, too new, too rushed? Walk away."),
('j9a3','jingles',"Trick three: pay with gift cards. Right now. Hurry."),
('f9a4','finn',"The FTC says anyone who demands gift cards is a scammer. Every time."),
('j9a4','jingles',"Trick four: a fake charity. Sad story, cute puppy, no real address."),
('r9a1','ruth',"And if your grandson calls begging for gift cards, hang up and call your real grandson."),
('f9a6','finn',"Americans reported losing fifteen point nine billion dollars to fraud in twenty twenty five. A record."),
('j9a5','jingles',"Slow down, check the link, never pay with gift cards."),
('cta9','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
S2 = [ # Short 2 – what would it cost to be Santa (fun maths)
('f9b1','finn',"What would it actually cost to be Santa? I did the math."),
('j9b1','jingles',"Jingles, North Pole accounting. UNICEF says there are about two point four billion kids on Earth."),
('f9b2','finn',"One twenty dollar toy each? Forty eight billion dollars. Just in toys."),
('j9b2','jingles',"And Christmas Eve lasts about thirty two hours if you chase midnight around the world."),
('f9b3','finn',"That's about twenty thousand eight hundred visits every single second."),
('j9b3','jingles',"The reindeer union wants triple pay. And carrots."),
('r9b1','ruth',"Santa is fine. No rent, and he pays for everything in cash. That man has never seen a credit card bill."),
('f9b5','finn',"The real Santa secret isn't magic. It's saving all year."),
('j9b4','jingles',"We start next year's budget on December twenty sixth."),
('f9b6','finn',"So start yours in January. About a hundred dollars a month beats twelve hundred dollars of debt."),
('cta9','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 18.24 + len(L) * 0.25), 's est')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 16 + len(S) * 0.2), 's est')
