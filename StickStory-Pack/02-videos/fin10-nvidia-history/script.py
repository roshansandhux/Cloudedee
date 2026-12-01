# fin10 – "Nvidia: From Denny's Booth to $5 TRILLION (and Back Down?)" (Finnomics, StickStory documentary style, Finn hosts, NO captions)
# SOURCES
# NVIDIA corporate timeline: founded Apr 5 1993 by Jensen Huang, Chris Malachowsky, Curtis Priem; GeForce 256 (Aug 1999) "first GPU"; CUDA unveiled 2006.
# Business Insider/AOL: founding talks at a Denny's in East San Jose. Huang worked at Denny's as a teen (widely reported, his own story).
# PC Gamer / Yahoo Finance: NV1 (1995) struggled, Sega console deal fell through but Sega invested $5M; by RIVA 128 launch (Aug 1997) ~1 month of payroll left;
#   RIVA 128 shipped 1M+ units in 4 months. IPO Jan 22 1999 at $12/share (Benzinga/Fool). Original Xbox GPU (2001).
# AlexNet 2012 trained on two Nvidia GeForce gaming GPUs (CUDA) – won ImageNet by a wide margin.
# Digital Trends: 2018 crypto crash, stock fell ~50% in a few months. SEC 8-K Feb 8 2022: $40B Arm deal terminated, $1.25B prepayment kept by sellers.
# NBC/CNBC Jan 27 2025 (DeepSeek): −17%, ~$589B wiped out, biggest one-day market-cap loss in US history.
# Market cap: ~$1T mid-2023; $3T June 2024 (10-for-1 split June 7 2024); $4T July 9 2025 (first ever); $5T Oct 29 2025 (first ever, TechCrunch/AP).
# fin08 research (Nov 2026): record close $239.24 (Oct 6 2026); Nov 30 close $152.55; November −25.5%; CEO stepped down Nov 12 (board cited personal behavior
#   inconsistent with the code of conduct), reinstated Nov 23; independent investigation ongoing; Senate Banking hearing Thu Dec 3, 10 a.m. ET.
# Maths: $1,000 at IPO = 83.33 shares x 480 (six splits) = ~40,000 shares; x $152.55 = ~$6.1M. 50% drop needs +100% to recover.
L = [
# ---- cold open
('t101','tyler',"Finn! I'm going back in time. One thousand dollars. Nineteen ninety nine. Nvidia stock. Then I come back a millionaire."),
('f101','finn',"Tyler, you don't have a time machine. That's a microwave with a calendar taped to it."),
('t102','tyler',"Bro, don't kill the dream. How much would it be?"),
('f102','finn',"Okay, real math. One thousand dollars at the 1999 IPO bought about eighty three shares at twelve dollars each."),
('f103','finn',"After six stock splits, that's about forty thousand shares today. At the November close, that's around six point one million dollars."),
('t103','tyler',"Six million! I'm getting in the microwave."),
('f104','finn',"But here's the catch nobody tells you. To get those six million, you had to survive crash after crash. Like, really scary crashes."),
('f105','finn',"Today: the full story of Nvidia. A company that almost died, became worth five trillion dollars, and keeps falling off cliffs. Let's go."),
# ---- intro
('f106','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. My moth piggy bank has one Nvidia sticker and zero dollars."),
('f107','finn',"Nvidia makes chips called GPUs. First they made video games look amazing. Now they're the engine of almost all of artificial intelligence."),
('g101','gigi',"Hi! I'm Gigi, a graphics chip. I do thousands of tiny math problems at the same time. Like a classroom where everybody solves the test together."),
('f107b','finn',"Your computer's main chip, the CPU, is like one genius doing problems one by one. A GPU is like a stadium full of okay students doing them all at once."),
('t1x1','tyler',"So a GPU is a group project where everybody actually does their part?"),
('f107c','finn',"Exactly. The only group project in history that works."),
('f108','finn',"Gigi will help me tell the story. Rise, fall, rise, fall, rocket, fall. Buckle up."),
# ---- chapter 1: diner
('f109','finn',"Chapter one. April fifth, nineteen ninety three. Three engineers sit in a booth at a Denny's diner in San Jose."),
('f110','finn',"Jensen Huang, Chris Malachowsky and Curtis Priem. They drink a lot of coffee and plan a chip for realistic 3D graphics."),
('f111','finn',"Fun fact: Jensen worked at Denny's as a teenager. He went from washing dishes there to planning a company there."),
('r101','ruth',"So a big idea can start at a diner with bottomless coffee. I've been sitting in diners for fifty years. Where's my company?"),
('f112','finn',"Grandma, your company is coupons."),
('r102','ruth',"And it's very profitable."),
('f112b','finn',"Their first office was tiny. No money, no product, just a plan and a lot of confidence."),
('f113','finn',"They named it Nvidia. It comes from invidia, the Latin word for envy. Because they wanted everyone to be jealous of their graphics."),
# ---- chapter 2: NV1 flop
('f114','finn',"Chapter two: the first chip flops. In nineteen ninety five they launch the NV1. It's complicated, it's different, and almost nobody uses it."),
('f115','finn',"Then a big deal with Sega for a game console falls apart. That should have killed them."),
('g102','gigi',"But Sega's boss liked Jensen. Sega still invested five million dollars. That money kept the lights on."),
('f116','finn',"Lesson one: being honest about a mistake can save you. Jensen told Sega the plan wasn't working, and they helped anyway."),
('r1x1','ruth',"That's true for people too. When you mess up, say it fast. Hiding a mistake is how small problems become big ones."),
# ---- chapter 3: one month of payroll
('f117','finn',"Chapter three: thirty days to live. By nineteen ninety seven, Nvidia had about one month of payroll left in the bank."),
('f118','finn',"One month. If the next chip failed, everybody goes home. No second chances."),
('g103','gigi',"That chip was the RIVA one twenty eight. And it worked. It sold more than one million units in four months."),
('t104','tyler',"One month of money left? That's me every single month, bro."),
('r103','ruth',"Yes, but you don't have a chip. You have a microwave with a calendar on it."),
('f119','finn',"After that scare, Jensen kept a mindset in the company: act like you're always about thirty days from going out of business. Never get comfy."),
# ---- chapter 4: IPO + first GPU
('f120','finn',"Chapter four: going public. January twenty second, nineteen ninety nine. Nvidia sells shares on the stock market for twelve dollars each."),
('f121','finn',"That same year they launch the GeForce two fifty six and call it the world's first GPU. Gamers go wild."),
('g104','gigi',"That's my great-great-grandpa! He made games look smooth and real for the first time."),
('f122','finn',"Then Microsoft picks Nvidia to make the graphics chip for the very first Xbox. Nvidia is now cool."),
('t105','tyler',"I had that Xbox! I never knew my childhood was powered by a stock I didn't buy."),
('f122b','finn',"In two thousand, Nvidia even bought the assets of its old rival, 3dfx, the company that used to rule gaming graphics. The underdog became the boss."),
# ---- chapter 5: CUDA
('f123','finn',"Chapter five: the weird bet. In two thousand six Nvidia releases something called CUDA."),
('f124','finn',"CUDA lets scientists use gaming chips for any kind of math, not just graphics. Weather, medicine, physics."),
('g105','gigi',"Thousands of tiny brains working at once. Not just for explosions in games!"),
('f125','finn',"Lots of investors thought it was a waste of money. It cost a ton, and for years almost nobody used it."),
('r104','ruth',"Sounds like when I bought a bread machine. Everybody laughed. Now who has fresh bread every morning?"),
('f126','finn',"You, Grandma. And Nvidia was about to have very fresh bread."),
# ---- chapter 6: AlexNet
('f127','finn',"Chapter six: the spark. Twenty twelve. Some researchers in Toronto build an AI called AlexNet to recognize pictures."),
('f128','finn',"They train it on two Nvidia gaming GPUs using CUDA. And it crushes a famous image contest by a huge margin."),
('g106','gigi',"Suddenly every AI scientist on Earth wants chips like me. I'm famous!"),
('f129','finn',"That was the moment AI and Nvidia got married. The weird bet from two thousand six became the most important bet in tech."),
('t1x2','tyler',"So the gaming chip I used to play shooters on is basically the grandpa of ChatGPT?"),
('f129b','finn',"Kind of, yes. Your gaming habit and modern AI run on the same idea. Lots of small math, all at once."),
# ---- chapter 7: crypto crash
('f130','finn',"But stocks don't go straight up. Chapter seven: the crypto crash."),
('f131','finn',"Around twenty seventeen, people used gaming GPUs to mine cryptocurrency. Sales exploded. Then crypto prices crashed in twenty eighteen."),
('f132','finn',"Miners stopped buying, stores had piles of unsold cards, and Nvidia's stock fell about fifty percent in a few months."),
('t106','tyler',"Fifty percent? So half your money just walks out the door?"),
('f133','finn',"Exactly. And here's the brutal math. If something falls fifty percent, it has to go up one hundred percent just to get back to where it was."),
('r105','ruth',"That's why I never panic and I never borrow to buy stocks. A fifty percent drop hurts. A fifty percent drop on borrowed money destroys you."),
# ---- chapter 8: Arm deal
('f134','finn',"Chapter eight: the deal that died. In twenty twenty, Nvidia agreed to buy a chip design company called Arm for about forty billion dollars."),
('f135','finn',"But governments around the world worried it would give Nvidia too much power. In February twenty twenty two, the deal was cancelled."),
('g107','gigi',"And Nvidia lost the one point two five billion dollar prepayment. Ouch. That's a lot of graphics cards."),
('s101','swipe',"One point two five billion? Amateur. I lose that much in couch cushions. Just put the next deal on a card!"),
('f136','finn',"Mister Swipe, nobody puts a forty billion dollar company on a credit card."),
('s102','swipe',"Not with that attitude."),
# ---- chapter 9: rocket
('f137','finn',"Chapter nine: the rocket. November twenty twenty two. ChatGPT comes out. Within weeks, everybody is talking about AI."),
('f137b','finn',"Why? Because training and running AI means trillions of tiny math problems. And who loves tiny math problems?"),
('g1x1','gigi',"Me! It's my favorite food. Math for breakfast, math for lunch, math for dinner."),
('f138','finn',"And AI needs giant data centers full of Nvidia chips. Big tech companies start buying them by the hundreds of thousands."),
('g108','gigi',"My cousins in the data centers are the most wanted chips in the world. People wait months to get them!"),
('f139','finn',"Watch the company value go. Around one trillion dollars in twenty twenty three. Three trillion in June twenty twenty four."),
('f140','finn',"July ninth, twenty twenty five: the first company ever worth four trillion. October twenty ninth, twenty twenty five: the first company ever worth five trillion."),
('t107','tyler',"From a diner booth to five trillion. That's the best glow up in history."),
('f141','finn',"They even split the stock ten for one in June twenty twenty four, so each share became ten cheaper shares. Same pizza, more slices."),
('f141b','finn',"And the money is real. In just three months this year, Nvidia brought in one hundred fifteen point eight billion dollars in revenue. More than one hundred seven billion of that came from data centers."),
('r1x2','ruth',"When I was a girl, a billion was a number you only heard in space movies."),
# ---- chapter 10: DeepSeek
('f142','finn',"But chapter ten: the biggest bad day in history. January twenty seventh, twenty twenty five."),
('f143','finn',"A Chinese AI lab called DeepSeek says it built a strong AI using far fewer chips. Investors panic. Does the world need this many Nvidia chips?"),
('f144','finn',"Nvidia drops seventeen percent in one day. About five hundred eighty nine billion dollars of value disappears. The biggest one day loss for any company in US history."),
('t108','tyler',"Five hundred eighty nine billion in one day? I'd faint. I fainted once when my phone was at two percent."),
('f145','finn',"And then? The stock came back and went on to new records later that year. Which is exactly why panic selling on the worst day is usually the worst move."),
('r1x3','ruth',"The people who lost the most that day were the ones who sold in a panic, or bought with borrowed money and got forced out."),
# ---- chapter 11: Nov 2026
('f146','finn',"Chapter eleven: right now. The stock hit a record close of two hundred thirty nine dollars on October sixth, twenty twenty six."),
('f147','finn',"Then November happened. The CEO stepped down, the board said over behavior that went against its code of conduct, and he was reinstated eleven days later."),
('f148','finn',"An independent investigation is still going, and on Thursday the CEO goes before the Senate to talk about chip export rules. The stock ended November down about twenty five percent."),
('g109','gigi',"I'm still doing my math. The business kept growing. The stock price is what people feel about the future."),
('f149','finn',"That's the key. A great company is not always a great price. And the price can swing like crazy even when the business is strong."),
('f149b','finn',"Let's count the falls: about fifty percent in twenty eighteen, a dead forty billion dollar deal in twenty twenty two, seventeen percent in one day in twenty twenty five, and twenty five percent this November."),
('t1x3','tyler',"That's not a stock. That's a roller coaster with a stock ticker."),
# ---- chapter 12: lessons
('t1x4','tyler',"Okay but real talk. If I'd bought in nineteen ninety nine, I would've sold in twenty eighteen. Fifty percent down? I'd be gone."),
('f149c','finn',"And that's honest. Most people would. That's why the real skill isn't picking stocks. It's not panicking."),
('f150','finn',"So what does a fourteen year old learn from thirty three years of Nvidia?"),
('r106','ruth',"Lesson one: the six million dollar story only works if you never sold in the crashes. Almost nobody does that."),
('f151','finn',"Lesson two: one stock can drop fifty percent or more. That's why lots of people own index funds, which hold hundreds of companies at once."),
('r107','ruth',"Lesson three: never invest money you need next year, and never invest with borrowed money. Mister Swipe, I'm looking at you."),
('s103','swipe',"I'm a card, ma'am. I can't look away."),
('f152','finn',"Lesson four: time matters more than timing. Tyler tried to time the top. The real winners were the ones who started early and stayed calm."),
('t109','tyler',"So no time machine?"),
('f153','finn',"No time machine. But you have a time machine in the other direction. Start investing small, now, and let future you be the rich one."),
('t110','tyler',"Bro. That's deep. I'm unplugging the microwave."),
# ---- ending
('f154','finn',"From a diner booth, to one month of money left, to five trillion dollars, to wild crashes. Nvidia's story is a roller coaster. Your money doesn't have to be."),
('g110','gigi',"And remember: even the best chip needs a cool head. Mine has a fan."),
('f155','finn',"If you learned something, hit like and subscribe to Finnomics. My moth says thanks. He's saving for a GPU. Currently at zero. See you in the next one."),
]
S1 = [ # Short 1 – $1,000 in 1999 → $6M… if you survived the crashes
('f1a1','finn',"If you put one thousand dollars in Nvidia in nineteen ninety nine, you'd have about six million dollars today."),
('t1a1','tyler',"Six million! Where's my time machine?"),
('f1a2','finn',"Wait. To get it, you had to survive this. Twenty eighteen: down about fifty percent."),
('f1a3','finn',"Twenty twenty five: down seventeen percent in one day. Five hundred eighty nine billion dollars gone. A US record."),
('f1a4','finn',"November twenty twenty six: down about twenty five percent in one month."),
('t1a2','tyler',"Bro, I would've sold at the first crash. Instantly. With my eyes closed."),
('r1a1','ruth',"Most people sell in a panic on the worst day. That's how six million becomes six hundred."),
('f1a5','finn',"The secret isn't picking the magic stock. It's starting early and not panicking. Index funds help with that."),
('r1a2','ruth',"And never with borrowed money. A crash on borrowed money doesn't just hurt. It ends the game."),
('cta10','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
S2 = [ # Short 2 – Nvidia started at a Denny's with one month of money left
('f1b1','finn',"The most valuable company in the world started in a booth at a Denny's diner."),
('g1b1','gigi',"Nineteen ninety three. Three engineers, lots of coffee, one idea: better 3D graphics."),
('f1b1b','finn',"Fun fact: the CEO worked at Denny's as a teenager, washing dishes. Then he started a company in one of its booths."),
('f1b2','finn',"Their first chip flopped. A big Sega deal fell apart. By nineteen ninety seven they had about one month of payroll left."),
('g1b2','gigi',"Then the next chip sold over a million units in four months. Saved!"),
('f1b3','finn',"Thirty two years later, in October twenty twenty five, Nvidia became the first company ever worth five trillion dollars."),
('g1b3','gigi',"From a diner booth to the top of the world. And yes, they refilled the coffee a lot."),
('t1b1','tyler',"Wait, so the diner coffee was worth five trillion dollars?"),
('r1b1','ruth',"So the next time your plan flops, order another coffee and try again."),
('cta10','finn',"Want the full video? Watch it on YouTube! The link is in the description and in my bio!"),
]
if __name__ == '__main__':
    c = sum(len(x[2]) for x in L); print(len(L), 'lines', c, 'chars', round(c / 18.24 + len(L) * 0.25), 's est')
    for n, S in (('s1', S1), ('s2', S2)): c = sum(len(x[2]) for x in S); print(n, len(S), c, round(c / 15.5 + len(S) * 0.26 + 3), 's est')
