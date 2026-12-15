# fin25 "ONE DAY." – version B (~10 min). Finnomics animated short film, narrated by Finn (boy voice). Speakers: finn, murph (storm-cloud villain), you (hero), gran.
# FACTS:
#   Federal Reserve SHED (May 2026 report, 2025 data): 63% of US adults would cover a $400 emergency with cash or its equivalent -> 37% would not;
#     12% said they could not pay it by any means.
#   Bankrate (January 2026): only 47% of Americans have enough to cover a $1,000 emergency expense; 33% would go into debt to pay it.
#   CFPB: a typical two-week payday loan charges $15 per $100 borrowed -> an APR of almost 400%.
#   Fed G.19 (Q3 2026): average credit-card rate on accounts assessed interest ~22.4%.
# MATHS (python): $1,200 at 22.4%: first month interest ~$22.40; paying the minimum (1% + interest, >= $25) -> 89 months (~7.4 yrs), ~$2,364 paid.
#   Paying $100/month instead -> 14 months, ~$1,371 paid. $15 per $100 every 2 weeks x 26 = 390% a year.
#   $25 a week -> $1,300 in a year (~$1,326 with 4% savings interest). 3–6 months of $2,500 basic costs = $7,500–$15,000.
L = [
# COLD OPEN
('f01', 'finn', "Thirty-seven out of every hundred adults in America couldn't pay a four hundred dollar surprise with cash."),
('f02', 'finn', "Not a vacation. Not a new phone. A surprise. A flat tire. A tooth. A broken fridge."),
('f03', 'finn', "This is one of them. He has a job. He has a car. He has a nice life. And he has exactly zero dollars between him and a bad day."),
('m01', 'murph', "Sunny today. For now."),
('f04', 'finn', "And that little cloud? It's been waiting for him for years. Because sooner or later, it always gets its one day."),
('f05', 'finn', "So what happens when it finally comes? And how do you stop one day from wrecking a whole year? Let's find out."),
# INTRO
('f06', 'finn', "Hi, I'm Finn. I'm fourteen, I make videos about money, and this is not financial advice. It's a story about a storm."),
('f07', 'finn', "And about the cloud that follows almost everybody. We call him Murph. As in, whatever can go wrong, will."),
# PAYDAY
('f08', 'finn', "Meet our guy. Every other Friday, payday. The money lands, and for about one hour, he feels rich."),
('f09', 'finn', "Then the money starts leaving. Rent. Phone. The car payment. Streaming. Takeout. Takeout again. A game that was on sale, so technically he saved money."),
('f09b', 'finn', "Oh, and a gym membership he used twice in March. And a music app he forgot he even had. They all get a little bite of payday."),
('f10', 'finn', "By Thursday, the account says forty-three dollars. By the next payday, it says nothing at all."),
('y01', 'you', "It's fine. I always make it to the next paycheck."),
('f11', 'finn', "And he's right. He always does. That's the trick. Living paycheck to paycheck feels totally fine. Right up until the day it doesn't."),
('f12', 'finn', "Because his plan only works if nothing ever goes wrong. Not once. Not ever. And in real life, things go wrong all the time."),
('f12b', 'finn', "Think of it like walking a tightrope with no net. You can walk it every single day. But you only have to slip once."),
('m02', 'murph', "Tick tock."),
# SUNNY
('f13', 'finn', "So, why doesn't he save? It's not because he's lazy. It's because saving for a problem that hasn't happened yet feels silly."),
('y02', 'you', "Nothing bad ever happens to me."),
('m03', 'murph', "Famous last words."),
('f14', 'finn', "Our brains are great at worrying about tigers. They're terrible at worrying about a car that might break in six months."),
('f15', 'finn', "And he's not alone. Only about half of Americans say they could cover a one thousand dollar emergency. A third say they'd go into debt to pay it."),
('f16', 'finn', "So when the sun is shining, nobody buys an umbrella. And that's exactly what Murph is counting on."),
('f16b', 'finn', "And Murph never sends a warning. He doesn't book an appointment. He just shows up, usually on the worst possible day, usually right before payday."),
# ONE DAY
('f17', 'finn', "Then came one day. A normal Tuesday. Alarm. Coffee. Keys. He's driving to work, singing in the car, and then..."),
('f18', 'finn', "Clunk. Smoke. A noise that cars only make when they want money."),
('m04', 'murph', "Hello again."),
('f19', 'finn', "The mechanic wipes his hands, looks at the engine for a very long time, and says the scariest number in the world."),
('f20', 'finn', "Twelve hundred dollars. He checks his bank app. Forty-three dollars and twelve cents."),
('y03', 'you', "Twelve hundred? I can't. I don't have it."),
('m05', 'murph', "Just swipe it. Worry later."),
('f21', 'finn', "So he does what most people do. He puts it on the credit card. Problem solved, right? Wrong. Problem moved."),
# DOMINOES
('f22', 'finn', "Here's the thing about one bad day. It's never just one thing. It's a row of dominoes."),
('f23', 'finn', "No car, so he's late to work. Late twice, and he loses a shift. Lose a shift, and the next paycheck is smaller."),
('f24', 'finn', "Smaller paycheck, so the rent is late. Late rent means a late fee. His account dips below zero, and that's another fee."),
('f24b', 'finn', "Then his phone bill bounces, so his phone gets cut off. Now he can't even call the mechanic to ask if the car is ready."),
('f24c', 'finn', "He asks a friend for money. It's awkward. They're both staring at the floor. Nobody enjoys this conversation."),
('y04', 'you', "How is being broke this expensive?"),
('f25', 'finn', "Great question. Being broke is expensive. When you have no cushion, every problem comes with a little extra charge on top."),
('f26', 'finn', "One bad day became a bad month. And Murph? Murph is having the best month of his life."),
('m06', 'murph', "Rain, rain, don't go away."),
# THE SHORTCUT
('f27', 'finn', "And now a friendly sign appears. It says cash now. No credit check. Easy. And the cloud loves it."),
('m07', 'murph', "Need cash fast? Only fifteen dollars for every hundred."),
('f28', 'finn', "Fifteen dollars for every hundred. That sounds small. But that's for two weeks. Do the math for a whole year."),
('f29', 'finn', "Fifteen dollars, every two weeks, twenty-six times a year. That's almost four hundred percent interest. Four hundred."),
('f30', 'finn', "And most people can't pay it back in two weeks, because if they had the money, they wouldn't need the loan. So they roll it over. And over."),
('f30b', 'finn', "That's not a shortcut. That's a trapdoor with a nice sign on it."),
('y05', 'you', "No. Not that. I'll figure something else out."),
# THE MATH
('f31', 'finn', "Good call. But let's look at the card he already used. Twelve hundred dollars at about twenty-two percent."),
('f32', 'finn', "If he only pays the minimum, it takes him about seven and a half years to pay off one car repair."),
('f33', 'finn', "And he pays about two thousand three hundred and sixty dollars in total. Almost double. For one Tuesday."),
('f34', 'finn', "If he pays one hundred a month instead, it's gone in fourteen months. Better. But still, the storm took a year of his life."),
('f34b', 'finn', "Now imagine the same Tuesday with thirteen hundred dollars in a jar. He pays twelve hundred. Interest: zero. Fees: zero. Years of his life: zero."),
('f35', 'finn', "And here's the part that hurts. It wasn't the car that broke him. Cars break. Everybody's car breaks."),
('f36', 'finn', "It was having nothing between him and the storm."),
('m08', 'murph', "Nothing at all."),
# GRAN
('f37', 'finn', "So that Sunday, soaked and grumpy, he goes to see the smartest person he knows. His Gran."),
('g01', 'gran', "You look like a wet sock, sweetheart. Sit down. Have some soup."),
('y06', 'you', "Gran, how come bad stuff never wrecks you? Your car broke last year too."),
('g02', 'gran', "Because storms always come, sweetheart. You buy the umbrella when it's sunny."),
('f38', 'finn', "And she points at an old jar on the shelf. On the jar, in her handwriting: rainy day."),
('g03', 'gran', "Every week since nineteen seventy-four. A little bit. Never touched it unless it rained."),
('g03b', 'gran', "In nineteen eighty-two my furnace died in January. Your grandpa panicked. I just walked to the jar."),
('y06b', 'you', "You had a furnace fund?"),
('g03c', 'gran', "I had an everything fund. Furnaces don't make appointments either."),
('y07', 'you', "But I can't save. I barely make it to payday."),
('g04', 'gran', "Then start smaller than you think. Tiny is fine. Zero is the problem."),
('f39', 'finn', "And that, right there, is the whole secret. Not a big number. A small habit."),
# THE UMBRELLA – five moves
('f40', 'finn', "So here's how he builds his umbrella. Five moves. Anyone can copy them."),
('f41', 'finn', "Move one: start tiny. Twenty-five dollars a week. That's about one takeout dinner. He picks one and swaps it for a jar."),
('f42', 'finn', "Move two: make it automatic. The money moves on payday, before he sees it. You can't spend what never lands in your hand."),
('f43', 'finn', "Move three: give it its own home. A separate savings account, with a boring name. Not for fun. Only for rain."),
('f44', 'finn', "Move four: aim for a first goal of one thousand dollars. Then keep going, until he has three to six months of basic costs."),
('f45', 'finn', "Move five: if he ever uses it, he refills it. An umbrella only works if you close it and keep it by the door."),
('f45b', 'finn', "And where does he keep it? Not under the bed, and not in stocks. Stocks can drop right when you need them. It goes somewhere boring and safe, where he can reach it in a day."),
# WHAT COUNTS
('f45c', 'finn', "But careful. The umbrella only works if he uses it for rain. So let's play a quick game. Emergency, or not?"),
('f45d', 'finn', "Concert tickets, front row? Not an emergency. Sneakers, fifty percent off? Not an emergency. Sales are not storms."),
('m09b', 'murph', "But it's limited edition..."),
('f45e', 'finn', "Broken tooth? Emergency. Car won't start? Emergency. Lost your job? Big emergency. That's what it's for."),
('y08b', 'you', "So basically, if I'm excited, it's not an emergency."),
('f45f', 'finn', "Honestly? That's a pretty good rule."),
('y08', 'you', "Okay. Twenty-five a week. I can do twenty-five a week."),
('m09', 'murph', "Twenty-five? Ha. I'll be back."),
# WEEK 52
('f46', 'finn', "Week one. Twenty-five dollars. It feels like nothing. Honestly, it is almost nothing."),
('f47', 'finn', "Week ten. Two hundred and fifty. He notices he doesn't even miss it."),
('f48', 'finn', "Week twenty. Five hundred. A flat tire comes. He pays it from the jar, refills it, and nobody even knows it happened."),
('f48b', 'finn', "Week thirty. He gets a small raise. Half goes to fun. Half goes to the jar. He calls it the Gran rule."),
('f49', 'finn', "Week fifty-two. Thirteen hundred dollars. A whole year. And something weird happens. He sleeps better."),
('y09', 'you', "I didn't know money could be quiet."),
('f50', 'finn', "That's the part nobody tells you. An emergency fund doesn't just pay for emergencies. It pays for calm."),
('f50b', 'finn', "And if he keeps it in a savings account that pays a little interest, the umbrella even grows a little by itself."),
('f50c', 'finn', "Murph still floats by sometimes. But now he's small. Grumpy. Like a cloud that forgot why it came."),
# ONE DAY AGAIN
('f51', 'finn', "And then, of course... one day."),
('f52', 'finn', "Same road. Same car. Same noise. Clunk. Smoke. Twelve hundred dollars."),
('m10', 'murph', "Remember me?"),
('y10', 'you', "Yeah. I was expecting you."),
('f53', 'finn', "He opens the umbrella. Pays the mechanic. Takes the bus for two days. And goes home and refills the jar."),
('f54', 'finn', "No card. No fees. No trapdoor. No seven and a half years. Just one annoying Tuesday."),
('m11', 'murph', "That's no fun."),
('f55', 'finn', "Same storm. Completely different day. The only thing that changed was what he did when it was sunny."),
('f55b', 'finn', "And look at Murph. He's not even scary anymore. He's just a little cloud, raining on an umbrella, wondering why nobody is screaming."),
# ENOUGH
('f56', 'finn', "So, here's the thing. Thirty-seven out of a hundred people can't handle a four hundred dollar surprise. You don't have to be one of them."),
('f57', 'finn', "Start this week. Pick one number, any number. Five dollars. Ten. Twenty-five. And move it before you can spend it."),
('f57b', 'finn', "Name the account rainy day. Set the transfer for payday. Then forget about it. Future you will be very, very grateful."),
('f58', 'finn', "Because the storm isn't a maybe. It's not if. It's when."),
('g05', 'gran', "And when it comes, you'll be standing there, dry, with soup."),
('f59', 'finn', "Thanks for watching. If this helped, subscribe. And go buy yourself an umbrella. While it's sunny."),
]
