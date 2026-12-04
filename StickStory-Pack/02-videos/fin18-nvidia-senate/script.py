# fin18 – "What Nvidia's CEO Just Told the Senate (And Why It Matters)" (Finnomics, StickStory documentary format, ~10.5 min, no captions, NO Shorts)
# vidIQ title scores (2026-12-03): "What Nvidia's CEO Just Told the Senate (And Why It Matters)" 97 · "Why Senators Grilled Nvidia's CEO Over Chips in China" 92 ·
#   "How Nvidia's AI Chips Secretly Ended Up in China" 92 (rejected: "secretly" overstates unproven claims).
# NEW ANGLE vs fin08 (crash + hearing preview) and fin10 (history): what was actually said at the hearing, how chip smuggling works, key-person + political risk,
#   why the stock barely moved, what it means for an index-fund owner. CEO = neutral non-speaking caricature. Allegations are labelled as such.
# Fictional characters: Tyler, Ruth, Mr. Swipe, Gigi the GPU (fin08), Gavin the Gavel (new).
# SOURCES (research 2026-12-04; live coverage, facts may still change)
# Yahoo Finance live blog (Dec 3 2026): Senate Banking Committee hearing, sharp bipartisan questioning.
# NBC News live blog; ABC7 live updates; CBS News live updates; NPR (Dec 3 2026); Fox News; Euronews "Nvidia CEO admits chip smuggling" (Dec 3 2026);
# Fortune "biggest revelations" (Dec 3 2026); CBC "grilled by U.S. senators for 3 hours"; Washington Post "shifts his tone on chip smuggling".
#  - Chair Tim Scott (R-S.C.): "You can be part of the clean-up crew or the cover-up crew." Warren (D) asked if an earlier statement was a lie: "It was not a lie."
#  - May 2025 he said there was "no evidence of any chip diversion"; Dec 3 2026: believes computers containing Nvidia chips are being smuggled to China;
#    "The leakages did not happen from NVIDIA shipping our chips that were diverted to China"; denied knowingly selling restricted chips to customers he believed were diverting;
#    does not believe Megaspeed sent chips to China; Nvidia investigating, will share findings with US officials.
#  - Personal ties to Alice Huang (former Megaspeed executive) questioned; he told House members (Dec 1) he never gave her sensitive/confidential info (NPR/KPBS Dec 1 2026).
# CNBC (Dec 3 + Dec 4 2026): shares ≈ −1% after testimony, "nowhere near the double-digit moves" around his ouster + reinstatement; Nvidia statement: testimony
#   showed compliance with export control laws + new measures to strengthen national-security safeguards. Warren afterwards: "demonstrably lied" (allegation; MS NOW).
# Leadership: stepped down Nov 12 2026, board unanimously reinstated him Nov 23 2026 (11 days) – Nvidia press release / Fortune / Axios / PBS.
# Next steps: House Intelligence Committee classified hearing requested; Sen. Ricketts called for subpoenas of Nvidia board members; Warren & Banks asked Commerce
#   to pause export licences for Nvidia AI chips to China + parts of Southeast Asia (Barchart).
# Export rules: Dec 8 2025 Trump allowed H200 sales to approved Chinese customers with a 25% US cut (CNBC), implemented as a 25% tariff (Jan 2026 proclamation);
#   July 2026 Commerce: "very few" H200s shipped (CNBC Jul 14 2026); Nvidia: "we have since stopped shipping H200s to China"; Beijing withheld approval.
# DOJ: Aug 2025 charges against two people for allegedly exporting Nvidia AI chips to China (past smuggling cases exist).
# Market value ≈ $3.99T on Nov 23 2026 (JPMorgan S&P 500 biggest stocks page). S&P 500 weight ≈ 7–8% in 2025 (Motley Fool / KuCoin).
# MATHS: 1% of ≈ $4T ≈ $40B. Nov 12 → Nov 23 = 11 days. 1789 = first Senate session (gag).
L = [
# ---- open
('f101','finn',"This week, the boss of the most famous chip company on Earth sat at a small table in Washington, raised his right hand, and promised to tell the truth."),
('v101','gavin',"Order! Order! Sorry. I get excited. I'm Gavin, the Senate gavel. I've been banging on desks since seventeen eighty nine."),
('f102','finn',"For about three hours, senators from both parties asked Nvidia's CEO one big question. How did some of America's most powerful AI chips end up in China, when the rules say they shouldn't?"),
('t101','tyler',"Wait, chips can be smuggled? Like, the snack kind? Because I've been smuggling nachos into the movies for years."),
('f103','finn',"Not the snack kind, Tyler. The ones that power artificial intelligence. And what happens next could move the stock market, and maybe even your future retirement money. So today: what he said, what it means, and why it matters for your wallet."),
# ---- intro
('f104','finn',"Hey, I'm Finn, I'm fourteen, and this is Finnomics. Not financial advice, I'm literally fourteen. The only time I ever testified was about who ate the last cookie. It was the dog. Probably."),
('f105','finn',"Today: what a Senate hearing actually is, why AI chips are treated like national secrets, the big question, how chips sneak across borders, the toughest moments, how Wall Street reacted, two hidden risks, what happens next, and what it all means for you."),
('f106','finn',"Grab a seat. The hearing is about to begin."),
# ---- ch1: what is a hearing
('f107','finn',"Chapter one: what even is a Senate hearing? The Senate is part of Congress, the people who write America's laws. Its committees can call in anyone, even a billionaire, and ask questions in public."),
('f108','finn',"This one was the Senate Banking Committee. It handles money, banks, and, surprise, the rules about what American companies are allowed to sell to other countries."),
('r101','ruth',"And here's the important part. He was under oath. That means if you lie, it's not just rude. It can be a crime."),
('f109','finn',"Exactly. It happened on Thursday, December third, twenty twenty six. The CEO on one side, a long row of senators on the other, and cameras everywhere."),
('v102','gavin',"My favorite day of the year. Usually I just sit in a drawer and think about wood."),
('f110','finn',"And the timing was dramatic. In November, the CEO stepped down after questions about his personal conduct. Eleven days later, Nvidia's board voted to bring him back. Congress wanted answers."),
('t102','tyler',"So he left, came back, and then got called in by a room full of senators? That's the worst first week back at work ever."),
('f111','finn',"Pretty rough week, yes. And it was actually his second visit to Congress that week. Earlier, he had answered questions from House members behind closed doors."),
# ---- ch2: why chips are secrets
('f112','finn',"Chapter two: why are AI chips such a big deal? Because they're the engines of artificial intelligence. Chatbots, self driving cars, and military tools all run on chips like these."),
('g101','gigi',"Hi again! I'm Gigi, a graphics chip. I'm small, I'm shiny, and apparently I'm a matter of national security. No pressure."),
('f113','finn',"Countries see AI as the next space race. So the United States has export controls. Those are rules that say the most powerful chips can't be sold to certain countries, including China, without special permission."),
('r102','ruth',"It's like my famous pie. Everyone can have a slice. Nobody gets the recipe."),
('f114','finn',"Then it got complicated. In December twenty twenty five, the government said Nvidia could sell one powerful chip, the H two hundred, to approved buyers in China, as long as the US government got a twenty five percent cut."),
('t103','tyler',"Twenty five percent? That's what my little brother charges to not tell mom stuff."),
('f115','finn',"But by summer twenty twenty six, very few of those chips had actually shipped. China's government reportedly told its companies not to buy them, and Nvidia later said it had stopped shipping them to China."),
('g102','gigi',"So I had a passport, a ticket, and nowhere to go. Classic."),
('f116','finn',"So officially, the door to China was mostly closed. Which brings us to the big question of the hearing."),
# ---- ch3: the big question
('f117','finn',"Chapter three: the big question. If the door was closed, how did advanced Nvidia chips end up in China anyway? There have been reports of them showing up there for years."),
('f118','finn',"Here's the twist. Back in May twenty twenty five, the CEO said there was no evidence of any chip diversion. Diversion means chips being sent somewhere they weren't supposed to go."),
('f119','finn',"But at this hearing, he said something different. He said he now believes computers containing Nvidia chips are being smuggled into China."),
('t104','tyler',"So first it was no evidence, and now it's yes, probably? That's my exact answer every time my mom asks if I did my homework."),
('f120','finn',"But he was careful about one thing. He said the leaks did not come from Nvidia itself shipping chips that were then sent on to China. And he said Nvidia did not knowingly sell restricted chips to customers it believed were passing them along."),
('r103','ruth',"So he's saying the cookies went missing, but not from his hand. That might be true. It's also exactly what I'd say."),
('f121','finn',"Senators also asked about one company, a server firm called Megaspeed. He said he doesn't believe it sent chips to China, but that Nvidia is investigating the reports and will share what it finds with US officials."),
('f122','finn',"Important: these are questions and claims. Nobody has proven in court that he broke any law. The investigations are still going."),
# ---- ch4: how smuggling works
('f123','finn',"Chapter four: how do you even smuggle a chip? They're small, so you'd think it's easy. But the powerful ones usually don't travel alone. They live inside giant servers, big metal boxes that can cost hundreds of thousands of dollars."),
('g103','gigi',"I live in a rack with seven roommates. We share one fan. It's very loud."),
('f124','finn',"Investigators and reporters describe a common route. Step one: a company in a country that's allowed to buy the chips orders a lot of servers. Step two: the boxes get relabeled, or sold to a middleman. Step three: they quietly ship onward to China."),
('t105','tyler',"So it's like when I order pizza to my friend's house because my mom banned pizza, and then he brings it over."),
('f125','finn',"Sadly, yes. That's basically it. The hard part is checking where every box ends up after it leaves the factory. Imagine tracking one pizza after it's been passed through five different houses."),
('v103','gavin',"Who had the pizza? I demand to know! Order!"),
('f126','finn',"In past cases, US prosecutors have charged people with trying to sneak AI chips to China. And some senators want the Commerce Department, which hands out export licenses, to pause some of them until they know more."),
('f127','finn',"For a company, that's a real problem. Even if it never wanted it to happen, it can get blamed, fined, or lose permission to sell."),
# ---- ch5: toughest moments
('f128','finn',"Chapter five: the toughest moments. Senators from both parties came in hot. The committee chair, Republican Tim Scott, told him he could be part of the clean up crew, or the cover up crew."),
('v104','gavin',"Ooh. Spicy. I banged myself twice."),
('f129','finn',"Democrat Elizabeth Warren asked whether something he had told the public earlier was a lie. His answer: It was not a lie."),
('r104','ruth',"In my day, if Congress called you in, you wore your best shoes and you did not say um."),
('f130','finn',"Senators also asked about his personal ties to a businesswoman who used to lead Megaspeed. He has told lawmakers he never shared secret or confidential information with her. That part is still being investigated, and it's not our job to gossip."),
('t106','tyler',"Agreed. I'm here for the money stuff. Gossip makes my brain itchy."),
('f131','finn',"After the hearing, Nvidia said the testimony showed it follows export laws, and that it's adding new safety checks. Some senators said they still didn't believe him. So both sides walked out with very different stories."),
('g104','gigi',"And I walked out with nothing. Nobody asked me anything. I had a whole speech prepared."),
# ---- ch6: Wall Street
('f132','finn',"Chapter six: what did Wall Street do? You'd think a dramatic hearing would make the stock explode, or crash. Nvidia shares fell about one percent that day."),
('t107','tyler',"One percent? I was ready for a roller coaster. That's barely a speed bump."),
('f133','finn',"Compare that to November. When the CEO left and then came back, the stock made double digit moves. Way bigger. So why so calm this time?"),
('f134','finn',"Because markets hate surprises, and this wasn't really one. Most of the story was already in the news. Prices already include what investors expect. A hearing without a brand new shock doesn't change the math much."),
('r105','ruth',"It's like my birthday. If you already told me it's a sweater, I can't act surprised. I'll act grateful. But not surprised."),
('f135','finn',"And remember, Nvidia is huge. In late November, it was worth roughly four trillion dollars. So even one percent is still about forty billion dollars, in a single day."),
('t108','tyler',"So a speed bump for Nvidia is forty billion dollars. Cool. Cool cool cool. Totally normal."),
# ---- ch7: key person risk
('f136','finn',"Chapter seven: hidden risk number one. It's called key person risk. That's when a company depends so much on one person that any trouble with that person shakes the whole company."),
('f137','finn',"Picture a giant ship with the same famous captain for more than thirty years. When the captain is in trouble, the passengers get nervous, even if the engine is working perfectly."),
('s101','swipe',"Ahoy! Nervous passengers? Perfect time to buy a lifeboat on credit. Only twenty nine percent interest. Totally unsinkable deal."),
('f138','finn',"No thanks, Mr. Swipe. The lesson is: when you look at a company, ask what happens if the boss suddenly leaves. Is there a strong team behind them, or is it a one person show?"),
('r106','ruth',"My bridge club has the same problem. Without Marge, nobody knows where the snacks are."),
('f139','finn',"Investors call this governance. Basically: who's in charge, who checks the boss, and does the company tell the truth when things go wrong? This hearing was really a governance test, live on TV."),
# ---- ch8: political risk
('f140','finn',"Chapter eight: hidden risk number two. Political risk. That's when a government decision can change a company's money overnight."),
('f141','finn',"Nvidia knows this one well. First, China is a giant market. Then new rules shrink it. Then there's a deal with a twenty five percent cut. Then China's own government says don't buy. The rules kept changing."),
('g105','gigi',"My travel plans got cancelled more times than Tyler's gym membership."),
('t109','tyler',"Hey! I went once. It was emotionally very hard."),
('f142','finn',"And now some senators want to pause export licenses, and one wants Nvidia's board members called in too. Any of that could change where Nvidia is allowed to sell, and how much money it makes."),
('f143','finn',"So here's the money idea. A company can make amazing products, and still have its sales depend on decisions made in Washington or Beijing. That's a risk you can't fix with better chips."),
('r107','ruth',"Never put all your eggs in a basket that a government can move."),
# ---- ch9: what next
('f144','finn',"Chapter nine: what happens next? First, the House Intelligence Committee asked him to come to a classified hearing. That means no cameras, and secret information can be discussed."),
('v105','gavin',"No cameras? Then who's going to see my good side?"),
('f145','finn',"Second, one senator called for subpoenas for Nvidia's board members. A subpoena is an official order to show up and answer questions. Third, Nvidia says it's investigating the smuggling reports and will share what it finds."),
('f146','finn',"And some senators want a pause on export licenses for Nvidia's AI chips going to China and parts of Southeast Asia. Nothing is decided yet. This story is still moving, so some facts might change after this video."),
('t110','tyler',"So it's a season finale with no ending. I hate those."),
('f147','finn',"Here's what to watch: new rules from the Commerce Department, the results of Nvidia's own investigation, and any new hearings. For investors, those are the moments that can bring real surprises."),
# ---- ch10: what it means for you
('f148','finn',"Chapter ten: what does this mean for you? Even if you never bought a single share of Nvidia, you might already own a little piece of it."),
('f149','finn',"If you have an S and P five hundred index fund, maybe in a retirement account, you own tiny pieces of five hundred big American companies. Nvidia is one of the biggest. In twenty twenty five, it was about seven or eight cents of every dollar in that index."),
('t111','tyler',"Wait. So I'm a tiny Nvidia owner? Do I get a leather jacket?"),
('f150','finn',"No jacket, sorry. But it means news like this touches your money a little bit. Lesson one: don't panic sell because of a scary headline. This whole dramatic hearing moved the stock about one percent."),
('f151','finn',"Lesson two: diversify. That means spreading your money across lots of companies, so one company's bad week doesn't ruin your year. Index funds do that for you automatically."),
('r108','ruth',"I own a little of everything. When one company has a bad day, I make a cup of tea and let the other four hundred ninety nine cheer me up."),
('f152','finn',"Lesson three: if you ever buy single stocks, check the risks, not just the cool products. Does it depend on one person? Does it depend on one government? Does it explain itself honestly when things go wrong?"),
('s102','swipe',"Or, hear me out, put everything on my card and buy only one stock. Diversification is for people who like sleeping."),
('f153','finn',"We do like sleeping, Mr. Swipe. Goodbye."),
('s103','swipe',"Fine. I'll go testify at the mall."),
# ---- recap
('f154','finn',"Quick recap. One: on December third, Nvidia's CEO answered questions under oath in front of the Senate Banking Committee."),
('f155','finn',"Two: the big question was how powerful AI chips got into China. He said he now believes chips are being smuggled inside computers, but not through Nvidia's own shipments. Investigations continue."),
('f156','finn',"Three: the stock barely moved, about one percent, because most of the news was already known."),
('f157','finn',"Four: watch out for key person risk and political risk. And five: for most people, the best defense is boring. Diversify, think long term, and don't trade on headlines."),
# ---- outro
('t112','tyler',"Okay, I've decided. From now on, I'm going to be fully transparent. Mom, I smuggled nachos into the movies. Forty seven times."),
('r109','ruth',"Forty eight. I drove you once. I'm under oath now too."),
('g106','gigi',"And I'm staying right here in my data center. With my seven roommates. And our one fan."),
('v106','gavin',"This hearing is adjourned! Finally. Back to my drawer."),
('f158','finn',"And my moth? He testified that the piggy bank has been empty since last week. He's not lying. I checked. If this helped you understand the news, subscribe to Finnomics. See you next time."),
]
